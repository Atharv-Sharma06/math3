/**
 * Systems of two lines, and a line with a quadratic. Exact arithmetic with
 * fractions; perfect-square discriminants give exact points, otherwise the
 * surd form plus a decimal approximation.
 */
import { Frac } from "@/lib/math/frac";
import { num } from "@/lib/math/tex";

/** Ax + By = C */
export interface Line {
  A: Frac;
  B: Frac;
  C: Frac;
}

export const lineFromSlopeIntercept = (m: number, b: number): Line => ({ A: Frac.of(m).neg(), B: Frac.of(1), C: Frac.of(b) });
export const lineFromStandard = (A: number, B: number, C: number): Line => ({ A: Frac.of(A), B: Frac.of(B), C: Frac.of(C) });

export const isDegenerate = (l: Line) => l.A.isZero() && l.B.isZero();
export const isVertical = (l: Line) => l.B.isZero() && !l.A.isZero();

/** y at x for a non-vertical line, as a number. */
export function lineY(l: Line, x: number): number {
  return (l.C.toNumber() - l.A.toNumber() * x) / l.B.toNumber();
}

export type LinearResult =
  | { kind: "one"; x: Frac; y: Frac }
  | { kind: "none" }
  | { kind: "infinite" }
  | { kind: "invalid" };

export function solveLinear(l1: Line, l2: Line): LinearResult {
  if (isDegenerate(l1) || isDegenerate(l2)) return { kind: "invalid" };
  const det = l1.A.mul(l2.B).sub(l2.A.mul(l1.B));
  if (det.isZero()) {
    // parallel: same line iff (A, B, C) are proportional
    const coincident = l1.A.mul(l2.C).equals(l2.A.mul(l1.C)) && l1.B.mul(l2.C).equals(l2.B.mul(l1.C));
    return coincident ? { kind: "infinite" } : { kind: "none" };
  }
  const x = l1.C.mul(l2.B).sub(l2.C.mul(l1.B)).div(det);
  const y = l1.A.mul(l2.C).sub(l2.A.mul(l1.C)).div(det);
  return { kind: "one", x, y };
}

/** "2x + 3y = 6" with unit coefficients simplified. */
export function lineTex(l: Line): string {
  const term = (c: Frac, v: string, first: boolean) => {
    if (c.isZero()) return "";
    const mag = c.abs();
    const body = mag.equals(1) ? v : `${mag.toTex()}${v}`;
    return first ? (c.sign() < 0 ? `-${body}` : body) : c.sign() < 0 ? ` - ${body}` : ` + ${body}`;
  };
  const tx = term(l.A, "x", true);
  const ty = term(l.B, "y", tx === "");
  return `${tx}${ty} = ${l.C.toTex()}`;
}

/** y = mx + b for a non-vertical line, in LaTeX. */
export function slopeInterceptTex(l: Line): string {
  if (l.B.isZero()) return `x = ${l.C.div(l.A).toTex()}`;
  const m = l.A.neg().div(l.B);
  const b = l.C.div(l.B);
  const lead = m.isZero() ? "" : m.equals(1) ? "x" : m.equals(-1) ? "-x" : `${m.toTex()}x`;
  if (lead === "") return `y = ${b.toTex()}`;
  return `y = ${lead}${b.isZero() ? "" : b.sign() < 0 ? ` - ${b.abs().toTex()}` : ` + ${b.toTex()}`}`;
}

/** The two substitution checks "A·x + B·y = C" for a point. */
export function checkPoint(l: Line, x: Frac, y: Frac): { lhs: Frac; rhs: Frac; ok: boolean } {
  const lhs = l.A.mul(x).add(l.B.mul(y));
  return { lhs, rhs: l.C, ok: lhs.equals(l.C) };
}

/* ------------------------------------------------------------------ */
/* Linear – quadratic                                                  */
/* ------------------------------------------------------------------ */

