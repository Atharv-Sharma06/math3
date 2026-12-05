import { describe, expect, it } from "vitest";
import { Frac } from "../math/frac";
import {
  chordChord,
  chordsInside,
  circleFromCenterPoint,
  completeSquareSteps,
  expandSteps,
  fromGeneral,
  generalTex,
  inscribedAngle,
  radiusTex,
  secantSecant,
  standardTex,
  tangentChord,
  tangentSecant,
  tangentSecantProducts,
  toGeneral,
  twoSecants,
  twoTangents,
} from "./geometry-circle";

const f = (n: number, d = 1) => new Frac(n, d);

describe("circle equation", () => {
  it("builds the circle from center and point", () => {
    const c = circleFromCenterPoint([3, -2], [6, 2]);
    expect(c.r2.equals(25)).toBe(true);
    expect(standardTex(c)).toBe("\\left(x - 3\\right)^2 + \\left(y + 2\\right)^2 = 25");
  });
  it("round-trips general and standard forms", () => {
    const c = circleFromCenterPoint([3, -2], [6, 2]);
    const g = toGeneral(c);
    expect([g.D.n, g.E.n, g.F.n]).toEqual([-6, 4, -12]);
    expect(generalTex(g)).toBe("x^2 + y^2 - 6x + 4y - 12 = 0");
    const back = fromGeneral(g);
    expect(back.h.equals(3) && back.k.equals(-2) && back.r2.equals(25)).toBe(true);
  });
  it("handles origin-centered and unit coefficients", () => {
    const g = toGeneral(circleFromCenterPoint([0, 0], [0, 4]));
    expect(generalTex(g)).toBe("x^2 + y^2 - 16 = 0");
    expect(generalTex({ D: f(1), E: f(-1), F: f(0) })).toBe("x^2 + y^2 + x - y = 0");
  });
  it("completes the square with odd coefficients (fractions)", () => {
    const cs = completeSquareSteps({ D: f(3), E: f(-5), F: f(1) });
    expect(cs.circle.h.equals(f(-3, 2))).toBe(true);
    expect(cs.circle.k.equals(f(5, 2))).toBe(true);
    expect(cs.circle.r2.equals(f(9, 4).add(f(25, 4)).sub(1))).toBe(true);
    expect(cs.kind).toBe("circle");
    expect(cs.steps).toHaveLength(4);
  });
  it("completes the square steps match the worked example", () => {
    const cs = completeSquareSteps({ D: f(-6), E: f(4), F: f(-12) });
    expect(cs.steps[2]!.tex).toContain("+ 9");
    expect(cs.steps[2]!.tex).toContain("+ 4");
    expect(cs.steps[3]!.tex).toContain("= 25");
  });
  it("flags degenerate circles", () => {
    expect(completeSquareSteps({ D: f(0), E: f(0), F: f(0) }).kind).toBe("point");
    expect(completeSquareSteps({ D: f(0), E: f(0), F: f(5) }).kind).toBe("empty");
  });
  it("expands standard form to general form", () => {
    const steps = expandSteps(circleFromCenterPoint([2, 1], [5, 5]));
    expect(steps[1]!.tex).toBe("x^2 - 4x + 4 + y^2 - 2y + 1 = 25");
    expect(steps[2]!.tex).toBe("x^2 + y^2 - 4x - 2y + 5 - 25 = 0");
    expect(steps[3]!.tex).toBe("x^2 + y^2 - 4x - 2y - 20 = 0");
    expect(expandSteps(circleFromCenterPoint([0, 0], [3, 4]))[1]!.tex).toBe("x^2 + y^2 = 25");
  });
  it("radius tex", () => {
    expect(radiusTex(f(25))).toBe("5");
    expect(radiusTex(f(12))).toBe("2\\sqrt{3}");
    expect(radiusTex(f(2))).toBe("\\sqrt{2}");
    expect(radiusTex(f(9, 4))).toBe("\\frac{3}{2}");
    expect(radiusTex(f(1, 2))).toBe("\\frac{\\sqrt{2}}{2}");
  });
});

