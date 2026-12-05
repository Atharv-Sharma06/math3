/**
 * Preset relations for the vertical / horizontal line test. Each relation can
 * report every y for a given x and every x for a given y; the function and
 * one-to-one verdicts are computed by scanning those, never hard-coded.
 */

export type RelationId = "parabola" | "sideways" | "circle" | "cubic" | "wavy" | "sqrt" | "abs" | "scatter-fn" | "scatter-rel";

export interface Relation {
  id: RelationId;
  label: string;
  /** description of the relation as LaTeX (or a point list) */
  tex: string;
  ysAt: (x: number) => number[];
  xsAt: (y: number) => number[];
  /** parametric pieces to draw */
  curves: { x: (t: number) => number; y: (t: number) => number; t: [number, number] }[];
  points?: [number, number][];
}

const EPS = 1e-9;
const uniq = (v: number[]) => {
  const out: number[] = [];
  for (const x of v.sort((p, q) => p - q)) if (out.length === 0 || Math.abs(x - out[out.length - 1]!) > 1e-9) out.push(x);
  return out;
};
const fnCurve = (f: (x: number) => number, t: [number, number]) => ({ x: (u: number) => u, y: f, t });

const parabola = { f: (x: number) => x * x - 3 };
const sqrtNeg = (v: number) => (v < -EPS ? [] : v < EPS ? [0] : [-Math.sqrt(v), Math.sqrt(v)]);

/** Real solutions of x³ − 3x = 2y  (the "wavy" cubic y = (x³ − 3x)/2). */
function wavyXs(y: number): number[] {
  // Solve x^3 - 3x - 2y = 0 by scanning for sign changes on [-4, 4].
  const g = (x: number) => x * x * x - 3 * x - 2 * y;
  const out: number[] = [];
  const n = 800;
  let prev = g(-4);
  let px = -4;
  for (let i = 1; i <= n; i++) {
    const x = -4 + (8 * i) / n;
    const v = g(x);
    if (v === 0) out.push(x);
    else if (prev * v < 0) {
      let lo = px;
      let hi = x;
      for (let k = 0; k < 60; k++) {
        const mid = (lo + hi) / 2;
        if (g(lo) * g(mid) <= 0) hi = mid;
        else lo = mid;
      }
      out.push((lo + hi) / 2);
    }
    prev = v;
    px = x;
  }
  // tangent roots (y = ±1): x = ±1 or ∓2
  for (const r of [-2, -1, 1, 2]) if (Math.abs(g(r)) < 1e-9) out.push(r);
  return uniq(out);
}

const SCATTER_FN: [number, number][] = [[-3, 1], [-2, -2], [-1, 2], [0, -1], [1, 3], [2, 2], [3, 0]];
const SCATTER_REL: [number, number][] = [[-3, 1], [-2, -2], [-1, 2], [-1, -1], [1, 3], [2, 0], [3, 2]];

const pointsAtX = (pts: [number, number][], x: number) => pts.filter((p) => Math.abs(p[0] - x) < 1e-9).map((p) => p[1]);
const pointsAtY = (pts: [number, number][], y: number) => pts.filter((p) => Math.abs(p[1] - y) < 1e-9).map((p) => p[0]);

