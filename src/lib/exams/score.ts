/**
 * Scoring, time analysis and retakes.
 */
import { SKILLS } from "@/lib/curriculum";
import { hashString } from "@/lib/math/rng";
import { gradeResponse } from "@/lib/questions/validate/validate";
import type { MisconceptionId } from "@/lib/questions/misconceptions";
import { defaultExamEnv, type ExamEnv } from "./env";
import { eocDomainOfSkill } from "./domains";
import { isBlankResponse } from "./format";
import { unitRank } from "./build";
import type {
  EocDomain,
  ExamConfig,
  ExamItem,
  ExamResponse,
  ExamResult,
  ExamSession,
  ItemResult,
  TimeAnalysis,
} from "./types";

export const DEFAULT_ITEM_SECONDS = 90;
export const SLOW_FACTOR = 2;

function expectedMsFor(item: ExamItem, env: ExamEnv): number {
  const t = env.templates.find((x) => x.id === item.templateId);
  return (t?.seconds ?? DEFAULT_ITEM_SECONDS) * 1000;
}

const bump = (rec: Record<string, { correct: number; total: number }>, key: string, correct: boolean) => {
  const r = (rec[key] ??= { correct: 0, total: 0 });
  r.total++;
  if (correct) r.correct++;
};

/** Pacing analysis for a set of items and the time spent on each. */
export function analyzeTime(
  items: ExamItem[],
  responses: ExamResponse[],
  results: Pick<ItemResult, "correct" | "answered">[] | null,
  timeLimitMin: number | null,
  env: ExamEnv = defaultExamEnv,
): TimeAnalysis {
  let totalMs = 0;
  const unitAgg: Record<string, { ms: number; n: number }> = {};
  const slowItems: TimeAnalysis["slowItems"] = [];
  const rushedWrong: number[] = [];
  const unvisited: number[] = [];
  items.forEach((item, i) => {
    const r = responses[i];
    const t = r?.timeMs ?? 0;
    totalMs += t;
    if (!r?.visited && t === 0) {
      unvisited.push(i);
      return;
    }
    const u = (unitAgg[item.unitId] ??= { ms: 0, n: 0 });
    u.ms += t;
    u.n++;
    const expected = expectedMsFor(item, env);
    if (t > SLOW_FACTOR * expected) {
      slowItems.push({ index: i, skillId: item.skillId, timeMs: t, expectedMs: expected, ratio: t / expected });
    }
    const res = results?.[i];
    if (res && res.answered && !res.correct && t < expected / 4) rushedWrong.push(i);
  });
  const byUnit: TimeAnalysis["byUnit"] = {};
  for (const [k, v] of Object.entries(unitAgg)) byUnit[k as keyof TimeAnalysis["byUnit"]] = { avgMs: v.ms / v.n, items: v.n };
  const visited = items.length - unvisited.length;
  const limitMs = timeLimitMin == null ? null : timeLimitMin * 60_000;
  return {
    totalMs,
    limitMs,
    overLimit: limitMs != null && totalMs > limitMs,
    avgMsPerItem: visited > 0 ? totalMs / visited : 0,
    byUnit,
    slowItems: slowItems.sort((a, b) => b.ratio - a.ratio),
    rushedWrong,
    unvisited,
  };
}

