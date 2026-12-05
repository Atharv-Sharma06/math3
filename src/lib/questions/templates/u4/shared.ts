/**
 * Helpers shared by the Unit 4 templates (and the foundation templates it owns):
 * Pythagorean triples, exact π-multiple answers, rounded answers, circle
 * equation builders and distractor bookkeeping.
 */
import { Frac, frac } from "@/lib/math/frac";
import { num, piPlain, piTex, plain, radicalPlain, round, shiftTex } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, Diagram, Distractor } from "../../types";
import type { MisconceptionId } from "../../misconceptions";

export const PI = Math.PI;

export type NumericSpec = Extract<AnswerSpec, { kind: "numeric" }>;

/* ---------------------------------------------------------------- */
/* Pythagorean triples                                               */
/* ---------------------------------------------------------------- */

const TRIPLE_CACHE = new Map<number, [number, number, number][]>();

/** All integer right triangles a < b < c with c <= maxC. */
export function triples(maxC: number): [number, number, number][] {
  const hit = TRIPLE_CACHE.get(maxC);
  if (hit) return hit;
  const out: [number, number, number][] = [];
  for (let c = 5; c <= maxC; c++) {
    for (let a = 3; a < c; a++) {
      const b = Math.sqrt(c * c - a * a);
      if (Number.isInteger(b) && b > a) out.push([a, b, c]);
    }
  }
  TRIPLE_CACHE.set(maxC, out);
  return out;
}

/** A random triple with minC <= c <= maxC; legs in random order. */
export function pickTriple(rng: Rng, minC: number, maxC: number): [number, number, number] {
  const pool = triples(maxC).filter((t) => t[2] >= minC);
  const [a, b, c] = rng.pick(pool);
  return rng.chance(0.5) ? [a, b, c] : [b, a, c];
}

export function isPerfectSquare(n: number): boolean {
  if (n < 0) return false;
  const r = Math.round(Math.sqrt(n));
  return r * r === n;
}

/* ---------------------------------------------------------------- */
/* Answers                                                           */
/* ---------------------------------------------------------------- */

/** Exact multiple of π: value = k·π. */
export function numPi(k: Frac): NumericSpec {
  return { kind: "numeric", value: k.toNumber() * PI, exact: piPlain(k), display: piTex(k), requireExact: true, lowestTerms: true };
}

/** Exact a + b·π (a, b rational). */
export function abPiParts(a: Frac, b: Frac): { value: number; plainStr: string; tex: string } {
  const value = a.toNumber() + b.toNumber() * PI;
  if (b.isZero()) return { value, plainStr: plain(a), tex: num(a) };
  if (a.isZero()) return { value, plainStr: piPlain(b), tex: piTex(b) };
  const sign = b.sign() < 0 ? "-" : "+";
  return {
    value,
    plainStr: `${plain(a)}${sign}${piPlain(b.abs())}`,
    tex: `${num(a)} ${sign} ${piTex(b.abs())}`,
  };
}

export function numAbPi(a: Frac, b: Frac): NumericSpec {
  const p = abPiParts(a, b);
  return { kind: "numeric", value: p.value, exact: p.plainStr, display: p.tex, requireExact: true };
}

/** Exact rational (integer or fraction in lowest terms). */
export function numExact(v: Frac): NumericSpec {
  return { kind: "numeric", value: v.toNumber(), exact: v.toString(), display: v.toTex(), lowestTerms: true, requireExact: !v.isInteger() };
}

/** Answer to be rounded to `places` decimals (calculator). The value is the unrounded truth. */
export function numRounded(value: number, places: number): NumericSpec {
  return {
    kind: "numeric",
    value,
    places,
    tolerance: 0.5 * 10 ** -places,
    display: `\\approx ${value.toFixed(places)}`,
  };
}

/** Rounded text of a value (what a distractor looks like when typed). */
export function rtext(v: number, places: number): string {
  return v.toFixed(places);
}

export function roundInstruction(places: number): string {
  if (places === 0) return "Round to the nearest whole number.";
  if (places === 1) return "Round to the nearest tenth.";
  if (places === 2) return "Round to the nearest hundredth.";
  return `Round to ${places} decimal places.`;
}

/* ---------------------------------------------------------------- */
/* Distractor lists                                                  */
/* ---------------------------------------------------------------- */

/**
 * Collects distractors but silently drops any whose numeric value is within
 * `tol` of the real answer or of an earlier distractor, so they are always
 * genuinely wrong and distinct.
 */
export class Distractors {
  private items: (Distractor & { v: number })[] = [];
  constructor(
    private answer: number,
    private tol: number,
  ) {}
  add(v: number, text: string, misconception: MisconceptionId, feedback: string): this {
    if (!Number.isFinite(v)) return this;
    if (Math.abs(v - this.answer) <= this.tol) return this;
    if (this.items.some((d) => Math.abs(d.v - v) <= this.tol)) return this;
    this.items.push({ v, value: text, misconception, feedback });
    return this;
  }
  /** Add a distractor of the form sqrt(n), simplified (skipped when n <= 0, i.e. the wrong method is impossible). */
  sqrt(n: number, misconception: MisconceptionId, feedback: string): this {
    if (!(n > 0)) return this;
    return this.add(Math.sqrt(n), radicalPlain(1, n), misconception, feedback);
  }
  /** Add a π-multiple distractor k·π. */
  pi(k: Frac | number, misconception: MisconceptionId, feedback: string): this {
    const kf = k instanceof Frac ? k : frac(k);
    return this.add(kf.toNumber() * PI, piPlain(kf), misconception, feedback);
  }
  /** Add a rounded decimal distractor. */
  dec(v: number, places: number, misconception: MisconceptionId, feedback: string): this {
    return this.add(v, rtext(v, places), misconception, feedback);
  }
  /** Add an exact integer / rational distractor. */
  exact(k: Frac | number, misconception: MisconceptionId, feedback: string): this {
    const kf = k instanceof Frac ? k : frac(k);
    return this.add(kf.toNumber(), kf.toString(), misconception, feedback);
  }
  list(max = 3): Distractor[] {
    return this.items.slice(0, max).map(({ value, misconception, feedback }) => ({ value, misconception, feedback }));
  }
}