export const RELATIONS: Record<RelationId, Relation> = {
  parabola: {
    id: "parabola",
    label: "Parabola",
    tex: "y = x^2 - 3",
    ysAt: (x) => [parabola.f(x)],
    xsAt: (y) => sqrtNeg(y + 3),
    curves: [fnCurve(parabola.f, [-6, 6])],
  },
  sideways: {
    id: "sideways",
    label: "Sideways parabola",
    tex: "x = y^2 - 3",
    ysAt: (x) => sqrtNeg(x + 3),
    xsAt: (y) => [y * y - 3],
    curves: [{ x: (t) => t * t - 3, y: (t) => t, t: [-6, 6] }],
  },
  circle: {
    id: "circle",
    label: "Circle",
    tex: "x^2 + y^2 = 9",
    ysAt: (x) => sqrtNeg(9 - x * x),
    xsAt: (y) => sqrtNeg(9 - y * y),
    curves: [{ x: (t) => 3 * Math.cos(t), y: (t) => 3 * Math.sin(t), t: [0, 2 * Math.PI] }],
  },
  cubic: {
    id: "cubic",
    label: "Cubic",
    tex: "y = \\frac{x^3}{4}",
    ysAt: (x) => [(x * x * x) / 4],
    xsAt: (y) => [Math.cbrt(4 * y)],
    curves: [fnCurve((x) => (x * x * x) / 4, [-6, 6])],
  },
  wavy: {
    id: "wavy",
    label: "Cubic with turns",
    tex: "y = \\frac{x^3 - 3x}{2}",
    ysAt: (x) => [(x * x * x - 3 * x) / 2],
    xsAt: wavyXs,
    curves: [fnCurve((x) => (x * x * x - 3 * x) / 2, [-4, 4])],
  },
  sqrt: {
    id: "sqrt",
    label: "Square root",
    tex: "y = \\sqrt{x + 3}",
    ysAt: (x) => (x >= -3 - EPS ? [Math.sqrt(Math.max(0, x + 3))] : []),
    xsAt: (y) => (y >= -EPS ? [y * y - 3] : []),
    curves: [fnCurve((x) => (x >= -3 ? Math.sqrt(x + 3) : NaN), [-3, 6])],
  },
  abs: {
    id: "abs",
    label: "Absolute value",
    tex: "y = |x| - 2",
    ysAt: (x) => [Math.abs(x) - 2],
    xsAt: (y) => (y + 2 < -EPS ? [] : y + 2 < EPS ? [0] : [-(y + 2), y + 2]),
    curves: [fnCurve((x) => Math.abs(x) - 2, [-6, 6])],
  },
  "scatter-fn": {
    id: "scatter-fn",
    label: "Scatter plot A",
    tex: "\\{" + SCATTER_FN.map((p) => `(${p[0]}, ${p[1]})`).join(", ") + "\\}",
    ysAt: (x) => pointsAtX(SCATTER_FN, x),
    xsAt: (y) => pointsAtY(SCATTER_FN, y),
    curves: [],
    points: SCATTER_FN,
  },
  "scatter-rel": {
    id: "scatter-rel",
    label: "Scatter plot B",
    tex: "\\{" + SCATTER_REL.map((p) => `(${p[0]}, ${p[1]})`).join(", ") + "\\}",
    ysAt: (x) => pointsAtX(SCATTER_REL, x),
    xsAt: (y) => pointsAtY(SCATTER_REL, y),
    curves: [],
    points: SCATTER_REL,
  },
};

export const RELATION_IDS = Object.keys(RELATIONS) as RelationId[];

export type TestDirection = "vertical" | "horizontal";

/** Intersections of the test line at `c` with the relation. */
export function hits(rel: Relation, dir: TestDirection, c: number): [number, number][] {
  return dir === "vertical" ? uniq(rel.ysAt(c)).map((y) => [c, y] as [number, number]) : uniq(rel.xsAt(c)).map((x) => [x, c] as [number, number]);
}

export interface Verdict {
  isFunction: boolean;
  /** a function that also passes the horizontal line test */
  oneToOne: boolean;
  /** x where a vertical line hits more than once, if any */
  verticalWitness: { x: number; ys: number[] } | null;
  /** y where a horizontal line hits more than once, if any */
  horizontalWitness: { y: number; xs: number[] } | null;
}

/** Scan the window (and every plotted point) to decide function / one-to-one. */
export function verdict(rel: Relation, window: [number, number] = [-6, 6]): Verdict {
  const cands = new Set<number>();
  const [lo, hi] = window;
  for (let v = lo; v <= hi + 1e-9; v += 0.05) cands.add(Math.round(v * 1000) / 1000);
  for (const p of rel.points ?? []) {
    cands.add(p[0]);
    cands.add(p[1]);
  }
  let verticalWitness: Verdict["verticalWitness"] = null;
  let horizontalWitness: Verdict["horizontalWitness"] = null;
  for (const c of [...cands].sort((p, q) => p - q)) {
    const ys = uniq(rel.ysAt(c));
    if (!verticalWitness && ys.length > 1) verticalWitness = { x: c, ys };
    const xs = uniq(rel.xsAt(c));
    if (!horizontalWitness && xs.length > 1) horizontalWitness = { y: c, xs };
  }
  const isFunction = verticalWitness === null;
  return { isFunction, oneToOne: isFunction && horizontalWitness === null, verticalWitness, horizontalWitness };
}

export const snap = (v: number, step = 0.5) => Math.round(v / step) * step;
