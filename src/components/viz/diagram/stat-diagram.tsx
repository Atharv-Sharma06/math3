"use client";

import { useMemo } from "react";
import type { Diagram } from "@/lib/questions/types";
import { fiveNumber, histogram, niceTicks, dotStacks } from "@/lib/viz-math/stats";
import { plainNum } from "@/lib/viz-math/trig";
import { DotPlot, paddedDomain } from "./stat-charts";

type StatSpec = Extract<Diagram, { type: "stat" }>;

const W = 480;
const H = 300;
const M = { l: 52, r: 16, t: 16, b: 48 };
const FONT = "var(--font-sans)";
const f = (v: number) => plainNum(v, 3);

function numbersOf(data: StatSpec["data"]): number[] {
  const out: number[] = [];
  for (const d of data as unknown[]) {
    if (typeof d === "number") out.push(d);
    else if (Array.isArray(d) && typeof d[0] === "number") out.push(d[0]);
    else if (d && typeof d === "object" && "value" in d && typeof (d as { value: unknown }).value === "number") out.push((d as { value: number }).value);
  }
  return out.filter(Number.isFinite);
}

function pairsOf(data: StatSpec["data"]): [number, number][] {
  const out: [number, number][] = [];
  for (const d of data as unknown[]) if (Array.isArray(d) && typeof d[0] === "number" && typeof d[1] === "number") out.push([d[0], d[1]]);
  return out;
}

function barsOf(data: StatSpec["data"]): { label: string; value: number }[] {
  const out: { label: string; value: number }[] = [];
  for (const d of data as unknown[]) {
    if (d && typeof d === "object" && !Array.isArray(d) && "label" in d && "value" in d) {
      const o = d as { label: unknown; value: unknown };
      if (typeof o.value === "number") out.push({ label: String(o.label), value: o.value });
    } else if (typeof d === "number") out.push({ label: String(out.length + 1), value: d });
  }
  return out;
}

