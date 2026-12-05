/**
 * Pure geometry for the 3-D solid visualizations: exact surface area / volume,
 * slant heights, convex-solid meshes, plane cross sections (with names and
 * areas) and solids of revolution. No React, no three.js.
 *
 * Coordinates: Y is up. Every solid rests on y = 0 and is centred on x = z = 0
 * (a sphere is centred at (0, r, 0); a hemisphere is the dome y >= 0 of a ball
 * centred at the origin).
 */
import { Frac } from "@/lib/math/frac";
import { simplifySqrt } from "@/lib/math/tex";

export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export type SolidKind = "cylinder" | "cone" | "sphere" | "hemisphere" | "rect-prism" | "tri-prism" | "square-pyramid";

export const SOLID_KINDS: readonly SolidKind[] = [
  "cylinder",
  "cone",
  "sphere",
  "hemisphere",
  "rect-prism",
  "tri-prism",
  "square-pyramid",
];

export const SOLID_NAMES: Record<SolidKind, string> = {
  cylinder: "Cylinder",
  cone: "Cone",
  sphere: "Sphere",
  hemisphere: "Hemisphere",
  "rect-prism": "Rectangular prism",
  "tri-prism": "Triangular prism",
  "square-pyramid": "Square pyramid",
};

export type Dims = Record<string, number>;

export interface DimSpec {
  key: string;
  /** LaTeX for the slider label. */
  label: string;
  /** Plain-language name for accessibility. */
  name: string;
  min: number;
  max: number;
  step: number;
  def: number;
}

const R: DimSpec = { key: "r", label: "r", name: "radius", min: 1, max: 6, step: 0.5, def: 3 };
const H: DimSpec = { key: "h", label: "h", name: "height", min: 1, max: 10, step: 0.5, def: 5 };

export const DIM_SPECS: Record<SolidKind, DimSpec[]> = {
  cylinder: [R, { ...H, def: 5 }],
  cone: [R, { ...H, def: 4 }],
  sphere: [R],
  hemisphere: [R],
  "rect-prism": [
    { key: "l", label: "\\ell", name: "length", min: 1, max: 10, step: 0.5, def: 6 },
    { key: "w", label: "w", name: "width", min: 1, max: 10, step: 0.5, def: 4 },
    { key: "h", label: "h", name: "height", min: 1, max: 10, step: 0.5, def: 3 },
  ],
  "tri-prism": [
    { key: "a", label: "a", name: "base leg a", min: 1, max: 10, step: 0.5, def: 3 },
    { key: "b", label: "b", name: "height leg b", min: 1, max: 10, step: 0.5, def: 4 },
    { key: "h", label: "h", name: "prism length", min: 1, max: 10, step: 0.5, def: 6 },
  ],
  "square-pyramid": [
    { key: "s", label: "s", name: "base edge", min: 1, max: 10, step: 0.5, def: 6 },
    { key: "h", label: "h", name: "height", min: 1, max: 10, step: 0.5, def: 4 },
  ],
};

export function defaultDims(kind: SolidKind): Dims {
  const out: Dims = {};
  for (const s of DIM_SPECS[kind]) out[s.key] = s.def;
  return out;
}

/** Clamp every dimension to its allowed range (and fill missing ones with defaults). */
export function normalizeDims(kind: SolidKind, dims: Dims): Dims {
  const out: Dims = {};
  for (const s of DIM_SPECS[kind]) {
    const v = dims[s.key];
    out[s.key] = Number.isFinite(v) ? Math.min(s.max, Math.max(s.min, v as number)) : s.def;
  }
  return out;
}

export function fmt(x: number, places = 2): string {
  const f = 10 ** places;
  const r = Math.round(x * f) / f;
  return String(Object.is(r, -0) ? 0 : r);
}

/* ---------------------------------------------------------------- exact values */

/** An exact value c · π^pi · √rad (rad square-free, ≥ 1). */
export interface Exact {
  c: Frac;
  pi: 0 | 1;
  rad: number;
}
export type ExactSum = Exact[];

const PI = Math.PI;

export function exValue(t: Exact): number {
  return t.c.toNumber() * (t.pi ? PI : 1) * Math.sqrt(t.rad);
}
export function sumValue(s: ExactSum): number {
  return s.reduce((a, t) => a + exValue(t), 0);
}

/** √q for a non-negative rational q as c·√rad with rad square-free. */
export function sqrtFrac(q: Frac): { c: Frac; rad: number } {
  if (q.n < 0) throw new Error("sqrtFrac: negative");
  if (q.n === 0) return { c: new Frac(0), rad: 1 };
  const { outside, inside } = simplifySqrt(q.n * q.d);
  return { c: new Frac(outside, q.d), rad: inside };
}

/** Combine like terms (same π power and radical). */
export function combine(terms: ExactSum): ExactSum {
  const map = new Map<string, Exact>();
  for (const t of terms) {
    const key = `${t.pi}|${t.rad}`;
    const prev = map.get(key);
    map.set(key, prev ? { ...prev, c: prev.c.add(t.c) } : t);
  }
  return [...map.values()].filter((t) => !t.c.isZero());
}

function termTex(t: Exact): string {
  const unit = (t.pi ? "\\pi" : "") + (t.rad > 1 ? `\\sqrt{${t.rad}}` : "");
  if (!unit) return t.c.toTex();
  if (t.c.equals(1)) return unit;
  return t.c.toTex() + unit;
}

export function sumTex(s: ExactSum): string {
  const live = s.filter((t) => !t.c.isZero());
  if (live.length === 0) return "0";
  return live.map(termTex).join(" + ");
}

/** "= exact ≈ decimal" suffix for a result line. */
export function resultTex(s: ExactSum): string {
  const sum = combine(s);
  const value = sumValue(sum);
  const rational = sum.every((t) => !t.pi && t.rad === 1);
  if (rational) {
    const total = sum.reduce((a, t) => a.add(t.c), new Frac(0));
    return total.isInteger() ? `=${total.n}` : `=${total.toTex()}=${fmt(value)}`;
  }
  return `=${sumTex(sum)}\\approx ${fmt(value)}`;
}

/* ---------------------------------------------------------------- measures */

export interface Measure {
  key: "lateral" | "total" | "volume";
  /** Plain-language name. */
  name: string;
  /** LaTeX of the general formula, e.g. "V=\\pi r^2 h". */
  formula: string;
  /** LaTeX of the substitution (starts with "="). */
  subst: string;
  /** LaTeX of the exact + decimal result (starts with "="). */
  result: string;
  exact: ExactSum;
  value: number;
}

