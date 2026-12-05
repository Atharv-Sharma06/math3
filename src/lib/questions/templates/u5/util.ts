/** Shared helpers for the u5 templates (choices, distractors, names). */
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, ChoiceOption, Distractor } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { round } from "@/lib/math/tex";

export const deg = (n: number | string) => `${n}^\\circ`;

/** Three distinct capital letters (no I/O) for naming a triangle. */
export function letters(rng: Rng, count: number): string[] {
  return rng.sample("ABCDEFGHJKLMNPQRSTUVWXYZ".split(""), count);
}

export interface WrongOption {
  label: string;
  misconception?: MisconceptionId;
  feedback?: string;
}

/** Build a shuffled single-answer choice spec; drops duplicate / answer-equal wrong options. */
export function choiceSpec(
  rng: Rng,
  correctLabel: string,
  wrongs: WrongOption[],
  opts: { keepOrder?: boolean; min?: number } = {},
): Extract<AnswerSpec, { kind: "choice" }> {
  const seen = new Set<string>([correctLabel.trim()]);
  const uniq: WrongOption[] = [];
  for (const w of wrongs) {
    if (seen.has(w.label.trim())) continue;
    seen.add(w.label.trim());
    uniq.push(w);
  }
  if (uniq.length + 1 < (opts.min ?? 3)) throw new Error(`choiceSpec: too few options for "${correctLabel}"`);
  const all: { label: string; w?: WrongOption }[] = [{ label: correctLabel }, ...uniq.map((w) => ({ label: w.label, w }))];
  const ordered = opts.keepOrder ? all : rng.shuffle(all);
  const options: ChoiceOption[] = ordered.map((o, i) => ({
    id: String.fromCharCode(97 + i),
    label: o.label,
    misconception: o.w?.misconception,
    feedback: o.w?.feedback,
  }));
  const correct = options[ordered.findIndex((o) => !o.w)]!.id;
  return { kind: "choice", options, correct };
}

/** Numeric distractors: drops values equal to the answer, non-finite values and duplicates. */
export function numDistractors(
  answer: number,
  items: { v: number; text?: string; m: MisconceptionId; f: string }[],
): Distractor[] {
  const out: Distractor[] = [];
  const seen: number[] = [answer];
  for (const it of items) {
    if (!Number.isFinite(it.v)) continue;
    if (seen.some((s) => Math.abs(s - it.v) < 1e-6 * Math.max(1, Math.abs(s)))) continue;
    seen.push(it.v);
    out.push({ value: it.text ?? String(round(it.v, 4)), misconception: it.m, feedback: it.f });
  }
  return out;
}

export function pickDistinct<T>(rng: Rng, items: readonly T[], n: number): T[] {
  return rng.sample(items, Math.min(n, items.length));
}

/** Solve a x + b = k (c x + d) style setup: returns integers with unique solution x. */
export function twoLinear(rng: Rng, k: number, xMax = 9) {
  for (let tries = 0; tries < 500; tries++) {
    const x = rng.int(2, xMax);
    const r = rng.int(1, 4);
    const s = rng.int(-6, 9);
    const small = r * x + s; // the "short" expression's value
    if (small < 3 || small > 30) continue;
    const p = rng.int(1, 9) * (rng.chance(0.15) ? -1 : 1);
    if (p === k * r) continue;
    const q = k * small - p * x;
    if (Math.abs(q) > 40 || q === 0) continue;
    return { x, r, s, p, q, small, big: k * small };
  }
  throw new Error("twoLinear failed");
}

/** "px + q" as LaTeX with correct signs (integers only). */
export function lin(p: number, q: number, v = "x"): string {
  const a = p === 1 ? v : p === -1 ? `-${v}` : `${p}${v}`;
  if (q === 0) return a;
  return `${a} ${q < 0 ? "-" : "+"} ${Math.abs(q)}`;
}

export const UNITS_LEN = ["m", "ft", "cm", "in", "km", "yd", "mi", "mm"] as const;

/** The substitution "p(x) + q" written the way a teacher would: a coefficient of 1 is dropped and a zero constant is omitted. */
export function evalLin(p: number, x: number, q: number): string {
  const xs = x < 0 ? `(${x})` : `${x}`;
  const first = p === 1 ? xs : p === -1 ? `-${xs}` : `${p}(${x})`;
  if (q === 0) return first;
  return `${first} ${q < 0 ? "-" : "+"} ${Math.abs(q)}`;
}

/** A number as a coefficient: 1 is dropped (x, not 1x). */
export const co = (n: number): string => (n === 1 ? "" : `${n}`);

/** Parenthesize only negatives: "(-3)" but "5". */
export const par = (n: number): string => (n < 0 ? `(${n})` : `${n}`);
