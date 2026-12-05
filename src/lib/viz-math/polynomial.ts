/**
 * Pure helpers for the polynomial visualizations: building a polynomial from
 * roots + multiplicities, end behavior, zero behavior, parsing typed polynomials,
 * and long-division step generation. All exact values use Frac / Poly.
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { factorTex, num } from "@/lib/math/tex";

export interface RootSpec {
  r: number;
  m: number;
}

/** An irreducible quadratic factor (x - h)^2 + k^2 with zeros h ± ki. */
export interface ComplexPair {
  h: number;
  k: number;
}

export function complexFactor(c: ComplexPair): Poly {
  // x^2 - 2hx + h^2 + k^2
  return new Poly([c.h * c.h + c.k * c.k, -2 * c.h, 1]);
}

export function buildPoly(roots: readonly RootSpec[], leading: number | Frac, complex?: ComplexPair | null): Poly {
  let p = new Poly([leading]);
  for (const { r, m } of roots) p = p.mul(new Poly([-r, 1]).pow(m));
  if (complex) p = p.mul(complexFactor(complex));
  return p;
}

/** Safe wrapper: Frac throws on overflow; return null instead. */
export function tryBuildPoly(roots: readonly RootSpec[], leading: number | Frac, complex?: ComplexPair | null): Poly | null {
  try {
    return buildPoly(roots, leading, complex);
  } catch {
    return null;
  }
}

export function polyDegree(roots: readonly RootSpec[], complex?: ComplexPair | null): number {
  return roots.reduce((s, r) => s + r.m, 0) + (complex ? 2 : 0);
}

export type Infty = "\\infty" | "-\\infty";

export interface EndBehavior {
  /** limit of f as x -> +infinity */
  right: Infty;
  /** limit of f as x -> -infinity */
  left: Infty;
}

/** End behavior from degree (>= 1) and sign of the leading coefficient. */
export function endBehavior(degree: number, leadingSign: number): EndBehavior {
  const s = leadingSign < 0 ? -1 : 1;
  const right: Infty = s > 0 ? "\\infty" : "-\\infty";
  const leftPositive = degree % 2 === 0 ? s > 0 : s < 0;
  return { right, left: leftPositive ? "\\infty" : "-\\infty" };
}

export function endBehaviorTex(degree: number, leadingSign: number): { right: string; left: string } {
  const e = endBehavior(degree, leadingSign);
  return {
    right: `x \\to \\infty,\; f(x) \\to ${e.right}`,
    left: `x \\to -\\infty,\; f(x) \\to ${e.left}`,
  };
}

export type ZeroBehavior = "crosses" | "touches" | "crosses-flat";

/** Odd multiplicity crosses; even touches; odd >= 3 crosses with a flattened shape. */
export function zeroBehavior(m: number): ZeroBehavior {
  if (m % 2 === 0) return "touches";
  return m >= 3 ? "crosses-flat" : "crosses";
}

export function zeroBehaviorText(m: number): string {
  const b = zeroBehavior(m);
  if (b === "touches") return "touches the axis and turns back";
  if (b === "crosses-flat") return "crosses, flattening near the axis";
  return "crosses the axis";
}

export interface PolyAnalysis {
  degree: number;
  leading: Frac;
  yIntercept: number;
  maxTurningPoints: number;
  realZeroCount: number;
  zeros: { r: number; m: number; behavior: ZeroBehavior }[];
}

export function analyzePoly(roots: readonly RootSpec[], leading: number | Frac, complex?: ComplexPair | null): PolyAnalysis {
  const L = Frac.of(leading);
  const degree = polyDegree(roots, complex);
  let y = L.toNumber();
  for (const { r, m } of roots) y *= (-r) ** m;
  if (complex) y *= complex.h * complex.h + complex.k * complex.k;
  const sorted = [...roots].sort((a, b) => a.r - b.r);
  return {
    degree,
    leading: L,
    yIntercept: Object.is(y, -0) ? 0 : y,
    maxTurningPoints: Math.max(0, degree - 1),
    realZeroCount: roots.length,
    zeros: sorted.map((z) => ({ r: z.r, m: z.m, behavior: zeroBehavior(z.m) })),
  };
}

