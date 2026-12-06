import type { Difficulty } from "@/lib/questions/types";
import type { Attempt, StudyState } from "@/lib/store/types";
import { startOfDay } from "@/lib/mastery/dates";

/** What earns points. Shown to the student on the Achievements page. */
export const POINT_RULES = {
  /** Correct answer on your own at difficulty 1; each level up adds 2. */
  baseAnswer: 10,
  perDifficulty: 2,
  /** A correct answer after using a hint earns half. A revealed solution earns none. */
  hintFactor: 0.5,
  sectionRead: 3,
  exampleDone: 5,
  lessonCompleted: 50,
  flashcardReview: 2,
  mistakeFixed: 15,
  examFinished: 25,
} as const;

export function basePoints(difficulty: Difficulty): number {
  return POINT_RULES.baseAnswer + POINT_RULES.perDifficulty * (difficulty - 1);
}

/** Points for one graded answer. Partial credit counts in proportion. */
export function attemptPoints(a: Pick<Attempt, "difficulty" | "correct" | "score" | "hintsUsed" | "revealed">): number {
  if (a.revealed) return 0;
  const credit = a.correct ? 1 : Math.max(0, Math.min(1, Number.isFinite(a.score) ? a.score : 0));
  return Math.round(basePoints(a.difficulty) * credit * (a.hintsUsed > 0 ? POINT_RULES.hintFactor : 1));
}

export interface PointsSummary {
  total: number;
  /** Where the points came from. */
  parts: { answers: number; lessons: number; flashcards: number; mistakes: number; exams: number };
  /** Points by local day (start-of-day ms). Lesson reading has no timestamps, so it is not in here. */
  byDay: Map<number, number>;
}

export function computePoints(state: Pick<StudyState, "attempts" | "lessons" | "reviewLog" | "mistakes" | "exams">): PointsSummary {
  const parts = { answers: 0, lessons: 0, flashcards: 0, mistakes: 0, exams: 0 };
  const byDay = new Map<number, number>();
  const add = (ts: number, n: number) => {
    if (n <= 0) return;
    const day = startOfDay(ts);
    byDay.set(day, (byDay.get(day) ?? 0) + n);
  };

  for (const a of state.attempts) {
    const p = attemptPoints(a);
    parts.answers += p;
    add(a.ts, p);
  }
  for (const l of Object.values(state.lessons)) {
    parts.lessons += l.sectionsSeen.length * POINT_RULES.sectionRead + l.examplesCompleted.length * POINT_RULES.exampleDone;
    if (l.completedAt) {
      parts.lessons += POINT_RULES.lessonCompleted;
      add(l.completedAt, POINT_RULES.lessonCompleted);
    }
  }
  for (const r of state.reviewLog) {
    if (r.grade === "again") continue;
    parts.flashcards += POINT_RULES.flashcardReview;
    add(r.ts, POINT_RULES.flashcardReview);
  }
  for (const m of Object.values(state.mistakes)) {
    if (!m.resolved) continue;
    parts.mistakes += POINT_RULES.mistakeFixed;
    if (m.resolvedAt) add(m.resolvedAt, POINT_RULES.mistakeFixed);
  }
  for (const e of state.exams) {
    if (e.status !== "submitted") continue;
    parts.exams += POINT_RULES.examFinished;
    if (e.submittedAt) add(e.submittedAt, POINT_RULES.examFinished);
  }
  const total = parts.answers + parts.lessons + parts.flashcards + parts.mistakes + parts.exams;
  return { total, parts, byDay };
}
