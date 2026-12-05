/**
 * Parsers for structured answers: solution sets, intervals / inequalities and
 * points. Each returns plain numeric data that the comparators work with.
 */
import type { ComplexValue, IntervalPart } from "../types";
import {
  ParseError,
  evalConstant,
  expandPlusMinus,
  isAllRealsText,
  isEmptySetText,
  normalizeText,
  splitTopLevel,
  stripVarPrefix,
  type EvalValue,
} from "./parse";

export interface ParsedSet {
  values: EvalValue[];
  hasDecimal: boolean;
  empty: boolean;
}

/** "x = 3, x = -2", "{3, -2}", "±√5", "2 or -1/2", "no solution". */
export function parseSet(raw: string): ParsedSet {
  const s = normalizeText(raw);
  if (s === "") throw new ParseError("Enter an answer.");
  if (isEmptySetText(s) || s.replace(/\s/g, "") === "{}") return { values: [], hasDecimal: false, empty: true };
  let body = s.trim();
  if (body.startsWith("{") && body.endsWith("}")) body = body.slice(1, -1);
  const items = splitTopLevel(body, /^(\s*,\s*|\s*;\s*|\s+or\s+|\s+and\s+)/i);
  const values: EvalValue[] = [];
  let hasDecimal = false;
  for (const item of items) {
    for (const piece of expandPlusMinus(stripVarPrefix(item))) {
      if (/\d\.\d|\.\d/.test(piece)) hasDecimal = true;
      const v = evalConstant(piece);
      if (typeof v === "number" && Number.isNaN(v)) throw new ParseError(`Could not read "${item}".`);
      values.push(v);
    }
  }
  if (values.length === 0) throw new ParseError("Enter at least one value, or 'no solution'.");
  return { values, hasDecimal, empty: false };
}

/* ------------------------------------------------------------------ */
/* Intervals                                                           */
/* ------------------------------------------------------------------ */

export interface ParsedIntervals {
  parts: IntervalPart[];
  notation: "interval" | "inequality" | "words";
  /** e.g. "[3, inf)" — a bracket on infinity. */
  infinityBracket: boolean;
}

function evalEndpoint(raw: string): number {
  const t = raw.trim().toLowerCase();
  if (t === "inf" || t === "+inf") return Infinity;
  if (t === "-inf") return -Infinity;
  const v = evalConstant(t);
  if (typeof v !== "number" || Number.isNaN(v)) throw new ParseError(`Could not read the endpoint "${raw}".`);
  return v;
}

/** Interval notation "(-inf, 2) U [5, 9]" or inequality notation "x < 2 or 5 <= x <= 9". */
export function parseIntervals(raw: string, variable = "x"): ParsedIntervals {
  let s = normalizeText(raw).toLowerCase().trim();
  if (s === "") throw new ParseError("Enter an answer.");
  if (isEmptySetText(s)) return { parts: [], notation: "words", infinityBracket: false };
  if (isAllRealsText(s)) {
    return {
      parts: [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }],
      notation: /^\(/.test(s) ? "interval" : "words",
      infinityBracket: false,
    };
  }
  // Set-builder: {x | x > 3}
  const sb = /^\{\s*[a-z]\s*[|:]\s*(.+)\}$/.exec(s);
  if (sb) s = sb[1]!.trim();

  const looksInterval = /^[[(]/.test(s) && !/[<>]/.test(s);
  if (looksInterval) {
    const pieces = splitTopLevel(s, /^(\s*u\s*|\s+or\s+)/i);
    let infinityBracket = false;
    const parts = pieces.map((piece) => {
      const m = /^([[(])\s*(.+?)\s*,\s*(.+?)\s*([\])])$/.exec(piece.trim());
      if (!m) throw new ParseError(`"${piece}" is not an interval like (a, b].`);
      const lo = evalEndpoint(m[2]!);
      const hi = evalEndpoint(m[3]!);
      const loClosed = m[1] === "[";
      const hiClosed = m[4] === "]";
      if ((lo === -Infinity && loClosed) || (hi === Infinity && hiClosed)) infinityBracket = true;
      if (lo > hi) throw new ParseError("The left endpoint must be less than the right endpoint.");
      return { lo, hi, loClosed: loClosed && Number.isFinite(lo), hiClosed: hiClosed && Number.isFinite(hi) };
    });
    return { parts: normalizeUnion(parts), notation: "interval", infinityBracket };
  }

  // Inequality notation (possibly compound with or / and).
  const orPieces = splitTopLevel(s, /^(\s+or\s+|\s*\|\|\s*|\s*u\s+)/i);
  let union: IntervalPart[] = [];
  for (const orPiece of orPieces) {
    const andPieces = splitTopLevel(orPiece, /^(\s+and\s+|\s*&&\s*|\s*,\s*)/i);
    let acc: IntervalPart[] = [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }];
    for (const clause of andPieces) acc = intersectUnions(acc, parseInequalityClause(clause, variable));
    union = union.concat(acc);
  }
  return { parts: normalizeUnion(union), notation: "inequality", infinityBracket: false };
}

const COMPARATOR = /(<=|>=|!=|<|>|=)/;

/** "x < 3", "3 >= x", "-2 <= x < 5", "x != 4" → union of intervals. */
function parseInequalityClause(clause: string, variable: string): IntervalPart[] {
  const tokens = clause.split(COMPARATOR).map((t) => t.trim());
  if (tokens.length < 3) throw new ParseError(`"${clause}" is not an inequality.`);
  const exprs: string[] = [];
  const ops: string[] = [];
  tokens.forEach((t, i) => (i % 2 === 0 ? exprs.push(t) : ops.push(t)));
  const varIdx = exprs.findIndex((e) => e === variable || /^[a-z]$/.test(e));
  if (varIdx === -1) throw new ParseError(`Write the inequality in terms of ${variable}.`);
  let result: IntervalPart[] = [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }];
  // Each comparator relates exprs[k] and exprs[k+1]; one side should be the variable.
  ops.forEach((op, k) => {
    const left = exprs[k]!;
    const right = exprs[k + 1]!;
    let bound: number;
    let rel: string;
    if (k + 1 === varIdx) {
      // a OP x  → flip to x OP' a
      bound = evalEndpoint(left);
      rel = flip(op);
    } else if (k === varIdx) {
      bound = evalEndpoint(right);
      rel = op;
    } else {
      throw new ParseError("Each comparison must involve the variable.");
    }
    result = intersectUnions(result, relToIntervals(rel, bound));
  });
  return result;
}

