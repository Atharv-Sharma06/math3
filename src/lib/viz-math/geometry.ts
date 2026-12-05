/**
 * Pure Euclidean-geometry helpers shared by the geometry visualizations.
 * Points are [x, y] with y UP (standard math orientation).
 */

export type Pt = readonly [number, number];

export const EPS = 1e-9;

export const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const scale = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
export const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const dot = (a: Pt, b: Pt): number => a[0] * b[0] + a[1] * b[1];
export const cross = (a: Pt, b: Pt): number => a[0] * b[1] - a[1] * b[0];
export const len = (a: Pt): number => Math.hypot(a[0], a[1]);
export const dist = (a: Pt, b: Pt): number => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const unit = (a: Pt): Pt => {
  const l = len(a);
  return l < EPS ? [0, 0] : [a[0] / l, a[1] / l];
};
/** Rotate 90 degrees counterclockwise. */
export const perp = (a: Pt): Pt => [-a[1], a[0]];

export const toRad = (d: number): number => (d * Math.PI) / 180;
export const toDeg = (r: number): number => (r * 180) / Math.PI;

/** Normalize degrees into [0, 360). */
export function normDeg(d: number): number {
  const m = d % 360;
  const r = m < 0 ? m + 360 : m;
  return r >= 360 - 1e-12 ? 0 : r;
}

/** Counterclockwise sweep from angle `from` to angle `to`, in [0, 360). */
export function ccwDeg(from: number, to: number): number {
  return normDeg(to - from);
}

/** Polar angle of the vector (degrees, [0, 360)). */
export function angleOf(v: Pt): number {
  return normDeg(toDeg(Math.atan2(v[1], v[0])));
}

export function onCircle(center: Pt, r: number, deg: number): Pt {
  const t = toRad(deg);
  return [center[0] + r * Math.cos(t), center[1] + r * Math.sin(t)];
}

/** Interior angle at `v` between rays v->a and v->b, in degrees [0, 180]. */
export function angleBetween(v: Pt, a: Pt, b: Pt): number {
  const u = sub(a, v);
  const w = sub(b, v);
  const lu = len(u);
  const lw = len(w);
  if (lu < EPS || lw < EPS) return 0;
  const c = Math.max(-1, Math.min(1, dot(u, w) / (lu * lw)));
  return toDeg(Math.acos(c));
}

export function round(v: number, places = 2): number {
  const f = 10 ** places;
  const r = Math.round(v * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

export function approx(a: number, b: number, tol = 1e-6): boolean {
  return Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
}

/* ------------------------------------------------------------------ */
/* Lines                                                               */
/* ------------------------------------------------------------------ */

/** Intersection of lines p + t d and q + u e. */
export function lineIntersect(p: Pt, d: Pt, q: Pt, e: Pt): { t: number; u: number; pt: Pt } | null {
  const den = cross(d, e);
  if (Math.abs(den) < EPS * Math.max(1, len(d) * len(e))) return null;
  const w = sub(q, p);
  const t = cross(w, e) / den;
  const u = cross(w, d) / den;
  return { t, u, pt: [p[0] + d[0] * t, p[1] + d[1] * t] };
}

/** Foot of the perpendicular from p to line ab. */
export function footOnLine(p: Pt, a: Pt, b: Pt): Pt {
  const d = sub(b, a);
  const l2 = dot(d, d);
  if (l2 < EPS) return a;
  const t = dot(sub(p, a), d) / l2;
  return [a[0] + d[0] * t, a[1] + d[1] * t];
}

export function distToLine(p: Pt, a: Pt, b: Pt): number {
  const d = sub(b, a);
  const l = len(d);
  return l < EPS ? dist(p, a) : Math.abs(cross(d, sub(p, a))) / l;
}

/**
 * Intersections of the line p + t*dir with the circle (center c, radius r),
 * as parameters t (ascending). Null when the line misses the circle.
 */
export function lineCircle(p: Pt, dir: Pt, c: Pt, r: number): [number, number] | null {
  const f = sub(p, c);
  const a = dot(dir, dir);
  const b = 2 * dot(f, dir);
  const cc = dot(f, f) - r * r;
  const disc = b * b - 4 * a * cc;
  if (a < EPS || disc < 0) return null;
  const s = Math.sqrt(disc);
  return [(-b - s) / (2 * a), (-b + s) / (2 * a)];
}

/** The two tangent points from an external point p to a circle. */
export function tangentPoints(p: Pt, c: Pt, r: number): [Pt, Pt] | null {
  const d = dist(p, c);
  if (d <= r + EPS) return null;
  const base = angleOf(sub(p, c));
  const off = toDeg(Math.acos(r / d));
  return [onCircle(c, r, base + off), onCircle(c, r, base - off)];
}

/* ------------------------------------------------------------------ */
/* Triangle centers                                                    */
/* ------------------------------------------------------------------ */

export function signedArea(pts: readonly Pt[]): number {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]!;
    const q = pts[(i + 1) % pts.length]!;
    s += p[0] * q[1] - q[0] * p[1];
  }
  return s / 2;
}

export function isDegenerateTriangle(a: Pt, b: Pt, c: Pt): boolean {
  const scaleLen = Math.max(1, dist(a, b) * dist(a, c));
  return Math.abs(cross(sub(b, a), sub(c, a))) < 1e-9 * scaleLen;
}

