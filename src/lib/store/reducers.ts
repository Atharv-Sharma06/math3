/**
 * Pure state transitions. The zustand store calls these, and tests exercise
 * them directly — so progress logic is verifiable without a browser.
 */
import { dayKey, uid } from "@/lib/utils";
import { newCard, schedule } from "@/lib/srs/scheduler";
import type { Grade } from "@/lib/srs/types";
import type { Attempt, LessonProgress, MistakeEntry, StudyState } from "./types";

/** Independent correct answers on new variations needed to resolve a mistake. */
export const RESOLVE_TARGET = 2;
const MAX_ATTEMPTS = 50_000;
const MAX_REVIEW_LOG = 20_000;

export type NewAttempt = Omit<Attempt, "id" | "ts"> & { id?: string; ts?: number };

export function applyAttempt(state: StudyState, input: NewAttempt, now = Date.now()): { state: StudyState; attempt: Attempt } {
  const attempt: Attempt = { ...input, id: input.id ?? uid("a_"), ts: input.ts ?? now };
  const attempts = [...state.attempts, attempt];
  if (attempts.length > MAX_ATTEMPTS) attempts.splice(0, attempts.length - MAX_ATTEMPTS);

  const mistakes: Record<string, MistakeEntry> = { ...state.mistakes };
  const independent = attempt.hintsUsed === 0 && !attempt.revealed;

  if (!attempt.correct) {
    const key = attempt.questionId;
    const existing = mistakes[key];
    mistakes[key] = {
      id: key,
      attemptId: attempt.id,
      questionId: attempt.questionId,
      templateId: attempt.templateId,
      skillId: attempt.skillId,
      unitId: attempt.unitId,
      difficulty: attempt.difficulty,
      seed: attempt.seed,
      ts: attempt.ts,
      response: attempt.response,
      misconception: attempt.misconception,
      mode: attempt.mode,
      resolveProgress: 0,
      resolved: false,
      count: (existing?.count ?? 0) + 1,
    };
    // A new miss on the same template resets progress on its other open mistakes.
    for (const m of Object.values(mistakes)) {
      if (!m.resolved && m.templateId === attempt.templateId && m.id !== key) mistakes[m.id] = { ...m, resolveProgress: 0 };
    }
  } else if (independent) {
    for (const m of Object.values(mistakes)) {
      if (m.resolved || m.questionId === attempt.questionId) continue;
      let gain = 0;
      if (m.templateId === attempt.templateId) gain = 1;
      else if (m.skillId === attempt.skillId) gain = 0.5;
      if (!gain) continue;
      const progress = m.resolveProgress + gain;
      mistakes[m.id] = progress >= RESOLVE_TARGET ? { ...m, resolveProgress: progress, resolved: true, resolvedAt: attempt.ts } : { ...m, resolveProgress: progress };
    }
  }

  const activity = { ...state.activity };
  const k = dayKey(attempt.ts);
  activity[k] = (activity[k] ?? 0) + Math.min(attempt.timeMs, 10 * 60_000);

  return { state: { ...state, attempts, mistakes, activity }, attempt };
}

export function touchLesson(state: StudyState, lessonId: string, now = Date.now()): StudyState {
  const prev = state.lessons[lessonId];
  const next: LessonProgress = prev
    ? { ...prev, lastOpened: now }
    : { lessonId, firstOpened: now, lastOpened: now, sectionsSeen: [], examplesCompleted: [], checkpointsPassed: [], masteryAttempts: 0, timeMs: 0 };
  return { ...state, lessons: { ...state.lessons, [lessonId]: next } };
}

function addUnique(list: string[], id: string): string[] {
  return list.includes(id) ? list : [...list, id];
}

export function lessonMark(
  state: StudyState,
  lessonId: string,
  field: "sectionsSeen" | "examplesCompleted" | "checkpointsPassed",
  id: string,
  now = Date.now(),
): StudyState {
  const s = touchLesson(state, lessonId, now);
  const lp = s.lessons[lessonId]!;
  return { ...s, lessons: { ...s.lessons, [lessonId]: { ...lp, [field]: addUnique(lp[field], id) } } };
}

export function lessonMastery(state: StudyState, lessonId: string, score: number, now = Date.now()): StudyState {
  const s = touchLesson(state, lessonId, now);
  const lp = s.lessons[lessonId]!;
  const best = Math.max(lp.masteryBest ?? 0, score);
  return {
    ...s,
    lessons: {
      ...s.lessons,
      [lessonId]: { ...lp, masteryAttempts: lp.masteryAttempts + 1, masteryBest: best, completedAt: best >= 0.8 ? (lp.completedAt ?? now) : lp.completedAt },
    },
  };
}

export function lessonTime(state: StudyState, lessonId: string, ms: number, now = Date.now()): StudyState {
  const s = touchLesson(state, lessonId, now);
  const lp = s.lessons[lessonId]!;
  const clamped = Math.max(0, Math.min(ms, 30 * 60_000));
  const k = dayKey(now);
  return {
    ...s,
    lessons: { ...s.lessons, [lessonId]: { ...lp, timeMs: lp.timeMs + clamped } },
    activity: { ...s.activity, [k]: (s.activity[k] ?? 0) + clamped },
  };
}

export function reviewCard(state: StudyState, cardId: string, grade: Grade, now = Date.now(), ms?: number): StudyState {
  const prev = state.cards[cardId] ?? newCard(cardId, now);
  const next = schedule(prev, grade, now);
  const reviewLog = [...state.reviewLog, { cardId, grade, ts: now, prevIntervalDays: prev.intervalDays, nextIntervalDays: next.intervalDays, ms }];
  if (reviewLog.length > MAX_REVIEW_LOG) reviewLog.splice(0, reviewLog.length - MAX_REVIEW_LOG);
  const k = dayKey(now);
  return {
    ...state,
    cards: { ...state.cards, [cardId]: next },
    reviewLog,
    activity: { ...state.activity, [k]: (state.activity[k] ?? 0) + Math.min(ms ?? 8000, 120_000) },
  };
}
