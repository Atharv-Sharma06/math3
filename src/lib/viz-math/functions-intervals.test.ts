import { describe, expect, it } from "vitest";
import { parseIntervals } from "@/lib/questions/validate/structures";
import { contains, describeParts, fitWindow, inequalityTex, intersectionOf, intervalPlain, intervalTex, setBuilderTex, solveCompound } from "./functions-intervals";

describe("solveCompound", () => {
  it("and: -2 < x <= 5", () => {
    const p = solveCompound([{ rel: ">", value: -2 }, { rel: "<=", value: 5 }], "and");
    expect(p).toEqual([{ lo: -2, hi: 5, loClosed: false, hiClosed: true }]);
    expect(intervalTex(p)).toBe("(-2, 5]");
    expect(inequalityTex(p)).toBe("-2 < x \\le 5");
    expect(setBuilderTex(p)).toBe("\\{x \\mid -2 < x \\le 5\\}");
  });
  it("or: x < -1 or x >= 3", () => {
    const p = solveCompound([{ rel: "<", value: -1 }, { rel: ">=", value: 3 }], "or");
    expect(intervalTex(p)).toBe("(-\\infty, -1) \\cup [3, \\infty)");
    expect(inequalityTex(p)).toBe("x < -1 \\text{ or } x \\ge 3");
  });
  it("and with no overlap is empty; or that covers everything is all reals", () => {
    expect(solveCompound([{ rel: "<", value: 1 }, { rel: ">", value: 4 }], "and")).toEqual([]);
    const all = solveCompound([{ rel: "<=", value: 3 }, { rel: ">", value: 1 }], "or");
    expect(intervalTex(all)).toBe("(-\\infty, \\infty)");
    expect(inequalityTex(all)).toBe("\\text{all real numbers}");
  });
  it("touching bounds: x <= 2 and x >= 2 is the single point 2", () => {
    const p = solveCompound([{ rel: "<=", value: 2 }, { rel: ">=", value: 2 }], "and");
    expect(p).toEqual([{ lo: 2, hi: 2, loClosed: true, hiClosed: true }]);
    expect(intervalTex(p)).toBe("\\{2\\}");
    expect(inequalityTex(p)).toBe("x = 2");
    expect(solveCompound([{ rel: "<", value: 2 }, { rel: ">", value: 2 }], "and")).toEqual([]);
  });
  it("not-equal and union at a shared closed endpoint", () => {
    const ne = solveCompound([{ rel: "!=", value: 3 }], "and");
    expect(inequalityTex(ne)).toBe("x \\neq 3");
    const merged = solveCompound([{ rel: "<", value: 3 }, { rel: ">=", value: 3 }], "or");
    expect(intervalTex(merged)).toBe("(-\\infty, \\infty)");
  });
  it("agrees with parseIntervals on a round trip", () => {
    const p = solveCompound([{ rel: ">=", value: -3 }, { rel: "<", value: 4.5 }], "and");
    const q = parseIntervals("[-3, 4.5)").parts;
    expect(p).toEqual(q);
    expect(parseIntervals("x < -1 or x >= 3").parts).toEqual(solveCompound([{ rel: "<", value: -1 }, { rel: ">=", value: 3 }], "or"));
  });
});

describe("helpers", () => {
  it("contains respects open and closed ends", () => {
    const p = solveCompound([{ rel: ">", value: 0 }, { rel: "<=", value: 2 }], "and");
    expect(contains(p, 0)).toBe(false);
    expect(contains(p, 2)).toBe(true);
    expect(contains(p, 2.01)).toBe(false);
  });
  it("intersectionOf", () => {
    const a = [{ lo: 0, hi: 5, loClosed: true, hiClosed: false }];
    const b = [{ lo: 3, hi: 9, loClosed: false, hiClosed: true }];
    expect(intersectionOf(a, b)).toEqual([{ lo: 3, hi: 5, loClosed: false, hiClosed: false }]);
  });
  it("plain description and empty cases", () => {
    expect(intervalPlain([])).toBe("empty set");
    expect(describeParts(solveCompound([{ rel: "<", value: -1 }], "and"))).toContain("(−∞, −1)");
    expect(setBuilderTex([])).toBe("\\{\\ \\}");
  });
  it("fitWindow always contains endpoints", () => {
    const w = fitWindow([{ lo: 20, hi: Infinity, loClosed: true, hiClosed: false }]);
    expect(w.min).toBeLessThanOrEqual(-6);
    expect(w.max).toBeGreaterThan(20);
    expect(w.step).toBeGreaterThan(0);
  });
});
