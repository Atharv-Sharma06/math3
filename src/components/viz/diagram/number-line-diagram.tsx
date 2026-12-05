"use client";

import { useId } from "react";
import type { Diagram, IntervalPart } from "@/lib/questions/types";
import { describeParts } from "@/lib/viz-math/functions-intervals";

type Spec = Extract<Diagram, { type: "number-line" }>;

const W = 640;
const PAD = 26;
const AXIS_Y = 46;

function fmt(v: number): string {
  const r = Math.round(v * 1000) / 1000;
  if (Object.is(r, -0) || r === 0) return "0";
  return r < 0 ? `−${Math.abs(r)}` : `${r}`;
}

/**
 * Number line: shaded parts with open / closed endpoints and arrows where a
 * part runs to infinity. Also used by the interval explorer.
 */
export function NumberLineDiagram({ d, title }: { d: Spec; title?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { min, max, parts } = d;
  const span = max - min;
  const sx = (v: number) => PAD + ((v - min) / span) * (W - 2 * PAD);
  // Tick step: given, or the smallest of 1/2/5×10^n that keeps labels ≥ 34px apart.
  let step = d.step ?? 1;
  if (!d.step) {
    for (const m of [1, 2, 5, 10, 20, 50, 100]) {
      step = m;
      if ((m / span) * (W - 2 * PAD) >= 34) break;
    }
  }
  const pxPerStep = (step / span) * (W - 2 * PAD);
  const every = Math.max(1, Math.ceil(30 / pxPerStep));
  const ticks: number[] = [];
  for (let v = Math.ceil(min / step - 1e-9) * step, i = 0; v <= max + 1e-9 && i < 400; v += step, i++) ticks.push(Math.round(v * 1e6) / 1e6);

  const clipLo = (v: number) => (v === -Infinity ? PAD - 8 : Math.max(PAD - 8, sx(v)));
  const clipHi = (v: number) => (v === Infinity ? W - PAD + 8 : Math.min(W - PAD + 8, sx(v)));

  const visibleEndpoint = (v: number) => Number.isFinite(v) && v >= min - 1e-9 && v <= max + 1e-9;

  return (
    <svg viewBox={`0 0 ${W} 92`} className="block h-auto w-full select-none text-fg" role="img" aria-label={title ?? describeParts(parts)}>
      <defs>
        <marker id={`nlax${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--plot-axis)" />
        </marker>
      </defs>
      <line x1={PAD - 14} x2={W - PAD + 14} y1={AXIS_Y} y2={AXIS_Y} stroke="var(--plot-axis)" strokeWidth={1.5} markerStart={`url(#nlax${id})`} markerEnd={`url(#nlax${id})`} />
      {ticks.map((v, i) => {
        const x = sx(v);
        const labeled = Math.round(v / step) % every === 0;
        return (
          <g key={`t${i}`}>
            <line x1={x} x2={x} y1={AXIS_Y - 5} y2={AXIS_Y + 5} stroke="var(--plot-axis)" strokeWidth={1.25} />
            {labeled && (
              <text x={x} y={AXIS_Y + 22} textAnchor="middle" fontSize={13} fill="var(--muted)" fontFamily="var(--font-sans)">
                {fmt(v)}
              </text>
            )}
          </g>
        );
      })}
      {parts.map((p: IntervalPart, i) => {
        if (p.hi < min || p.lo > max) return null;
        const x1 = clipLo(p.lo);
        const x2 = clipHi(p.hi);
        return (
          <g key={`p${i}`}>
            {p.lo !== p.hi && <line x1={x1} x2={x2} y1={AXIS_Y} y2={AXIS_Y} stroke="var(--accent)" strokeWidth={5} />}
            {p.lo === -Infinity && <path d={`M${x1 - 6},${AXIS_Y} L${x1 + 6},${AXIS_Y - 7} L${x1 + 6},${AXIS_Y + 7} Z`} fill="var(--accent)" />}
            {p.hi === Infinity && <path d={`M${x2 + 6},${AXIS_Y} L${x2 - 6},${AXIS_Y - 7} L${x2 - 6},${AXIS_Y + 7} Z`} fill="var(--accent)" />}
            {visibleEndpoint(p.lo) && <circle cx={sx(p.lo)} cy={AXIS_Y} r={6.5} fill={p.loClosed ? "var(--accent)" : "var(--surface)"} stroke="var(--accent)" strokeWidth={2.5} />}
            {p.hi !== p.lo && visibleEndpoint(p.hi) && <circle cx={sx(p.hi)} cy={AXIS_Y} r={6.5} fill={p.hiClosed ? "var(--accent)" : "var(--surface)"} stroke="var(--accent)" strokeWidth={2.5} />}
          </g>
        );
      })}
    </svg>
  );
}