/** Factored form in LaTeX, e.g. 2(x+1)^{2}(x-3)(x^{2}-2x+5). */
export function factoredTex(roots: readonly RootSpec[], leading: number | Frac, complex?: ComplexPair | null): string {
  const L = Frac.of(leading);
  const sorted = [...roots].sort((a, b) => a.r - b.r);
  let out = "";
  if (L.equals(-1)) out = "-";
  else if (!L.equals(1)) out = L.d === 1 ? `${L.n}` : `\\left(${L.toTex()}\\right)`;
  for (const { r, m } of sorted) out += `${factorTex(r)}${m > 1 ? `^{${m}}` : ""}`;
  if (complex) out += `\\left(${complexFactor(complex).toTex()}\\right)`;
  return out === "" || out === "-" ? out + "1" : out;
}

/** Numeric evaluation from factored form (stable for plotting). */
export function evalFactored(roots: readonly RootSpec[], leading: number, complex: ComplexPair | null | undefined, x: number): number {
  let v = leading;
  for (const { r, m } of roots) v *= (x - r) ** m;
  if (complex) v *= (x - complex.h) ** 2 + complex.k * complex.k;
  return v;
}

/** Pick a vertical range showing the interesting part of a graph, with nice bounds. */
export function autoYRange(f: (x: number) => number, xs: [number, number], minHalf = 3, cap = 1e4): [number, number] {
  let lo = 0;
  let hi = 0;
  const n = 160;
  for (let i = 0; i <= n; i++) {
    const v = f(xs[0] + ((xs[1] - xs[0]) * i) / n);
    if (!Number.isFinite(v)) continue;
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  lo = Math.max(lo, -cap);
  hi = Math.min(hi, cap);
  const pad = Math.max((hi - lo) * 0.12, 0.5);
  lo -= pad;
  hi += pad;
  if (hi < minHalf) hi = minHalf;
  if (lo > -minHalf) lo = -minHalf;
  const span = hi - lo;
  const step = niceNumber(span / 8);
  return [Math.floor(lo / step) * step, Math.ceil(hi / step) * step];
}

export function niceNumber(raw: number): number {
  if (!(raw > 0)) return 1;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const m = raw / pow;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * pow;
}

/* ------------------------------------------------------------------ */
/* Parsing typed polynomials / coefficient lists                       */
/* ------------------------------------------------------------------ */

export function parseFracText(raw: string): Frac | null {
  const s = raw.trim().replace(/[−–]/g, "-").replace(/\s+/g, "");
  if (s === "") return null;
  const m = /^([+-]?)(\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(s);
  if (!m) return null;
  try {
    const sign = m[1] === "-" ? -1 : 1;
    const a = Frac.fromDecimal(Number(m[2]));
    const b = m[3] !== undefined ? Frac.fromDecimal(Number(m[3])) : frac(1);
    if (b.isZero()) return null;
    return a.div(b).mul(sign);
  } catch {
    return null;
  }
}

export type ParseResult = { ok: true; poly: Poly } | { ok: false; error: string };

/**
 * Accepts either a coefficient list, highest degree first ("1, -2, 0, 5" or
 * "1 -2 0 5"), or a polynomial in x ("x^3 - 2x^2 + 5", "2x^4 - x/3 + 1/2").
 */
export function parsePolyInput(raw: string, variable = "x"): ParseResult {
  const s = raw.trim().replace(/[−–]/g, "-").replace(/[·*]/g, "").replace(/\s+/g, " ");
  if (!s) return { ok: false, error: "Enter a polynomial or a list of coefficients." };
  if (!/[a-zA-Z]/.test(s)) {
    const parts = s.split(/[\s,;]+/).filter(Boolean);
    const coeffs: Frac[] = [];
    for (const p of parts) {
      const f = parseFracText(p);
      if (!f) return { ok: false, error: `"${p}" is not a number.` };
      coeffs.push(f);
    }
    if (coeffs.length === 0) return { ok: false, error: "Enter at least one coefficient." };
    if (coeffs.length > 9) return { ok: false, error: "Use at most 9 coefficients (degree 8)." };
    return { ok: true, poly: Poly.fromHigh(coeffs) };
  }
  const compact = s.replace(/\s+/g, "");
  if (!/^[0-9a-zA-Z^+\-./]+$/.test(compact)) return { ok: false, error: "Use only numbers, x, ^, + and −." };
  const terms = compact.match(/[+-]?[^+-]+/g);
  if (!terms || terms.join("") !== compact) return { ok: false, error: "Could not read that polynomial." };
  const byPow = new Map<number, Frac>();
  for (const t of terms) {
    const m = new RegExp(`^([+-]?)([0-9./]*)(?:${variable}(?:\\^(\\d+))?)?(?:/(\\d+))?$`).exec(t);
    if (!m) return { ok: false, error: `Could not read the term "${t}".` };
    const hasVar = t.includes(variable);
    let coef: Frac;
    if (m[2] === "") coef = frac(1);
    else {
      const f = parseFracText(m[2]!);
      if (!f) return { ok: false, error: `Could not read the coefficient in "${t}".` };
      coef = f;
    }
    if (m[4]) coef = coef.div(Number(m[4]));
    if (m[1] === "-") coef = coef.neg();
    if (!hasVar && (m[3] !== undefined || m[4] !== undefined && m[2] === "")) return { ok: false, error: `Could not read the term "${t}".` };
    const pow = hasVar ? (m[3] !== undefined ? Number(m[3]) : 1) : 0;
    if (pow > 8) return { ok: false, error: "Degree is limited to 8." };
    byPow.set(pow, (byPow.get(pow) ?? frac(0)).add(coef));
  }
  const maxPow = Math.max(...byPow.keys());
  const coeffs: Frac[] = [];
  for (let i = 0; i <= maxPow; i++) coeffs.push(byPow.get(i) ?? frac(0));
  return { ok: true, poly: new Poly(coeffs) };
}

/* ------------------------------------------------------------------ */
/* Long division steps                                                 */
/* ------------------------------------------------------------------ */

export interface LongDivisionStep {
  /** exponent of the quotient term found in this step */
  power: number;
  /** quotient term c·x^power */
  qTerm: Frac;
  /** d(x) * qTerm — the product written under the current remainder */
  product: Poly;
  /** remainder polynomial before subtracting (the working dividend) */
  before: Poly;
  /** remainder after subtracting product */
  after: Poly;
}

export interface LongDivision {
  steps: LongDivisionStep[];
  quotient: Poly;
  remainder: Poly;
}

export function longDivisionSteps(dividend: Poly, divisor: Poly): LongDivision {
  if (divisor.isZero()) throw new Error("Cannot divide by the zero polynomial");
  const steps: LongDivisionStep[] = [];
  let r = dividend;
  const qc: Frac[] = [];
  while (!r.isZero() && r.degree() >= divisor.degree()) {
    const power = r.degree() - divisor.degree();
    const qTerm = r.leading().div(divisor.leading());
    const product = divisor.mul(new Poly([...Array.from({ length: power }, () => 0), qTerm]));
    const after = r.sub(product);
    steps.push({ power, qTerm, product, before: r, after });
    qc[power] = qTerm;
    r = after;
  }
  const quotient = new Poly(Array.from({ length: qc.length }, (_, i) => qc[i] ?? frac(0)));
  return { steps, quotient, remainder: r };
}

/** q(x) + r(x)/d(x) in LaTeX (omitting the fraction when the remainder is 0). */
export function divisionResultTex(q: Poly, r: Poly, d: Poly): string {
  if (r.isZero()) return q.toTex();
  const qt = q.isZero() ? "" : q.toTex();
  const frac = `\\dfrac{${r.toTex()}}{${d.toTex()}}`;
  if (!qt) return frac;
  return `${qt} + ${frac}`;
}

export { num };
