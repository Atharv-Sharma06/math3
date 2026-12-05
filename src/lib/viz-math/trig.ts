/**
 * Unit-circle math: exact values at the 16 standard angles, reference angles,
 * quadrant sign rules, coterminal angles, snapping and angle formatting.
 * Angles are handled in degrees (the unit circle's natural integer grid);
 * radian forms are derived exactly with Frac.
 */
import { Frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";

/** value = sign * sqrt(rad) / den, with sign in {-1, 0, 1}. */
export interface Radical {
  sign: -1 | 0 | 1;
  rad: 1 | 2 | 3;
  den: 1 | 2 | 3;
}

export const radicalValue = (r: Radical): number => (r.sign === 0 ? 0 : (r.sign * Math.sqrt(r.rad)) / r.den);

export function radicalTex(r: Radical): string {
  if (r.sign === 0) return "0";
  const sign = r.sign < 0 ? "-" : "";
  const top = r.rad === 1 ? "1" : `\\sqrt{${r.rad}}`;
  if (r.den === 1) return `${sign}${top}`;
  return `${sign}\\frac{${top}}{${r.den}}`;
}

/** Plain-text form used in SVG labels, e.g. "−√3/2". */
export function radicalPlain(r: Radical): string {
  if (r.sign === 0) return "0";
  const sign = r.sign < 0 ? "−" : "";
  const top = r.rad === 1 ? "1" : `√${r.rad}`;
  return r.den === 1 ? `${sign}${top}` : `${sign}${top}/${r.den}`;
}

export const STANDARD_DEGS: readonly number[] = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];

const TOL = 1e-9;

/** Normalize to [0, 360). */
export function normalizeDeg(deg: number): number {
  let n = ((deg % 360) + 360) % 360;
  if (360 - n < TOL) n = 0;
  return n;
}

export function isIntegerDeg(deg: number): boolean {
  return Math.abs(deg - Math.round(deg)) < TOL;
}

export function isStandardDeg(deg: number): boolean {
  if (!Number.isFinite(deg) || !isIntegerDeg(deg)) return false;
  const n = Math.round(normalizeDeg(deg));
  return n % 30 === 0 || n % 45 === 0;
}

/** Reference angle (0..90) between the terminal side and the x-axis. */
export function referenceDeg(deg: number): number {
  const n = normalizeDeg(deg);
  if (n <= 90) return n;
  if (n <= 180) return 180 - n;
  if (n <= 270) return n - 180;
  return 360 - n;
}

export type Quadrant = 1 | 2 | 3 | 4 | "axis";

export function quadrantOf(deg: number): Quadrant {
  const n = normalizeDeg(deg);
  const onAxis = Math.abs(n % 90) < TOL || Math.abs((n % 90) - 90) < TOL;
  if (onAxis) return "axis";
  if (n < 90) return 1;
  if (n < 180) return 2;
  if (n < 270) return 3;
  return 4;
}

export function axisName(deg: number): string | null {
  const n = Math.round(normalizeDeg(deg));
  if (!isIntegerDeg(deg) || n % 90 !== 0) return null;
  return ["positive x-axis", "positive y-axis", "negative x-axis", "negative y-axis"][n / 90] ?? null;
}

/** Sign rules: signs of cos, sin, tan in a quadrant. */
export function quadrantSigns(q: 1 | 2 | 3 | 4): { cos: 1 | -1; sin: 1 | -1; tan: 1 | -1 } {
  switch (q) {
    case 1:
      return { cos: 1, sin: 1, tan: 1 };
    case 2:
      return { cos: -1, sin: 1, tan: -1 };
    case 3:
      return { cos: -1, sin: -1, tan: 1 };
    case 4:
      return { cos: 1, sin: -1, tan: -1 };
  }
}

type Mag = { rad: 1 | 2 | 3; den: 1 | 2 | 3; zero?: boolean };
const COS_MAG: Record<number, Mag> = {
  0: { rad: 1, den: 1 },
  30: { rad: 3, den: 2 },
  45: { rad: 2, den: 2 },
  60: { rad: 1, den: 2 },
  90: { rad: 1, den: 1, zero: true },
};
const SIN_MAG: Record<number, Mag> = {
  0: { rad: 1, den: 1, zero: true },
  30: { rad: 1, den: 2 },
  45: { rad: 2, den: 2 },
  60: { rad: 3, den: 2 },
  90: { rad: 1, den: 1 },
};
const TAN_MAG: Record<number, Mag | null> = {
  0: { rad: 1, den: 1, zero: true },
  30: { rad: 3, den: 3 },
  45: { rad: 1, den: 1 },
  60: { rad: 3, den: 1 },
  90: null,
};

const mk = (m: Mag, sign: 1 | -1): Radical => ({ sign: m.zero ? 0 : sign, rad: m.rad, den: m.den });

export interface ExactTrig {
  cos: Radical;
  sin: Radical;
  /** null when tangent is undefined (90°, 270°). */
  tan: Radical | null;
}

