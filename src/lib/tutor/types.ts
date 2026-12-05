import type { Lesson } from "@/lib/curriculum/types";
import type { Difficulty, Question, Response, RichText, ValidationResult } from "@/lib/questions/types";

export type TutorAction =
  | "hint"
  | "explain-differently"
  | "explain-mistake"
  | "simpler-example"
  | "similar-question"
  | "why-formula"
  | "explain-graph";

export const TUTOR_ACTIONS: readonly TutorAction[] = [
  "hint",
  "explain-differently",
  "explain-mistake",
  "simpler-example",
  "similar-question",
  "why-formula",
  "explain-graph",
];

export const TUTOR_ACTION_LABELS: Record<TutorAction, string> = {
  hint: "Give me a hint",
  "explain-differently": "Explain it differently",
  "explain-mistake": "Explain my mistake",
  "simpler-example": "Show a simpler example",
  "similar-question": "Try a similar question",
  "why-formula": "Why does this work?",
  "explain-graph": "Help me read the graph",
};

export interface TutorAttempt {
  response: Response;
  result: ValidationResult;
}

export interface TutorContext {
  question: Question;
  /** The student's attempts on this question, oldest first. */
  attempts?: TutorAttempt[];
  /** Hints the student has already seen (0 = none). Drives the hint ladder. */
  hintsShown?: number;
  /** Solution steps already walked through with "explain differently". */
  stepsShown?: number;
  /** Increments each time the student asks for another simpler/similar question. */
  variant?: number;
  /** Lesson the question belongs to, if known. */
  lesson?: Pick<Lesson, "id" | "title" | "summary" | "objectives" | "topics">;
  /** Mastery of this question's skill, 0..1. */
  mastery?: { skill?: number };
}

export interface TutorReply {
  /** RichText paragraphs to show in order. */
  messages: RichText[];
  /** A single question to ask the student next (Socratic). */
  followUp?: RichText;
  /** A newly generated question the UI should load (simpler-example / similar-question). */
  generated?: { templateId: string; difficulty: Difficulty; seed: number };
  /** Where this reply came from. */
  source: "deterministic" | "ai";
  /** hint: index of the hint shown and how many remain. */
  hintIndex?: number;
  hintsRemaining?: number;
  /** explain-differently: pass this back as ctx.stepsShown next time. */
  stepsShown?: number;
}
