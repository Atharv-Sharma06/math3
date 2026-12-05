/**
 * Shared helpers for the Unit 1 (and foundation) question templates:
 * interval builders, multiple-choice assembly, line / vertex-form builders,
 * polynomial composition and a guard that drops distractors the validator
 * would accept.
 */
import { Frac, frac, gcd, lcm } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import { linearTex, num, plain, shiftTex, term } from "@/lib/math/tex";
import type { Num } from "@/lib/math/tex";
import type { AnswerSpec, ChoiceOption, Distractor, IntervalPart } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { checkAnswer } from "../../validate/validate";
import { evaluate, parseExpression } from "../../validate/parse";
import { normalizeUnion } from "../../validate/structures";

/* ------------------------------------------------------------------ */
/* Numbers                                                             */
/* ------------------------------------------------------------------ */

export const toN = (v: Num): number => (v instanceof Frac ? v.toNumber() : v);
export const F = (v: Num): Frac => Frac.of(v);

/** Plain-text number safe to embed in a product/power: negatives and fractions get parentheses. */
export function P(v: Num): string {
  const f = F(v);
  return f.n < 0 || f.d !== 1 ? `(${f.toString()})` : f.toString();
}

/** A distinct-valued sample: `count` integers in [min, max] excluding `exclude`. */
export function distinctInts(rng: Rng, count: number, min: number, max: number, exclude: readonly number[] = []): number[] {
  const pool: number[] = [];
  for (let v = min; v <= max; v++) if (!exclude.includes(v)) pool.push(v);
  return rng.sample(pool, count);
}

export const sgn = (v: number): string => (v < 0 ? "-" : "+");

/** Evaluate a plain-text expression numerically (for verify()). */
export function ev(expr: string, vars: Record<string, number> = {}): number {
  const p = parseExpression(expr, Object.keys(vars));
  const v = evaluate(p, vars);
  return typeof v === "number" ? v : NaN;
}

export function close(a: number, b: number, tol = 1e-7): boolean {
  return Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
}

/* ------------------------------------------------------------------ */
/* Distractors & choices                                               */
/* ------------------------------------------------------------------ */

export function D(value: string, misconception: MisconceptionId, feedback: string): Distractor {
  return { value, misconception, feedback };
}

/** Drop distractors the validator accepts (they would not be wrong) and duplicates. */
export function safe(answer: AnswerSpec, ds: Distractor[]): Distractor[] {
  const seen = new Set<string>();
  const out: Distractor[] = [];
  for (const d of ds) {
    const key = d.value.replace(/\s+/g, "");
    if (seen.has(key)) continue;
    seen.add(key);
    let res;
    try {
      res = checkAnswer(answer, { kind: "text", value: d.value });
    } catch {
      continue;
    }
    if (res.correct || res.parseError) continue;
    out.push(d);
  }
  return out;
}

export interface Opt {
  label: string;
  misconception?: MisconceptionId;
  feedback?: string;
}

/** Build a shuffled single-answer choice spec; wrong options are deduplicated by label. */
export function choiceSpec(rng: Rng, correct: Opt, wrongs: Opt[], total = 4): Extract<AnswerSpec, { kind: "choice" }> {
  const labels = new Set<string>([correct.label.trim()]);
  const picked: Opt[] = [];
  for (const w of wrongs) {
    const key = w.label.trim();
    if (labels.has(key) || picked.length >= total - 1) continue;
    labels.add(key);
    picked.push(w);
  }
  const all = rng.shuffle([{ ...correct, isCorrect: true }, ...picked.map((w) => ({ ...w, isCorrect: false }))]);
  let correctId = "";
  const options: ChoiceOption[] = all.map((o, i) => {
    const id = String.fromCharCode(97 + i);
    if (o.isCorrect) correctId = id;
    const opt: ChoiceOption = { id, label: o.label };
    if (!o.isCorrect && o.misconception) opt.misconception = o.misconception;
    if (!o.isCorrect && o.feedback) opt.feedback = o.feedback;
    return opt;
  });
  return { kind: "choice", options, correct: correctId };
}