function flip(op: string): string {
  return ({ "<": ">", ">": "<", "<=": ">=", ">=": "<=", "=": "=", "!=": "!=" } as Record<string, string>)[op] ?? op;
}

function relToIntervals(rel: string, a: number): IntervalPart[] {
  switch (rel) {
    case "<":
      return [{ lo: -Infinity, hi: a, loClosed: false, hiClosed: false }];
    case "<=":
      return [{ lo: -Infinity, hi: a, loClosed: false, hiClosed: Number.isFinite(a) }];
    case ">":
      return [{ lo: a, hi: Infinity, loClosed: false, hiClosed: false }];
    case ">=":
      return [{ lo: a, hi: Infinity, loClosed: Number.isFinite(a), hiClosed: false }];
    case "=":
      return [{ lo: a, hi: a, loClosed: true, hiClosed: true }];
    case "!=":
      return [
        { lo: -Infinity, hi: a, loClosed: false, hiClosed: false },
        { lo: a, hi: Infinity, loClosed: false, hiClosed: false },
      ];
    default:
      throw new ParseError(`Unknown comparison "${rel}".`);
  }
}

function intersect(a: IntervalPart, b: IntervalPart): IntervalPart | null {
  let lo: number, loClosed: boolean, hi: number, hiClosed: boolean;
  if (a.lo > b.lo) [lo, loClosed] = [a.lo, a.loClosed];
  else if (b.lo > a.lo) [lo, loClosed] = [b.lo, b.loClosed];
  else [lo, loClosed] = [a.lo, a.loClosed && b.loClosed];
  if (a.hi < b.hi) [hi, hiClosed] = [a.hi, a.hiClosed];
  else if (b.hi < a.hi) [hi, hiClosed] = [b.hi, b.hiClosed];
  else [hi, hiClosed] = [a.hi, a.hiClosed && b.hiClosed];
  if (lo > hi) return null;
  if (lo === hi && !(loClosed && hiClosed)) return null;
  return { lo, hi, loClosed, hiClosed };
}

function intersectUnions(a: IntervalPart[], b: IntervalPart[]): IntervalPart[] {
  const out: IntervalPart[] = [];
  for (const x of a) for (const y of b) {
    const r = intersect(x, y);
    if (r) out.push(r);
  }
  return normalizeUnion(out);
}

const EPS = 1e-9;

/** Sort and merge overlapping / touching intervals. */
export function normalizeUnion(parts: IntervalPart[]): IntervalPart[] {
  const sorted = parts
    .filter((p) => p.lo < p.hi || (Math.abs(p.lo - p.hi) < EPS && p.loClosed && p.hiClosed))
    .map((p) => ({ ...p }))
    .sort((a, b) => a.lo - b.lo || Number(b.loClosed) - Number(a.loClosed));
  const out: IntervalPart[] = [];
  for (const p of sorted) {
    const last = out[out.length - 1];
    if (last && (p.lo < last.hi - EPS || (Math.abs(p.lo - last.hi) < EPS && (p.loClosed || last.hiClosed)))) {
      if (p.hi > last.hi + EPS) {
        last.hi = p.hi;
        last.hiClosed = p.hiClosed;
      } else if (Math.abs(p.hi - last.hi) < EPS) {
        last.hiClosed = last.hiClosed || p.hiClosed;
      }
    } else {
      out.push(p);
    }
  }
  return out;
}

