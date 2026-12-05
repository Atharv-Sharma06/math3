import { describe, expect, it } from "vitest";
import { contains, intervalTex } from "./functions-intervals";
import { satisfies, solveAbs, type AbsRel } from "./functions-abs";

describe("solveAbs", () => {
  it("|x - 2| = 3 has two solutions", () => {
    const s = solveAbs({ a: 1, h: 2, k: 0, c: 3, rel: "=" });
    expect(s.kind).toBe("two");
    expect(s.parts.map((p) => p.lo)).toEqual([-1, 5]);
    expect(s.r!.toString()).toBe("3");
  });
  it("a|x-h|+k = c isolates correctly: 2|x+1| - 4 = 6", () => {
    const s = solveAbs({ a: 2, h: -1, k: -4, c: 6, rel: "=" });
    expect(s.parts.map((p) => p.lo)).toEqual([-6, 4]);
    expect(s.steps.length).toBeGreaterThan(3);
  });
  it("one and no solution", () => {
    expect(solveAbs({ a: 1, h: 3, k: 2, c: 2, rel: "=" })).toMatchObject({ kind: "one", parts: [{ lo: 3, hi: 3 }] });
    expect(solveAbs({ a: 1, h: 0, k: 0, c: -1, rel: "=" }).kind).toBe("none");
    // negative a: -|x| = 2 has no solution; -|x| + 4 = 2 has two
    expect(solveAbs({ a: -1, h: 0, k: 0, c: 2, rel: "=" }).kind).toBe("none");
    expect(solveAbs({ a: -1, h: 0, k: 4, c: 2, rel: "=" }).kind).toBe("two");
  });
  it("< is an AND (between); > is an OR (outside)", () => {
    const lt = solveAbs({ a: 1, h: 1, k: 0, c: 4, rel: "<" });
    expect(lt.kind).toBe("between");
    expect(lt.connective).toBe("and");
    expect(intervalTex(lt.parts)).toBe("(-3, 5)");
    const ge = solveAbs({ a: 1, h: 1, k: 0, c: 4, rel: ">=" });
    expect(ge.kind).toBe("outside");
    expect(ge.connective).toBe("or");
    expect(intervalTex(ge.parts)).toBe("(-\\infty, -3] \\cup [5, \\infty)");
  });
  it("negative right side: |u| < -2 none, |u| > -2 all", () => {
    expect(solveAbs({ a: 1, h: 0, k: 0, c: -2, rel: "<" }).parts).toEqual([]);
    expect(solveAbs({ a: 1, h: 0, k: 0, c: -2, rel: ">" }).kind).toBe("all");
  });
  it("zero right side edge cases", () => {
    expect(intervalTex(solveAbs({ a: 1, h: 2, k: 0, c: 0, rel: ">" }).parts)).toBe("(-\\infty, 2) \\cup (2, \\infty)");
    expect(solveAbs({ a: 1, h: 2, k: 0, c: 0, rel: "<=" }).kind).toBe("one");
    expect(solveAbs({ a: 1, h: 2, k: 0, c: 0, rel: "<" }).parts).toEqual([]);
    expect(solveAbs({ a: 1, h: 2, k: 0, c: 0, rel: ">=" }).kind).toBe("all");
  });
  it("dividing by a negative a flips the inequality", () => {
    const s = solveAbs({ a: -2, h: 0, k: 0, c: -6, rel: "<" });
    // -2|x| < -6  ->  |x| > 3
    expect(s.relAfter).toBe(">");
    expect(intervalTex(s.parts)).toBe("(-\\infty, -3) \\cup (3, \\infty)");
  });
  it("fractional results stay exact", () => {
    const s = solveAbs({ a: 2, h: 0.5, k: 0, c: 3, rel: "=" });
    expect(s.r!.toString()).toBe("3/2");
    expect(s.parts.map((p) => p.lo)).toEqual([-1, 2]);
  });
  it("a = 0 degenerates", () => {
    expect(solveAbs({ a: 0, h: 0, k: 1, c: 3, rel: "<" }).kind).toBe("all");
    expect(solveAbs({ a: 0, h: 0, k: 5, c: 3, rel: "<" }).kind).toBe("none");
  });
  it("matches brute-force evaluation of the original statement", () => {
    const rels: AbsRel[] = ["=", "<", "<=", ">", ">="];
    for (const a of [-2, -0.5, 1, 1.5]) for (const h of [-2, 0, 1.5]) for (const k of [-3, 0, 2]) for (const c of [-4, -1, 0, 1, 3, 5]) for (const rel of rels) {
      const inp = { a, h, k, c, rel };
      const s = solveAbs(inp);
      for (let x = -12; x <= 12; x += 0.25) expect(contains(s.parts, x), JSON.stringify([inp, x])).toBe(satisfies(inp, x));
    }
  });
});
