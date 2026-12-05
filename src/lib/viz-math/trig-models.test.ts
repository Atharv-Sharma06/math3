import { describe, expect, it } from "vitest";
import {
  arcLength,
  ferrisHeight,
  ferrisModel,
  ferrisModelAt,
  ferrisModelTex,
  ferrisPosition,
  ferrisReduced,
  ferrisSolve,
  periodTex,
  piMultiple,
  piOrDecimalTex,
  sectorArea,
  sinusoidAlternate,
  sinusoidAt,
  sinusoidFeatures,
  sinusoidKeyPoints,
  sinusoidTex,
  type Ferris,
  type FerrisDir,
  type FerrisStart,
} from "./trig-models";

describe("radians and pi multiples", () => {
  it("arc length and sector area", () => {
    expect(arcLength(5, Math.PI)).toBeCloseTo(5 * Math.PI, 12);
    expect(sectorArea(4, Math.PI / 2)).toBeCloseTo(4 * Math.PI, 12);
  });
  it("detects rational multiples of pi", () => {
    expect(piMultiple(Math.PI / 6)!.toString()).toBe("1/6");
    expect(piMultiple((-5 * Math.PI) / 12)!.toString()).toBe("-5/12");
    expect(piMultiple(0)!.toString()).toBe("0");
    expect(piMultiple(1)).toBeNull();
    expect(piOrDecimalTex(Math.PI)).toBe("\\pi");
    expect(piOrDecimalTex(1.5)).toBe("1.5");
  });
});

describe("sinusoid", () => {
  it("features use |A| and 2π/|B|", () => {
    const f = sinusoidFeatures({ fn: "sin", A: -3, B: -2, C: 1, D: 4 });
    expect(f.amplitude).toBe(3);
    expect(f.period).toBeCloseTo(Math.PI, 12);
    expect(f.max).toBe(7);
    expect(f.min).toBe(1);
    expect(f.reflected).toBe(true);
    expect(f.negativeB).toBe(true);
    expect(f.midline).toBe(4);
  });
  it("B = 0 has no period", () => {
    expect(sinusoidFeatures({ fn: "cos", A: 1, B: 0, C: 0, D: 0 }).period).toBe(Infinity);
    expect(sinusoidKeyPoints({ fn: "cos", A: 1, B: 0, C: 0, D: 0 })).toEqual([]);
  });
  it("key points of sin start on the midline and match the function", () => {
    const s = { fn: "sin" as const, A: 2, B: 1, C: 0, D: 1 };
    const kp = sinusoidKeyPoints(s);
    expect(kp.map((p) => p.kind)).toEqual(["mid", "max", "mid", "min", "mid"]);
    kp.forEach((p) => expect(p.y).toBeCloseTo(sinusoidAt(s, p.x), 12));
    expect(kp[1]!.y).toBeCloseTo(3, 12);
    expect(kp[4]!.x).toBeCloseTo(2 * Math.PI, 12);
  });
  it("cos starts at max; negative A starts at min; negative B flips sin", () => {
    expect(sinusoidKeyPoints({ fn: "cos", A: 1, B: 1, C: 0, D: 0 }).map((p) => p.kind)).toEqual(["max", "mid", "min", "mid", "max"]);
    expect(sinusoidKeyPoints({ fn: "cos", A: -1, B: 1, C: 0, D: 0 }).map((p) => p.kind)).toEqual(["min", "mid", "max", "mid", "min"]);
    expect(sinusoidKeyPoints({ fn: "sin", A: 1, B: -1, C: 0, D: 0 }).map((p) => p.kind)).toEqual(["mid", "min", "mid", "max", "mid"]);
  });
  it("a cycle repeats after one period for any parameters", () => {
    const s = { fn: "sin" as const, A: 1.5, B: -1.5, C: Math.PI / 4, D: -2 };
    const P = sinusoidFeatures(s).period;
    for (const x of [-3, 0.2, 2.9]) expect(sinusoidAt(s, x + P)).toBeCloseTo(sinusoidAt(s, x), 10);
  });
  it("equation TeX", () => {
    expect(sinusoidTex({ fn: "sin", A: 1, B: 1, C: 0, D: 0 })).toBe("y = \\sin\\left(x\\right)");
    expect(sinusoidTex({ fn: "cos", A: -2, B: 3, C: Math.PI / 4, D: -1 })).toBe(
      "y = -2\\cos\\left(3\\left(x - \\frac{\\pi}{4}\\right)\\right) - 1",
    );
    expect(sinusoidTex({ fn: "sin", A: 1, B: 0.5, C: -Math.PI / 2, D: 2 })).toBe(
      "y = \\sin\\left(\\frac{1}{2}\\left(x + \\frac{\\pi}{2}\\right)\\right) + 2",
    );
  });
  it("the sine and cosine forms of the same graph agree everywhere", () => {
    for (const fn of ["sin", "cos"] as const)
      for (const B of [-2, -0.5, 1, 1.5, 3]) {
        const s = { fn, A: -1.5, B, C: Math.PI / 6, D: 2 };
        const alt = sinusoidAlternate(s)!;
        expect(alt.fn).not.toBe(fn);
        for (let x = -7; x <= 7; x += 0.37) expect(sinusoidAt(alt, x)).toBeCloseTo(sinusoidAt(s, x), 9);
      }
    expect(sinusoidAlternate({ fn: "sin", A: 1, B: 0, C: 0, D: 0 })).toBeNull();
    expect(sinusoidAlternate({ fn: "sin", A: 1, B: 1, C: 0, D: 0 })!.C).toBeCloseTo(Math.PI / 2, 12);
  });
  it("period TeX", () => {
    expect(periodTex(1)).toBe("2\\pi");
    expect(periodTex(-2)).toBe("\\pi");
    expect(periodTex(0.5)).toBe("4\\pi");
    expect(periodTex(1.5)).toBe("\\frac{4\\pi}{3}");
  });
});

