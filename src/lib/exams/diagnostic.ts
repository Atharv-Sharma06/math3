/**
 * Diagnostic placement test: ~32 items covering foundation skills and the key
 * skills of all eight units, plus analysis that turns the result into skill
 * estimates, prerequisite gaps, a lesson list and a two-week focus schedule.
 */
import {
  LESSON_ORDER,
  SKILLS,
  UNITS,
  getLesson,
  getSkill,
  prerequisiteClosure,
  primaryLessonForSkill,
} from "@/lib/curriculum";
import { UNIT_IDS, type UnitId } from "@/lib/curriculum/types";
import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import type { Difficulty } from "@/lib/questions/types";
import { apportion, deriveSeed, unitRank } from "./build";
import { defaultExamEnv, type ExamEnv } from "./env";
import { examTitle } from "./presets";
import { responseToText } from "./format";
import type { ExamConfig, ExamItem, ExamResult, ExamSession } from "./types";

/** Foundation skills tested (one item each). */
export const DIAGNOSTIC_FOUNDATION_SKILLS = [
  "f.integer-signs",
  "f.distribute-combine",
  "f.fractions",
  "f.exponent-rules",
  "f.solve-linear",
  "f.factoring-basics",
  "f.radicals",
  "f.pythagorean",
] as const;

/** Priority list of key skills per unit; the first three with questions available are tested. */
export const DIAGNOSTIC_KEY_SKILLS: Record<UnitId, readonly string[]> = {
  u1: ["u1.inverse-algebraic", "u1.transformations", "u1.abs-equations", "u1.domain-range", "u1.piecewise-eval", "u1.systems-substitution", "u1.quadratic-solve"],
  u2: ["u2.remainder-factor-theorem", "u2.find-all-zeros", "u2.end-behavior", "u2.synthetic-division", "u2.write-from-roots", "u2.zeros-multiplicity"],
  u3: ["u3.solve-exp", "u3.log-properties", "u3.compound-interest", "u3.exp-log-convert", "u3.solve-log", "u3.growth-decay"],
  u4: ["u4.circle-equation", "u4.pyramid-cone", "u4.sphere", "u4.prism-cylinder", "u4.circle-complete-square", "u4.composite-solids"],
  u5: ["u5.central-inscribed-angles", "u5.arc-length", "u5.tangent-properties", "u5.segments-in-circles", "u5.parallelogram-properties", "u5.sector-area"],
  u6: ["u6.simplify-rational", "u6.solve-rational", "u6.add-subtract-rational", "u6.holes-va", "u6.horizontal-asymptotes", "u6.rational-domain"],
  u7: ["u7.deg-rad", "u7.unit-circle-values", "u7.sinusoid-features", "u7.reference-angles", "u7.coterminal", "u7.arc-length-radians"],
  u8: ["u8.margin-of-error", "u8.bias", "u8.sampling-methods", "u8.study-types", "u8.population-sample", "u8.confidence-interval"],
};

export interface DiagnosticBuild {
  config: ExamConfig;
  items: ExamItem[];
}

const UNIT_DIFFICULTIES: Difficulty[] = [2, 2, 3];
const FOUNDATION_DIFFICULTIES: Difficulty[] = [1, 2, 1, 2, 1, 2, 1, 2];

