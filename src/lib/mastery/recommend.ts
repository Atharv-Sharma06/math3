/**
 * Recommendations and the daily plan.
 *
 * Priority is a 0..~150 number: base score by kind (see below) multiplied by an exam boost
 *   boost(skill) = 1 + 1.5 * (1 - daysUntilExam / 30)   for skills in a unit covered by an exam within 30 days
 * (foundation skills get half of the boost of the units that depend on them).
 * Prerequisite gating: a skill (or lesson) whose deepest weak prerequisite is still weak is never
 * recommended; the prerequisite is recommended instead.
 */
import { LESSONS, LESSON_ORDER, SKILLS, dependentsOf, getLesson, getSkill, getUnit, prerequisiteClosure, unitOfSkill } from "@/lib/curriculum";
import type { Lesson } from "@/lib/curriculum";
import { isDue } from "@/lib/srs/scheduler";
import type { StudyState } from "@/lib/store/types";
import { unitMastery, lessonStatus } from "./aggregate";
import { DAY, daysBetween, startOfDay } from "./dates";
import { examReadiness } from "./readiness";
import { masteryOf } from "./model";
import type { MasteryMap } from "./types";

export type RecommendationKind =
  | "continue-lesson"
  | "start-lesson"
  | "practice-weak"
  | "review-due"
  | "fix-mistakes"
  | "prerequisite"
  | "flashcards"
  | "exam-prep"
  | "diagnostic";

export interface Recommendation {
  id: string;
  kind: RecommendationKind;
  title: string;
  reason: string;
  href: string;
  skillIds: string[];
  lessonId?: string;
  minutes: number;
  priority: number;
}

export interface RecommendOptions {
  limit?: number;
}

const skillName = (id: string) => getSkill(id)?.name ?? id;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const EXAM_WINDOW_DAYS = 30;

export interface UpcomingExam {
  id: string;
  title: string;
  daysAway: number;
  unitIds: string[];
}

export function upcomingExams(state: StudyState, now: number): UpcomingExam[] {
  return state.examDates
    .map((e) => ({ id: e.id, title: e.title, daysAway: daysBetween(now, e.date), unitIds: e.unitIds as string[] }))
    .filter((e) => e.daysAway >= 0 && e.daysAway <= EXAM_WINDOW_DAYS)
    .sort((a, b) => a.daysAway - b.daysAway || (a.id < b.id ? -1 : 1));
}

/** Unit -> boost from the nearest upcoming exam that covers it. */
export function examBoosts(state: StudyState, now: number): Map<string, { boost: number; exam: UpcomingExam }> {
  const out = new Map<string, { boost: number; exam: UpcomingExam }>();
  for (const e of upcomingExams(state, now)) {
    const boost = 1 + 1.5 * (1 - e.daysAway / EXAM_WINDOW_DAYS);
    for (const u of e.unitIds) if (!out.has(u)) out.set(u, { boost, exam: e });
  }
  return out;
}

function skillBoost(skillId: string, boosts: Map<string, { boost: number }>): number {
  if (boosts.size === 0) return 1;
  const u = unitOfSkill(skillId);
  if (u) return boosts.get(u)?.boost ?? 1;
  let best = 1;
  for (const d of dependentsOf(skillId)) {
    const du = unitOfSkill(d.id);
    const b = du ? boosts.get(du)?.boost : undefined;
    if (b && b > best) best = b;
  }
  return 1 + (best - 1) * 0.5;
}

/** Deepest weak prerequisite of a skill (the root cause), or undefined. */
export function weakPrerequisite(skillId: string, masteries: MasteryMap): string | undefined {
  const weak = prerequisiteClosure(skillId).filter((p) => masteryOf(masteries, p).status === "weak");
  if (weak.length === 0) return undefined;
  const set = new Set(weak);
  const roots = weak.filter((p) => !prerequisiteClosure(p).some((q) => set.has(q)));
  return roots.sort((a, b) => masteryOf(masteries, a).estimate - masteryOf(masteries, b).estimate || (a < b ? -1 : 1))[0];
}