const STARTS: FerrisStart[] = ["bottom", "top", "right", "left"];
const DIRS: FerrisDir[] = ["ccw", "cw"];

describe("ferris wheel", () => {
  const base = { r: 15, c: 20, P: 12 };

  it("starts where it says it starts", () => {
    const at = (start: FerrisStart, dir: FerrisDir = "ccw") => ferrisHeight({ ...base, start, dir }, 0);
    expect(at("bottom")).toBeCloseTo(5, 10);
    expect(at("top")).toBeCloseTo(35, 10);
    expect(at("right")).toBeCloseTo(20, 10);
    expect(at("left")).toBeCloseTo(20, 10);
    expect(ferrisPosition({ ...base, start: "right", dir: "ccw" }, 0).x).toBeCloseTo(15, 10);
  });

  it("direction: ccw from 3 o'clock rises, cw falls", () => {
    expect(ferrisHeight({ ...base, start: "right", dir: "ccw" }, 1)).toBeGreaterThan(20);
    expect(ferrisHeight({ ...base, start: "right", dir: "cw" }, 1)).toBeLessThan(20);
  });

  it("closed-form model equals the geometric simulation for all starts/directions", () => {
    for (const start of STARTS)
      for (const dir of DIRS) {
        const w: Ferris = { ...base, start, dir };
        const m = ferrisModel(w);
        for (let t = -3; t <= 30; t += 0.7) expect(ferrisModelAt(m, t)).toBeCloseTo(ferrisHeight(w, t), 9);
      }
  });

  it("teacher example: bottom start gives -r cos(2πt/P) + c", () => {
    const w: Ferris = { r: 15, c: 20, P: 2, start: "bottom", dir: "ccw" };
    const m = ferrisModel(w);
    expect(m).toEqual({ fn: "cos", a: -15, c: 20, P: 2 });
    // 0.7 min -> 28.8 ft and 1.1 min -> 34.3 ft (Trig Applications key)
    expect(ferrisModelAt(m, 0.7)).toBeCloseTo(28.8, 1);
    expect(ferrisModelAt(m, 1.1)).toBeCloseTo(34.3, 1);
    const tex = ferrisModelTex(w);
    expect(tex.general).toBe("h(t) = -r\\cos\\left(\\frac{2\\pi t}{P}\\right) + c");
    expect(tex.substituted).toBe("h(t) = -15\\cos\\left(\\frac{2\\pi t}{2}\\right) + 20");
    expect(tex.simplified).toBe("h(t) = -15\\cos\\left(\\pi\\,t\\right) + 20");
  });

  it("solves h(t) = y for every start and direction; times are in [0, P)", () => {
    for (const start of STARTS)
      for (const dir of DIRS)
        for (const y of [5.5, 8, 12.25, 20, 27, 31.5, 34.75]) {
          const w: Ferris = { ...base, start, dir };
          const ts = ferrisSolve(w, y);
          expect(ts).toHaveLength(2);
          ts.forEach((t) => {
            expect(t).toBeGreaterThanOrEqual(0);
            expect(t).toBeLessThan(w.P);
            expect(ferrisHeight(w, t)).toBeCloseTo(y, 8);
          });
          expect(ts[0]!).toBeLessThan(ts[1]!);
        }
  });

  it("one solution at the extremes, none outside", () => {
    const w: Ferris = { ...base, start: "bottom", dir: "ccw" };
    expect(ferrisSolve(w, 5)).toEqual([0]);
    const top = ferrisSolve(w, 35);
    expect(top).toHaveLength(1);
    expect(top[0]!).toBeCloseTo(6, 8);
    expect(ferrisSolve(w, 36)).toEqual([]);
    expect(ferrisSolve(w, 4.99)).toEqual([]);
  });

  it("bottom start at midline: quarter and three-quarter period", () => {
    const ts = ferrisSolve({ ...base, start: "bottom", dir: "ccw" }, 20);
    expect(ts[0]!).toBeCloseTo(3, 9);
    expect(ts[1]!).toBeCloseTo(9, 9);
  });

  it("reduced equation", () => {
    const r = ferrisReduced({ ...base, start: "bottom", dir: "ccw" }, 12.5);
    expect(r.fn).toBe("cos");
    expect(r.value).toBeCloseTo(0.5, 12);
    expect(r.feasible).toBe(true);
    expect(ferrisReduced({ ...base, start: "bottom", dir: "ccw" }, 40).feasible).toBe(false);
  });
});