/* ------------------------------------------------------------------ */
/* Intervals                                                           */
/* ------------------------------------------------------------------ */

export type End = Frac | number;
export interface Iv {
  lo: End;
  hi: End;
  lc: boolean;
  hc: boolean;
}
export const iv = (lo: End, hi: End, lc = false, hc = false): Iv => ({ lo, hi, lc, hc });
export const ivAll = (): Iv => iv(-Infinity, Infinity);

const endN = (e: End): number => (e instanceof Frac ? e.toNumber() : e);
const endTex = (e: End): string => (e === Infinity ? "\\infty" : e === -Infinity ? "-\\infty" : num(e));
const endPlain = (e: End): string => (e === Infinity ? "inf" : e === -Infinity ? "-inf" : plain(e));

export function ivSpec(parts: Iv[]): IntervalPart[] {
  return normalizeUnion(
    parts.map((p) => ({
      lo: endN(p.lo),
      hi: endN(p.hi),
      loClosed: p.lc && Number.isFinite(endN(p.lo)),
      hiClosed: p.hc && Number.isFinite(endN(p.hi)),
    })),
  );
}

/** Normalised Iv list (merged, sorted) built from a spec — used so displays match the checker. */
export function ivNormalize(parts: Iv[]): Iv[] {
  const keep = new Map<string, End>();
  for (const p of parts) {
    keep.set(String(endN(p.lo)), p.lo);
    keep.set(String(endN(p.hi)), p.hi);
  }
  return ivSpec(parts).map((s) => ({
    lo: keep.get(String(s.lo)) ?? s.lo,
    hi: keep.get(String(s.hi)) ?? s.hi,
    lc: s.loClosed,
    hc: s.hiClosed,
  }));
}

export function ivTex(parts: Iv[]): string {
  const ps = ivNormalize(parts);
  if (ps.length === 0) return "\\varnothing";
  return ps
    .map((p) => {
      if (endN(p.lo) === endN(p.hi)) return `\\{${endTex(p.lo)}\\}`;
      const l = p.lc && Number.isFinite(endN(p.lo)) ? "[" : "(";
      const r = p.hc && Number.isFinite(endN(p.hi)) ? "]" : ")";
      return `${l}${endTex(p.lo)}, ${endTex(p.hi)}${r}`;
    })
    .join(" \\cup ");
}

/** One interval written as an inequality in x, e.g. [-4, 2) -> -4 \le x < 2 (used in solution steps before the interval-notation step). */
export function ivIneqTex(p: Iv, v = "x"): string {
  const loInf = !Number.isFinite(endN(p.lo));
  const hiInf = !Number.isFinite(endN(p.hi));
  if (endN(p.lo) === endN(p.hi)) return `${v} = ${endTex(p.lo)}`;
  if (loInf && hiInf) return `${v}\\ \\text{is any real number}`;
  if (loInf) return `${v} ${p.hc ? "\\le" : "<"} ${endTex(p.hi)}`;
  if (hiInf) return `${v} ${p.lc ? "\\ge" : ">"} ${endTex(p.lo)}`;
  return `${endTex(p.lo)} ${p.lc ? "\\le" : "<"} ${v} ${p.hc ? "\\le" : "<"} ${endTex(p.hi)}`;
}

export function ivPlain(parts: Iv[]): string {
  const ps = ivNormalize(parts);
  if (ps.length === 0) return "no solution";
  return ps
    .map((p) => {
      if (endN(p.lo) === endN(p.hi)) return `[${endPlain(p.lo)}, ${endPlain(p.hi)}]`;
      const l = p.lc && Number.isFinite(endN(p.lo)) ? "[" : "(";
      const r = p.hc && Number.isFinite(endN(p.hi)) ? "]" : ")";
      return `${l}${endPlain(p.lo)}, ${endPlain(p.hi)}${r}`;
    })
    .join(" U ");
}

