/**
 * The question source an exam is built from. Defaults to the real registry;
 * tests (and tools) can inject a different pool.
 */
import { TEMPLATES, generateQuestion } from "@/lib/questions/registry";
import type { Difficulty, Question, QuestionTemplate } from "@/lib/questions/types";

export interface ExamEnv {
  templates: readonly QuestionTemplate[];
  generate(templateId: string, difficulty: Difficulty, seed: number): Question;
}

export const defaultExamEnv: ExamEnv = {
  templates: TEMPLATES,
  generate: generateQuestion,
};