export interface Quadratic {
  a: number;
  b: number;
  c: number;
}
export interface SlopeLine {
  m: number;
  n: number;
}

export interface QLPoint {
  x: number;
  y: number;
  /** exact when the discriminant is a perfect square */
  exact: { x: Frac; y: Frac } | null;
}

export interface QuadLinResult {
  /** Rational form of  a x² + (b − m) x + (c − n) = 0 */
  A: Frac;
  B: Frac;
  C: Frac;
  discriminant: Frac;
  /** a = 0 means the "quadratic" is really a line. */
  linearCase: boolean;
  count: number | "infinite";
  points: QLPoint[];
}

function sqrtFrac(f: Frac): Frac | null {
  if (f.sign() < 0) return null;
  const n = Math.round(Math.sqrt(f.n));
  const d = Math.round(Math.sqrt(f.d));
  return n * n === f.n && d * d === f.d ? new Frac(n, d) : null;
}

export function solveLineQuadratic(q: Quadratic, l: SlopeLine): QuadLinResult {
  const a = Frac.of(q.a);
  const bq = Frac.of(q.b);
  const cq = Frac.of(q.c);
  const m = Frac.of(l.m);
  const n = Frac.of(l.n);
  const B = bq.sub(m);
  const C = cq.sub(n);
  const mk = (x: Frac): QLPoint => {
    const y = m.mul(x).add(n);
    return { x: x.toNumber(), y: y.toNumber(), exact: { x, y } };
  };
  if (a.isZero()) {
    if (B.isZero()) return { A: a, B, C, discriminant: Frac.of(0), linearCase: true, count: C.isZero() ? "infinite" : 0, points: [] };
    return { A: a, B, C, discriminant: Frac.of(0), linearCase: true, count: 1, points: [mk(C.neg().div(B))] };
  }
  const D = B.mul(B).sub(a.mul(C).mul(4));
  if (D.sign() < 0) return { A: a, B, C, discriminant: D, linearCase: false, count: 0, points: [] };
  if (D.isZero()) return { A: a, B, C, discriminant: D, linearCase: false, count: 1, points: [mk(B.neg().div(a.mul(2)))] };
  const root = sqrtFrac(D);
  const twoA = a.mul(2);
  if (root) {
    const xs = [B.neg().sub(root).div(twoA), B.neg().add(root).div(twoA)].sort((p, r) => p.compare(r));
    return { A: a, B, C, discriminant: D, linearCase: false, count: 2, points: xs.map(mk) };
  }
  const s = Math.sqrt(D.toNumber());
  const xs = [(-B.toNumber() - s) / twoA.toNumber(), (-B.toNumber() + s) / twoA.toNumber()].sort((p, r) => p - r);
  return {
    A: a,
    B,
    C,
    discriminant: D,
    linearCase: false,
    count: 2,
    points: xs.map((x) => ({ x, y: m.toNumber() * x + n.toNumber(), exact: null })),
  };
}

export function quadraticTex(q: Quadratic): string {
  const parts: string[] = [];
  const push = (c: number, v: string) => {
    if (c === 0) return;
    const mag = Math.abs(c);
    const body = v === "" ? num(mag) : mag === 1 ? v : `${num(mag)}${v}`;
    parts.push(parts.length === 0 ? (c < 0 ? `-${body}` : body) : c < 0 ? ` - ${body}` : ` + ${body}`);
  };
  push(q.a, "x^2");
  push(q.b, "x");
  push(q.c, "");
  return `y = ${parts.length ? parts.join("") : "0"}`;
}

export function slopeLineTex(l: SlopeLine): string {
  const lead = l.m === 0 ? "" : l.m === 1 ? "x" : l.m === -1 ? "-x" : `${num(l.m)}x`;
  if (lead === "") return `y = ${num(l.n)}`;
  return `y = ${lead}${l.n === 0 ? "" : l.n < 0 ? ` - ${num(-l.n)}` : ` + ${num(l.n)}`}`;
}
