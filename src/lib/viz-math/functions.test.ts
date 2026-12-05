import { describe, expect, it } from "vitest";
import { DEFAULT_PARAMS, compileExpr, findIntersections, findRoots, panView, stripDefinition, viewBounds, zoomView, DEFAULT_VIEW } from "./functions";

describe("compileExpr", () => {
  it("compiles expressions and detects free parameters", () => {
    const c = compileExpr("a(x-h)^2+k", () => ({ ...DEFAULT_PARAMS, a: 2, h: 1, k: -3 }));
    expect(c.ok).toBe(true);
    if (!c.ok) return;
    expect(c.params).toEqual(["a", "h", "k"]);
    expect(c.fn(3)).toBe(5);
  });
  it("reads parameter values live", () => {
    const p = { ...DEFAULT_PARAMS };
    const c = compileExpr("a*x+b", () => p);
    if (!c.ok) throw new Error("expected ok");
    p.a = 3;
    p.b = 1;
    expect(c.fn(2)).toBe(7);
  });
  it("strips y= and f(x)= prefixes", () => {
    expect(stripDefinition("y = 2x+1")).toBe("2x+1");
    expect(stripDefinition("f(x)=x^2")).toBe("x^2");
    const c = compileExpr("y=x^2", () => DEFAULT_PARAMS);
    expect(c.ok && c.fn(3)).toBe(9);
  });
  it("reports errors and empties", () => {
    const e = compileExpr("2x +* 3", () => DEFAULT_PARAMS);
    expect(e.ok).toBe(false);
    const empty = compileExpr("  ", () => DEFAULT_PARAMS);
    expect(!empty.ok && empty.empty).toBe(true);
    const bad = compileExpr("z+1", () => DEFAULT_PARAMS);
    expect(bad.ok).toBe(false);
    const vert = compileExpr("x=3", () => DEFAULT_PARAMS);
    expect(!vert.ok && vert.error).toMatch(/y in terms of x/);
  });
  it("returns NaN outside the domain", () => {
    const c = compileExpr("sqrt(x)", () => DEFAULT_PARAMS);
    if (!c.ok) throw new Error("expected ok");
    expect(Number.isNaN(c.fn(-4))).toBe(true);
    expect(c.fn(16)).toBe(4);
  });
});

describe("findRoots", () => {
  it("finds the zeros of a quadratic", () => {
    const r = findRoots((x) => x * x - 4, -10, 10);
    expect(r).toHaveLength(2);
    expect(r[0]).toBeCloseTo(-2, 8);
    expect(r[1]).toBeCloseTo(2, 8);
  });
  it("finds a double root (touching the axis)", () => {
    const r = findRoots((x) => (x - 1) ** 2, -5, 5);
    expect(r).toHaveLength(1);
    expect(r[0]).toBeCloseTo(1, 4);
  });
  it("finds a root exactly at 0 and cubic roots", () => {
    const r = findRoots((x) => x * (x - 2) * (x + 3), -10, 10);
    expect(r.map((v) => Math.round(v * 1e6) / 1e6)).toEqual([-3, 0, 2]);
  });
  it("does not report a vertical asymptote as a root", () => {
    expect(findRoots((x) => 1 / x, -5, 5)).toEqual([]);
    expect(findRoots((x) => 1 / (x - 1) + 0.5, -5, 5)[0]).toBeCloseTo(-1, 6);
  });
  it("returns nothing for functions with no zeros or all-NaN", () => {
    expect(findRoots((x) => x * x + 1, -10, 10)).toEqual([]);
    expect(findRoots(() => NaN, -10, 10)).toEqual([]);
    expect(findRoots((x) => Math.sqrt(x) - 1, -4, 4)[0]).toBeCloseTo(1, 8);
  });
  it("finds intersections", () => {
    const r = findIntersections((x) => x * x - 4, (x) => x + 2, -10, 10);
    expect(r[0]).toBeCloseTo(-2, 8);
    expect(r[1]).toBeCloseTo(3, 8);
  });
  it("finds tangent intersections", () => {
    const r = findIntersections((x) => x * x, (x) => 2 * x - 1, -5, 5);
    expect(r).toHaveLength(1);
    expect(r[0]).toBeCloseTo(1, 4);
  });
});

describe("view", () => {
  it("keeps the anchor fixed when zooming", () => {
    const v = zoomView(DEFAULT_VIEW, 0.5, 4, 2);
    const before = viewBounds(DEFAULT_VIEW);
    const after = viewBounds(v);
    const fracBefore = (4 - before.x[0]) / (before.x[1] - before.x[0]);
    const fracAfter = (4 - after.x[0]) / (after.x[1] - after.x[0]);
    expect(fracAfter).toBeCloseTo(fracBefore, 10);
    const gb = (2 - before.y[0]) / (before.y[1] - before.y[0]);
    const ga = (2 - after.y[0]) / (after.y[1] - after.y[0]);
    expect(ga).toBeCloseTo(gb, 10);
    expect(v.w).toBe(10);
  });
  it("clamps zoom and pans", () => {
    expect(zoomView({ cx: 0, cy: 0, w: 0.3 }, 0.1).w).toBe(0.25);
    expect(zoomView({ cx: 0, cy: 0, w: 1500 }, 10).w).toBe(2000);
    expect(panView(DEFAULT_VIEW, 3, -2)).toMatchObject({ cx: 3, cy: -2, w: 20 });
  });
});
