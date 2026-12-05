/**
 * Study planner.
 *
 * generatePlan builds one PlanDay per calendar day from startDate to the exam day (inclusive):
 *  - Non-selected weekdays (or minutesPerDay <= 0) are rest days with no items.
 *  - With >= 6 selected weekdays, one study day per 7-day block becomes a rest day (never within 3 days of the exam).
 *  - A full timed practice exam goes 3 days before the exam (or 2 if that day is unavailable);
 *    the day before the exam is a lighter day (max(15, half the usual minutes)); exam day is a short warm-up.
 *  - Normal days: [open-mistakes fix every 3rd day] -> [spaced reviews, <= 35% of the day] -> work queue -> [flashcards every other day when >= 25 min].
 *    A 5-minute break is inserted after ~20-25 minutes of continuous work. Totals never exceed minutesPerDay.
 *  - Work queue order: weak skills (foundations/prerequisites first) -> lessons not yet studied in teacher order
 *    (each followed by practice on its skills, with untested foundation prerequisites first) -> developing skills -> untested skills.
 *    'review' intensity puts developing-skill reinforcement ahead of new lessons and eases difficulty by one level;
 *    'challenge' raises difficulty by one level and fills spare time with hard mixed sets.
 *  - Finishing a topic schedules spaced reviews 2 and 6 days later; skills that are already improving get a
 *    review near their predicted forgetting time.
 * Everything is a pure function of its inputs (deterministic).
 */
import { LESSONS, LESSON_ORDER, SKILLS, getSkill, getUnit, prerequisiteClosure } from "@/lib/curriculum";
import type { Lesson, UnitId } from "@/lib/curriculum";
import type { Difficulty } from "@/lib/questions/types";
import { addDays, daysBetween, startOfDay } from "@/lib/mastery/dates";
import { masteryOf } from "@/lib/mastery/model";
import { lessonStatus } from "@/lib/mastery/aggregate";
import type { MasteryMap } from "@/lib/mastery/types";
import { isStrong } from "@/lib/mastery/types";
import type { StudyState } from "@/lib/store/types";
import type { PlanDay, PlanItem, PlanItemKind, PlannerInput, StudyPlan } from "./types";

const BREAK_MIN = 5;
const BREAK_AFTER = 20;
const WORK_SLICE = 25;

interface Topic {
  kind: PlanItemKind;
  title: string;
  reason: string;
  skillIds: string[];
  lessonId?: string;
  minutes: number;
  href: string;
  difficulty?: Difficulty;
  /** Spawn spaced reviews when finished. */
  spawnReviews?: boolean;
  placedAny?: boolean;
}

const skillName = (id: string) => getSkill(id)?.name ?? id;
const practiceHref = (id: string, mode?: string) => `/practice?skill=${id}${mode ? `&mode=${mode}` : ""}`;
const isNewLesson = (l: Lesson) => (l.kind === "lesson" || l.kind === "investigation") && l.skillIds.length > 0;

function difficultyFor(skillId: string, masteries: MasteryMap, intensity: PlannerInput["intensity"]): Difficulty {
  const rec = masteryOf(masteries, skillId).recommendedDifficulty;
  const d = intensity === "review" ? rec - 1 : intensity === "challenge" ? rec + 1 : rec;
  return Math.max(1, Math.min(5, d)) as Difficulty;
}

/* ------------------------------------------------------------------ */
/* Work queue                                                          */
/* ------------------------------------------------------------------ */

