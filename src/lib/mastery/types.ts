import type { Difficulty } from "@/lib/questions/types";
import type { MisconceptionId } from "@/lib/questions/misconceptions";

export type SkillStatus =
  | "untested"
  | "insufficient"
  | "weak"
  | "developing"
  | "proficient"
  | "mastered"
  | "review-due";

export const STATUS_ORDER: readonly SkillStatus[] = [
  "untested",
  "insufficient",
  "weak",
  "developing",
  "proficient",
  "mastered",
  "review-due",
];

export interface SkillMastery {
  skillId: string;
  attempts: number;
  correct: number;
  incorrect: number;
  /** Correct with no hints and no revealed solution. */
  independentCorrect: number;
  /** correct / attempts (0 when no attempts). */
  accuracy: number;
  /** Independent-correct fraction over the last 8 attempts. */
  recentAccuracy: number;
  timeMs: number;
  avgTimeMs: number;
  /** Fraction of attempts that used a hint or revealed the solution. */
  hintRate: number;
  /** Highest difficulty with >= 2 independent correct answers (0 = none). */
  maxDifficultyMastered: 0 | Difficulty;
  /** ts of the most recent attempt, or null. */
  lastPracticed: number | null;
  /** 0..1 evidence-based estimate, decayed by time since last practice (0 when untested). */
  estimate: number;
  /** 0..1 how much evidence backs the estimate. */
  confidence: number;
  status: SkillStatus;
  /** True when the skill should be reviewed now (retention below threshold). */
  reviewDue: boolean;
  /** When retention is predicted to fall below the review threshold (null when untested). */
  nextReviewAt: number | null;
  /** Higher = more urgent (for sorting). */
  reviewPriority: number;
  recommendedDifficulty: Difficulty;
  topMisconceptions: { id: MisconceptionId; count: number }[];
}

export type MasteryMap = Record<string, SkillMastery>;

/** Statuses that count as "solid enough that dependents may build on it". */
export function isStrong(status: SkillStatus): boolean {
  return status === "proficient" || status === "mastered" || status === "review-due";
}

export function isWeakish(status: SkillStatus): boolean {
  return status === "weak";
}
