"use client";

import type { Diagram } from "@/lib/questions/types";
import { Plot, usePlot } from "../plot";
import {
  STANDARD_DEGS,
  anglePlain,
  degToRad,
  isStandardDeg,
  normalizeDeg,
  pointLabel,
  quadrantOf,
  referenceDeg,
  referenceWedge,
  trigValues,
} from "@/lib/viz-math/trig";

const ACCENT = "var(--accent)";
const COS = "var(--accent)";
const SIN = "var(--success)";
const REF = "var(--warning)";

export interface UnitCircleLayerProps {
  angleDeg?: number;
  showPoint?: boolean;
  showReference?: boolean;
  /** Shade the quadrant containing the terminal side. */
  showQuadrant?: boolean;
  /** Print the degree value beside each of the 16 standard tick marks. */
  tickLabels?: boolean;
  /** Unit of the angle label drawn next to the arc. */
  unit?: "degrees" | "radians";
  /** Label the terminal point with its coordinates. */
  pointText?: boolean;
}

function wedge(ctx: ReturnType<typeof usePlot>, a0: number, a1: number, r: number): string {
  const pts: string[] = [`M${ctx.sx(0).toFixed(2)},${ctx.sy(0).toFixed(2)}`];
  const steps = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 3));
  for (let i = 0; i <= steps; i++) {
    const a = degToRad(a0 + ((a1 - a0) * i) / steps);
    pts.push(`L${ctx.sx(r * Math.cos(a)).toFixed(2)},${ctx.sy(r * Math.sin(a)).toFixed(2)}`);
  }
  return `${pts.join("")}Z`;
}

function arcPath(ctx: ReturnType<typeof usePlot>, a0: number, a1: number, r: number): string {
  const steps = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 3));
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = degToRad(a0 + ((a1 - a0) * i) / steps);
    d += `${i ? "L" : "M"}${ctx.sx(r * Math.cos(a)).toFixed(2)},${ctx.sy(r * Math.sin(a)).toFixed(2)}`;
  }
  return d;
}

const halo = { paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4, strokeLinejoin: "round" } as const;

