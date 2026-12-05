import { describe, expect, it } from "vitest";
import { buildInverse, countHorizontalHits, domainTex, isOneToOneNumeric, type InversePreset } from "./functions-inverse";

const P = { a: 2, h: 1, k: -3 };

describe("buildInverse", () => {
  it("finv(f(x)) = x for every one-to-one preset", () => {
    for (const preset of ["linear", "cubic", "sqrt", "exp"] as InversePreset[]) {
      for (const a of [2, -1.5, 0.5]) {
        const m = buildInverse(preset, { a, h: 1, k: -3 });
        expect(m.oneToOne).toBe(true);
        for (const x of [1.5, 2, 3.7, 6]) {
          const y = m.f(x);
          if (!Number.isFinite(y)) continue;
          expect(m.finv!(y)).toBeCloseTo(x, 8);
        }
      }
    }
  });
  it("cubic and linear work for negative inputs", () => {
    const c = buildInverse("cubic", P);
    expect(c.finv!(c.f(-4))).toBeCloseTo(-4, 9);
    const l = buildInverse("linear", P);
    expect(l.finv!(l.f(-10))).toBeCloseTo(-10, 9);
  });
  it("quadratic: unrestricted is not one-to-one and has no inverse function", () => {
    const m = buildInverse("quadratic", P, "none");
    expect(m.oneToOne).toBe(false);
    expect(m.finv).toBeNull();
    expect(m.note).toMatch(/not one-to-one/);
    expect(isOneToOneNumeric(m.f, -6, 8)).toBe(false);
  });
  it("quadratic restricted right / left inverts correctly", () => {
    const r = buildInverse("quadratic", P, "right");
    expect(r.oneToOne).toBe(true);
    expect(r.finv!(r.f(4))).toBeCloseTo(4, 9);
    expect(Number.isNaN(r.f(0))).toBe(true);
    const l = buildInverse("quadratic", P, "left");
    expect(l.finv!(l.f(-3))).toBeCloseTo(-3, 9);
    expect(l.invTex).toContain("-");
    // outside the range there is no inverse value
    expect(Number.isNaN(r.finv!(-10))).toBe(true);
    expect(isOneToOneNumeric(r.f, -6, 8)).toBe(true);
  });
  it("quadratic with a < 0 has range y <= k", () => {
    const m = buildInverse("quadratic", { a: -1, h: 0, k: 4 }, "right");
    expect(domainTex(m).range).toBe("(-\\infty, 4]");
    expect(m.finv!(m.f(2))).toBeCloseTo(2, 9);
  });
  it("sqrt and exp ranges", () => {
    expect(domainTex(buildInverse("sqrt", { a: 1, h: 2, k: 1 })).range).toBe("[1, \\infty)");
    expect(domainTex(buildInverse("sqrt", { a: 1, h: 2, k: 1 })).domain).toBe("[2, \\infty)");
    expect(domainTex(buildInverse("exp", { a: 1, h: 0, k: -2 })).range).toBe("(-2, \\infty)");
    expect(domainTex(buildInverse("exp", { a: -1, h: 0, k: 3 })).range).toBe("(-\\infty, 3)");
  });
  it("a = 0 degenerates to a constant", () => {
    const m = buildInverse("cubic", { a: 0, h: 0, k: 2 });
    expect(m.degenerate).toBe(true);
    expect(m.oneToOne).toBe(false);
    expect(m.finv).toBeNull();
  });
  it("shows the algebraic inverse", () => {
    expect(buildInverse("linear", { a: 2, h: 0, k: 3 }).invTex).toBe("f^{-1}(x) = \\frac{x - 3}{2}");
    expect(buildInverse("exp", { a: 1, h: 0, k: 0 }).invTex).toContain("\\log_2");
    expect(buildInverse("quadratic", { a: 1, h: 0, k: 0 }, "right").invTex).toBe("f^{-1}(x) = \\sqrt{x}, \\quad x \\ge 0");
    expect(buildInverse("quadratic", { a: 1, h: 2, k: 1 }, "left").invTex).toBe("f^{-1}(x) = 2 - \\sqrt{x - 1}, \\quad x \\ge 1");
  });
  it("horizontal line hits", () => {
    const m = buildInverse("quadratic", { a: 1, h: 0, k: 0 }, "none");
    const hits = countHorizontalHits(m, 4, -8, 8);
    expect(hits.map((v) => Math.round(v * 1e6) / 1e6)).toEqual([-2, 2]);
    expect(countHorizontalHits(m, -1, -8, 8)).toHaveLength(0);
    expect(countHorizontalHits(buildInverse("quadratic", { a: 1, h: 0, k: 0 }, "right"), 4, -8, 8)).toHaveLength(1);
    expect(countHorizontalHits(buildInverse("quadratic", { a: 1, h: 0, k: 0 }, "none"), 0, -8, 8)).toHaveLength(1);
  });
});
