"use client";

/** Small SVG chart pieces shared by StatDiagram and the statistics simulators. Colors come from CSS variables only. */
import { dotStacks, niceTicks } from "@/lib/viz-math/stats";
import { plainNum } from "@/lib/viz-math/trig";

export const VB_W = 640;
const FONT = "var(--font-sans)";

export interface DotRef {
  x: number;
  label: string;
  color?: string;
  dashed?: boolean;
}

export interface DotBand {
  from: number;
  to: number;
  label?: string;
}

export interface DotPlotProps {
  data: readonly number[];
  domain: [number, number];
  /** Bin width for stacking (default: exact values when few distinct). */
  binWidth?: number;
  refs?: DotRef[];
  bands?: DotBand[];
  xLabel?: string;
  height?: number;
  title: string;
  tickFormat?: (v: number) => string;
  dotColor?: string;
  className?: string;
}

/** Dot plot: one dot per value (stacked), with optional reference lines and a shaded band. */
export function DotPlot({ data, domain, binWidth, refs = [], bands = [], xLabel, height = 190, title, tickFormat = (v) => plainNum(v, 3), dotColor = "var(--accent)", className }: DotPlotProps) {
  const left = 16;
  const right = 16;
  const top = refs.length ? 30 : 12;
  const bottom = xLabel ? 50 : 32;
  const axisY = height - bottom;
  const plotW = VB_W - left - right;
  const plotH = axisY - top;
  const [lo, hi] = domain;
  const sx = (v: number) => left + ((v - lo) / (hi - lo)) * plotW;
  const { stacks } = dotStacks(data, binWidth);
  const maxStack = Math.max(1, ...stacks.map((s) => s.count));
  let minGap = Infinity;
  for (let i = 1; i < stacks.length; i++) minGap = Math.min(minGap, sx(stacks[i]!.x) - sx(stacks[i - 1]!.x));
  const r = Math.max(1.4, Math.min(6, plotH / (2 * maxStack), Number.isFinite(minGap) ? minGap / 2 : 6) * 0.92);
  const ticks = niceTicks(lo, hi, 8);
  return (
    <svg viewBox={`0 0 ${VB_W} ${height}`} className={className ?? "block h-auto w-full"} role="img" aria-label={title}>
      {bands.map((b, i) => (
        <g key={i}>
          <rect x={sx(b.from)} y={top} width={Math.max(0, sx(b.to) - sx(b.from))} height={plotH} fill="var(--accent-soft)" opacity={0.85} />
          {b.label && (
            <text x={(sx(b.from) + sx(b.to)) / 2} y={top + 11} textAnchor="middle" fontSize={11} fill="var(--accent-text)" fontFamily={FONT}>
              {b.label}
            </text>
          )}
        </g>
      ))}
      <line x1={left} x2={VB_W - right} y1={axisY} y2={axisY} stroke="var(--plot-axis)" strokeWidth={1.25} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={axisY} y2={axisY + 5} stroke="var(--plot-axis)" />
          <text x={sx(t)} y={axisY + 19} textAnchor="middle" fontSize={12} fill="var(--muted)" fontFamily={FONT}>
            {tickFormat(t)}
          </text>
        </g>
      ))}
      {xLabel && (
        <text x={VB_W / 2} y={height - 6} textAnchor="middle" fontSize={13} fill="var(--fg-2)" fontFamily="var(--font-serif)" fontStyle="italic">
          {xLabel}
        </text>
      )}
      {stacks.flatMap((s) =>
        Array.from({ length: s.count }, (_, k) => <circle key={`${s.x}-${k}`} cx={sx(s.x)} cy={axisY - r - 1 - k * 2 * r} r={r} fill={dotColor} opacity={0.85} />),
      )}
      {refs.map((ref, i) => (
        <g key={i}>
          <line x1={sx(ref.x)} x2={sx(ref.x)} y1={top - 6 + (i % 2) * 0} y2={axisY} stroke={ref.color ?? "var(--fg)"} strokeWidth={1.75} strokeDasharray={ref.dashed ? "6 4" : undefined} />
          <text
            x={sx(ref.x)}
            y={top - 10 - (i % 2 === 0 ? 0 : 0)}
            textAnchor={i % 2 === 0 ? "end" : "start"}
            dx={i % 2 === 0 ? -4 : 4}
            fontSize={12}
            fill={ref.color ?? "var(--fg)"}
            fontFamily={FONT}
          >
            {ref.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Pad a [min, max] data range so points do not sit on the frame. */
export function paddedDomain(values: readonly number[], padFrac = 0.06, includeZero = false): [number, number] {
  const xs = values.filter(Number.isFinite);
  if (xs.length === 0) return [0, 1];
  let lo = Math.min(...xs);
  let hi = Math.max(...xs);
  if (includeZero) {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  if (hi === lo) return [lo - 1, hi + 1];
  const pad = (hi - lo) * padFrac;
  return [lo - pad, hi + pad];
}
