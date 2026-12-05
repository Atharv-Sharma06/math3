/**
 * Shared helpers for the Unit 2 (Polynomials) templates: factored-form
 * builders, choice/distractor builders, numeric root finding for graph
 * windows, and a verification helper.
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { factorTex, num } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, ChoiceOption, Diagram, Distractor, IntervalPart, Question } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { evaluate, parseExpression } from "../../validate/parse";

/* ------------------------------------------------------------------ */
/* Roots, factored forms                                               */
/* ------------------------------------------------------------------ */

export interface Root {
  r: Frac;
  m: number;
}

export const root = (r: number | Frac, m = 1): Root => ({ r: Frac.of(r), m });

/** Coefficient shown in front of factors: "" for 1, "-" for -1. */
export function aTex(a: Frac): string {
  if (a.equals(1)) return "";
  if (a.equals(-1)) return "-";
  return a.toTex();
}

export function rootFactorTex(r: Frac, m: number): string {
  const f = factorTex(r);
  return m === 1 ? f : `${f}^{${m}}`;
}

export function factoredTex(a: Frac, roots: readonly Root[]): string {
  return aTex(a) + roots.map((x) => rootFactorTex(x.r, x.m)).join("");
}

export function rootFactorPlain(r: Frac, m: number): string {
  const base = r.isZero() ? "x" : r.isInteger() ? (r.n < 0 ? `(x+${-r.n})` : `(x-${r.n})`) : `(x-(${r.toString()}))`;
  return m === 1 ? base : `${base}^${m}`;
}

export function factoredPlain(a: Frac, roots: readonly Root[]): string {
  const parts = roots.map((x) => rootFactorPlain(x.r, x.m)).join("*");
  return a.equals(1) ? parts : `(${a.toString()})*${parts}`;
}

export function polyFromRoots(a: Frac, roots: readonly Root[]): Poly {
  let p = new Poly([a]);
  for (const { r, m } of roots) p = p.mul(new Poly([r.neg(), 1]).pow(m));
  return p;
}

export function totalDegree(roots: readonly Root[]): number {
  return roots.reduce((s, x) => s + x.m, 0);
}

/** "a·f" display of a leading coefficient, e.g. "\\frac{1}{2}". */
export const fracTex = (f: Frac) => f.toTex();

export const sortRoots = (rs: Root[]): Root[] => [...rs].sort((p, q) => p.r.compare(q.r));

/** Distinct integers in [-maxAbs, maxAbs], optionally avoiding 0. */
export function distinctInts(rng: Rng, count: number, maxAbs: number, allowZero = false): number[] {
  const pool: number[] = [];
  for (let v = -maxAbs; v <= maxAbs; v++) if (allowZero || v !== 0) pool.push(v);
  return rng.sample(pool, count).sort((a, b) => a - b);
}

/** "$x = 2$ (multiplicity 3)" style names. */
export function multWord(m: number): string {
  return m === 1 ? "passes through" : m % 2 === 0 ? "bounces off" : "curves through";
}

export function degreeName(n: number): string {
  return ["constant", "linear", "quadratic", "cubic", "quartic", "quintic"][n] ?? `${ordinal(n)} degree`;
}

export function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return `${n}${s[(v - 20) % 10] ?? s[v] ?? s[0]}`;
}

/* ------------------------------------------------------------------ */
/* Choice / distractor builders                                        */
/* ------------------------------------------------------------------ */

export interface Opt {
  label: string;
  misconception?: MisconceptionId;
  feedback?: string;
}

/**
 * Build a multiple-choice spec: the correct label plus up to count-1 distinct
 * wrong options (random subset, shuffled). Throws if there are not enough.
 */
