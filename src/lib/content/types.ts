/**
 * Lesson content schema. Every lesson in the curriculum has one LessonContent
 * object (src/content/lessons/<unit>/<lesson-id>.ts). Content is ORIGINAL —
 * written for this platform — and follows the teacher's order, notation and
 * conventions documented in research/units/<unit>.json.
 */
import type { AnswerSpec, Diagram, Difficulty, Distractor, RichText, SolutionStep } from "@/lib/questions/types";
import type { MisconceptionId } from "@/lib/questions/misconceptions";
import type { VisualKind } from "./visuals";

export interface VisualRef {
  /** A registered interactive component (see visuals.ts) … */
  kind: VisualKind;
  props?: Record<string, unknown>;
  caption?: RichText;
}

export interface DiagramRef {
  kind: "diagram";
  diagram: Diagram;
  caption?: RichText;
}

export type LessonVisual = VisualRef | DiagramRef;

export interface LessonSection {
  id: string;
  title: string;
  /** Short, plain-language explanation. Keep paragraphs to 1–3 sentences. */
  body: RichText;
  visual?: LessonVisual;
  callout?: { tone: "note" | "tip" | "warning" | "teacher"; text: RichText };
}

export interface WorkedExample {
  id: string;
  title: string;
  difficulty: Difficulty;
  problem: RichText;
  diagram?: Diagram;
  /** Revealed one at a time. Each step: what we do (words) + the math. */
  steps: SolutionStep[];
  answer: RichText;
}

/** A hand-written check question (inline in the lesson). */
export interface StaticCheck {
  prompt: RichText;
  diagram?: Diagram;
  answer: AnswerSpec;
  answerDisplay: string;
  hints: RichText[];
  solution: SolutionStep[];
  distractors?: Distractor[];
  inputHint?: string;
}

export interface Checkpoint {
  id: string;
  /** Show after this section id. */
  afterSection: string;
  /** Either a hand-written question or a generated one from a template. */
  question: StaticCheck | { templateId: string; difficulty: Difficulty };
}

export interface Misconception {
  /** What the mistake looks like. */
  mistake: RichText;
  /** Why it's wrong. */
  why: RichText;
  /** How to avoid it. */
  fix: RichText;
  id?: MisconceptionId;
}

export interface LessonContent {
  lessonId: string;
  /** 3–5 student-friendly objectives ("I can …"). */
  objectives: string[];
  /** The concise intuitive idea in 2–4 sentences, before any formal notation. */
  intuition: RichText;
  vocabulary: { term: string; definition: RichText }[];
  /** Formula library ids used in this lesson. */
  formulaIds: string[];
  /** The explanation, broken into digestible steps. */
  sections: LessonSection[];
  /** At least three, progressively harder. */
  examples: WorkedExample[];
  checkpoints: Checkpoint[];
  misconceptions: Misconception[];
  /** Template ids for unlimited independent practice. */
  practice: { templateIds: string[] };
  /** Short mastery assessment. */
  mastery: { templateIds: string[]; count: number; difficulties: Difficulty[] };
  /** How Mr. Gloade presents this (notation/method), so the app matches class. */
  teacherNotes?: RichText;
  /** Topics added beyond the teacher's materials (labeled in the UI). */
  supplemental?: { title: string; body: RichText; reason: string }[];
  /** Documented corrections to source materials (never silent). */
  corrections?: { source: string; issue: RichText; correction: RichText }[];
}
