/**
 * Sinusoid and Ferris-wheel models, radian/arc helpers.
 *   y = A·f(B(x − C)) + D   with f = sin or cos.
 */
import { Frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import { texNum } from "./trig";

/* ------------------------------------------------------------------ */
/* Radians, arcs                                                       */
/* ------------------------------------------------------------------ */

export const arcLength = (r: number, thetaRad: number): number => r * thetaRad;
export const sectorArea = (r: number, thetaRad: number): number => 0.5 * r * r * thetaRad;

/** Rational p/q of π (q ≤ maxDen) equal to `value`, or null. */
export function piMultiple(value: number, maxDen = 24): Frac | null {
  if (!Number.isFinite(value)) return null;
  const m = value / Math.PI;
  for (let q = 1; q <= maxDen; q++) {
    const p = Math.round(m * q);
    if (Math.abs(p / q - m) < 1e-9) return new Frac(p, q);
  }
  return null;
}

/** Value as TeX: exact multiple of π if it is one, else a rounded decimal. */
export function piOrDecimalTex(value: number, places = 3): string {
  const f = piMultiple(value);
  return f ? piTex(f) : texNum(value, places);
}

/* ------------------------------------------------------------------ */
/* Sinusoids                                                           */
/* ------------------------------------------------------------------ */

export type SinFn = "sin" | "cos";

export interface Sinusoid {
  fn: SinFn;
  A: number;
  B: number;
  C: number;
  D: number;
}

export function sinusoidAt(s: Sinusoid, x: number): number {
  const u = s.B * (x - s.C);
  return s.A * (s.fn === "sin" ? Math.sin(u) : Math.cos(u)) + s.D;
}

export interface SinusoidFeatures {
  amplitude: number;
  /** 2π/|B|; Infinity when B = 0. */
  period: number;
  phaseShift: number;
  midline: number;
  max: number;
  min: number;
  reflected: boolean;
  /** B < 0: the graph is also reflected horizontally (sin) / unchanged (cos). */
  negativeB: boolean;
  degenerate: boolean;
}

export function sinusoidFeatures(s: Sinusoid): SinusoidFeatures {
  const amplitude = Math.abs(s.A);
  return {
    amplitude,
    period: s.B === 0 ? Infinity : (2 * Math.PI) / Math.abs(s.B),
    phaseShift: s.C,
    midline: s.D,
    max: s.D + amplitude,
    min: s.D - amplitude,
    reflected: s.A < 0,
    negativeB: s.B < 0,
    degenerate: s.A === 0 || s.B === 0,
  };
}

export interface KeyPoint {
  x: number;
  y: number;
  kind: "max" | "min" | "mid";
}

/** The five key points of the cycle that starts at x = C (quarter-period spacing). */
export function sinusoidKeyPoints(s: Sinusoid): KeyPoint[] {
  const f = sinusoidFeatures(s);
  if (f.degenerate) return [];
  const eps = 1e-9 * (1 + f.amplitude);
  return [0, 1, 2, 3, 4].map((k) => {
    const x = s.C + (k * f.period) / 4;
    const y = sinusoidAt(s, x);
    const kind: KeyPoint["kind"] = Math.abs(y - f.max) < eps ? "max" : Math.abs(y - f.min) < eps ? "min" : "mid";
    return { x, y, kind };
  });
}

/** Fraction-aware coefficient: "" for 1, "-" for −1, else the number. */
function coeffTex(v: number): string {
  if (v === 1) return "";
  if (v === -1) return "-";
  if (Number.isInteger(v)) return `${v}`;
  try {
    return Frac.fromDecimal(v).toTex();
  } catch {
    return texNum(v, 3);
  }
}

function signedAdd(tex: string): string {
  return tex.startsWith("-") ? ` - ${tex.slice(1)}` : ` + ${tex}`;
}

/** TeX of the equation with current values, e.g. y = -2\sin\left(\frac12(x - \frac{\pi}{4})\right) + 1. */
export function sinusoidTex(s: Sinusoid): string {
  const a = coeffTex(s.A);
  let inner: string;
  if (s.B === 0) inner = "0";
  else if (s.C === 0) inner = s.B === 1 ? "x" : `${coeffTex(s.B)}x`;
  else {
    const c = piOrDecimalTex(Math.abs(s.C));
    const shifted = `x ${s.C > 0 ? "-" : "+"} ${c}`;
    inner = s.B === 1 ? shifted : `${coeffTex(s.B)}\\left(${shifted}\\right)`;
  }
  const body = s.A === 0 ? "0" : `${a}\\${s.fn}\\left(${inner}\\right)`;
  const d = s.D === 0 ? "" : signedAdd(texNum(s.D));
  return `y = ${body}${d}`;
}

/** Period as TeX: 2π/|B| exactly when possible. */
export function periodTex(B: number): string {
  if (B === 0) return "\\text{none}";
  try {
    return piTex(Frac.of(2).div(Frac.of(Math.abs(B))));
  } catch {
    return texNum((2 * Math.PI) / Math.abs(B), 3);
  }
}

/* ------------------------------------------------------------------ */
/* Ferris wheel                                                        */
/* ------------------------------------------------------------------ */

export type FerrisStart = "bottom" | "top" | "right" | "left";
export type FerrisDir = "ccw" | "cw";

export interface Ferris {
  /** radius */
  r: number;
  /** axle (center) height */
  c: number;
  /** time for one revolution */
  P: number;
  start: FerrisStart;
  dir: FerrisDir;
}

const PHI0: Record<FerrisStart, number> = { bottom: -Math.PI / 2, top: Math.PI / 2, right: 0, left: Math.PI };

/** Angle of the rider (radians, math convention) at time t. */
export function ferrisAngle(w: Ferris, t: number): number {
  const sgn = w.dir === "ccw" ? 1 : -1;
  return PHI0[w.start] + (sgn * 2 * Math.PI * t) / w.P;
}

export function ferrisPosition(w: Ferris, t: number): { x: number; y: number; angle: number } {
  const angle = ferrisAngle(w, t);
  return { x: w.r * Math.cos(angle), y: w.c + w.r * Math.sin(angle), angle };
}

export function ferrisHeight(w: Ferris, t: number): number {
  return w.c + w.r * Math.sin(ferrisAngle(w, t));
}

export interface FerrisModel {
  fn: SinFn;
  /** signed coefficient: h(t) = a·fn(2πt/P) + c */
  a: number;
  c: number;
  P: number;
}

/** Equivalent y = a·fn(2πt/P) + c model for the chosen start and direction. */
export function ferrisModel(w: Ferris): FerrisModel {
  const ccw = w.dir === "ccw";
  switch (w.start) {
    case "bottom":
      return { fn: "cos", a: -w.r, c: w.c, P: w.P };
    case "top":
      return { fn: "cos", a: w.r, c: w.c, P: w.P };
    case "right":
      return { fn: "sin", a: ccw ? w.r : -w.r, c: w.c, P: w.P };
    case "left":
      return { fn: "sin", a: ccw ? -w.r : w.r, c: w.c, P: w.P };
  }
}

export function ferrisModelAt(m: FerrisModel, t: number): number {
  const u = (2 * Math.PI * t) / m.P;
  return m.a * (m.fn === "sin" ? Math.sin(u) : Math.cos(u)) + m.c;
}

function signedCoef(a: number): string {
  return a < 0 ? "-" : "";
}

/** General form and substituted forms of the model. */
export function ferrisModelTex(w: Ferris): { general: string; substituted: string; simplified: string } {
  const m = ferrisModel(w);
  const fn = `\\${m.fn}`;
  const sign = signedCoef(m.a);
  const general = `h(t) = ${sign}r\\${m.fn}\\left(\\frac{2\\pi t}{P}\\right) + c`;
  const substituted = `h(t) = ${sign}${texNum(Math.abs(m.a))}${fn}\\left(\\frac{2\\pi t}{${texNum(m.P)}}\\right) + ${texNum(m.c)}`;
  let simplified = substituted;
  if (Number.isInteger(m.P)) {
    const k = new Frac(2, m.P);
    const coef =
      k.d === 1 ? (k.n === 1 ? "\\pi" : `${k.n}\\pi`) : k.n === 1 ? `\\frac{\\pi}{${k.d}}` : `\\frac{${k.n}\\pi}{${k.d}}`;
    simplified = `h(t) = ${sign}${texNum(Math.abs(m.a))}${fn}\\left(${coef}\\,t\\right) + ${texNum(m.c)}`;
  }
  return { general, substituted, simplified };
}

/** Range of heights: [c − r, c + r]. */
export const ferrisRange = (w: Ferris): [number, number] => [w.c - w.r, w.c + w.r];

/**
 * All times t in [0, P) at which the rider is at height y (sorted).
 * Empty when y is outside [c − r, c + r]; one time at the extreme heights.
 */
export function ferrisSolve(w: Ferris, y: number): number[] {
  const u = (y - w.c) / w.r;
  const eps = 1e-9;
  if (u > 1 + eps || u < -1 - eps) return [];
  const s = Math.asin(Math.max(-1, Math.min(1, u)));
  const sgn = w.dir === "ccw" ? 1 : -1;
  const omega = (2 * Math.PI) / w.P;
  const phi0 = PHI0[w.start];
  const times: number[] = [];
  for (const theta of [s, Math.PI - s]) {
    let t = (sgn * (theta - phi0)) / omega;
    t = ((t % w.P) + w.P) % w.P;
    if (w.P - t < 1e-9) t = 0;
    if (!times.some((q) => Math.abs(q - t) < 1e-7 || Math.abs(Math.abs(q - t) - w.P) < 1e-7)) times.push(t);
  }
  return times.sort((p, q) => p - q);
}

/** The reduced trig equation  fn(2πt/P) = (y − c)/a  for display. */
export function ferrisReduced(w: Ferris, y: number): { fn: SinFn; value: number; feasible: boolean } {
  const m = ferrisModel(w);
  const value = (y - m.c) / m.a;
  return { fn: m.fn, value, feasible: Math.abs(value) <= 1 + 1e-9 };
}

/**
 * The same graph written with the other function:
 * sin(B(x − C)) = cos(B(x − C − π/(2B))) and cos(B(x − C)) = sin(B(x − C + π/(2B))).
 * Returns null when B = 0.
 */
export function sinusoidAlternate(s: Sinusoid): Sinusoid | null {
  if (s.B === 0) return null;
  const shift = Math.PI / (2 * s.B);
  return s.fn === "sin" ? { ...s, fn: "cos", C: s.C + shift } : { ...s, fn: "sin", C: s.C - shift };
}
