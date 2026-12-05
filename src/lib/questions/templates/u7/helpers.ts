/**
 * Shared helpers for the Unit 7 templates: exact radical arithmetic for unit-circle
 * values, angle formatting, sinusoid builders, choice builders and distractor filters.
 */
import { Frac, frac, gcd, lcm } from "@/lib/math/frac";
import { piPlain, piTex, simplifySqrt } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, Distractor, GeoElement } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { evaluate, isReal, parseExpression } from "../../validate/parse";

export const PI = Math.PI;

/* ------------------------------------------------------------------ */
/* Exact radicals: sums of c·√n with n in {1,2,3,6} (or one arbitrary n) */
/* ------------------------------------------------------------------ */

export class Surd {
  readonly terms: readonly [number, Frac][];
  constructor(entries: readonly [number, Frac][]) {
    const m = new Map<number, Frac>();
    for (const [n, f] of entries) m.set(n, (m.get(n) ?? frac(0)).add(f));
    this.terms = [...m.entries()].filter(([, f]) => !f.isZero()).sort((a, b) => a[0] - b[0]);
  }
  static int(f: Frac | number): Surd {
    return new Surd([[1, Frac.of(f)]]);
  }
  static root(n: number, f: Frac | number = 1): Surd {
    return new Surd([[n, Frac.of(f)]]);
  }
  isZero(): boolean {
    return this.terms.length === 0;
  }
  hasRadical(): boolean {
    return this.terms.some(([n]) => n !== 1);
  }
  add(o: Surd): Surd {
    return new Surd([...this.terms, ...o.terms]);
  }
  neg(): Surd {
    return new Surd(this.terms.map(([n, f]) => [n, f.neg()] as [number, Frac]));
  }
  sub(o: Surd): Surd {
    return this.add(o.neg());
  }
  mul(o: Surd): Surd {
    const out: [number, Frac][] = [];
    for (const [m, a] of this.terms)
      for (const [n, b] of o.terms) {
        const g = gcd(m, n);
        out.push([(m / g) * (n / g), a.mul(b).mul(g)]);
      }
    return new Surd(out);
  }
  /** Division by a single-term surd (c·√n); the result is rationalised. */
  div(o: Surd): Surd {
    if (o.terms.length !== 1) throw new Error("Surd.div needs a single-term divisor");
    const [n, c] = o.terms[0]!;
    return this.mul(Surd.root(n, frac(1).div(c.mul(n))));
  }
  val(): number {
    return this.terms.reduce((s, [n, f]) => s + f.toNumber() * Math.sqrt(n), 0);
  }
  private parts(): { d: number; ks: [number, number][] } {
    const d = this.terms.reduce((l, [, f]) => lcm(l, f.d), 1);
    return { d, ks: this.terms.map(([n, f]) => [n, f.n * (d / f.d)] as [number, number]) };
  }
  tex(): string {
    if (this.isZero()) return "0";
    const { d, ks } = this.parts();
    const mag = (n: number, k: number) => {
      const a = Math.abs(k);
      return n === 1 ? `${a}` : a === 1 ? `\\sqrt{${n}}` : `${a}\\sqrt{${n}}`;
    };
    if (ks.length === 1) {
      const [n, k] = ks[0]!;
      const body = mag(n, k);
      return `${k < 0 ? "-" : ""}${d === 1 ? body : `\\frac{${body}}{${d}}`}`;
    }
    const body = ks.map(([n, k], i) => (i === 0 ? (k < 0 ? "-" : "") : k < 0 ? " - " : " + ") + mag(n, k)).join("");
    return d === 1 ? body : `\\frac{${body}}{${d}}`;
  }
  plain(): string {
    if (this.isZero()) return "0";
    const { d, ks } = this.parts();
    const mag = (n: number, k: number) => {
      const a = Math.abs(k);
      return n === 1 ? `${a}` : a === 1 ? `sqrt(${n})` : `${a}*sqrt(${n})`;
    };
    if (ks.length === 1) {
      const [n, k] = ks[0]!;
      return `${k < 0 ? "-" : ""}${mag(n, k)}${d === 1 ? "" : `/${d}`}`;
    }
    const body = ks.map(([n, k], i) => (i === 0 ? (k < 0 ? "-" : "") : k < 0 ? "-" : "+") + mag(n, k)).join("");
    return d === 1 ? body : `(${body})/${d}`;
  }
}

/** c·√n with n reduced to square-free form. */
export function surdRoot(c: Frac | number, n: number): Surd {
  const { outside, inside } = simplifySqrt(n);
  return Surd.root(inside, Frac.of(c).mul(outside));
}

