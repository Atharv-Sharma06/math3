import { describe, expect, it } from "vitest";
import {
  STANDARD_DEGS,
  angleFromPoint,
  areCoterminal,
  axisName,
  coterminal,
  exactTrig,
  isStandardDeg,
  normalizeDeg,
  pointLabel,
  quadrantOf,
  quadrantSigns,
  radianMultiple,
  radiansPlain,
  radiansTex,
  radicalPlain,
  radicalTex,
  radicalValue,
  referenceDeg,
  referenceWedge,
  snapAngle,
  trigValues,
} from "./trig";

const EXPECT: Record<number, { cos: string; sin: string; tan: string | null; rad: string }> = {
  0: { cos: "1", sin: "0", tan: "0", rad: "0" },
  30: { cos: "\\frac{\\sqrt{3}}{2}", sin: "\\frac{1}{2}", tan: "\\frac{\\sqrt{3}}{3}", rad: "\\frac{\\pi}{6}" },
  45: { cos: "\\frac{\\sqrt{2}}{2}", sin: "\\frac{\\sqrt{2}}{2}", tan: "1", rad: "\\frac{\\pi}{4}" },
  60: { cos: "\\frac{1}{2}", sin: "\\frac{\\sqrt{3}}{2}", tan: "\\sqrt{3}", rad: "\\frac{\\pi}{3}" },
  90: { cos: "0", sin: "1", tan: null, rad: "\\frac{\\pi}{2}" },
  120: { cos: "-\\frac{1}{2}", sin: "\\frac{\\sqrt{3}}{2}", tan: "-\\sqrt{3}", rad: "\\frac{2\\pi}{3}" },
  135: { cos: "-\\frac{\\sqrt{2}}{2}", sin: "\\frac{\\sqrt{2}}{2}", tan: "-1", rad: "\\frac{3\\pi}{4}" },
  150: { cos: "-\\frac{\\sqrt{3}}{2}", sin: "\\frac{1}{2}", tan: "-\\frac{\\sqrt{3}}{3}", rad: "\\frac{5\\pi}{6}" },
  180: { cos: "-1", sin: "0", tan: "0", rad: "\\pi" },
  210: { cos: "-\\frac{\\sqrt{3}}{2}", sin: "-\\frac{1}{2}", tan: "\\frac{\\sqrt{3}}{3}", rad: "\\frac{7\\pi}{6}" },
  225: { cos: "-\\frac{\\sqrt{2}}{2}", sin: "-\\frac{\\sqrt{2}}{2}", tan: "1", rad: "\\frac{5\\pi}{4}" },
  240: { cos: "-\\frac{1}{2}", sin: "-\\frac{\\sqrt{3}}{2}", tan: "\\sqrt{3}", rad: "\\frac{4\\pi}{3}" },
  270: { cos: "0", sin: "-1", tan: null, rad: "\\frac{3\\pi}{2}" },
  300: { cos: "\\frac{1}{2}", sin: "-\\frac{\\sqrt{3}}{2}", tan: "-\\sqrt{3}", rad: "\\frac{5\\pi}{3}" },
  315: { cos: "\\frac{\\sqrt{2}}{2}", sin: "-\\frac{\\sqrt{2}}{2}", tan: "-1", rad: "\\frac{7\\pi}{4}" },
  330: { cos: "\\frac{\\sqrt{3}}{2}", sin: "-\\frac{1}{2}", tan: "-\\frac{\\sqrt{3}}{3}", rad: "\\frac{11\\pi}{6}" },
};

describe("standard angles", () => {
  it("has exactly 16 standard angles in [0, 360)", () => {
    expect(STANDARD_DEGS).toHaveLength(16);
    const found = Array.from({ length: 360 }, (_, i) => i).filter(isStandardDeg);
    expect(found).toEqual([...STANDARD_DEGS]);
  });

  for (const deg of STANDARD_DEGS) {
    it(`exact values at ${deg} degrees`, () => {
      const e = exactTrig(deg)!;
      const x = EXPECT[deg]!;
      expect(radicalTex(e.cos)).toBe(x.cos);
      expect(radicalTex(e.sin)).toBe(x.sin);
      expect(e.tan ? radicalTex(e.tan) : null).toBe(x.tan);
      expect(radiansTex(deg)).toBe(x.rad);
      // exact table agrees with floating-point trig
      const t = (deg * Math.PI) / 180;
      expect(radicalValue(e.cos)).toBeCloseTo(Math.cos(t), 12);
      expect(radicalValue(e.sin)).toBeCloseTo(Math.sin(t), 12);
      if (e.tan) expect(radicalValue(e.tan)).toBeCloseTo(Math.tan(t), 10);
      else expect(Math.abs(Math.cos(t))).toBeLessThan(1e-12);
      // Pythagorean identity holds on the exact values
      expect(radicalValue(e.cos) ** 2 + radicalValue(e.sin) ** 2).toBeCloseTo(1, 12);
    });
  }

  it("returns null for non-standard angles", () => {
    expect(exactTrig(10)).toBeNull();
    expect(exactTrig(30.5)).toBeNull();
    expect(exactTrig(Number.NaN)).toBeNull();
  });

  it("handles negative and large coterminal angles exactly", () => {
    expect(radicalTex(exactTrig(-30)!.sin)).toBe("-\\frac{1}{2}");
    expect(radicalTex(exactTrig(-30)!.cos)).toBe("\\frac{\\sqrt{3}}{2}");
    expect(radicalTex(exactTrig(390)!.sin)).toBe("\\frac{1}{2}");
    expect(radicalTex(exactTrig(-90)!.sin)).toBe("-1");
    expect(radicalTex(exactTrig(-180)!.cos)).toBe("-1");
    expect(exactTrig(-270)!.tan).toBeNull();
    expect(radicalTex(exactTrig(720)!.cos)).toBe("1");
  });

  it("plain labels", () => {
    expect(radicalPlain(exactTrig(150)!.cos)).toBe("−√3/2");
    expect(pointLabel(45)).toBe("(√2/2, √2/2)");
    expect(pointLabel(270)).toBe("(0, −1)");
    expect(pointLabel(10)).toBe("(0.985, 0.174)");
  });
});