const C: [number, number] = [0, 0];
describe("angle theorems", () => {
  it("inscribed = half the central angle on the same arc", () => {
    const r = inscribedAngle(C, 1, 20, 140, 250);
    expect(r.arc).toBeCloseTo(120);
    expect(r.inscribed).toBeCloseTo(60);
  });
  it("inscribed angle from the minor side sees the major arc", () => {
    const r = inscribedAngle(C, 1, 20, 140, 80);
    expect(r.arc).toBeCloseTo(240);
    expect(r.inscribed).toBeCloseTo(120);
  });
  it("chords inside: angle = ½(arc sum)", () => {
    const r = chordsInside(C, 1, [10, 100, 200, 290])!;
    expect(r.arcAB).toBeCloseTo(90);
    expect(r.arcCD).toBeCloseTo(90);
    expect(r.angleAPB).toBeCloseTo(90);
    const s = chordsInside(C, 1, [0, 60, 150, 250])!;
    expect(s.angleAPB).toBeCloseTo((s.arcAB + s.arcCD) / 2);
  });
  it("two secants: angle = ½(far − near)", () => {
    const P: [number, number] = [4, 0];
    const r = twoSecants(P, C, 1.5, [0.6, 1.3], [0.6, -1.3])!;
    expect(r.angle).toBeCloseTo((r.farArc - r.nearArc) / 2, 6);
  });
  it("tangent-secant: angle = ½(far − near)", () => {
    const P: [number, number] = [4, 0];
    const r = tangentSecant(P, C, 1.5, [1.2, 0.8])!;
    expect(r.angle).toBeCloseTo((r.farArc - r.nearArc) / 2, 6);
    const r2 = tangentSecant(P, C, 1.5, [1.2, 0.8], true)!;
    expect(r2.angle).toBeCloseTo((r2.farArc - r2.nearArc) / 2, 6);
  });
  it("two tangents: angle = 180 − minor arc = ½(major − minor)", () => {
    const r = twoTangents([3, 1], C, 1.2)!;
    expect(r.angle).toBeCloseTo(180 - r.nearArc, 6);
    expect(r.angle).toBeCloseTo((r.farArc - r.nearArc) / 2, 6);
  });
  it("tangent-chord: angle = ½ arc", () => {
    const r = tangentChord(C, 1, 30, 150);
    expect(r.arc).toBeCloseTo(120);
    expect(r.angle).toBeCloseTo(60);
    expect(r.other).toBeCloseTo(120);
    const r2 = tangentChord(C, 1, 30, 300);
    expect(r2.angle).toBeCloseTo(135);
  });
  it("outside functions return null for interior points", () => {
    expect(twoTangents([0.5, 0], C, 1)).toBeNull();
    expect(tangentSecant([0.5, 0], C, 1, [1, 0])).toBeNull();
  });
});

describe("segment lengths", () => {
  it("chord-chord products are equal", () => {
    const r = chordChord([0.3, 0.2], C, 2, [1, 1.7], [-1.5, -1])!;
    expect(r.product1).toBeCloseTo(r.product2, 9);
  });
  it("secant-secant products are equal", () => {
    const r = secantSecant([5, 1], C, 2, [1.5, 1.2], [1.8, -0.5])!;
    expect(r.product1).toBeCloseTo(r.product2, 9);
  });
  it("tangent-secant: t² = whole × outside", () => {
    const r = tangentSecantProducts([5, 1], C, 2, [1.5, 1.2])!;
    expect(r.tSquared).toBeCloseTo(r.product, 9);
  });
  it("known value: P at distance 5, r = 3 → tangent² = 16", () => {
    const r = tangentSecantProducts([5, 0], C, 3, [3, 0])!;
    expect(r.tSquared).toBeCloseTo(16, 9);
    expect(r.outside).toBeCloseTo(2, 9);
    expect(r.whole).toBeCloseTo(8, 9);
  });
});
