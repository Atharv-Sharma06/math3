/**
 * Question template registry + deterministic generation.
 */
import { createRng, hashString } from "@/lib/math/rng";
import { getSkill, unitOfSkill } from "@/lib/curriculum";
import type { Difficulty, Question, QuestionTemplate } from "./types";
import { TEMPLATES as F } from "./templates/f";
import { TEMPLATES as U1 } from "./templates/u1";
import { TEMPLATES as U2 } from "./templates/u2";
import { TEMPLATES as U3 } from "./templates/u3";
import { TEMPLATES as U4 } from "./templates/u4";
import { TEMPLATES as U5 } from "./templates/u5";
import { TEMPLATES as U6 } from "./templates/u6";
import { TEMPLATES as U7 } from "./templates/u7";
import { TEMPLATES as U8 } from "./templates/u8";

export const TEMPLATES: QuestionTemplate[] = [...F, ...U1, ...U2, ...U3, ...U4, ...U5, ...U6, ...U7, ...U8];

const byId = new Map(TEMPLATES.map((t) => [t.id, t]));

export function getTemplate(id: string): QuestionTemplate | undefined {
  return byId.get(id);
}

export function templatesForSkill(skillId: string): QuestionTemplate[] {
  return TEMPLATES.filter((t) => t.skillId === skillId);
}

export function templatesForSkills(skillIds: readonly string[]): QuestionTemplate[] {
  const set = new Set(skillIds);
  return TEMPLATES.filter((t) => set.has(t.skillId));
}

/** Nearest supported difficulty for a template. */
export function supportedDifficulty(t: QuestionTemplate, d: Difficulty): Difficulty {
  if (t.difficulties.includes(d)) return d;
  let best = t.difficulties[0]!;
  for (const x of t.difficulties) if (Math.abs(x - d) < Math.abs(best - d)) best = x;
  return best;
}

export function questionId(templateId: string, difficulty: Difficulty, seed: number): string {
  return `${templateId}#${difficulty}#${seed}`;
}

export function parseQuestionId(id: string): { templateId: string; difficulty: Difficulty; seed: number } | null {
  const m = /^(.+)#([1-5])#(\d+)$/.exec(id);
  if (!m) return null;
  return { templateId: m[1]!, difficulty: Number(m[2]) as Difficulty, seed: Number(m[3]) };
}

/** Generate a fully specified question. Same inputs → identical question. */
export function generateQuestion(templateId: string, difficulty: Difficulty, seed: number): Question {
  const t = byId.get(templateId);
  if (!t) throw new Error(`Unknown template ${templateId}`);
  const d = supportedDifficulty(t, difficulty);
  const rng = createRng(hashString(`${templateId}|${d}|${seed}`));
  const body = t.generate({ rng, difficulty: d });
  const skill = getSkill(t.skillId);
  return {
    ...body,
    id: questionId(templateId, d, seed),
    templateId,
    skillId: t.skillId,
    unitId: unitOfSkill(t.skillId) ?? "f",
    difficulty: d,
    seed,
    title: t.title || skill?.name || templateId,
    calculator: body.calculator ?? t.calculator ?? "optional",
  };
}

export function regenerate(id: string): Question | null {
  const p = parseQuestionId(id);
  if (!p || !byId.has(p.templateId)) return null;
  return generateQuestion(p.templateId, p.difficulty, p.seed);
}
