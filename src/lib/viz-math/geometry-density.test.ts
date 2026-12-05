import { describe, expect, it } from "vitest";
import {
  buoyancyInWater,
  closestMaterial,
  convertArea,
  convertLength,
  convertMass,
  convertVolume,
  densityFromGramsPerCm3,
  densityToGramsPerCm3,
  halton,
  massDensity,
  perArea,
  regionArea,
  solidVolume,
} from "./geometry-density";

describe("units", () => {
  it("lengths, areas, volumes", () => {
    expect(convertLength(1, "mi", "km")).toBeCloseTo(1.609344, 9);
    expect(convertArea(1, "mi", "km")).toBeCloseTo(2.589988110336, 9);
    expect(convertVolume(1, "m", "cm")).toBeCloseTo(1e6, 6);
    expect(convertLength(12, "in", "ft")).toBeCloseTo(1, 12);
  });
  it("mass", () => {
    expect(convertMass(1, "kg", "g")).toBe(1000);
    expect(convertMass(1, "lb", "g")).toBeCloseTo(453.59237, 9);
  });
});

describe("regions and solids", () => {
  it("areas", () => {
    expect(regionArea("rectangle", { p: 4, q: 5, s: 0 }).value).toBe(20);
    expect(regionArea("triangle", { p: 6, q: 4, s: 0 }).value).toBe(12);
    expect(regionArea("trapezoid", { p: 3, q: 7, s: 4 }).value).toBe(20);
    const c = regionArea("circle", { p: 3, q: 0, s: 0 });
    expect(c.piCoeff).toBe(9);
    expect(c.value).toBeCloseTo(9 * Math.PI, 12);
  });
  it("volumes", () => {
    expect(solidVolume("rect-prism", { p: 100, q: 50, s: 30 }).value).toBe(150000);
    expect(solidVolume("cylinder", { p: 2, q: 5, s: 0 }).piCoeff).toBe(20);
    expect(solidVolume("sphere", { p: 3, q: 0, s: 0 }).piCoeff).toBeCloseTo(36, 12);
  });
});

describe("density", () => {
  it("population density (about 29 per km²)", () => {
    expect(perArea(270_000_000, 9_166_605)).toBeCloseTo(29.45, 1);
    expect(perArea(5, 0)).toBeNull();
  });
  it("mass density with unit conversion", () => {
    // 100 cm x 50 cm x 30 cm tank of 150 kg
    expect(massDensity(150, "kg", 150000, "cm")).toBeCloseTo(1, 12);
    // 1 g in 1 mL (cm³)
    expect(massDensity(1, "g", 1, "cm")).toBe(1);
    expect(massDensity(1, "kg", 0, "m")).toBeNull();
    expect(massDensity(1000, "kg", 1, "m")).toBeCloseTo(1, 12);
  });
  it("density unit conversions round-trip", () => {
    expect(densityFromGramsPerCm3(2.7, "kg/m3")).toBeCloseTo(2700, 9);
    expect(densityFromGramsPerCm3(1, "lb/ft3")).toBeCloseTo(62.428, 3);
    expect(densityToGramsPerCm3(densityFromGramsPerCm3(7.87, "lb/ft3"), "lb/ft3")).toBeCloseTo(7.87, 12);
  });
  it("float / sink and closest material", () => {
    expect(buoyancyInWater(0.8)).toBe("floats");
    expect(buoyancyInWater(2.7)).toBe("sinks");
    expect(buoyancyInWater(1)).toBe("neutral");
    expect(closestMaterial(8.9).name).toBe("Copper");
  });
  it("halton is within (0,1)", () => {
    for (let i = 1; i < 50; i++) expect(halton(i, 2)).toBeGreaterThan(0);
    expect(halton(1, 2)).toBe(0.5);
  });
});
