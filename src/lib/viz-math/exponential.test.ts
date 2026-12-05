import { describe, expect, it } from "vitest";
import {
  amountAt,
  analyzeExp,
  characteristicTime,
  compoundBalance,
  continuousBalance,
  exactLogInteger,
  expInverseValue,
  expValue,
  growthFactor,
  keyPoints,
  logBase,
  repeatedMultiplication,
  timeForTarget,
  timeToDouble,
  timeToReach,
  toCents,
} from "./exponential";

describe("logBase / exp inverse", () => {
  it("logBase basics", () => {
    expect(logBase(2, 8)).toBeCloseTo(3, 12);
    expect(logBase(10, 0.01)).toBeCloseTo(-2, 12);
    expect(logBase(0.5, 8)).toBeCloseTo(-3, 12);
    expect(logBase(1, 5)).toBeNaN();
    expect(logBase(2, -1)).toBeNaN();
    expect(logBase(-2, 4)).toBeNaN();
  });
  it("inverse undoes the function", () => {
    const p = { a: 2, b: 3, h: 1, k: -4 };
    for (const x of [-2, 0, 1.5, 3]) expect(expInverseValue(p, expValue(p, x))).toBeCloseTo(x, 9);
    const q = { a: -1, b: 0.5, h: 0, k: 3 };
    for (const x of [-2, 0, 2]) expect(expInverseValue(q, expValue(q, x))).toBeCloseTo(x, 9);
    expect(expInverseValue(p, -4)).toBeNaN();
  });
  it("analysis: domain/range, asymptote, intercepts", () => {
    const an = analyzeExp({ a: 2, b: 3, h: 1, k: -4 });
    expect(an.kind).toBe("growth");
    expect(an.asymptote).toBe(-4);
    expect(an.expRange).toBe("(-4, \\infty)");
    expect(an.logDomain).toBe("(-4, \\infty)");
    expect(an.yIntercept).toBeCloseTo(2 * 3 ** -1 - 4, 12);
    expect(an.xIntercept).toBeCloseTo(1 + Math.log(2) / Math.log(3), 9);
    const d = analyzeExp({ a: -1, b: 0.5, h: 0, k: 3 });
    expect(d.kind).toBe("decay");
    expect(d.expRange).toBe("(-\\infty, 3)");
    expect(analyzeExp({ a: 1, b: 2, h: 0, k: 1 }).xIntercept).toBeNull();
  });
  it("key points swap on the inverse", () => {
    const p = { a: 1, b: 2, h: 0, k: 0 };
    const pts = keyPoints(p);
    expect(pts.map((q) => q.y)).toEqual([0.5, 1, 2, 4]);
    for (const q of pts) expect(expInverseValue(p, q.y)).toBeCloseTo(q.x, 12);
  });
});

describe("compound interest", () => {
  it("annual and monthly textbook values", () => {
    expect(toCents(compoundBalance(1000, 0.05, 1, 10))).toBe(1628.89);
    expect(toCents(compoundBalance(1000, 0.05, 12, 10))).toBe(1647.01);
    expect(toCents(compoundBalance(1000, 0.05, 365, 10))).toBe(1648.66);
    expect(toCents(continuousBalance(1000, 0.05, 10))).toBe(1648.72);
  });
  it("more compounding never decreases the balance, bounded by continuous", () => {
    const b = [1, 4, 12, 365].map((n) => compoundBalance(500, 0.07, n, 6));
    for (let i = 1; i < b.length; i++) expect(b[i]!).toBeGreaterThan(b[i - 1]!);
    expect(continuousBalance(500, 0.07, 6)).toBeGreaterThan(b[3]!);
  });
  it("time to double / reach", () => {
    expect(timeToDouble(0.07, 1)).toBeCloseTo(Math.log(2) / Math.log(1.07), 12);
    expect(timeToDouble(0.07, Infinity)).toBeCloseTo(Math.log(2) / 0.07, 12);
    const t = timeToReach(1000, 0.05, 12, 5000);
    expect(compoundBalance(1000, 0.05, 12, t)).toBeCloseTo(5000, 6);
    expect(timeToReach(1000, 0.05, 1, 500)).toBe(0);
    expect(timeToReach(1000, 0, 1, 2000)).toBeNaN();
  });
  it("toCents avoids float drift", () => {
    expect(toCents(1.005)).toBe(1.01);
    expect(toCents(2.675)).toBe(2.68);
  });
});

describe("growth / decay", () => {
  it("rate mode", () => {
    const m = { mode: "rate" as const, a0: 200, rate: 0.1, period: 1 };
    expect(amountAt(m, 2)).toBeCloseTo(242, 9);
    expect(growthFactor(m)).toBeCloseTo(1.1, 12);
    expect(timeForTarget(m, 400)).toBeCloseTo(Math.log(2) / Math.log(1.1), 9);
    expect(characteristicTime(m)?.kind).toBe("doubling");
  });
  it("half-life mode", () => {
    const m = { mode: "half-life" as const, a0: 80, rate: 0, period: 5 };
    expect(amountAt(m, 10)).toBeCloseTo(20, 9);
    expect(timeForTarget(m, 10)).toBeCloseTo(15, 9);
    expect(characteristicTime(m)?.kind).toBe("half-life");
    expect(characteristicTime(m)?.value).toBeCloseTo(5, 9);
    expect(growthFactor(m)).toBeCloseTo(0.5 ** 0.2, 12);
  });
  it("doubling mode", () => {
    const m = { mode: "doubling" as const, a0: 3, rate: 0, period: 4 };
    expect(amountAt(m, 12)).toBeCloseTo(24, 9);
    expect(timeForTarget(m, 24)).toBeCloseTo(12, 9);
  });
  it("unreachable targets give NaN", () => {
    const m = { mode: "rate" as const, a0: 100, rate: 0, period: 1 };
    expect(timeForTarget(m, 200)).toBeNaN();
    expect(timeForTarget({ ...m, rate: -1 }, 50)).toBeNaN();
    expect(timeForTarget({ ...m, rate: 0.1 }, -5)).toBeNaN();
  });
});

describe("log meaning", () => {
  it("integer powers", () => {
    const r = repeatedMultiplication(2, 32);
    expect(r.y).toBeCloseTo(5, 12);
    expect(r.isInteger).toBe(true);
    expect(r.wholeSteps).toBe(5);
    expect(r.products).toEqual([1, 2, 4, 8, 16, 32]);
  });
  it("non-integer and negative exponents", () => {
    const r = repeatedMultiplication(10, 500);
    expect(r.isInteger).toBe(false);
    expect(r.wholeSteps).toBe(2);
    const n = repeatedMultiplication(2, 0.25);
    expect(n.y).toBeCloseTo(-2, 12);
    expect(n.products).toEqual([1, 0.5, 0.25]);
  });
  it("0 < b < 1", () => {
    const r = repeatedMultiplication(0.5, 0.125);
    expect(r.y).toBeCloseTo(3, 12);
    expect(r.products).toEqual([1, 0.5, 0.25, 0.125]);
  });
  it("exactLogInteger", () => {
    expect(exactLogInteger(2, 8)).toBe(3);
    expect(exactLogInteger(3, 1)).toBe(0);
    expect(exactLogInteger(2, 0.125)).toBe(-3);
    expect(exactLogInteger(2, 7)).toBeNull();
    // slider values such as 10^2.99 are not terminating decimals and must not throw
    expect(exactLogInteger(2, 977.2372209558112)).toBeNull();
  });
});
