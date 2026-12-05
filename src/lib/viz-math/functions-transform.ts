/**
 * Transformations of parent functions: g(x) = a·f(b(x − h)) + k.
 * A parent point (x, y) maps to (x/b + h, a·y + k). All point math is exact.
 */
import type { IntervalPart } from "@/lib/questions/types";
import { normalizeUnion } from "@/lib/questions/validate/structures";
import { Frac } from "@/lib/math/frac";
import { num } from "@/lib/math/tex";
import { intervalTex } from "./functions-intervals";

export type ParentId = "x^2" | "abs" | "sqrt" | "x^3" | "linear" | "exp" | "log" | "recip";

export interface Parent {
  id: ParentId;
  label: string;
  /** f(x) as LaTeX, for the parent label. */
  tex: string;
  f: (x: number) => number;
  /** f applied to a LaTeX argument. */
  apply: (arg: string, simple: boolean) => string;
  keyPoints: [Frac, Frac][];
  domain: IntervalPart[];
  range: IntervalPart[];
  /** u = 0 is a vertical asymptote of the parent. */
  vAsymptote?: boolean;
  /** v = 0 is a horizontal asymptote of the parent. */
  hAsymptote?: boolean;
}

const f = (n: number, d = 1) => new Frac(n, d);
const open = (lo: number, hi: number): IntervalPart => ({ lo, hi, loClosed: false, hiClosed: false });
const ALL: IntervalPart[] = [open(-Infinity, Infinity)];
const NONNEG: IntervalPart[] = [{ lo: 0, hi: Infinity, loClosed: true, hiClosed: false }];
const POS: IntervalPart[] = [open(0, Infinity)];
const NONZERO: IntervalPart[] = [open(-Infinity, 0), open(0, Infinity)];

export const PARENTS: Record<ParentId, Parent> = {
  "x^2": {
    id: "x^2",
    label: "Quadratic",
    tex: "x^2",
    f: (x) => x * x,
    apply: (arg, simple) => (simple ? `${arg}^2` : `\\left(${arg}\\right)^2`),
    keyPoints: [[f(-2), f(4)], [f(-1), f(1)], [f(0), f(0)], [f(1), f(1)], [f(2), f(4)]],
    domain: ALL,
    range: NONNEG,
  },
  abs: {
    id: "abs",
    label: "Absolute value",
    tex: "|x|",
    f: Math.abs,
    apply: (arg) => `\\left|${arg}\\right|`,
    keyPoints: [[f(-2), f(2)], [f(-1), f(1)], [f(0), f(0)], [f(1), f(1)], [f(2), f(2)]],
    domain: ALL,
    range: NONNEG,
  },
  sqrt: {
    id: "sqrt",
    label: "Square root",
    tex: "\\sqrt{x}",
    f: (x) => (x >= 0 ? Math.sqrt(x) : NaN),
    apply: (arg) => `\\sqrt{${arg}}`,
    keyPoints: [[f(0), f(0)], [f(1), f(1)], [f(4), f(2)], [f(9), f(3)]],
    domain: NONNEG,
    range: NONNEG,
  },
  "x^3": {
    id: "x^3",
    label: "Cubic",
    tex: "x^3",
    f: (x) => x * x * x,
    apply: (arg, simple) => (simple ? `${arg}^3` : `\\left(${arg}\\right)^3`),
    keyPoints: [[f(-2), f(-8)], [f(-1), f(-1)], [f(0), f(0)], [f(1), f(1)], [f(2), f(8)]],
    domain: ALL,
    range: ALL,
  },
  linear: {
    id: "linear",
    label: "Linear",
    tex: "x",
    f: (x) => x,
    apply: (arg) => arg,
    keyPoints: [[f(-2), f(-2)], [f(-1), f(-1)], [f(0), f(0)], [f(1), f(1)], [f(2), f(2)]],
    domain: ALL,
    range: ALL,
  },
  exp: {
    id: "exp",
    label: "Exponential",
    tex: "2^x",
    f: (x) => 2 ** x,
    apply: (arg) => `2^{${arg}}`,
    keyPoints: [[f(-2), f(1, 4)], [f(-1), f(1, 2)], [f(0), f(1)], [f(1), f(2)], [f(2), f(4)]],
    domain: ALL,
    range: POS,
    hAsymptote: true,
  },
  log: {
    id: "log",
    label: "Logarithm",
    tex: "\\log_2 x",
    f: (x) => (x > 0 ? Math.log2(x) : NaN),
    apply: (arg) => `\\log_2\\left(${arg}\\right)`,
    keyPoints: [[f(1, 2), f(-1)], [f(1), f(0)], [f(2), f(1)], [f(4), f(2)], [f(8), f(3)]],
    domain: POS,
    range: ALL,
    vAsymptote: true,
  },
  recip: {
    id: "recip",
    label: "Reciprocal",
    tex: "\\frac{1}{x}",
    f: (x) => (x !== 0 ? 1 / x : NaN),
    apply: (arg) => `\\frac{1}{${arg}}`,
    keyPoints: [[f(-2), f(-1, 2)], [f(-1), f(-1)], [f(1), f(1)], [f(2), f(1, 2)]],
    domain: NONZERO,
    range: NONZERO,
    vAsymptote: true,
    hAsymptote: true,
  },
};

export const PARENT_IDS = Object.keys(PARENTS) as ParentId[];

export interface TransformParams {
  a: number;
  b: number;
  h: number;
  k: number;
}

export const IDENTITY: TransformParams = { a: 1, b: 1, h: 0, k: 0 };