export interface SlantInfo {
  /** Symbol of the derived length, e.g. "l" or "c". */
  symbol: string;
  name: string;
  /** Exact value. */
  exact: Exact;
  value: number;
  /** LaTeX lines: relationship, substitution, result. */
  lines: string[];
  /** The right triangle in 3-D (right angle at index 1). */
  triangle: [Vec3, Vec3, Vec3];
}

const F = (x: number): Frac => Frac.of(x);

/** Slant height (cone, square pyramid) or hypotenuse (triangular prism); null otherwise. */
export function slantInfo(kind: SolidKind, d: Dims): SlantInfo | null {
  if (kind === "cone") {
    const { r, h } = d as { r: number; h: number };
    const q = F(r).pow(2).add(F(h).pow(2));
    const s = sqrtFrac(q);
    const exact: Exact = { c: s.c, pi: 0, rad: s.rad };
    return {
      symbol: "l",
      name: "slant height",
      exact,
      value: exValue(exact),
      lines: [
        "l^2=r^2+h^2",
        `l^2=${fmt(r)}^2+${fmt(h)}^2=${q.toTex()}`,
        `l=${termTex(exact)}${s.rad > 1 || !s.c.isInteger() ? `\\approx ${fmt(exValue(exact))}` : ""}`,
      ],
      triangle: [
        [0, h, 0],
        [0, 0, 0],
        [r, 0, 0],
      ],
    };
  }
  if (kind === "square-pyramid") {
    const { s, h } = d as { s: number; h: number };
    const q = F(h).pow(2).add(F(s).div(2).pow(2));
    const sq = sqrtFrac(q);
    const exact: Exact = { c: sq.c, pi: 0, rad: sq.rad };
    return {
      symbol: "l",
      name: "slant height",
      exact,
      value: exValue(exact),
      lines: [
        "l^2=h^2+\\left(\\tfrac{s}{2}\\right)^2",
        `l^2=${fmt(h)}^2+\\left(\\tfrac{${fmt(s)}}{2}\\right)^2=${q.toTex()}`,
        `l=${termTex(exact)}${sq.rad > 1 || !sq.c.isInteger() ? `\\approx ${fmt(exValue(exact))}` : ""}`,
      ],
      triangle: [
        [0, h, 0],
        [0, 0, 0],
        [0, 0, s / 2],
      ],
    };
  }
  if (kind === "tri-prism") {
    const { a, b } = d as { a: number; b: number };
    const q = F(a).pow(2).add(F(b).pow(2));
    const sq = sqrtFrac(q);
    const exact: Exact = { c: sq.c, pi: 0, rad: sq.rad };
    return {
      symbol: "c",
      name: "hypotenuse",
      exact,
      value: exValue(exact),
      lines: [
        "c^2=a^2+b^2",
        `c^2=${fmt(a)}^2+${fmt(b)}^2=${q.toTex()}`,
        `c=${termTex(exact)}${sq.rad > 1 || !sq.c.isInteger() ? `\\approx ${fmt(exValue(exact))}` : ""}`,
      ],
      triangle: [
        [-a / 2, b, 0],
        [-a / 2, 0, 0],
        [a / 2, 0, 0],
      ],
    };
  }
  return null;
}

function make(
  key: Measure["key"],
  name: string,
  formula: string,
  subst: string,
  exact: ExactSum,
): Measure {
  const combined = combine(exact);
  return { key, name, formula, subst, result: resultTex(combined), exact: combined, value: sumValue(combined) };
}

/** Lateral area, total surface area and volume, exactly. Sphere has no lateral area. */
export function solidMeasures(kind: SolidKind, d: Dims): Measure[] {
  const f = (k: string) => F(d[k] as number);
  const n = (k: string) => fmt(d[k] as number);
  const pi = (c: Frac, rad = 1): Exact => ({ c, pi: 1, rad });
  const rat = (c: Frac): Exact => ({ c, pi: 0, rad: 1 });
  switch (kind) {
    case "cylinder": {
      const r = f("r");
      const h = f("h");
      return [
        make("lateral", "Lateral area", "L=2\\pi r h", `=2\\pi(${n("r")})(${n("h")})`, [pi(r.mul(h).mul(2))]),
        make(
          "total",
          "Total surface area",
          "S=2\\pi r h+2\\pi r^2",
          `=2\\pi(${n("r")})(${n("h")})+2\\pi(${n("r")})^2`,
          [pi(r.mul(h).mul(2)), pi(r.pow(2).mul(2))],
        ),
        make("volume", "Volume", "V=\\pi r^2 h", `=\\pi(${n("r")})^2(${n("h")})`, [pi(r.pow(2).mul(h))]),
      ];
    }
    case "cone": {
      const r = f("r");
      const h = f("h");
      const s = slantInfo("cone", d)!;
      const l = s.exact;
      const lTex = termTex(l);
      const lat: Exact = { c: r.mul(l.c), pi: 1, rad: l.rad };
      return [
        make("lateral", "Lateral area", "L=\\pi r l", `=\\pi(${n("r")})\\left(${lTex}\\right)`, [lat]),
        make(
          "total",
          "Total surface area",
          "S=\\pi r l+\\pi r^2",
          `=\\pi(${n("r")})\\left(${lTex}\\right)+\\pi(${n("r")})^2`,
          [lat, pi(r.pow(2))],
        ),
        make("volume", "Volume", "V=\\tfrac13\\pi r^2 h", `=\\tfrac13\\pi(${n("r")})^2(${n("h")})`, [
          pi(r.pow(2).mul(h).div(3)),
        ]),
      ];
    }
    case "sphere": {
      const r = f("r");
      return [
        make("total", "Surface area", "S=4\\pi r^2", `=4\\pi(${n("r")})^2`, [pi(r.pow(2).mul(4))]),
        make("volume", "Volume", "V=\\tfrac43\\pi r^3", `=\\tfrac43\\pi(${n("r")})^3`, [pi(r.pow(3).mul(4).div(3))]),
      ];
    }
    case "hemisphere": {
      const r = f("r");
      return [
        make("lateral", "Curved surface area", "L=2\\pi r^2", `=2\\pi(${n("r")})^2`, [pi(r.pow(2).mul(2))]),
        make(
          "total",
          "Total surface area",
          "S=2\\pi r^2+\\pi r^2=3\\pi r^2",
          `=3\\pi(${n("r")})^2`,
          [pi(r.pow(2).mul(3))],
        ),
        make("volume", "Volume", "V=\\tfrac23\\pi r^3", `=\\tfrac23\\pi(${n("r")})^3`, [pi(r.pow(3).mul(2).div(3))]),
      ];
    }
    case "rect-prism": {
      const l = f("l");
      const w = f("w");
      const h = f("h");
      return [
        make("lateral", "Lateral area", "L=2h(\\ell+w)", `=2(${n("h")})(${n("l")}+${n("w")})`, [rat(h.mul(l.add(w)).mul(2))]),
        make(
          "total",
          "Total surface area",
          "S=2(\\ell w+\\ell h+w h)",
          `=2\\left((${n("l")})(${n("w")})+(${n("l")})(${n("h")})+(${n("w")})(${n("h")})\\right)`,
          [rat(l.mul(w).add(l.mul(h)).add(w.mul(h)).mul(2))],
        ),
        make("volume", "Volume", "V=\\ell w h", `=(${n("l")})(${n("w")})(${n("h")})`, [rat(l.mul(w).mul(h))]),
      ];
    }
    case "tri-prism": {
      const a = f("a");
      const b = f("b");
      const h = f("h");
      const c = slantInfo("tri-prism", d)!.exact;
      const cTex = termTex(c);
      const perim: ExactSum = [rat(a.add(b)), { c: c.c, pi: 0, rad: c.rad }];
      const lateral: ExactSum = perim.map((t) => ({ ...t, c: t.c.mul(h) }));
      return [
        make("lateral", "Lateral area", "L=(a+b+c)h", `=(${n("a")}+${n("b")}+${cTex})(${n("h")})`, lateral),
        make(
          "total",
          "Total surface area",
          "S=ab+(a+b+c)h",
          `=(${n("a")})(${n("b")})+(${n("a")}+${n("b")}+${cTex})(${n("h")})`,
          [rat(a.mul(b)), ...lateral],
        ),
        make("volume", "Volume", "V=\\tfrac12 a b h", `=\\tfrac12(${n("a")})(${n("b")})(${n("h")})`, [
          rat(a.mul(b).mul(h).div(2)),
        ]),
      ];
    }
    case "square-pyramid": {
      const s = f("s");
      const h = f("h");
      const l = slantInfo("square-pyramid", d)!.exact;
      const lTex = termTex(l);
      const lat: Exact = { c: s.mul(l.c).mul(2), pi: 0, rad: l.rad };
      return [
        make("lateral", "Lateral area", "L=\\tfrac12(4s)\\,l=2sl", `=2(${n("s")})\\left(${lTex}\\right)`, [lat]),
        make(
          "total",
          "Total surface area",
          "S=s^2+2sl",
          `=(${n("s")})^2+2(${n("s")})\\left(${lTex}\\right)`,
          [rat(s.pow(2)), lat],
        ),
        make("volume", "Volume", "V=\\tfrac13 s^2 h", `=\\tfrac13(${n("s")})^2(${n("h")})`, [rat(s.pow(2).mul(h).div(3))]),
      ];
    }
  }
}