/* ---------------------------------------------------------------- */
/* Circle equation text                                              */
/* ---------------------------------------------------------------- */

/** (x - c)^2 in LaTeX; plain "x^{2}" when c = 0. */
export function sqTex(v: string, c: Frac | number): string {
  const cf = c instanceof Frac ? c : frac(c);
  if (cf.isZero()) return `${v}^{2}`;
  return `(${shiftTex(cf, v)})^{2}`;
}

/** (x-c)^2 as typed text. */
export function sqPlain(v: string, c: Frac | number): string {
  const cf = c instanceof Frac ? c : frac(c);
  if (cf.isZero()) return `${v}^2`;
  const body = cf.sign() < 0 ? `${v}+${plain(cf.abs())}` : `${v}-${plain(cf)}`;
  return `(${body})^2`;
}

export function circleTex(h: Frac | number, k: Frac | number, r2: Frac | number): string {
  const r = r2 instanceof Frac ? r2 : frac(r2);
  return `${sqTex("x", h)} + ${sqTex("y", k)} = ${num(r)}`;
}

export function circleLhsPlain(h: Frac | number, k: Frac | number): string {
  return `${sqPlain("x", h)}+${sqPlain("y", k)}`;
}

/** The typed form of the full equation (used for distractors). */
export function circlePlain(h: Frac | number, k: Frac | number, r2: Frac | number): string {
  const r = r2 instanceof Frac ? r2 : frac(r2);
  return `${circleLhsPlain(h, k)} = ${plain(r)}`;
}

export function pointTex(x: Frac | number, y: Frac | number): string {
  return `(${num(x)}, ${num(y)})`;
}

/** A circle drawn on a coordinate graph (parametric curve) with its center marked. */
export function circleGraph(
  h: number,
  k: number,
  r: number,
  opts: { showCenter?: boolean; rimPoints?: boolean; range?: number; caption?: string } = {},
): Diagram {
  const range = opts.range ?? 10;
  return {
    type: "graph",
    x: [-range, range],
    y: [-range, range],
    curves: [{ kind: "parametric", x: `${h}+${r}*cos(t)`, y: `${k}+${r}*sin(t)`, t: [0, 6.283185307], tone: "accent" }],
    points: [
      ...(opts.showCenter ? [{ x: h, y: k, label: `(${h}, ${k})`, tone: "secondary" as const }] : []),
      ...(opts.rimPoints
        ? [
            { x: h + r, y: k, tone: "default" as const },
            { x: h - r, y: k, tone: "default" as const },
            { x: h, y: k + r, tone: "default" as const },
            { x: h, y: k - r, tone: "default" as const },
          ]
        : []),
    ],
    step: 1,
    caption: opts.caption,
  };
}

/* ---------------------------------------------------------------- */
/* Misc                                                              */
/* ---------------------------------------------------------------- */

export const LENGTH_UNITS = ["cm", "m", "in", "ft"] as const;

/** Unit with exponent for prose: "cm$^2$". */
export function u2(unit: string): string {
  return `${unit}$^2$`;
}
export function u3(unit: string): string {
  return `${unit}$^3$`;
}
/** Unit exponent inside LaTeX answer displays. */
export function ut(unit: string, p: 1 | 2 | 3 = 1): string {
  return `\\text{ ${unit}}${p > 1 ? `^{${p}}` : ""}`;
}

export function approxEq(a: number, b: number, rel = 1e-9): boolean {
  return Math.abs(a - b) <= rel * Math.max(1, Math.abs(a), Math.abs(b));
}

export { round };

/** a + b·√3 (integers) as an exact numeric answer. */
export function numSqrt3(a: number, b: number): NumericSpec {
  const value = a + b * Math.sqrt(3);
  return { kind: "numeric", value, exact: sqrt3Plain(a, b), display: sqrt3Tex(a, b), requireExact: b !== 0, form: "simplified-radical" };
}

export function sqrt3Tex(a: number, b: number): string {
  if (b === 0) return `${a}`;
  const bTex = b === 1 ? "\\sqrt{3}" : `${b}\\sqrt{3}`;
  return a === 0 ? bTex : `${a} + ${bTex}`;
}

export function sqrt3Plain(a: number, b: number): string {
  if (b === 0) return `${a}`;
  const bTerm = b === 1 ? "sqrt(3)" : `${b}*sqrt(3)`;
  return a === 0 ? bTerm : `${a}+${bTerm}`;
}

/** Format money for LaTeX/answer displays. */
export function dollars(v: number, places = 2): string {
  return `\\$${v.toFixed(places)}`;
}
