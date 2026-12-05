import type { Difficulty } from "@/lib/questions/types";
import type { MisconceptionId } from "@/lib/questions/misconceptions";
import type { CardState, ReviewLog } from "@/lib/srs/types";
import type { Flashcard } from "@/lib/flashcards/types";
import type { ExamSession } from "@/lib/exams/types";
import type { StudyPlan } from "@/lib/planner/types";
import type { UnitId } from "@/lib/curriculum/types";

export type AttemptMode = "practice" | "lesson-check" | "mastery" | "exam" | "diagnostic" | "fix" | "review";

/** One graded answer. The attempt log is the single source of truth for mastery. */
export interface Attempt {
  id: string;
  ts: number;
  questionId: string;
  templateId: string;
  skillId: string;
  unitId: UnitId | "f";
  difficulty: Difficulty;
  seed: number;
  mode: AttemptMode;
  correct: boolean;
  /** 0..1 partial credit. */
  score: number;
  /** What the student entered (serialized). */
  response: string;
  /** Hints viewed before answering. */
  hintsUsed: number;
  /** Viewed the solution before answering (never counts as independent). */
  revealed: boolean;
  timeMs: number;
  misconception?: MisconceptionId;
  /** Equivalent answer, but not in the required form. */
  formIssue?: boolean;
  sessionId?: string;
  lessonId?: string;
}

export interface MistakeEntry {
  id: string;
  attemptId: string;
  questionId: string;
  templateId: string;
  skillId: string;
  unitId: UnitId | "f";
  difficulty: Difficulty;
  seed: number;
  ts: number;
  response: string;
  misconception?: MisconceptionId;
  mode: AttemptMode;
  /** Independent correct answers on new variations since the mistake (resolved at ≥ 2). */
  resolveProgress: number;
  resolved: boolean;
  resolvedAt?: number;
  /** Times this same question has been missed. */
  count: number;
}

export interface LessonProgress {
  lessonId: string;
  firstOpened: number;
  lastOpened: number;
  sectionsSeen: string[];
  examplesCompleted: string[];
  checkpointsPassed: string[];
  masteryAttempts: number;
  masteryBest?: number;
  completedAt?: number;
  timeMs: number;
}

export interface ExamDate {
  id: string;
  title: string;
  date: number;
  unitIds: UnitId[];
  kind: "quiz" | "unit-test" | "midterm" | "final" | "eoc" | "other";
}

export interface DiagnosticRecord {
  id: string;
  ts: number;
  examSessionId: string;
  /** Initial mastery estimate per skill from the diagnostic (0..1). */
  estimates: Record<string, number>;
  recommendedLessonIds: string[];
  gaps: string[];
}

export interface Settings {
  theme: "system" | "light" | "dark";
  reducedMotion: "system" | "on" | "off";
  /** Adaptive picks difficulty from mastery. */
  defaultDifficulty: Difficulty | "adaptive";
  /** Show the MathLive visual math keyboard/editor instead of plain text input. */
  mathEditor: boolean;
  showTimer: boolean;
  dailyGoalMinutes: number;
  name: string;
  tutor: {
    /** Use a configured AI provider (server-side) when available. */
    aiEnabled: boolean;
    /** Explicit consent to send the current problem + attempt to the AI provider. */
    consent: boolean;
    /** Also include mastery summary in AI requests. */
    shareProgress: boolean;
  };
}

export interface StudyState {
  version: 1;
  createdAt: number;
  settings: Settings;
  attempts: Attempt[];
  mistakes: Record<string, MistakeEntry>;
  lessons: Record<string, LessonProgress>;
  cards: Record<string, CardState>;
  reviewLog: ReviewLog[];
  customCards: Flashcard[];
  bookmarks: { formulas: string[]; lessons: string[] };
  exams: ExamSession[];
  examDates: ExamDate[];
  diagnostics: DiagnosticRecord[];
  plan: StudyPlan | null;
  /** Study time per local day (yyyy-mm-dd → ms). Questions are counted from attempts. */
  activity: Record<string, number>;
  lastLocation: { href: string; title: string; ts: number } | null;
}

export const DEFAULT_SETTINGS: Settings = {
  theme: "system",
  reducedMotion: "system",
  defaultDifficulty: "adaptive",
  mathEditor: false,
  showTimer: true,
  dailyGoalMinutes: 30,
  name: "",
  tutor: { aiEnabled: false, consent: false, shareProgress: false },
};

export function emptyState(now = Date.now()): StudyState {
  return {
    version: 1,
    createdAt: now,
    settings: DEFAULT_SETTINGS,
    attempts: [],
    mistakes: {},
    lessons: {},
    cards: {},
    reviewLog: [],
    customCards: [],
    bookmarks: { formulas: [], lessons: [] },
    exams: [],
    examDates: [],
    diagnostics: [],
    plan: null,
    activity: {},
    lastLocation: null,
  };
}