/* ---------------------------------------------------------------- extents */

export function solidHeight(kind: SolidKind, d: Dims): number {
  switch (kind) {
    case "sphere":
      return 2 * (d.r as number);
    case "hemisphere":
      return d.r as number;
    case "tri-prism":
      return d.b as number;
    default:
      return d.h as number;
  }
}

/** Largest bounding-box side, used to scale the 3-D scene. */
export function solidExtent(kind: SolidKind, d: Dims): number {
  switch (kind) {
    case "cylinder":
    case "cone":
      return Math.max(2 * (d.r as number), d.h as number);
    case "sphere":
      return 2 * (d.r as number);
    case "hemisphere":
      return 2 * (d.r as number);
    case "rect-prism":
      return Math.max(d.l as number, d.w as number, d.h as number);
    case "tri-prism":
      return Math.max(d.a as number, d.b as number, d.h as number);
    case "square-pyramid":
      return Math.max(d.s as number, d.h as number);
  }
}

export interface DimMarker {
  key: string;
  a: Vec3;
  b: Vec3;
  /** Drawn dashed when the segment is inside the solid. */
  dashed?: boolean;
}

/** Line segments that show each dimension on the figure. */
export function dimensionMarkers(kind: SolidKind, d: Dims): DimMarker[] {
  switch (kind) {
    case "cylinder": {
      const { r, h } = d as { r: number; h: number };
      return [
        { key: "r", a: [0, h, 0], b: [r, h, 0] },
        { key: "h", a: [r, 0, 0], b: [r, h, 0] },
      ];
    }
    case "cone": {
      const { r, h } = d as { r: number; h: number };
      return [
        { key: "r", a: [0, 0, 0], b: [r, 0, 0] },
        { key: "h", a: [0, 0, 0], b: [0, h, 0], dashed: true },
      ];
    }
    case "sphere": {
      const { r } = d as { r: number };
      return [{ key: "r", a: [0, r, 0], b: [r, r, 0] }];
    }
    case "hemisphere": {
      const { r } = d as { r: number };
      return [{ key: "r", a: [0, 0, 0], b: [r, 0, 0] }];
    }
    case "rect-prism": {
      const { l, w, h } = d as { l: number; w: number; h: number };
      return [
        { key: "l", a: [-l / 2, 0, w / 2], b: [l / 2, 0, w / 2] },
        { key: "w", a: [l / 2, 0, -w / 2], b: [l / 2, 0, w / 2] },
        { key: "h", a: [l / 2, 0, w / 2], b: [l / 2, h, w / 2] },
      ];
    }
    case "tri-prism": {
      const { a, b, h } = d as { a: number; b: number; h: number };
      return [
        { key: "a", a: [-a / 2, 0, h / 2], b: [a / 2, 0, h / 2] },
        { key: "b", a: [-a / 2, 0, h / 2], b: [-a / 2, b, h / 2] },
        { key: "h", a: [a / 2, 0, -h / 2], b: [a / 2, 0, h / 2] },
      ];
    }
    case "square-pyramid": {
      const { s, h } = d as { s: number; h: number };
      return [
        { key: "s", a: [-s / 2, 0, s / 2], b: [s / 2, 0, s / 2] },
        { key: "h", a: [0, 0, 0], b: [0, h, 0], dashed: true },
      ];
    }
  }
}

/* ---------------------------------------------------------------- vector helpers */

const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross3 = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const scale3 = (a: Vec3, k: number): Vec3 => [a[0] * k, a[1] * k, a[2] * k];
const add3 = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const len3 = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
const unit3 = (a: Vec3): Vec3 => scale3(a, 1 / len3(a));

/* ---------------------------------------------------------------- meshes */

export interface MeshFace {
  /** Vertex indices in ring order (a planar convex polygon). */
  v: number[];
  tag: string;
}
export interface SolidMesh {
  vertices: Vec3[];
  faces: MeshFace[];
}

export const CURVED_SEGMENTS = 96;

/**
 * Convex mesh of a solid. Round solids (cylinder, cone) use a 96-gon; sphere
 * and hemisphere have no mesh (they are sliced analytically).
 */
