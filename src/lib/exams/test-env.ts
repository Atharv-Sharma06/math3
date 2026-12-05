/**
 * Synthetic question pool used by the exam tests so they do not depend on how
 * many real templates exist yet. Every skill gets 3 simple numeric templates.
 */
import { SKILLS, unitOfSkill } from "@/lib/curriculum";
import { createRng, hashString } from "@/lib/math/rng";
import type { Difficulty, Question, QuestionFormat, QuestionTemplate } from "@/lib/questions/types";
import type { ExamEnv } from "./env";

const FORMATS: QuestionFormat[][] = [["numeric"], ["multiple-choice"], ["word-problem"]];

export function makeFakeEnv(opts: { skillsWithout?: string[] } = {}): ExamEnv {
  const templates: QuestionTemplate[] = [];
  for (const s of SKILLS) {
    if (opts.skillsWithout?.includes(s.id)) continue;
    for (let k = 0; k < 3; k++) {
      templates.push({
        id: `${s.id}.fake${k}`,
        skillId: s.id,
        title: `${s.name} ${k}`,
        difficulties: [1, 2, 3, 4, 5],
        formats: FORMATS[k]!,
        calculator: k === 2 ? "required" : "optional",
        seconds: 60,
        generate({ rng, difficulty }) {
          const a = rng.int(2, 60);
          const b = rng.int(2, 60);
          return {
            prompt: `In ${s.id} variant ${k}, compute $${a}+${b}$ (level ${difficulty}).`,
            answer: { kind: "numeric", value: a + b },
            answerDisplay: String(a + b),
            hints: ["Add the two numbers.", "Line up the digits."],
            solution: [{ text: "Add them." }, { text: "State the sum.", math: `${a}+${b}=${a + b}` }],
            params: { a, b },
          };
        },
      });
    }
  }
  const byId = new Map(templates.map((t) => [t.id, t]));
  return {
    templates,
    generate(templateId: string, difficulty: Difficulty, seed: number): Question {
      const t = byId.get(templateId);
      if (!t) throw new Error(`Unknown template ${templateId}`);
      const rng = createRng(hashString(`${templateId}|${difficulty}|${seed}`));
      const body = t.generate({ rng, difficulty });
      return {
        ...body,
        id: `${templateId}#${difficulty}#${seed}`,
        templateId,
        skillId: t.skillId,
        unitId: unitOfSkill(t.skillId) ?? "f",
        difficulty,
        seed,
        title: t.title,
        calculator: t.calculator ?? "optional",
      };
    },
  };
}
