/**
 * Aggregates over the per-skill mastery map.
 *  - Unit/course estimate = weighted mean of skill estimates (untested skills count as 0, so the number
 *    never overstates progress). Supplemental (foundation) skills weigh 0.5, teacher-taught skills 1.
 *  - coverage = fraction of skills with any evidence.
 *  - lessonStatus: see function doc.
 */
import { LESSONS, SKILLS, UNITS, getLesson } from "@/lib/curriculum";
import type { Lesson, SkillGroup, UnitId } from "@/lib/curriculum";
import type { LessonProgress } from "@/lib/store/types";
import { masteryOf } from "./model";
import { STATUS_ORDER, type MasteryMap, type SkillStatus } from "./types";

export type StatusCounts = Record<SkillStatus, number>;

export interface UnitMastery {
  unitId: SkillGroup;
  total: number;
  /** Weighted mean estimate, 0..1. */
  estimate: number;
  counts: StatusCounts;
  /** Fraction of skills with any evidence. */
  coverage: number;
  skillIds: string[];
  weakSkillIds: string[];
  /** proficient + mastered (+ review-due, which was mastered) skills. */
  strongCount: number;
}

export interface CourseMastery {
  estimate: number;
  coverage: number;
  total: number;
  counts: StatusCounts;
  units: UnitMastery[];
  /** Estimate over teacher-taught (non-supplemental) skills only. */
  coreEstimate: number;
}

export function emptyCounts(): StatusCounts {
  return Object.fromEntries(STATUS_ORDER.map((s) => [s, 0])) as StatusCounts;
}

const skillWeight = (supplemental?: boolean) => (supplemental ? 0.5 : 1);

export function unitMastery(unitId: SkillGroup, masteries: MasteryMap): UnitMastery {
  const skills = SKILLS.filter((s) => s.group === unitId);
  const counts = emptyCounts();
  let num = 0;
  let den = 0;
  let touched = 0;
  const weak: string[] = [];
  for (const s of skills) {
    const m = masteryOf(masteries, s.id);
    counts[m.status]++;
    const w = skillWeight(s.supplemental);
    num += w * (m.status === "untested" ? 0 : m.estimate);
    den += w;
    if (m.attempts > 0) touched++;
    if (m.status === "weak") weak.push(s.id);
  }
  return {
    unitId,
    total: skills.length,
    estimate: den ? num / den : 0,
    counts,
    coverage: skills.length ? touched / skills.length : 0,
    skillIds: skills.map((s) => s.id),
    weakSkillIds: weak,
    strongCount: counts.proficient + counts.mastered + counts["review-due"],
  };
}

export function courseMastery(masteries: MasteryMap): CourseMastery {
  const groups: SkillGroup[] = ["f", ...UNITS.map((u) => u.id)];
  const units = groups.map((g) => unitMastery(g, masteries));
  const counts = emptyCounts();
  let num = 0;
  let den = 0;
  let cNum = 0;
  let cDen = 0;
  let touched = 0;
  for (const s of SKILLS) {
    const m = masteryOf(masteries, s.id);
    counts[m.status]++;
    const w = skillWeight(s.supplemental);
    const e = m.status === "untested" ? 0 : m.estimate;
    num += w * e;
    den += w;
    if (!s.supplemental) {
      cNum += e;
      cDen += 1;
    }
    if (m.attempts > 0) touched++;
  }
  return {
    estimate: den ? num / den : 0,
    coverage: SKILLS.length ? touched / SKILLS.length : 0,
    total: SKILLS.length,
    counts,
    units,
    coreEstimate: cDen ? cNum / cDen : 0,
  };
}

export type LessonStatus = "not-started" | "learning" | "practicing" | "needs-review" | "mastered";

/**
 * Lesson status, in this order of precedence:
 *  1. not-started : never opened and no attempts on any of its skills.
 *  2. learning    : opened (or some attempts) but fewer than 3 attempts on the lesson's skills.
 *  3. needs-review: any lesson skill is weak or review-due.
 *  4. mastered    : every lesson skill is proficient/mastered, and the lesson's mastery check (if taken)
 *                   scored >= 80%. Lessons with no skills are 'mastered' once completed.
 *  5. practicing  : otherwise.
 */
export function lessonStatus(lesson: Lesson | string, masteries: MasteryMap, progress?: LessonProgress): LessonStatus {
  const l = typeof lesson === "string" ? getLesson(lesson) : lesson;
  if (!l) return "not-started";
  const ms = l.skillIds.map((id) => masteryOf(masteries, id));
  const attempts = ms.reduce((s, m) => s + m.attempts, 0);
  if (!progress && attempts === 0) return "not-started";
  if (l.skillIds.length === 0) return progress?.completedAt ? "mastered" : "learning";
  if (attempts < 3) return "learning";
  if (ms.some((m) => m.status === "weak" || m.status === "review-due")) return "needs-review";
  const solid = ms.every((m) => m.status === "proficient" || m.status === "mastered");
  const checkOk = progress?.masteryBest === undefined || progress.masteryBest >= 0.8;
  return solid && checkOk ? "mastered" : "practicing";
}

/** All lessons that teach any of the given skills, in course order. */
export function lessonsForSkills(skillIds: readonly string[]): Lesson[] {
  const set = new Set(skillIds);
  return LESSONS.filter((l) => l.skillIds.some((id) => set.has(id)));
}

export type { UnitId };