export function buildDiagnostic(seed: number, env: ExamEnv = defaultExamEnv): DiagnosticBuild {
  const hasQuestions = (id: string) => env.templates.some((t) => t.skillId === id);
  const picks: { skillId: string; difficulty: Difficulty }[] = [];
  DIAGNOSTIC_FOUNDATION_SKILLS.forEach((id, i) => {
    if (hasQuestions(id)) picks.push({ skillId: id, difficulty: FOUNDATION_DIFFICULTIES[i % FOUNDATION_DIFFICULTIES.length]! });
  });
  for (const u of UNIT_IDS) {
    const chosen = DIAGNOSTIC_KEY_SKILLS[u].filter(hasQuestions).slice(0, 3);
    // Top up from any other skill of the unit if a key skill has no questions yet.
    if (chosen.length < 3) {
      for (const s of SKILLS.filter((x) => x.group === u && hasQuestions(x.id) && !chosen.includes(x.id))) {
        if (chosen.length >= 3) break;
        chosen.push(s.id);
      }
    }
    chosen.forEach((id, i) => picks.push({ skillId: id, difficulty: UNIT_DIFFICULTIES[i]! }));
  }

  const items: ExamItem[] = [];
  const used = new Set<string>();
  picks.forEach((p, slot) => {
    const templates = env.templates.filter((t) => t.skillId === p.skillId);
    // Prefer a template that natively supports the target difficulty; rotate by seed.
    const native = templates.filter((t) => t.difficulties.includes(p.difficulty));
    const pool = native.length > 0 ? native : templates;
    for (let attempt = 0; attempt < 12; attempt++) {
      const t = pool[(Math.abs(seed) + slot + attempt) % pool.length]!;
      const s = deriveSeed(seed, slot, attempt);
      try {
        const q = env.generate(t.id, p.difficulty, s);
        if (used.has(q.prompt)) continue;
        used.add(q.prompt);
        items.push({
          index: 0,
          templateId: t.id,
          skillId: t.skillId,
          unitId: q.unitId as ExamItem["unitId"],
          difficulty: q.difficulty,
          seed: s,
        });
        return;
      } catch {
        /* try another seed/template */
      }
    }
  });
  items.sort((a, b) => unitRank(a.unitId) - unitRank(b.unitId));
  items.forEach((it, i) => (it.index = i));

  return {
    config: {
      kind: "diagnostic",
      title: examTitle("Diagnostic placement test"),
      unitIds: [...UNIT_IDS],
      questionCount: items.length,
      difficulty: "mixed",
      timeLimitMin: 45,
      calculator: "allowed",
      skillIds: [...new Set(items.map((i) => i.skillId))],
      seed,
    },
    items,
  };
}

/* ------------------------------------------------------------------ */
/* Analysis                                                            */
/* ------------------------------------------------------------------ */

export interface DiagnosticGap {
  skillId: string;
  name: string;
  estimate: number;
  /** Later skills (from tested or untested areas) that depend on this one. */
  blocks: string[];
  blockedUnits: UnitId[];
  foundation: boolean;
}

export interface DiagnosticExplanation {
  itemIndex: number;
  skillId: string;
  title: string;
  yourAnswer: string;
  unanswered: boolean;
  correctAnswer: string;
  misconception?: string;
  /** RichText walkthrough of the worked solution. */
  explanation: string;
}

export interface ScheduleDay {
  day: number;
  focus: string;
  unitId?: UnitId | "f";
  skillIds: string[];
  lessonIds: string[];
  activity: string;
}

export interface DiagnosticAnalysis {
  /** 0..1 mastery estimate for each TESTED skill only. */
  estimates: Record<string, number>;
  tested: string[];
  /** Skills with no diagnostic evidence (do not treat as weak or strong). */
  untested: string[];
  gaps: DiagnosticGap[];
  recommendedLessonIds: string[];
  schedule: ScheduleDay[];
  explanations: DiagnosticExplanation[];
}

const CORRECT_EST: Record<number, number> = { 1: 0.62, 2: 0.75, 3: 0.85, 4: 0.9, 5: 0.92 };
const WRONG_EST: Record<number, number> = { 1: 0.08, 2: 0.2, 3: 0.3, 4: 0.35, 5: 0.35 };
const WEAK_THRESHOLD = 0.5;

export function estimateFromItem(difficulty: number, correct: boolean, score: number, answered: boolean): number {
  if (correct) return CORRECT_EST[difficulty] ?? 0.75;
  if (!answered) return 0.15;
  const base = WRONG_EST[difficulty] ?? 0.2;
  return Math.min(0.55, base + 0.35 * Math.max(0, Math.min(1, score)));
}

function stepsToRichText(steps: { text: string; math?: string }[]): string {
  return steps.map((s, i) => `${i + 1}. ${s.text}${s.math ? ` $${s.math}$` : ""}`).join("\n");
}