/** The transformed function g(x) = a·f(b(x − h)) + k. */
export function transformed(parent: Parent, { a, b, h, k }: TransformParams): (x: number) => number {
  return (x) => a * parent.f(b * (x - h)) + k;
}

export interface MappedPoint {
  from: [Frac, Frac];
  to: [Frac, Frac];
}

/** Exact image of the parent's key points: (x, y) → (x/b + h, a·y + k). */
export function mapKeyPoints(parent: Parent, p: TransformParams): MappedPoint[] {
  const [a, b, h, k] = [Frac.of(p.a), Frac.of(p.b), Frac.of(p.h), Frac.of(p.k)];
  if (b.isZero()) return [];
  return parent.keyPoints.map(([x, y]) => ({ from: [x, y], to: [x.div(b).add(h), y.mul(a).add(k)] }));
}

const innerArg = (b: number, h: number): { arg: string; simple: boolean } => {
  const shift = h === 0 ? "x" : h < 0 ? `x + ${num(-h)}` : `x - ${num(h)}`;
  if (b === 1) return { arg: shift, simple: h === 0 };
  if (b === -1) return { arg: h === 0 ? "-x" : `-\\left(${shift}\\right)`, simple: false };
  return { arg: h === 0 ? `${num(b)}x` : `${num(b)}\\left(${shift}\\right)`, simple: false };
};

/** LaTeX for g(x) = a·f(b(x − h)) + k, with the right-hand side simplified for display. */
export function equationTex(parent: Parent, { a, b, h, k }: TransformParams): string {
  const { arg, simple } = innerArg(b, h);
  const core = parent.apply(arg, simple);
  let body: string;
  if (a === 1) body = core;
  else if (a === -1) body = parent.id === "linear" ? `-${simple ? arg : `\\left(${arg}\\right)`}` : `-${core}`;
  else if (a === 0) body = "0";
  else {
    const c = num(a);
    if (parent.id === "linear") body = `${c}\\left(${arg}\\right)`;
    else if (parent.id === "exp") body = `${c}\\cdot ${core}`;
    else body = `${c}${core}`;
  }
  if (k !== 0) body += k < 0 ? ` - ${num(-k)}` : ` + ${num(k)}`;
  return `g(x) = ${body}`;
}

/** The general teacher form with the parent's name filled in. */
export function generalFormTex(parent: Parent): string {
  return `g(x) = a\\,f\\!\\left(b(x - h)\\right) + k, \\quad f(x) = ${parent.tex}`;
}

/** Plain-language transformations, in the order they are applied to the parent graph. */
export function describeTransformations(p: TransformParams): string[] {
  const steps: string[] = [];
  const { a, b, h, k } = p;
  const fr = (v: number) => `$${num(Frac.of(Math.abs(v)))}$`;
  const inv = (v: number) => `$${num(Frac.of(1).div(Frac.of(Math.abs(v))))}$`;
  if (a === 0) return ["Because $a = 0$, every output becomes $0$ before shifting: the graph collapses to a horizontal line."];
  if (b < 0) steps.push("reflect over the y-axis");
  if (a < 0) steps.push("reflect over the x-axis");
  const ab = Math.abs(b);
  if (ab > 1) steps.push(`horizontal compression by a factor of ${inv(b)} (x-values are multiplied by ${inv(b)})`);
  else if (ab < 1) steps.push(`horizontal stretch by a factor of ${inv(b)} (x-values are multiplied by ${inv(b)})`);
  const aa = Math.abs(a);
  if (aa > 1) steps.push(`vertical stretch by a factor of ${fr(a)}`);
  else if (aa < 1) steps.push(`vertical compression by a factor of ${fr(a)}`);
  if (h > 0) steps.push(`right ${fr(h)}`);
  else if (h < 0) steps.push(`left ${fr(h)}`);
  if (k > 0) steps.push(`up ${fr(k)}`);
  else if (k < 0) steps.push(`down ${fr(k)}`);
  return steps;
}

export function sentence(steps: string[]): string {
  if (steps.length === 0) return "No change: this is the parent graph.";
  const s = steps.join(", then ");
  return s.charAt(0).toUpperCase() + s.slice(1) + ".";
}

function mapParts(parts: IntervalPart[], s: number, o: number): IntervalPart[] {
  return normalizeUnion(
    parts.map((p) =>
      s > 0
        ? { lo: s * p.lo + o, hi: s * p.hi + o, loClosed: p.loClosed, hiClosed: p.hiClosed }
        : { lo: s * p.hi + o, hi: s * p.lo + o, loClosed: p.hiClosed, hiClosed: p.loClosed },
    ),
  );
}

/** Domain and range of g (as interval parts). */
export function domainRange(parent: Parent, { a, b, h, k }: TransformParams): { domain: IntervalPart[]; range: IntervalPart[] } {
  const domain = b === 0 ? [] : mapParts(parent.domain, 1 / b, h);
  const range = a === 0 ? [{ lo: k, hi: k, loClosed: true, hiClosed: true }] : mapParts(parent.range, a, k);
  return { domain, range };
}

export function domainRangeTex(parent: Parent, p: TransformParams): { domain: string; range: string } {
  const { domain, range } = domainRange(parent, p);
  return { domain: intervalTex(domain), range: intervalTex(range) };
}

/** Asymptote positions of g, when the parent has them. */
export function asymptotes(parent: Parent, { a, h, k }: TransformParams): { vertical?: number; horizontal?: number } {
  return {
    vertical: parent.vAsymptote ? h : undefined,
    horizontal: parent.hAsymptote && a !== 0 ? k : undefined,
  };
}
