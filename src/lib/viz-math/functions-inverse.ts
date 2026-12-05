/**
 * Inverse-function presets. Each preset is f(x) = a·(core)(x − h) + k with an
 * algebraic inverse, a domain/range (as intervals), a one-to-one verdict and the
 * "swap x and y, solve for y" steps.
 */
import type { IntervalPart } from "@/lib/questions/types";
import { num } from "@/lib/math/tex";
import { findRoots } from "./functions";
import { intervalTex } from "./functions-intervals";

export type InversePreset = "linear" | "quadratic" | "cubic" | "sqrt" | "exp";
export type Restriction = "none" | "right" | "left";

export interface InverseParams {
  a: number;
  h: number;
  k: number;
}

export interface InverseModel {
  /** Degenerate: a = 0 makes f a constant. */
  degenerate: boolean;
  f: (x: number) => number;
  /** Inverse formula, defined on the range of f (NaN elsewhere). null when f is not one-to-one. */
  finv: ((x: number) => number) | null;
  /** The domain of f that is used (after any restriction). */
  domain: IntervalPart[];
  range: IntervalPart[];
  oneToOne: boolean;
  fTex: string;
  invTex: string | null;
  steps: string[];
  /** Why f is or is not one-to-one, in RichText. */
  note: string;
}

const nz = (v: number) => (Object.is(v, -0) ? 0 : v);
const ivl = (lo: number, hi: number, loC = false, hiC = false): IntervalPart => ({ lo, hi, loClosed: loC, hiClosed: hiC });

/** Parenthesize a shifted variable only when there is a shift. */
const P = (s: string, h: number) => (h === 0 ? s : `\\left(${s}\\right)`);
const shiftIn = (v: string, h: number) => (h === 0 ? v : h < 0 ? `${v} + ${num(-h)}` : `${v} - ${num(h)}`);
const addK = (s: string, k: number) => (k === 0 ? s : k < 0 ? `${s} - ${num(-k)}` : `${s} + ${num(k)}`);
const coef = (a: number) => (a === 1 ? "" : a === -1 ? "-" : num(a));
const quotient = (v: string, k: number, a: number) => {
  const top = shiftIn(v, k);
  return a === 1 ? top : `\\frac{${top}}{${num(a)}}`;
};
/** (x − k)/a with the numerator kept simple when a is a unit. */
const frac2 = (k: number, a: number) => quotient("x", k, a);
const withH = (s: string, h: number) => (h === 0 ? s : h < 0 ? `${s} - ${num(-h)}` : `${s} + ${num(h)}`);