function Frame({ title, children, xLabel, yLabel }: { title: string; children: React.ReactNode; xLabel?: string; yLabel?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full text-fg" role="img" aria-label={title}>
      <rect x={M.l} y={M.t} width={W - M.l - M.r} height={H - M.t - M.b} fill="var(--surface)" stroke="var(--border)" />
      {children}
      {xLabel && (
        <text x={M.l + (W - M.l - M.r) / 2} y={H - 8} textAnchor="middle" fontSize={13} fill="var(--fg-2)" fontFamily="var(--font-serif)" fontStyle="italic">
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text transform={`translate(13 ${M.t + (H - M.t - M.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize={13} fill="var(--fg-2)" fontFamily="var(--font-serif)" fontStyle="italic">
          {yLabel}
        </text>
      )}
    </svg>
  );
}

function Empty({ what }: { what: string }) {
  return <p className="rounded-md border border-dashed border-border-strong p-4 text-center text-[13px] text-muted">No {what} to display.</p>;
}

/** Axis ticks + faint gridlines. */
function XAxis({ ticks, sx, grid }: { ticks: number[]; sx: (v: number) => number; grid?: boolean }) {
  const y0 = H - M.b;
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          {grid && <line x1={sx(t)} x2={sx(t)} y1={M.t} y2={y0} stroke="var(--plot-grid)" />}
          <line x1={sx(t)} x2={sx(t)} y1={y0} y2={y0 + 5} stroke="var(--plot-axis)" />
          <text x={sx(t)} y={y0 + 19} textAnchor="middle" fontSize={12} fill="var(--muted)" fontFamily={FONT}>
            {f(t)}
          </text>
        </g>
      ))}
    </g>
  );
}

function YAxis({ ticks, sy, grid }: { ticks: number[]; sy: (v: number) => number; grid?: boolean }) {
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          {grid && <line x1={M.l} x2={W - M.r} y1={sy(t)} y2={sy(t)} stroke="var(--plot-grid)" />}
          <line x1={M.l - 5} x2={M.l} y1={sy(t)} y2={sy(t)} stroke="var(--plot-axis)" />
          <text x={M.l - 8} y={sy(t) + 4} textAnchor="end" fontSize={12} fill="var(--muted)" fontFamily={FONT}>
            {f(t)}
          </text>
        </g>
      ))}
    </g>
  );
}

function Histogram({ d }: { d: StatSpec }) {
  const nums = useMemo(() => numbersOf(d.data), [d.data]);
  const h = useMemo(() => histogram(nums), [nums]);
  if (!nums.length) return <Empty what="data" />;
  const bins = h.counts.length;
  const x0 = h.start;
  const x1 = h.start + bins * h.width;
  const plotW = W - M.l - M.r;
  const plotH = H - M.t - M.b;
  const maxC = Math.max(...h.counts);
  const yTicks = niceTicks(0, maxC, 6).filter(Number.isInteger);
  const yMax = Math.max(maxC, ...yTicks);
  const sx = (v: number) => M.l + ((v - x0) / (x1 - x0)) * plotW;
  const sy = (v: number) => M.t + plotH - (v / yMax) * plotH;
  const edges = Array.from({ length: bins + 1 }, (_, i) => Math.round((x0 + i * h.width) * 1e9) / 1e9);
  const every = Math.ceil(edges.length / 9);
  const summary = h.counts.map((c, i) => `${f(edges[i]!)} to ${f(edges[i + 1]!)}: ${c}`).join("; ");
  return (
    <Frame title={`Histogram of ${nums.length} values. Bins: ${summary}.`} xLabel={d.xLabel} yLabel={d.yLabel ?? "Frequency"}>
      <YAxis ticks={yTicks} sy={sy} grid />
      {h.counts.map((c, i) =>
        c > 0 ? <rect key={i} x={sx(edges[i]!)} y={sy(c)} width={sx(edges[i + 1]!) - sx(edges[i]!)} height={sy(0) - sy(c)} fill="var(--accent)" opacity={0.85} stroke="var(--surface)" strokeWidth={1.5} /> : null,
      )}
      <line x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} stroke="var(--plot-axis)" strokeWidth={1.25} />
      <XAxis ticks={edges.filter((_, i) => i % every === 0)} sx={sx} />
    </Frame>
  );
}

function Dot({ d }: { d: StatSpec }) {
  const nums = useMemo(() => numbersOf(d.data), [d.data]);
  if (!nums.length) return <Empty what="data" />;
  const { stacks } = dotStacks(nums);
  const lo = Math.min(...nums);
  const hi = Math.max(...nums);
  const gap = stacks.length > 1 ? Math.min(...stacks.slice(1).map((s, i) => s.x - stacks[i]!.x)) : 1;
  const domain: [number, number] = hi === lo ? [lo - 1, hi + 1] : [lo - gap * 0.75, hi + gap * 0.75];
  return <DotPlot data={nums} domain={domain} xLabel={d.xLabel} title={`Dot plot of ${nums.length} values from ${f(lo)} to ${f(hi)}.`} height={Math.max(150, Math.min(260, 90 + 14 * Math.max(...stacks.map((s) => s.count))))} />;
}

function Box({ d }: { d: StatSpec }) {
  const nums = useMemo(() => numbersOf(d.data), [d.data]);
  const fn = useMemo(() => fiveNumber(nums), [nums]);
  if (!fn) return <Empty what="data" />;
  const [lo, hi] = paddedDomain([fn.min, fn.max], 0.08);
  const plotW = W - M.l - M.r;
  const sx = (v: number) => M.l + ((v - lo) / (hi - lo)) * plotW;
  const midY = M.t + (H - M.t - M.b) / 2;
  const boxH = 54;
  const ticks = niceTicks(lo, hi, 8);
  const labels: [string, number][] = [
    ["min", fn.min],
    ["Q1", fn.q1],
    ["median", fn.median],
    ["Q3", fn.q3],
    ["max", fn.max],
  ];
  const summary = `min ${f(fn.min)}, Q1 ${f(fn.q1)}, median ${f(fn.median)}, Q3 ${f(fn.q3)}, max ${f(fn.max)}`;
  return (
    <Frame title={`Box plot of ${nums.length} values: ${summary}${fn.outliers.length ? `; outliers ${fn.outliers.map(f).join(", ")}` : ""}.`} xLabel={d.xLabel}>
      <XAxis ticks={ticks} sx={sx} grid />
      <line x1={sx(fn.lowWhisker)} x2={sx(fn.q1)} y1={midY} y2={midY} stroke="var(--fg-2)" strokeWidth={2} />
      <line x1={sx(fn.q3)} x2={sx(fn.highWhisker)} y1={midY} y2={midY} stroke="var(--fg-2)" strokeWidth={2} />
      {[fn.lowWhisker, fn.highWhisker].map((v, i) => (
        <line key={i} x1={sx(v)} x2={sx(v)} y1={midY - 12} y2={midY + 12} stroke="var(--fg-2)" strokeWidth={2} />
      ))}
      <rect x={sx(fn.q1)} y={midY - boxH / 2} width={Math.max(1, sx(fn.q3) - sx(fn.q1))} height={boxH} fill="var(--accent-soft-2)" stroke="var(--accent)" strokeWidth={2} />
      <line x1={sx(fn.median)} x2={sx(fn.median)} y1={midY - boxH / 2} y2={midY + boxH / 2} stroke="var(--accent)" strokeWidth={3} />
      {fn.outliers.map((v, i) => (
        <circle key={i} cx={sx(v)} cy={midY} r={4} fill="var(--surface)" stroke="var(--danger)" strokeWidth={2} />
      ))}
      {labels.map(([name, v], i) => {
        const up = i % 2 === 0;
        const y = up ? midY - boxH / 2 - 10 : midY + boxH / 2 + 18;
        return (
          <g key={name}>
            <text x={sx(v)} y={y} textAnchor="middle" fontSize={12} fill="var(--fg)" fontFamily={FONT}>
              {name} {f(v)}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

function Scatter({ d }: { d: StatSpec }) {
  const pts = useMemo(() => pairsOf(d.data), [d.data]);
  if (!pts.length) return <Empty what="points" />;
  const [x0, x1] = paddedDomain(pts.map((p) => p[0]), 0.08);
  const [y0, y1] = paddedDomain(pts.map((p) => p[1]), 0.08);
  const plotW = W - M.l - M.r;
  const plotH = H - M.t - M.b;
  const sx = (v: number) => M.l + ((v - x0) / (x1 - x0)) * plotW;
  const sy = (v: number) => M.t + plotH - ((v - y0) / (y1 - y0)) * plotH;
  return (
    <Frame title={`Scatter plot of ${pts.length} points. ${pts.map((p) => `(${f(p[0])}, ${f(p[1])})`).join(" ")}`} xLabel={d.xLabel} yLabel={d.yLabel}>
      <XAxis ticks={niceTicks(x0, x1, 7)} sx={sx} grid />
      <YAxis ticks={niceTicks(y0, y1, 6)} sy={sy} grid />
      {pts.map((p, i) => (
        <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={4.5} fill="var(--accent)" opacity={0.85} stroke="var(--surface)" strokeWidth={1} />
      ))}
    </Frame>
  );
}

function Bars({ d }: { d: StatSpec }) {
  const bars = useMemo(() => barsOf(d.data), [d.data]);
  if (!bars.length) return <Empty what="bars" />;
  const vals = bars.map((b) => b.value);
  const [lo, hi] = paddedDomain([...vals, 0], 0.08, true);
  const yTicks = niceTicks(Math.min(0, lo), hi, 6);
  const yLo = Math.min(lo, yTicks[0]!);
  const yHi = Math.max(hi, yTicks[yTicks.length - 1]!);
  const plotW = W - M.l - M.r;
  const plotH = H - M.t - M.b;
  const sy = (v: number) => M.t + plotH - ((v - yLo) / (yHi - yLo)) * plotH;
  const slot = plotW / bars.length;
  const bw = Math.min(64, slot * 0.64);
  const maxChars = Math.max(3, Math.floor(slot / 6.5));
  return (
    <Frame title={`Bar chart: ${bars.map((b) => `${b.label} ${f(b.value)}`).join(", ")}.`} xLabel={d.xLabel} yLabel={d.yLabel}>
      <YAxis ticks={yTicks} sy={sy} grid />
      {bars.map((b, i) => {
        const cx = M.l + slot * (i + 0.5);
        const top = Math.min(sy(b.value), sy(0));
        return (
          <g key={i}>
            <rect x={cx - bw / 2} y={top} width={bw} height={Math.max(1, Math.abs(sy(b.value) - sy(0)))} fill="var(--accent)" opacity={0.88} rx={2} />
            <text x={cx} y={b.value >= 0 ? top - 5 : top + Math.abs(sy(b.value) - sy(0)) + 14} textAnchor="middle" fontSize={12} fill="var(--fg)" fontFamily={FONT}>
              {f(b.value)}
            </text>
            <text x={cx} y={H - M.b + 18} textAnchor="middle" fontSize={12} fill="var(--muted)" fontFamily={FONT}>
              {b.label.length > maxChars ? `${b.label.slice(0, maxChars - 1)}…` : b.label}
            </text>
          </g>
        );
      })}
      <line x1={M.l} x2={W - M.r} y1={sy(0)} y2={sy(0)} stroke="var(--plot-axis)" strokeWidth={1.25} />
    </Frame>
  );
}

export function StatDiagram({ d }: { d: StatSpec }) {
  switch (d.chart) {
    case "dot":
      return <Dot d={d} />;
    case "histogram":
      return <Histogram d={d} />;
    case "box":
      return <Box d={d} />;
    case "scatter":
      return <Scatter d={d} />;
    case "bar":
      return <Bars d={d} />;
  }
}