const practiceHref = (skillId: string, mode?: "fix" | "review") => `/practice?skill=${skillId}${mode ? `&mode=${mode}` : ""}`;

function isNewContentLesson(l: Lesson) {
  return (l.kind === "lesson" || l.kind === "investigation") && l.skillIds.length > 0;
}

export function recommendNext(state: StudyState, masteries: MasteryMap, now: number, opts: RecommendOptions = {}): Recommendation[] {
  const recs = new Map<string, Recommendation>();
  const add = (r: Recommendation) => {
    const prev = recs.get(r.id);
    if (!prev || prev.priority < r.priority) recs.set(r.id, { ...r, priority: Math.round(r.priority * 10) / 10 });
  };
  const boosts = examBoosts(state, now);
  const exams = upcomingExams(state, now);
  const examNote = (skillId: string): string => {
    const u = unitOfSkill(skillId);
    const b = u ? boosts.get(u) : undefined;
    return b ? ` ${b.exam.title} is ${b.exam.daysAway === 0 ? "today" : b.exam.daysAway === 1 ? "tomorrow" : `in ${b.exam.daysAway} days`}.` : "";
  };

  /** Recommend practicing a skill, or its prerequisite if that is the real problem. */
  const addPractice = (skillId: string, base: number, why: string) => {
    const root = weakPrerequisite(skillId, masteries);
    if (root) {
      add({
        id: `prerequisite:${root}`,
        kind: "prerequisite",
        title: `Strengthen ${skillName(root)}`,
        reason: `"${skillName(skillId)}" builds on "${skillName(root)}", which is still weak. Fix that first.${examNote(skillId)}`,
        href: practiceHref(root),
        skillIds: [root],
        lessonId: getSkill(root)?.lessonIds[0],
        minutes: 10,
        priority: (base + 4) * skillBoost(skillId, boosts),
      });
      return;
    }
    add({
      id: `practice-weak:${skillId}`,
      kind: "practice-weak",
      title: `Practice ${skillName(skillId)}`,
      reason: `${why}${examNote(skillId)}`,
      href: practiceHref(skillId),
      skillIds: [skillId],
      lessonId: getSkill(skillId)?.lessonIds[0],
      minutes: 12,
      priority: base * skillBoost(skillId, boosts),
    });
  };

  /* diagnostic */
  if (state.diagnostics.length === 0) {
    const none = state.attempts.length === 0;
    add({
      id: "diagnostic",
      kind: "diagnostic",
      title: "Take the diagnostic",
      reason: none ? "A short diagnostic finds your starting point so the plan can focus on what you actually need." : "You haven't taken the diagnostic yet; it will sharpen your recommendations.",
      href: "/diagnostic",
      skillIds: [],
      minutes: 25,
      priority: none ? 95 : 48,
    });
  }

  /* open mistakes */
  const open = Object.values(state.mistakes).filter((m) => !m.resolved);
  if (open.length > 0) {
    const bySkill = new Map<string, number>();
    for (const m of open) bySkill.set(m.skillId, (bySkill.get(m.skillId) ?? 0) + 1);
    const top = [...bySkill.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 3);
    const recent = open.some((m) => now - m.ts < 2 * DAY);
    const boost = Math.max(...top.map(([id]) => skillBoost(id, boosts)));
    add({
      id: "fix-mistakes",
      kind: "fix-mistakes",
      title: `Fix ${plural(open.length, "open mistake")}`,
      reason: `Retry missed questions on new variations. Most are in "${skillName(top[0]![0])}". Two clean answers resolve each one.`,
      href: "/mistakes",
      skillIds: top.map(([id]) => id),
      minutes: Math.max(5, Math.min(15, Math.round(3 + open.length * 1.5))),
      priority: (58 + Math.min(20, open.length * 2) + (recent ? 5 : 0)) * boost,
    });
  }

  /* review due */
  const due = SKILLS.map((s) => masteryOf(masteries, s.id)).filter((m) => m.reviewDue && m.attempts > 0).sort((a, b) => b.reviewPriority - a.reviewPriority || (a.skillId < b.skillId ? -1 : 1));
  for (const m of due.slice(0, 3)) {
    add({
      id: `review-due:${m.skillId}`,
      kind: "review-due",
      title: `Review ${skillName(m.skillId)}`,
      reason: m.status === "review-due" ? "You had this mastered, but it's been a while. A quick review locks it back in." : "Spaced review is due before this fades.",
      href: practiceHref(m.skillId, "review"),
      skillIds: [m.skillId],
      lessonId: getSkill(m.skillId)?.lessonIds[0],
      minutes: 8,
      priority: Math.min(64, 50 + 8 * m.reviewPriority) * skillBoost(m.skillId, boosts),
    });
  }

  /* weak + developing skills */
  const weak = SKILLS.map((s) => masteryOf(masteries, s.id)).filter((m) => m.status === "weak").sort((a, b) => b.reviewPriority - a.reviewPriority || (a.skillId < b.skillId ? -1 : 1));
  for (const m of weak.slice(0, 5)) {
    addPractice(m.skillId, 66 + 14 * (1 - m.estimate), `You've got ${m.correct} of ${m.attempts} right so far. Targeted practice is the fastest way up.`);
  }
  const developing = SKILLS.map((s) => masteryOf(masteries, s.id)).filter((m) => m.status === "developing" && m.attempts >= 3).sort((a, b) => a.estimate - b.estimate || (a.skillId < b.skillId ? -1 : 1));
  for (const m of developing.slice(0, 3)) {
    addPractice(m.skillId, 40 + 20 * (1 - m.estimate), `Getting there (${Math.round(m.estimate * 100)}%). A bit more practice will make it solid.`);
  }

  /* lessons */
  const lessonsInOrder = LESSONS.filter(isNewContentLesson).sort((a, b) => (LESSON_ORDER.get(a.id) ?? 1e9) - (LESSON_ORDER.get(b.id) ?? 1e9));
  const inProgress = Object.values(state.lessons)
    .filter((p) => {
      const l = getLesson(p.lessonId);
      if (!l || !isNewContentLesson(l)) return false;
      const st = lessonStatus(l, masteries, p);
      return st === "learning" || st === "practicing";
    })
    .sort((a, b) => b.lastOpened - a.lastOpened);
  for (const p of inProgress.slice(0, 2)) {
    const l = getLesson(p.lessonId)!;
    add({
      id: `continue-lesson:${l.id}`,
      kind: "continue-lesson",
      title: `Continue: ${l.title}`,
      reason: `You've started this lesson (${l.day}). Finish it, then practice its skills.${l.skillIds[0] ? examNote(l.skillIds[0]) : ""}`,
      href: `/learn/${l.id}`,
      skillIds: l.skillIds,
      lessonId: l.id,
      minutes: 15,
      priority: 72 * Math.max(...l.skillIds.map((s) => skillBoost(s, boosts)), 1),
    });
  }
  const notStarted = lessonsInOrder.filter((l) => lessonStatus(l, masteries, state.lessons[l.id]) === "not-started");
  const pickStart = (l: Lesson, base: number) => {
    const rootGap = l.skillIds.map((s) => weakPrerequisite(s, masteries)).find((x) => x && !l.skillIds.includes(x));
    if (rootGap) {
      add({
        id: `prerequisite:${rootGap}`,
        kind: "prerequisite",
        title: `Strengthen ${skillName(rootGap)}`,
        reason: `The next lesson, "${l.title}", builds on "${skillName(rootGap)}", which is still weak.`,
        href: practiceHref(rootGap),
        skillIds: [rootGap],
        lessonId: getSkill(rootGap)?.lessonIds[0],
        minutes: 10,
        priority: (base + 2) * Math.max(...l.skillIds.map((s) => skillBoost(s, boosts)), 1),
      });
      return;
    }
    add({
      id: `start-lesson:${l.id}`,
      kind: "start-lesson",
      title: `Start: ${l.title}`,
      reason: `Next in ${getUnit(l.unitId)?.shortTitle ?? l.unitId} (${l.day}), in Mr. Gloade's order.${l.skillIds[0] ? examNote(l.skillIds[0]) : ""}`,
      href: `/learn/${l.id}`,
      skillIds: l.skillIds,
      lessonId: l.id,
      minutes: 20,
      priority: base * Math.max(...l.skillIds.map((s) => skillBoost(s, boosts)), 1),
    });
  };
  if (notStarted[0]) pickStart(notStarted[0], 62);
  const firstExamLesson = notStarted.find((l) => boosts.has(l.unitId));
  if (firstExamLesson && firstExamLesson.id !== notStarted[0]?.id) pickStart(firstExamLesson, 62);

  /* flashcards */
  const dueCards = Object.values(state.cards).filter((c) => c.phase !== "new" && isDue(c, now)).length;
  if (dueCards > 0) {
    add({
      id: "flashcards",
      kind: "flashcards",
      title: `Review ${plural(dueCards, "flashcard")}`,
      reason: "Cards are due for spaced repetition. Short daily sessions beat cramming.",
      href: "/flashcards",
      skillIds: [],
      minutes: Math.max(5, Math.min(15, Math.ceil(dueCards * 0.4))),
      priority: 40 + Math.min(20, dueCards / 2),
    });
  }

  /* exams */
  for (const e of exams.filter((x) => x.daysAway <= 21)) {
    const readiness = examReadiness(e.unitIds, masteries, state.attempts);
    add({
      id: `exam-prep:${e.id}`,
      kind: "exam-prep",
      title: `Prepare for ${e.title}`,
      reason: `${e.daysAway === 0 ? "Today" : e.daysAway === 1 ? "Tomorrow" : `In ${e.daysAway} days`}. ${readiness.summary}`,
      href: "/exams",
      skillIds: readiness.weakest,
      minutes: e.daysAway <= 3 ? 40 : 30,
      priority: 45 + 50 * (1 - e.daysAway / 21),
    });
    const unit = e.unitIds
      .map((u) => ({ u, m: unitMastery(u as never, masteries) }))
      .sort((a, b) => a.m.estimate - b.m.estimate || (a.u < b.u ? -1 : 1))[0];
    if (unit && unit.m.estimate < 0.85) {
      add({
        id: `practice-weak:unit:${unit.u}`,
        kind: "practice-weak",
        title: `Practice ${getUnit(unit.u)?.shortTitle ?? unit.u}`,
        reason: `Your weakest unit for ${e.title} (${Math.round(unit.m.estimate * 100)}% mastery).`,
        href: `/practice?unit=${unit.u}`,
        skillIds: unit.m.weakSkillIds.slice(0, 6),
        minutes: 20,
        priority: 54 + 24 * (1 - e.daysAway / 21) + 10 * (1 - unit.m.estimate),
      });
    }
  }

  /* fallback so there is always something useful */
  if (recs.size === 0) {
    add({
      id: "exam-prep:mixed",
      kind: "exam-prep",
      title: "Take a mixed practice exam",
      reason: "Everything on your list looks solid. A timed mixed exam is the best way to check it holds up.",
      href: "/exams",
      skillIds: [],
      minutes: 30,
      priority: 20,
    });
  }

  const all = [...recs.values()].sort((a, b) => b.priority - a.priority || (a.id < b.id ? -1 : 1));
  return all.slice(0, opts.limit ?? 8);
}

