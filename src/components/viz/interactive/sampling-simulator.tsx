"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label, Select } from "@/components/ui/input";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tex } from "@/components/math/tex";
import { DotPlot } from "../diagram/stat-charts";
import {
  GRADES,
  buildPopulation,
  drawSample,
  runRng,
  sampleProportion,
  summarizeRuns,
  type ConvenienceSource,
  type Population,
  type SamplingMethod,
} from "@/lib/viz-math/stats";
import { plainNum, texNum } from "@/lib/viz-math/trig";

const COLS = 25;
const CELL = 16;
const GAP = 2;
const GUTTER = 50;
const ROWS = 16;
const GRID_W = GUTTER + COLS * (CELL + GAP);
const GRID_H = ROWS * (CELL + GAP) + 6;

const METHODS: { value: SamplingMethod; label: string; how: string; verdict: string }[] = [
  {
    value: "srs",
    label: "Simple random",
    how: "Every student has the same chance, and every group of n students is equally likely (names from a hat).",
    verdict: "Unbiased. Sample proportions scatter around the true proportion.",
  },
  {
    value: "stratified",
    label: "Stratified (by grade)",
    how: "Split the school into strata (grades), then take a random sample from every stratum in proportion to its size.",
    verdict: "Unbiased, and less variable than simple random sampling here because support differs a lot by grade.",
  },
  {
    value: "cluster",
    label: "Cluster (homerooms)",
    how: "Randomly pick some whole homerooms and survey everyone in them. The sample size is a multiple of 20.",
    verdict: "Unbiased when the clusters are alike, but each cluster brings its own quirks, so results vary more.",
  },
  {
    value: "systematic",
    label: "Systematic (every k-th)",
    how: "Pick a random start, then take every k-th student in the seating list, where k is about 400 divided by n.",
    verdict: "Unbiased here because the random start gives everyone the same chance. It would fail if the list had a repeating pattern.",
  },
  {
    value: "convenience",
    label: "Convenience (biased)",
    how: "Ask whoever is easiest to reach. Randomness only decides who answers within that easy-to-reach group.",
    verdict: "Biased: the group does not represent the school, so the center of the sample proportions is off the true value. A bigger n will not fix this.",
  },
];

interface RunState {
  key: string;
  phats: number[];
  last: number[];
}

function runMore(pop: Population, key: string, prev: RunState | null, method: SamplingMethod, n: number, conv: ConvenienceSource, count: number): RunState {
  const base = prev && prev.key === key ? prev : { key, phats: [], last: [] };
  const phats = base.phats.slice();
  let last = base.last;
  for (let i = 0; i < count; i++) {
    const ids = drawSample(pop, method, n, runRng(key, phats.length), conv);
    phats.push(sampleProportion(pop, ids));
    last = ids;
  }
  return { key, phats, last };
}