/* ------------------------------------------------------------------ */
/* Exact trig values at multiples of 30° and 45°                        */
/* ------------------------------------------------------------------ */

export type TrigFn = "sin" | "cos" | "tan" | "csc" | "sec" | "cot";

const SIN_MAG: Record<number, Surd> = {
  0: Surd.int(0),
  30: Surd.int(frac(1, 2)),
  45: Surd.root(2, frac(1, 2)),
  60: Surd.root(3, frac(1, 2)),
  90: Surd.int(1),
};
const TAN_MAG: Record<number, Surd | null> = {
  0: Surd.int(0),
  30: Surd.root(3, frac(1, 3)),
  45: Surd.int(1),
  60: Surd.root(3, 1),
  90: null,
};

export function normDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function quadrantOf(deg: number): 1 | 2 | 3 | 4 {
  const a = normDeg(deg);
  if (a < 90) return 1;
  if (a < 180) return 2;
  if (a < 270) return 3;
  return 4;
}

/** Reference angle in degrees (for angles not coterminal with an axis it is the acute angle). */
export function refDeg(deg: number): number {
  const a = normDeg(deg);
  const q = quadrantOf(a);
  if (q === 1) return a;
  if (q === 2) return 180 - a;
  if (q === 3) return a - 180;
  return 360 - a;
}

/** Exact value of the function at deg (multiple of 30 or 45). null = undefined. */
export function trigExact(fn: TrigFn, deg: number): Surd | null {
  const a = normDeg(deg);
  const ref = refDeg(a);
  const sinSign = a > 0 && a < 180 ? 1 : -1;
  const cosSign = a < 90 || a > 270 ? 1 : -1;
  const sin = () => (SIN_MAG[ref] as Surd).mul(Surd.int(sinSign));
  const cos = () => (SIN_MAG[90 - ref] as Surd).mul(Surd.int(cosSign));
  const inv = (s: Surd | null) => (s === null || s.isZero() ? null : Surd.int(1).div(s));
  switch (fn) {
    case "sin":
      return sin();
    case "cos":
      return cos();
    case "tan": {
      if (a === 90 || a === 270) return null;
      const m = TAN_MAG[ref];
      return m ? m.mul(Surd.int(sinSign * cosSign)) : null;
    }
    case "csc":
      return inv(sin());
    case "sec":
      return inv(cos());
    case "cot": {
      const t = trigExact("tan", a);
      return t === null ? (a === 90 || a === 270 ? Surd.int(0) : null) : inv(t);
    }
  }
}

export function trigNumeric(fn: TrigFn, deg: number): number | null {
  const r = (deg * PI) / 180;
  const s = Math.sin(r);
  const c = Math.cos(r);
  const z = (v: number) => Math.abs(v) < 1e-9;
  switch (fn) {
    case "sin":
      return s;
    case "cos":
      return c;
    case "tan":
      return z(c) ? null : s / c;
    case "csc":
      return z(s) ? null : 1 / s;
    case "sec":
      return z(c) ? null : 1 / c;
    case "cot":
      return z(s) ? null : c / s;
  }
}

export const fnTex = (fn: TrigFn) => `\\${fn}`;

/** The angles (in degrees) that are multiples of 30 or 45 in [0, 360). */
export const SPECIAL_DEGS: readonly number[] = [
  0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330,
];

/* ------------------------------------------------------------------ */
/* Angles and units                                                     */
/* ------------------------------------------------------------------ */

export type AngleUnit = "deg" | "rad";

export const degTexN = (d: number) => `${d}^\\circ`;
export const radFrac = (deg: number): Frac => frac(deg, 180);
export const radTex = (deg: number) => piTex(radFrac(deg));
export const radPlain = (deg: number) => piPlain(radFrac(deg));
export const angleTex = (deg: number, unit: AngleUnit) => (unit === "deg" ? degTexN(deg) : radTex(deg));
/** Plain-text numeric angle in the given unit. */
export const anglePlain = (deg: number, unit: AngleUnit) => (unit === "deg" ? `${deg}` : radPlain(deg));
export const piValue = (f: Frac) => f.toNumber() * PI;

/** Numeric spec for an exact multiple of π. */
export type SimpleAnswer = Exclude<AnswerSpec, { kind: "composite" }>;

export function piAnswer(f: Frac): SimpleAnswer {
  return { kind: "numeric", value: piValue(f), exact: f.isZero() ? "0" : piPlain(f), display: piTex(f), requireExact: true };
}