export function solidMesh(kind: SolidKind, d: Dims, seg = CURVED_SEGMENTS): SolidMesh | null {
  switch (kind) {
    case "rect-prism": {
      const { l, w, h } = d as { l: number; w: number; h: number };
      const x = l / 2;
      const z = w / 2;
      const vertices: Vec3[] = [
        [-x, 0, -z],
        [x, 0, -z],
        [x, 0, z],
        [-x, 0, z],
        [-x, h, -z],
        [x, h, -z],
        [x, h, z],
        [-x, h, z],
      ];
      return {
        vertices,
        faces: [
          { v: [0, 1, 2, 3], tag: "base" },
          { v: [4, 5, 6, 7], tag: "top" },
          { v: [0, 1, 5, 4], tag: "side" },
          { v: [1, 2, 6, 5], tag: "side" },
          { v: [2, 3, 7, 6], tag: "side" },
          { v: [3, 0, 4, 7], tag: "side" },
        ],
      };
    }
    case "tri-prism": {
      const { a, b, h } = d as { a: number; b: number; h: number };
      const z = h / 2;
      const vertices: Vec3[] = [
        [-a / 2, 0, z],
        [a / 2, 0, z],
        [-a / 2, b, z],
        [-a / 2, 0, -z],
        [a / 2, 0, -z],
        [-a / 2, b, -z],
      ];
      return {
        vertices,
        faces: [
          { v: [0, 1, 2], tag: "end" },
          { v: [3, 4, 5], tag: "end" },
          { v: [0, 1, 4, 3], tag: "base" },
          { v: [0, 2, 5, 3], tag: "side" },
          { v: [1, 2, 5, 4], tag: "side" },
        ],
      };
    }
    case "square-pyramid": {
      const { s, h } = d as { s: number; h: number };
      const x = s / 2;
      const vertices: Vec3[] = [
        [-x, 0, -x],
        [x, 0, -x],
        [x, 0, x],
        [-x, 0, x],
        [0, h, 0],
      ];
      return {
        vertices,
        faces: [
          { v: [0, 1, 2, 3], tag: "base" },
          { v: [0, 1, 4], tag: "side" },
          { v: [1, 2, 4], tag: "side" },
          { v: [2, 3, 4], tag: "side" },
          { v: [3, 0, 4], tag: "side" },
        ],
      };
    }
    case "cylinder": {
      const { r, h } = d as { r: number; h: number };
      const vertices: Vec3[] = [];
      for (let i = 0; i < seg; i++) {
        const t = (2 * PI * i) / seg;
        vertices.push([r * Math.cos(t), 0, r * Math.sin(t)]);
      }
      for (let i = 0; i < seg; i++) {
        const t = (2 * PI * i) / seg;
        vertices.push([r * Math.cos(t), h, r * Math.sin(t)]);
      }
      const faces: MeshFace[] = [
        { v: Array.from({ length: seg }, (_, i) => i), tag: "base" },
        { v: Array.from({ length: seg }, (_, i) => seg + i), tag: "top" },
      ];
      for (let i = 0; i < seg; i++) {
        const j = (i + 1) % seg;
        faces.push({ v: [i, j, seg + j, seg + i], tag: "side" });
      }
      return { vertices, faces };
    }
    case "cone": {
      const { r, h } = d as { r: number; h: number };
      const vertices: Vec3[] = [];
      for (let i = 0; i < seg; i++) {
        const t = (2 * PI * i) / seg;
        vertices.push([r * Math.cos(t), 0, r * Math.sin(t)]);
      }
      vertices.push([0, h, 0]);
      const faces: MeshFace[] = [{ v: Array.from({ length: seg }, (_, i) => i), tag: "base" }];
      for (let i = 0; i < seg; i++) faces.push({ v: [i, (i + 1) % seg, seg], tag: "side" });
      return { vertices, faces };
    }
    default:
      return null;
  }
}

/* ---------------------------------------------------------------- planes */

export interface PlaneSpec {
  /** Angle between the plane's normal and the vertical axis: 0 = horizontal, 90 = vertical. */
  tiltDeg: number;
  /** Direction the normal leans toward, around the vertical axis. */
  azimuthDeg: number;
  /** Signed distance of the plane from the origin along its normal. */
  offset: number;
}

export type Orientation = "horizontal" | "vertical" | "angled";

export function orientationOf(tiltDeg: number): Orientation {
  if (tiltDeg < 1e-6) return "horizontal";
  if (tiltDeg > 90 - 1e-6) return "vertical";
  return "angled";
}

const rad = (deg: number) => (deg * PI) / 180;

export function planeNormal(tiltDeg: number, azimuthDeg: number): Vec3 {
  const t = rad(tiltDeg);
  const a = rad(azimuthDeg);
  const n: Vec3 = [Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)];
  // Clean up float noise so horizontal/vertical planes are exact.
  return n.map((x) => (Math.abs(x) < 1e-12 ? 0 : x)) as Vec3;
}

/** Orthonormal basis (u, v) of the plane with normal n; v points up when possible. */
export function planeBasis(n: Vec3): { u: Vec3; v: Vec3 } {
  if (Math.abs(n[1]) > 1 - 1e-9) return { u: [1, 0, 0], v: cross3([1, 0, 0], n) };
  const u = unit3(cross3(n, [0, 1, 0]));
  return { u, v: cross3(u, n) };
}

