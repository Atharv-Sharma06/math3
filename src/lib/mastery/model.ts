/**
 * Skill mastery model
 * ===================
 * The attempt log is the single source of truth; everything here is a pure
 * function of (attempts, now).
 *
 * Evidence per attempt i (ordered newest = rank 0):
 *   independent  = no hints and the solution was not revealed
 *   credit c_i   = revealed            -> 0                        (no credit)
 *                  correct             -> S(d) * H(hints)          (hint-discounted)
 *                  incorrect           -> 0.3 * score              (small partial credit)
 *     S(d) = min(1, 0.78 + 0.055 d)     difficulty scale: easy-only success caps below 0.85
 *     H(h) = 1, 0.7, 0.5, 0.35 for 0, 1, 2, 3+ hints
 *   weight w_i   = Rec(rank) * D_i * R_i
 *     Rec(rank) = 0.5^(rank / 12)       recency (older evidence matters less)
 *     D_i       = correct ? 0.6 + 0.2 d : 1.3 - 0.15 d
 *                  hard successes are strong evidence of skill; easy misses are strong evidence of weakness
 *     R_i       = revealed ? 0.3 : 1    (a revealed solution is weak evidence)
 *   raw estimate = (P*K + sum w_i c_i) / (K + sum w_i),   prior P = 0.3, prior mass K = 1
 *   Exam, diagnostic, mastery and practice attempts all count fully.
 *
 * Retention (spaced review):
 *   m            = clamp((raw - 0.4) / 0.6, 0, 1)^1.5
 *   halfLife H   = 2 * (1 + 14 m) days          (2 days when shaky ... 30 days when truly mastered)
 *   R(t)         = 0.5^(t / H)                  t = days since last practice
 *   estimate     = P + (raw - P) * R(t)         when raw > P (weak estimates are not "improved" by waiting)
 *   nextReviewAt = last + H * log2(1 / 0.7)     (retention falls to 70%)
 *   reviewDue    = now >= nextReviewAt and the skill has reached proficiency once
 *
 * Evidence amount E = sum Rec(rank) * (revealed ? 0.3 : hinted ? 0.7 : 1);  confidence = 1 - exp(-E / 5).
 * Plain evidence count N = sum (revealed ? 0.3 : hinted ? 0.7 : 1) (no recency) is used for the 'insufficient' cut.
 *
 * Status:
 *   untested      no attempts
 *   insufficient  some attempts but N < 2.5 (too little evidence to judge; NOT weak)
 *   mastered      >= 5 attempts, >= 3 independent correct at difficulty >= 2, recent accuracy >= 0.8,
 *                 raw estimate >= 0.85, decayed estimate >= 0.85, not yet due for review
 *   review-due    met the mastery rules on the raw estimate but retention has decayed (nextReviewAt passed)
 *   weak          estimate < 0.45
 *   developing    0.45 <= estimate < 0.70, or estimate >= 0.70 with confidence < 0.5
 *   proficient    estimate >= 0.70 (and not mastered)
 *
 * Adaptive difficulty: start at level 2. Replay attempts in order; independent correct answers
 * at >= the current level extend a streak, 3 in a row raise the level; 2 misses among the last 3
 * outcomes at the current level lower it (hinted-correct answers are neutral).
 */
import { SKILLS } from "@/lib/curriculum";
import type { Attempt } from "@/lib/store/types";
import type { Difficulty } from "@/lib/questions/types";
import type { MisconceptionId } from "@/lib/questions/misconceptions";
import type { MasteryMap, SkillMastery, SkillStatus } from "./types";

export const DAY_MS = 86_400_000;
export const PRIOR = 0.3;
const PRIOR_MASS = 1;
export const REVIEW_RETENTION = 0.7;
export const WEAK_BELOW = 0.45;
export const PROFICIENT_AT = 0.7;
export const MASTERED_AT = 0.85;
const RECENT_WINDOW = 8;
const MIN_EVIDENCE = 2.5;

export const isIndependent = (a: Attempt) => a.hintsUsed === 0 && !a.revealed;

