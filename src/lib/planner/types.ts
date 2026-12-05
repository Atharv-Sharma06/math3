import type { UnitId } from "@/lib/curriculum/types";
import type { Difficulty } from "@/lib/questions/types";

export interface PlannerInput {
  title: string;
  examDate: number;
  unitIds: UnitId[];
  minutesPerDay: number;
  /** Weekdays available (0 = Sunday … 6 = Saturday). */
  studyDays: number[];
  intensity: "review" | "standard" | "challenge";
  startDate: number;
}

export type PlanItemKind = "lesson" | "practice" | "review" | "flashcards" | "exam" | "fix" | "break";

export interface PlanItem {
  id: string;
  kind: PlanItemKind;
  title: string;
  /** Why this is in the plan (weakness, prerequisite, review due, …). */
  reason: string;
  skillIds: string[];
  lessonId?: string;
  minutes: number;
  href: string;
  /** Suggested difficulty for practice items (set by the plan's intensity). */
  difficulty?: Difficulty;
  done?: boolean;
}

export interface PlanDay {
  /** Local midnight (ms). */
  date: number;
  items: PlanItem[];
  totalMin: number;
  /** Rest day (no study days available, or a scheduled break). */
  rest?: boolean;
}

export interface StudyPlan {
  id: string;
  createdAt: number;
  updatedAt: number;
  input: PlannerInput;
  days: PlanDay[];
}
