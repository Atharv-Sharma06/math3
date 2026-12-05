import { describe, expect, it } from "vitest";
import { DEFAULT_PARA, applyMode, drag, measures, vertices } from "./geometry-para";

describe("parallelogram model", () => {
  it("opposite sides/angles are congruent, consecutive angles supplementary, diagonals bisect", () => {
    const m = measures(DEFAULT_PARA);
    expect(m.AB).toBeCloseTo(m.CD, 9);
    expect(m.BC).toBeCloseTo(m.DA, 9);
    expect(m.angleA).toBeCloseTo(m.angleC, 9);
    expect(m.angleB).toBeCloseTo(m.angleD, 9);
    expect(m.angleA + m.angleB).toBeCloseTo(180, 9);
    expect(m.midAC[0]).toBeCloseTo(m.midBD[0], 9);
    expect(m.midAC[1]).toBeCloseTo(m.midBD[1], 9);
    expect(m.area).toBeGreaterThan(0);
  });
  it("stays a parallelogram after any drag", () => {
    let s = DEFAULT_PARA;
    s = drag(s, "B", [3, 4], "parallelogram");
    s = drag(s, "D", [-5, 3], "parallelogram");
    s = drag(s, "A", [1, 1], "parallelogram");
    const m = measures(s);
    expect(m.AB).toBeCloseTo(m.CD, 9);
    expect(m.BC).toBeCloseTo(m.DA, 9);
    expect(m.angleA + m.angleB).toBeCloseTo(180, 9);
  });
  it("rectangle has right angles and congruent diagonals", () => {
    const s = drag(DEFAULT_PARA, "B", [3, 2], "rectangle");
    const m = measures(applyMode(s, "rectangle"));
    expect(m.angleA).toBeCloseTo(90, 9);
    expect(m.AC).toBeCloseTo(m.BD, 9);
  });
  it("rhombus has equal sides and perpendicular diagonals", () => {
    let s = drag(DEFAULT_PARA, "B", [3, 1], "rhombus");
    s = drag(s, "D", [-3, 2], "rhombus");
    const m = measures(s);
    expect(m.AB).toBeCloseTo(m.BC, 9);
    expect(m.diagAngle).toBeCloseTo(90, 6);
    expect(m.acHalf.withAB).toBeCloseTo(m.acHalf.withAD, 6);
  });
  it("square has all of the above", () => {
    const s = drag(DEFAULT_PARA, "D", [-3.5, 2], "square");
    const m = measures(s);
    expect(m.AB).toBeCloseTo(m.BC, 9);
    expect(m.angleA).toBeCloseTo(90, 9);
    expect(m.AC).toBeCloseTo(m.BD, 9);
    expect(m.diagAngle).toBeCloseTo(90, 6);
  });
  it("dragging A translates without changing shape", () => {
    const s = drag(DEFAULT_PARA, "A", [4, 4], "parallelogram");
    expect(measures(s).AB).toBeCloseTo(measures(DEFAULT_PARA).AB, 9);
    expect(vertices(s).A).toEqual([4, 4]);
  });
  it("angle never degenerates", () => {
    const s = drag(DEFAULT_PARA, "D", [5, 0], "parallelogram");
    expect(s.phi).toBeGreaterThanOrEqual(12);
    expect(s.phi).toBeLessThanOrEqual(168);
  });
});
