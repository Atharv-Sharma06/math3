export type UnitId = "u1" | "u2" | "u3" | "u4" | "u5" | "u6" | "u7" | "u8";
export type SkillGroup = UnitId | "f";

export const UNIT_IDS: readonly UnitId[] = ["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8"];

export type LessonKind = "lesson" | "practice" | "review" | "investigation" | "quiz-review";

export type ResourceType =
  | "notes"
  | "notes-key"
  | "homework"
  | "homework-key"
  | "slides"
  | "video"
  | "practice"
  | "practice-key"
  | "review"
  | "review-key"
  | "hints"
  | "other";

export interface SourceResource {
  name: string;
  type: ResourceType;
  url: string;
  /** Whether this resource's contents were actually read while building the platform. */
  inspected: boolean;
  /** How it was read (text extraction / visual reading of a scan). */
  method?: "text" | "visual" | "text+visual";
  /** Why it was not inspected (e.g. "video not transcribed"). */
  reason?: string;
}

export interface Unit {
  id: UnitId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  /** Teacher's unit page. */
  sourceUrl: string;
  lessonIds: string[];
  /** Which school exam(s) this unit is part of by default. */
  exams: ("midterm" | "final")[];
}

export interface Lesson {
  id: string;
  unitId: UnitId;
  /** 1-based order within the unit (teacher's site navigation order). */
  order: number;
  /** "Day 4", "Investigation", "Quiz Review"… */
  day: string;
  title: string;
  kind: LessonKind;
  sourceUrl: string;
  skillIds: string[];
  summary: string;
  /** Learning objectives distilled from the teacher's notes. */
  objectives: string[];
  /** What the teacher's materials actually cover, in order. */
  topics: string[];
  resources: SourceResource[];
}

export interface Skill {
  id: string;
  group: SkillGroup;
  name: string;
  description: string;
  /** Skills that should be solid before this one. */
  prerequisites: string[];
  /** Skills that build on, or are closely connected to, this one (not prerequisites). */
  related: string[];
  lessonIds: string[];
  /** Not part of the teacher's materials — supplemental (foundations or NC standards). */
  supplemental?: boolean;
}