export default function SamplingSimulator({ method: initialMethod = "srs" }: { method?: SamplingMethod }) {
  const pop = useMemo(() => buildPopulation(2024), []);
  const [method, setMethod] = useState<SamplingMethod>(initialMethod);
  const [n, setN] = useState(40);
  const [conv, setConv] = useState<ConvenienceSource>("front");
  const [reveal, setReveal] = useState(false);
  const keyOf = (m: SamplingMethod, size: number, c: ConvenienceSource) => `sample|${m}|${size}|${m === "convenience" ? c : "-"}`;
  const key = keyOf(method, n, conv);
  const [runs, setRuns] = useState<RunState>(() => runMore(pop, keyOf(initialMethod, 40, "front"), null, initialMethod, 40, "front", 1));

  /** Changing a setting starts a fresh experiment with one sample already drawn. */
  const change = (m: SamplingMethod, size: number, c: ConvenienceSource) => {
    setMethod(m);
    setN(size);
    setConv(c);
    setRuns(runMore(pop, keyOf(m, size, c), null, m, size, c, 1));
  };

  const phats = useMemo(() => (runs.key === key ? runs.phats : []), [runs, key]);
  const sampleIds = useMemo(() => (runs.key === key ? runs.last : []), [runs, key]);
  const sampled = useMemo(() => new Set(sampleIds), [sampleIds]);
  const draw = (count: number) => setRuns((prev) => runMore(pop, key, prev, method, n, conv, count));

  const info = METHODS.find((m) => m.value === method)!;
  const summary = summarizeRuns(phats, pop.truth);
  const lastP = sampleIds.length ? sampleProportion(pop, sampleIds) : NaN;
  const lastYes = sampleIds.filter((id) => pop.students[id]!.supports).length;
  const nStar = sampleIds.length;
  const trueYes = pop.students.filter((s) => s.supports).length;

  const se = summary.count > 1 ? summary.sd / Math.sqrt(summary.count) : NaN;
  const biased = summary.count >= 20 && Math.abs(summary.bias) > 2 * se;

  const detail = useMemo(() => {
    if (!sampleIds.length) return "";
    const ids = sampleIds.slice().sort((a, b) => a - b);
    switch (method) {
      case "stratified":
        return `Per grade: ${GRADES.map((g) => `${g}th ${ids.filter((id) => pop.students[id]!.grade === g).length}`).join(", ")}.`;
      case "cluster": {
        const rooms = [...new Set(ids.map((id) => pop.students[id]!.homeroom + 1))].sort((a, b) => a - b);
        return `Homerooms chosen: ${rooms.join(", ")}.`;
      }
      case "systematic":
        return ids.length > 1 ? `Random start at seat ${ids[0]! + 1}, then every ${ids[1]! - ids[0]!}th seat.` : "";
      case "convenience":
        return conv === "front" ? "Drawn from the front four rows only." : "Drawn from the club's 100 members only.";
      default:
        return "";
    }
  }, [sampleIds, method, conv, pop]);

  const desc = `Seating grid of 400 students, ${nStar} sampled by ${info.label.toLowerCase()}. ${Number.isFinite(lastP) ? `Sample proportion ${plainNum(lastP, 3)} compared with the true proportion` : "No sample drawn yet. The true proportion is"} ${plainNum(pop.truth, 3)}.`;

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="grid min-w-0 gap-4">
        <div>
          <svg viewBox={`0 0 ${GRID_W} ${GRID_H}`} className="block h-auto w-full text-fg" role="img" aria-label={desc}>
            {GRADES.map((g, gi) => (
              <text key={g} x={GUTTER - 8} y={gi * 4 * (CELL + GAP) + 2 * (CELL + GAP) + 4} textAnchor="end" fontSize={11} fill="var(--muted)" fontFamily="var(--font-sans)">
                {g}th
              </text>
            ))}
            {GRADES.slice(1).map((g, gi) => (
              <line key={g} x1={GUTTER - 2} x2={GRID_W} y1={(gi + 1) * 4 * (CELL + GAP) - 1} y2={(gi + 1) * 4 * (CELL + GAP) - 1} stroke="var(--border-strong)" strokeDasharray="3 3" />
            ))}
            {pop.students.map((s) => {
              const x = GUTTER + (s.id % COLS) * (CELL + GAP);
              const y = Math.floor(s.id / COLS) * (CELL + GAP);
              const on = sampled.has(s.id);
              const fill = on ? (reveal ? (s.supports ? "var(--accent)" : "var(--fg-2)") : "var(--accent)") : reveal ? (s.supports ? "var(--accent-soft-2)" : "var(--surface-3)") : "var(--surface-3)";
              return <rect key={s.id} x={x} y={y} width={CELL} height={CELL} rx={3} fill={fill} stroke={on ? "var(--accent-text)" : "none"} strokeWidth={on ? 1.5 : 0} opacity={sampled.size && !on ? 0.8 : 1} />;
            })}
          </svg>
          <p className="mt-1 text-[12px] text-muted">
            400 students seated by grade (freshmen in front). Highlighted squares are the current sample{reveal ? "; dark means supports a later start, gray means does not" : ""}.
          </p>
        </div>

        <div className="rounded-lg border border-border p-3">
          <div className="mb-1 text-[13px] font-medium text-fg">
            Sample proportions from {summary.count} {summary.count === 1 ? "sample" : "samples"}
          </div>
          <DotPlot
            data={phats}
            domain={[0, 1]}
            binWidth={0.02}
            xLabel="sample proportion p̂ who support a later start"
            title={`Dot plot of ${phats.length} sample proportions. True proportion ${plainNum(pop.truth, 3)}${summary.count ? `, mean of the sample proportions ${plainNum(summary.mean, 3)}` : ""}.`}
            refs={[
              { x: pop.truth, label: `true p = ${plainNum(pop.truth, 3)}`, color: "var(--success)" },
              ...(summary.count >= 2 ? [{ x: summary.mean, label: `mean p̂ = ${plainNum(summary.mean, 3)}`, color: "var(--accent)", dashed: true }] : []),
            ]}
          />
        </div>

        <div className="grid gap-3 rounded-lg border border-border p-3">
          <div className="grid gap-3 @lg:grid-cols-2">
            <div className="grid gap-1">
              <Label htmlFor="sampling-method">Sampling method</Label>
              <Select id="sampling-method" value={method} onChange={(e) => change(e.target.value as SamplingMethod, n, conv)}>
                {METHODS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </Select>
            </div>
            <Slider label="Sample size $n$" value={n} min={10} max={100} step={5} onChange={(v) => change(method, v, conv)} display={`$${n}$`} />
          </div>
          {method === "convenience" && (
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-fg-2">
              Easiest to reach
              <Segmented
                ariaLabel="Convenience group"
                size="sm"
                value={conv}
                onChange={(c) => change(method, n, c)}
                options={[
                  { value: "front", label: "Front rows" },
                  { value: "club", label: "One club" },
                ]}
              />
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="primary" onClick={() => draw(1)}>
              Run 1 sample
            </Button>
            <Button size="sm" onClick={() => draw(100)}>
              Run 100 samples
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setRuns({ key, phats: [], last: [] })}>
              Reset
            </Button>
            <Switch className="ml-auto" checked={reveal} onChange={setReveal} label="Reveal who supports it" />
          </div>
        </div>
      </div>

      <aside aria-label="Readout" className="grid min-w-0 content-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-[14px]">
        <div className="sr-only" aria-live="polite">
          {desc}
        </div>
        <div>
          <div className="mb-1 text-[12px] text-muted">Parameter (whole school)</div>
          <Tex>{`p = \\dfrac{${trueYes}}{${pop.N}} = ${texNum(pop.truth, 3)}`}</Tex>
          {reveal && (
            <div className="mt-1 text-[12px] text-muted">
              By grade: {GRADES.map((g) => `${g}th ${Math.round(pop.truthByGrade[g] * 100)}%`).join(", ")}
            </div>
          )}
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">This sample (statistic)</div>
          {nStar ? (
            <>
              <Tex>{`\\hat p = \\dfrac{${lastYes}}{${nStar}} = ${texNum(lastP, 3)}`}</Tex>
              <div className="mt-1 text-[13px] text-fg-2">
                Error: <Tex>{`\\hat p - p = ${texNum(lastP - pop.truth, 3)}`}</Tex>
              </div>
              {detail && <div className="mt-1 text-[12px] text-muted">{detail}</div>}
              {nStar !== n && <div className="mt-1 text-[12px] text-muted">Actual sample size is {nStar} for this method.</div>}
            </>
          ) : (
            <p className="text-[13px] text-muted">Run a sample to see it highlighted.</p>
          )}
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">Across {summary.count} samples</div>
          {summary.count >= 2 ? (
            <div className="grid gap-1">
              <Tex>{`\\text{mean of } \\hat p = ${texNum(summary.mean, 3)}`}</Tex>
              <Tex>{`\\text{bias} = \\text{mean} - p = ${texNum(summary.bias, 3)}`}</Tex>
              <Tex>{`\\text{spread (SD)} = ${texNum(summary.sd, 3)}`}</Tex>
              {summary.count >= 20 && (
                <p className="mt-1 text-[13px] leading-relaxed text-fg-2">
                  {biased ? "The center is off the true value: this method is biased." : "The center sits on the true value: no sign of bias."}
                </p>
              )}
              {summary.count < 20 && <p className="mt-1 text-[12px] text-muted">Run 100 samples to judge bias reliably.</p>}
            </div>
          ) : (
            <p className="text-[13px] text-muted">Run several samples to see variability and bias.</p>
          )}
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">{info.label}</div>
          <p className="text-[13px] leading-relaxed text-fg-2">{info.how}</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-fg-2">{info.verdict}</p>
        </div>
      </aside>
    </div>
  );
}