export function intervalAnswer(parts: Iv[], extra: { notation?: "interval" | "inequality" | "any"; variable?: string } = {}): Extract<AnswerSpec, { kind: "interval" }> {
  return { kind: "interval", parts: ivSpec(parts), display: ivTex(parts), ...extra };
}

/** " + k" / " - k" appended to an expression, or "" when k = 0. */
export const plusKTex = (k: number | Frac): string => {
  const f = Frac.of(k);
  return f.isZero() ? "" : f.sign() < 0 ? ` - ${num(f.abs())}` : ` + ${num(f)}`;
};

/** Interval list reflected through zero (wrong answer from a sign slip). */
export function mirrorIvs(parts: Iv[]): Iv[] {
  const neg = (e: End): End => (e instanceof Frac ? e.neg() : -e);
  return parts.map((p) => ({ lo: neg(p.hi), hi: neg(p.lo), lc: p.hc, hc: p.lc }));
}

/** Same intervals with the brackets flipped (a classic wrong answer). */
export function flipBrackets(parts: Iv[]): Iv[] {
  return parts.map((p) => ({ ...p, lc: !p.lc, hc: !p.hc }));
}

/* ------------------------------------------------------------------ */
/* Lines, parabolas                                                    */
/* ------------------------------------------------------------------ */

/** Integer coefficients of Ax + By = C (A > 0, lowest terms) for y = m x + b. */
export function stdForm(m: Frac, b: Frac): { A: number; B: number; C: number } {
  const L = lcm(m.d, b.d);
  let A = -m.mul(L).toNumber();
  let B = L;
  let C = b.mul(L).toNumber();
  if (A < 0 || (A === 0 && B < 0)) {
    A = -A;
    B = -B;
    C = -C;
  }
  const g = gcd(gcd(A, B), C) || 1;
  return { A: A / g + 0, B: B / g + 0, C: C / g + 0 };
}

export function stdTex(A: number, B: number, C: number): string {
  return `${term(A, "x", 1, true)}${term(B, "y", 1, false)} = ${C}`;
}

export function stdPlainLhs(A: number, B: number): string {
  return `${A}*x+${P(B)}*y`;
}

export const lineTex = (m: Num, b: Num): string => `y = ${linearTex(m, b)}`;

/** a(x - h)^2 + k in LaTeX. */
export function vertexTex(a: Num, h: Num, k: Num): string {
  const af = F(a);
  const coef = af.equals(1) ? "" : af.equals(-1) ? "-" : num(af);
  const kf = F(k);
  const kPart = kf.isZero() ? "" : kf.sign() < 0 ? ` - ${num(kf.abs())}` : ` + ${num(kf)}`;
  return `${coef}\\left(${shiftTex(h)}\\right)^{2}${kPart}`;
}

export function vertexPlain(a: Num, h: Num, k: Num): string {
  return `${P(a)}*(x-${P(h)})^2+${P(k)}`;
}

export const lin = (m: Num, b: Num): Poly => new Poly([F(b), F(m)]);

/** (f ∘ g)(x) as a polynomial. */
export function compose(f: Poly, g: Poly): Poly {
  let r = new Poly([0]);
  for (let i = f.c.length - 1; i >= 0; i--) r = r.mul(g).add(new Poly([f.c[i]!]));
  return r;
}

/** Plain-text point "(x, y)". */
export const ptPlain = (x: Num, y: Num): string => `(${plain(x)}, ${plain(y)})`;
export const ptTex = (x: Num, y: Num): string => `\\left(${num(x)}, ${num(y)}\\right)`;
export const ptsTex = (pts: { x: Num; y: Num }[]): string => pts.map((p) => ptTex(p.x, p.y)).join(", ");

export const setTex = (items: string[]): string => `\\left\\{${items.join(", ")}\\right\\}`;

/** Ordered pairs in set notation for a prompt: $\{(1, 2), (3, 4)\}$ */
export function pairsSetTex(pairs: [number, number][]): string {
  return `\\{${pairs.map(([x, y]) => `(${x}, ${y})`).join(", ")}\\}`;
}

