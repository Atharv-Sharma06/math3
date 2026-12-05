import { getSkill } from "@/lib/curriculum";
import type { SkillMastery } from "@/lib/mastery";
import { difficultyLabel, type Difficulty } from "@/lib/questions/types";
import type { SessionConfig } from "./config";
import { STATUS_LABEL } from "./config";

/** Plain-language reasons for the question the student is looking at. */
export function whySeeing(config: SessionConfig, skillId: string, difficulty: Difficulty, m: SkillMastery, phase: 1 | 2, now: number): string[] {
  const name = getSkill(skillId)?.name ?? skillId;
  const out: string[] = [];
  if (config.kind === "template") out.push("You chose this question type, so every question here uses it with new numbers.");
  else if (config.kind === "skill" || config.kind === "lesson") out.push(`You are practicing "${name}"${config.kind === "lesson" ? " from this lesson" : ""}.`);
  else if (config.kind === "unit") out.push(`Mixed review picks skills from the unit, favoring ones you know less well. This one is "${name}".`);
  else if (config.kind === "review") {
    const days = m.lastPracticed ? Math.max(1, Math.round((now - m.lastPracticed) / 86_400_000)) : null;
    out.push(`Review mode serves skills that are due. "${name}" ${days ? `was last practiced ${days} day${days === 1 ? "" : "s"} ago and ` : ""}is predicted to be fading from memory.`);
  } else if (config.fix) {
    out.push(
      phase === 1
        ? `Fix mode starts with foundation drills for "${config.fix.title}", one level easier than your usual so you can rebuild the habit.`
        : `The foundation drills went well, so now you are back on the original skills where the mistakes happened.`,
    );
  }
  if (m.attempts === 0) out.push("You have not practiced this skill yet, so there is no estimate. Early questions help calibrate the level.");
  else out.push(`Your estimated mastery is ${Math.round(m.estimate * 100)}% (${STATUS_LABEL[m.status].toLowerCase()}) after ${m.attempts} attempt${m.attempts === 1 ? "" : "s"}.`);
  out.push(
    config.difficulty
      ? `Difficulty is fixed at ${difficultyLabel(difficulty)} by your choice.`
      : `Difficulty adapts to your mastery. ${difficultyLabel(difficulty)} is the recommended level right now.`,
  );
  return out;
}