export function buildInverse(preset: InversePreset, p: InverseParams, restrict: Restriction = "right"): InverseModel {
  const { a, h, k } = p;
  if (a === 0) {
    return {
      degenerate: true,
      f: () => k,
      finv: null,
      domain: [ivl(-Infinity, Infinity)],
      range: [ivl(k, k, true, true)],
      oneToOne: false,
      fTex: `f(x) = ${num(k)}`,
      invTex: null,
      steps: [],
      note: "With $a = 0$ the function is the constant $f(x) = " + num(k) + "$. Every input gives the same output, so it is **not one-to-one** and has no inverse function.",
    };
  }
  const xs = shiftIn("x", h);
  const ys = shiftIn("y", h);
  const sgnRange = (strict: boolean): IntervalPart[] =>
    a > 0 ? [ivl(k, Infinity, !strict, false)] : [ivl(-Infinity, k, false, !strict)];
  switch (preset) {
    case "linear": {
      const fTex = `f(x) = ${coef(a)}${P(xs, h)}${k === 0 ? "" : k < 0 ? ` - ${num(-k)}` : ` + ${num(k)}`}`;
      return {
        degenerate: false,
        f: (x) => a * (x - h) + k,
        finv: (y) => (y - k) / a + h,
        domain: [ivl(-Infinity, Infinity)],
        range: [ivl(-Infinity, Infinity)],
        oneToOne: true,
        fTex,
        invTex: `f^{-1}(x) = ${withH(frac2(k, a), h)}`,
        steps: [
          `y = ${coef(a)}${P(xs, h)}${k === 0 ? "" : k < 0 ? ` - ${num(-k)}` : ` + ${num(k)}`}`,
          `x = ${coef(a)}${P(ys, h)}${k === 0 ? "" : k < 0 ? ` - ${num(-k)}` : ` + ${num(k)}`}`,
          `${shiftIn("x", k)} = ${coef(a)}${P(ys, h)}`,
          `y = ${withH(frac2(k, a), h)}`,
        ],
        note: "A non-vertical line passes the horizontal line test, so $f$ is **one-to-one** and its inverse is also a line.",
      };
    }
    case "cubic": {
      const sh = `${coef(a)}${P(xs, h)}^3`;
      return {
        degenerate: false,
        f: (x) => a * (x - h) ** 3 + k,
        finv: (y) => Math.cbrt((y - k) / a) + h,
        domain: [ivl(-Infinity, Infinity)],
        range: [ivl(-Infinity, Infinity)],
        oneToOne: true,
        fTex: `f(x) = ${addK(sh, k)}`,
        invTex: `f^{-1}(x) = ${withH(`\\sqrt[3]{${frac2(k, a)}}`, h)}`,
        steps: [
          `y = ${addK(sh, k)}`,
          `x = ${addK(`${coef(a)}${P(ys, h)}^3`, k)}`,
          `${frac2(k, a)} = ${P(ys, h)}^3`,
          `y = ${withH(`\\sqrt[3]{${frac2(k, a)}}`, h)}`,
        ],
        note: "A cubic of this form always increases (or always decreases), so it passes the horizontal line test: **one-to-one**. Cube roots exist for negative numbers, so no restriction is needed.",
      };
    }
    case "sqrt": {
      const core = `${coef(a)}\\sqrt{${xs}}`;
      return {
        degenerate: false,
        f: (x) => (x >= h ? a * Math.sqrt(x - h) + k : NaN),
        finv: (y) => ((y - k) / a >= 0 ? ((y - k) / a) ** 2 + h : NaN),
        domain: [ivl(h, Infinity, true, false)],
        range: sgnRange(false),
        oneToOne: true,
        fTex: `f(x) = ${addK(core, k)}`,
        invTex: `f^{-1}(x) = ${withH(`\\left(${frac2(k, a)}\\right)^2`, h)}, \\quad x ${a > 0 ? "\\ge" : "\\le"} ${num(k)}`,
        steps: [
          `y = ${addK(core, k)}`,
          `x = ${addK(`${coef(a)}\\sqrt{${ys}}`, k)}`,
          `${frac2(k, a)} = \\sqrt{${ys}}`,
          `\\left(${frac2(k, a)}\\right)^2 = ${ys}`,
          `y = ${withH(`\\left(${frac2(k, a)}\\right)^2`, h)}`,
        ],
        note: `The square-root graph never doubles back, so $f$ is **one-to-one**. The inverse is only half of a parabola: its domain is the range of $f$, which is $x ${a > 0 ? "\\ge" : "\\le"} ${num(k)}$.`,
      };
    }
    case "exp": {
      const ex = `2^{${xs}}`;
      const coreFixed = a === 1 ? ex : a === -1 ? `-${ex}` : `${num(a)}\\cdot ${ex}`;
      return {
        degenerate: false,
        f: (x) => a * 2 ** (x - h) + k,
        finv: (y) => ((y - k) / a > 0 ? Math.log2((y - k) / a) + h : NaN),
        domain: [ivl(-Infinity, Infinity)],
        range: sgnRange(true),
        oneToOne: true,
        fTex: `f(x) = ${addK(coreFixed, k)}`,
        invTex: `f^{-1}(x) = ${withH(`\\log_2\\left(${frac2(k, a)}\\right)`, h)}, \\quad x ${a > 0 ? ">" : "<"} ${num(k)}`,
        steps: [
          `y = ${addK(coreFixed, k)}`,
          `x = ${addK(a === 1 ? `2^{${ys}}` : a === -1 ? `-2^{${ys}}` : `${num(a)}\\cdot 2^{${ys}}`, k)}`,
          `${frac2(k, a)} = 2^{${ys}}`,
          `${ys} = \\log_2\\left(${frac2(k, a)}\\right)`,
          `y = ${withH(`\\log_2\\left(${frac2(k, a)}\\right)`, h)}`,
        ],
        note: `An exponential function is always increasing (or decreasing), so it is **one-to-one**. Its range is $y ${a > 0 ? ">" : "<"} ${num(k)}$, which becomes the domain of the logarithm inverse.`,
      };
    }
    case "quadratic": {
      const core = `${coef(a)}${P(xs, h)}^2`;
      const fTex = `f(x) = ${addK(core, k)}`;
      const range = sgnRange(false);
      const swapSteps = [
        `y = ${addK(core, k)}`,
        `x = ${addK(`${coef(a)}${P(ys, h)}^2`, k)}`,
        `${frac2(k, a)} = ${P(ys, h)}^2`,
      ];
      const rad = `\\sqrt{${frac2(k, a)}}`;
      if (restrict === "none") {
        return {
          degenerate: false,
          f: (x) => a * (x - h) ** 2 + k,
          finv: null,
          domain: [ivl(-Infinity, Infinity)],
          range,
          oneToOne: false,
          fTex,
          invTex: null,
          steps: [...swapSteps, `${ys} = \\pm ${rad}`, `y = ${withH(`\\pm ${rad}`, h)} \\quad \\text{two outputs for one input: not a function}`],
          note: `The parabola fails the horizontal line test: inputs $${num(h - 1)}$ and $${num(h + 1)}$ both give $${num(a + k)}$. $f$ is **not one-to-one**, so its reflection is not a function. Restrict the domain to one side of the vertex $x = ${num(h)}$.`,
        };
      }
      const right = restrict === "right";
      const sign = right ? "+" : "-";
      return {
        degenerate: false,
        f: (x) => (right ? (x >= h ? a * (x - h) ** 2 + k : NaN) : x <= h ? a * (x - h) ** 2 + k : NaN),
        finv: (y) => ((y - k) / a >= 0 ? h + (right ? 1 : -1) * Math.sqrt((y - k) / a) : NaN),
        domain: [right ? ivl(h, Infinity, true, false) : ivl(-Infinity, h, false, true)],
        range,
        oneToOne: true,
        fTex: `${fTex}, \\quad x ${right ? "\\ge" : "\\le"} ${num(h)}`,
        invTex: `f^{-1}(x) = ${h === 0 ? (right ? "" : "-") : `${num(h)} ${sign} `}${rad}, \\quad x ${a > 0 ? "\\ge" : "\\le"} ${num(k)}`,
        steps: [
          ...swapSteps,
          `${ys} = \\pm ${rad}`,
          `\\text{Original domain } x ${right ? "\\ge" : "\\le"} ${num(h)} \\text{ means } y ${right ? "\\ge" : "\\le"} ${num(h)}, \\text{ so choose } ${right ? "+" : "-"}`,
          `y = ${h === 0 ? (right ? "" : "-") : `${num(h)} ${sign} `}${rad}`,
        ],
        note: `Restricting to $x ${right ? "\\ge" : "\\le"} ${num(h)}$ keeps only ${right ? "the right" : "the left"} half of the parabola, so it passes the horizontal line test and is **one-to-one**.`,
      };
    }
  }
}

/** Number of x in [lo, hi] with f(x) = c, using the model's restricted domain. */
export function countHorizontalHits(model: InverseModel, c: number, lo: number, hi: number): number[] {
  return findRoots((x) => model.f(x) - c, lo, hi, 800).map((v) => nz(v));
}

/** Numeric one-to-one check over a window, independent of the symbolic verdict. */
export function isOneToOneNumeric(f: (x: number) => number, lo: number, hi: number, n = 400): boolean {
  let dir = 0;
  let prev = NaN;
  for (let i = 0; i <= n; i++) {
    const y = f(lo + ((hi - lo) * i) / n);
    if (!Number.isFinite(y)) continue;
    if (Number.isFinite(prev)) {
      const d = Math.sign(y - prev);
      if (d !== 0) {
        if (dir !== 0 && d !== dir) return false;
        dir = d;
      }
    }
    prev = y;
  }
  return true;
}

export function domainTex(model: InverseModel): { domain: string; range: string } {
  return { domain: intervalTex(model.domain), range: intervalTex(model.range) };
}
