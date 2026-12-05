/**
 * Exam session helpers: building, mutating and submitting sessions against the
 * study store. The store is the source of truth (saveExam on every change), so
 * a session survives refreshes.
 */
import { generateQuestion } from "@/lib/questions/registry";
import { gradeResponse } from "@/lib/questions/validate/validate";
import type { Response } from "@/lib/questions/types";
import { analyzeDiagnostic, buildDiagnostic, buildExam, scoreExam, type ExamConfig, type ExamItem, type ExamResponse, type ExamSession } from "@/lib/exams";
import { useStudy } from "@/lib/store/store";
import { uid } from "@/lib/utils";
import { hasResponse, serializeResponse } from "@/components/practice";

const SEPARATOR = " · ";

/** Config titles end with the unofficial disclaimer; surfaces show it separately. */
export function shortTitle(title: string): string {
  const i = title.indexOf(SEPARATOR);
  return i > 0 ? title.slice(0, i) : title;
}

export function emptyResponses(items: ExamItem[]): ExamResponse[] {
  return items.map(() => ({ response: null, flagged: false, timeMs: 0, visited: false }));
}

export function newSession(config: ExamConfig, items: ExamItem[], now: number, retakeOf?: string): ExamSession {
  return {
    id: uid("ex_"),
    config,
    items,
    responses: emptyResponses(items),
    startedAt: now,
    status: "in-progress",
    ...(retakeOf ? { retakeOf } : {}),
  };
}

/** Build and save a session from a config. Returns null when no questions could be built. */
export function createSession(config: ExamConfig, retakeOf?: string): ExamSession | null {
  const items = buildExam(config);
  if (items.length === 0) return null;
  const session = newSession({ ...config, questionCount: items.length }, items, Date.now(), retakeOf);
  useStudy.getState().saveExam(session);
  return session;
}

/** Build and save a diagnostic session (untimed, no calculator restriction). */
export function createDiagnosticSession(seed: number): ExamSession | null {
  const built = buildDiagnostic(seed);
  if (built.items.length === 0) return null;
  const session = newSession({ ...built.config, timeLimitMin: null }, built.items, Date.now());
  useStudy.getState().saveExam(session);
  return session;
}

export function sessionHref(s: Pick<ExamSession, "id" | "config" | "status">): string {
  if (s.config.kind === "diagnostic") return `/diagnostic?id=${encodeURIComponent(s.id)}`;
  return s.status === "in-progress" ? `/exams/take?id=${encodeURIComponent(s.id)}` : `/exams/results?id=${encodeURIComponent(s.id)}`;
}

export function answeredCount(session: ExamSession): number {
  return session.responses.filter((r) => hasResponse(r.response)).length;
}

export function patchResponse(session: ExamSession, index: number, patch: Partial<ExamResponse>): ExamSession {
  return { ...session, responses: session.responses.map((r, i) => (i === index ? { ...r, ...patch } : r)) };
}

export function addTime(session: ExamSession, index: number, ms: number): ExamSession {
  const r = session.responses[index];
  if (!r) return session;
  return patchResponse(session, index, { timeMs: r.timeMs + Math.max(0, Math.round(ms)), visited: true });
}

export function sessionActiveMs(session: ExamSession): number {
  return session.responses.reduce((a, r) => a + r.timeMs, 0);
}

export function setStoredResponse(session: ExamSession, index: number, response: Response): ExamSession {
  return patchResponse(session, index, { response: hasResponse(response) ? response : null, visited: true });
}

/**
 * Submit: add the open time segment, score, save the result, and record each
 * answered item as an Attempt so mastery and the mistake notebook update.
 * Idempotent: returns null if the session is not in progress.
 */
export function submitSession(sessionId: string, activeIndex: number, segmentMs: number, now = Date.now()): ExamSession | null {
  const store = useStudy.getState();
  const current = store.exams.find((e) => e.id === sessionId);
  if (!current || current.status !== "in-progress") return null;
  const timed = addTime(current, activeIndex, segmentMs);
  const result = scoreExam(timed);
  const submitted: ExamSession = { ...timed, status: "submitted", submittedAt: now, result };
  store.saveExam(submitted);

  const mode = submitted.config.kind === "diagnostic" ? "diagnostic" : "exam";
  submitted.items.forEach((item, i) => {
    const res = submitted.responses[i];
    const r = result.items[i];
    if (!res || !r || !r.answered || !res.response) return;
    const q = generateQuestion(item.templateId, item.difficulty, item.seed);
    const graded = gradeResponse(q, res.response);
    store.recordAttempt({
      questionId: q.id,
      templateId: q.templateId,
      skillId: q.skillId,
      unitId: q.unitId as ExamItem["unitId"],
      difficulty: q.difficulty,
      seed: q.seed,
      mode,
      correct: r.correct,
      score: r.score,
      response: serializeResponse(res.response, q.answer),
      hintsUsed: 0,
      revealed: false,
      timeMs: res.timeMs,
      misconception: r.misconception,
      formIssue: graded.formIssue ? true : undefined,
      sessionId: submitted.id,
    });
  });

  if (submitted.config.kind === "diagnostic") {
    const analysis = analyzeDiagnostic(submitted, result);
    useStudy.getState().saveDiagnostic({
      ts: now,
      examSessionId: submitted.id,
      estimates: analysis.estimates,
      recommendedLessonIds: analysis.recommendedLessonIds,
      gaps: analysis.gaps.map((g) => g.skillId),
    });
  }
  return submitted;
}

export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}
