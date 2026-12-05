import { describe, expect, it } from "vitest";
import { Frac, frac } from "@/lib/math/frac";
import { analyzeRational, evalReduced } from "./rational";

const R = (a: number | Frac, num: (number | Frac)[], den: (number | Frac)[]) =>
  analyzeRational({ a: Frac.of(a), numRoots: num.map((v) => Frac.of(v)), denRoots: den.map((v) => Frac.of(v)) });
const s = (f: Frac[]) => f.map((v) => v.toString());

describe("analyzeRational: holes vs vertical asymptotes", () => {
  it("(x-1)(x+2)/((x-1)(x-3)): hole at (1, -3/2), VA x=3, x-int -2, y-int -2/3, HA 1", () => {
    const a = R(1, [1, -2], [1, 3]);
    expect(a.holes).toHaveLength(1);
    expect(a.holes[0]!.x.toString()).toBe("1");
    expect(a.holes[0]!.y.toString()).toBe("-3/2");
    expect(a.holes[0]!.why).toContain("cancels completely");
    expect(a.verticalAsymptotes.map((v) => v.x.toString())).toEqual(["3"]);
    expect(s(a.xIntercepts.map((x) => x.x))).toEqual(["-2"]);
    expect(a.yIntercept?.toString()).toBe("-2/3");
    expect(a.endAsymptote.kind).toBe("ratio");
    expect(a.endAsymptote.y?.toString()).toBe("1");
    expect(s(a.excluded)).toEqual(["1", "3"]);
    expect(a.domainInterval).toBe("(-\\infty, 1) \\cup (1, 3) \\cup (3, \\infty)");
    expect(a.domainSet).toBe("\\{x \\mid x \\neq 1,\\, 3\\}");
  });

  it("(x-1)/(x-1)^2 leaves a VA (not a hole)", () => {
    const a = R(1, [1], [1, 1]);
    expect(a.holes).toHaveLength(0);
    expect(a.verticalAsymptotes).toHaveLength(1);
    expect(a.verticalAsymptotes[0]!.mult).toBe(1);
    expect(a.verticalAsymptotes[0]!.why).toContain("appears twice below but only once above");
    expect(a.endAsymptote.kind).toBe("zero");
    expect(a.yIntercept?.toString()).toBe("-1");
  });

  it("(x-1)^2/(x-1): hole at (1, 0), slant y = x - 1, no x-intercept", () => {
    const a = R(1, [1, 1], [1]);
    expect(a.holes).toHaveLength(1);
    expect(a.holes[0]!.y.toString()).toBe("0");
    expect(a.xIntercepts).toHaveLength(0);
    expect(a.verticalAsymptotes).toHaveLength(0);
    expect(a.endAsymptote.kind).toBe("slant");
    expect(a.endAsymptote.slant?.m.toString()).toBe("1");
    expect(a.endAsymptote.slant?.b.toString()).toBe("-1");
  });

  it("hole at x = 0 means no y-intercept", () => {
    const a = R(1, [0, 2], [0, -1]);
    expect(a.holes[0]!.x.toString()).toBe("0");
    expect(a.yIntercept).toBeNull();
    expect(a.yInterceptWhy).toContain("hole");
  });

  it("VA at x = 0 means no y-intercept", () => {
    const a = R(1, [1, -1], [0]);
    expect(a.yIntercept).toBeNull();
    expect(a.verticalAsymptotes[0]!.x.toString()).toBe("0");
  });

  it("(x-1)^2/(x-1)^3: VA of remaining multiplicity 1", () => {
    const a = R(1, [1, 1], [1, 1, 1]);
    expect(a.verticalAsymptotes[0]!.mult).toBe(1);
    expect(a.holes).toHaveLength(0);
  });
});