function difficultyScale(d: number) {
  return Math.min(1, 0.78 + 0.055 * d);
}
function hintFactor(h: number) {
  return h <= 0 ? 1 : h === 1 ? 0.7 : h === 2 ? 0.5 : 0.35;
}
export function attemptCredit(a: Attempt): number {
  if (a.revealed) return 0;
  if (a.correct) return difficultyScale(a.difficulty) * hintFactor(a.hintsUsed);
  return 0.3 * Math.max(0, Math.min(1, a.score));
}
function attemptWeight(a: Attempt, rank: number): number {
  const rec = Math.pow(0.5, rank / 12);
  const d = a.correct && !a.revealed ? 0.6 + 0.2 * a.difficulty : 1.3 - 0.15 * a.difficulty;
  return rec * d * (a.revealed ? 0.3 : 1);
}

export function halfLifeDays(raw: number): number {
  const m = Math.pow(Math.max(0, Math.min(1, (raw - 0.4) / 0.6)), 1.5);
  return 2 * (1 + 14 * m);
}

function adaptiveDifficulty(sorted: Attempt[]): Difficulty {
  let level = 2;
  let streak = 0;
  let window: boolean[] = [];
  for (const a of sorted) {
    if (a.correct && !a.revealed && a.hintsUsed > 0) continue; // neutral
    const ok = a.correct && isIndependent(a);
    if (ok) {
      if (a.difficulty >= level) {
        streak++;
        window.push(true);
      }
      // easier-than-level successes carry no ramp signal
    } else {
      streak = 0;
      window.push(false);
    }
    window = window.slice(-3);
    if (streak >= 3 && level < 5) {
      level++;
      streak = 0;
      window = [];
    } else if (window.filter((w) => !w).length >= 2 && level > 1) {
      level--;
      streak = 0;
      window = [];
    }
  }
  return level as Difficulty;
}

function emptyMastery(skillId: string): SkillMastery {
  return {
    skillId,
    attempts: 0,
    correct: 0,
    incorrect: 0,
    independentCorrect: 0,
    accuracy: 0,
    recentAccuracy: 0,
    timeMs: 0,
    avgTimeMs: 0,
    hintRate: 0,
    maxDifficultyMastered: 0,
    lastPracticed: null,
    estimate: 0,
    confidence: 0,
    status: "untested",
    reviewDue: false,
    nextReviewAt: null,
    reviewPriority: 0.4,
    recommendedDifficulty: 2,
    topMisconceptions: [],
  };
}

