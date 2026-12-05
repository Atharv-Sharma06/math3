import { describe, expect, it } from "vitest";
import { checkPoint, lineFromSlopeIntercept, lineFromStandard, lineTex, slopeInterceptTex, solveLineQuadratic, solveLinear, quadraticTex, slopeLineTex } from "./functions-systems";

describe("solveLinear", () => {
  it("exact fraction intersection", () => {
    // y = 0.5x + 1 and y = -2x + 4  ->  2.5x = 3 -> x = 6/5, y = 8/5
    const r = solveLinear(lineFromSlopeIntercept(0.5, 1), lineFromSlopeIntercept(-2, 4));
    expect(r.kind).toBe("one");
    if (r.kind !== "one") return;
    expect(r.x.toString()).toBe("6/5");
    expect(r.y.toString()).toBe("8/5");
    expect(checkPoint(lineFromSlopeIntercept(0.5, 1), r.x, r.y).ok).toBe(true);
    expect(checkPoint(lineFromSlopeIntercept(-2, 4), r.x, r.y).ok).toBe(true);
  });
  it("standard form including vertical lines", () => {
    const r = solveLinear(lineFromStandard(1, 0, 3), lineFromStandard(2, 3, 12));
    expect(r.kind === "one" && `${r.x},${r.y}`).toBe("3,2");
    const r2 = solveLinear(lineFromStandard(2, 3, 6), lineFromStandard(1, -1, 7));
    expect(r2.kind === "one" && `${r2.x},${r2.y}`).toBe("27/5,-8/5");
  });
  it("parallel and coincident", () => {
    expect(solveLinear(lineFromSlopeIntercept(2, 1), lineFromSlopeIntercept(2, -3)).kind).toBe("none");
    expect(solveLinear(lineFromSlopeIntercept(2, 1), lineFromStandard(4, -2, -2)).kind).toBe("infinite");
    expect(solveLinear(lineFromStandard(1, 0, 2), lineFromStandard(2, 0, 4)).kind).toBe("infinite");
    expect(solveLinear(lineFromStandard(1, 0, 2), lineFromStandard(1, 0, 5)).kind).toBe("none");
  });
  it("invalid when 0x + 0y = C", () => {
    expect(solveLinear(lineFromStandard(0, 0, 1), lineFromSlopeIntercept(1, 0)).kind).toBe("invalid");
  });
  it("formats", () => {
    expect(lineTex(lineFromStandard(2, -1, 5))).toBe("2x - y = 5");
    expect(lineTex(lineFromStandard(0, 3, 6))).toBe("3y = 6");
    expect(lineTex(lineFromStandard(-1, -1, 2))).toBe("-x - y = 2");
    expect(slopeInterceptTex(lineFromStandard(2, 3, 6))).toBe("y = -\\frac{2}{3}x + 2");
    expect(slopeInterceptTex(lineFromStandard(1, 0, 3))).toBe("x = 3");
    expect(slopeInterceptTex(lineFromSlopeIntercept(0, -2))).toBe("y = -2");
  });
});

describe("solveLineQuadratic", () => {
  it("two exact points", () => {
    // y = x^2 and y = x + 2 -> x^2 - x - 2 = 0 -> x = -1, 2
    const r = solveLineQuadratic({ a: 1, b: 0, c: 0 }, { m: 1, n: 2 });
    expect(r.count).toBe(2);
    expect(r.discriminant.toString()).toBe("9");
    expect(r.points.map((p) => `${p.exact!.x},${p.exact!.y}`)).toEqual(["-1,1", "2,4"]);
  });
  it("tangent (one point)", () => {
    const r = solveLineQuadratic({ a: 1, b: 0, c: 0 }, { m: 2, n: -1 });
    expect(r.count).toBe(1);
    expect(r.points[0]!.exact!.x.toString()).toBe("1");
    expect(r.points[0]!.y).toBe(1);
  });
  it("no intersection", () => {
    expect(solveLineQuadratic({ a: 1, b: 0, c: 3 }, { m: 0, n: 1 }).count).toBe(0);
  });
  it("irrational intersections have no exact form but are numerically right", () => {
    const r = solveLineQuadratic({ a: 1, b: 0, c: 0 }, { m: 0, n: 2 });
    expect(r.count).toBe(2);
    expect(r.points[0]!.exact).toBeNull();
    expect(r.points[0]!.x).toBeCloseTo(-Math.SQRT2, 10);
    expect(r.points[1]!.y).toBeCloseTo(2, 10);
  });
  it("fractional roots stay exact", () => {
    // 2x^2 - 3x - 2 = 0 vs y=0 -> (2x+1)(x-2) -> x = -1/2, 2
    const r = solveLineQuadratic({ a: 2, b: -3, c: -2 }, { m: 0, n: 0 });
    expect(r.points.map((p) => p.exact!.x.toString())).toEqual(["-1/2", "2"]);
  });
  it("a = 0 degenerates to a line system", () => {
    expect(solveLineQuadratic({ a: 0, b: 1, c: 0 }, { m: 2, n: 1 }).count).toBe(1);
    expect(solveLineQuadratic({ a: 0, b: 2, c: 1 }, { m: 2, n: 1 }).count).toBe("infinite");
    expect(solveLineQuadratic({ a: 0, b: 2, c: 1 }, { m: 2, n: 5 }).count).toBe(0);
  });
  it("formats", () => {
    expect(quadraticTex({ a: -1, b: 0, c: 4 })).toBe("y = -x^2 + 4");
    expect(slopeLineTex({ m: 0.5, n: -1 })).toBe("y = 0.5x - 1");
  });
});