function buildQueue(input: PlannerInput, state: StudyState, masteries: MasteryMap): Topic[] {
  const intensity = input.intensity;
  const units = new Set<string>(input.unitIds);
  const scope = SKILLS.filter((s) => units.has(s.group));
  const scopeIds = new Set(scope.map((s) => s.id));
  const covered = new Set<string>();
  const queue: Topic[] = [];
  const st = (id: string) => masteryOf(masteries, id);

  /* A. weak skills, prerequisites first */
  const weakIds = new Set<string>();
  for (const s of scope) {
    if (st(s.id).status === "weak") weakIds.add(s.id);
    for (const p of prerequisiteClosure(s.id)) if (st(p).status === "weak") weakIds.add(p);
  }
  const depth = (id: string) => prerequisiteClosure(id).length;
  const weak = [...weakIds].sort((a, b) => depth(a) - depth(b) || st(a).estimate - st(b).estimate || (a < b ? -1 : 1));
  for (const id of weak) {
    const m = st(id);
    const needed = scope.find((s) => s.id !== id && prerequisiteClosure(s.id).includes(id) && weakIds.has(s.id));
    queue.push({
      kind: "practice",
      title: `Fix: ${skillName(id)}`,
      reason: `Weak spot: ${m.correct} of ${m.attempts} correct so far${needed ? `. It's a prerequisite for "${needed.name}", which is also weak` : !scopeIds.has(id) ? ". It's a foundation for this exam's material" : ""}.`,
      skillIds: [id],
      lessonId: getSkill(id)?.lessonIds[0],
      minutes: intensity === "review" ? 12 : 15,
      href: practiceHref(id),
      difficulty: difficultyFor(id, masteries, intensity),
      spawnReviews: true,
    });
    covered.add(id);
  }

  /* B/C helpers */
  const developing = scope
    .filter((s) => !covered.has(s.id) && st(s.id).status === "developing")
    .sort((a, b) => st(a.id).estimate - st(b.id).estimate || (a.id < b.id ? -1 : 1));
  const developingTopics = (): Topic[] =>
    developing
      .filter((s) => !covered.has(s.id))
      .map((s) => {
        covered.add(s.id);
        const m = st(s.id);
        return {
          kind: "practice" as const,
          title: `Practice: ${s.name}`,
          reason: `Developing (${Math.round(m.estimate * 100)}%). A bit more practice will make it solid.`,
          skillIds: [s.id],
          lessonId: s.lessonIds[0],
          minutes: 12,
          href: practiceHref(s.id),
          difficulty: difficultyFor(s.id, masteries, intensity),
          spawnReviews: true,
        };
      });
  if (intensity === "review") queue.push(...developingTopics());

  const lessons = LESSONS.filter((l) => units.has(l.unitId) && isNewLesson(l)).sort(
    (a, b) => (LESSON_ORDER.get(a.id) ?? 1e9) - (LESSON_ORDER.get(b.id) ?? 1e9),
  );
  for (const l of lessons) {
    const progress = state.lessons[l.id];
    const skillsHere = l.skillIds.filter((id) => !!getSkill(id));
    const open = skillsHere.filter((id) => !covered.has(id) && !isStrong(st(id).status));
    if (open.length === 0 && lessonStatus(l, masteries, progress) === "mastered") continue;
    // untested foundation prerequisites come before the lesson that needs them
    for (const id of skillsHere) {
      for (const p of getSkill(id)?.prerequisites ?? []) {
        const ps = getSkill(p);
        if (ps && ps.group === "f" && !covered.has(p) && st(p).status === "untested") {
          covered.add(p);
          queue.push({
            kind: "practice",
            title: `Warm up: ${ps.name}`,
            reason: `Foundation for "${skillName(id)}" that you haven't been tested on yet.`,
            skillIds: [p],
            minutes: 10,
            href: practiceHref(p),
            difficulty: difficultyFor(p, masteries, intensity),
            spawnReviews: false,
          });
        }
      }
    }
    const studied = !!progress?.completedAt;
    if (!studied && open.length > 0) {
      const started = !!progress;
      queue.push({
        kind: "lesson",
        title: `${started ? "Finish lesson" : "Lesson"}: ${l.title}`,
        reason: `${getUnit(l.unitId)?.shortTitle ?? l.unitId}, ${l.day}: next in Mr. Gloade's order${open.some((id) => st(id).status === "untested") ? " and not studied yet" : ""}.`,
        skillIds: skillsHere,
        lessonId: l.id,
        minutes: intensity === "review" ? 15 : 20,
        href: `/learn/${l.id}`,
        spawnReviews: false,
      });
    }
    for (const id of open) {
      covered.add(id);
      const m = st(id);
      queue.push({
        kind: "practice",
        title: `Practice: ${skillName(id)}`,
        reason: m.attempts === 0 ? `New skill from "${l.title}". Practice right after learning it.` : `Still building this skill from "${l.title}" (${Math.round(m.estimate * 100)}%).`,
        skillIds: [id],
        lessonId: l.id,
        minutes: intensity === "review" ? 8 : 10,
        href: practiceHref(id),
        difficulty: difficultyFor(id, masteries, intensity),
        spawnReviews: true,
      });
    }
  }

  if (intensity !== "review") queue.push(...developingTopics());

  /* D. any remaining untested skills (not tied to a lesson in scope) */
  for (const s of scope) {
    if (covered.has(s.id) || st(s.id).status !== "untested") continue;
    covered.add(s.id);
    queue.push({
      kind: "practice",
      title: `Practice: ${s.name}`,
      reason: "You haven't been tested on this skill yet.",
      skillIds: [s.id],
      lessonId: s.lessonIds[0],
      minutes: 10,
      href: practiceHref(s.id),
      difficulty: difficultyFor(s.id, masteries, intensity),
      spawnReviews: true,
    });
  }
  return queue;
}

