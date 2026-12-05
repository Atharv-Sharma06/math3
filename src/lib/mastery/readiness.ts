/**
 * Exam readiness.
 *   score = weighted mean skill estimate over the exam's skills (untested = 0, supplemental skills weigh 0.5),
 *           blended 80/20 with exam-mode accuracy when the student has >= 8 exam-mode answers on these units.
 *   level:
 *     not-enough-data  coverage < 0.3 or fewer than 10 attempts on these skills (never claims readiness)
 *     not-ready        score < 0.45
 *     getting-there    0.45 <= score < 0.70, or 0.70+ with coverage < 0.7
 *     ready            0.70 <= score, unless the 'strong' bar below is met
 *     strong           score >= 0.85, coverage >= 0.9, and < 20% weak skills
 */
import { SKILLS, getSkill } from "@/lib/curriculum";
import type { Attempt } from "@/lib/store/types";
import { masteryOf } from "./model";
import type { MasteryMap } from "./types";

export type ReadinessLevel = "not-enough-data" | "not-ready" | "getting-there" | "ready" | "strong";

export interface ExamReadiness {
  score: number;
  level: ReadinessLevel;
  /** Weakest skills that have evidence (lowest estimate first, max 6). */
  weakest: string[];
  untested: string[];
  coverage: number;
  summary: string;
}

export const READINESS_LABELS: Record<ReadinessLevel, string> = {
  "not-enough-data": "Not enough data",
  "not-ready": "Not ready yet",
  "getting-there": "Getting there",
  ready: "Ready",
  strong: "Strong",
};

export function examReadiness(unitIds: readonly string[], masteries: MasteryMap, attempts: readonly Attempt[]): ExamReadiness {
  const units = new Set(unitIds);
  const skills = SKILLS.filter((s) => units.has(s.group));
  if (skills.length === 0) {
    return { score: 0, level: "not-enough-data", weakest: [], untested: [], coverage: 0, summary: "No units selected for this exam." };
  }
  let num = 0;
  let den = 0;
  let touched = 0;
  let attemptCount = 0;
  let weakCount = 0;
  const untested: string[] = [];
  const evidence: { id: string; est: number }[] = [];
  for (const s of skills) {
    const m = masteryOf(masteries, s.id);
    const w = s.supplemental ? 0.5 : 1;
    num += w * (m.status === "untested" ? 0 : m.estimate);
    den += w;
    attemptCount += m.attempts;
    if (m.attempts === 0) untested.push(s.id);
    else {
      touched++;
      evidence.push({ id: s.id, est: m.estimate });
    }
    if (m.status === "weak") weakCount++;
  }
  let score = num / den;
  const coverage = touched / skills.length;

  const skillSet = new Set(skills.map((s) => s.id));
  const exam = attempts.filter((a) => a.mode === "exam" && skillSet.has(a.skillId));
  if (exam.length >= 8) score = 0.8 * score + 0.2 * (exam.filter((a) => a.correct).length / exam.length);

  const weakFrac = weakCount / skills.length;
  let level: ReadinessLevel;
  if (coverage < 0.3 || attemptCount < 10) level = "not-enough-data";
  else if (score < 0.45) level = "not-ready";
  else if (score < 0.7 || coverage < 0.7) level = "getting-there";
  else if (score >= 0.85 && coverage >= 0.9 && weakFrac < 0.2) level = "strong";
  else level = "ready";

  const weakest = evidence
    .sort((a, b) => a.est - b.est || (a.id < b.id ? -1 : 1))
    .slice(0, 6)
    .filter((e) => e.est < 0.85)
    .map((e) => e.id);

  const pct = Math.round(score * 100);
  const names = weakest.slice(0, 3).map((id) => `"${getSkill(id)?.name ?? id}"`).join(", ");
  let summary: string;
  switch (level) {
    case "not-enough-data":
      summary = `Not enough practice yet to judge readiness: you've tried ${touched} of ${skills.length} skills (${attemptCount} answers). Practice or take a diagnostic to get a real read.`;
      break;
    case "not-ready":
      summary = `Readiness is about ${pct}%. Focus first on ${names || "the weakest skills"}.`;
      break;
    case "getting-there":
      summary = `Readiness is about ${pct}%${coverage < 0.7 ? ` and ${untested.length} skills are still untested` : ""}.${names ? ` Tighten up ${names}.` : ""}`;
      break;
    case "ready":
      summary = `Readiness is about ${pct}%.${names ? ` Polish ${names}.` : ""}${untested.length ? ` ${untested.length} skills are still untested.` : ""}`;
      break;
    default:
      summary = `Readiness is about ${pct}% with broad coverage. Keep it fresh with spaced review.`;
  }
  return { score, level, weakest, untested, coverage, summary };
}
