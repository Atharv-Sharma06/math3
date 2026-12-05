/**
 * Session configuration: parsed from /practice search params, frozen at
 * session start so the skill pool does not shift while the student works.
 */
import { GROUP_LABELS, getLesson, getSkill, primaryLessonForSkill, skillsForUnit, SKILLS } from "@/lib/curriculum";
import type { SkillGroup } from "@/lib/curriculum/types";
import { createRng, hashString } from "@/lib/math/rng";
import { chooseNextQuestion, masteryOf, type ChosenQuestion, type MasteryMap, type SelectMode, type SkillStatus, type StruggleDiagnosis } from "@/lib/mastery";
import { getTemplate, supportedDifficulty, templatesForSkill } from "@/lib/questions/registry";
import { DIFFICULTY_LEVELS, type Difficulty } from "@/lib/questions/types";
import type { Attempt, AttemptMode, Settings } from "@/lib/store/types";

export type SessionKind = "skill" | "unit" | "lesson" | "template" | "review" | "fix";

export interface FixPlan {
  diagnosisId: string;
  title: string;
  explanation: string;
  tip?: string;
  foundationSkillIds: string[];
  originalSkillIds: string[];
}

export interface SessionConfig {
  key: string;
  kind: SessionKind;
  title: string;
  description: string;
  skillIds: string[];
  templateId?: string;
  lessonId?: string;
  unitId?: SkillGroup;
  attemptMode: AttemptMode;
  selectMode: SelectMode;
  /** Fixed difficulty; undefined = adaptive. */
  difficulty?: Difficulty;
  /** Questions per session; null = unlimited. */
  length: number | null;
  fix?: FixPlan;
}

export interface RawParams {
  skill?: string;
  unit?: string;
  lesson?: string;
  template?: string;
  mode?: string;
  difficulty?: string;
  length?: string;
  focus?: string;
}

export function readParams(get: (k: string) => string | null): RawParams {
  const out: RawParams = {};
  for (const k of ["skill", "unit", "lesson", "template", "mode", "difficulty", "length", "focus"] as const) {
    const v = get(k);
    if (v) out[k] = v;
  }
  return out;
}

export function hasSessionParams(p: RawParams): boolean {
  return !!(p.skill || p.unit || p.lesson || p.template || p.mode === "fix" || p.mode === "review");
}

export function parseDifficulty(raw: string | undefined, settings: Pick<Settings, "defaultDifficulty">): Difficulty | undefined {
  if (raw === "adaptive") return undefined;
  const n = Number(raw);
  if (raw && Number.isInteger(n) && n >= 1 && n <= 5) return n as Difficulty;
  return settings.defaultDifficulty === "adaptive" ? undefined : settings.defaultDifficulty;
}

export function parseLength(raw: string | undefined): number | null {
  const n = Number(raw);
  return raw && Number.isInteger(n) && n > 0 && n <= 200 ? n : null;
}

export function practiceHref(p: Record<string, string | number | null | undefined>): string {
  const q = Object.entries(p)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
    .join("&");
  return q ? `/practice?${q}` : "/practice";
}

export function unitLabel(g: SkillGroup | string): string {
  return GROUP_LABELS[g as SkillGroup] ?? String(g);
}

export const DIFFICULTY_OPTIONS = [{ value: "adaptive", label: "Adaptive" }, ...DIFFICULTY_LEVELS.map((d) => ({ value: String(d.level), label: d.label }))] as const;

export type ConfigResult = { ok: true; config: SessionConfig } | { ok: false; error: string };

interface BuildCtx {
  masteries: MasteryMap;
  settings: Pick<Settings, "defaultDifficulty">;
}

