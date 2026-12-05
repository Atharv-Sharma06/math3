import { describe, expect, it } from "vitest";
import { Frac } from "../math/frac";
import { arcSector } from "./geometry-arc";

describe("arcSector", () => {
  it("90° of r = 6", () => {
    const s = arcSector(new Frac(6), 90);
    expect(s.arcPi.toString()).toBe("3");
    expect(s.areaPi.toString()).toBe("9");
    expect(s.radPi.toString()).toBe("1/2");
    expect(s.arc).toBeCloseTo(3 * Math.PI, 12);
  });
  it("s = rθ and A = ½r²θ agree with the degree formulas", () => {
    const r = new Frac(7, 2);
    for (const deg of [1, 30, 75, 120, 200, 360]) {
      const s = arcSector(r, deg);
      expect(s.arc).toBeCloseTo((deg / 360) * 2 * Math.PI * 3.5, 9);
      expect(s.arc).toBeCloseTo(3.5 * s.radians, 9);
      expect(s.area).toBeCloseTo((deg / 360) * Math.PI * 3.5 ** 2, 9);
      expect(s.area).toBeCloseTo(0.5 * 3.5 ** 2 * s.radians, 9);
    }
  });
  it("full circle", () => {
    const s = arcSector(new Frac(5), 360);
    expect(s.arcPi.equals(s.circumferencePi)).toBe(true);
    expect(s.areaPi.equals(s.circleAreaPi)).toBe(true);
  });
  it("rejects fractional degrees", () => expect(() => arcSector(new Frac(1), 10.5)).toThrow());
});