/** Grade a whole session. Regenerates every question from (templateId, difficulty, seed). */
export function scoreExam(session: ExamSession, env: ExamEnv = defaultExamEnv): ExamResult {
  const byUnit: ExamResult["byUnit"] = {};
  const bySkill: ExamResult["bySkill"] = {};
  const byDomain: Partial<Record<EocDomain, { correct: number; total: number }>> = {};
  const misc = new Map<MisconceptionId, number>();
  const items: ItemResult[] = [];
  let points = 0;
  let correct = 0;
  let answered = 0;
  let totalTimeMs = 0;

  session.items.forEach((item, i) => {
    const q = env.generate(item.templateId, item.difficulty, item.seed);
    const resp = session.responses[i];
    const timeMs = resp?.timeMs ?? 0;
    totalTimeMs += timeMs;
    const has = !!resp && !isBlankResponse(resp.response);
    let itemResult: ItemResult;
    if (!has) {
      itemResult = { correct: false, score: 0, timeMs, answered: false };
    } else {
      const g = gradeResponse(q, resp!.response!);
      const isCorrect = g.correct && !g.parseError;
      itemResult = {
        correct: isCorrect,
        score: isCorrect ? 1 : g.parseError ? 0 : Math.max(0, Math.min(1, g.score)),
        misconception: isCorrect ? undefined : g.misconception,
        timeMs,
        answered: true,
      };
      answered++;
    }
    if (itemResult.correct) correct++;
    points += itemResult.score;
    if (itemResult.misconception) misc.set(itemResult.misconception, (misc.get(itemResult.misconception) ?? 0) + 1);
    items.push(itemResult);
    bump(byUnit as Record<string, { correct: number; total: number }>, item.unitId, itemResult.correct);
    bump(bySkill, item.skillId, itemResult.correct);
    bump(byDomain as Record<string, { correct: number; total: number }>, eocDomainOfSkill(item.skillId), itemResult.correct);
  });

  const total = session.items.length;
  const skillOrder = new Map(SKILLS.map((s, i) => [s.id, i]));
  const recommendedSkills = Object.entries(bySkill)
    .filter(([, v]) => v.correct < v.total)
    .sort((a, b) => {
      const accA = a[1].correct / a[1].total;
      const accB = b[1].correct / b[1].total;
      return accA - accB || b[1].total - b[1].correct - (a[1].total - a[1].correct) || (skillOrder.get(a[0]) ?? 0) - (skillOrder.get(b[0]) ?? 0);
    })
    .map(([id]) => id);

  return {
    score: total > 0 ? points / total : 0,
    correct,
    total,
    answered,
    byUnit,
    bySkill,
    totalTimeMs,
    items,
    recommendedSkills,
    misconceptions: [...misc.entries()].map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count),
    byDomain,
    time: analyzeTime(session.items, session.responses, items, session.config.timeLimitMin, env),
  };
}

/**
 * A new exam config aimed at the skills missed in `session`, same size,
 * with a new seed and every original question excluded (so all questions are new).
 * The caller should set `retakeOf` on the new session.
 */
export function buildRetake(session: ExamSession, now: number, env: ExamEnv = defaultExamEnv): ExamConfig {
  const result = session.result ?? scoreExam(session, env);
  const missed = new Set<string>();
  session.items.forEach((it, i) => {
    if (!result.items[i]?.correct) missed.add(it.skillId);
  });
  const ordered = [...missed].sort((a, b) => {
    const ia = result.recommendedSkills.indexOf(a);
    const ib = result.recommendedSkills.indexOf(b);
    return ia - ib;
  });
  const units = [...new Set(ordered.map((s) => SKILLS.find((x) => x.id === s)?.group).filter((g): g is NonNullable<typeof g> => !!g && g !== "f"))]
    .sort((a, b) => unitRank(a) - unitRank(b));
  const seed = (hashString(`retake|${session.config.seed}|${session.id}|${now}`) % 2_000_000_000) + 1;
  return {
    kind: "retake",
    title: `Targeted retake · Unofficial practice — original questions, not affiliated with NCDPI`,
    unitIds: (units.length > 0 ? units : session.config.unitIds) as ExamConfig["unitIds"],
    questionCount: session.items.length,
    difficulty: session.config.difficulty,
    timeLimitMin: session.config.timeLimitMin,
    calculator: session.config.calculator,
    skillIds: ordered.length > 0 ? ordered : undefined,
    seed,
    excludeQuestionIds: session.items.map((it) => `${it.templateId}#${it.difficulty}#${it.seed}`),
  };
}

/** One-line pacing advice for the results screen. */
export function paceSummary(time: TimeAnalysis, itemCount: number): string {
  if (time.limitMs != null && time.overLimit) return "You went over the time limit. Practice moving on from slow items and returning to them.";
  if (time.slowItems.length === 0 && time.unvisited.length === 0) return "Your pacing was steady.";
  const parts: string[] = [];
  if (time.slowItems.length > 0) parts.push(`${time.slowItems.length} of ${itemCount} items took more than twice the expected time`);
  if (time.unvisited.length > 0) parts.push(`${time.unvisited.length} ${time.unvisited.length === 1 ? "was" : "were"} never opened`);
  return parts.join("; ") + ".";
}