/** Core computation over one skill's attempts (any order). */
export function masteryFromAttempts(skillId: string, skillAttempts: readonly Attempt[], now: number): SkillMastery {
  if (skillAttempts.length === 0) return emptyMastery(skillId);
  const sorted = [...skillAttempts].sort((a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1));
  const n = sorted.length;
  const last = sorted[n - 1]!;

  let correct = 0;
  let independentCorrect = 0;
  let timeMs = 0;
  let hinted = 0;
  let num = PRIOR * PRIOR_MASS;
  let den = PRIOR_MASS;
  let evidence = 0;
  const indByDiff: Record<number, number> = {};
  const miscs = new Map<MisconceptionId, number>();

  sorted.forEach((a, i) => {
    const rank = n - 1 - i;
    if (a.correct) correct++;
    if (a.correct && isIndependent(a)) {
      independentCorrect++;
      indByDiff[a.difficulty] = (indByDiff[a.difficulty] ?? 0) + 1;
    }
    timeMs += Math.max(0, a.timeMs || 0);
    if (a.hintsUsed > 0 || a.revealed) hinted++;
    const w = attemptWeight(a, rank);
    num += w * attemptCredit(a);
    den += w;
    evidence += Math.pow(0.5, rank / 12) * (a.revealed ? 0.3 : a.hintsUsed > 0 ? 0.7 : 1);
    if (!a.correct && a.misconception) miscs.set(a.misconception, (miscs.get(a.misconception) ?? 0) + 1);
  });
  // The hint/reveal discount above uses evidence *amount*; raw attempt counts feed the thresholds.
  const nPlain = sorted.reduce((s, a) => s + (a.revealed ? 0.3 : a.hintsUsed > 0 ? 0.7 : 1), 0);

  const raw = num / den;
  const recent = sorted.slice(-RECENT_WINDOW);
  const recentAccuracy = recent.filter((a) => a.correct && !a.revealed).length / recent.length;

  let maxDifficultyMastered: 0 | Difficulty = 0;
  for (const d of [1, 2, 3, 4, 5] as const) if ((indByDiff[d] ?? 0) >= 2) maxDifficultyMastered = d;

  const lastPracticed = last.ts;
  const ageDays = Math.max(0, (now - lastPracticed) / DAY_MS);
  const half = halfLifeDays(raw);
  const retention = Math.pow(0.5, ageDays / half);
  const estimate = raw > PRIOR ? PRIOR + (raw - PRIOR) * retention : raw;
  const nextReviewAt = lastPracticed + half * Math.log2(1 / REVIEW_RETENTION) * DAY_MS;
  const confidence = 1 - Math.exp(-evidence / 5);

  const qualified =
    n >= 5 &&
    sorted.filter((a) => a.correct && isIndependent(a) && a.difficulty >= 2).length >= 3 &&
    recentAccuracy >= 0.8 &&
    raw >= MASTERED_AT;
  const due = now >= nextReviewAt;

  let status: SkillStatus;
  if (nPlain < MIN_EVIDENCE) status = "insufficient";
  else if (qualified && due) status = "review-due";
  else if (qualified && estimate >= MASTERED_AT) status = "mastered";
  else if (estimate < WEAK_BELOW) status = "weak";
  else if (estimate < PROFICIENT_AT || confidence < 0.5) status = "developing";
  else status = "proficient";

  // Anything that reached proficiency can come due for review; weak/insufficient skills are "practice", not "review".
  const reviewDue = due && (status === "review-due" || status === "proficient" || status === "mastered" || status === "developing" && raw >= PROFICIENT_AT);

  const overdue = due ? Math.min(3, (now - nextReviewAt) / (half * DAY_MS)) : 0;
  const recentMisses = recent.filter((a) => !a.correct).length;
  let reviewPriority = (1 - estimate) + 0.5 * overdue + 0.08 * recentMisses;
  if (status === "weak") reviewPriority += 0.5;
  if (status === "review-due") reviewPriority += 0.3;
  if (status === "insufficient") reviewPriority += 0.2;

  return {
    skillId,
    attempts: n,
    correct,
    incorrect: n - correct,
    independentCorrect,
    accuracy: correct / n,
    recentAccuracy,
    timeMs,
    avgTimeMs: timeMs / n,
    hintRate: hinted / n,
    maxDifficultyMastered,
    lastPracticed,
    estimate: Math.max(0, Math.min(1, estimate)),
    confidence,
    status,
    reviewDue,
    nextReviewAt,
    reviewPriority,
    recommendedDifficulty: adaptiveDifficulty(sorted),
    topMisconceptions: [...miscs.entries()]
      .map(([id, count]) => ({ id, count }))
      .sort((a, b) => b.count - a.count || (a.id < b.id ? -1 : 1))
      .slice(0, 3),
  };
}

export function computeSkillMastery(skillId: string, attempts: readonly Attempt[], now: number): SkillMastery {
  return masteryFromAttempts(
    skillId,
    attempts.filter((a) => a.skillId === skillId),
    now,
  );
}

/** Mastery for every skill in the curriculum (one pass over the log). */
export function computeAllMastery(attempts: readonly Attempt[], now: number): MasteryMap {
  const by = new Map<string, Attempt[]>();
  for (const a of attempts) {
    const list = by.get(a.skillId);
    if (list) list.push(a);
    else by.set(a.skillId, [a]);
  }
  const out: MasteryMap = {};
  for (const s of SKILLS) out[s.id] = masteryFromAttempts(s.id, by.get(s.id) ?? [], now);
  return out;
}

/** Safe lookup that never returns undefined. */
export function masteryOf(masteries: MasteryMap, skillId: string): SkillMastery {
  return masteries[skillId] ?? emptyMastery(skillId);
}
