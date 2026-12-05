"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Diagram } from "@/components/viz/diagram/diagram";
import { useReducedMotion } from "@/components/viz/use-reduced-motion";
import { PlaneControls } from "@/components/viz/three/plane-controls";
import RevolutionCanvas from "@/components/viz/three/revolution-canvas";
import { SectionReadout } from "@/components/viz/three/section-figure";
import SolidCanvas from "@/components/viz/three/solid-canvas";
import { DimSliders, SolidSelect, describeDims, diagramLabels } from "@/components/viz/three/solid-controls";
import { usePlane } from "@/components/viz/three/use-plane";
import { useWebgl } from "@/components/viz/three/webgl";
import {
  REV_NAMES,
  REV_SHAPES,
  SOLID_NAMES,
  defaultDims,
  fmt,
  normalizeDims,
  possibleSections,
  revolutionHeight,
  revolutionProfile,
  revolutionVolume,
  solidExtent,
  type Dims,
  type RevParams,
  type RevShape,
  type SolidKind,
} from "@/lib/viz-math/solids";

type Mode = "sections" | "revolution";

/** SVG of the flat shape next to its axis of rotation. */
function ProfileFigure({ shape, params }: { shape: RevShape; params: RevParams }) {
  const W = 240;
  const H = 160;
  const profile = revolutionProfile(shape, params);
  const height = revolutionHeight(shape, params);
  const maxRho = Math.max(...profile.map((p) => p[0]));
  const k = Math.min((H - 30) / height, (W - 70) / Math.max(maxRho, 1e-6));
  const ax = 40;
  const base = H - 14;
  const d = profile.map((p, i) => `${i ? "L" : "M"}${(ax + p[0] * k).toFixed(2)} ${(base - p[1] * k).toFixed(2)}`).join("") + "Z";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full max-w-[260px] rounded-md border border-border bg-surface-2"
      role="img"
      aria-label={`${REV_NAMES[shape].shape} next to the vertical axis it rotates around`}
    >
      <line x1={ax} y1={8} x2={ax} y2={H - 6} stroke="var(--fg-2)" strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={ax + 6} y={16} fontSize={12} style={{ fill: "var(--muted)" }}>
        axis
      </text>
      <path d={d} fill="var(--accent-soft-2)" stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}

function SectionsMode() {
  const [kind, setKind] = useState<SolidKind>("cone");
  const [store, setStore] = useState<Partial<Record<SolidKind, Dims>>>({});
  const [cutAway, setCutAway] = useState(true);
  const gl = useWebgl();
  const dims = useMemo(() => normalizeDims(kind, store[kind] ?? defaultDims(kind)), [kind, store]);
  const plane = usePlane(kind, dims);
  const section = plane.section;
  const found = useMemo(() => possibleSections(kind, dims), [kind, dims]);
  const label = `${SOLID_NAMES[kind]} with ${describeDims(kind, dims)}, cut by a ${plane.state.orientation} plane. The cross section is: ${section.name}.`;
  const flat = (
    <div className="rounded-lg border border-border bg-surface-2 p-3">
      <Diagram diagram={{ type: "solid", solid: kind, labels: diagramLabels(kind, dims) }} />
      <p className="mt-1 text-center text-[12px] text-muted">The 3-D view is not available here (WebGL is off). The cross section is shown beside it.</p>
    </div>
  );
  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 @4xl:col-start-1 @4xl:row-start-1">
        {gl === null ? (
          <div className="aspect-[4/3] w-full rounded-lg border border-border bg-surface-2" aria-busy="true" />
        ) : gl ? (
          <SolidCanvas kind={kind} dims={dims} showDims={false} section={section} cutAway={cutAway} ariaLabel={label} fallback={flat} />
        ) : (
          flat
        )}
      </div>
      <div className="grid content-start gap-4 @4xl:col-start-2 @4xl:row-span-2 @4xl:row-start-1">
        <SolidSelect value={kind} onChange={setKind} />
        <DimSliders kind={kind} dims={dims} onChange={(next) => setStore((s) => ({ ...s, [kind]: next }))} />
        <div className="grid gap-3 border-t border-border pt-4">
          <PlaneControls state={plane.state} onChange={plane.setState} offset={plane.spec.offset} symmetric={plane.symmetric} />
          <Switch checked={cutAway} onChange={setCutAway} label="Remove the part above the plane" />
        </div>
      </div>
      <div className="grid min-w-0 gap-4 @4xl:col-start-1 @4xl:row-start-2">
        <SectionReadout section={section} extent={solidExtent(kind, dims)} />
        <div className="border-t border-border pt-3">
          <p className="text-[12px] text-muted">Shapes found by scanning many planes through this {SOLID_NAMES[kind].toLowerCase()}</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label="Possible cross sections">
            {found.map((n) => (
              <li key={n} className="rounded-md bg-surface-2 px-2 py-0.5 text-[13px] text-fg-2 ring-1 ring-inset ring-border">
                {n}
              </li>
            ))}
          </ul>
          <p className="mt-1.5 text-[12px] text-muted">Move the plane or change its tilt to find each one.</p>
        </div>
      </div>
    </div>
  );
}