/* ------------------------------------------------------------------ */
/* Day builder                                                         */
/* ------------------------------------------------------------------ */

type DayType = "rest" | "study" | "mock" | "eve" | "exam";

interface DayCtx {
  items: PlanItem[];
  used: number;
  acc: number;
  budget: number;
  reserve: number;
  date: number;
  seq: number;
}

function itemId(ctx: DayCtx) {
  return `p${ctx.date}-${ctx.seq++}`;
}

export function buildDays(
  input: PlannerInput,
  state: StudyState,
  masteries: MasteryMap,
  reserved: Map<number, number> = new Map(),
): PlanDay[] {
  const start = startOfDay(input.startDate);
  const examDay = startOfDay(input.examDate);
  if (examDay < start) return [];
  const n = daysBetween(start, examDay) + 1;
  const examIdx = n - 1;
  const mpd = Math.max(0, Math.floor(input.minutesPerDay));
  const allowed = new Set(input.studyDays);
  const dates = Array.from({ length: n }, (_, i) => addDays(start, i));
  const avail = dates.map((d) => mpd > 0 && allowed.has(new Date(d).getDay()));

  /* day roles */
  const type: DayType[] = avail.map((a) => (a ? "study" : "rest"));
  if (avail[examIdx]) type[examIdx] = "exam";
  const eveIdx = examIdx - 1;
  if (eveIdx >= 0 && avail[eveIdx]) type[eveIdx] = "eve";
  let mockIdx = -1;
  if (examIdx >= 2) {
    for (const off of [3, 2, 4, 5]) {
      const i = examIdx - off;
      if (i >= 0 && avail[i] && type[i] === "study") {
        mockIdx = i;
        break;
      }
    }
    if (mockIdx >= 0) type[mockIdx] = "mock";
  }
  const distinctDays = new Set(input.studyDays).size;
  if (distinctDays >= 6) {
    for (let b = 0; b < n; b += 7) {
      const block = Array.from({ length: Math.min(7, n - b) }, (_, k) => b + k);
      const studyIdxs = block.filter((i) => avail[i]);
      if (studyIdxs.length < 6) continue;
      const eligible = studyIdxs.filter((i) => type[i] === "study" && i < examIdx - 3);
      if (eligible.length) type[eligible[eligible.length - 1]!] = "rest";
    }
  }

  const queue = buildQueue(input, state, masteries);
  const reviewSlots = new Map<number, Topic[]>();
  const slot = (idx: number, t: Topic) => reviewSlots.set(idx, [...(reviewSlots.get(idx) ?? []), t]);
  const firstStudyOnOrAfter = (from: number): number => {
    for (let j = Math.max(0, from); j < examIdx - 1; j++) if (type[j] === "study") return j;
    return -1;
  };
  const makeReview = (skillId: string, reason: string): Topic => ({
    kind: "review",
    title: `Spaced review: ${skillName(skillId)}`,
    reason,
    skillIds: [skillId],
    lessonId: getSkill(skillId)?.lessonIds[0],
    minutes: input.intensity === "review" ? 8 : 6,
    href: practiceHref(skillId, "review"),
  });

  /* reviews for skills that are already improving, near their predicted forgetting time */
  const improving = SKILLS.filter((s) => {
    const m = masteryOf(masteries, s.id);
    if (m.attempts === 0 || m.nextReviewAt === null) return false;
    if (!(m.status === "developing" || m.status === "proficient" || m.status === "review-due" || m.status === "mastered")) return false;
    if (m.status === "mastered" && daysBetween(start, m.nextReviewAt) >= examIdx - 1) return false;
    return new Set(input.unitIds).has(s.group as UnitId) || false;
  }).sort((a, b) => masteryOf(masteries, b.id).reviewPriority - masteryOf(masteries, a.id).reviewPriority || (a.id < b.id ? -1 : 1));
  const perDayInitial = new Map<number, number>();
  for (const s of improving.slice(0, 24)) {
    const m = masteryOf(masteries, s.id);
    const target = Math.max(0, Math.min(daysBetween(start, m.nextReviewAt!), examIdx - 4));
    let j = firstStudyOnOrAfter(target);
    while (j >= 0 && (perDayInitial.get(j) ?? 0) >= 2) j = firstStudyOnOrAfter(j + 1);
    if (j < 0) continue;
    perDayInitial.set(j, (perDayInitial.get(j) ?? 0) + 1);
    slot(j, makeReview(s.id, m.reviewDue ? "Due for review now so it doesn't fade." : "Spaced review of a skill you're improving, timed before you'd forget it."));
  }

  const openMistakes = Object.values(state.mistakes).filter((m) => !m.resolved).length;
  const days: PlanDay[] = [];
  let studyCount = 0;
  let fillerCursor = 0;
  const unitList = input.unitIds.length ? input.unitIds : (["u1"] as UnitId[]);

  for (let i = 0; i < n; i++) {
    const date = dates[i]!;
    const t = type[i]!;
    const budget = Math.max(0, mpd - (reserved.get(date) ?? 0));
    const ctx: DayCtx = { items: [], used: 0, acc: 0, budget, reserve: 0, date, seq: 0 };
    const push = (item: Omit<PlanItem, "id">) => {
      ctx.items.push({ id: itemId(ctx), ...item });
      ctx.used += item.minutes;
    };
    const remaining = () => ctx.budget - ctx.used - ctx.reserve;
    const addBreak = () => {
      push({ kind: "break", title: "Break", reason: "Step away for a few minutes. Short breaks help you retain what you just practiced.", skillIds: [], minutes: BREAK_MIN, href: "/planner" });
      ctx.acc = 0;
    };
    const place = (topic: Topic, cap: number): number => {
      let placed = 0;
      while (topic.minutes > 0 && placed < cap) {
        if (ctx.acc >= BREAK_AFTER && remaining() >= BREAK_MIN + 10) addBreak();
        const room = remaining();
        if (room < 5 && topic.minutes >= 5) break;
        if (room < 1) break;
        const sliceCap = ctx.acc < BREAK_AFTER ? WORK_SLICE - ctx.acc : WORK_SLICE;
        let chunk = Math.min(topic.minutes, cap - placed, room, sliceCap);
        const left = topic.minutes - chunk;
        if (left > 0 && left < 5 && topic.minutes <= Math.min(room, cap - placed)) chunk = topic.minutes;
        push({
          kind: topic.kind,
          title: topic.placedAny ? `${topic.title} (continued)` : topic.title,
          reason: topic.reason,
          skillIds: topic.skillIds,
          lessonId: topic.lessonId,
          minutes: chunk,
          href: topic.href,
          ...(topic.difficulty ? { difficulty: topic.difficulty } : {}),
        });
        topic.placedAny = true;
        topic.minutes -= chunk;
        placed += chunk;
        ctx.acc += chunk;
      }
      return placed;
    };
    const finish = (): PlanDay => ({ date, items: ctx.items, totalMin: ctx.used, ...(t === "rest" ? { rest: true } : {}) });

    if (t === "rest" || budget < 5) {
      days.push({ date, items: [], totalMin: 0, rest: true });
      continue;
    }

    if (t === "exam") {
      push({ kind: "flashcards", title: "Exam day warm-up", reason: "A few minutes with your cards to get formulas and vocabulary flowing. Then trust your prep.", skillIds: [], minutes: Math.min(10, budget), href: "/flashcards" });
      days.push(finish());
      continue;
    }

    if (t === "mock") {
      const examMin = Math.min(budget, 60);
      push({
        kind: "exam",
        title: `Timed practice exam: ${input.title}`,
        reason: "A full-length timed run 2 to 3 days out shows exactly what to fix before the real thing.",
        skillIds: [],
        minutes: examMin,
        href: "/exams",
      });
      const left = budget - examMin;
      if (left >= 10) {
        push({ kind: "fix", title: "Review your exam mistakes", reason: "Turn what you missed on the practice exam into points.", skillIds: [], minutes: Math.min(20, left), href: "/mistakes" });
      }
      days.push(finish());
      continue;
    }

    if (t === "eve") {
      const light = Math.min(budget, Math.max(15, Math.floor(mpd / 2)));
      ctx.budget = light;
      const flash = Math.min(10, Math.max(5, Math.floor(light / 3)));
      push({ kind: "flashcards", title: "Flashcards: formulas and vocabulary", reason: "Light day before the exam: keep key facts fresh without cramming.", skillIds: [], minutes: flash, href: "/flashcards" });
      const targets = SKILLS.filter((s) => new Set(input.unitIds).has(s.group as UnitId) && ["weak", "developing", "review-due", "proficient"].includes(masteryOf(masteries, s.id).status))
        .sort((a, b) => masteryOf(masteries, a.id).estimate - masteryOf(masteries, b.id).estimate || (a.id < b.id ? -1 : 1));
      for (const s of targets) {
        const room = ctx.budget - ctx.used;
        if (room < 5) break;
        push({
          kind: "review",
          title: `Quick review: ${s.name}`,
          reason: "Gentle last look at a skill that could still cost points. No new material today.",
          skillIds: [s.id],
          lessonId: s.lessonIds[0],
          minutes: Math.min(room, 5),
          href: practiceHref(s.id, "review"),
          difficulty: 2,
        });
      }
      days.push(finish());
      continue;
    }

    /* normal study day */
    const isFixDay = openMistakes > 0 && studyCount % 3 === 0 && budget >= 20;
    ctx.reserve = mpd >= 25 && studyCount % 2 === 0 && budget >= 25 ? 5 : 0;
    if (isFixDay) {
      push({
        kind: "fix",
        title: `Fix your open mistakes (${openMistakes})`,
        reason: "Redo missed questions on new variations until they stick.",
        skillIds: [],
        minutes: 10,
        href: "/mistakes",
      });
      ctx.acc += 10;
    }
    const reviewCap = Math.floor(budget * 0.35);
    let reviewUsed = 0;
    for (const r of reviewSlots.get(i) ?? []) {
      if (reviewUsed + r.minutes > reviewCap || remaining() < r.minutes) continue;
      reviewUsed += place(r, r.minutes);
    }
    let workedFromQueue = false;
    while (remaining() >= 5 && queue.length) {
      const topic = queue[0]!;
      place(topic, Infinity);
      workedFromQueue = true;
      if (topic.minutes > 0) break;
      queue.shift();
      if (topic.spawnReviews) {
        for (const off of [2, 6]) {
          const j = firstStudyOnOrAfter(i + off);
          if (j > i) slot(j, makeReview(topic.skillIds[0]!, off === 2 ? "Spaced review: revisit it a couple of days after practicing." : "Second spaced review so it sticks long-term."));
        }
      }
    }
    if (queue.length === 0) {
      const cap = Math.floor(budget * (workedFromQueue ? 0.7 : 0.6));
      while (remaining() >= 5 && ctx.used - ctx.reserve < cap) {
        const u = unitList[fillerCursor++ % unitList.length]!;
        const challenge = input.intensity === "challenge";
        const label = getUnit(u)?.shortTitle ?? u;
        const room = Math.min(remaining(), cap - (ctx.used - ctx.reserve), 15);
        if (room < 5) break;
        const filler: Topic = {
          kind: challenge ? "practice" : "review",
          title: challenge ? `Challenge set: ${label}` : `Mixed review: ${label}`,
          reason: challenge ? "Everything on your list is covered, so push with hard mixed problems." : "Your list is covered. Mixed review keeps skills from fading.",
          skillIds: [],
          minutes: room,
          href: `/practice?unit=${u}`,
          difficulty: challenge ? 4 : 2,
        };
        if (place(filler, room) === 0) break;
      }
    }
    if (ctx.reserve > 0) {
      ctx.reserve = 0;
      if (ctx.budget - ctx.used >= 5)
        push({ kind: "flashcards", title: "Flashcards", reason: "Quick spaced-repetition session for formulas and vocabulary.", skillIds: [], minutes: 5, href: "/flashcards" });
    }
    studyCount++;
    days.push(finish());
  }
  return days;
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export function generatePlan(input: PlannerInput, state: StudyState, masteries: MasteryMap, now: number): StudyPlan {
  const days = buildDays(input, state, masteries);
  const start = startOfDay(input.startDate);
  const exam = startOfDay(input.examDate);
  return { id: `plan-${start}-${exam}`, createdAt: now, updatedAt: now, input, days };
}

/** Regenerate today and later from current mastery, keeping past days and completed items. */
export function adjustPlan(plan: StudyPlan, state: StudyState, masteries: MasteryMap, now: number): StudyPlan {
  const today = startOfDay(now);
  const past = plan.days.filter((d) => d.date < today);
  if (startOfDay(plan.input.examDate) < today) return { ...plan, updatedAt: now, days: past };

  const done = new Map<number, PlanItem[]>();
  const reserved = new Map<number, number>();
  for (const d of plan.days) {
    if (d.date < today) continue;
    const items = d.items.filter((it) => it.done && it.kind !== "break");
    if (items.length) {
      done.set(d.date, items);
      reserved.set(d.date, items.reduce((s, it) => s + it.minutes, 0));
    }
  }
  const fresh = buildDays({ ...plan.input, startDate: today }, state, masteries, reserved);
  const days = fresh.map((d) => {
    const kept = done.get(d.date) ?? [];
    if (kept.length === 0) return d;
    const sig = new Set(kept.map((k) => `${k.kind}|${k.lessonId ?? ""}|${k.skillIds[0] ?? ""}|${k.href}`));
    const ids = new Set(kept.map((k) => k.id));
    const added = d.items
      .filter((it) => it.kind === "break" || !sig.has(`${it.kind}|${it.lessonId ?? ""}|${it.skillIds[0] ?? ""}|${it.href}`))
      .map((it) => (ids.has(it.id) ? { ...it, id: `${it.id}r` } : it));
    // drop a leading/trailing orphan break
    while (added.length && added[0]!.kind === "break") added.shift();
    while (added.length && added[added.length - 1]!.kind === "break") added.pop();
    const items = [...kept, ...added];
    return { date: d.date, items, totalMin: items.reduce((s, it) => s + it.minutes, 0) };
  });
  return { ...plan, updatedAt: now, days: [...past, ...days] };
}

export interface PlanSummary {
  studyDays: number;
  restDays: number;
  totalMin: number;
  itemCount: number;
  doneCount: number;
  warnings: string[];
}

export function summarizePlan(plan: StudyPlan): PlanSummary {
  const studyDays = plan.days.filter((d) => d.items.some((i) => i.kind !== "break")).length;
  const items = plan.days.flatMap((d) => d.items);
  const warnings: string[] = [];
  if (plan.days.length === 0) warnings.push("The exam date is in the past, so there are no days to plan.");
  else if (studyDays === 0) warnings.push("No study time is available before the exam. Pick more weekdays or more minutes per day.");
  else if (studyDays < 3) warnings.push("Very little time before the exam. The plan covers only the highest-impact work.");
  return {
    studyDays,
    restDays: plan.days.length - studyDays,
    totalMin: plan.days.reduce((s, d) => s + d.totalMin, 0),
    itemCount: items.length,
    doneCount: items.filter((i) => i.done).length,
    warnings,
  };
}

