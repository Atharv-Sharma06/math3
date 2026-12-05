/**
 * Numeric helpers shared by the function visualizations: compiling student
 * expressions with free parameters, root / intersection finding, view windows.
 * Everything here is pure and DOM-free.
 */
import { ParseError, baseScope, parseExpression, toEvalValue, type ParsedExpr } from "@/lib/questions/validate/parse";

export type Fn = (x: number) => number;

/** Free parameters a student can use in the graphing calculator. */
export const PARAM_NAMES = ["a", "b", "c", "h", "k"] as const;
export type ParamName = (typeof PARAM_NAMES)[number];
export type ParamValues = Record<ParamName, number>;

export const DEFAULT_PARAMS: ParamValues = { a: 1, b: 1, c: 1, h: 0, k: 0 };

export type Compiled =
  | { ok: true; fn: Fn; params: ParamName[]; source: string }
  | { ok: false; error: string; empty: boolean };

/** Remove a leading "y =" or "f(x) =" so students can type it either way. */
export function stripDefinition(src: string): string {
  return src.replace(/^\s*(y|f\s*\(\s*x\s*\)|g\s*\(\s*x\s*\)|h\s*\(\s*x\s*\))\s*=(?!=)/i, "").trim();
}

/** Compile an expression in x (and optionally a, b, c, h, k). */
export function compileExpr(src: string, getParams: () => ParamValues): Compiled {
  const body = stripDefinition(src);
  if (body === "") return { ok: false, error: "", empty: true };
  if (/^x\s*=/.test(body)) return { ok: false, error: "Write y in terms of x, for example y = 2x + 1.", empty: false };
  let parsed: ParsedExpr;
  try {
    parsed = parseExpression(body, ["x", ...PARAM_NAMES]);
  } catch (e) {
    return { ok: false, error: e instanceof ParseError ? e.message : "That expression could not be read.", empty: false };
  }
  const params = PARAM_NAMES.filter((p) => parsed.symbols.has(p));
  const scope: Record<string, unknown> = { ...baseScope() };
  const fn: Fn = (x) => {
    try {
      const p = getParams();
      scope.x = x;
      for (const n of PARAM_NAMES) scope[n] = p[n];
      const v = toEvalValue(parsed.code.evaluate(scope));
      return typeof v === "number" ? v : NaN;
    } catch {
      return NaN;
    }
  };
  return { ok: true, fn, params, source: body };
}

/* ------------------------------------------------------------------ */
/* Root finding                                                        */
/* ------------------------------------------------------------------ */

function dedupe(xs: number[], tol: number): number[] {
  const sorted = [...xs].sort((p, q) => p - q);
  const out: number[] = [];
  for (const v of sorted) if (out.length === 0 || Math.abs(v - out[out.length - 1]!) > tol) out.push(v);
  return out;
}

/**
 * All real zeros of f on [a, b]: sign changes (bisection) plus touching zeros
 * (double roots) found by minimizing |f| near sampled local minima. Sign changes
 * across vertical asymptotes are rejected because |f| does not shrink there.
 */