/** Endpoint equality: infinite endpoints must match exactly; finite ones within a relative tolerance. */
function endpointsClose(u: number, v: number, tol: number): boolean {
  if (u === v) return true;
  if (!Number.isFinite(u) || !Number.isFinite(v)) return false;
  return Math.abs(u - v) <= tol * Math.max(1, Math.abs(v));
}

export function unionsEqual(a: IntervalPart[], b: IntervalPart[], tol = 1e-6): boolean {
  const x = normalizeUnion(a);
  const y = normalizeUnion(b);
  if (x.length !== y.length) return false;
  return x.every((p, i) => {
    const q = y[i]!;
    const close = (u: number, v: number) => endpointsClose(u, v, tol);
    return close(p.lo, q.lo) && close(p.hi, q.hi) && p.loClosed === q.loClosed && p.hiClosed === q.hiClosed;
  });
}

/** Same endpoints, possibly different open/closed choices. */
export function unionsSameEndpoints(a: IntervalPart[], b: IntervalPart[], tol = 1e-6): boolean {
  const x = normalizeUnion(a.map((p) => ({ ...p, loClosed: false, hiClosed: false })));
  const y = normalizeUnion(b.map((p) => ({ ...p, loClosed: false, hiClosed: false })));
  if (x.length !== y.length) return false;
  return x.every((p, i) => {
    const q = y[i]!;
    const close = (u: number, v: number) => endpointsClose(u, v, tol);
    return close(p.lo, q.lo) && close(p.hi, q.hi);
  });
}

/** Complement within the reals. */
export function complement(parts: IntervalPart[]): IntervalPart[] {
  const norm = normalizeUnion(parts);
  const out: IntervalPart[] = [];
  let lo = -Infinity;
  let loClosed = false;
  for (const p of norm) {
    if (p.lo > lo || (p.lo === lo && !p.loClosed && loClosed)) {
      out.push({ lo, hi: p.lo, loClosed, hiClosed: !p.loClosed && Number.isFinite(p.lo) });
    }
    lo = p.hi;
    loClosed = !p.hiClosed && Number.isFinite(p.hi);
  }
  if (lo < Infinity) out.push({ lo, hi: Infinity, loClosed, hiClosed: false });
  return normalizeUnion(out);
}

/* ------------------------------------------------------------------ */
/* Points                                                              */
/* ------------------------------------------------------------------ */

export function parsePoints(raw: string): { points: { x: number; y: number }[]; hasDecimal: boolean } {
  const s = normalizeText(raw).trim();
  if (s === "") throw new ParseError("Enter a point like (3, -2).");
  const hasDecimal = /\d\.\d|\.\d/.test(s);
  // "x = 3, y = -2"
  const xy = /^x\s*=\s*([^,;]+)[,;]\s*y\s*=\s*(.+)$/i.exec(s);
  if (xy) return { points: [{ x: evalReal(xy[1]!), y: evalReal(xy[2]!) }], hasDecimal };
  const pieces = splitTopLevel(s, /^(\s*,\s*|\s*;\s*|\s+and\s+)/i);
  const points: { x: number; y: number }[] = [];
  for (const piece of pieces) {
    const m = /^\((.*)\)$/.exec(piece.trim());
    if (!m) {
      if (pieces.length === 2 && points.length === 0 && !piece.includes("(")) {
        // "3, -2" without parentheses
        return { points: [{ x: evalReal(pieces[0]!), y: evalReal(pieces[1]!) }], hasDecimal };
      }
      throw new ParseError("Write each point as (x, y).");
    }
    const coords = splitTopLevel(m[1]!, /^\s*,\s*/);
    if (coords.length !== 2) throw new ParseError("A point needs exactly two coordinates.");
    points.push({ x: evalReal(coords[0]!), y: evalReal(coords[1]!) });
  }
  return { points, hasDecimal };
}

function evalReal(raw: string): number {
  const v = evalConstant(raw);
  if (typeof v !== "number" || !Number.isFinite(v)) throw new ParseError(`Could not read "${raw}".`);
  return v;
}

export function complexClose(a: EvalValue, b: number | ComplexValue, tol: number): boolean {
  const ar = typeof a === "number" ? a : a.re;
  const ai = typeof a === "number" ? 0 : a.im;
  const br = typeof b === "number" ? b : b.re;
  const bi = typeof b === "number" ? 0 : b.im;
  const scale = Math.max(1, Math.hypot(br, bi));
  return Math.hypot(ar - br, ai - bi) <= tol * scale;
}