export function choiceSpec(
  rng: Rng,
  correct: string,
  wrongs: readonly Opt[],
  count = 4,
  correctFeedback?: string,
): Extract<AnswerSpec, { kind: "choice" }> {
  const seen = new Set<string>([correct.trim()]);
  const uniq: Opt[] = [];
  for (const w of wrongs) {
    if (seen.has(w.label.trim())) continue;
    seen.add(w.label.trim());
    uniq.push(w);
  }
  if (uniq.length < count - 1) throw new Retry();
  const chosen = rng.shuffle(uniq).slice(0, count - 1);
  const all: { label: string; misconception?: MisconceptionId; feedback?: string; ok: boolean }[] = [
    { label: correct, feedback: correctFeedback, ok: true },
    ...chosen.map((w) => ({ ...w, ok: false })),
  ];
  const shuffled = rng.shuffle(all);
  const ids = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const options: ChoiceOption[] = shuffled.map((o, i) => ({
    id: ids[i]!,
    label: o.label,
    ...(o.misconception ? { misconception: o.misconception } : {}),
    ...(o.feedback ? { feedback: o.feedback } : {}),
  }));
  return { kind: "choice", options, correct: ids[shuffled.findIndex((o) => o.ok)]! };
}

/** Distractors from candidate polynomials; drops nulls, duplicates and anything equal to the answer. */
export function polyDistractors(
  answer: Poly,
  cands: readonly (readonly [Poly | null | undefined, MisconceptionId, string])[],
  max = 3,
): Distractor[] {
  const out: Distractor[] = [];
  const seen = new Set<string>([answer.toPlain()]);
  for (const [p, misconception, feedback] of cands) {
    if (!p || p.isZero()) continue;
    const key = p.toPlain();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ value: key, misconception, feedback });
    if (out.length >= max) break;
  }
  return out;
}

/** numeric answer spec for an exact rational (fractions in lowest terms required). */
export function fracAnswer(f: Frac): Extract<AnswerSpec, { kind: "numeric" }> {
  return {
    kind: "numeric",
    value: f.toNumber(),
    exact: f.toString(),
    display: f.toTex(),
    requireExact: true,
    ...(f.isInteger() ? {} : { lowestTerms: true }),
  };
}

export function intAnswer(n: number): Extract<AnswerSpec, { kind: "numeric" }> {
  return { kind: "numeric", value: n, exact: String(n), display: String(n) };
}

/* ------------------------------------------------------------------ */
/* Intervals                                                           */
/* ------------------------------------------------------------------ */

export function ivTex(parts: readonly IntervalPart[]): string {
  if (parts.length === 0) return "\\text{no solution}";
  const e = (v: number) => (v === Infinity ? "\\infty" : v === -Infinity ? "-\\infty" : num(v));
  return parts
    .map((p) => `${p.loClosed && Number.isFinite(p.lo) ? "[" : "("}${e(p.lo)}, ${e(p.hi)}${p.hiClosed && Number.isFinite(p.hi) ? "]" : ")"}`)
    .join(" \\cup ");
}

/* ------------------------------------------------------------------ */
/* Numeric calculus-free helpers                                       */
/* ------------------------------------------------------------------ */

export function derivative(p: Poly): Poly {
  return new Poly(p.c.slice(1).map((c, i) => c.mul(i + 1)));
}

/** Real roots at which p changes sign (found by scanning + bisection). */
export function signChangeRoots(p: Poly, lo: number, hi: number): number[] {
  const out: number[] = [];
  const steps = Math.round((hi - lo) / 0.01);
  let prevX = lo;
  let prevV = p.eval(lo);
  for (let i = 1; i <= steps; i++) {
    const x = lo + (i * (hi - lo)) / steps;
    const v = p.eval(x);
    if (prevV === 0) out.push(prevX);
    else if (prevV * v < 0) {
      let a = prevX;
      let b = x;
      for (let k = 0; k < 60; k++) {
        const mid = (a + b) / 2;
        if (p.eval(mid) * p.eval(a) <= 0) b = mid;
        else a = mid;
      }
      out.push((a + b) / 2);
    }
    prevX = x;
    prevV = v;
  }
  return out;
}

/** Round a span up to a "nice" grid step (1, 2, 5 x 10^k) giving roughly 6-12 lines. */
export function niceStepFor(span: number): number {
  const raw = span / 9;
  const pow = 10 ** Math.floor(Math.log10(Math.max(raw, 1e-9)));
  const m = raw / pow;
  return Math.max(1, (m <= 1.4 ? 1 : m <= 3.5 ? 2 : m <= 7 ? 5 : 10) * pow);
}

