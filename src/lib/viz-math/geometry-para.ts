/**
 * Parallelogram model: vertex A, side AB (length a, direction alpha) and side
 * AD (length b, making interior angle phi at A). C = B + D − A, so the figure is
 * always a parallelogram. Constraint modes lock phi (rectangle), b = a
 * (rhombus) or both (square).
 */
import { angleBetween, angleOf, dist, mid, normDeg, onCircle, type Pt } from "./geometry";

export type ParaMode = "parallelogram" | "rectangle" | "rhombus" | "square";

export interface ParaState {
  A: Pt;
  a: number;
  alpha: number;
  b: number;
  phi: number;
}

export const MIN_LEN = 0.6;
export const MIN_PHI = 12;
export const MAX_PHI = 168;

export const clampNum = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function applyMode(s: ParaState, mode: ParaMode): ParaState {
  const { a } = s;
  let { b, phi } = s;
  if (mode === "rectangle" || mode === "square") phi = 90;
  if (mode === "rhombus" || mode === "square") b = a;
  return { ...s, a, b, phi };
}

export function vertices(s: ParaState): { A: Pt; B: Pt; C: Pt; D: Pt } {
  const B = onCircle(s.A, s.a, s.alpha);
  const D = onCircle(s.A, s.b, s.alpha + s.phi);
  return { A: s.A, B, D, C: [B[0] + D[0] - s.A[0], B[1] + D[1] - s.A[1]] };
}

export type Handle = "A" | "B" | "D";

/** Move a handle to `to`, then re-impose the mode constraints. */
export function drag(s: ParaState, handle: Handle, to: Pt, mode: ParaMode): ParaState {
  if (handle === "A") {
    return { ...s, A: to };
  }
  const v: Pt = [to[0] - s.A[0], to[1] - s.A[1]];
  const l = Math.max(MIN_LEN, Math.hypot(v[0], v[1]));
  const ang = angleOf(v);
  if (handle === "B") {
    return applyMode({ ...s, a: l, alpha: ang }, mode);
  }
  // handle D
  if (mode === "square") {
    return applyMode({ ...s, a: l, b: l, alpha: normDeg(ang - 90) }, mode);
  }
  let phi = normDeg(ang - s.alpha);
  if (phi > 180) phi -= 360; // (-180, 180]
  // keep the same orientation (D counterclockwise from AB)
  phi = clampNum(Math.abs(phi) < 1e-9 ? MIN_PHI : phi < 0 ? MIN_PHI : phi, MIN_PHI, MAX_PHI);
  if (mode === "rectangle") return applyMode({ ...s, b: l }, mode);
  if (mode === "rhombus") return applyMode({ ...s, phi }, mode);
  return { ...s, b: l, phi };
}

export interface ParaMeasures {
  P: { A: Pt; B: Pt; C: Pt; D: Pt };
  AB: number;
  BC: number;
  CD: number;
  DA: number;
  angleA: number;
  angleB: number;
  angleC: number;
  angleD: number;
  AC: number;
  BD: number;
  /** Diagonal midpoints (equal for a parallelogram). */
  midAC: Pt;
  midBD: Pt;
  /** Angle between the diagonals at their intersection (the acute/right one). */
  diagAngle: number;
  /** Rhombus: angle that diagonal AC makes with side AB vs side AD. */
  acHalf: { withAB: number; withAD: number };
  area: number;
}

export function measures(s: ParaState): ParaMeasures {
  const P = vertices(s);
  const { A, B, C, D } = P;
  const m1 = mid(A, C);
  const m2 = mid(B, D);
  const raw = angleBetween(m1, A, B);
  return {
    P,
    AB: dist(A, B),
    BC: dist(B, C),
    CD: dist(C, D),
    DA: dist(D, A),
    angleA: angleBetween(A, B, D),
    angleB: angleBetween(B, A, C),
    angleC: angleBetween(C, B, D),
    angleD: angleBetween(D, C, A),
    AC: dist(A, C),
    BD: dist(B, D),
    midAC: m1,
    midBD: m2,
    diagAngle: Math.min(raw, 180 - raw),
    acHalf: { withAB: angleBetween(A, B, C), withAD: angleBetween(A, D, C) },
    area: s.a * s.b * Math.sin((s.phi * Math.PI) / 180),
  };
}

export const DEFAULT_PARA: ParaState = { A: [-3, -1.5], a: 5, alpha: 0, b: 3.2, phi: 62 };
