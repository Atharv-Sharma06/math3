import { describe, expect, it } from "vitest";
import { Poly } from "@/lib/math/poly";
import {
  analyzePoly,
  autoYRange,
  buildPoly,
  complexFactor,
  divisionResultTex,
  endBehavior,
  evalFactored,
  factoredTex,
  longDivisionSteps,
  parseFracText,
  parsePolyInput,
  polyDegree,
  tryBuildPoly,
  zeroBehavior,
} from "./polynomial";

describe("buildPoly / analyzePoly", () => {
  it("expands 2(x-1)^2(x+3) exactly", () => {
    const p = buildPoly([{ r: 1, m: 2 }, { r: -3, m: 1 }], 2);
    expect(p.toPlain()).toBe("2*x^3 + 2*x^2 - 10*x + 6");
    expect(p.degree()).toBe(3);
  });

  it("includes an irreducible quadratic factor", () => {
    const c = { h: 1, k: 2 };
    expect(complexFactor(c).toPlain()).toBe("x^2 - 2*x + 5");
    const p = buildPoly([{ r: 0, m: 1 }], 1, c);
    expect(p.toPlain()).toBe("x^3 - 2*x^2 + 5*x");
    expect(polyDegree([{ r: 0, m: 1 }], c)).toBe(3);
  });

  it("computes y-intercept, degree and turning-point bound", () => {
    const a = analyzePoly([{ r: 1, m: 2 }, { r: -3, m: 1 }], 2);
    expect(a.degree).toBe(3);
    expect(a.yIntercept).toBe(6);
    expect(a.maxTurningPoints).toBe(2);
    expect(a.zeros.map((z) => z.r)).toEqual([-3, 1]);
    expect(analyzePoly([], 3).maxTurningPoints).toBe(0);
    expect(analyzePoly([], 3).yIntercept).toBe(3);
  });

  it("y-intercept matches the expanded polynomial's constant term", () => {
    const roots = [{ r: 2, m: 3 }, { r: -1, m: 2 }];
    const a = analyzePoly(roots, -1.5, { h: 0, k: 1 });
    const p = buildPoly(roots, -1.5, { h: 0, k: 1 });
    expect(a.yIntercept).toBe(p.coeff(0).toNumber());
  });

  it("evalFactored agrees with the expanded polynomial", () => {
    const roots = [{ r: 1, m: 2 }, { r: -3, m: 1 }];
    const c = { h: -1, k: 1 };
    const p = buildPoly(roots, 2, c);
    for (const x of [-4, -1.5, 0, 0.7, 3]) expect(evalFactored(roots, 2, c, x)).toBeCloseTo(p.eval(x), 8);
  });

  it("overflow becomes null rather than a wrong answer", () => {
    const roots = Array.from({ length: 5 }, (_, i) => ({ r: 90 + i, m: 4 }));
    expect(tryBuildPoly(roots, 3)).toBeNull();
  });
});

describe("end behavior and zero behavior", () => {
  it("covers all four degree-parity x sign cases", () => {
    expect(endBehavior(2, 1)).toEqual({ right: "\\infty", left: "\\infty" });
    expect(endBehavior(2, -1)).toEqual({ right: "-\\infty", left: "-\\infty" });
    expect(endBehavior(3, 1)).toEqual({ right: "\\infty", left: "-\\infty" });
    expect(endBehavior(3, -1)).toEqual({ right: "-\\infty", left: "\\infty" });
  });
  it("classifies multiplicities", () => {
    expect(zeroBehavior(1)).toBe("crosses");
    expect(zeroBehavior(2)).toBe("touches");
    expect(zeroBehavior(3)).toBe("crosses-flat");
    expect(zeroBehavior(4)).toBe("touches");
  });
});

describe("factoredTex", () => {
  it("sorts factors and shows multiplicities and the leading coefficient", () => {
    expect(factoredTex([{ r: 1, m: 2 }, { r: -3, m: 1 }], 2)).toBe("2(x + 3)(x - 1)^{2}");
    expect(factoredTex([{ r: 0, m: 1 }], -1)).toBe("-x");
    expect(factoredTex([], -1)).toBe("-1");
    expect(factoredTex([], 1, { h: 0, k: 1 })).toBe("\\left(x^{2} + 1\\right)");
  });
});

describe("autoYRange", () => {
  it("always contains the axis and the data", () => {
    const [lo, hi] = autoYRange((x) => x * x, [-3, 3]);
    expect(lo).toBeLessThan(0);
    expect(hi).toBeGreaterThanOrEqual(9);
    const [l2, h2] = autoYRange(() => 0.1, [-3, 3]);
    expect(l2).toBeLessThanOrEqual(-3);
    expect(h2).toBeGreaterThanOrEqual(3);
  });
});

