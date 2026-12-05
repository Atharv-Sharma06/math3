/**
 * Density helpers: population density (people / area) and mass density
 * (mass / volume) with exact unit conversion factors.
 */

export type LengthUnit = "mi" | "km" | "m" | "ft" | "cm" | "in";
export type MassUnit = "g" | "kg" | "lb";

/** Exact meters per unit (international definitions). */
export const METERS_PER: Record<LengthUnit, number> = {
  mi: 1609.344,
  km: 1000,
  m: 1,
  ft: 0.3048,
  cm: 0.01,
  in: 0.0254,
};

/** Exact grams per unit. */
export const GRAMS_PER: Record<MassUnit, number> = { g: 1, kg: 1000, lb: 453.59237 };

export const convertLength = (v: number, from: LengthUnit, to: LengthUnit): number => (v * METERS_PER[from]) / METERS_PER[to];
export const convertArea = (v: number, from: LengthUnit, to: LengthUnit): number => v * (METERS_PER[from] / METERS_PER[to]) ** 2;
export const convertVolume = (v: number, from: LengthUnit, to: LengthUnit): number => v * (METERS_PER[from] / METERS_PER[to]) ** 3;
export const convertMass = (v: number, from: MassUnit, to: MassUnit): number => (v * GRAMS_PER[from]) / GRAMS_PER[to];

/* ---------------- areas ---------------- */

export type RegionShape = "rectangle" | "circle" | "triangle" | "trapezoid";

export interface RegionDims {
  /** rectangle: length, width · circle: radius · triangle: base, height · trapezoid: base1, base2, height */
  p: number;
  q: number;
  s: number;
}

export interface Measured {
  value: number;
  /** For round shapes: the exact coefficient of π (value = coeff·π); otherwise null. */
  piCoeff: number | null;
}

export function regionArea(shape: RegionShape, d: RegionDims): Measured {
  switch (shape) {
    case "rectangle":
      return { value: d.p * d.q, piCoeff: null };
    case "circle":
      return { value: Math.PI * d.p * d.p, piCoeff: d.p * d.p };
    case "triangle":
      return { value: 0.5 * d.p * d.q, piCoeff: null };
    case "trapezoid":
      return { value: 0.5 * (d.p + d.q) * d.s, piCoeff: null };
  }
}

export type SolidShape = "rect-prism" | "cylinder" | "sphere";

export interface SolidDims {
  /** prism: l, w, h · cylinder: r, h · sphere: r */
  p: number;
  q: number;
  s: number;
}

export function solidVolume(shape: SolidShape, d: SolidDims): Measured {
  switch (shape) {
    case "rect-prism":
      return { value: d.p * d.q * d.s, piCoeff: null };
    case "cylinder":
      return { value: Math.PI * d.p * d.p * d.q, piCoeff: d.p * d.p * d.q };
    case "sphere":
      return { value: (4 / 3) * Math.PI * d.p ** 3, piCoeff: (4 / 3) * d.p ** 3 };
  }
}

/* ---------------- densities ---------------- */

/** People (or items) per unit area. Null when the area is not positive. */
export function perArea(count: number, area: number): number | null {
  return area > 0 ? count / area : null;
}

export type MassDensityUnit = "g/cm3" | "kg/m3" | "lb/ft3";

/** grams-per-cm³ → another density unit. */
export function densityFromGramsPerCm3(d: number, to: MassDensityUnit): number {
  switch (to) {
    case "g/cm3":
      return d;
    case "kg/m3":
      return d * 1000;
    case "lb/ft3":
      return (d * (METERS_PER.ft * 100) ** 3) / GRAMS_PER.lb;
  }
}

export function densityToGramsPerCm3(d: number, from: MassDensityUnit): number {
  return d / densityFromGramsPerCm3(1, from);
}

/** Mass density (g/cm³) from a mass and a volume in given units. */
export function massDensity(mass: number, massUnit: MassUnit, volume: number, lengthUnit: LengthUnit): number | null {
  const cm3 = convertVolume(volume, lengthUnit, "cm");
  return cm3 > 0 ? convertMass(mass, massUnit, "g") / cm3 : null;
}

/** Reference materials (g/cm³, standard values near 20 °C). */
export const REFERENCE_MATERIALS: { name: string; density: number }[] = [
  { name: "Ice", density: 0.917 },
  { name: "Water", density: 1.0 },
  { name: "Aluminum", density: 2.7 },
  { name: "Iron", density: 7.87 },
  { name: "Copper", density: 8.96 },
  { name: "Lead", density: 11.34 },
  { name: "Gold", density: 19.32 },
];

export type Buoyancy = "floats" | "sinks" | "neutral";

/** Floats in water (1 g/cm³) when less dense. */
export function buoyancyInWater(gPerCm3: number): Buoyancy {
  if (Math.abs(gPerCm3 - 1) < 1e-9) return "neutral";
  return gPerCm3 < 1 ? "floats" : "sinks";
}

/** Closest reference material by relative difference. */
export function closestMaterial(gPerCm3: number): { name: string; density: number; relDiff: number } {
  let best = REFERENCE_MATERIALS[0]!;
  let bestDiff = Infinity;
  for (const m of REFERENCE_MATERIALS) {
    const diff = Math.abs(Math.log(gPerCm3 / m.density));
    if (diff < bestDiff) {
      best = m;
      bestDiff = diff;
    }
  }
  return { ...best, relDiff: Math.abs(gPerCm3 - best.density) / best.density };
}

/** Halton sequence (deterministic quasi-random points for the dot picture). */
export function halton(i: number, base: number): number {
  let f = 1;
  let r = 0;
  let n = i;
  while (n > 0) {
    f /= base;
    r += f * (n % base);
    n = Math.floor(n / base);
  }
  return r;
}
