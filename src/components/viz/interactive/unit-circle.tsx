"use client";

import { useCallback, useMemo, useState, type KeyboardEvent as RKeyboardEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tex } from "@/components/math/tex";
import { cn } from "@/lib/utils";
import { UnitCircleLayer } from "../diagram/unit-circle-diagram";
import { FnCurve, Plot, PlotPoint, Segment, VLine, usePlot } from "../plot";
import {
  STANDARD_DEGS,
  anglePlain,
  angleFromPoint,
  angleTex,
  axisName,
  degToRad,
  degreesTex,
  exactTrig,
  isStandardDeg,
  normalizeDeg,
  plainNum,
  pointLabel,
  quadrantOf,
  quadrantSigns,
  radToDeg,
  radiansTex,
  radicalTex,
  referenceDeg,
  snapAngle,
  texNum,
  trigValues,
} from "@/lib/viz-math/trig";

type Units = "degrees" | "radians";
const ROMAN = { 1: "I", 2: "II", 3: "III", 4: "IV" } as const;

/** Focusable, draggable handle sitting on the terminal point. Dragging happens on the plot itself. */
function AngleHandle({ deg, valueText, onKey }: { deg: number; valueText: string; onKey: (e: RKeyboardEvent<SVGGElement>) => void }) {
  const ctx = usePlot();
  const v = trigValues(deg);
  const cx = ctx.sx(v.cos);
  const cy = ctx.sy(v.sin);
  return (
    <g
      tabIndex={0}
      role="slider"
      aria-label="Angle on the unit circle"
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(deg * 10) / 10}
      aria-valuetext={valueText}
      onKeyDown={onKey}
      className="group cursor-grab outline-none"
    >
      <circle cx={cx} cy={cy} r={20} fill="transparent" />
      <circle cx={cx} cy={cy} r={11} fill="var(--accent)" opacity={0.16} className="transition-opacity group-hover:opacity-30" />
      <circle cx={cx} cy={cy} r={13} fill="none" stroke="var(--accent)" strokeWidth={2} className="opacity-0 group-focus-visible:opacity-100" />
    </g>
  );
}

function TrigGraph({ fn, deg, onAngle }: { fn: "sin" | "cos"; deg: number; onAngle: (x: number, commit: boolean) => void }) {
  const rad = degToRad(deg);
  const f = fn === "sin" ? Math.sin : Math.cos;
  const tone = fn === "sin" ? "success" : "accent";
  const val = f(rad);
  return (
    <Plot
      x={[-0.4, 2 * Math.PI + 0.4]}
      y={[-1.4, 1.4]}
      aspect={0.46}
      step={[Math.PI / 2, 0.5]}
      labelEvery={[1, 2]}
      xTicks="pi"
      xLabel="θ"
      yLabel={fn === "sin" ? "sin θ" : "cos θ"}
      title={`Graph of ${fn} θ for θ from 0 to 2π. The marked point is at θ = ${anglePlain(deg, "radians")} where ${fn} θ = ${plainNum(val, 3)}.`}
      onPointerDown={(p, e) => {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* not supported */
        }
        onAngle(p.x, false);
      }}
      onPointerMove={(p, e) => {
        if (e.buttons & 1) onAngle(p.x, false);
      }}
    >
      <FnCurve f={f} domain={[0, 2 * Math.PI]} tone={tone} />
      <VLine x={rad} tone="muted" />
      <Segment from={[rad, 0]} to={[rad, val]} tone={tone} width={3} />
      <PlotPoint x={rad} y={val} tone={tone} r={5.5} />
    </Plot>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-7 min-w-10 rounded-md border px-1.5 text-[12px] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-accent",
        active ? "border-accent bg-accent-soft text-accent-text" : "border-border bg-surface text-fg-2 hover:bg-surface-2",
      )}
    >
      {children}
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-0.5 border-t border-border py-2.5 first:border-t-0 first:pt-0">
      <div className="text-[12px] text-muted">{label}</div>
      <div className="text-[14px] text-fg">{children}</div>
    </div>
  );
}

