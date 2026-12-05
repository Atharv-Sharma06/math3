/**
 * Struggle diagnosis: WHY is the student missing questions?
 *  1. misconception  - the same tagged error recurs (across skills) in recent wrong answers; mapped through
 *                      MISCONCEPTIONS[id].remediation to foundation skills that are not yet solid.
 *  2. prerequisite   - a weak skill sits on top of a weak prerequisite (root cause first).
 *  3. skill          - a weak skill with no better explanation.
 * Recency: wrong attempts are weighted 0.5^(ageDays/14); only the last 120 days / 150 misses are considered.
 */
import { SKILLS, getSkill, primaryLessonForSkill, prerequisiteClosure } from "@/lib/curriculum";
import { MISCONCEPTIONS, type MisconceptionId } from "@/lib/questions/misconceptions";
import { templatesForSkill } from "@/lib/questions/registry";
import type { Attempt } from "@/lib/store/types";
import { DAY_MS, isIndependent, masteryOf } from "./model";
import { isStrong, type MasteryMap } from "./types";

export interface StruggleDiagnosis {
  id: string;
  kind: "misconception" | "prerequisite" | "skill";
  title: string;
  explanation: string;
  /** Optional one-line fix from the misconception taxonomy. */
  tip?: string;
  evidence: {
    /** Number of wrong answers behind this item. */
    count: number;
    /** Distinct skills affected / involved. */
    skills: number;
    affectedSkillIds: string[];
    lastTs: number | null;
    misconception?: MisconceptionId;
  };
  targetSkillIds: string[];
  templateIds: string[];
  lessonId?: string;
  /** 0..1, used for ranking. */
  severity: number;
}

const WINDOW_DAYS = 120;
const MAX_WRONG = 150;
const HALF_LIFE_DAYS = 14;

function skillName(id: string) {
  return getSkill(id)?.name ?? id;
}