describe("parsePolyInput", () => {
  const plain = (s: string) => {
    const r = parsePolyInput(s);
    if (!r.ok) throw new Error(r.error);
    return r.poly.toPlain();
  };
  it("parses coefficient lists with zeros", () => {
    expect(plain("1, 0, -3, 2")).toBe("x^3 - 3*x + 2");
    expect(plain("2 -1 0")).toBe("2*x^2 - x");
  });
  it("parses polynomial text with missing terms", () => {
    expect(plain("x^4 - 3x^2 + 2")).toBe("x^4 - 3*x^2 + 2");
    expect(plain("-x^3 + x - 5")).toBe("-x^3 + x - 5");
    expect(plain("2x + 7")).toBe("2*x + 7");
    expect(plain("x^2 + 3x + 2x")).toBe("x^2 + 5*x");
  });
  it("accepts fractions", () => {
    expect(plain("1/2 x^2 - 3/4")).toBe("(1/2)*x^2 - 3/4");
    expect(plain("1, 1/2")).toBe("x + 1/2");
  });
  it("rejects garbage", () => {
    expect(parsePolyInput("").ok).toBe(false);
    expect(parsePolyInput("x^^2").ok).toBe(false);
    expect(parsePolyInput("1, abc").ok).toBe(false);
    expect(parsePolyInput("x^12").ok).toBe(false);
  });
  it("parseFracText", () => {
    expect(parseFracText("-3/4")?.toString()).toBe("-3/4");
    expect(parseFracText("2.5")?.toString()).toBe("5/2");
    expect(parseFracText("1/0")).toBeNull();
    expect(parseFracText("x")).toBeNull();
  });
});

describe("longDivisionSteps", () => {
  it("(2x^3+3x^2-x+5) / (x+2)", () => {
    const n = Poly.fromHigh([2, 3, -1, 5]);
    const d = Poly.fromHigh([1, 2]);
    const r = longDivisionSteps(n, d);
    expect(r.quotient.toPlain()).toBe("2*x^2 - x + 1");
    expect(r.remainder.toPlain()).toBe("3");
    expect(r.steps).toHaveLength(3);
    expect(r.steps[0]!.product.toPlain()).toBe("2*x^3 + 4*x^2");
    expect(r.steps[0]!.after.toPlain()).toBe("-x^2 - x + 5");
    // matches synthetic division with k = -2
    const s = n.synthetic(-2);
    expect(s.quotient.equals(r.quotient)).toBe(true);
    expect(s.remainder.equals(r.remainder.coeff(0))).toBe(true);
  });
  it("non-monic divisor: (6x^2+x-1)/(2x-1) = 3x+2 remainder 1", () => {
    const r = longDivisionSteps(Poly.fromHigh([6, 1, -1]), Poly.fromHigh([2, -1]));
    expect(r.quotient.toPlain()).toBe("3*x + 2");
    expect(r.remainder.toPlain()).toBe("1");
  });
  it("handles skipped quotient terms (missing x term in dividend)", () => {
    // x^3 + 1 divided by x + 1 = x^2 - x + 1, remainder 0
    const r = longDivisionSteps(Poly.fromHigh([1, 0, 0, 1]), Poly.fromHigh([1, 1]));
    expect(r.quotient.toPlain()).toBe("x^2 - x + 1");
    expect(r.remainder.isZero()).toBe(true);
    // x^3 divided by x^2 + 1 -> quotient x, remainder -x
    const r2 = longDivisionSteps(Poly.fromHigh([1, 0, 0, 0]), Poly.fromHigh([1, 0, 1]));
    expect(r2.quotient.toPlain()).toBe("x");
    expect(r2.remainder.toPlain()).toBe("-x");
  });
  it("dividend of lower degree: quotient 0, remainder = dividend", () => {
    const r = longDivisionSteps(Poly.fromHigh([1, 1]), Poly.fromHigh([1, 0, 1]));
    expect(r.steps).toHaveLength(0);
    expect(r.quotient.isZero()).toBe(true);
    expect(r.remainder.toPlain()).toBe("x + 1");
  });
  it("q*d + r reconstructs the dividend", () => {
    const n = Poly.fromHigh([3, -2, 0, 7, -1]);
    const d = Poly.fromHigh([2, 0, -1]);
    const r = longDivisionSteps(n, d);
    expect(r.quotient.mul(d).add(r.remainder).equals(n)).toBe(true);
  });
  it("divisionResultTex", () => {
    const d = Poly.fromHigh([1, 2]);
    const r = longDivisionSteps(Poly.fromHigh([2, 3, -1, 5]), d);
    expect(divisionResultTex(r.quotient, r.remainder, d)).toBe("2x^{2} - x + 1 + \\dfrac{3}{x + 2}");
    expect(divisionResultTex(new Poly([1, 1]), new Poly([0]), d)).toBe("x + 1");
  });
});
