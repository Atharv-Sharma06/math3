import { describe, expect, it } from "vitest";
import { IDENTITY, PARENTS, asymptotes, describeTransformations, domainRange, domainRangeTex, equationTex, mapKeyPoints, sentence, transformed } from "./functions-transform";
import { intervalTex } from "./functions-intervals";

const pts = (ps: ReturnType<typeof mapKeyPoints>) => ps.map((p) => `${p.to[0]},${p.to[1]}`);

describe("transformations", () => {
  it("maps key points exactly: (x,y) -> (x/b + h, a*y + k)", () => {
    const m = mapKeyPoints(PARENTS["x^2"], { a: 2, b: 1, h: -3, k: 1 });
    expect(pts(m)).toEqual(["-5,9", "-4,3", "-3,1", "-2,3", "-1,9"]);
  });
  it("horizontal compression divides x by b; fractions stay exact", () => {
    const m = mapKeyPoints(PARENTS.abs, { a: 1, b: 2, h: 0, k: 0 });
    expect(pts(m)).toEqual(["-1,2", "-1/2,1", "0,0", "1/2,1", "1,2"]);
    const e = mapKeyPoints(PARENTS.exp, { a: -1, b: 1, h: 0, k: 0.5 });
    expect(pts(e)[0]).toBe("-2,1/4");
    expect(e[0]!.to[1].toString()).toBe("1/4");
  });
  it("key points lie on the transformed function", () => {
    for (const parent of Object.values(PARENTS)) {
      const p = { a: -1.5, b: -2, h: 1.5, k: -2 };
      const g = transformed(parent, p);
      for (const q of mapKeyPoints(parent, p)) expect(g(q.to[0].toNumber())).toBeCloseTo(q.to[1].toNumber(), 9);
    }
  });
  it("parent key points lie on the parent", () => {
    for (const parent of Object.values(PARENTS)) for (const [x, y] of parent.keyPoints) expect(parent.f(x.toNumber())).toBeCloseTo(y.toNumber(), 12);
  });
  it("writes the equation in teacher form", () => {
    expect(equationTex(PARENTS["x^2"], { a: 2, b: 1, h: -3, k: 1 })).toBe("g(x) = 2\\left(x + 3\\right)^2 + 1");
    expect(equationTex(PARENTS["x^2"], IDENTITY)).toBe("g(x) = x^2");
    expect(equationTex(PARENTS.abs, { a: -1, b: 1, h: 0, k: -2 })).toBe("g(x) = -\\left|x\\right| - 2");
    expect(equationTex(PARENTS.sqrt, { a: 1, b: -1, h: 2, k: 0 })).toBe("g(x) = \\sqrt{-\\left(x - 2\\right)}");
    expect(equationTex(PARENTS.exp, { a: 2, b: 1, h: 0, k: 0 })).toBe("g(x) = 2\\cdot 2^{x}");
    expect(equationTex(PARENTS.recip, { a: 1, b: 2, h: 0, k: 1 })).toBe("g(x) = \\frac{1}{2x} + 1");
  });
  it("lists transformations in order", () => {
    const steps = describeTransformations({ a: -2, b: 1, h: -3, k: 1 });
    expect(steps).toEqual(["reflect over the x-axis", "vertical stretch by a factor of $2$", "left $3$", "up $1$"]);
    expect(sentence(steps)).toMatch(/^Reflect over the x-axis, then vertical stretch/);
    expect(describeTransformations({ a: 0.5, b: 2, h: 0, k: -1 })).toEqual([
      "horizontal compression by a factor of $\\frac{1}{2}$ (x-values are multiplied by $\\frac{1}{2}$)",
      "vertical compression by a factor of $\\frac{1}{2}$",
      "down $1$",
    ]);
    expect(sentence([])).toMatch(/parent/);
  });
  it("computes domain and range", () => {
    const r = domainRangeTex(PARENTS.sqrt, { a: -1, b: 1, h: 2, k: 3 });
    expect(r.domain).toBe("[2, \\infty)");
    expect(r.range).toBe("(-\\infty, 3]");
    expect(domainRangeTex(PARENTS.sqrt, { a: 1, b: -1, h: 2, k: 0 }).domain).toBe("(-\\infty, 2]");
    expect(domainRangeTex(PARENTS.log, { a: 1, b: 1, h: -1, k: 0 }).domain).toBe("(-1, \\infty)");
    expect(domainRangeTex(PARENTS.recip, { a: 1, b: 1, h: 2, k: -1 })).toEqual({
      domain: "(-\\infty, 2) \\cup (2, \\infty)",
      range: "(-\\infty, -1) \\cup (-1, \\infty)",
    });
    expect(intervalTex(domainRange(PARENTS.exp, { a: -2, b: 1, h: 0, k: 4 }).range)).toBe("(-\\infty, 4)");
    expect(domainRangeTex(PARENTS["x^2"], { a: 0, b: 1, h: 0, k: 3 }).range).toBe("\\{3\\}");
  });
  it("reports asymptotes", () => {
    expect(asymptotes(PARENTS.recip, { a: 1, b: 1, h: 2, k: -1 })).toEqual({ vertical: 2, horizontal: -1 });
    expect(asymptotes(PARENTS["x^2"], IDENTITY)).toEqual({});
  });
});