/** Numeric spec for an exact Surd value (or text spec for "undefined"). */
export function surdAnswer(s: Surd | null): SimpleAnswer {
  if (s === null) return { kind: "text", accept: ["DNE", "undefined", "undef", "does not exist", "no value"], display: "\\text{undefined}" };
  return {
    kind: "numeric",
    value: s.val(),
    exact: s.plain(),
    display: s.tex(),
    requireExact: true,
    lowestTerms: true,
    ...(s.hasRadical() ? { form: "simplified-radical" as const } : {}),
  };
}

export const surdDisplay = (s: Surd | null) => (s === null ? "\\text{undefined}" : s.tex());

/* ------------------------------------------------------------------ */
/* Choice / distractor builders                                         */
/* ------------------------------------------------------------------ */

export interface Opt {
  label: string;
  misconception?: MisconceptionId;
  feedback?: string;
}

/** Build a shuffled single-answer choice spec. Wrong options equal to the correct label or each other are dropped. */
export function choiceSpec(rng: Rng, correct: string, wrongs: Opt[], count = 4): Extract<AnswerSpec, { kind: "choice" }> {
  const seen = new Set<string>([correct.trim()]);
  const uniq: Opt[] = [];
  for (const w of wrongs) {
    if (seen.has(w.label.trim())) continue;
    seen.add(w.label.trim());
    uniq.push(w);
  }
  if (uniq.length < count - 1) throw new Error(`choiceSpec: only ${uniq.length} distinct wrong options`);
  const picked = uniq.length > count - 1 ? rng.sample(uniq, count - 1) : uniq;
  const all: Opt[] = rng.shuffle([{ label: correct }, ...picked]);
  const ids = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const options = all.map((o, i) => ({ id: ids[i]!, label: o.label, misconception: o.misconception, feedback: o.feedback }));
  const correctId = options.find((o) => o.label === correct)!.id;
  return { kind: "choice", options, correct: correctId };
}

