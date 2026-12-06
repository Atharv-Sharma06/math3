import { masteryOf, type MasteryMap, type SkillStatus } from "@/lib/mastery";

/**
 * Mastery levels in plain words. They are a friendlier name for the skill
 * statuses the app already computes from the answer log (nothing new is stored):
 *
 *   untested             -> Not started
 *   insufficient, weak   -> Attempted   (tried it, but few answers or recent gaps)
 *   developing           -> Familiar
 *   proficient           -> Proficient
 *   mastered             -> Mastered
 *   review-due           -> Needs review (was solid, but it has been a while)
 */
export type MasteryLevel = "not-started" | "attempted" | "familiar" | "proficient" | "mastered" | "review";

/** The four levels a student climbs, weakest to strongest. */
export const LEVEL_ORDER = ["attempted", "familiar", "proficient", "mastered"] as const satisfies readonly MasteryLevel[];

export const ALL_LEVELS: readonly MasteryLevel[] = ["not-started", "attempted", "familiar", "proficient", "mastered", "review"];

export const LEVEL_META: Record<MasteryLevel, { label: string; description: string }> = {
  "not-started": { label: "Not started", description: "You have not practiced this skill yet." },
  attempted: { label: "Attempted", description: "You have tried it, but there are few answers so far or recent ones show gaps." },
  familiar: { label: "Familiar", description: "Getting there. Keep practicing; the harder questions are still ahead." },
  proficient: { label: "Proficient", description: "Solid. You answer most questions on your own." },
  mastered: { label: "Mastered", description: "Strong, recent and independent. Come back to it now and then to keep it fresh." },
  review: { label: "Needs review", description: "You had this, but it has been a while. A short practice session brings it back." },
};

export function levelOf(status: SkillStatus): MasteryLevel {
  switch (status) {
    case "mastered":
      return "mastered";
    case "proficient":
      return "proficient";
    case "developing":
      return "familiar";
    case "weak":
    case "insufficient":
      return "attempted";
    case "review-due":
      return "review";
    default:
      return "not-started";
  }
}

export function skillLevel(masteries: MasteryMap, skillId: string): MasteryLevel {
  return levelOf(masteryOf(masteries, skillId).status);
}

export function emptyLevelCounts(): Record<MasteryLevel, number> {
  return { "not-started": 0, attempted: 0, familiar: 0, proficient: 0, mastered: 0, review: 0 };
}

/** How many of the given skills sit at each level. */
export function levelCounts(masteries: MasteryMap, skillIds: readonly string[]): Record<MasteryLevel, number> {
  const out = emptyLevelCounts();
  for (const id of skillIds) out[skillLevel(masteries, id)]++;
  return out;
}
