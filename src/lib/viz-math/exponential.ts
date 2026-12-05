/**
 * Pure helpers for the exponential / logarithm / finance visualizations.
 */
import { Frac } from "@/lib/math/frac";

export const LN2 = Math.LN2;

/** log_b(v) for b > 0, b != 1, v > 0; NaN otherwise. */
export function logBase(b: number, v: number): number {
  if (!(b > 0) || b === 1 || !(v > 0)) return NaN;
  return Math.log(v) / Math.log(b);
}

/** Round to the nearest cent, avoiding binary-float drift (e.g. 1.005). */
export function toCents(v: number): number {
  return Math.round((v + Number.EPSILON * Math.sign(v)) * 100) / 100;
}

export function fmtMoney(v: number): string {
  if (!Number.isFinite(v)) return "—";
  return toCents(v).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

/* ------------------------------------------------------------------ */
/* y = a·b^(x-h) + k and its inverse                                    */
/* ------------------------------------------------------------------ */

export interface ExpParams {
  a: number;
  b: number;
  h: number;
  k: number;
}

export function expValue(p: ExpParams, x: number): number {
  return p.a * p.b ** (x - p.h) + p.k;
}

/** Inverse: x = h + log_b((y - k)/a). Defined only when (y-k)/a > 0. */
export function expInverseValue(p: ExpParams, y: number): number {
  const r = (y - p.k) / p.a;
  if (!(r > 0)) return NaN;
  return p.h + logBase(p.b, r);
}

export type GrowthKind = "growth" | "decay";

export function growthKind(b: number): GrowthKind {
  return b > 1 ? "growth" : "decay";
}

export interface ExpAnalysis {
  kind: GrowthKind;
  /** horizontal asymptote of the exponential (y = k) */
  asymptote: number;
  /** exponential domain/range as interval strings (LaTeX) */
  expDomain: string;
  expRange: string;
  /** inverse (log) domain/range */
  logDomain: string;
  logRange: string;
  /** inverse vertical asymptote x = k */
  logAsymptote: number;
  /** y-intercept of the exponential */
  yIntercept: number;
  /** x-intercept of the exponential, or null */
  xIntercept: number | null;
  /** x-intercept of the inverse (= y-intercept of the exponential swapped) */
  logXIntercept: number | null;
}

function numTex(v: number): string {
  const r = Math.round(v * 1000) / 1000;
  return `${Object.is(r, -0) ? 0 : r}`;
}

export function analyzeExp(p: ExpParams): ExpAnalysis {
  const above = p.a > 0;
  const k = numTex(p.k);
  const exp = {
    expDomain: "(-\\infty, \\infty)",
    expRange: above ? `(${k}, \\infty)` : `(-\\infty, ${k})`,
    logDomain: above ? `(${k}, \\infty)` : `(-\\infty, ${k})`,
    logRange: "(-\\infty, \\infty)",
  };
  const r = (0 - p.k) / p.a;
  const xInt = r > 0 ? p.h + logBase(p.b, r) : null;
  const yInt = expValue(p, 0);
  return {
    kind: growthKind(p.b),
    asymptote: p.k,
    ...exp,
    logAsymptote: p.k,
    yIntercept: yInt,
    xIntercept: xInt,
    logXIntercept: yInt === 0 ? null : yInt,
  };
}

/** Key points (x, y) on the exponential at x = h + t for t in {-1, 0, 1, 2}; inverse points swap. */
export function keyPoints(p: ExpParams, offsets: readonly number[] = [-1, 0, 1, 2]): { x: number; y: number }[] {
  return offsets.map((t) => ({ x: p.h + t, y: expValue(p, p.h + t) }));
}

/* ------------------------------------------------------------------ */
/* Compound interest                                                    */
/* ------------------------------------------------------------------ */

export function compoundBalance(P: number, r: number, n: number, t: number): number {
  return P * (1 + r / n) ** (n * t);
}

export function continuousBalance(P: number, r: number, t: number): number {
  return P * Math.exp(r * t);
}

/** Years for the balance to reach `target` (n compounding periods per year; n = Infinity => continuous). */
export function timeToReach(P: number, r: number, n: number, target: number): number {
  if (!(P > 0) || !(target > 0) || !(r > 0)) return NaN;
  if (target <= P) return 0;
  if (!Number.isFinite(n)) return Math.log(target / P) / r;
  return Math.log(target / P) / (n * Math.log(1 + r / n));
}

export function timeToDouble(r: number, n: number): number {
  return timeToReach(1, r, n, 2);
}

export const COMPOUNDING: { label: string; n: number; short: string }[] = [
  { label: "Annually", n: 1, short: "n = 1" },
  { label: "Quarterly", n: 4, short: "n = 4" },
  { label: "Monthly", n: 12, short: "n = 12" },
  { label: "Daily", n: 365, short: "n = 365" },
];

/** Rule-of-72 estimate in years (percent rate). */
export function ruleOf72(ratePercent: number): number {
  return 72 / ratePercent;
}

/* ------------------------------------------------------------------ */
/* Growth / decay models                                                */
/* ------------------------------------------------------------------ */

export type GrowthMode = "rate" | "half-life" | "doubling";

export interface GrowthModel {
  mode: GrowthMode;
  a0: number;
  /** rate as a decimal (0.05 = 5%), signed: negative = decay (mode "rate") */
  rate: number;
  /** half-life or doubling time (mode-dependent) */
  period: number;
}

/** Per-unit-time growth factor b so that A(t) = A0·b^t. */
export function growthFactor(m: GrowthModel): number {
  switch (m.mode) {
    case "rate":
      return 1 + m.rate;
    case "half-life":
      return 0.5 ** (1 / m.period);
    case "doubling":
      return 2 ** (1 / m.period);
  }
}

export function amountAt(m: GrowthModel, t: number): number {
  switch (m.mode) {
    case "rate":
      return m.a0 * (1 + m.rate) ** t;
    case "half-life":
      return m.a0 * 0.5 ** (t / m.period);
    case "doubling":
      return m.a0 * 2 ** (t / m.period);
  }
}

/** Time for A(t) to equal target; NaN when it is never reached. */
export function timeForTarget(m: GrowthModel, target: number): number {
  if (!(m.a0 > 0) || !(target > 0)) return NaN;
  const ratio = target / m.a0;
  switch (m.mode) {
    case "rate": {
      const b = 1 + m.rate;
      if (!(b > 0) || b === 1) return ratio === 1 ? 0 : NaN;
      return Math.log(ratio) / Math.log(b);
    }
    case "half-life":
      return (m.period * Math.log(ratio)) / Math.log(0.5);
    case "doubling":
      return (m.period * Math.log(ratio)) / Math.log(2);
  }
}

/** Equivalent half-life (decay) or doubling time (growth) for the model; null when constant. */
export function characteristicTime(m: GrowthModel): { kind: "half-life" | "doubling"; value: number } | null {
  const b = growthFactor(m);
  if (b === 1 || !(b > 0)) return null;
  return b > 1 ? { kind: "doubling", value: Math.log(2) / Math.log(b) } : { kind: "half-life", value: Math.log(0.5) / Math.log(b) };
}

/** Signed percentage change per unit time: (b - 1) × 100. */
export function ratePercent(m: GrowthModel): number {
  return (growthFactor(m) - 1) * 100;
}

/* ------------------------------------------------------------------ */
/* Log meaning                                                          */
/* ------------------------------------------------------------------ */

export interface RepeatedMultiplication {
  /** exponent y with b^y = x (may be non-integer) */
  y: number;
  isInteger: boolean;
  /** full multiplications by b performed: floor of y (when y >= 0) */
  wholeSteps: number;
  /** running products 1, b, b², … up to the whole steps */
  products: number[];
}

export function repeatedMultiplication(b: number, x: number): RepeatedMultiplication {
  const y = logBase(b, x);
  const isInteger = Number.isFinite(y) && Math.abs(y - Math.round(y)) < 1e-9;
  const whole = Number.isFinite(y) ? (y >= 0 ? Math.floor(y + 1e-9) : Math.ceil(y - 1e-9)) : 0;
  const products: number[] = [];
  let v = 1;
  products.push(v);
  const steps = Math.min(Math.abs(whole), 12);
  for (let i = 0; i < steps; i++) {
    v = whole >= 0 ? v * b : v / b;
    products.push(v);
  }
  return { y, isInteger, wholeSteps: whole, products };
}

/** Exact integer power check: returns y if b^y === x for integer y in [-12, 12], else null. */
export function exactLogInteger(b: number | Frac, x: number | Frac): number | null {
  let bf: Frac;
  let xf: Frac;
  try {
    bf = Frac.of(b);
    xf = Frac.of(x);
  } catch {
    // Not a short terminating decimal (for example a slider value like 977.237...), so it is not an exact power.
    return null;
  }
  for (let y = -12; y <= 12; y++) {
    try {
      if (bf.pow(y).equals(xf)) return y;
    } catch {
      return null;
    }
  }
  return null;
}
