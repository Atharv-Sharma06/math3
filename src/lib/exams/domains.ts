/**
 * EOC content-domain mapping and weights.
 *
 * NCDPI NC Math 3 test specification (verified): Number & Quantity and Algebra
 * 32-36%, Functions 32-36%, Geometry 20-24%, Statistics & Probability 8-12%.
 *
 * Mapping of this platform's skills to domains (our own, documented choice —
 * NCDPI does not publish skill-level weights):
 *  - Algebra / N&Q: all foundation skills; Unit 1 equations, absolute-value
 *    equations/inequalities and systems; Unit 2 operations, solving, division,
 *    factoring, complex zeros; Unit 3 solving and rewriting (logs, exponent
 *    equations); Unit 6 rational operations, equations and domain.
 *  - Functions: Unit 1 function notation/domain/transformations/inverses/
 *    composition/piecewise/abs graphs/quadratic features; Unit 2 end behavior,
 *    multiplicity, graphs and writing from graphs; Unit 3 models, applications,
 *    inverses and graphs; Unit 6 asymptotes/intercepts/graphs; all of Unit 7.
 *  - Geometry: Units 4 and 5.
 *  - Statistics & Probability: Unit 8.
 */
import { getSkill } from "@/lib/curriculum";
import type { EocDomain } from "./types";

export const EOC_DOMAINS: readonly EocDomain[] = ["algebra", "functions", "geometry", "statistics"];

export const EOC_DOMAIN_LABELS: Record<EocDomain, string> = {
  algebra: "Number & Quantity and Algebra",
  functions: "Functions",
  geometry: "Geometry",
  statistics: "Statistics & Probability",
};

/** Verified NCDPI ranges (percent of operational items). */
export const EOC_DOMAIN_RANGES: Record<EocDomain, { min: number; max: number }> = {
  algebra: { min: 32, max: 36 },
  functions: { min: 32, max: 36 },
  geometry: { min: 20, max: 24 },
  statistics: { min: 8, max: 12 },
};

/** Midpoint-ish targets used to allocate items (sum = 100). */
export const EOC_DOMAIN_TARGETS: Record<EocDomain, number> = {
  algebra: 34,
  functions: 34,
  geometry: 22,
  statistics: 10,
};

const FUNCTION_SKILLS = new Set([
  // Unit 1
  "u1.quadratic-features", "u1.function-notation", "u1.function-test", "u1.domain-range", "u1.interval-notation",
  "u1.transformations", "u1.inverse-graph", "u1.inverse-algebraic", "u1.composition", "u1.inverse-verify",
  "u1.abs-graphs", "u1.piecewise-eval", "u1.piecewise-graph",
  // Unit 2
  "u2.end-behavior", "u2.zeros-multiplicity", "u2.poly-graph", "u2.poly-extrema-intervals", "u2.build-from-graph",
  // Unit 3
  "u3.exp-log-inverse", "u3.compound-interest", "u3.continuous-growth", "u3.growth-decay", "u3.exp-applications",
  "u3.exp-graphs", "u3.log-domain-asymptote", "u3.log-graphs",
  // Unit 6
  "u6.holes-va", "u6.horizontal-asymptotes", "u6.slant-asymptote", "u6.rational-intercepts", "u6.rational-graph",
]);

export function eocDomainOfSkill(skillId: string): EocDomain {
  const group = getSkill(skillId)?.group ?? (skillId.split(".")[0] as string);
  if (group === "u7") return "functions";
  if (group === "u4" || group === "u5") return "geometry";
  if (group === "u8") return "statistics";
  if (FUNCTION_SKILLS.has(skillId)) return "functions";
  return "algebra";
}

/** Items per domain for `total` questions (largest remainder on the targets). */
export function eocDomainCounts(total: number): Record<EocDomain, number> {
  const raw = EOC_DOMAINS.map((d) => ({ d, exact: (EOC_DOMAIN_TARGETS[d] / 100) * total }));
  const out = Object.fromEntries(raw.map((r) => [r.d, Math.floor(r.exact)])) as Record<EocDomain, number>;
  let left = total - Object.values(out).reduce((a, b) => a + b, 0);
  const order = [...raw].sort((a, b) => b.exact - Math.floor(b.exact) - (a.exact - Math.floor(a.exact)));
  for (let i = 0; left > 0; i = (i + 1) % order.length, left--) out[order[i]!.d]++;
  return out;
}
