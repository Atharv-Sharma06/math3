/** Pure derivations for the dashboard. Everything comes from the real attempt log and store state. */
import { getLesson, getSkill } from "@/lib/curriculum";
import { addDays, startOfDay } from "@/lib/mastery";
import type { DailyTask, MasteryMap, SkillMastery } from "@/lib/mastery";
import type { Attempt, StudyState } from "@/lib/store/types";
import { dayKey } from "@/lib/utils";

export interface DayBucket {
  ts: number;
  key: string;
  label: string;
  questions: number;
  correct: number;
  /** Percent 0..100, or null when no questions were answered. */
  accuracy: number | null;
}

/** Daily buckets for the last `days` days ending today (oldest first). */
export function dailyBuckets(attempts: readonly Attempt[], now: number, days = 30): DayBucket[] {
  const today = startOfDay(now);
  const buckets = new Map<string, DayBucket>();
  const out: DayBucket[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const ts = addDays(today, -i);
    const b: DayBucket = {
      ts,
      key: dayKey(ts),
      label: new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      questions: 0,
      correct: 0,
      accuracy: null,
    };
    buckets.set(b.key, b);
    out.push(b);
  }
  for (const a of attempts) {
    const b = buckets.get(dayKey(a.ts));
    if (!b) continue;
    b.questions++;
    if (a.correct) b.correct++;
  }
  for (const b of out) b.accuracy = b.questions > 0 ? Math.round((b.correct / b.questions) * 100) : null;
  return out;
}

/** Days (local keys) on which the student did anything: answered, studied, or reviewed cards. */
export function activeDayKeys(state: StudyState): Set<string> {
  const keys = new Set<string>();
  for (const a of state.attempts) keys.add(dayKey(a.ts));
  for (const [k, ms] of Object.entries(state.activity)) if (ms > 0) keys.add(k);
  for (const r of state.reviewLog) keys.add(dayKey(r.ts));
  return keys;
}

/** Consecutive active days. Today not yet active does not break a streak that reaches yesterday. */
export function computeStreak(state: StudyState, now: number): { days: number; activeToday: boolean } {
  const keys = activeDayKeys(state);
  const today = startOfDay(now);
  const activeToday = keys.has(dayKey(today));
  let cursor = activeToday ? today : addDays(today, -1);
  let days = 0;
  while (keys.has(dayKey(cursor))) {
    days++;
    cursor = addDays(cursor, -1);
  }
  return { days, activeToday };
}

export interface WeekStats {
  questions: number;
  correct: number;
  timeMs: number;
  activeDays: number;
}

/** The last 7 local days including today. */
export function weekStats(state: StudyState, now: number): WeekStats {
  const from = addDays(startOfDay(now), -6);
  const attempts = state.attempts.filter((a) => a.ts >= from);
  let timeMs = 0;
  let activeDays = 0;
  for (let i = 0; i < 7; i++) {
    const ms = state.activity[dayKey(addDays(from, i))] ?? 0;
    timeMs += ms;
    if (ms > 0) activeDays++;
  }
  return { questions: attempts.length, correct: attempts.filter((a) => a.correct).length, timeMs, activeDays };
}

export function hasAnyActivity(state: StudyState): boolean {
  return (
    state.attempts.length > 0 ||
    Object.keys(state.lessons).length > 0 ||
    state.reviewLog.length > 0 ||
    state.exams.some((e) => e.status === "submitted") ||
    Object.values(state.activity).some((v) => v > 0)
  );
}

/** Whether a daily-plan task is satisfied by today's real activity. */
export function taskDoneToday(task: DailyTask, state: StudyState, now: number): boolean {
  const start = startOfDay(now);
  if (task.kind === "flashcards") {
    return state.reviewLog.filter((r) => r.ts >= start).length >= 5;
  }
  const skills = new Set(task.skillIds);
  const todays = state.attempts.filter((a) => a.ts >= start && (skills.has(a.skillId) || (task.lessonId && a.lessonId === task.lessonId)));
  if (todays.length >= 3) return true;
  if (task.lessonId && task.source !== "practice-weak" && task.source !== "fix-mistakes" && task.source !== "review-due") {
    const p = state.lessons[task.lessonId];
    if (p && p.lastOpened >= start && (p.checkpointsPassed.length > 0 || p.sectionsSeen.length >= 3)) return true;
  }
  return false;
}

