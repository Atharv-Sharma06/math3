/**
 * Shared helpers for the Unit 3 (exponential & logarithmic) templates:
 * safe distractor filtering, multiple-choice assembly, and LaTeX / plain-text
 * builders for logs and exponentials.
 */
import { Frac } from "@/lib/math/frac";
import type { Rng } from "@/lib/math/rng";
import { linearTex, num, polyPlain } from "@/lib/math/tex";
import { checkAnswer } from "../../validate/validate";
import type { AnswerSpec, ChoiceOption, Distractor, IntervalPart } from "../../types";
import type { MisconceptionId } from "../../misconceptions";

/** Log of x in base b (double precision). */
export const logb = (b: number, x: number): number => Math.log(x) / Math.log(b);

/** Round half away from zero to `places` decimals. */
export function roundTo(v: number, places: number): number {
  const f = 10 ** places;
  return Math.round((v + Number.EPSILON * Math.sign(v)) * f) / f;
}

/** Round to `places` decimals and keep trailing zeros (2.50, not 2.5) so the display shows the requested precision. */
export function fixed(v: number, places: number): string {
  const r = roundTo(v, places);
  return (Object.is(r, -0) ? 0 : r).toFixed(places);
}

/** Scientific notation with two significant figures, carrying 9.95 up to 1.0 x 10^(e+1). */
export function sci2(v: number): { mant: string; exp: number; tex: string } {
  let exp = Math.floor(Math.log10(v));
  let m = roundTo(v / 10 ** exp, 1);
  if (m >= 10) {
    m = roundTo(m / 10, 1);
    exp += 1;
  }
  const mant = m.toFixed(1);
  return { mant, exp, tex: `${mant}\\times 10^{${exp}}` };
}

/** Drop distractors that the validator accepts (or cannot read), and duplicates. */
export function cleanDistractors(answer: AnswerSpec, list: Distractor[]): Distractor[] {
  const seen = new Set<string>();
  const out: Distractor[] = [];
  for (const d of list) {
    const key = d.value.replace(/\s/g, "");
    if (seen.has(key)) continue;
    const r = checkAnswer(answer, { kind: "text", value: d.value });
    if (r.correct || r.parseError || r.formIssue) continue;
    seen.add(key);
    out.push(d);
  }
  return out;
}

export interface Wrong {
  label: string;
  misconception?: MisconceptionId;
  feedback?: string;
}

/** Shuffle one correct option among distinct wrong ones (max 4 options in total). */
export function mcq(
  rng: Rng,
  correct: string,
  wrongs: Wrong[],
  opts: { max?: number; keepOrder?: boolean } = {},
): { options: ChoiceOption[]; correct: string } {
  const max = opts.max ?? 4;
  const seen = new Set<string>([correct.trim()]);
  const uniq: Wrong[] = [];
  for (const w of wrongs) {
    if (seen.has(w.label.trim())) continue;
    seen.add(w.label.trim());
    uniq.push(w);
  }
  if (uniq.length < 2) throw new Error(`mcq: not enough distinct wrong options for "${correct}"`);
  const chosen = rng.shuffle(uniq).slice(0, max - 1);
  type Entry = Wrong & { isCorrect?: boolean };
  const entries: Entry[] = [{ label: correct, isCorrect: true }, ...chosen];
  const ordered = opts.keepOrder ? entries : rng.shuffle(entries);
  const ids = ["a", "b", "c", "d", "e", "f"];
  let correctId = "a";
  const options: ChoiceOption[] = ordered.map((e, i) => {
    const id = ids[i]!;
    if (e.isCorrect) correctId = id;
    const o: ChoiceOption = { id, label: e.label };
    if (!e.isCorrect) {
      if (e.misconception) o.misconception = e.misconception;
      if (e.feedback) o.feedback = e.feedback;
    }
    return o;
  });
  return { options, correct: correctId };
}

/* ------------------------------ LaTeX builders ------------------------------ */

export type Base = number | "e";

/** log with base subscript; base e gives \ln, base 10 gives \log (unless explicit10). */
export function logTex(base: Base, arg: string, explicit10 = false): string {
  if (base === "e") return `\\ln\\left(${arg}\\right)`;
  if (base === 10 && !explicit10) return `\\log\\left(${arg}\\right)`;
  return `\\log_{${base}}\\left(${arg}\\right)`;
}

/** Plain-text log accepted by the parser. */
export function logPlain(base: Base, arg: string): string {
  if (base === "e") return `ln(${arg})`;
  if (base === 10) return `log(${arg})`;
  return `log_${base}(${arg})`;
}

