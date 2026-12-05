"use client";

import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import type { Orientation } from "@/lib/viz-math/solids";
import { fmt } from "@/lib/viz-math/solids";
import type { PlaneState } from "./use-plane";

const ORIENTATIONS = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
  { value: "angled", label: "Angled" },
] as const;

/** Controls for the slicing plane: orientation, position, tilt and rotation. */
export function PlaneControls({
  state,
  onChange,
  offset,
  symmetric,
}: {
  state: PlaneState;
  onChange: (next: PlaneState) => void;
  offset: number;
  symmetric: boolean;
}) {
  const set = (patch: Partial<PlaneState>) => onChange({ ...state, ...patch });
  const display =
    state.orientation === "horizontal"
      ? `height y = ${fmt(offset)}`
      : state.orientation === "vertical"
        ? `distance from center = ${fmt(offset)}`
        : `${Math.round(state.t * 100)}% across`;
  return (
    <div className="grid gap-3">
      <div className="grid gap-1.5">
        <span className="text-[13px] text-fg-2" id="plane-orientation-label">
          Slicing plane
        </span>
        <Segmented<Orientation>
          value={state.orientation}
          onChange={(orientation) => set({ orientation })}
          options={ORIENTATIONS}
          ariaLabel="Slicing plane orientation"
          size="sm"
        />
      </div>
      <Slider label="Plane position" display={display} value={state.t} min={0} max={1} step={0.005} onChange={(t) => set({ t })} />
      {state.orientation === "angled" && (
        <Slider
          label="Tilt from horizontal"
          display={`${Math.round(state.angledTilt)}°`}
          value={state.angledTilt}
          min={5}
          max={85}
          step={1}
          onChange={(angledTilt) => set({ angledTilt })}
        />
      )}
      {!symmetric && state.orientation !== "horizontal" && (
        <Slider
          label="Turn the plane"
          display={`${Math.round(state.azimuth)}°`}
          value={state.azimuth}
          min={0}
          max={355}
          step={5}
          onChange={(azimuth) => set({ azimuth })}
        />
      )}
    </div>
  );
}
