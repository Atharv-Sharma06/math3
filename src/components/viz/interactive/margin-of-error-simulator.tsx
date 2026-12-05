"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Tex } from "@/components/math/tex";
import { DotPlot, VB_W } from "../diagram/stat-charts";
import {
  captures,
  confidenceInterval,
  conservativeMoE,
  largeCounts,
  marginOfError,
  sampleProportionAt,
  standardError,
  type Interval,
} from "@/lib/viz-math/stats";
import { plainNum, texNum } from "@/lib/viz-math/trig";
import { cn } from "@/lib/utils";

const MAX_SAMPLES = 400;
const SHOWN_INTERVALS = 40;

interface RunState {
  key: string;
  phats: number[];
}

function more(prev: RunState | null, key: string, p: number, n: number, count: number): RunState {
  const phats = prev && prev.key === key ? prev.phats.slice() : [];
  for (let i = 0; i < count && phats.length < MAX_SAMPLES; i++) phats.push(sampleProportionAt(p, n, phats.length));
  return { key, phats };
}

const pct = (v: number, places = 1) => `${texNum(v * 100, places)}\\%`;

function Intervals({ cis, p, domain }: { cis: Interval[]; p: number; domain: [number, number] }) {
  const left = 16;
  const right = 16;
  const rowH = 7;
  const top = 22;
  const bottom = 30;
  const H = top + SHOWN_INTERVALS * rowH + bottom;
  const sx = (v: number) => left + ((Math.max(domain[0], Math.min(domain[1], v)) - domain[0]) / (domain[1] - domain[0])) * (VB_W - left - right);
  const shown = cis.slice(-SHOWN_INTERVALS).reverse();
  const miss = shown.filter((c) => !captures(c, p)).length;
  return (
    <svg viewBox={`0 0 ${VB_W} ${H}`} className="block h-auto w-full" role="img" aria-label={`The ${shown.length} most recent 95 percent confidence intervals; ${miss} of them miss the true proportion ${plainNum(p, 2)}.`}>
      {shown.map((c, i) => {
        const hit = captures(c, p);
        const y = top + i * rowH + rowH / 2;
        const color = hit ? "var(--success)" : "var(--danger)";
        return (
          <g key={`${shown.length}-${i}`}>
            <line x1={sx(c.lo)} x2={sx(c.hi)} y1={y} y2={y} stroke={color} strokeWidth={hit ? 2 : 2.6} strokeLinecap="round" opacity={hit ? 0.8 : 1} />
            <circle cx={sx(c.phat)} cy={y} r={1.8} fill={color} />
          </g>
        );
      })}
      <line x1={sx(p)} x2={sx(p)} y1={top - 8} y2={top + SHOWN_INTERVALS * rowH + 4} stroke="var(--fg)" strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={sx(p)} y={12} textAnchor="middle" fontSize={12} fill="var(--fg)" fontFamily="var(--font-sans)">
        true p = {plainNum(p, 2)}
      </text>
      <text x={left} y={H - 8} fontSize={12} fill="var(--muted)" fontFamily="var(--font-sans)">
        {plainNum(domain[0], 2)}
      </text>
      <text x={VB_W - right} y={H - 8} textAnchor="end" fontSize={12} fill="var(--muted)" fontFamily="var(--font-sans)">
        {plainNum(domain[1], 2)}
      </text>
      <text x={VB_W / 2} y={H - 8} textAnchor="middle" fontSize={12} fill="var(--muted)" fontFamily="var(--font-sans)">
        Each row: p̂ ± 2·√(p̂(1 − p̂)/n) from one sample
      </text>
    </svg>
  );
}