/* ------------------------------------------------------------------ */
/* Daily plan                                                          */
/* ------------------------------------------------------------------ */

export interface DailyTask {
  id: string;
  kind: "warm-up" | "focus" | "fix" | "flashcards";
  title: string;
  reason: string;
  href: string;
  minutes: number;
  skillIds: string[];
  lessonId?: string;
  source: RecommendationKind;
}

export interface DailyPlan {
  date: number;
  minutes: number;
  totalMin: number;
  tasks: DailyTask[];
}

const FOCUS_KINDS: RecommendationKind[] = ["continue-lesson", "start-lesson", "prerequisite", "practice-weak", "exam-prep", "diagnostic"];

export function dailyPlan(state: StudyState, masteries: MasteryMap, now: number, minutes: number): DailyPlan {
  const budget = Math.max(0, Math.floor(minutes));
  const recs = recommendNext(state, masteries, now, { limit: 40 });
  const date = startOfDay(now);
  if (budget < 5) return { date, minutes: budget, totalMin: 0, tasks: [] };

  const warm = recs.find((r) => r.kind === "review-due");
  const fix = recs.find((r) => r.kind === "fix-mistakes");
  const flash = recs.find((r) => r.kind === "flashcards");
  const focusCands = recs.filter((r) => FOCUS_KINDS.includes(r.kind));

  const share = (frac: number, cap: number) => Math.min(cap, Math.round(budget * frac));
  const secondary: { rec: Recommendation; kind: DailyTask["kind"]; min: number }[] = [];
  if (warm && budget >= 20 && share(0.15, 12) >= 5) secondary.push({ rec: warm, kind: "warm-up", min: share(0.15, 12) });
  if (fix && budget >= 15 && share(0.2, 15) >= 5) secondary.push({ rec: fix, kind: "fix", min: share(0.2, 15) });
  if (flash && budget >= 25 && share(0.12, 10) >= 5) secondary.push({ rec: flash, kind: "flashcards", min: share(0.12, 10) });

  let focusBudget = budget - secondary.reduce((s, x) => s + x.min, 0);
  const tasks: DailyTask[] = [];
  const mk = (rec: Recommendation, kind: DailyTask["kind"], min: number, suffix = ""): DailyTask => ({
    id: `${kind}:${rec.id}${suffix}`,
    kind,
    title: rec.title,
    reason: rec.reason,
    href: rec.href,
    minutes: min,
    skillIds: rec.skillIds,
    lessonId: rec.lessonId,
    source: rec.kind,
  });

  const focus: DailyTask[] = [];
  const used = new Set<string>();
  for (let i = 0; i < focusCands.length && focus.length < 3 && focusBudget >= 5; i++) {
    const rec = focusCands[i]!;
    if (rec.skillIds.length && rec.skillIds.every((s) => used.has(s))) continue;
    const isLast = focus.length === 2 || !focusCands.slice(i + 1).some((r) => !r.skillIds.every((s) => used.has(s)) || r.skillIds.length === 0);
    const chunk = isLast || focusBudget - rec.minutes < 5 ? focusBudget : Math.min(focusBudget, Math.max(10, rec.minutes));
    focus.push(mk(rec, "focus", chunk));
    rec.skillIds.forEach((s) => used.add(s));
    focusBudget -= chunk;
    if (isLast) break;
  }
  if (focus.length === 0 && focusBudget >= 5) {
    focus.push({
      id: "focus:mixed",
      kind: "focus",
      title: "Mixed practice",
      reason: "Nothing is urgent, so keep skills sharp with a mix across units.",
      href: "/practice",
      minutes: focusBudget,
      skillIds: [],
      source: "practice-weak",
    });
    focusBudget = 0;
  }
  // Any rounding crumbs go to the main focus task.
  if (focus.length && focusBudget > 0) focus[0]!.minutes += focusBudget;

  const w = secondary.find((s) => s.kind === "warm-up");
  if (w) tasks.push(mk(w.rec, "warm-up", w.min));
  tasks.push(...focus);
  const f = secondary.find((s) => s.kind === "fix");
  if (f) tasks.push(mk(f.rec, "fix", f.min));
  const c = secondary.find((s) => s.kind === "flashcards");
  if (c) tasks.push(mk(c.rec, "flashcards", c.min));

  return { date, minutes: budget, totalMin: tasks.reduce((s, t) => s + t.minutes, 0), tasks };
}