export function analyzeDiagnostic(session: ExamSession, result: ExamResult, env: ExamEnv = defaultExamEnv): DiagnosticAnalysis {
  // ---- estimates (average across items of the same skill) -------------------
  const acc: Record<string, number[]> = {};
  session.items.forEach((item, i) => {
    const r = result.items[i];
    // A skipped question is NOT evidence of weakness: the skill stays "not assessed"
    // unless another question on it was answered. (Never fabricate a low estimate.)
    if (!r || !r.answered) return;
    (acc[item.skillId] ??= []).push(estimateFromItem(item.difficulty, r.correct, r.score, r.answered));
  });
  const estimates: Record<string, number> = {};
  for (const [id, list] of Object.entries(acc)) estimates[id] = list.reduce((a, b) => a + b, 0) / list.length;
  const tested = Object.keys(estimates);
  const testedSet = new Set(tested);
  const untested = SKILLS.map((s) => s.id).filter((id) => !testedSet.has(id));
  const weak = tested.filter((id) => estimates[id]! < WEAK_THRESHOLD);
  const weakSet = new Set(weak);

  // ---- prerequisite gaps ----------------------------------------------------
  const closures = new Map(SKILLS.map((s) => [s.id, prerequisiteClosure(s.id)]));
  const gaps: DiagnosticGap[] = [];
  for (const id of weak) {
    const skill = getSkill(id);
    if (!skill) continue;
    const blocks = SKILLS.filter((s) => s.id !== id && (closures.get(s.id) ?? []).includes(id)).map((s) => s.id);
    const foundation = skill.group === "f";
    // A unit skill is a "gap" when it blocks skills in later units.
    const blockedUnits = [...new Set(blocks.map((b) => getSkill(b)?.group).filter((g): g is UnitId => !!g && g !== "f" && (foundation || unitRank(g) > unitRank(skill.group))))] as UnitId[];
    if (foundation || blockedUnits.length > 0) {
      gaps.push({ skillId: id, name: skill.name, estimate: estimates[id]!, blocks, blockedUnits: blockedUnits.sort((a, b) => unitRank(a) - unitRank(b)), foundation });
    }
  }
  gaps.sort((a, b) => Number(b.foundation) - Number(a.foundation) || b.blockedUnits.length - a.blockedUnits.length || a.estimate - b.estimate);

  // ---- recommended lessons ---------------------------------------------------
  const lessonScore = new Map<string, number>();
  const gapLessons = new Set<string>();
  const gapIds = new Set(gaps.map((g) => g.skillId));
  const addLessons = (skillId: string, weight: number, fromGap: boolean) => {
    const lesson = primaryLessonForSkill(skillId);
    if (!lesson) return;
    lessonScore.set(lesson.id, (lessonScore.get(lesson.id) ?? 0) + weight);
    if (fromGap) gapLessons.add(lesson.id);
  };
  for (const id of weak) {
    const deficit = 1 - estimates[id]!;
    const blocking = gaps.find((g) => g.skillId === id)?.blocks.length ?? 0;
    addLessons(id, deficit * (1 + blocking * 0.1), gapIds.has(id));
    // Weak foundation prerequisites of this skill that have no lesson of their own: surface the skill's own lesson.
  }
  // Also pull in the lessons of unlearned prerequisites of weak unit skills (prereqs the student missed).
  for (const id of weak) {
    for (const pre of closures.get(id) ?? []) if (weakSet.has(pre)) addLessons(pre, (1 - estimates[pre]!) * 0.5, true);
  }
  const lessonOrder = (id: string) => LESSON_ORDER.get(id) ?? 9999;
  const gapFirst = [...gapLessons].sort((a, b) => lessonOrder(a) - lessonOrder(b));
  const rest = [...lessonScore.keys()]
    .filter((id) => !gapLessons.has(id))
    .sort((a, b) => lessonScore.get(b)! - lessonScore.get(a)! || lessonOrder(a) - lessonOrder(b));
  const recommendedLessonIds = [...gapFirst, ...rest].filter((id) => !!getLesson(id)).slice(0, 15);

  // ---- two-week schedule -----------------------------------------------------
  const schedule = buildSchedule(weak, estimates, gaps);

  // ---- explanations ----------------------------------------------------------
  const explanations: DiagnosticExplanation[] = [];
  session.items.forEach((item, i) => {
    const r = result.items[i];
    if (!r || r.correct || !r.answered) return;
    const q = env.generate(item.templateId, item.difficulty, item.seed);
    const resp = session.responses[i];
    const misId = r.misconception;
    const mis = misId ? MISCONCEPTIONS[misId] : undefined;
    const lead = mis ? `**Likely slip: ${mis.label.toLowerCase()}.** ${mis.tip}\n\n` : "";
    explanations.push({
      itemIndex: i,
      skillId: item.skillId,
      title: q.title,
      yourAnswer: r.answered ? responseToText(q, resp?.response) : "",
      unanswered: !r.answered,
      correctAnswer: q.answerDisplay,
      misconception: misId,
      explanation: `${lead}${stepsToRichText(q.solution)}`,
    });
  });

  return { estimates, tested, untested, gaps, recommendedLessonIds, schedule, explanations };
}

