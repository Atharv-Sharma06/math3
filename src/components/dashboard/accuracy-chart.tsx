"use client";

import { Bar, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { DayBucket } from "./derive";

interface Row {
  label: string;
  questions: number;
  accuracy: number | null;
}

function ChartTip({ active, payload, label }: { active?: boolean; payload?: { payload: Row }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const row = payload[0]!.payload;
  return (
    <div className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-[12px] shadow-pop">
      <div className="font-medium text-fg">{label}</div>
      <div className="tabular-nums text-muted">
        {row.questions} {row.questions === 1 ? "question" : "questions"}
        {row.accuracy !== null && ` · ${row.accuracy}% correct`}
      </div>
    </div>
  );
}

/** Daily questions (bars) and accuracy (line) for the last 30 days. */
export function AccuracyChart({ buckets }: { buckets: DayBucket[] }) {
  const data: Row[] = buckets.map((b) => ({ label: b.label, questions: b.questions, accuracy: b.accuracy }));
  const summary = `Daily questions and accuracy over the last ${buckets.length} days. ${buckets.reduce((s, b) => s + b.questions, 0)} questions answered.`;
  return (
    <div role="img" aria-label={summary} className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <ComposedChart data={data} margin={{ top: 6, right: 4, bottom: 0, left: -18 }}>
          <CartesianGrid vertical={false} stroke="var(--plot-grid)" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "var(--muted)" }} tickLine={false} axisLine={false} interval={6} />
          <YAxis yAxisId="q" tick={{ fontSize: 11, fill: "var(--muted)" }} tickLine={false} axisLine={false} allowDecimals={false} width={44} />
          <YAxis yAxisId="a" orientation="right" domain={[0, 100]} hide />
          <Tooltip content={<ChartTip />} cursor={{ fill: "var(--surface-2)" }} />
          <Bar yAxisId="q" dataKey="questions" fill="var(--m-developing)" radius={[2, 2, 0, 0]} maxBarSize={14} isAnimationActive={false} />
          <Line
            yAxisId="a"
            dataKey="accuracy"
            type="monotone"
            stroke="var(--accent)"
            strokeWidth={2}
            dot={{ r: 2.5, fill: "var(--accent)", strokeWidth: 0 }}
            connectNulls
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
