/**
 * Absolute value equations and inequalities: a|x − h| + k  (rel)  c.
 * Solved exactly with fractions; returns the solution set, the case
 * (two / one / no solutions) and the reasoning steps in LaTeX.
 */
import type { IntervalPart } from "@/lib/questions/types";
import { Frac } from "@/lib/math/frac";
import { normalizeUnion } from "@/lib/questions/validate/structures";
import { intervalTex } from "./functions-intervals";

export type AbsRel = "=" | "<" | "<=" | ">" | ">=";
export type AbsCase = "two" | "one" | "none" | "all" | "between" | "outside";

export interface AbsInput {
  a: number;
  h: number;
  k: number;
  c: number;
  rel: AbsRel;
}

export interface AbsSolution {
  /** r = (c − k)/a, the right side of |x − h| (rel') r. */
  r: Frac | null;
  /** Relation after dividing by a (flips when a < 0). */
  relAfter: AbsRel;
  parts: IntervalPart[];
  kind: AbsCase;
  /** Compound-inequality connective, when relevant. */
  connective: "and" | "or" | null;
  steps: string[];
  summary: string;
}

const flip = (r: AbsRel): AbsRel => ({ "=": "=", "<": ">", "<=": ">=", ">": "<", ">=": "<=" }[r] as AbsRel);
const relTex = (r: AbsRel) => ({ "=": "=", "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" })[r];
const ALL: IntervalPart = { lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false };

const shiftTex = (h: Frac) => (h.isZero() ? "x" : h.sign() < 0 ? `x + ${h.abs().toTex()}` : `x - ${h.toTex()}`);
const withShift = (v: Frac, h: Frac) => v.add(h);

/** Solve |u| rel r for u, as parts in u. */
function solveCore(rel: AbsRel, r: Frac): { parts: IntervalPart[]; kind: AbsCase; connective: "and" | "or" | null } {
  const rn = r.sign();
  const R = r.toNumber();
  switch (rel) {
    case "=":
      if (rn > 0) return { parts: [{ lo: -R, hi: -R, loClosed: true, hiClosed: true }, { lo: R, hi: R, loClosed: true, hiClosed: true }], kind: "two", connective: "or" };
      if (rn === 0) return { parts: [{ lo: 0, hi: 0, loClosed: true, hiClosed: true }], kind: "one", connective: null };
      return { parts: [], kind: "none", connective: null };
    case "<":
      return rn > 0 ? { parts: [{ lo: -R, hi: R, loClosed: false, hiClosed: false }], kind: "between", connective: "and" } : { parts: [], kind: "none", connective: null };
    case "<=":
      if (rn > 0) return { parts: [{ lo: -R, hi: R, loClosed: true, hiClosed: true }], kind: "between", connective: "and" };
      if (rn === 0) return { parts: [{ lo: 0, hi: 0, loClosed: true, hiClosed: true }], kind: "one", connective: null };
      return { parts: [], kind: "none", connective: null };
    case ">":
      if (rn > 0) return { parts: [{ lo: -Infinity, hi: -R, loClosed: false, hiClosed: false }, { lo: R, hi: Infinity, loClosed: false, hiClosed: false }], kind: "outside", connective: "or" };
      if (rn === 0) return { parts: [{ lo: -Infinity, hi: 0, loClosed: false, hiClosed: false }, { lo: 0, hi: Infinity, loClosed: false, hiClosed: false }], kind: "outside", connective: "or" };
      return { parts: [ALL], kind: "all", connective: null };
    case ">=":
      if (rn > 0) return { parts: [{ lo: -Infinity, hi: -R, loClosed: false, hiClosed: true }, { lo: R, hi: Infinity, loClosed: true, hiClosed: false }], kind: "outside", connective: "or" };
      return { parts: [ALL], kind: "all", connective: null };
  }
}

function shiftParts(parts: IntervalPart[], h: number): IntervalPart[] {
  return normalizeUnion(parts.map((p) => ({ ...p, lo: p.lo + h, hi: p.hi + h })));
}