function buildSchedule(weak: string[], estimates: Record<string, number>, gaps: DiagnosticGap[]): ScheduleDay[] {
  const TOTAL = 14;
  const days: ScheduleDay[] = [];
  const foundationWeak = weak.filter((id) => getSkill(id)?.group === "f").sort((a, b) => estimates[a]! - estimates[b]!);
  const byUnit = new Map<UnitId, string[]>();
  for (const id of weak) {
    const g = getSkill(id)?.group;
    if (g && g !== "f") byUnit.set(g, [...(byUnit.get(g) ?? []), id]);
  }
  type Area = { unitId: UnitId | "f"; skills: string[]; weight: number; label: string };
  const areas: Area[] = [];
  if (foundationWeak.length > 0) {
    areas.push({ unitId: "f", skills: foundationWeak, weight: Math.min(3, foundationWeak.length), label: "Foundations: " + foundationWeak.map((id) => getSkill(id)!.name.toLowerCase()).slice(0, 3).join(", ") });
  }
  for (const u of UNIT_IDS) {
    const skills = byUnit.get(u);
    if (!skills) continue;
    const unit = UNITS.find((x) => x.id === u)!;
    areas.push({ unitId: u, skills, weight: skills.length, label: `Unit ${unit.number}: ${unit.shortTitle}` });
  }

  const studyDays = TOTAL - 2; // last two days: mixed review + practice test
  if (areas.length === 0) {
    // No weak areas: sample practice tests through the course.
    for (let d = 1; d <= TOTAL; d++) {
      const u = UNIT_IDS[(d - 1) % UNIT_IDS.length]!;
      const unit = UNITS.find((x) => x.id === u)!;
      days.push({
        day: d,
        focus: `Unit ${unit.number} stretch practice`,
        unitId: u,
        skillIds: [],
        lessonIds: [],
        activity: `Take a Unit ${unit.number} practice test at Honors and Advanced difficulty and review anything you miss.`,
      });
    }
    return days;
  }
  // Merge the lightest areas until they fit in the available days.
  while (areas.length > studyDays) {
    areas.sort((a, b) => a.weight - b.weight);
    const a = areas.shift()!;
    areas[0]!.skills.push(...a.skills);
    areas[0]!.weight += a.weight;
  }
  areas.sort((a, b) => unitRank(a.unitId) - unitRank(b.unitId));
  const extra = apportion(areas.map((a, i) => ({ key: String(i), weight: a.weight })), studyDays - areas.length);
  let day = 1;
  areas.forEach((a, i) => {
    const n = 1 + (extra[String(i)] ?? 0);
    const ordered = [...a.skills].sort((x, y) => estimates[x]! - estimates[y]!);
    const chunk = Math.ceil(ordered.length / n);
    for (let k = 0; k < n; k++) {
      const part = ordered.slice(k * chunk, (k + 1) * chunk);
      const skillIds = part.length > 0 ? part : ordered.slice(0, chunk);
      const lessonIds = [...new Set(skillIds.map((s) => primaryLessonForSkill(s)?.id).filter((x): x is string => !!x))].sort((x, y) => (LESSON_ORDER.get(x) ?? 0) - (LESSON_ORDER.get(y) ?? 0));
      days.push({
        day: day++,
        focus: a.label,
        unitId: a.unitId,
        skillIds,
        lessonIds,
        activity:
          a.unitId === "f"
            ? "Short targeted practice on the foundations that later units depend on, then redo the diagnostic questions you missed."
            : lessonIds.length > 0
              ? "Read the lesson, work its examples, then practice the weakest skills until you get three in a row right."
              : "Practice the weakest skills until you get three in a row right.",
      });
    }
  });
  const allWeak = [...weak].sort((x, y) => estimates[x]! - estimates[y]!);
  days.push({
    day: day++,
    focus: "Mixed review of weak skills",
    skillIds: allWeak.slice(0, 8),
    lessonIds: [],
    activity: "Mix questions from every weak skill so you practice choosing the right method, not just repeating one.",
  });
  days.push({
    day: day++,
    focus: "Practice test and retake",
    skillIds: [],
    lessonIds: [],
    activity: `Take a targeted retake built from the ${gaps.length > 0 ? "gaps and " : ""}skills you missed and compare it with this diagnostic.`,
  });
  return days;
}