export default function MarginOfErrorSimulator({ p: p0 = 0.5, n: n0 = 100 }: { p?: number; n?: number }) {
  const initP = Math.min(0.95, Math.max(0.05, Math.round(p0 * 100) / 100));
  const initN = Math.min(2000, Math.max(10, Math.round(n0 / 10) * 10));
  const [p, setP] = useState(initP);
  const [n, setN] = useState(initN);
  const key = `${p}|${n}`;
  const [runs, setRuns] = useState<RunState>(() => more(null, `${initP}|${initN}`, initP, initN, 40));

  const phats = useMemo(() => (runs.key === key ? runs.phats : []), [runs, key]);
  const se = standardError(p, n);
  const me = marginOfError(p, n);
  const cons = conservativeMoE(n);
  const cis = useMemo(() => phats.map((ph) => confidenceInterval(ph, n)), [phats, n]);
  const hits = cis.filter((c) => captures(c, p)).length;
  const lc = largeCounts(p, n);
  const domain: [number, number] = [Math.max(0, p - 4.5 * se), Math.min(1, p + 4.5 * se)];
  const inBand = phats.filter((x) => Math.abs(x - p) <= 2 * se + 1e-12).length;

  /** Changing p or n starts a fresh batch of 20 samples. */
  const change = (nextP: number, nextN: number) => {
    setP(nextP);
    setN(nextN);
    setRuns(more(null, `${nextP}|${nextN}`, nextP, nextN, 20));
  };
  const draw = (count: number) => setRuns((prev) => more(prev, key, p, n, count));

  const table = useMemo(() => {
    const ns = [...new Set([25, 100, 400, 900, 1600, n])].sort((a, b) => a - b);
    return ns.map((m) => ({ n: m, cons: conservativeMoE(m), mine: marginOfError(p, m) }));
  }, [n, p]);

  const desc = `Sampling distribution of ${phats.length} sample proportions for p = ${plainNum(p, 2)} and n = ${n}. Standard error ${plainNum(se, 4)}, margin of error about ${plainNum(me * 100, 1)} percentage points. ${hits} of ${cis.length} intervals captured the true proportion.`;

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_310px]">
      <div className="grid min-w-0 gap-4">
        <div className="rounded-lg border border-border p-3">
          <div className="mb-1 text-[13px] font-medium text-fg">
            Sampling distribution of <Tex>{"\\hat p"}</Tex> ({phats.length} samples)
          </div>
          <DotPlot
            data={phats}
            domain={domain}
            binWidth={Math.max(se / 3, 0.001)}
            xLabel="sample proportion p̂"
            title={desc}
            bands={[{ from: p - 2 * se, to: p + 2 * se, label: "p ± 2σ" }]}
            refs={[{ x: p, label: `true p = ${plainNum(p, 2)}`, color: "var(--fg)" }]}
            tickFormat={(v) => plainNum(v, 3)}
          />
          <p className="text-[12px] text-muted">
            {phats.length ? `${inBand} of ${phats.length} sample proportions (${plainNum((inBand / phats.length) * 100, 0)}%) fall inside the shaded band.` : "Draw samples to build the distribution."}
          </p>
        </div>

        <div className="rounded-lg border border-border p-3">
          <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
            <span className="font-medium text-fg">Confidence intervals from the latest {Math.min(SHOWN_INTERVALS, cis.length)} samples</span>
            <span className="flex items-center gap-3 text-[12px] text-muted">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-0.5 w-4 bg-success" /> captures p
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-0.5 w-4 bg-danger" /> misses p
              </span>
            </span>
          </div>
          {cis.length ? <Intervals cis={cis} p={p} domain={domain} /> : <p className="py-6 text-center text-[13px] text-muted">Draw samples to see their intervals.</p>}
        </div>

        <div className="grid gap-3 rounded-lg border border-border p-3">
          <div className="grid gap-x-6 gap-y-2 @lg:grid-cols-2">
            <Slider label="True proportion $p$" value={p} min={0.05} max={0.95} step={0.01} onChange={(v) => change(v, n)} display={`$${texNum(p, 2)}$`} />
            <Slider label="Sample size $n$" value={n} min={10} max={2000} step={10} onChange={(v) => change(p, v)} display={`$${n}$`} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="primary" onClick={() => draw(1)}>
              Draw 1 sample
            </Button>
            <Button size="sm" onClick={() => draw(20)}>
              Draw 20
            </Button>
            <Button size="sm" onClick={() => draw(100)}>
              Draw 100
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setRuns({ key, phats: [] })}>
              Reset
            </Button>
            {phats.length >= MAX_SAMPLES && <span className="text-[12px] text-muted">Limit of {MAX_SAMPLES} samples reached; reset to start over.</span>}
          </div>
        </div>
      </div>

      <aside aria-label="Readout" className="grid min-w-0 content-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-[14px]">
        <div className="sr-only" aria-live="polite">
          {desc}
        </div>
        <div className="grid gap-1.5">
          <div className="text-[12px] text-muted">Standard error and margin of error</div>
          <Tex>{`\\sigma = \\sqrt{\\dfrac{p(1-p)}{n}} = \\sqrt{\\dfrac{${texNum(p, 2)}\\cdot ${texNum(1 - p, 2)}}{${n}}} = ${texNum(se, 4)}`}</Tex>
          <Tex>{`\\text{ME} = 2\\sigma = ${texNum(me, 4)} = ${pct(me)}`}</Tex>
          <Tex>{`\\text{ME} \\approx \\dfrac{1}{\\sqrt{n}} = ${texNum(cons, 4)} = ${pct(cons)}`}</Tex>
          <p className="text-[12px] leading-relaxed text-muted">
            The 1/√n shortcut is the exact margin when p = 0.5 and an upper bound otherwise. For this p the exact margin is {cons > 0 ? `${texNum((me / cons) * 100, 0)}%` : "—"} of it.
          </p>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">Capture rate</div>
          {cis.length ? (
            <>
              <Tex>{`\\dfrac{${hits}}{${cis.length}} = ${pct(hits / cis.length)}`}</Tex>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">Intervals p̂ ± 2σ capture p about 95% of the time in the long run. With few samples the rate bounces around.</p>
            </>
          ) : (
            <p className="text-[13px] text-muted">No samples yet.</p>
          )}
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">How ME shrinks with n (p = {texNum(p, 2)})</div>
          <table className="w-full text-[13px] tabular-nums">
            <thead>
              <tr className="text-left text-[12px] text-muted">
                <th className="py-1 font-normal">n</th>
                <th className="py-1 text-right font-normal">1/√n</th>
                <th className="py-1 text-right font-normal">2σ</th>
              </tr>
            </thead>
            <tbody>
              {table.map((r) => (
                <tr key={r.n} className={cn("border-t border-border", r.n === n && "bg-accent-soft font-medium text-accent-text")}>
                  <td className="py-1 pl-1">{r.n}</td>
                  <td className="py-1 text-right">{plainNum(r.cons * 100, 1)}%</td>
                  <td className="py-1 pr-1 text-right">{plainNum(r.mine * 100, 1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1 text-[12px] leading-relaxed text-muted">Four times as many people only halves the margin of error.</p>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1.5 text-[12px] text-muted">Assumptions behind these intervals</div>
          <ul className="grid list-disc gap-1 pl-4 text-[12.5px] leading-relaxed text-fg-2 marker:text-faint">
            <li>The sample is random, so every sample proportion is unbiased for p.</li>
            <li>Observations are independent (sample under about 10% of the population).</li>
            <li>
              Counts are large enough: <Tex>{"np \\ge 10"}</Tex> and <Tex>{"n(1-p) \\ge 10"}</Tex>.{" "}
              <Badge tone={lc ? "success" : "danger"}>{lc ? `met: ${texNumPlain(n * p)} and ${texNumPlain(n * (1 - p))}` : `not met: ${texNumPlain(n * p)} and ${texNumPlain(n * (1 - p))}`}</Badge>
            </li>
            <li>The margin of error covers random sampling variation only, not bias from bad sampling or wording.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

function texNumPlain(v: number): string {
  return `${Math.round(v * 10) / 10}`;
}