export function solveAbs({ a, h, k, c, rel }: AbsInput): AbsSolution {
  const A = Frac.of(a);
  const H = Frac.of(h);
  const K = Frac.of(k);
  const C = Frac.of(c);
  const aTex = A.equals(1) ? "" : A.equals(-1) ? "-" : A.toTex();
  const absTex = `\\left|${shiftTex(H)}\\right|`;
  const lhs = `${aTex}${absTex}${K.isZero() ? "" : K.sign() < 0 ? ` - ${K.abs().toTex()}` : ` + ${K.toTex()}`}`;
  const steps: string[] = [`${lhs} ${relTex(rel)} ${C.toTex()}`];

  if (A.isZero()) {
    const holds = rel === "=" ? K.equals(C) : rel === "<" ? K.compare(C) < 0 : rel === "<=" ? K.compare(C) <= 0 : rel === ">" ? K.compare(C) > 0 : K.compare(C) >= 0;
    return {
      r: null,
      relAfter: rel,
      parts: holds ? [ALL] : [],
      kind: holds ? "all" : "none",
      connective: null,
      steps: [`a = 0 \\Rightarrow ${K.toTex()} ${relTex(rel)} ${C.toTex()} \\text{ is } ${holds ? "\\text{true for every } x" : "\\text{false for every } x"}`],
      summary: holds ? "With $a = 0$ the graph is a horizontal line, and the statement is true for every $x$." : "With $a = 0$ the graph is a horizontal line, and the statement is never true.",
    };
  }

  const isolated = C.sub(K);
  if (!K.isZero()) steps.push(`${aTex}${absTex} ${relTex(rel)} ${isolated.toTex()}`);
  const R = isolated.div(A);
  const relAfter = A.sign() < 0 ? flip(rel) : rel;
  if (!A.equals(1)) {
    steps.push(`${absTex} ${relTex(relAfter)} ${R.toTex()}${A.sign() < 0 ? " \\quad \\text{(dividing by a negative flips the inequality)}" : ""}`);
  }

  const core = solveCore(relAfter, R);
  const parts = shiftParts(core.parts, H.toNumber());
  const rAbs = R.abs();

  if (relAfter === "=") {
    if (R.sign() > 0) {
      steps.push(`${shiftTex(H)} = ${R.toTex()} \\ \\text{or}\\ ${shiftTex(H)} = ${R.neg().toTex()}`);
      steps.push(`x = ${withShift(R, H).toTex()} \\ \\text{or}\\ x = ${withShift(R.neg(), H).toTex()}`);
    } else if (R.isZero()) {
      steps.push(`${shiftTex(H)} = 0 \\Rightarrow x = ${H.toTex()}`);
    } else {
      steps.push(`\\text{An absolute value is never negative, so } |\\,\\cdot\\,| = ${R.toTex()} \\text{ has no solution}`);
    }
  } else if (core.kind === "between" || relAfter === "<" || relAfter === "<=") {
    if (R.sign() > 0) {
      steps.push(`${R.neg().toTex()} ${relTex(relAfter)} ${shiftTex(H)} ${relTex(relAfter)} ${R.toTex()} \\quad \\text{(AND)}`);
      steps.push(`${withShift(R.neg(), H).toTex()} ${relTex(relAfter)} x ${relTex(relAfter)} ${withShift(R, H).toTex()}`);
    } else if (R.isZero() && relAfter === "<=") {
      steps.push(`\\text{Only } ${shiftTex(H)} = 0 \\text{ works, so } x = ${H.toTex()}`);
    } else {
      steps.push(`\\text{An absolute value cannot be less than } ${R.toTex()}${R.isZero() ? "" : " \\text{ (a negative number)}"}\\text{, so no solution}`);
    }
  } else {
    if (R.sign() > 0) {
      steps.push(`${shiftTex(H)} ${relTex(flip(relAfter))} ${R.neg().toTex()} \\ \\text{OR}\\ ${shiftTex(H)} ${relTex(relAfter)} ${R.toTex()}`);
      steps.push(`x ${relTex(flip(relAfter))} ${withShift(R.neg(), H).toTex()} \\ \\text{or}\\ x ${relTex(relAfter)} ${withShift(R, H).toTex()}`);
    } else if (core.kind === "all") {
      steps.push(`\\text{An absolute value is always} \\ge 0 ${R.isZero() ? "" : "> " + R.toTex()}\\text{, so every } x \\text{ works}`);
    } else {
      steps.push(`\\text{Every } x \\text{ works except } x = ${H.toTex()}`);
    }
  }
  steps.push(`\\text{Solution: } ${intervalTex(parts)}`);

  let summary: string;
  switch (core.kind) {
    case "two":
      summary = `The line $y = ${C.toTex()}$ is above the vertex height, so it crosses the V twice: **two solutions**, $${rAbs.toTex()}$ units either side of $x = ${H.toTex()}$.`;
      break;
    case "one":
      summary = `The line touches the vertex exactly: **one solution** at $x = ${H.toTex()}$.`;
      break;
    case "none":
      summary = relAfter === "="
        ? `The line never meets the graph (it is on the wrong side of the vertex): **no solution**.`
        : `The graph never satisfies this: **no solution**.`;
      break;
    case "all":
      summary = `The graph is on the correct side of the line for every $x$: **all real numbers**.`;
      break;
    case "between":
      summary = `The graph is on the correct side of the line between the two crossing points: this is an **AND** (compound) inequality.`;
      break;
    case "outside":
      summary = `The graph is on the correct side of the line outside the crossing point(s): this is an **OR** inequality, two separate rays.`;
      break;
  }
  return { r: R, relAfter, parts, kind: core.kind, connective: core.connective, steps, summary };
}

/** Evaluate the original statement at x (used for independent checking). */
export function satisfies({ a, h, k, c, rel }: AbsInput, x: number): boolean {
  const y = a * Math.abs(x - h) + k;
  const eps = 1e-9;
  switch (rel) {
    case "=":
      return Math.abs(y - c) < eps;
    case "<":
      return y < c - eps;
    case "<=":
      return y <= c + eps;
    case ">":
      return y > c + eps;
    case ">=":
      return y >= c - eps;
  }
}
