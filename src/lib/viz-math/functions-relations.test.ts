import { describe, expect, it } from "vitest";
import { RELATIONS, RELATION_IDS, hits, snap, verdict, type RelationId } from "./functions-relations";

const expected: Record<RelationId, [boolean, boolean]> = {
  parabola: [true, false],
  sideways: [false, false],
  circle: [false, false],
  cubic: [true, true],
  wavy: [true, false],
  sqrt: [true, true],
  abs: [true, false],
  "scatter-fn": [true, false],
  "scatter-rel": [false, false],
};

describe("relations", () => {
  it.each(RELATION_IDS)("verdict for %s is computed correctly", (id) => {
    const v = verdict(RELATIONS[id]);
    expect([v.isFunction, v.oneToOne]).toEqual(expected[id]);
  });
  it("counts intersections of a vertical line", () => {
    expect(hits(RELATIONS.circle, "vertical", 0).map((p) => p[1])).toEqual([-3, 3]);
    expect(hits(RELATIONS.circle, "vertical", 3)).toHaveLength(1);
    expect(hits(RELATIONS.circle, "vertical", 3.5)).toHaveLength(0);
    expect(hits(RELATIONS.parabola, "vertical", 2)).toEqual([[2, 1]]);
    expect(hits(RELATIONS.sqrt, "vertical", -4)).toHaveLength(0);
    expect(hits(RELATIONS["scatter-rel"], "vertical", -1)).toHaveLength(2);
  });
  it("counts intersections of a horizontal line", () => {
    expect(hits(RELATIONS.parabola, "horizontal", 1).map((p) => p[0])).toEqual([-2, 2]);
    expect(hits(RELATIONS.parabola, "horizontal", -3)).toEqual([[0, -3]]);
    expect(hits(RELATIONS.parabola, "horizontal", -4)).toHaveLength(0);
    expect(hits(RELATIONS.wavy, "horizontal", 0).map((p) => Math.round(p[0] * 1e6) / 1e6)).toEqual([-1.732051, 0, 1.732051]);
    expect(hits(RELATIONS.wavy, "horizontal", 1).map((p) => Math.round(p[0] * 1e6) / 1e6)).toEqual([-1, 2]);
    expect(hits(RELATIONS.cubic, "horizontal", 2)).toHaveLength(1);
    expect(hits(RELATIONS["scatter-fn"], "horizontal", 2).map((p) => p[0])).toEqual([-1, 2]);
  });
  it("snaps to the nearest step", () => {
    expect(snap(1.26)).toBe(1.5);
    expect(snap(-0.2)).toBe(-0);
    expect(snap(2.3, 0.1)).toBeCloseTo(2.3);
  });
  it("reports witnesses", () => {
    expect(verdict(RELATIONS.circle).verticalWitness!.ys).toHaveLength(2);
    expect(verdict(RELATIONS.parabola).horizontalWitness!.xs).toHaveLength(2);
    expect(verdict(RELATIONS.cubic).horizontalWitness).toBeNull();
  });
});