export function circumcenter(a: Pt, b: Pt, c: Pt): Pt | null {
  if (isDegenerateTriangle(a, b, c)) return null;
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const a2 = dot(a, a);
  const b2 = dot(b, b);
  const c2 = dot(c, c);
  const x = (a2 * (b[1] - c[1]) + b2 * (c[1] - a[1]) + c2 * (a[1] - b[1])) / d;
  const y = (a2 * (c[0] - b[0]) + b2 * (a[0] - c[0]) + c2 * (b[0] - a[0])) / d;
  return [x, y];
}

export function centroid(a: Pt, b: Pt, c: Pt): Pt {
  return [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
}

export function orthocenter(a: Pt, b: Pt, c: Pt): Pt | null {
  const o = circumcenter(a, b, c);
  if (!o) return null;
  // H = A + B + C - 2 O   (Euler: H = 3G - 2O)
  return [a[0] + b[0] + c[0] - 2 * o[0], a[1] + b[1] + c[1] - 2 * o[1]];
}

export interface Incircle {
  center: Pt;
  r: number;
  /** Touch points on BC, CA, AB. */
  touch: [Pt, Pt, Pt];
  /** Foot of each angle bisector on the opposite side (from A, B, C). */
  bisectorFeet: [Pt, Pt, Pt];
}

export function incircle(a: Pt, b: Pt, c: Pt): Incircle | null {
  if (isDegenerateTriangle(a, b, c)) return null;
  const la = dist(b, c); // opposite A
  const lb = dist(c, a);
  const lc = dist(a, b);
  const p = la + lb + lc;
  const center: Pt = [(la * a[0] + lb * b[0] + lc * c[0]) / p, (la * a[1] + lb * b[1] + lc * c[1]) / p];
  const area = Math.abs(cross(sub(b, a), sub(c, a))) / 2;
  const r = (2 * area) / p;
  return {
    center,
    r,
    touch: [footOnLine(center, b, c), footOnLine(center, c, a), footOnLine(center, a, b)],
    // Each bisector meets the opposite side in the ratio of the two adjacent sides.
    bisectorFeet: [lerp(b, c, lc / (lc + lb)), lerp(c, a, la / (la + lc)), lerp(a, b, lb / (lb + la))],
  };
}

export type TriangleKind = "acute" | "right" | "obtuse" | "degenerate";

/** Classify by angles using exact-ish dot products (tolerant for snapped coordinates). */
export function triangleKind(a: Pt, b: Pt, c: Pt): TriangleKind {
  if (isDegenerateTriangle(a, b, c)) return "degenerate";
  const sides = [dist(b, c) ** 2, dist(c, a) ** 2, dist(a, b) ** 2].sort((x, y) => x - y);
  const diff = sides[0]! + sides[1]! - sides[2]!;
  const tol = 1e-9 * Math.max(1, sides[2]!);
  if (Math.abs(diff) <= tol) return "right";
  return diff > 0 ? "acute" : "obtuse";
}

export type Location = "inside" | "on" | "outside";

/** Where a point lies relative to the (closed) triangle abc. */
export function locateInTriangle(p: Pt, a: Pt, b: Pt, c: Pt): Location {
  const tol = 1e-7 * Math.max(1, dist(a, b) + dist(b, c) + dist(c, a));
  const d1 = cross(sub(b, a), sub(p, a)) / Math.max(EPS, dist(a, b));
  const d2 = cross(sub(c, b), sub(p, b)) / Math.max(EPS, dist(b, c));
  const d3 = cross(sub(a, c), sub(p, c)) / Math.max(EPS, dist(c, a));
  const orient = Math.sign(signedArea([a, b, c]));
  const s = [d1, d2, d3].map((v) => v * orient);
  if (s.some((v) => v < -tol)) return "outside";
  if (s.some((v) => Math.abs(v) <= tol)) return "on";
  return "inside";
}

/* ------------------------------------------------------------------ */
/* Arcs on a circle                                                    */
/* ------------------------------------------------------------------ */

/** True if `x` lies strictly inside the ccw sweep from `a` to `b`. */
export function inCcwSweep(a: number, b: number, x: number): boolean {
  const total = ccwDeg(a, b);
  const to = ccwDeg(a, x);
  return to > 1e-9 && to < total - 1e-9;
}

/**
 * Measure (degrees) of the arc with endpoints at angles a and b that does NOT
 * contain the angle `avoid`.
 */
export function arcAvoiding(a: number, b: number, avoid: number): number {
  const m = ccwDeg(a, b);
  return inCcwSweep(a, b, avoid) ? 360 - m : m;
}

/** Arc (degrees) from a to b going counterclockwise. */
export function arcCcw(a: number, b: number): number {
  return ccwDeg(a, b);
}

/**
 * Keep a cyclically ordered set of angles (listed counterclockwise) in order
 * while dragging item `i` to `target`, leaving at least `gap` degrees between
 * neighbours. Returns a new array.
 */
export function clampCyclic(angles: readonly number[], i: number, target: number, gap: number): number[] {
  const n = angles.length;
  if (n < 3) return angles.map((a, k) => (k === i ? normDeg(target) : a));
  const prev = angles[(i - 1 + n) % n]!;
  const next = angles[(i + 1) % n]!;
  const span = ccwDeg(prev, next);
  const want = ccwDeg(prev, target);
  const lo = gap;
  const hi = Math.max(lo, span - gap);
  // Targets "behind" prev (reaching around the long way) snap to the nearer bound.
  let d: number;
  if (want > span + (360 - span) / 2) d = lo;
  else d = Math.min(hi, Math.max(lo, want));
  const out = angles.slice();
  out[i] = normDeg(prev + d);
  return out;
}