export function buildConfig(p: RawParams, ctx: BuildCtx, key: string): ConfigResult {
  const difficulty = parseDifficulty(p.difficulty, ctx.settings);
  const length = parseLength(p.length);
  const base = { key, difficulty, length };
  const lesson = p.lesson ? getLesson(p.lesson) : undefined;
  if (p.lesson && !lesson) return { ok: false, error: "That lesson does not exist." };

  if (p.mode === "fix") {
    // Fix sessions are built from a FixPlan (see fix-plan.ts); a bare skill is allowed.
    if (p.skill) {
      const skill = getSkill(p.skill);
      if (!skill) return { ok: false, error: "That skill does not exist." };
      return {
        ok: true,
        config: {
          ...base,
          kind: "fix",
          title: `Fix: ${skill.name}`,
          description: "Targeted drill that starts a level easier and builds back up.",
          skillIds: [skill.id],
          attemptMode: "fix",
          selectMode: "fix",
          lessonId: lesson?.id,
          fix: {
            diagnosisId: `skill:${skill.id}`,
            title: skill.name,
            explanation: `Targeted practice on "${skill.name}".`,
            foundationSkillIds: [skill.id],
            originalSkillIds: [],
          },
        },
      };
    }
    return { ok: false, error: "fix-needs-plan" };
  }

  if (p.template) {
    const t = getTemplate(p.template);
    if (!t) return { ok: false, error: "That question type does not exist." };
    return {
      ok: true,
      config: {
        ...base,
        kind: "template",
        title: t.title || getSkill(t.skillId)?.name || t.id,
        description: "New numbers every time, same question type.",
        skillIds: [t.skillId],
        templateId: t.id,
        attemptMode: "practice",
        selectMode: "practice",
        lessonId: lesson?.id,
      },
    };
  }

  if (p.mode === "review") {
    const group = p.unit as SkillGroup | undefined;
    const due = SKILLS.filter((s) => (!group || s.group === group) && templatesForSkill(s.id).length > 0)
      .filter((s) => {
        const m = masteryOf(ctx.masteries, s.id);
        return m.attempts > 0 && m.reviewDue;
      })
      .sort((a, b) => masteryOf(ctx.masteries, b.id).reviewPriority - masteryOf(ctx.masteries, a.id).reviewPriority)
      .map((s) => s.id);
    return {
      ok: true,
      config: {
        ...base,
        kind: "review",
        title: "Review due skills",
        description: "Skills whose predicted retention has dropped. Quick refreshers keep them solid.",
        skillIds: due,
        unitId: group,
        attemptMode: "review",
        selectMode: "review",
      },
    };
  }

  if (p.skill) {
    const skill = getSkill(p.skill);
    if (!skill) return { ok: false, error: "That skill does not exist." };
    return {
      ok: true,
      config: {
        ...base,
        kind: "skill",
        title: skill.name,
        description: skill.description,
        skillIds: [skill.id],
        attemptMode: "practice",
        selectMode: "practice",
        lessonId: lesson?.id ?? primaryLessonForSkill(skill.id)?.id,
      },
    };
  }

  if (lesson) {
    const ids = lesson.skillIds.filter((id) => templatesForSkill(id).length > 0);
    return {
      ok: true,
      config: {
        ...base,
        kind: "lesson",
        title: lesson.title,
        description: "Practice on the skills this lesson covers.",
        skillIds: ids,
        lessonId: lesson.id,
        attemptMode: "practice",
        selectMode: "practice",
      },
    };
  }

  if (p.unit) {
    const group = p.unit as SkillGroup;
    if (!(group in GROUP_LABELS)) return { ok: false, error: "That unit does not exist." };
    const ids = skillsForUnit(group).map((s) => s.id).filter((id) => templatesForSkill(id).length > 0);
    return {
      ok: true,
      config: {
        ...base,
        kind: "unit",
        title: `${unitLabel(group)} mixed review`,
        description: "Skills from across the unit, weighted toward the ones you know least.",
        skillIds: ids,
        unitId: group,
        attemptMode: "practice",
        selectMode: "mixed",
      },
    };
  }
  return { ok: false, error: "Nothing to practice was selected." };
}

/** Turn a struggle diagnosis into a two-phase fix plan (foundation drills, then the original skill). */
export function fixPlanFromDiagnosis(d: StruggleDiagnosis): FixPlan {
  const foundation = d.targetSkillIds.filter((id) => templatesForSkill(id).length > 0);
  const originals = d.kind === "skill" ? [] : d.evidence.affectedSkillIds.filter((id) => !foundation.includes(id) && templatesForSkill(id).length > 0).slice(0, 3);
  return { diagnosisId: d.id, title: d.title, explanation: d.explanation, tip: d.tip, foundationSkillIds: foundation, originalSkillIds: originals };
}

export function configFromFixPlan(plan: FixPlan, base: { key: string; difficulty?: Difficulty; length: number | null }): SessionConfig {
  return {
    ...base,
    kind: "fix",
    title: "Fix my weaknesses",
    description: plan.title,
    skillIds: [...new Set([...plan.foundationSkillIds, ...plan.originalSkillIds])],
    attemptMode: "fix",
    selectMode: "fix",
    fix: plan,
  };
}

/** Fix sessions run foundation drills first, then switch to the original skills. */
export function fixPhase(config: SessionConfig, answers: { correct: boolean }[]): 1 | 2 {
  const f = config.fix;
  if (!f || f.originalSkillIds.length === 0) return 1;
  const correct = answers.filter((a) => a.correct).length;
  return (answers.length >= 3 && correct >= 2) || answers.length >= 6 ? 2 : 1;
}

export function poolFor(config: SessionConfig, phase: 1 | 2): string[] {
  if (config.fix && phase === 2) return config.fix.originalSkillIds;
  if (config.fix) return config.fix.foundationSkillIds;
  return config.skillIds;
}

export interface PickInput {
  config: SessionConfig;
  phase: 1 | 2;
  masteries: MasteryMap;
  attempts: readonly Attempt[];
  seedKey: string;
  avoid?: readonly { templateId: string; seed: number }[];
}

/** Next question for the session: adaptive across skills, or always one template with fresh seeds. */
export function pickNext(i: PickInput): ChosenQuestion | null {
  const { config } = i;
  if (config.templateId) {
    const t = getTemplate(config.templateId);
    if (!t) return null;
    const m = masteryOf(i.masteries, t.skillId);
    const difficulty = supportedDifficulty(t, config.difficulty ?? m.recommendedDifficulty);
    const taken = new Set<number>();
    for (const a of i.attempts) if (a.templateId === t.id && a.difficulty === difficulty) taken.add(a.seed);
    for (const a of i.avoid ?? []) if (a.templateId === t.id) taken.add(a.seed);
    const rng = createRng(hashString(`${i.seedKey}|${i.attempts.length}|${t.id}`));
    let seed = rng.int(1, 2_147_483_646);
    for (let n = 0; n < 64 && taken.has(seed); n++) seed = rng.int(1, 2_147_483_646);
    while (taken.has(seed)) seed++;
    return { templateId: t.id, skillId: t.skillId, difficulty, seed };
  }
  return chooseNextQuestion({
    skillIds: poolFor(config, i.phase),
    masteries: i.masteries,
    attempts: i.attempts,
    rngSeed: i.seedKey,
    mode: config.selectMode,
    difficulty: config.difficulty,
    avoid: i.avoid,
  });
}

export const STATUS_LABEL: Record<SkillStatus, string> = {
  untested: "Not started",
  insufficient: "Early",
  weak: "Weak",
  developing: "Developing",
  proficient: "Proficient",
  mastered: "Mastered",
  "review-due": "Review due",
};