/** Wrap a number so it reads well inside prose math: -3 -> -3, 1/2 -> \frac12 */
export const m$ = (tex: string): string => `$${tex}$`;

/** Frac tex with explicit parentheses when negative (for substitution displays). */
export function par(v: Num): string {
  const f = F(v);
  return f.n < 0 ? `\\left(${num(f)}\\right)` : num(f);
}

export { frac };

/* ------------------------------------------------------------------ */
/* Images of functions on an interval                                  */
/* ------------------------------------------------------------------ */

/**
 * Exact image (range) of a continuous function on a FINITE interval, given its
 * critical points (vertices) and an exact evaluator. Endpoints count only when closed.
 */
export function imageOnInterval(f: (x: Frac) => Frac, crit: Frac[], lo: number, hi: number, lc: boolean, hc: boolean): Iv {
  const cands: { v: Frac; att: boolean }[] = [
    { v: f(frac(lo)), att: lc },
    { v: f(frac(hi)), att: hc },
  ];
  for (const c of crit) if (c.compare(lo) > 0 && c.compare(hi) < 0) cands.push({ v: f(c), att: true });
  let mn = cands[0]!.v;
  let mx = cands[0]!.v;
  for (const c of cands) {
    if (c.v.compare(mn) < 0) mn = c.v;
    if (c.v.compare(mx) > 0) mx = c.v;
  }
  // A constant function takes its value at every interior point, so the value is always attained.
  if (mn.equals(mx) && lo < hi) return iv(mn, mx, true, true);
  return iv(mn, mx, cands.some((c) => c.v.equals(mn) && c.att), cands.some((c) => c.v.equals(mx) && c.att));
}

/** Image of a polynomial of degree <= 2 on a finite interval. */
export function polyImage(p: Poly, lo: number, hi: number, lc: boolean, hc: boolean): Iv {
  const crit: Frac[] = p.degree() === 2 ? [p.coeff(1).neg().div(p.coeff(2).mul(2))] : [];
  return imageOnInterval((x) => p.evalFrac(x), crit, lo, hi, lc, hc);
}

/**
 * Substitute a value into a polynomial for display: coefficients highest degree first,
 * e.g. subTex([2, -3, 1], -4) = 2\left(-4\right)^{2} - 3\left(-4\right) + 1.
 */
export function subTex(coeffsHigh: readonly Num[], at: Num, v?: string): string {
  const deg = coeffsHigh.length - 1;
  let out = "";
  coeffsHigh.forEach((c, i) => {
    const cf = F(c);
    if (cf.isZero()) return;
    const p = deg - i;
    const mag = cf.abs();
    // Always parenthesize the substituted value so "-3(4)" can never be read as "-34".
    const base = v ?? `\\left(${num(F(at))}\\right)`;
    const core = p === 0 ? num(mag) : `${mag.equals(1) ? "" : num(mag)}${base}${p > 1 ? `^{${p}}` : ""}`;
    out += out === "" ? (cf.sign() < 0 ? `-${core}` : core) : cf.sign() < 0 ? ` - ${core}` : ` + ${core}`;
  });
  return out === "" ? "0" : out;
}

/* ------------------------------------------------------------------ */
/* Display helpers                                                     */
/* ------------------------------------------------------------------ */

/** f(x) = { expr, cond; ... } as a LaTeX cases block. */
export function casesTex(rows: { expr: string; cond: string }[]): string {
  return `\\begin{cases} ${rows.map((r) => `${r.expr}, & ${r.cond}`).join(" \\\\ ")} \\end{cases}`;
}

/** A system of equations stacked with a left brace. */
export function systemTex(eqs: string[]): string {
  return `\\begin{cases} ${eqs.join(" \\\\ ")} \\end{cases}`;
}

/** ax + by = c in LaTeX (coefficients may be negative). */
export function eqTex(a: number, b: number, c: number): string {
  return `${term(a, "x", 1, true)}${term(b, "y", 1, false)} = ${c}`;
}
