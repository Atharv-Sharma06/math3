/**
 * Geometry-diagram helpers. Figures are built in a "world" space with the
 * unit circle at the origin (y DOWN, angles measured counter-clockwise on
 * screen), then uniformly scaled into the abstract viewBox by fitGeo().
 * Arc measures are drawn as text labels, so no arc-angle convention is needed.
 */
import type { Diagram, GeoElement, Tone } from "../../types";

export type P = [number, number];
export type GeoDiagram = Extract<Diagram, { type: "geometry" }>;

export const rad = (d: number) => (d * Math.PI) / 180;
export const toDeg = (r: number) => (r * 180) / Math.PI;

/** Point on a circle at math-angle `d` degrees (counter-clockwise on screen). */
export function ang(d: number, r = 1, c: P = [0, 0]): P {
  return [c[0] + r * Math.cos(rad(d)), c[1] - r * Math.sin(rad(d))];
}

export function mid(a: P, b: P): P {
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
}

export function lerp(a: P, b: P, t: number): P {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

export function lineIntersect(p1: P, p2: P, p3: P, p4: P): P {
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  if (Math.abs(d) < 1e-9) throw new Error("parallel lines");
  const a = p1[0] * p2[1] - p1[1] * p2[0];
  const b = p3[0] * p4[1] - p3[1] * p4[0];
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
}

/** Interior angle at vertex v between rays to a and b, in degrees. */
export function angleAt(v: P, a: P, b: P): number {
  const u: P = [a[0] - v[0], a[1] - v[1]];
  const w: P = [b[0] - v[0], b[1] - v[1]];
  const c = (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w));
  return toDeg(Math.acos(Math.max(-1, Math.min(1, c))));
}

export function dist(a: P, b: P): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

/** Tangent line to the unit circle at math-angle d: two points on it. */
export function tangentAt(d: number): [P, P] {
  const p = ang(d);
  const dir: P = [Math.sin(rad(d)), Math.cos(rad(d))]; // perpendicular to the radius (screen coords)
  return [[p[0] - dir[0], p[1] - dir[1]], [p[0] + dir[0], p[1] + dir[1]]];
}

/* ---------- element constructors (world space) ---------- */

export function dot(label: string, at: P, away: P = [0, 0], tone?: Tone): GeoElement {
  const dx = at[0] - away[0];
  const dy = at[1] - away[1];
  const n = Math.hypot(dx, dy) || 1;
  return { kind: "point", at, label, labelOffset: [dx / n, dy / n], tone };
}

export function seg(from: P, to: P, opts: { tone?: Tone; dashed?: boolean; label?: string; ticks?: number } = {}): GeoElement {
  return { kind: "segment", from, to, ...opts };
}

export function text(t: string, at: P, tone: Tone = "accent"): GeoElement {
  return { kind: "label", at, text: t, tone };
}

export function circleEl(c: P = [0, 0], r = 1): GeoElement {
  return { kind: "circle", center: c, r };
}

/** Label placed beside the arc that runs counter-clockwise from math-angle `from` by `span` degrees. */
export function arcLabel(t: string, fromDeg: number, spanDeg: number, r = 1.3, tone: Tone = "accent"): GeoElement {
  return text(t, ang(fromDeg + spanDeg / 2, r), tone);
}

/* ---------- fitting into a viewBox ---------- */

const LABEL_PX = 14;

function mapEl(e: GeoElement, f: (p: P) => P, s: number): GeoElement {
  switch (e.kind) {
    case "point":
      return { ...e, at: f(e.at), labelOffset: e.labelOffset ? [e.labelOffset[0] * LABEL_PX, e.labelOffset[1] * LABEL_PX] : undefined };
    case "segment":
      return { ...e, from: f(e.from), to: f(e.to) };
    case "ray":
      return { ...e, from: f(e.from), through: f(e.through) };
    case "line":
      return { ...e, through: [f(e.through[0]), f(e.through[1])] };
    case "circle":
      return { ...e, center: f(e.center), r: e.r * s };
    case "arc":
    case "sector":
      return { ...e, center: f(e.center), r: e.r * s };
    case "polygon":
      return { ...e, points: e.points.map(f) };
    case "angle":
      return { ...e, vertex: f(e.vertex), from: f(e.from), to: f(e.to) };
    case "label":
      return { ...e, at: f(e.at) };
  }
}

function extent(e: GeoElement): P[] {
  switch (e.kind) {
    case "point":
      return [e.at];
    case "segment":
      return [e.from, e.to];
    case "ray":
      return [e.from, e.through];
    case "line":
      return [];
    case "circle":
    case "arc":
    case "sector":
      return [
        [e.center[0] - e.r, e.center[1] - e.r],
        [e.center[0] + e.r, e.center[1] + e.r],
      ];
    case "polygon":
      return e.points;
    case "angle":
      return [e.vertex];
    case "label":
      return [e.at];
  }
}

export function fitGeo(els: GeoElement[], opts: { w?: number; h?: number; margin?: number; caption?: string } = {}): GeoDiagram {
  const W = opts.w ?? 360;
  const H = opts.h ?? 300;
  const m = opts.margin ?? 34;
  const pts = els.flatMap(extent);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const bw = Math.max(maxX - minX, 1e-6);
  const bh = Math.max(maxY - minY, 1e-6);
  const s = Math.min((W - 2 * m) / bw, (H - 2 * m) / bh);
  const ox = (W - bw * s) / 2 - minX * s;
  const oy = (H - bh * s) / 2 - minY * s;
  const f = (p: P): P => [Math.round((p[0] * s + ox) * 100) / 100, Math.round((p[1] * s + oy) * 100) / 100];
  return {
    type: "geometry",
    width: W,
    height: H,
    elements: els.map((e) => mapEl(e, f, s)),
    caption: opts.caption,
  };
}
