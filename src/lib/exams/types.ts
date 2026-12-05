import type { Difficulty, Response } from "@/lib/questions/types";
import type { UnitId } from "@/lib/curriculum/types";
import type { MisconceptionId } from "@/lib/questions/misconceptions";

export type ExamKind = "unit" | "midterm" | "final" | "eoc" | "custom" | "retake" | "diagnostic";

export interface ExamConfig {
  kind: ExamKind;
  title: string;
  unitIds: UnitId[];
  questionCount: number;
  /** A fixed level, or "mixed" (a realistic spread weighted toward Standard/Honors). */
  difficulty: Difficulty | "mixed";
  /** Minutes, or null for untimed. */
  timeLimitMin: number | null;
  calculator: "allowed" | "none";
  /** Restrict to these skills (targeted retakes / custom). */
  skillIds?: string[];
  /** Base seed — every item derives its own seed from this. */
  seed: number;
  /** Question ids (`template#difficulty#seed`) that must not appear (set by retakes so questions are new). */
  excludeQuestionIds?: string[];
}

/** EOC-style content domains (NCDPI test specification). */
export type EocDomain = "algebra" | "functions" | "geometry" | "statistics";

/** A question slot. The full Question is regenerated deterministically from (templateId, difficulty, seed). */
export interface ExamItem {
  index: number;
  templateId: string;
  skillId: string;
  unitId: UnitId | "f";
  difficulty: Difficulty;
  seed: number;
}

export interface ExamResponse {
  response: Response | null;
  flagged: boolean;
  /** Time spent on this item (ms, accumulated across visits). */
  timeMs: number;
  visited: boolean;
}

export interface ItemResult {
  correct: boolean;
  score: number;
  misconception?: MisconceptionId;
  timeMs: number;
  answered: boolean;
}

export interface TimeAnalysis {
  totalMs: number;
  /** Time limit in ms (null = untimed). */
  limitMs: number | null;
  overLimit: boolean;
  avgMsPerItem: number;
  /** Average time per answered/visited item, by unit. */
  byUnit: Partial<Record<UnitId | "f", { avgMs: number; items: number }>>;
  /** Items where time > 2x the template's expected seconds. */
  slowItems: { index: number; skillId: string; timeMs: number; expectedMs: number; ratio: number }[];
  /** Wrong answers given in under a quarter of the expected time (likely rushed or guessed). */
  rushedWrong: number[];
  /** Items never opened. */
  unvisited: number[];
}

export interface ExamResult {
  /** Fraction of points earned, 0..1 (partial credit included). `correct` counts only fully correct items. */
  score: number;
  correct: number;
  total: number;
  answered: number;
  byUnit: Partial<Record<UnitId | "f", { correct: number; total: number }>>;
  bySkill: Record<string, { correct: number; total: number }>;
  totalTimeMs: number;
  items: ItemResult[];
  /** Skills to study next, weakest first. */
  recommendedSkills: string[];
  /** Misconceptions seen in wrong answers, most frequent first. */
  misconceptions: { id: MisconceptionId; count: number }[];
  /** Accuracy by EOC content domain (additive, optional). */
  byDomain?: Partial<Record<EocDomain, { correct: number; total: number }>>;
  /** Pacing analysis (additive, optional). */
  time?: TimeAnalysis;
}

export interface ExamSession {
  id: string;
  config: ExamConfig;
  items: ExamItem[];
  responses: ExamResponse[];
  startedAt: number;
  submittedAt?: number;
  status: "in-progress" | "submitted" | "abandoned";
  /** The student left the exam to see hints/solutions → result is marked unofficial. */
  exitedEarly?: boolean;
  result?: ExamResult;
  retakeOf?: string;
}