/**
 * Choose a calculator-style window that shows the interesting part of y = fn(x).
 * Very tall peaks are clipped (the renderer clips the curve) so the zeros stay readable.
 * `include` forces y-values (e.g. a labeled intercept) into the window.
 */
export function graphWindow(
  fn: (x: number) => number,
  xLo: number,
  xHi: number,
  focus: [number, number] = [xLo + 1, xHi - 1],
  include: number[] = [],
): { x: [number, number]; y: [number, number]; step?: number } {
  const vals: number[] = [];
  for (let i = 0; i <= 400; i++) {
    const v = fn(focus[0] + ((focus[1] - focus[0]) * i) / 400);
    if (Number.isFinite(v)) vals.push(v);
  }
  const pos = vals.filter((v) => v > 0).sort((p, q) => p - q);
  const neg = vals.filter((v) => v < 0).map((v) => -v).sort((p, q) => p - q);
  const pick = (arr: number[], maxV: number) => (arr.length === 0 ? 0 : Math.min(maxV, 1.7 * arr[Math.floor(0.88 * (arr.length - 1))]!));
  let hi = Math.max(pick(pos, pos[pos.length - 1] ?? 0), ...include, 0);
  let lo = Math.min(-pick(neg, neg[neg.length - 1] ?? 0), ...include, 0);
  const pad = Math.max(1, (hi - lo) * 0.12);
  hi += pad;
  lo -= pad;
  const step = niceStepFor(Math.max(hi - lo, 6));
  const yHi = Math.ceil(hi / step) * step;
  const yLo = Math.floor(lo / step) * step;
  const small = yHi - yLo <= 16 && xHi - xLo <= 16;
  return { x: [xLo, xHi], y: [yLo, yHi], ...(small ? { step: 1 } : {}) };
}

/** A graph diagram of y = expr(x) with a computed window. */
export function polyGraph(
  fn: (x: number) => number,
  expr: string,
  xLo: number,
  xHi: number,
  extra: Partial<Extract<Diagram, { type: "graph" }>> = {},
  focus?: [number, number],
  include: number[] = [],
): Extract<Diagram, { type: "graph" }> {
  const w = graphWindow(fn, xLo, xHi, focus, include);
  return {
    type: "graph",
    x: w.x,
    y: w.y,
    ...(w.step ? { step: w.step } : {}),
    curves: [{ kind: "fn", expr, tone: "accent" }],
    ...extra,
  };
}

/* ------------------------------------------------------------------ */
/* Verification                                                        */
/* ------------------------------------------------------------------ */

/** Compare the canonical expression answer with an independent numeric function at several x. */
export function verifyExprAnswer(q: Question, f: (x: number) => number, xs: readonly number[] = [-2.5, -1, 0.5, 2, 3.5]): string[] {
  if (q.answer.kind !== "expression") return ["expected an expression answer"];
  const parsed = parseExpression(q.answer.expr, q.answer.variables);
  const problems: string[] = [];
  for (const x of xs) {
    const v = evaluate(parsed, { x });
    const want = f(x);
    if (typeof v !== "number" || Math.abs(v - want) > 1e-6 * Math.max(1, Math.abs(want))) problems.push(`at x=${x}: answer ${JSON.stringify(v)} vs ${want}`);
  }
  return problems;
}

/** Same, for answers inside a composite part. */
export function exprAt(expr: string, x: number): number {
  const v = evaluate(parseExpression(expr, ["x"]), { x });
  return typeof v === "number" ? v : NaN;
}

export function fr(s: string): Frac {
  const [n, d] = s.split("/");
  return frac(Number(n), d === undefined ? 1 : Number(d));
}

/** Throw from inside generate() to discard a degenerate parameter draw and try again. */
export class Retry extends Error {}

/** Run a generator body until it stops throwing Retry (the rng keeps advancing, so this is deterministic). */
export function withRetry<T>(f: () => T, attempts = 300): T {
  for (let i = 0; i < attempts; i++) {
    try {
      return f();
    } catch (e) {
      if (!(e instanceof Retry)) throw e;
    }
  }
  throw new Error("withRetry: no valid draw found");
}
