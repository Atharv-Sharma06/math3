/**
 * Zod schema for imported progress files. Import is all-or-nothing: an
 * invalid file never partially overwrites local progress.
 */
import { z } from "zod";
import { DEFAULT_SETTINGS, type StudyState } from "./types";

const difficulty = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]);
const unitId = z.enum(["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8", "f"]);

const attempt = z.object({
  id: z.string(),
  ts: z.number(),
  questionId: z.string(),
  templateId: z.string(),
  skillId: z.string(),
  unitId,
  difficulty,
  seed: z.number(),
  mode: z.enum(["practice", "lesson-check", "mastery", "exam", "diagnostic", "fix", "review"]),
  correct: z.boolean(),
  score: z.number().min(0).max(1),
  response: z.string(),
  hintsUsed: z.number().int().min(0),
  revealed: z.boolean(),
  timeMs: z.number().min(0),
  misconception: z.string().optional(),
  formIssue: z.boolean().optional(),
  sessionId: z.string().optional(),
  lessonId: z.string().optional(),
});

const mistake = z.object({
  id: z.string(),
  attemptId: z.string(),
  questionId: z.string(),
  templateId: z.string(),
  skillId: z.string(),
  unitId,
  difficulty,
  seed: z.number(),
  ts: z.number(),
  response: z.string(),
  misconception: z.string().optional(),
  mode: attempt.shape.mode,
  resolveProgress: z.number(),
  resolved: z.boolean(),
  resolvedAt: z.number().optional(),
  count: z.number(),
});

const card = z.object({
  cardId: z.string(),
  phase: z.enum(["new", "learning", "review", "relearning"]),
  ease: z.number(),
  intervalDays: z.number(),
  step: z.number(),
  due: z.number(),
  reps: z.number(),
  lapses: z.number(),
  lastReviewed: z.number().optional(),
  suspended: z.boolean().optional(),
});

export const studyStateSchema = z.object({
  version: z.literal(1),
  createdAt: z.number(),
  settings: z
    .object({
      theme: z.enum(["system", "light", "dark"]),
      reducedMotion: z.enum(["system", "on", "off"]),
      defaultDifficulty: z.union([difficulty, z.literal("adaptive")]),
      mathEditor: z.boolean(),
      showTimer: z.boolean(),
      dailyGoalMinutes: z.number(),
      name: z.string(),
      tutor: z.object({ aiEnabled: z.boolean(), consent: z.boolean(), shareProgress: z.boolean() }),
    })
    .partial()
    .transform((s) => ({ ...DEFAULT_SETTINGS, ...s, tutor: { ...DEFAULT_SETTINGS.tutor, ...(s.tutor ?? {}) } })),
  attempts: z.array(attempt),
  mistakes: z.record(z.string(), mistake),
  lessons: z.record(z.string(), z.any()),
  cards: z.record(z.string(), card),
  reviewLog: z.array(z.any()),
  customCards: z.array(z.any()),
  bookmarks: z.object({ formulas: z.array(z.string()), lessons: z.array(z.string()) }),
  exams: z.array(z.any()),
  examDates: z.array(z.any()),
  diagnostics: z.array(z.any()),
  plan: z.any().nullable(),
  activity: z.record(z.string(), z.number()),
  lastLocation: z.object({ href: z.string(), title: z.string(), ts: z.number() }).nullable(),
});

export const EXPORT_KIND = "nc-math3-mastery-progress";

export function serializeState(state: StudyState): string {
  return JSON.stringify({ kind: EXPORT_KIND, exportedAt: new Date().toISOString(), state }, null, 0);
}

export function parseImport(text: string): { ok: true; state: StudyState } | { ok: false; error: string } {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "That file isn't valid JSON." };
  }
  const payload = raw && typeof raw === "object" && "state" in raw ? (raw as { state: unknown }).state : raw;
  const res = studyStateSchema.safeParse(payload);
  if (!res.success) {
    const issue = res.error.issues[0];
    return { ok: false, error: `This isn't a valid progress file (${issue?.path.join(".") || "root"}: ${issue?.message ?? "invalid"}).` };
  }
  return { ok: true, state: res.data as unknown as StudyState };
}
