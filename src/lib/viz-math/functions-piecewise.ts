/**
 * Piecewise functions: up to three pieces on editable intervals. Detects
 * overlapping domains with conflicting outputs (not a function) and gaps.
 */
import type { IntervalPart } from "@/lib/questions/types";
import { Frac } from "@/lib/math/frac";
import { num } from "@/lib/math/tex";
import { complement, normalizeUnion } from "@/lib/questions/validate/structures";
import { intersectionOf, intervalTex } from "./functions-intervals";

export type PieceKind = "constant" | "linear" | "quadratic";

export interface Piece {
  kind: PieceKind;
  /** constant: c ; linear: m, b ; quadratic: a, b, c  (ax² + bx + c) */
  a: number;
  b: number;
  c: number;
  /** null = unbounded */
  lo: number | null;
  hi: number | null;
  loClosed: boolean;
  hiClosed: boolean;
}

/** Normalized coefficients [c2, c1, c0] of a piece. */
export function coeffs(p: Piece): [number, number, number] {
  switch (p.kind) {
    case "constant":
      return [0, 0, p.c];
    case "linear":
      return [0, p.a, p.b];
    case "quadratic":
      return [p.a, p.b, p.c];
  }
}

export function evalPiece(p: Piece, x: number): number {
  const [c2, c1, c0] = coeffs(p);
  return c2 * x * x + c1 * x + c0;
}

/** Exact value when every input is a short decimal, otherwise null. */
export function evalPieceExact(p: Piece, x: number): Frac | null {
  try {
    const [c2, c1, c0] = coeffs(p).map((v) => Frac.of(v)) as [Frac, Frac, Frac];
    const X = Frac.of(x);
    return c2.mul(X).mul(X).add(c1.mul(X)).add(c0);
  } catch {
    return null;
  }
}

export function pieceInterval(p: Piece): IntervalPart {
  const lo = p.lo ?? -Infinity;
  const hi = p.hi ?? Infinity;
  return { lo, hi, loClosed: p.lo !== null && p.loClosed, hiClosed: p.hi !== null && p.hiClosed };
}

export function isValidPiece(p: Piece): boolean {
  const iv = pieceInterval(p);
  if (iv.lo > iv.hi) return false;
  if (iv.lo === iv.hi && !(iv.loClosed && iv.hiClosed)) return false;
  return true;
}

export function pieceContains(p: Piece, x: number): boolean {
  if (!isValidPiece(p)) return false;
  const { lo, hi, loClosed, hiClosed } = pieceInterval(p);
  return (x > lo || (x === lo && loClosed)) && (x < hi || (x === hi && hiClosed));
}

/** Indices of every piece whose domain contains x. */
export function piecesAt(pieces: Piece[], x: number): number[] {
  return pieces.flatMap((p, i) => (pieceContains(p, x) ? [i] : []));
}

export interface Conflict {
  i: number;
  j: number;
  overlap: IntervalPart;
  /** the overlap is a single x value */
  atPoint: boolean;
  /** outputs differ somewhere in the overlap */
  conflicting: boolean;
}

export interface PiecewiseAnalysis {
  domain: IntervalPart[];
  gaps: IntervalPart[];
  conflicts: Conflict[];
  /** true when no x has two different outputs */
  isFunction: boolean;
  invalid: number[];
}

const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;

export function analyze(pieces: Piece[]): PiecewiseAnalysis {
  const invalid = pieces.flatMap((p, i) => (isValidPiece(p) ? [] : [i]));
  const valid = pieces.map((p, i) => ({ p, i })).filter(({ i }) => !invalid.includes(i));
  const conflicts: Conflict[] = [];
  for (let u = 0; u < valid.length; u++) {
    for (let v = u + 1; v < valid.length; v++) {
      const A = valid[u]!;
      const B = valid[v]!;
      const ov = intersectionOf([pieceInterval(A.p)], [pieceInterval(B.p)]);
      for (const o of ov) {
        const atPoint = o.lo === o.hi;
        const ca = coeffs(A.p);
        const cb = coeffs(B.p);
        let conflicting: boolean;
        if (atPoint) conflicting = !same(evalPiece(A.p, o.lo), evalPiece(B.p, o.lo));
        else conflicting = !ca.every((c, idx) => same(c, cb[idx]!));
        conflicts.push({ i: A.i, j: B.i, overlap: o, atPoint, conflicting });
      }
    }
  }
  const domain = normalizeUnion(valid.map(({ p }) => pieceInterval(p)));
  return {
    domain,
    gaps: complement(domain),
    conflicts,
    isFunction: conflicts.every((c) => !c.conflicting),
    invalid,
  };
}

/** Evaluate the piecewise function: the single output, or why there is none. */
export function evaluateAt(pieces: Piece[], x: number): { status: "ok"; piece: number; value: number } | { status: "undefined" } | { status: "multiple"; pieces: number[]; values: number[] } {
  const hits = piecesAt(pieces, x);
  if (hits.length === 0) return { status: "undefined" };
  const values = hits.map((i) => evalPiece(pieces[i]!, x));
  if (values.some((v) => !same(v, values[0]!))) return { status: "multiple", pieces: hits, values };
  return { status: "ok", piece: hits[0]!, value: values[0]! };
}

/** LaTeX for the expression of a piece. */
export function pieceExprTex(p: Piece): string {
  switch (p.kind) {
    case "constant":
      return num(p.c);
    case "linear": {
      const lead = p.a === 0 ? "" : p.a === 1 ? "x" : p.a === -1 ? "-x" : `${num(p.a)}x`;
      if (lead === "") return num(p.b);
      return p.b === 0 ? lead : p.b < 0 ? `${lead} - ${num(-p.b)}` : `${lead} + ${num(p.b)}`;
    }
    case "quadratic": {
      const parts: string[] = [];
      const push = (coef: number, v: string) => {
        if (coef === 0) return;
        const mag = Math.abs(coef);
        const body = v === "" ? num(mag) : mag === 1 ? v : `${num(mag)}${v}`;
        parts.push(parts.length === 0 ? (coef < 0 ? `-${body}` : body) : coef < 0 ? ` - ${body}` : ` + ${body}`);
      };
      push(p.a, "x^2");
      push(p.b, "x");
      push(p.c, "");
      return parts.length ? parts.join("") : "0";
    }
  }
}

/** The domain condition, e.g. "x < -1", "-1 \le x \le 2". */
export function conditionTex(p: Piece): string {
  const lo = p.lo;
  const hi = p.hi;
  if (lo === null && hi === null) return "\\text{all } x";
  if (lo === null) return `x ${p.hiClosed ? "\\le" : "<"} ${num(hi!)}`;
  if (hi === null) return `x ${p.loClosed ? "\\ge" : ">"} ${num(lo)}`;
  if (lo === hi) return `x = ${num(lo)}`;
  return `${num(lo)} ${p.loClosed ? "\\le" : "<"} x ${p.hiClosed ? "\\le" : "<"} ${num(hi)}`;
}

export function domainTex(a: PiecewiseAnalysis): string {
  return intervalTex(a.domain);
}

export function defaultPieces(): Piece[] {
  return [
    { kind: "linear", a: 1, b: 3, c: 0, lo: null, hi: -1, loClosed: false, hiClosed: false },
    { kind: "quadratic", a: 1, b: 0, c: 0, lo: -1, hi: 2, loClosed: true, hiClosed: true },
    { kind: "linear", a: -1, b: 6, c: 0, lo: 2, hi: null, loClosed: false, hiClosed: false },
  ];
}