/** Smallest and largest n·p over the solid, i.e. the offsets for which the plane meets it. */
export function planeRange(kind: SolidKind, d: Dims, n: Vec3): [number, number] {
  const nxz = Math.hypot(n[0], n[2]);
  const ny = n[1];
  switch (kind) {
    case "cylinder": {
      const { r, h } = d as { r: number; h: number };
      return [Math.min(0, ny * h) - r * nxz, Math.max(0, ny * h) + r * nxz];
    }
    case "cone": {
      const { r, h } = d as { r: number; h: number };
      return [Math.min(-r * nxz, ny * h), Math.max(r * nxz, ny * h)];
    }
    case "sphere": {
      const { r } = d as { r: number };
      return [ny * r - r, ny * r + r];
    }
    case "hemisphere": {
      const { r } = d as { r: number };
      return ny >= 0 ? [-r * nxz, r] : [-r, r * nxz];
    }
    default: {
      const mesh = solidMesh(kind, d)!;
      let lo = Infinity;
      let hi = -Infinity;
      for (const p of mesh.vertices) {
        const v = dot(n, p);
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      return [lo, hi];
    }
  }
}

/** Plane for position fraction t in [0, 1] across the solid. */
export function planeAt(kind: SolidKind, d: Dims, tiltDeg: number, azimuthDeg: number, t: number): PlaneSpec {
  const n = planeNormal(tiltDeg, azimuthDeg);
  const [lo, hi] = planeRange(kind, d, n);
  const clamped = Math.min(1, Math.max(0, t));
  return { tiltDeg, azimuthDeg, offset: lo + clamped * (hi - lo) };
}

/* ---------------------------------------------------------------- polygon helpers */

export function polygonArea(p: readonly Vec2[]): number {
  let s = 0;
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i]!;
    const [x2, y2] = p[(i + 1) % p.length]!;
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

/** Remove duplicate and collinear vertices of a convex polygon. */
export function simplifyPolygon(p: readonly Vec2[], relTol = 1e-9): Vec2[] {
  const pts = [...p];
  let changed = true;
  while (changed && pts.length > 2) {
    changed = false;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i + pts.length - 1) % pts.length]!;
      const b = pts[i]!;
      const c = pts[(i + 1) % pts.length]!;
      const ab: Vec2 = [b[0] - a[0], b[1] - a[1]];
      const bc: Vec2 = [c[0] - b[0], c[1] - b[1]];
      const lab = Math.hypot(...ab);
      const lbc = Math.hypot(...bc);
      const cr = Math.abs(ab[0] * bc[1] - ab[1] * bc[0]);
      if (lab < 1e-9 || lbc < 1e-9 || cr <= relTol * lab * lbc) {
        pts.splice(i, 1);
        changed = true;
        break;
      }
    }
  }
  return pts;
}

/** Name a convex polygon by its sides and angles. */
export function classifyPolygon(poly: readonly Vec2[]): string {
  const n = poly.length;
  if (n < 3) return n === 2 ? "a line segment" : "a single point";
  const edges: Vec2[] = poly.map((p, i) => {
    const q = poly[(i + 1) % n]!;
    return [q[0] - p[0], q[1] - p[1]];
  });
  const lens = edges.map((e) => Math.hypot(e[0], e[1]));
  const perim = lens.reduce((a, b) => a + b, 0);
  const tol = 1e-7 * perim;
  const eq = (a: number, b: number) => Math.abs(a - b) <= tol;
  const parallel = (a: Vec2, b: Vec2) =>
    Math.abs(a[0] * b[1] - a[1] * b[0]) <= 1e-7 * Math.hypot(...a) * Math.hypot(...b);
  const perp = (a: Vec2, b: Vec2) => Math.abs(a[0] * b[0] + a[1] * b[1]) <= 1e-7 * Math.hypot(...a) * Math.hypot(...b);

  if (n === 3) {
    const s = [...lens].sort((x, y) => x - y) as [number, number, number];
    const isoceles = eq(s[0], s[1]) || eq(s[1], s[2]);
    if (eq(s[0], s[2])) return "equilateral triangle";
    const right = Math.abs(s[0] * s[0] + s[1] * s[1] - s[2] * s[2]) <= 1e-7 * s[2] * s[2];
    if (right && isoceles) return "isosceles right triangle";
    if (right) return "right triangle";
    if (isoceles) return "isosceles triangle";
    return "scalene triangle";
  }
  if (n === 4) {
    const p02 = parallel(edges[0]!, edges[2]!);
    const p13 = parallel(edges[1]!, edges[3]!);
    if (p02 && p13) {
      const right = perp(edges[0]!, edges[1]!);
      const rhombus = eq(lens[0]!, lens[1]!);
      if (right && rhombus) return "square";
      if (right) return "rectangle";
      if (rhombus) return "rhombus";
      return "parallelogram";
    }
    if (p02 || p13) {
      const legs = p02 ? [lens[1]!, lens[3]!] : [lens[0]!, lens[2]!];
      return eq(legs[0]!, legs[1]!) ? "isosceles trapezoid" : "trapezoid";
    }
    return "quadrilateral";
  }
  const regular =
    lens.every((l) => eq(l, lens[0]!)) &&
    edges.every((e, i) => {
      const f = edges[(i + 1) % n]!;
      const cosA = (e[0] * f[0] + e[1] * f[1]) / (Math.hypot(...e) * Math.hypot(...f));
      return Math.abs(cosA - Math.cos((2 * PI) / n)) < 1e-6;
    });
  const names: Record<number, string> = { 5: "pentagon", 6: "hexagon", 7: "heptagon", 8: "octagon" };
  const base = names[n] ?? `${n}-sided polygon`;
  return regular ? `regular ${base}` : base;
}

/* ---------------------------------------------------------------- slicing */

export interface Section {
  /** "point" and "segment" are degenerate; "touch" means the plane only grazes the solid. */
  shape: "polygon" | "curved" | "segment" | "point" | "touch";
  name: string;
  /** Ordered boundary in 3-D scene coordinates. */
  points3: Vec3[];
  /** The same boundary in the plane's own (u, v) coordinates. */
  points2: Vec2[];
  area: number;
  /** LaTeX lines that compute the area (general formula, substitution, result). */
  areaLines: string[];
  /** True when areaLines come from an exact formula rather than the polygon. */
  exactArea: boolean;
  normal: Vec3;
  basis: { u: Vec3; v: Vec3 };
}

interface RawSlice {
  points: Vec3[];
  tags: Set<string>;
}

const EPS = 1e-9;

/** Intersect a convex mesh with the plane n·p = offset. */
export function sliceMesh(mesh: SolidMesh, n: Vec3, offset: number): RawSlice {
  const pts: Vec3[] = [];
  const tags = new Set<string>();
  const push = (arr: Vec3[], p: Vec3) => {
    if (!arr.some((q) => Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]) + Math.abs(q[2] - p[2]) < 1e-7)) arr.push(p);
  };
  const dist = mesh.vertices.map((p) => {
    const x = dot(n, p) - offset;
    return Math.abs(x) < EPS ? 0 : x;
  });
  for (const face of mesh.faces) {
    const fp: Vec3[] = [];
    const m = face.v.length;
    for (let i = 0; i < m; i++) {
      const i0 = face.v[i]!;
      const i1 = face.v[(i + 1) % m]!;
      const d0 = dist[i0]!;
      const d1 = dist[i1]!;
      if (d0 === 0) push(fp, mesh.vertices[i0]!);
      if (d0 * d1 < 0) {
        const t = d0 / (d0 - d1);
        const a = mesh.vertices[i0]!;
        const b = mesh.vertices[i1]!;
        push(fp, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])]);
      }
    }
    if (fp.length >= 2) {
      let far = 0;
      for (const p of fp) for (const q of fp) far = Math.max(far, len3([p[0] - q[0], p[1] - q[1], p[2] - q[2]]));
      if (far > 1e-7) tags.add(face.tag);
    }
    for (const p of fp) push(pts, p);
  }
  return { points: pts, tags };
}

