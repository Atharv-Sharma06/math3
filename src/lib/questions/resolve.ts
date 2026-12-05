/**
 * Resolve any stored question id back into a renderable question:
 *  - template questions: "<templateId>#<difficulty>#<seed>" → regenerate (sync)
 *  - hand-written lesson checkpoints: "lesson-check.<lessonId>.<checkpointId>#…"
 *    → looked up in the lesson content, which is loaded lazily so pages that
 *    never need it don't bundle all lesson text.
 */
import { getSkill } from "@/lib/curriculum";
import { parseQuestionId, regenerate } from "./registry";
import type { Question } from "./types";

const LESSON_CHECK = /^lesson-check\.([^.#]+)\.([^#]+)/;

export function isLessonCheckId(questionId: string): boolean {
  return LESSON_CHECK.test(questionId);
}

/** Synchronous resolution (template questions only). */
export function resolveQuestionSync(questionId: string): Question | null {
  return isLessonCheckId(questionId) ? null : regenerate(questionId);
}

/** Resolves template questions and hand-written lesson checkpoints. */
export async function resolveQuestion(questionId: string, skillId?: string): Promise<Question | null> {
  const m = LESSON_CHECK.exec(questionId);
  if (!m) return regenerate(questionId);
  const [, lessonId, checkpointId] = m;
  const { getLessonContent } = await import("@/content/lessons");
  const content = getLessonContent(lessonId!);
  const cp = content?.checkpoints.find((c) => c.id === checkpointId);
  if (!cp) return null;
  if ("templateId" in cp.question) {
    const parsed = parseQuestionId(questionId);
    return regenerate(`${cp.question.templateId}#${cp.question.difficulty}#${parsed?.seed ?? 1}`);
  }
  const q = cp.question;
  const sid = skillId ?? "";
  return {
    ...q,
    id: questionId,
    templateId: `lesson-check.${lessonId}.${checkpointId}`,
    skillId: sid,
    unitId: (getSkill(sid)?.group ?? "f") as Question["unitId"],
    difficulty: 2,
    seed: 0,
    title: content?.objectives[0] ?? "Lesson checkpoint",
    calculator: "optional",
  };
}