/** Base as it appears under a power: e or the integer. */
export function baseTex(base: Base): string {
  return base === "e" ? "e" : `${base}`;
}

/** Coefficient prefix for a leading product: "", "-", or the number. */
export function coefTex(a: number | Frac): string {
  const v = a instanceof Frac ? a.toNumber() : a;
  if (v === 1) return "";
  if (v === -1) return "-";
  return num(a);
}

/** a·b^{exponent} in LaTeX. */
export function expTermTex(a: number | Frac, base: Base, exponent: string): string {
  const v = a instanceof Frac ? a.toNumber() : a;
  const power = `${baseTex(base)}^{${exponent}}`;
  if (v === 1) return power;
  if (v === -1) return `-${power}`;
  return `${num(a)}\\cdot ${power}`;
}

/** Append "+ k" / "- k" (k nonzero) to a LaTeX string. */
export function plusConst(base: string, k: number | Frac): string {
  const v = k instanceof Frac ? k.toNumber() : k;
  if (v === 0) return base;
  return v < 0 ? `${base} - ${num(k instanceof Frac ? k.abs() : Math.abs(k))}` : `${base} + ${num(k)}`;
}

/** Linear argument c·x + d as LaTeX. */
export function argTex(c: number | Frac, d: number | Frac, v = "x"): string {
  return linearTex(c, d, v);
}

/** Linear c·x + d in plain text. */
export function argPlain(c: number | Frac, d: number | Frac, v = "x"): string {
  return polyPlain([c, d], v);
}

/** Plain number to LaTeX (small rationals become fractions). */
export function numTex(v: number): string {
  if (Number.isInteger(v)) return `${v}`;
  for (let d = 2; d <= 12; d++) {
    const n = Math.round(v * d);
    if (Math.abs(n / d - v) < 1e-9) return new Frac(n, d).toTex();
  }
  return `${Math.round(v * 1e4) / 1e4}`;
}

/** Interval union to LaTeX such as (2, \infty). */
export function intervalTex(parts: IntervalPart[]): string {
  if (parts.length === 0) return "\\text{no solution}";
  const e = (v: number) => (v === Infinity ? "\\infty" : v === -Infinity ? "-\\infty" : numTex(v));
  return parts.map((p) => `${p.loClosed ? "[" : "("}${e(p.lo)}, ${e(p.hi)}${p.hiClosed ? "]" : ")"}`).join(" \\cup ");
}

/** Interval union to plain text the validator reads. */
export function intervalPlain(parts: IntervalPart[]): string {
  const f = (v: number) => (v === Infinity ? "inf" : v === -Infinity ? "-inf" : String(v));
  return parts.map((p) => `${p.loClosed ? "[" : "("}${f(p.lo)}, ${f(p.hi)}${p.hiClosed ? "]" : ")"}`).join(" U ");
}

/** US-dollar formatting for prompts (escaped dollar sign included). */
export function usd(v: number, places = 2): string {
  const s = v.toLocaleString("en-US", { minimumFractionDigits: places, maximumFractionDigits: places });
  return "\\$" + s;
}

/** Percent from a decimal rate, e.g. 0.045 gives "4.5". */
export function pct(r: number): string {
  return `${Math.round(r * 1e6) / 1e4}`;
}

/** numer divided by a, in LaTeX, for a nonzero Frac a (1, -1, 1/2 and plain integers read naturally). */
export function quotTex(numer: string, a: Frac): string {
  const v = a.toNumber();
  if (v === 1) return numer;
  if (v === -1) return `-\\left(${numer}\\right)`;
  if (a.isInteger()) return v > 0 ? `\\frac{${numer}}{${v}}` : `-\\frac{${numer}}{${-v}}`;
  if (a.n === 1) return `${a.d}\\left(${numer}\\right)`;
  return `\\frac{${numer}}{${a.toTex()}}`;
}

/** "subtract 3" or "add 3" text for undoing a constant k that was added to a function. */
export function undoText(k: number): string {
  return k > 0 ? `subtract $${k}$` : `add $${-k}$`;
}

/** Parse a stored Frac string ("-3/4") back to a number. */
export function fromFracString(s: string): number {
  const [n, d] = s.split("/").map(Number);
  return (n ?? 0) / (d ?? 1);
}

/** "a" or "an" before a number read aloud ("an 8-gram", "an 80-gram", "an 11-gram", "a 180-gram"). */
export function aAn(n: number): string {
  const s = String(Math.abs(n));
  return s[0] === "8" || n === 11 || n === 18 ? "an" : "a";
}

/** Capitalised article for a sentence start: "A" or "An". */
export function aAnCap(n: number): string {
  return aAn(n) === "an" ? "An" : "A";
}