function to2(points: Vec3[], u: Vec3, v: Vec3): Vec2[] {
  return points.map((p) => [dot(p, u), dot(p, v)]);
}

/** Order coplanar points of a convex region counter-clockwise around their centroid. */
function orderConvex(points: Vec3[], u: Vec3, v: Vec3): { p3: Vec3[]; p2: Vec2[] } {
  const p2 = to2(points, u, v);
  const cx = p2.reduce((a, p) => a + p[0], 0) / p2.length;
  const cy = p2.reduce((a, p) => a + p[1], 0) / p2.length;
  const idx = p2.map((_, i) => i).sort((i, j) => Math.atan2(p2[i]![1] - cy, p2[i]![0] - cx) - Math.atan2(p2[j]![1] - cy, p2[j]![0] - cx));
  return { p3: idx.map((i) => points[i]!), p2: idx.map((i) => p2[i]!) };
}

function circlePoints(center: Vec3, radius: number, u: Vec3, v: Vec3, count = 128): Vec3[] {
  return Array.from({ length: count }, (_, i) => {
    const t = (2 * PI * i) / count;
    return add3(center, add3(scale3(u, radius * Math.cos(t)), scale3(v, radius * Math.sin(t))));
  });
}

/** Clip a convex polygon (3-D, coplanar) to the half-space y >= 0. */
function clipAboveGround(poly: Vec3[]): Vec3[] {
  const out: Vec3[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]!;
    const b = poly[(i + 1) % poly.length]!;
    const ain = a[1] >= -1e-12;
    const bin = b[1] >= -1e-12;
    if (ain) out.push(a);
    if (ain !== bin) {
      const t = a[1] / (a[1] - b[1]);
      out.push([a[0] + t * (b[0] - a[0]), 0, a[2] + t * (b[2] - a[2])]);
    }
  }
  return out;
}

function degenerate(
  shape: Section["shape"],
  name: string,
  points: Vec3[],
  n: Vec3,
  basis: { u: Vec3; v: Vec3 },
): Section {
  return {
    shape,
    name,
    points3: points,
    points2: to2(points, basis.u, basis.v),
    area: 0,
    areaLines: shape === "touch" ? [] : ["A=0"],
    exactArea: true,
    normal: n,
    basis,
  };
}

const TOUCH_NAME = "a point or line segment (the plane only touches the solid)";

/**
 * The plane section of a solid: boundary, name and area. The area comes from
 * an exact formula when the section is a circle / rectangle / ellipse / etc.
 * whose area has a closed form, and otherwise from the shoelace formula on
 * the section polygon.
 */
