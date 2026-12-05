"use client";

import { useMemo, useState } from "react";
import {
  crossSection,
  planeAt,
  planeNormal,
  planeRange,
  type Dims,
  type Orientation,
  type PlaneSpec,
  type Section,
  type SolidKind,
} from "@/lib/viz-math/solids";

export interface PlaneState {
  orientation: Orientation;
  angledTilt: number;
  azimuth: number;
  /** Position across the solid, 0 to 1. */
  t: number;
}

export const SYMMETRIC: readonly SolidKind[] = ["cylinder", "cone", "sphere", "hemisphere"];

export function usePlane(kind: SolidKind, dims: Dims, initial?: Partial<PlaneState>) {
  const [state, setState] = useState<PlaneState>({
    orientation: "horizontal",
    angledTilt: 35,
    azimuth: 25,
    t: 0.5,
    ...initial,
  });
  const tilt = state.orientation === "horizontal" ? 0 : state.orientation === "vertical" ? 90 : state.angledTilt;
  const symmetric = SYMMETRIC.includes(kind);
  const azimuth = symmetric || state.orientation === "horizontal" ? 0 : state.azimuth;
  const spec: PlaneSpec = useMemo(() => planeAt(kind, dims, tilt, azimuth, state.t), [kind, dims, tilt, azimuth, state.t]);
  const section: Section = useMemo(() => crossSection(kind, dims, spec), [kind, dims, spec]);
  const range = useMemo(() => planeRange(kind, dims, planeNormal(tilt, azimuth)), [kind, dims, tilt, azimuth]);
  return { state, setState, spec, section, range, tilt, azimuth, symmetric };
}