export function findRoots(f: Fn, a: number, b: number, samples = 600): number[] {
  if (!(b > a) || !Number.isFinite(a) || !Number.isFinite(b)) return [];
  const h = (b - a) / samples;
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i <= samples; i++) {
    const x = a + h * i;
    xs.push(x);
    ys.push(f(x));
  }
  let scale = 0;
  for (const y of ys) if (Number.isFinite(y)) scale = Math.max(scale, Math.abs(y));
  if (scale === 0) return [];
  const tol = 1e-7 * Math.max(1, Math.min(scale, 1e3));
  const roots: number[] = [];
  for (let i = 0; i < samples; i++) {
    const y0 = ys[i]!;
    const y1 = ys[i + 1]!;
    if (!Number.isFinite(y0) || !Number.isFinite(y1)) continue;
    if (y0 === 0) {
      roots.push(xs[i]!);
      continue;
    }
    if (y0 * y1 < 0) {
      let lo = xs[i]!;
      let hi = xs[i + 1]!;
      let flo = y0;
      for (let it = 0; it < 70; it++) {
        const mid = (lo + hi) / 2;
        const fm = f(mid);
        if (!Number.isFinite(fm)) break;
        if (fm === 0) {
          lo = hi = mid;
          break;
        }
        if (flo * fm < 0) hi = mid;
        else {
          lo = mid;
          flo = fm;
        }
      }
      const r = (lo + hi) / 2;
      const fr = f(r);
      if (Number.isFinite(fr) && Math.abs(fr) <= Math.max(tol, 1e-6 * Math.max(Math.abs(y0), Math.abs(y1)))) roots.push(r);
    }
  }
  if (Number.isFinite(ys[samples]!) && ys[samples] === 0) roots.push(xs[samples]!);
  // Touching zeros: a local minimum of |f| that nearly reaches 0 without a sign change.
  for (let i = 1; i < samples; i++) {
    const p = ys[i - 1]!;
    const c = ys[i]!;
    const n = ys[i + 1]!;
    if (![p, c, n].every(Number.isFinite)) continue;
    if (c === 0 || p * c < 0 || c * n < 0) continue;
    const ac = Math.abs(c);
    if (ac <= Math.abs(p) && ac <= Math.abs(n) && ac < scale * 0.05) {
      let lo = xs[i - 1]!;
      let hi = xs[i + 1]!;
      const g = (x: number) => Math.abs(f(x));
      const phi = (Math.sqrt(5) - 1) / 2;
      let x1 = hi - phi * (hi - lo);
      let x2 = lo + phi * (hi - lo);
      let g1 = g(x1);
      let g2 = g(x2);
      for (let it = 0; it < 80; it++) {
        if (g1 < g2) {
          hi = x2;
          x2 = x1;
          g2 = g1;
          x1 = hi - phi * (hi - lo);
          g1 = g(x1);
        } else {
          lo = x1;
          x1 = x2;
          g1 = g2;
          x2 = lo + phi * (hi - lo);
          g2 = g(x2);
        }
      }
      const r = (lo + hi) / 2;
      const fr = Math.abs(f(r));
      if (Number.isFinite(fr) && fr < 1e-6 * Math.max(1, scale)) roots.push(r);
    }
  }
  return dedupe(roots, Math.max(1e-6, h * 1e-3)).map((r) => (Math.abs(r) < 1e-9 ? 0 : r));
}

/** x-coordinates where f and g meet on [a, b]. */
export function findIntersections(f: Fn, g: Fn, a: number, b: number, samples = 600): number[] {
  return findRoots((x) => f(x) - g(x), a, b, samples);
}

/* ------------------------------------------------------------------ */
/* View window                                                         */
/* ------------------------------------------------------------------ */

/** Centered view with a fixed aspect so the unit scale is equal on both axes. */
export interface View {
  cx: number;
  cy: number;
  /** width of the window in x units */
  w: number;
}

export const VIEW_ASPECT = 0.75;
export const DEFAULT_VIEW: View = { cx: 0, cy: 0, w: 20 };
export const MIN_VIEW_W = 0.25;
export const MAX_VIEW_W = 2000;

export function viewBounds(v: View): { x: [number, number]; y: [number, number] } {
  const h = v.w * VIEW_ASPECT;
  return { x: [v.cx - v.w / 2, v.cx + v.w / 2], y: [v.cy - h / 2, v.cy + h / 2] };
}

/** Zoom by `factor` (>1 zooms out) keeping the data point (px, py) fixed on screen. */
export function zoomView(v: View, factor: number, px = v.cx, py = v.cy): View {
  const w = Math.min(MAX_VIEW_W, Math.max(MIN_VIEW_W, v.w * factor));
  const k = w / v.w;
  return { w, cx: px + (v.cx - px) * k, cy: py + (v.cy - py) * k };
}

export function panView(v: View, dx: number, dy: number): View {
  return { ...v, cx: v.cx + dx, cy: v.cy + dy };
}

/** Round to a tidy number of significant digits for display. */
export function sig(v: number, digits = 4): number {
  if (!Number.isFinite(v)) return v;
  if (v === 0) return 0;
  const r = Number(v.toPrecision(digits));
  return Object.is(r, -0) ? 0 : r;
}