export function crossSection(kind: SolidKind, d: Dims, plane: PlaneSpec): Section {
  const n = planeNormal(plane.tiltDeg, plane.azimuthDeg);
  const basis = planeBasis(n);
  const { u, v } = basis;
  const off = plane.offset;
  const horizontal = plane.tiltDeg < 1e-6;
  const vertical = plane.tiltDeg > 90 - 1e-6;
  const [lo, hi] = planeRange(kind, d, n);
  const span = Math.max(1e-9, hi - lo);
  if (off < lo - 1e-9 * span || off > hi + 1e-9 * span) {
    return degenerate("touch", "no cross section (the plane misses the solid)", [], n, basis);
  }
  const finish = (
    shape: Section["shape"],
    name: string,
    p3: Vec3[],
    p2: Vec2[],
    area: number,
    areaLines: string[],
    exactArea: boolean,
  ): Section => ({ shape, name, points3: p3, points2: p2, area, areaLines, exactArea, normal: n, basis });

  const fromPoints = (raw: Vec3[], simplify: boolean) => {
    const ord = orderConvex(raw, u, v);
    if (!simplify) return ord;
    const p2 = simplifyPolygon(ord.p2);
    // Re-map simplified 2-D points back to 3-D.
    const base = scale3(n, off);
    const p3 = p2.map((q) => add3(base, add3(scale3(u, q[0] - dot(base, u)), scale3(v, q[1] - dot(base, v)))));
    return { p3, p2 };
  };

  const numericArea = (p2: Vec2[]) => polygonArea(p2);
  const numericLines = (a: number) => [`A\\approx ${fmt(a)}`];

  /* ---- sphere ---- */
  if (kind === "sphere") {
    const r = d.r as number;
    const dc = off - n[1] * r;
    const rho2 = r * r - dc * dc;
    if (rho2 <= 1e-12 * r * r) return degenerate("point", "a single point (the plane touches the sphere)", [add3([0, r, 0], scale3(n, dc))], n, basis);
    const rho = Math.sqrt(rho2);
    const center = add3([0, r, 0], scale3(n, dc));
    const p3 = circlePoints(center, rho, u, v);
    const area = PI * rho2;
    const rho2tex = `r^2-d^2=${fmt(r)}^2-${fmt(dc)}^2=${fmt(rho2, 4)}`;
    return finish("curved", "circle", p3, to2(p3, u, v), area, [
      `d=${fmt(Math.abs(dc))}\\quad\\text{(distance from the center)}`,
      `\\rho^2=${rho2tex}`,
      `A=\\pi\\rho^2=\\pi(${fmt(rho2, 4)})\\approx ${fmt(area)}`,
    ], true);
  }

  /* ---- hemisphere ---- */
  if (kind === "hemisphere") {
    const r = d.r as number;
    const rho2 = r * r - off * off;
    const center = scale3(n, off);
    if (rho2 <= 1e-12 * r * r) {
      return degenerate("point", "a single point (the plane touches the hemisphere)", [center], n, basis);
    }
    const rho = Math.sqrt(rho2);
    const disc = circlePoints(center, rho, u, v, 256);
    const clipped = horizontal ? disc : clipAboveGround(disc);
    if (clipped.length < 3) return degenerate("segment", "a line segment", clipped, n, basis);
    const ord = orderConvex(clipped, u, v);
    const full = PI * rho2;
    const area = polygonArea(ord.p2);
    const ratio = area / full;
    if (horizontal || ratio > 1 - 2e-3) {
      return finish("curved", "circle", ord.p3, ord.p2, full, [
        `\\rho^2=r^2-${horizontal ? "y" : "d"}^2=${fmt(r)}^2-${fmt(off)}^2=${fmt(rho2, 4)}`,
        `A=\\pi\\rho^2=\\pi(${fmt(rho2, 4)})\\approx ${fmt(full)}`,
      ], true);
    }
    if (Math.abs(ratio - 0.5) < 2e-3) {
      return finish("curved", "semicircle", ord.p3, ord.p2, full / 2, [
        `\\rho^2=r^2-d^2=${fmt(r)}^2-${fmt(off)}^2=${fmt(rho2, 4)}`,
        `A=\\tfrac12\\pi\\rho^2=\\tfrac12\\pi(${fmt(rho2, 4)})\\approx ${fmt(full / 2)}`,
      ], true);
    }
    return finish("curved", "part of a circle (a circular segment, cut off by the flat base)", ord.p3, ord.p2, area, numericLines(area), false);
  }

  /* ---- mesh-based solids ---- */
  const mesh = solidMesh(kind, d)!;
  const slice = sliceMesh(mesh, n, off);
  if (slice.points.length === 0) return degenerate("touch", TOUCH_NAME, [], n, basis);
  if (slice.points.length === 1) {
    const apex = kind === "cone" || kind === "square-pyramid";
    const atApex = apex && Math.abs(slice.points[0]![1] - (d.h as number)) < 1e-6;
    return degenerate("point", atApex ? "a single point (the apex)" : "a single point", slice.points, n, basis);
  }
  if (slice.points.length === 2) {
    return degenerate("segment", "a line segment (the plane touches an edge or slant line)", slice.points, n, basis);
  }

  const round = kind === "cylinder" || kind === "cone";
  const ord = fromPoints(slice.points, !round);
  const p2 = ord.p2;
  const area = numericArea(p2);

  /* polyhedra */
  if (!round) {
    const name = classifyPolygon(p2);
    let exact: string[] | null = null;
    if (horizontal) {
      const y = off;
      if (kind === "rect-prism") {
        const { l, w } = d as { l: number; w: number };
        exact = [`A=\\ell w=(${fmt(l)})(${fmt(w)})=${fmt(l * w)}`];
      } else if (kind === "square-pyramid") {
        const { s, h } = d as { s: number; h: number };
        const side = s * (1 - y / h);
        exact = [
          "s_y=s\\left(1-\\tfrac{y}{h}\\right)",
          `s_y=${fmt(s)}\\left(1-\\tfrac{${fmt(y)}}{${fmt(h)}}\\right)=${fmt(side, 3)}`,
          `A=s_y^2=${fmt(side * side, 3)}\\approx ${fmt(side * side)}`,
        ];
      } else if (kind === "tri-prism") {
        const { a, b, h } = d as { a: number; b: number; h: number };
        const wy = a * (1 - y / b);
        exact = [
          "w_y=a\\left(1-\\tfrac{y}{b}\\right)",
          `w_y=${fmt(a)}\\left(1-\\tfrac{${fmt(y)}}{${fmt(b)}}\\right)=${fmt(wy, 3)}`,
          `A=w_y\\cdot h=(${fmt(wy, 3)})(${fmt(h)})\\approx ${fmt(wy * h)}`,
        ];
      }
    }
    if (exact) return finish("polygon", name, ord.p3, p2, area, exact, true);
    return finish("polygon", name, ord.p3, p2, area, numericLines(area), false);
  }

  /* cylinder */
  if (kind === "cylinder") {
    const { r, h } = d as { r: number; h: number };
    if (horizontal) {
      return finish("curved", "circle", ord.p3, p2, PI * r * r, [
        "A=\\pi r^2",
        `=\\pi(${fmt(r)})^2=${sumTex([{ c: F(r).pow(2), pi: 1, rad: 1 }])}\\approx ${fmt(PI * r * r)}`,
      ], true);
    }
    if (vertical) {
      const dd = Math.abs(off);
      const w = 2 * Math.sqrt(Math.max(0, r * r - dd * dd));
      const nm = Math.abs(w - h) < 1e-9 ? "square" : "rectangle";
      return finish("polygon", nm, ord.p3, p2, w * h, [
        `\\text{width}=2\\sqrt{r^2-d^2}=2\\sqrt{${fmt(r)}^2-${fmt(dd)}^2}=${fmt(w, 3)}`,
        `A=\\text{width}\\cdot h=(${fmt(w, 3)})(${fmt(h)})\\approx ${fmt(w * h)}`,
      ], true);
    }
    const hitsCap = slice.tags.has("top") || slice.tags.has("base");
    if (!hitsCap) {
      const phi = rad(plane.tiltDeg);
      const major = r / Math.cos(phi);
      const a = PI * r * major;
      return finish("curved", "ellipse", ord.p3, p2, a, [
        `\\text{semi-axes: } r=${fmt(r)}\\text{ and }\\dfrac{r}{\\cos ${fmt(plane.tiltDeg, 1)}^\\circ}=${fmt(major, 3)}`,
        `A=\\pi\\,r\\cdot\\dfrac{r}{\\cos\\varphi}=\\pi(${fmt(r)})(${fmt(major, 3)})\\approx ${fmt(a)}`,
      ], true);
    }
    return finish("curved", "part of an ellipse (cut off by a base)", ord.p3, p2, area, numericLines(area), false);
  }

  /* cone */
  const { r, h } = d as { r: number; h: number };
  const apexOnPlane = Math.abs(n[1] * h - off) < 1e-9 * Math.max(1, h);
  if (apexOnPlane) {
    const simp = simplifyPolygon(p2);
    if (simp.length >= 3) {
      const nm = classifyPolygon(simp);
      return finish("polygon", nm, ord.p3, p2, area, numericLines(area), false);
    }
  }
  if (horizontal) {
    const rr = r * (1 - off / h);
    return finish("curved", "circle", ord.p3, p2, PI * rr * rr, [
      "r_y=r\\left(1-\\tfrac{y}{h}\\right)",
      `r_y=${fmt(r)}\\left(1-\\tfrac{${fmt(off)}}{${fmt(h)}}\\right)=${fmt(rr, 3)}`,
      `A=\\pi r_y^2=\\pi(${fmt(rr, 3)})^2\\approx ${fmt(PI * rr * rr)}`,
    ], true);
  }
  const hitsBase = slice.tags.has("base");
  const alpha = Math.atan2(r, h);
  const beta = PI / 2 - rad(plane.tiltDeg);
  const parab = Math.abs(beta - alpha) < rad(0.25);
  const type = parab ? "parabola" : beta > alpha ? "ellipse" : "hyperbola";
  let name: string;
  if (!hitsBase) name = "ellipse";
  else if (type === "ellipse") name = "part of an ellipse (cut off by the base)";
  else if (type === "parabola") name = "parabolic segment (a parabola arc closed by the base)";
  else name = "hyperbolic segment (a hyperbola arc closed by the base)";
  return finish("curved", name, ord.p3, p2, area, numericLines(area), false);
}

