"use client";

import { useMemo, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Diagram } from "@/components/viz/diagram/diagram";
import { useReducedMotion } from "@/components/viz/use-reduced-motion";
import { PlaneControls } from "@/components/viz/three/plane-controls";
import { SectionReadout } from "@/components/viz/three/section-figure";
import SolidCanvas from "@/components/viz/three/solid-canvas";
import { DimSliders, MeasureReadout, SolidSelect, describeDims, diagramLabels } from "@/components/viz/three/solid-controls";
import { usePlane } from "@/components/viz/three/use-plane";
import { useWebgl } from "@/components/viz/three/webgl";
import {
  SOLID_KINDS,
  SOLID_NAMES,
  defaultDims,
  normalizeDims,
  slantInfo,
  solidExtent,
  type Dims,
  type SolidKind,
} from "@/lib/viz-math/solids";

export interface Solid3dProps {
  /** Which solid to start with. */
  solid?: SolidKind;
  /** Start with the slicing plane switched on. */
  crossSection?: boolean;
}

/** Interactive 3-D solids: dimensions, slant height, surface area, volume and plane cross sections. */
export default function Solid3d({ solid = "cylinder", crossSection = false }: Solid3dProps) {
  const initial: SolidKind = SOLID_KINDS.includes(solid) ? solid : "cylinder";
  const [kind, setKind] = useState<SolidKind>(initial);
  const [store, setStore] = useState<Partial<Record<SolidKind, Dims>>>({});
  const [showDims, setShowDims] = useState(true);
  const [showSlant, setShowSlant] = useState(true);
  const [slicing, setSlicing] = useState(crossSection);
  const [cutAway, setCutAway] = useState(false);
  const [rotate, setRotate] = useState(false);
  const gl = useWebgl();
  const reduced = useReducedMotion();


  const dims = useMemo(() => normalizeDims(kind, store[kind] ?? defaultDims(kind)), [kind, store]);
  const plane = usePlane(kind, dims);
  const slant = slantInfo(kind, dims);
  const section = slicing ? plane.section : null;

  const label = `${SOLID_NAMES[kind]} with ${describeDims(kind, dims)}.${section ? ` Slicing plane cross section: ${section.name}.` : ""}`;
  const flat = (
    <div className="rounded-lg border border-border bg-surface-2 p-3">
      <Diagram diagram={{ type: "solid", solid: kind, labels: diagramLabels(kind, dims) }} />
      <p className="mt-1 text-center text-[12px] text-muted">The 3-D view is not available here (WebGL is off), so this is the flat drawing.</p>
    </div>
  );

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 @4xl:col-start-1 @4xl:row-start-1">
        {gl === null ? (
          <div className="aspect-[4/3] w-full rounded-lg border border-border bg-surface-2" aria-busy="true" />
        ) : gl ? (
          <SolidCanvas
            kind={kind}
            dims={dims}
            showDims={showDims}
            showSlant={showSlant && !!slant}
            section={section}
            cutAway={cutAway && slicing}
            autoRotate={rotate && !reduced}
            ariaLabel={label}
            fallback={flat}
          />
        ) : (
          flat
        )}
      </div>

      <div className="grid content-start gap-4 @4xl:col-start-2 @4xl:row-span-2 @4xl:row-start-1">
        <SolidSelect value={kind} onChange={setKind} />
        <DimSliders kind={kind} dims={dims} onChange={(next) => setStore((s) => ({ ...s, [kind]: next }))} />
        <div className="grid gap-2">
          <Switch checked={showDims} onChange={setShowDims} label="Show dimension lines" />
          {slant && <Switch checked={showSlant} onChange={setShowSlant} label={`Highlight the ${slant.name} triangle`} />}
          {reduced ? (
            <p className="text-[12px] text-muted">Auto-rotate is unavailable because reduced motion is on.</p>
          ) : (
            <Switch checked={rotate} onChange={setRotate} label="Auto-rotate" />
          )}
        </div>
        <div className="grid gap-3 border-t border-border pt-4">
          <Switch checked={slicing} onChange={setSlicing} label="Slice with a plane" />
          {slicing && (
            <>
              <PlaneControls state={plane.state} onChange={plane.setState} offset={plane.spec.offset} symmetric={plane.symmetric} />
              <Switch checked={cutAway} onChange={setCutAway} label="Remove the part above the plane" />
            </>
          )}
        </div>
      </div>

      <div className="grid min-w-0 gap-5 @4xl:col-start-1 @4xl:row-start-2">
        <MeasureReadout kind={kind} dims={dims} showSlantWork={true} />
        {section && (
          <div className="border-t border-border pt-4">
            <SectionReadout section={section} extent={solidExtent(kind, dims)} />
          </div>
        )}
      </div>
    </div>
  );
}