describe("angle bookkeeping", () => {
  it("normalizes", () => {
    expect(normalizeDeg(-30)).toBe(330);
    expect(normalizeDeg(390)).toBe(30);
    expect(normalizeDeg(360)).toBe(0);
    expect(normalizeDeg(-720)).toBe(0);
    expect(normalizeDeg(359.9999999999)).toBe(0);
  });

  it("reference angles", () => {
    expect(referenceDeg(150)).toBe(30);
    expect(referenceDeg(210)).toBe(30);
    expect(referenceDeg(330)).toBe(30);
    expect(referenceDeg(135)).toBe(45);
    expect(referenceDeg(240)).toBe(60);
    expect(referenceDeg(-60)).toBe(60);
    expect(referenceDeg(0)).toBe(0);
    expect(referenceDeg(180)).toBe(0);
  });

  it("reference wedge spans exactly the reference angle", () => {
    for (let d = 1; d < 360; d += 7) {
      if (d === 90 || d === 270) continue;
      const [a, b] = referenceWedge(d);
      expect(b - a).toBeCloseTo(referenceDeg(d), 9);
    }
  });

  it("quadrants and sign rules agree with the numeric values", () => {
    expect(quadrantOf(10)).toBe(1);
    expect(quadrantOf(100)).toBe(2);
    expect(quadrantOf(200)).toBe(3);
    expect(quadrantOf(300)).toBe(4);
    expect(quadrantOf(0)).toBe("axis");
    expect(quadrantOf(90)).toBe("axis");
    expect(quadrantOf(270)).toBe("axis");
    expect(quadrantOf(-90)).toBe("axis");
    for (const d of [20, 110, 200, 290]) {
      const q = quadrantOf(d) as 1 | 2 | 3 | 4;
      const s = quadrantSigns(q);
      const v = trigValues(d);
      expect(Math.sign(v.cos)).toBe(s.cos);
      expect(Math.sign(v.sin)).toBe(s.sin);
      expect(Math.sign(v.tan!)).toBe(s.tan);
    }
    expect(axisName(180)).toBe("negative x-axis");
    expect(axisName(30)).toBeNull();
  });

  it("tan is undefined at 90 and 270 and finite elsewhere", () => {
    expect(trigValues(90).tan).toBeNull();
    expect(trigValues(270).tan).toBeNull();
    expect(trigValues(-90).tan).toBeNull();
    expect(trigValues(45).tan).toBeCloseTo(1, 12);
    expect(trigValues(89.9).tan).not.toBeNull();
  });

  it("coterminal angles", () => {
    expect(coterminal(30, 1)).toBe(390);
    expect(coterminal(30, -1)).toBe(-330);
    expect(areCoterminal(30, 390)).toBe(true);
    expect(areCoterminal(30, -330)).toBe(true);
    expect(areCoterminal(30, 210)).toBe(false);
  });

  it("radian multiples", () => {
    expect(radianMultiple(150)!.toString()).toBe("5/6");
    expect(radianMultiple(-45)!.toString()).toBe("-1/4");
    expect(radianMultiple(12.5)).toBeNull();
    expect(radiansTex(-45)).toBe("-\\frac{\\pi}{4}");
    expect(radiansTex(360)).toBe("2\\pi");
    expect(radiansPlain(210)).toBe("7π/6");
    expect(radiansPlain(180)).toBe("π");
    expect(radiansTex(10.5)).toBe("0.183");
  });

  it("snaps to standard angles within tolerance, wrapping at 360", () => {
    expect(snapAngle(148)).toEqual({ deg: 150, snapped: true });
    expect(snapAngle(358.5)).toEqual({ deg: 0, snapped: true });
    expect(snapAngle(0.5)).toEqual({ deg: 0, snapped: true });
    expect(snapAngle(52).snapped).toBe(false);
    expect(snapAngle(52).deg).toBe(52);
    expect(snapAngle(-1)).toEqual({ deg: 0, snapped: true });
    expect(snapAngle(44, 4)).toEqual({ deg: 45, snapped: true });
  });

  it("angleFromPoint", () => {
    expect(angleFromPoint(1, 0)).toBe(0);
    expect(angleFromPoint(0, 1)).toBeCloseTo(90, 9);
    expect(angleFromPoint(-1, 0)).toBeCloseTo(180, 9);
    expect(angleFromPoint(0, -1)).toBeCloseTo(270, 9);
    expect(angleFromPoint(Math.SQRT1_2, -Math.SQRT1_2)).toBeCloseTo(315, 9);
  });
});