export default function UnitCircle({ units: initialUnits = "degrees", showGraphs = true }: { units?: Units; showGraphs?: boolean }) {
  const [deg, setDeg] = useState(30);
  const [units, setUnits] = useState<Units>(initialUnits);
  const [snap, setSnap] = useState(true);
  const [graphs, setGraphs] = useState(showGraphs);

  const apply = useCallback(
    (raw: number, forceSnap?: boolean) => {
      const n = normalizeDeg(raw);
      const s = forceSnap ?? snap ? snapAngle(n, 4) : { deg: n, snapped: false };
      setDeg(s.snapped ? s.deg : Math.round(n) % 360);
    },
    [snap],
  );

  const onPoint = useCallback(
    (p: { x: number; y: number }) => {
      if (Math.hypot(p.x, p.y) < 0.06) return;
      apply(angleFromPoint(p.x, p.y));
    },
    [apply],
  );

  const onKey = useCallback(
    (e: RKeyboardEvent<SVGGElement>) => {
      const step = e.shiftKey ? 1 : 15;
      let next: number | null = null;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = deg - step;
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = deg + step;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = 330;
      else if (e.key === "PageUp") next = deg + 90;
      else if (e.key === "PageDown") next = deg - 90;
      if (next === null) return;
      e.preventDefault();
      setDeg(normalizeDeg(Math.round(next)));
    },
    [deg],
  );

  const onGraphAngle = useCallback(
    (x: number) => {
      const d = Math.max(0, Math.min(360, radToDeg(x)));
      apply(d >= 359.5 ? 0 : d);
    },
    [apply],
  );

  const info = useMemo(() => {
    const theta = normalizeDeg(deg);
    const exact = exactTrig(theta);
    const num = trigValues(theta);
    const q = quadrantOf(theta);
    return { theta, exact, num, q, signs: q === "axis" ? null : quadrantSigns(q), ref: referenceDeg(theta), axis: axisName(theta) };
  }, [deg]);

  const { theta, exact, num, q, signs } = info;
  const std = isStandardDeg(theta);
  const label = `Angle ${anglePlain(theta, "degrees")} (${anglePlain(theta, "radians")} radians), terminal point ${pointLabel(theta)}.`;
  const sgn = (s: 1 | -1) => (s > 0 ? "+" : "−");

  const cosTex = exact ? radicalTex(exact.cos) : texNum(num.cos);
  const sinTex = exact ? radicalTex(exact.sin) : texNum(num.sin);
  const tanTex = num.tan === null ? null : exact?.tan ? radicalTex(exact.tan) : texNum(num.tan);

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_290px]">
      <div className="grid min-w-0 gap-4">
        <div className={cn("grid items-center gap-3", graphs && "@2xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]")}>
          <div className="min-w-0">
            <Plot
              x={[-1.45, 1.45]}
              y={[-1.45, 1.45]}
              aspect={1}
              step={0.5}
              labelEvery={2}
              xTicks="none"
              yTicks="none"
              xLabel="x"
              yLabel="y"
              title={label}
              className="mx-auto max-w-[480px] cursor-crosshair"
              onPointerDown={(p, e) => {
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  /* not supported */
                }
                onPoint(p);
              }}
              onPointerMove={(p, e) => {
                if (e.buttons & 1) onPoint(p);
              }}
            >
              <UnitCircleLayer angleDeg={theta} showReference showQuadrant unit={units} />
              <AngleHandle deg={theta} valueText={`${anglePlain(theta, units)}`} onKey={onKey} />
            </Plot>
            <p className="mt-1 text-center text-[12px] text-muted">
              Drag the point, or focus it and use the arrow keys (15° steps; hold Shift for 1°).
            </p>
          </div>
          {graphs && (
            <div className="grid min-w-0 gap-3">
              <TrigGraph fn="sin" deg={theta} onAngle={onGraphAngle} />
              <TrigGraph fn="cos" deg={theta} onAngle={onGraphAngle} />
            </div>
          )}
        </div>

        <div className="grid gap-3 rounded-lg border border-border p-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Segmented
              ariaLabel="Angle units"
              value={units}
              onChange={setUnits}
              size="sm"
              options={[
                { value: "degrees", label: "Degrees" },
                { value: "radians", label: "Radians" },
              ]}
            />
            <Switch checked={snap} onChange={setSnap} label="Snap to standard angles" />
            <Switch checked={graphs} onChange={setGraphs} label="Show sine and cosine graphs" />
          </div>
          <Slider
            label="Angle θ"
            value={Math.round(theta)}
            min={0}
            max={360}
            step={1}
            onChange={(v) => setDeg(v === 360 ? 0 : v)}
            display={`$${angleTex(theta, units)}$`}
          />
          <div role="group" aria-label="Standard angles" className="flex flex-wrap gap-1.5">
            {STANDARD_DEGS.map((d) => (
              <Chip key={d} active={Math.abs(theta - d) < 1e-9} onClick={() => setDeg(d)}>
                {anglePlain(d, units)}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <aside aria-label="Readout" className="min-w-0 rounded-lg border border-border bg-surface p-3.5">
        <div className="sr-only" aria-live="polite">
          {label}
        </div>
        <Row label="Angle">
          <Tex>{`\\theta = ${degreesTex(theta)} = ${radiansTex(theta)}`}</Tex>
          {!Number.isInteger(theta) ? null : std ? (
            <Badge tone="accent" className="ml-2 align-middle">
              standard angle
            </Badge>
          ) : null}
        </Row>
        <Row label={std ? "Terminal point (exact)" : "Terminal point (decimal)"}>
          <Tex>{`(\\cos\\theta,\\ \\sin\\theta) = \\left(${cosTex},\\ ${sinTex}\\right)`}</Tex>
          {std && (
            <div className="mt-0.5 text-[12px] tabular-nums text-muted">
              ≈ ({plainNum(num.cos, 4)}, {plainNum(num.sin, 4)})
            </div>
          )}
        </Row>
        <Row label="Tangent">
          {tanTex === null ? (
            <Tex>{"\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\dfrac{y}{0}\\ \\text{ is undefined}"}</Tex>
          ) : (
            <Tex>{`\\tan\\theta = \\dfrac{y}{x} = ${tanTex}`}</Tex>
          )}
        </Row>
        <Row label="Quadrant and signs">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone={q === "axis" ? "neutral" : "accent"}>{q === "axis" ? `On the ${info.axis ?? "axis"}` : `Quadrant ${ROMAN[q]}`}</Badge>
            {signs ? (
              <>
                <Badge tone={signs.cos > 0 ? "success" : "danger"}>cos {sgn(signs.cos)} (x)</Badge>
                <Badge tone={signs.sin > 0 ? "success" : "danger"}>sin {sgn(signs.sin)} (y)</Badge>
                <Badge tone={signs.tan > 0 ? "success" : "danger"}>tan {sgn(signs.tan)}</Badge>
              </>
            ) : (
              <span className="text-[12px] text-muted">No quadrant: one of x or y is 0.</span>
            )}
          </div>
        </Row>
        <Row label="Reference angle">
          {q === "axis" ? (
            <span className="text-[13px] text-muted">None: the terminal side lies on an axis.</span>
          ) : (
            <Tex>{`\\theta_r = ${degreesTex(info.ref)} = ${radiansTex(info.ref)}`}</Tex>
          )}
        </Row>
        <Row label="Coterminal angles">
          <div className="grid gap-0.5 text-[13px]">
            <Tex>{`\\theta - 360^\\circ = ${angleTex(theta - 360, units)}`}</Tex>
            <Tex>{`\\theta + 360^\\circ = ${angleTex(theta + 360, units)}`}</Tex>
            <Tex>{`\\theta + 720^\\circ = ${angleTex(theta + 720, units)}`}</Tex>
          </div>
        </Row>
      </aside>
    </div>
  );
}
