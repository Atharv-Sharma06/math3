/**
 * Interval / inequality helpers: build a (compound) inequality, convert the
 * solution set to interval notation, set-builder notation and inequality
 * notation, and fit a number-line window around it.
 */
import type { IntervalPart } from "@/lib/questions/types";
import { complement, normalizeUnion } from "@/lib/questions/validate/structures";
import { num } from "@/lib/math/tex";

export type Rel = "<" | "<=" | ">" | ">=" | "!=";
export interface Clause {
  rel: Rel;
  value: number;
}
export type Joiner = "and" | "or";

const ALL: IntervalPart = { lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false };

export function clauseParts({ rel, value: a }: Clause): IntervalPart[] {
  switch (rel) {
    case "<":
      return [{ lo: -Infinity, hi: a, loClosed: false, hiClosed: false }];
    case "<=":
      return [{ lo: -Infinity, hi: a, loClosed: false, hiClosed: true }];
    case ">":
      return [{ lo: a, hi: Infinity, loClosed: false, hiClosed: false }];
    case ">=":
      return [{ lo: a, hi: Infinity, loClosed: true, hiClosed: false }];
    case "!=":
      return [
        { lo: -Infinity, hi: a, loClosed: false, hiClosed: false },
        { lo: a, hi: Infinity, loClosed: false, hiClosed: false },
      ];
  }
}

export function unionOf(a: IntervalPart[], b: IntervalPart[]): IntervalPart[] {
  return normalizeUnion([...a, ...b]);
}

/** A ∩ B = (Aᶜ ∪ Bᶜ)ᶜ — exact for open / closed endpoints. */
export function intersectionOf(a: IntervalPart[], b: IntervalPart[]): IntervalPart[] {
  return complement(unionOf(complement(a), complement(b)));
}

/** Solution set of "clause1 (and|or) clause2 …". */
export function solveCompound(clauses: Clause[], joiner: Joiner): IntervalPart[] {
  if (clauses.length === 0) return [ALL];
  let acc = normalizeUnion(clauseParts(clauses[0]!));
  for (const c of clauses.slice(1)) {
    const next = clauseParts(c);
    acc = joiner === "and" ? intersectionOf(acc, next) : unionOf(acc, next);
  }
  return acc;
}

export function isAllReals(parts: IntervalPart[]): boolean {
  return parts.length === 1 && parts[0]!.lo === -Infinity && parts[0]!.hi === Infinity;
}

export function isPoint(p: IntervalPart): boolean {
  return p.lo === p.hi && p.loClosed && p.hiClosed;
}

/** Membership test for a number. */
export function contains(parts: IntervalPart[], x: number): boolean {
  return parts.some((p) => (x > p.lo || (x === p.lo && p.loClosed)) && (x < p.hi || (x === p.hi && p.hiClosed)));
}

const endTex = (v: number) => (v === Infinity ? "\\infty" : v === -Infinity ? "-\\infty" : num(v));
const endPlain = (v: number) => (v === Infinity ? "∞" : v === -Infinity ? "−∞" : fmtPlain(v));
function fmtPlain(v: number): string {
  const r = Math.round(v * 10000) / 10000;
  return r < 0 ? `−${Math.abs(r)}` : `${r}`;
}

/** "(-\infty, 2) \cup [5, 9]" ; "\varnothing" when empty. */
export function intervalTex(parts: IntervalPart[]): string {
  if (parts.length === 0) return "\\varnothing";
  return parts
    .map((p) => (isPoint(p) ? `\\{${num(p.lo)}\\}` : `${p.loClosed ? "[" : "("}${endTex(p.lo)}, ${endTex(p.hi)}${p.hiClosed ? "]" : ")"}`))
    .join(" \\cup ");
}

/** Plain-text interval notation for aria labels. */
export function intervalPlain(parts: IntervalPart[]): string {
  if (parts.length === 0) return "empty set";
  return parts
    .map((p) => (isPoint(p) ? `{${fmtPlain(p.lo)}}` : `${p.loClosed ? "[" : "("}${endPlain(p.lo)}, ${endPlain(p.hi)}${p.hiClosed ? "]" : ")"}`))
    .join(" ∪ ");
}

/** Inequality notation: "-2 < x \le 5 \text{ or } x > 8". */
export function inequalityTex(parts: IntervalPart[], v = "x"): string {
  if (parts.length === 0) return "\\text{no solution}";
  if (isAllReals(parts)) return `\\text{all real numbers}`;
  // x ≠ a  appears as (−∞, a) ∪ (a, ∞)
  if (parts.length === 2 && parts[0]!.lo === -Infinity && parts[1]!.hi === Infinity && parts[0]!.hi === parts[1]!.lo && !parts[0]!.hiClosed && !parts[1]!.loClosed) {
    return `${v} \\neq ${num(parts[0]!.hi)}`;
  }
  return parts
    .map((p) => {
      if (isPoint(p)) return `${v} = ${num(p.lo)}`;
      if (p.lo === -Infinity) return `${v} ${p.hiClosed ? "\\le" : "<"} ${num(p.hi)}`;
      if (p.hi === Infinity) return `${v} ${p.loClosed ? "\\ge" : ">"} ${num(p.lo)}`;
      return `${num(p.lo)} ${p.loClosed ? "\\le" : "<"} ${v} ${p.hiClosed ? "\\le" : "<"} ${num(p.hi)}`;
    })
    .join(" \\text{ or } ");
}

export function setBuilderTex(parts: IntervalPart[], v = "x"): string {
  if (parts.length === 0) return "\\{\\ \\}";
  if (isAllReals(parts)) return `\\{${v} \\mid ${v} \\in \\mathbb{R}\\}`;
  return `\\{${v} \\mid ${inequalityTex(parts, v)}\\}`;
}

/** A single sentence for the number line figure's aria-label. */
export function describeParts(parts: IntervalPart[]): string {
  return parts.length === 0 ? "Empty number line, no values are shaded" : `Number line with ${intervalPlain(parts)} shaded`;
}

function niceStep(range: number): number {
  const raw = range / 10;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const m = raw / pow;
  return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * pow;
}

/** A window that contains every finite endpoint with margin, plus a tick step. */
export function fitWindow(parts: IntervalPart[], defaults: [number, number] = [-6, 6]): { min: number; max: number; step: number } {
  const ends = parts.flatMap((p) => [p.lo, p.hi]).filter(Number.isFinite);
  let lo = Math.min(defaults[0], ...ends);
  let hi = Math.max(defaults[1], ...ends);
  const pad = Math.max(1, (hi - lo) * 0.08);
  lo = Math.floor(lo - pad);
  hi = Math.ceil(hi + pad);
  return { min: lo, max: hi, step: niceStep(hi - lo) };
}