describe("analyzeRational: asymptote behavior", () => {
  it("odd multiplicity VA changes sign; even does not", () => {
    const odd = R(1, [], [2]);
    expect(odd.verticalAsymptotes[0]).toMatchObject({ left: "-", right: "+" });
    const even = R(1, [], [2, 2]);
    expect(even.verticalAsymptotes[0]).toMatchObject({ left: "+", right: "+" });
    expect(even.yIntercept?.toString()).toBe("1/4");
    const neg = R(-2, [], [-1]);
    expect(neg.verticalAsymptotes[0]).toMatchObject({ left: "+", right: "-" });
  });

  it("uses other factors to get the sign: x - 1/x", () => {
    const a = R(1, [1, -1], [0]);
    expect(a.verticalAsymptotes[0]).toMatchObject({ left: "+", right: "-" });
    expect(a.endAsymptote.kind).toBe("slant");
    expect(a.endAsymptote.slant?.m.toString()).toBe("1");
    expect(a.endAsymptote.slant?.b.toString()).toBe("0");
    expect(s(a.xIntercepts.map((x) => x.x))).toEqual(["-1", "1"]);
  });

  it("horizontal asymptote with equal degrees uses a", () => {
    const a = R(3, [1], [-2]);
    expect(a.endAsymptote.y?.toString()).toBe("3");
    expect(a.yIntercept?.toString()).toBe("-3/2");
  });

  it("degree gap of 2 or more has no horizontal/slant asymptote", () => {
    const a = R(1, [0, 1, -1], [3]);
    expect(a.endAsymptote.kind).toBe("none");
    expect(a.endAsymptote.quotient?.degree()).toBe(2);
  });

  it("slant asymptote with a non-trivial intercept: (x+1)(x-2)/(x-3) -> y = x + 2", () => {
    // (x^2 - x - 2)/(x - 3) = x + 2 + 4/(x-3)
    const a = R(1, [-1, 2], [3]);
    expect(a.endAsymptote.slant?.m.toString()).toBe("1");
    expect(a.endAsymptote.slant?.b.toString()).toBe("2");
  });

  it("slant asymptote with a leading coefficient and fractions", () => {
    // 2(x-1)(x-2)/(x-3): 2x^2 - 6x + 4 divided by x - 3 = 2x + 0, rem 4
    const a = R(2, [1, 2], [3]);
    expect(a.endAsymptote.slant?.m.toString()).toBe("2");
    expect(a.endAsymptote.slant?.b.toString()).toBe("0");
    const b = R(frac(1, 2), [1, 3], [frac(1, 2)]);
    // 1/2 (x^2 - 4x + 3) / (x - 1/2) = 1/2 x - 7/4 + ...
    expect(b.endAsymptote.slant?.m.toString()).toBe("1/2");
    expect(b.endAsymptote.slant?.b.toString()).toBe("-7/4");
  });

  it("polynomial (no denominator) has full domain", () => {
    const a = R(1, [1, 2], []);
    expect(a.domainInterval).toBe("(-\\infty, \\infty)");
    expect(a.excluded).toHaveLength(0);
    expect(a.verticalAsymptotes).toHaveLength(0);
  });
});

describe("analyzeRational: x-intercepts and fractions", () => {
  it("even multiplicity touches, odd crosses", () => {
    const a = R(1, [1, 1, -2], [5]);
    const t = a.xIntercepts.find((x) => x.x.toString() === "1")!;
    const c = a.xIntercepts.find((x) => x.x.toString() === "-2")!;
    expect(t).toMatchObject({ mult: 2, crosses: false });
    expect(c).toMatchObject({ mult: 1, crosses: true });
  });

  it("fractional hole coordinates are exact", () => {
    // (x-1)(x-2)/((x-1)(x-4)) hole at (1, (1-2)/(1-4)) = (1, 1/3)
    const a = R(1, [1, 2], [1, 4]);
    expect(a.holes[0]!.y.toString()).toBe("1/3");
    // leading coefficient scales the hole height: 3 * 1/3 = 1
    expect(R(3, [1, 2], [1, 4]).holes[0]!.y.toString()).toBe("1");
  });

  it("hole example from the spec wording: hole at (1, 2/3)", () => {
    // 2(x-1)(x+1)/((x-1)(x+2)): hole y = 2*(2)/(3) = 4/3 ; use a = 1: (x-1)(x-3)/((x-1)(x-4))? -> check 2/3 via (x+1)/(x+2)*? 
    const a = R(1, [1, -1], [1, -2]); // (x+1)/(x+2) at 1 = 2/3
    expect(a.holes[0]!.x.toString()).toBe("1");
    expect(a.holes[0]!.y.toString()).toBe("2/3");
    expect(a.features.find((f) => f.includes("hole"))).toContain("hole at $(1, \\frac{2}{3})$");
  });

  it("rejects a = 0", () => {
    expect(() => R(0, [1], [2])).toThrow();
  });

  it("evalReduced matches the unreduced value off the excluded set and is NaN on it", () => {
    const num = [1, -2];
    const den = [1, 3];
    const a = R(2, num, den);
    for (const x of [-5, -2.5, 0, 0.5, 2, 4.2]) {
      const orig = (2 * (x - 1) * (x + 2)) / ((x - 1) * (x - 3));
      expect(evalReduced(a, x)).toBeCloseTo(orig, 9);
    }
    expect(evalReduced(a, 1)).toBeNaN();
    expect(evalReduced(a, 3)).toBeNaN();
  });

  it("limit at the hole equals the reduced value (numerical check)", () => {
    const a = R(1, [1, 2], [1, 4]);
    const near = (1 * (1 + 1e-7 - 2)) / (1 + 1e-7 - 4);
    expect(near).toBeCloseTo(a.holes[0]!.y.toNumber(), 5);
  });
});