/** Everything drawn on the unit circle; must be rendered inside <Plot>. */
export function UnitCircleLayer({ angleDeg, showPoint, showReference, showQuadrant, tickLabels, unit = "degrees", pointText = true }: UnitCircleLayerProps) {
  const ctx = usePlot();
  // Round to 0.01 px: the server's and the browser's Math.sin/cos can differ in
  // the last digit, which would make hydration fail on these attributes.
  const sx = (x: number) => Math.round(ctx.sx(x) * 100) / 100;
  const sy = (y: number) => Math.round(ctx.sy(y) * 100) / 100;
  const hasAngle = angleDeg !== undefined && Number.isFinite(angleDeg);
  const theta = hasAngle ? normalizeDeg(angleDeg) : 0;
  // keep 360° visible as a full turn when asked for exactly 360
  const sweep = hasAngle ? (angleDeg === 360 ? 360 : theta) : 0;
  const v = trigValues(theta);
  const q = quadrantOf(theta);
  const px = sx(v.cos);
  const py = sy(v.sin);
  const cx = sx(0);
  const cy = sy(0);
  const rx = ctx.unitX;
  const ry = ctx.unitY;
  const drawPoint = hasAngle && (showPoint ?? true);
  const onAxis = q === "axis";
  const refOn = hasAngle && showReference && !onAxis;
  const bis = degToRad(sweep / 2);
  const refMid = refOn ? (referenceWedge(theta)[0] + referenceWedge(theta)[1]) / 2 : 0;

  return (
    <g>
      {hasAngle && showQuadrant && !onAxis && (
        <rect
          x={q === 1 || q === 4 ? cx : sx(ctx.xMin)}
          y={q === 1 || q === 2 ? sy(ctx.yMax) : cy}
          width={q === 1 || q === 4 ? sx(ctx.xMax) - cx : cx - sx(ctx.xMin)}
          height={q === 1 || q === 2 ? cy - sy(ctx.yMax) : sy(ctx.yMin) - cy}
          fill="var(--accent-soft)"
          opacity={0.9}
        />
      )}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="var(--surface)" fillOpacity={0.6} stroke="var(--fg-2)" strokeWidth={1.75} />
      {STANDARD_DEGS.map((d) => {
        const a = degToRad(d);
        const major = d % 90 === 0;
        const r0 = 0.95;
        const r1 = major ? 1.06 : 1.04;
        return (
          <g key={d}>
            <line
              x1={sx(r0 * Math.cos(a))}
              y1={sy(r0 * Math.sin(a))}
              x2={sx(r1 * Math.cos(a))}
              y2={sy(r1 * Math.sin(a))}
              stroke="var(--fg-2)"
              strokeWidth={major ? 1.75 : 1.25}
            />
            {tickLabels && (
              <text
                x={sx(1.2 * Math.cos(a))}
                y={sy(1.2 * Math.sin(a)) + 4}
                textAnchor="middle"
                fontSize={11}
                fill="var(--muted)"
                fontFamily="var(--font-sans)"
              >
                {unit === "degrees" ? `${d}°` : anglePlain(d, "radians")}
              </text>
            )}
          </g>
        );
      })}

      {refOn && (
        <>
          <path d={wedge(ctx, ...referenceWedge(theta), 0.34)} fill={REF} opacity={0.28} />
          <polygon points={`${cx},${cy} ${px},${cy} ${px},${py}`} fill={ACCENT} opacity={0.1} />
        </>
      )}
      {hasAngle && sweep > 0 && <path d={arcPath(ctx, 0, sweep, 0.2)} fill="none" stroke={ACCENT} strokeWidth={2} />}
      {hasAngle && sweep > 0 && (
        <text
          x={sx(0.42 * Math.cos(bis))}
          y={sy(0.42 * Math.sin(bis)) + 4}
          textAnchor="middle"
          fontSize={13}
          fill="var(--accent-text)"
          fontFamily="var(--font-sans)"
          {...halo}
        >
          {anglePlain(angleDeg === 360 ? 360 : theta, unit)}
        </text>
      )}
      {drawPoint && (
        <>
          {refOn && (
            <>
              <line x1={cx} y1={cy} x2={px} y2={cy} stroke={COS} strokeWidth={3} strokeLinecap="round" />
              <line x1={px} y1={cy} x2={px} y2={py} stroke={SIN} strokeWidth={3} strokeLinecap="round" />
            </>
          )}
          <line x1={cx} y1={cy} x2={px} y2={py} stroke={ACCENT} strokeWidth={2} />
          <circle cx={px} cy={py} r={5} fill={isStandardDeg(theta) ? ACCENT : "var(--surface)"} stroke={ACCENT} strokeWidth={2} />
          {pointText && (
            <text
              x={px + (v.cos >= 0 ? 10 : -10)}
              y={py + (v.sin >= 0 ? -10 : 18)}
              textAnchor={v.cos >= 0 ? "start" : "end"}
              fontSize={13}
              fill="var(--fg)"
              fontFamily="var(--font-sans)"
              {...halo}
            >
              {pointLabel(theta)}
            </text>
          )}
          {refOn && (
            <text
              x={sx(0.62 * Math.cos(degToRad(refMid)))}
              y={sy(0.62 * Math.sin(degToRad(refMid))) + (Math.sin(degToRad(refMid)) >= 0 ? -2 : 12)}
              textAnchor="middle"
              fontSize={12}
              fill="var(--warning)"
              fontFamily="var(--font-sans)"
              {...halo}
            >
              {`ref ${Math.round(referenceDeg(theta) * 10) / 10}\u00B0`}
            </text>
          )}
        </>
      )}
    </g>
  );
}

function describe(d: Extract<Diagram, { type: "unit-circle" }>): string {
  if (d.angleDeg === undefined) return "Unit circle with the standard angles marked.";
  const base = `Unit circle with an angle of ${anglePlain(d.angleDeg, "degrees")} in standard position`;
  // Coordinates are often the answer, so they are only described when shown on the figure.
  return d.showCoordinates ? `${base}; terminal point ${pointLabel(normalizeDeg(d.angleDeg))}.` : `${base}.`;
}

export function UnitCircleDiagram({ d }: { d: Extract<Diagram, { type: "unit-circle" }> }) {
  const hasAngle = d.angleDeg !== undefined;
  return (
    <Plot
      x={[-1.45, 1.45]}
      y={[-1.45, 1.45]}
      aspect={1}
      step={0.5}
      labelEvery={2}
      xLabel="x"
      yLabel="y"
      title={describe(d)}
      className="mx-auto max-w-[420px]"
    >
      <UnitCircleLayer
        angleDeg={d.angleDeg}
        showPoint={d.showPoint ?? hasAngle}
        showReference={d.showReference ?? false}
        showQuadrant={false}
        tickLabels={!hasAngle}
        pointText={d.showCoordinates ?? false}
      />
    </Plot>
  );
}