function evalPlain(text: string): number | null {
  try {
    const v = evaluate(parseExpression(text, []));
    return isReal(v) && Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

export interface DSpec {
  value: string;
  misconception: MisconceptionId;
  feedback: string;
}

/** Keep only distractors that are numerically different from the answer (and from each other). */
export function keepWrong(ds: DSpec[], answer: number, tol = 1e-6): Distractor[] {
  const out: Distractor[] = [];
  const seen: number[] = [];
  for (const d of ds) {
    const v = evalPlain(d.value);
    if (v === null) continue;
    if (Math.abs(v - answer) <= tol * Math.max(1, Math.abs(answer))) continue;
    if (seen.some((s) => Math.abs(s - v) <= 1e-9)) continue;
    seen.push(v);
    out.push(d);
  }
  return out;
}

/** Same, for expressions in the given variable: drop any that agrees with the answer at every sample. */
export function keepWrongExpr(ds: DSpec[], answer: string, variable: string, lo = -4, hi = 9): Distractor[] {
  const ans = parseExpression(answer, [variable]);
  const xs = [0.37, 1.1, 2.3, 3.9, 5.2, 6.8, 7.7].map((t) => lo + ((hi - lo) * t) / 8);
  const out: Distractor[] = [];
  for (const d of ds) {
    let p;
    try {
      p = parseExpression(d.value, [variable]);
    } catch {
      continue;
    }
    const same = xs.every((x) => {
      const a = evaluate(ans, { [variable]: x });
      const b = evaluate(p, { [variable]: x });
      return isReal(a) && isReal(b) && Math.abs(a - b) < 1e-7;
    });
    if (!same) out.push(d);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Sinusoids                                                            */
/* ------------------------------------------------------------------ */

/**
 * y = A·fn(B(x − h)) + D.  B and h can be multiples of π (bPi / hPi), so
 * "B = π/2" and "h = π/3" are exact.
 */
export interface Sinu {
  fn: "sin" | "cos";
  A: Frac;
  B: Frac;
  bPi?: boolean;
  h: Frac;
  hPi?: boolean;
  D: Frac;
}

const bNum = (s: Sinu) => s.B.toNumber() * (s.bPi ? PI : 1);
const hNum = (s: Sinu) => s.h.toNumber() * (s.hPi ? PI : 1);

export function sinuValue(s: Sinu, x: number): number {
  const u = bNum(s) * (x - hNum(s));
  return s.A.toNumber() * (s.fn === "sin" ? Math.sin(u) : Math.cos(u)) + s.D.toNumber();
}
export const sinuPeriod = (s: Sinu) => (2 * PI) / Math.abs(bNum(s));
export const sinuShift = (s: Sinu) => hNum(s);

function coefPlain(f: Frac, pi: boolean): string {
  if (!pi) return f.isInteger() ? `${f.n}` : `${f.n}/${f.d}`;
  const n = Math.abs(f.n);
  const s = f.n < 0 ? "-" : "";
  const top = n === 1 ? "pi" : `${n}*pi`;
  return f.d === 1 ? `${s}${top}` : `${s}${top}/${f.d}`;
}

/** Plain-text (parser syntax) equation of the sinusoid in variable v. */
export function sinuPlain(s: Sinu, v = "x"): string {
  const a = s.A.equals(1) ? "" : s.A.equals(-1) ? "-" : `(${s.A.toString()})*`;
  const b = !s.bPi && s.B.equals(1) ? "" : `(${coefPlain(s.B, !!s.bPi)})*`;
  const inner = s.h.isZero() ? v : `(${v}-(${coefPlain(s.h, !!s.hPi)}))`;
  const d = s.D.isZero() ? "" : s.D.sign() < 0 ? `-${s.D.abs().toString()}` : `+${s.D.toString()}`;
  return `${a}${s.fn}(${b}${inner})${d}`;
}

function coefTimesTex(f: Frac, pi: boolean, v: string): string {
  const sign = f.n < 0 ? "-" : "";
  const n = Math.abs(f.n);
  if (!pi) {
    if (f.d === 1) return n === 1 ? `${sign}${v}` : `${sign}${n}${v}`;
    return n === 1 ? `${sign}\\frac{${v}}{${f.d}}` : `${sign}\\frac{${n}${v}}{${f.d}}`;
  }
  const top = n === 1 ? "\\pi" : `${n}\\pi`;
  return f.d === 1 ? `${sign}${top} ${v}` : `${sign}\\frac{${top}}{${f.d}}${v}`;
}

function coefTex(f: Frac, pi: boolean): string {
  return pi ? piTex(f) : f.toTex();
}

/** LaTeX of the right-hand side. With `expanded`, the inside is written Bx − C. */
export function sinuTex(s: Sinu, v = "x", expanded = false): string {
  const a = s.A.equals(1) ? "" : s.A.equals(-1) ? "-" : s.A.isInteger() ? `${s.A.n}` : s.A.toTex();
  let inner: string;
  if (s.h.isZero()) inner = coefTimesTex(s.B, !!s.bPi, v);
  else if (expanded && !s.bPi) {
    const c = s.B.mul(s.h);
    inner = `${coefTimesTex(s.B, false, v)} ${c.sign() < 0 ? "+" : "-"} ${coefTex(c.abs(), !!s.hPi)}`;
  } else {
    const shifted = `${v} ${s.h.sign() < 0 ? "+" : "-"} ${coefTex(s.h.abs(), !!s.hPi)}`;
    if (!s.bPi && s.B.equals(1)) inner = shifted;
    else if (!s.bPi && s.B.equals(-1)) inner = `-\\left(${shifted}\\right)`;
    else {
      const b = coefTex(s.B, !!s.bPi);
      inner = `${b}\\left(${shifted}\\right)`;
    }
  }
  const d = s.D.isZero() ? "" : ` ${s.D.sign() < 0 ? "-" : "+"} ${s.D.abs().toTex()}`;
  return `${a}\\${s.fn}\\left(${inner}\\right)${d}`;
}

export const sinuEq = (s: Sinu, v = "x", expanded = false, lhs = "y") => `${lhs} = ${sinuTex(s, v, expanded)}`;

export function sinuSame(a: Sinu, b: Sinu): boolean {
  for (const x of [0.13, 0.9, 1.7, 2.6, 3.4, 4.9, 6.1, 7.3, 9.2]) if (Math.abs(sinuValue(a, x) - sinuValue(b, x)) > 1e-7) return false;
  return true;
}

/** Label like "(π/2, 3)" for graph points. */
export function piCoord(xMult: Frac, y: Frac | number): string {
  const n = Math.abs(xMult.n);
  const s = xMult.n < 0 ? "−" : "";
  const xs = xMult.isZero() ? "0" : `${s}${n === 1 ? "" : n}π${xMult.d === 1 ? "" : `/${xMult.d}`}`;
  const yv = Frac.of(y);
  const ys = `${yv.n < 0 ? "−" : ""}${Math.abs(yv.n)}${yv.d === 1 ? "" : `/${yv.d}`}`;
  return `(${xs}, ${ys})`;
}

/* ------------------------------------------------------------------ */
/* Geometry: a sector drawn to scale                                    */
/* ------------------------------------------------------------------ */

/** A sector with central angle `thetaDeg` (symmetric about the vertical), labelled for arc/area problems. */
export function sectorElements(
  thetaDeg: number,
  labels: { r?: string; theta?: string; arc?: string },
  cx = 110,
  cy = 118,
  R = 84,
): GeoElement[] {
  const a0 = 90 - thetaDeg / 2;
  const pt = (deg: number, rad = R): [number, number] => [cx + rad * Math.cos((deg * PI) / 180), cy - rad * Math.sin((deg * PI) / 180)];
  const arcPts: [number, number][] = [];
  const steps = Math.max(8, Math.ceil(thetaDeg / 4));
  for (let i = 0; i <= steps; i++) arcPts.push(pt(a0 + (thetaDeg * i) / steps));
  const start = pt(a0);
  const end = pt(a0 + thetaDeg);
  const mid = pt(a0 + thetaDeg / 2, R + 14);
  const els: GeoElement[] = [
    { kind: "polygon", points: [[cx, cy], ...arcPts], fill: true, tone: "accent" },
    { kind: "segment", from: [cx, cy], to: start, ...(labels.r ? { label: labels.r } : {}) },
    { kind: "segment", from: [cx, cy], to: end },
    { kind: "point", at: [cx, cy] },
  ];
  if (labels.theta) {
    const lp = pt(a0 + thetaDeg / 2, Math.min(34, R * 0.4));
    els.push({ kind: "label", at: lp, text: labels.theta, size: "sm" });
  }
  if (labels.arc) els.push({ kind: "label", at: mid, text: labels.arc, size: "sm" });
  return els;
}

/* ------------------------------------------------------------------ */
/* Serialisation helpers for question params                            */
/* ------------------------------------------------------------------ */

export function fracFromString(s: string): Frac {
  const [n, d] = s.split("/").map(Number);
  return new Frac(n ?? 0, d ?? 1);
}

export interface SinuParams {
  fn: "sin" | "cos";
  A: string;
  B: string;
  bPi: boolean;
  h: string;
  hPi: boolean;
  D: string;
}

export function sinuToParams(s: Sinu): SinuParams {
  return { fn: s.fn, A: s.A.toString(), B: s.B.toString(), bPi: !!s.bPi, h: s.h.toString(), hPi: !!s.hPi, D: s.D.toString() };
}

export function sinuFromParams(p: SinuParams): Sinu {
  return { fn: p.fn, A: fracFromString(p.A), B: fracFromString(p.B), bPi: p.bPi, h: fracFromString(p.h), hPi: p.hPi, D: fracFromString(p.D) };
}

/** Exact numeric answer for a rational number. */
export function fracAnswer(f: Frac): SimpleAnswer {
  return { kind: "numeric", value: f.toNumber(), exact: f.toString(), display: f.toTex(), requireExact: true };
}

/** Exact numeric answer for a quantity measured in units of π when `pi` is true, plain otherwise. */
export function maybePiAnswer(f: Frac, pi: boolean): SimpleAnswer {
  return pi ? piAnswer(f) : fracAnswer(f);
}
export const maybePiTex = (f: Frac, pi: boolean) => (pi ? piTex(f) : f.toTex());
export const maybePiPlain = (f: Frac, pi: boolean) => (pi ? (f.isZero() ? "0" : piPlain(f)) : f.toString());

/* ------------------------------------------------------------------ */
/* Tidy signed LaTeX (no "+ -3", "- -3" or "x - 0")                     */
/* ------------------------------------------------------------------ */

const isNegTex = (t: string) => t.trim().startsWith("-");
/** `a - b`, with b parenthesised when it is negative: 3 - (-3). */
export const subP = (a: string, b: string) => (isNegTex(b) ? `${a} - \\left(${b}\\right)` : `${a} - ${b}`);
/** `a + b`, with b parenthesised when it is negative: 3 + (-3). */
export const addP = (a: string, b: string) => (isNegTex(b) ? `${a} + \\left(${b}\\right)` : `${a} + ${b}`);
/** `a + b` written with a sign flip instead of parentheses: 5 + (-3) becomes 5 - 3. */
export const addS = (a: string, b: string) => (isNegTex(b) ? `${a} - ${b.trim().slice(1)}` : `${a} + ${b}`);
/** `v - h` for a shift h (any LaTeX), so a negative shift reads `v + |h|` and zero reads `v`. */
export const shiftTex = (v: string, h: string) => (h === "0" ? v : isNegTex(h) ? `${v} + ${h.trim().slice(1)}` : `${v} - ${h}`);
