/** Spaced repetition (SM-2 / Anki-style) scheduling state for one card. */
export type Grade = "again" | "hard" | "good" | "easy";

export interface CardState {
  cardId: string;
  /** "new" → never reviewed; "learning" → in short-step learning; "review" → graduated; "relearning" after a lapse. */
  phase: "new" | "learning" | "review" | "relearning";
  /** Ease factor (starts 2.5, min 1.3). */
  ease: number;
  /** Current interval in days (0 while learning). */
  intervalDays: number;
  /** Index into the learning steps (minutes). */
  step: number;
  /** Next due time (ms epoch). */
  due: number;
  reps: number;
  lapses: number;
  lastReviewed?: number;
  /** Suspended cards are never due. */
  suspended?: boolean;
}

export interface ReviewLog {
  cardId: string;
  grade: Grade;
  ts: number;
  prevIntervalDays: number;
  nextIntervalDays: number;
  /** Time taken to answer (ms). */
  ms?: number;
}
