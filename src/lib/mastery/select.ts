/**
 * Adaptive question selection.
 *  - Skill weight by mode (higher = more likely):
 *      practice: 0.4 + (1 - estimate) + 0.4 * reviewDue
 *      review:   0.2 + reviewPriority (only skills with evidence, if any)
 *      fix:      0.2 + 2 * (1 - estimate) + 0.3 * recent misses (last 6 attempts)
 *      mixed:    average of the above
 *    The skill of the most recent attempt is down-weighted x0.3 so skills interleave.
 *  - Template: never the same template as the last attempt (unless it's the only one); templates seen
 *    less recently in this skill's last 10 attempts are favoured.
 *  - Difficulty: fixed if requested, else recommendedDifficulty of the skill ('fix' steps one level easier),
 *    snapped to the template's supported levels.
 *  - Seed: deterministic from rngSeed; never a (template, difficulty, seed) already in the log.
 */
import { createRng, hashString, type Rng } from "@/lib/math/rng";
import { supportedDifficulty, templatesForSkill } from "@/lib/questions/registry";
import type { Difficulty } from "@/lib/questions/types";
import type { Attempt } from "@/lib/store/types";
import { masteryOf } from "./model";
import type { MasteryMap } from "./types";

export type SelectMode = "practice" | "review" | "fix" | "mixed";

export interface ChooseQuestionInput {
  skillIds: readonly string[];
  masteries: MasteryMap;
  attempts: readonly Attempt[];
  rngSeed: number | string;
  mode: SelectMode;
  /** Fixed difficulty override. */
  difficulty?: Difficulty;
  /** Extra seeds to avoid (e.g. already shown this session). */
  avoid?: readonly { templateId: string; seed: number }[];
}

export interface ChosenQuestion {
  templateId: string;
  skillId: string;
  difficulty: Difficulty;
  seed: number;
}

function weightedPick<T>(items: readonly { item: T; w: number }[], rng: Rng): T {
  const total = items.reduce((s, x) => s + Math.max(0, x.w), 0);
  if (total <= 0) return items[Math.floor(rng.next() * items.length)]!.item;
  let r = rng.next() * total;
  for (const x of items) {
    r -= Math.max(0, x.w);
    if (r <= 0) return x.item;
  }
  return items[items.length - 1]!.item;
}

export function skillWeight(skillId: string, masteries: MasteryMap, attempts: readonly Attempt[], mode: SelectMode): number {
  const m = masteryOf(masteries, skillId);
  const missesRecent = attempts.filter((a) => a.skillId === skillId).slice(-6).filter((a) => !a.correct).length;
  const practice = 0.4 + (1 - m.estimate) + (m.reviewDue ? 0.4 : 0);
  const review = 0.2 + m.reviewPriority + (m.attempts === 0 ? -0.1 : 0);
  const fix = 0.2 + 2 * (1 - m.estimate) + 0.3 * missesRecent;
  if (mode === "practice") return practice;
  if (mode === "review") return review;
  if (mode === "fix") return fix;
  return (practice + review + fix) / 3;
}

export function chooseNextQuestion(input: ChooseQuestionInput): ChosenQuestion | null {
  const { masteries, attempts, mode } = input;
  const rng = createRng(hashString(`${input.rngSeed}|${attempts.length}|${input.skillIds.join(",")}|${mode}`));
  let pool = [...new Set(input.skillIds)].filter((id) => templatesForSkill(id).length > 0);
  if (pool.length === 0) return null;
  if (mode === "review") {
    const seen = pool.filter((id) => masteryOf(masteries, id).attempts > 0);
    if (seen.length) pool = seen;
  }

  const ordered = [...attempts].sort((a, b) => a.ts - b.ts);
  const last = ordered[ordered.length - 1];

  // Never serve the same template twice in a row: drop skills whose only template was just used (unless nothing else is left).
  const fresh = pool.filter((id) => templatesForSkill(id).some((t) => t.id !== last?.templateId));
  if (fresh.length > 0) pool = fresh;

  const skillId = weightedPick(
    pool.map((id) => ({
      item: id,
      w: skillWeight(id, masteries, ordered, mode) * (pool.length > 1 && last?.skillId === id ? 0.3 : 1),
    })),
    rng,
  );

  const templates = templatesForSkill(skillId);
  const candidates = templates.length > 1 ? templates.filter((t) => t.id !== last?.templateId) : templates;
  const recentOfSkill = ordered.filter((a) => a.skillId === skillId).slice(-10);
  const template = weightedPick(
    candidates.map((t) => ({ item: t, w: 1 / (1 + recentOfSkill.filter((a) => a.templateId === t.id).length) })),
    rng,
  );

  const m = masteryOf(masteries, skillId);
  const wanted = input.difficulty ?? (Math.max(1, m.recommendedDifficulty - (mode === "fix" ? 1 : 0)) as Difficulty);
  const difficulty = supportedDifficulty(template, wanted);

  const taken = new Set<number>();
  for (const a of attempts) if (a.templateId === template.id && a.difficulty === difficulty) taken.add(a.seed);
  for (const a of input.avoid ?? []) if (a.templateId === template.id) taken.add(a.seed);
  let seed = rng.int(1, 2_147_483_646);
  for (let i = 0; i < 64 && taken.has(seed); i++) seed = rng.int(1, 2_147_483_646);
  while (taken.has(seed)) seed++;

  return { templateId: template.id, skillId, difficulty, seed };
}
