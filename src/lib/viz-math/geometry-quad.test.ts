import { describe, expect, it } from "vitest";
import { QUAD_PRESETS, allNames, analyzeQuad, sqrtTex, type Quad } from "./geometry-quad";

const kind = (q: Quad) => analyzeQuad(q).kind;

describe("analyzeQuad", () => {
  it("classifies each preset by its own name", () => {
    const want: Record<string, string> = {
      square: "square",
      rectangle: "rectangle",
      rhombus: "rhombus",
      parallelogram: "parallelogram",
      kite: "kite",
      trapezoid: "trapezoid",
      isosceles: "isosceles trapezoid",
      general: "quadrilateral",
    };
    for (const p of QUAD_PRESETS) expect(kind(p.pts), p.id).toBe(want[p.id]);
  });
  it("tilted square and rectangle are still recognized", () => {
    expect(kind([[0, 0], [3, 4], [-1, 7], [-4, 3]])).toBe("square");
    expect(kind([[0, 0], [4, 2], [3, 4], [-1, 2]])).toBe("rectangle");
  });
  it("kite requires no opposite sides congruent (rhombus excluded)", () => {
    expect(kind([[0, 0], [2, 3], [4, 0], [2, -3]])).toBe("rhombus");
  });
  it("a parallelogram is not a trapezoid (exclusive definition)", () => {
    expect(kind([[0, 0], [5, 0], [7, 3], [2, 3]])).toBe("parallelogram");
  });
  it("detects a concave kite (dart)", () => {
    expect(kind([[0, 3], [-2, 0], [0, 1], [2, 0]])).toBe("kite");
  });
  it("rejects self-intersecting, collinear and coincident vertices", () => {
    expect(kind([[0, 0], [4, 4], [4, 0], [0, 4]])).toBe("invalid");
    expect(kind([[0, 0], [2, 0], [4, 0], [4, 3]])).toBe("invalid");
    expect(kind([[0, 0], [0, 0], [4, 0], [4, 3]])).toBe("invalid");
  });
  it("computes slopes, lengths, diagonals and midpoints exactly", () => {
    const a = analyzeQuad([[0, 0], [4, 0], [5, 3], [1, 3]]);
    expect(a.sides[0].slope?.toString()).toBe("0");
    expect(a.sides[1].slope?.toString()).toBe("3");
    expect(a.sides[1].len2).toBe(10);
    expect(a.diagonals[0].len2).toBe(34);
    expect(a.midpoints[0][0].toString()).toBe("5/2");
    expect(a.midpoints[0][0].equals(a.midpoints[1][0])).toBe(true);
    expect(a.area).toBe(12);
  });
  it("vertical sides have undefined slope", () => {
    expect(analyzeQuad([[0, 0], [4, 0], [4, 3], [0, 3]]).sides[1].slope).toBeNull();
  });
  it("facts and names", () => {
    const sq = analyzeQuad(QUAD_PRESETS[0]!.pts);
    expect(sq.facts.diagonalsPerpendicular && sq.facts.diagonalsCongruent && sq.facts.diagonalsBisect).toBe(true);
    expect(allNames(sq)).toContain("rhombus");
    expect(sqrtTex(8)).toBe("2\\sqrt{2}");
    expect(sqrtTex(16)).toBe("4");
  });
});