/** Exact cos/sin/tan for a standard angle (multiples of 30° and 45°), else null. */
export function exactTrig(deg: number): ExactTrig | null {
  if (!isStandardDeg(deg)) return null;
  const n = Math.round(normalizeDeg(deg));
  const ref = referenceDeg(n);
  const cosSign: 1 | -1 = n > 90 && n < 270 ? -1 : 1;
  const sinSign: 1 | -1 = n > 180 && n < 360 ? -1 : 1;
  // On the axes the magnitude tables use ref=0 or 90, and sign handling below stays correct.
  const cosAxisSign: 1 | -1 = n === 180 ? -1 : cosSign;
  const sinAxisSign: 1 | -1 = n === 270 ? -1 : sinSign;
  const cos = mk(COS_MAG[ref]!, cosAxisSign);
  const sin = mk(SIN_MAG[ref]!, sinAxisSign);
  const tm = TAN_MAG[ref];
  const tan = tm ? mk(tm, (cosAxisSign * sinAxisSign) as 1 | -1) : null;
  return { cos, sin, tan };
}

export interface NumericTrig {
  cos: number;
  sin: number;
  tan: number | null;
}

export function trigValues(deg: number): NumericTrig {
  const t = (deg * Math.PI) / 180;
  const cos = Math.cos(t);
  const sin = Math.sin(t);
  // Treat |cos| < 1e-12 as an undefined tangent.
  const exact = exactTrig(deg);
  if (exact) {
    return { cos: radicalValue(exact.cos), sin: radicalValue(exact.sin), tan: exact.tan ? radicalValue(exact.tan) : null };
  }
  return { cos, sin, tan: Math.abs(cos) < 1e-12 ? null : sin / cos };
}

export const degToRad = (deg: number): number => (deg * Math.PI) / 180;
export const radToDeg = (rad: number): number => (rad * 180) / Math.PI;

/** Clean number text for TeX: rounds, strips trailing zeros, ascii minus. */
export function texNum(x: number, places = 3): string {
  const r = Math.round(x * 10 ** places) / 10 ** places;
  if (Object.is(r, -0) || r === 0) return "0";
  return `${r}`;
}

/** Plain number text with a true minus sign for SVG labels. */
export function plainNum(x: number, places = 3): string {
  return texNum(x, places).replace("-", "−");
}

/** Exact radian measure as a Frac multiple of π when the degree value is an integer. */
export function radianMultiple(deg: number): Frac | null {
  if (!isIntegerDeg(deg)) return null;
  return new Frac(Math.round(deg), 180);
}

/** Radian measure in TeX: exact multiple of π for integer degrees, else a decimal. */
export function radiansTex(deg: number): string {
  const m = radianMultiple(deg);
  return m ? piTex(m) : texNum(degToRad(deg), 3);
}

/** Radian measure as plain text: "5π/6" or "2.618". */
export function radiansPlain(deg: number): string {
  const m = radianMultiple(deg);
  if (!m) return plainNum(degToRad(deg), 3);
  if (m.isZero()) return "0";
  const sign = m.n < 0 ? "−" : "";
  const n = Math.abs(m.n);
  const top = n === 1 ? "π" : `${n}π`;
  return m.d === 1 ? `${sign}${top}` : `${sign}${top}/${m.d}`;
}

export function degreesTex(deg: number): string {
  return `${texNum(deg, 1)}^\\circ`;
}

export function degreesPlain(deg: number): string {
  return `${plainNum(deg, 1)}°`;
}

/** Angle in the chosen unit, as TeX. */
export function angleTex(deg: number, unit: "degrees" | "radians"): string {
  return unit === "degrees" ? degreesTex(deg) : radiansTex(deg);
}

export function anglePlain(deg: number, unit: "degrees" | "radians"): string {
  return unit === "degrees" ? degreesPlain(deg) : radiansPlain(deg);
}

/** Coterminal angle: deg + 360·k. */
export const coterminal = (deg: number, k: number): number => deg + 360 * k;

/** Are two angles coterminal (differ by a multiple of 360°)? */
export function areCoterminal(a: number, b: number): boolean {
  const d = normalizeDeg(a - b);
  return d < 1e-7 || 360 - d < 1e-7;
}

/** Polar angle in degrees [0, 360) of the point (x, y). */
export function angleFromPoint(x: number, y: number): number {
  return normalizeDeg(radToDeg(Math.atan2(y, x)));
}

/** Snap to the nearest standard angle when within `tolDeg`. */
export function snapAngle(deg: number, tolDeg = 4): { deg: number; snapped: boolean } {
  const n = normalizeDeg(deg);
  let best = n;
  let bestD = Infinity;
  for (const s of [...STANDARD_DEGS, 360]) {
    const d = Math.abs(n - s);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  if (bestD <= tolDeg) return { deg: normalizeDeg(best), snapped: true };
  return { deg: n, snapped: false };
}

/** Exact point label such as "(−√3/2, 1/2)" or decimals for non-standard angles. */
export function pointLabel(deg: number): string {
  const e = exactTrig(deg);
  if (e) return `(${radicalPlain(e.cos)}, ${radicalPlain(e.sin)})`;
  const v = trigValues(deg);
  return `(${plainNum(v.cos, 3)}, ${plainNum(v.sin, 3)})`;
}

/** Wedge angle range for the reference angle: [startDeg, endDeg] with end − start = reference angle. */
export function referenceWedge(deg: number): [number, number] {
  const n = normalizeDeg(deg);
  if (n <= 90) return [0, n];
  if (n <= 180) return [n, 180];
  if (n <= 270) return [180, n];
  return [n, 360];
}