function RevolutionMode() {
  const reduced = useReducedMotion();
  const [shape, setShape] = useState<RevShape>("triangle");
  const [params, setParams] = useState<RevParams>({ r: 3, h: 4, gap: 2 });
  const [sweep, setSweep] = useState(150);
  const [playing, setPlaying] = useState(false);
  const gl = useWebgl();
  const raf = useRef<number | null>(null);
  const sweepRef = useRef(sweep);
  useEffect(() => {
    sweepRef.current = sweep;
  }, [sweep]);

  useEffect(() => {
    if (!playing || reduced) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      const next = Math.min(360, sweepRef.current + dt * 0.09);
      sweepRef.current = next;
      setSweep(next);
      if (next >= 360) setPlaying(false);
      else raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [playing, reduced]);

  const vol = useMemo(() => revolutionVolume(shape, params), [shape, params]);
  const names = REV_NAMES[shape];
  const label = `${names.shape} rotated ${Math.round(sweep)} degrees around a vertical axis, forming a ${names.solid}.`;
  const profileFig = <ProfileFigure shape={shape} params={params} />;
  const set = (patch: Partial<RevParams>) => setParams((p) => ({ ...p, ...patch }));
  const rLabel = shape === "semicircle" ? "radius $r$" : shape === "offset-rectangle" ? "width $r$" : "$r$ (distance from the axis)";
  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 @4xl:col-start-1 @4xl:row-start-1">
        {gl === null ? (
          <div className="aspect-[4/3] w-full rounded-lg border border-border bg-surface-2" aria-busy="true" />
        ) : gl ? (
          <RevolutionCanvas
            shape={shape}
            params={params}
            sweepDeg={sweep}
            ariaLabel={label}
            fallback={<div className="grid place-items-center gap-2 rounded-lg border border-border bg-surface-2 p-3">{profileFig}<p className="text-[12px] text-muted">The 3-D view is not available here (WebGL is off).</p></div>}
          />
        ) : (
          <div className="grid place-items-center gap-2 rounded-lg border border-border bg-surface-2 p-3">
            {profileFig}
            <p className="text-[12px] text-muted">The 3-D view is not available here (WebGL is off), so only the flat shape is shown.</p>
          </div>
        )}
      </div>

      <div className="grid content-start gap-4 @4xl:col-start-2 @4xl:row-span-2 @4xl:row-start-1">
        <label className="grid gap-1.5 text-[13px] text-fg-2">
          Shape to rotate
          <select
            value={shape}
            onChange={(e) => setShape(e.target.value as RevShape)}
            className="h-8.5 w-full rounded-md border border-border bg-surface px-2 text-sm text-fg hover:border-border-strong focus-visible:outline-2 focus-visible:outline-accent"
          >
            {REV_SHAPES.map((s) => (
              <option key={s} value={s}>
                {REV_NAMES[s].shape}
              </option>
            ))}
          </select>
        </label>
        <Slider label="Angle swept" display={`${Math.round(sweep)}°`} value={sweep} min={0} max={360} step={1} onChange={(v) => { setPlaying(false); setSweep(v); }} />
        <div className="flex gap-2">
          {!reduced && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (!playing && sweep >= 360) setSweep(0);
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause /> : <Play />}
              {playing ? "Pause" : "Play sweep"}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => { setPlaying(false); setSweep(0); }}>
            <RotateCcw />
            Start over
          </Button>
        </div>
        <div className="grid gap-3 border-t border-border pt-4">
          <Slider label={rLabel} display={`$r=${fmt(params.r)}$`} value={params.r} min={1} max={6} step={0.5} onChange={(r) => set({ r })} />
          {shape !== "semicircle" && (
            <Slider label="$h$ (height along the axis)" display={`$h=${fmt(params.h)}$`} value={params.h} min={1} max={8} step={0.5} onChange={(h) => set({ h })} />
          )}
          {shape === "offset-rectangle" && (
            <Slider label="$g$ (gap from the axis)" display={`$g=${fmt(params.gap)}$`} value={params.gap} min={0.5} max={5} step={0.5} onChange={(gap) => set({ gap })} />
          )}
        </div>
      </div>

      <div className="grid min-w-0 gap-4 @4xl:col-start-1 @4xl:row-start-2">
        <div className="grid gap-4 @lg:grid-cols-[auto_minmax(0,1fr)]">
          {profileFig}
          <div className="min-w-0 text-[14px]" aria-live="polite">
            <p className="text-[12px] text-muted">Rotating a {names.shape.toLowerCase()} gives a</p>
            <p className="text-[17px] font-semibold text-fg">{names.solid.charAt(0).toUpperCase() + names.solid.slice(1)}</p>
            <p className="mt-1 text-[13px] text-fg-2">{vol.slices}</p>
          </div>
        </div>
        <div className="grid gap-1 border-t border-border pt-3 text-[14px]">
          <p className="text-[12px] text-muted">Volume by disks or washers</p>
          {vol.radiusTex.map((t) => (
            <div key={t} className="overflow-x-auto">
              <Tex>{t}</Tex>
            </div>
          ))}
          <div className="overflow-x-auto">
            <Tex>{vol.formula}</Tex>
          </div>
          <div className="overflow-x-auto">
            <Tex>{`${vol.subst}${vol.result}`}</Tex>
          </div>
          <p className="mt-1 text-[13px] text-fg-2">
            Swept so far: {Math.round(sweep)}&deg; of 360&deg;, which is a volume of about {fmt((vol.value * sweep) / 360)} cubic units.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Choose a solid and a slicing plane to see the named 2-D cross section, or rotate a flat shape into a solid. */
export default function CrossSectionExplorer() {
  const [mode, setMode] = useState<Mode>("sections");
  return (
    <div className="grid gap-4">
      <Segmented<Mode>
        value={mode}
        onChange={setMode}
        ariaLabel="Explorer mode"
        options={[
          { value: "sections", label: "Cross sections" },
          { value: "revolution", label: "Solids of revolution" },
        ]}
      />
      {mode === "sections" ? <SectionsMode /> : <RevolutionMode />}
    </div>
  );
}
