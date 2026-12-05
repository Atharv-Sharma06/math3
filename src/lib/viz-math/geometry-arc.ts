/**
 * Arc length and sector area for a circle of radius r and central angle θ
 * (whole degrees). Exact values are coefficients of π (Frac).
 */
import { Frac } from "../math/frac";

export interface ArcSector {
  /** θ in degrees */
  deg: number;
  /** θ in radians as a multiple of π (θ/180) */
  radPi: Frac;
  /** Arc length = arcPi · π */
  arcPi: Frac;
  /** Sector area = areaPi · π */
  areaPi: Frac;
  /** Whole circle: circumference 2r·π, area r²·π */
  circumferencePi: Frac;
  circleAreaPi: Frac;
  arc: number;
  area: number;
  radians: number;
  /** Fraction of the circle: θ/360 */
  fraction: Frac;
}

export function arcSector(r: Frac, deg: number): ArcSector {
  if (!Number.isInteger(deg)) throw new Error("arcSector expects whole degrees");
  const fraction = new Frac(deg, 360);
  const radPi = new Frac(deg, 180);
  const arcPi = radPi.mul(r); // s = rθ
  const areaPi = fraction.mul(r.mul(r)); // θ/360 · πr²
  return {
    deg,
    radPi,
    arcPi,
    areaPi,
    circumferencePi: r.mul(2),
    circleAreaPi: r.mul(r),
    arc: arcPi.toNumber() * Math.PI,
    area: areaPi.toNumber() * Math.PI,
    radians: radPi.toNumber() * Math.PI,
    fraction,
  };
}
