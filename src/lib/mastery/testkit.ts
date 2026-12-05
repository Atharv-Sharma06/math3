/** Synthetic attempt builders for tests. */
import { getSkill } from "@/lib/curriculum";
import type { Difficulty } from "@/lib/questions/types";
import type { MisconceptionId } from "@/lib/questions/misconceptions";
import type { Attempt, StudyState } from "@/lib/store/types";
import { emptyState } from "@/lib/store/types";

export const DAY = 86_400_000;
/** A fixed "now": Mon 2026-11-30 12:00 local. */
export const NOW = new Date(2026, 10, 30, 12, 0, 0).getTime();

let counter = 0;
export function resetIds() {
  counter = 0;
}

export interface AttOpts {
  skillId: string;
  correct?: boolean;
  difficulty?: Difficulty;
  daysAgo?: number;
  hints?: number;
  revealed?: boolean;
  misconception?: MisconceptionId;
  mode?: Attempt["mode"];
  templateId?: string;
  seed?: number;
  ts?: number;
}

export function att(o: AttOpts): Attempt {
  const id = `t${++counter}`;
  const correct = o.correct ?? true;
  const difficulty = o.difficulty ?? 2;
  const group = getSkill(o.skillId)?.group ?? "f";
  const templateId = o.templateId ?? `${o.skillId}.t1`;
  const seed = o.seed ?? counter;
  return {
    id,
    ts: o.ts ?? NOW - (o.daysAgo ?? 0) * DAY + counter,
    questionId: `${templateId}#${difficulty}#${seed}`,
    templateId,
    skillId: o.skillId,
    unitId: group,
    difficulty,
    seed,
    mode: o.mode ?? "practice",
    correct,
    score: correct ? 1 : 0,
    response: "x",
    hintsUsed: o.hints ?? 0,
    revealed: o.revealed ?? false,
    timeMs: 20_000,
    misconception: correct ? undefined : o.misconception,
  };
}

/** n attempts on a skill, oldest first, spaced one hour apart ending `daysAgo` days ago. */
export function series(skillId: string, pattern: boolean[], o: Omit<AttOpts, "skillId" | "correct" | "ts"> = {}): Attempt[] {
  const base = NOW - (o.daysAgo ?? 0) * DAY;
  return pattern.map((correct, i) => att({ ...o, skillId, correct, ts: base - (pattern.length - 1 - i) * 3_600_000 }));
}

export const ok = (n: number) => Array<boolean>(n).fill(true);
export const miss = (n: number) => Array<boolean>(n).fill(false);

export function stateWith(attempts: Attempt[], patch: Partial<StudyState> = {}): StudyState {
  return { ...emptyState(NOW), attempts, ...patch };
}