function templatesFor(skillIds: readonly string[], perSkill = 2): string[] {
  const out: string[] = [];
  for (const id of skillIds) {
    const ts = [...templatesForSkill(id)].sort((a, b) => Math.min(...a.difficulties) - Math.min(...b.difficulties) || (a.id < b.id ? -1 : 1));
    out.push(...ts.slice(0, perSkill).map((t) => t.id));
  }
  return out;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

export function diagnoseStruggles(attempts: readonly Attempt[], masteries: MasteryMap, now: number): StruggleDiagnosis[] {
  const out: StruggleDiagnosis[] = [];
  const sorted = [...attempts].sort((a, b) => a.ts - b.ts);
  const cutoff = now - WINDOW_DAYS * DAY_MS;
  const wrong = sorted.filter((a) => !a.correct && a.ts >= cutoff && a.ts <= now).slice(-MAX_WRONG);

  /* ---- 1. misconceptions ---- */
  const groups = new Map<MisconceptionId, Attempt[]>();
  for (const a of wrong) {
    if (!a.misconception || !(a.misconception in MISCONCEPTIONS)) continue;
    const list = groups.get(a.misconception) ?? [];
    list.push(a);
    groups.set(a.misconception, list);
  }
  for (const [id, list] of groups) {
    const info = MISCONCEPTIONS[id];
    const lastTs = Math.max(...list.map((a) => a.ts));
    const affected = [...new Set(list.map((a) => a.skillId))];
    const weighted = list.reduce((s, a) => s + Math.pow(0.5, Math.max(0, now - a.ts) / DAY_MS / HALF_LIFE_DAYS), 0);
    // Resolved? three clean answers on the affected skills since the last occurrence.
    const cleanSince = sorted.filter((a) => a.ts > lastTs && a.correct && isIndependent(a) && affected.includes(a.skillId)).length;
    if (weighted < 1.5 || list.length < 2 || cleanSince >= 3) continue;

    const bySkill = new Map<string, number>();
    for (const a of list) bySkill.set(a.skillId, (bySkill.get(a.skillId) ?? 0) + 1);
    const topSkill = [...bySkill.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))[0]![0];

    const remediation: string[] = info.remediation.filter((sid) => !!getSkill(sid));
    let targets = remediation.filter((sid) => !isStrong(masteryOf(masteries, sid).status));
    const foundationShaky = targets.length > 0;
    if (!foundationShaky) targets = [topSkill];

    const where =
      bySkill.size > 1
        ? `across ${plural(bySkill.size, "skill")}, most often in "${skillName(topSkill)}"`
        : `in "${skillName(topSkill)}"`;
    const fix = foundationShaky
      ? `A short drill on ${targets.map((t) => `"${skillName(t)}"`).join(" and ")} should fix this faster than redoing the whole unit.`
      : `Your foundations look solid, so this is a habit: slow down on that step in "${skillName(topSkill)}".`;

    out.push({
      id: `misconception:${id}`,
      kind: "misconception",
      title: info.label,
      explanation: `You've missed ${plural(list.length, "question")} because of ${info.label.toLowerCase()} ${where}. ${info.description} ${fix}`,
      tip: info.tip,
      evidence: { count: list.length, skills: bySkill.size, affectedSkillIds: affected, lastTs, misconception: id },
      targetSkillIds: targets,
      templateIds: templatesFor(targets),
      lessonId: primaryLessonForSkill(targets[0]!)?.id,
      severity: Math.min(1, 0.25 + 0.12 * weighted + 0.05 * bySkill.size),
    });
  }

  /* ---- 2. weak prerequisites of weak skills ---- */
  const weakIds = SKILLS.filter((s) => masteryOf(masteries, s.id).status === "weak").map((s) => s.id);
  const weakSet = new Set(weakIds);
  const dependents = new Map<string, string[]>();
  for (const w of weakIds) {
    for (const p of prerequisiteClosure(w)) {
      if (weakSet.has(p)) dependents.set(p, [...(dependents.get(p) ?? []), w]);
    }
  }
  const explained = new Set<string>();
  for (const [prereq, deps] of dependents) {
    const m = masteryOf(masteries, prereq);
    const isRoot = !prerequisiteClosure(prereq).some((q) => weakSet.has(q));
    const named = deps.slice(0, 2).map((d) => `"${skillName(d)}"`).join(" and ");
    deps.forEach((d) => explained.add(d));
    out.push({
      id: `prerequisite:${prereq}`,
      kind: "prerequisite",
      title: `Shaky foundation: ${skillName(prereq)}`,
      explanation: `${named}${deps.length > 2 ? ` and ${deps.length - 2} more` : ""} ${deps.length === 1 ? "builds" : "build"} on "${skillName(prereq)}", where you've got ${m.correct} of ${m.attempts} right. Strengthen that first.`,
      evidence: { count: m.incorrect, skills: deps.length + 1, affectedSkillIds: [prereq, ...deps], lastTs: m.lastPracticed },
      targetSkillIds: [prereq],
      templateIds: templatesFor([prereq], 3),
      lessonId: primaryLessonForSkill(prereq)?.id,
      severity: Math.min(1, 0.4 + 0.15 * deps.length + 0.2 * (1 - m.estimate) + (isRoot ? 0.1 : 0)),
    });
  }

  /* ---- 3. plain weak skills ---- */
  for (const id of weakIds) {
    const m = masteryOf(masteries, id);
    const hintNote = m.hintRate >= 0.5 ? " You often needed hints or the solution." : "";
    out.push({
      id: `skill:${id}`,
      kind: "skill",
      title: `${skillName(id)} needs work`,
      explanation: `You've got ${m.correct} of ${m.attempts} right on "${skillName(id)}"${m.recentAccuracy < 0.5 ? " and your last few were mostly misses" : ""}.${hintNote} Practice it at an easier level first.`,
      evidence: { count: m.incorrect, skills: 1, affectedSkillIds: [id], lastTs: m.lastPracticed },
      targetSkillIds: [id],
      templateIds: templatesFor([id], 3),
      lessonId: primaryLessonForSkill(id)?.id,
      severity: Math.min(0.9, 0.2 + 0.6 * (1 - m.estimate)) * (explained.has(id) ? 0.8 : 1),
    });
  }

  const kindRank = { misconception: 0, prerequisite: 1, skill: 2 } as const;
  return out.sort((a, b) => b.severity - a.severity || kindRank[a.kind] - kindRank[b.kind] || (a.id < b.id ? -1 : 1));
}