/** Names of the section shapes found by scanning planes through the solid. */
export function possibleSections(kind: SolidKind, d: Dims): string[] {
  const names: string[] = [];
  const symmetric = kind === "cylinder" || kind === "cone" || kind === "sphere" || kind === "hemisphere";
  const azimuths = symmetric ? [0] : [0, 20, 45];
  const tilts = [0, 20, 35, 50, 65, 80, 90];
  for (const tilt of tilts) {
    for (const az of tilt === 0 ? [0] : azimuths) {
      for (let i = 1; i < 20; i++) {
        const sec = crossSection(kind, d, planeAt(kind, d, tilt, az, i / 20));
        if (sec.shape === "point" || sec.shape === "segment" || sec.shape === "touch") continue;
        const short = sec.name.replace(/ \(.*\)$/, "");
        if (!names.includes(short)) names.push(short);
      }
    }
  }
  return names;
}

/* ---------------------------------------------------------------- solids of revolution */

export type RevShape = "rectangle" | "triangle" | "semicircle" | "offset-rectangle";
export const REV_SHAPES: readonly RevShape[] = ["rectangle", "triangle", "semicircle", "offset-rectangle"];

export interface RevParams {
  /** Width of the shape measured from the axis (or from the gap), and the radius of the semicircle. */
  r: number;
  /** Height along the axis (unused by the semicircle). */
  h: number;
  /** Distance between the axis and the shape (offset rectangle only). */
  gap: number;
}

export const REV_NAMES: Record<RevShape, { shape: string; solid: string }> = {
  rectangle: { shape: "Rectangle", solid: "cylinder" },
  triangle: { shape: "Right triangle", solid: "cone" },
  semicircle: { shape: "Semicircle", solid: "sphere" },
  "offset-rectangle": { shape: "Rectangle away from the axis", solid: "cylinder with a hole (a washer-shaped solid)" },
};

/** Profile in (distance from axis, height along axis) coordinates; closed, counter-clockwise. */
export function revolutionProfile(shape: RevShape, p: RevParams, arcSteps = 64): Vec2[] {
  switch (shape) {
    case "rectangle":
      return [
        [0, 0],
        [p.r, 0],
        [p.r, p.h],
        [0, p.h],
      ];
    case "triangle":
      return [
        [0, 0],
        [p.r, 0],
        [0, p.h],
      ];
    case "semicircle": {
      const pts: Vec2[] = [];
      for (let i = 0; i <= arcSteps; i++) {
        const t = (PI * i) / arcSteps;
        pts.push([p.r * Math.sin(t), p.r - p.r * Math.cos(t)]);
      }
      return pts;
    }
    case "offset-rectangle":
      return [
        [p.gap, 0],
        [p.gap + p.r, 0],
        [p.gap + p.r, p.h],
        [p.gap, p.h],
      ];
  }
}

export function revolutionHeight(shape: RevShape, p: RevParams): number {
  return shape === "semicircle" ? 2 * p.r : p.h;
}

/** Radii of the disk (inner = 0) or washer at height y along the axis. */
export function revolutionRadii(shape: RevShape, p: RevParams, y: number): { outer: number; inner: number } {
  switch (shape) {
    case "rectangle":
      return { outer: p.r, inner: 0 };
    case "triangle":
      return { outer: p.r * (1 - y / p.h), inner: 0 };
    case "semicircle":
      return { outer: Math.sqrt(Math.max(0, p.r * p.r - (y - p.r) ** 2)), inner: 0 };
    case "offset-rectangle":
      return { outer: p.gap + p.r, inner: p.gap };
  }
}

export interface RevolutionVolume {
  solid: string;
  /** How the slices look, in words. */
  slices: string;
  /** LaTeX radius function(s). */
  radiusTex: string[];
  formula: string;
  subst: string;
  exact: ExactSum;
  value: number;
  result: string;
}

export function revolutionVolume(shape: RevShape, p: RevParams): RevolutionVolume {
  const r = F(p.r);
  const h = F(p.h);
  const g = F(p.gap);
  const n = fmt;
  const base = { solid: REV_NAMES[shape].solid };
  const mk = (
    slices: string,
    radiusTex: string[],
    formula: string,
    subst: string,
    exact: ExactSum,
  ): RevolutionVolume => {
    const c = combine(exact);
    return { ...base, slices, radiusTex, formula, subst, exact: c, value: sumValue(c), result: resultTex(c) };
  };
  switch (shape) {
    case "rectangle":
      return mk(
        "Every slice perpendicular to the axis is a disk of the same radius.",
        ["R(y)=r"],
        "V=\\int_0^{h}\\pi R(y)^2\\,dy=\\pi r^2 h",
        `=\\pi(${n(p.r)})^2(${n(p.h)})`,
        [{ c: r.pow(2).mul(h), pi: 1, rad: 1 }],
      );
    case "triangle":
      return mk(
        "Every slice is a disk whose radius shrinks linearly to 0 at the tip.",
        ["R(y)=r\\left(1-\\tfrac{y}{h}\\right)"],
        "V=\\int_0^{h}\\pi R(y)^2\\,dy=\\tfrac13\\pi r^2 h",
        `=\\tfrac13\\pi(${n(p.r)})^2(${n(p.h)})`,
        [{ c: r.pow(2).mul(h).div(3), pi: 1, rad: 1 }],
      );
    case "semicircle":
      return mk(
        "Every slice is a disk; its radius comes from the circle x² + (y − r)² = r².",
        ["R(y)=\\sqrt{r^2-(y-r)^2}"],
        "V=\\int_0^{2r}\\pi R(y)^2\\,dy=\\tfrac43\\pi r^3",
        `=\\tfrac43\\pi(${n(p.r)})^3`,
        [{ c: r.pow(3).mul(4).div(3), pi: 1, rad: 1 }],
      );
    case "offset-rectangle": {
      const outer = g.add(r);
      return mk(
        "Every slice is a washer (a disk with a hole): outer radius g + r, inner radius g.",
        ["R_{\\text{out}}=g+r", "R_{\\text{in}}=g"],
        "V=\\int_0^{h}\\pi\\left(R_{\\text{out}}^2-R_{\\text{in}}^2\\right)dy=\\pi h\\left((g+r)^2-g^2\\right)",
        `=\\pi(${n(p.h)})\\left((${n(p.gap + p.r)})^2-(${n(p.gap)})^2\\right)`,
        [{ c: h.mul(outer.pow(2).sub(g.pow(2))), pi: 1, rad: 1 }],
      );
    }
  }
}

/** Numeric disk/washer integration of the volume (used to cross-check the formulas). */
export function integrateRevolution(shape: RevShape, p: RevParams, steps = 2000): number {
  const H = revolutionHeight(shape, p);
  const dy = H / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const y = (i + 0.5) * dy;
    const { outer, inner } = revolutionRadii(shape, p, y);
    sum += PI * (outer * outer - inner * inner) * dy;
  }
  return sum;
}