export interface WeakSkill {
  skillId: string;
  name: string;
  estimate: number;
  attempts: number;
  status: SkillMastery["status"];
  lessonId?: string;
}

export function weakestSkills(masteries: MasteryMap, limit = 5): { weak: WeakSkill[]; insufficient: WeakSkill[] } {
  const weak: WeakSkill[] = [];
  const insufficient: WeakSkill[] = [];
  for (const m of Object.values(masteries)) {
    if (m.attempts === 0) continue;
    const skill = getSkill(m.skillId);
    if (!skill) continue;
    const row: WeakSkill = {
      skillId: m.skillId,
      name: skill.name,
      estimate: m.estimate,
      attempts: m.attempts,
      status: m.status,
      lessonId: skill.lessonIds[0],
    };
    if (m.status === "weak") weak.push(row);
    else if (m.status === "insufficient") insufficient.push(row);
  }
  weak.sort((a, b) => a.estimate - b.estimate);
  insufficient.sort((a, b) => b.attempts - a.attempts);
  return { weak: weak.slice(0, limit), insufficient: insufficient.slice(0, 3) };
}

export interface FeedItem {
  id: string;
  ts: number;
  kind: "practice" | "lesson" | "exam";
  title: string;
  detail: string;
  href?: string;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** Recent activity: attempts grouped by session (or day), lessons opened, exams submitted. */
export function recentFeed(state: StudyState, limit = 8): FeedItem[] {
  const items: FeedItem[] = [];
  const groups = new Map<string, Attempt[]>();
  for (const a of state.attempts) {
    const k = `${a.sessionId ?? dayKey(a.ts)}|${a.mode}`;
    const g = groups.get(k);
    if (g) g.push(a);
    else groups.set(k, [a]);
  }
  for (const [k, g] of groups) {
    const ts = Math.max(...g.map((a) => a.ts));
    const correct = g.filter((a) => a.correct).length;
    const skills = [...new Set(g.map((a) => a.skillId))];
    const names = skills.slice(0, 2).map((s) => getSkill(s)?.name ?? s);
    const more = skills.length > 2 ? ` and ${skills.length - 2} more` : "";
    const mode = g[0]!.mode;
    const verb = mode === "diagnostic" ? "Diagnostic" : mode === "exam" ? "Exam questions" : mode === "review" ? "Review" : mode === "fix" ? "Mistake fixes" : "Practice";
    items.push({
      id: `a-${k}`,
      ts,
      kind: "practice",
      title: `${verb}: ${plural(g.length, "question")}, ${correct} correct`,
      detail: names.join(", ") + more,
    });
  }
  for (const p of Object.values(state.lessons)) {
    const lesson = getLesson(p.lessonId);
    if (!lesson) continue;
    items.push({
      id: `l-${p.lessonId}`,
      ts: p.lastOpened,
      kind: "lesson",
      title: p.completedAt ? `Completed ${lesson.title}` : `Opened ${lesson.title}`,
      detail: `Unit ${lesson.unitId.slice(1)}, ${lesson.day}`,
      href: `/learn/${lesson.id}`,
    });
  }
  for (const e of state.exams) {
    if (e.status !== "submitted" || !e.submittedAt || !e.result) continue;
    items.push({
      id: `e-${e.id}`,
      ts: e.submittedAt,
      kind: "exam",
      title: `${e.config.title}: ${Math.round(e.result.score * 100)}%`,
      detail: `${e.result.correct} of ${e.result.total} correct`,
      href: "/exams",
    });
  }
  return items.sort((a, b) => b.ts - a.ts).slice(0, limit);
}

export const EXAM_KIND_LABELS = {
  quiz: "Quiz",
  "unit-test": "Unit test",
  midterm: "Midterm",
  final: "Final",
  eoc: "End of course",
  other: "Other",
} as const;
