"use client";

import { useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tex } from "@/components/math/tex";
import { DotPlot } from "../diagram/stat-charts";
import {
  buildSubjects,
  groupBalance,
  groupMeans,
  mean,
  randomAssignment,
  runRng,
  selfSelection,
  type GroupBalance,
  type Subject,
} from "@/lib/viz-math/stats";
import { plainNum, texNum } from "@/lib/viz-math/trig";

const COLS = 5;
const STEP = 18;

function Groups({ title, subjects, treatment, reveal, bal }: { title: string; subjects: readonly Subject[]; treatment: ReadonlySet<number>; reveal: boolean; bal: GroupBalance }) {
  const t = subjects.filter((s) => treatment.has(s.id));
  const c = subjects.filter((s) => !treatment.has(s.id));
  const rows = Math.max(Math.ceil(t.length / COLS), Math.ceil(c.length / COLS), 1);
  const boxH = rows * STEP + 14;
  const H = boxH + 30;
  const dots = (g: Subject[], x0: number) =>
    g.map((s, i) => {
      const cx = x0 + 14 + (i % COLS) * STEP;
      const cy = 34 + Math.floor(i / COLS) * STEP;
      const on = reveal && s.lurking;
      return <circle key={s.id} cx={cx} cy={cy} r={6.5} fill={on ? "var(--accent)" : "var(--surface)"} stroke={on ? "var(--accent)" : "var(--fg-2)"} strokeWidth={1.5} />;
    });
  const pctText = (v: number) => (Number.isFinite(v) ? `${Math.round(v * 100)}%` : "n/a");
  return (
    <svg
      viewBox={`0 0 300 ${H}`}
      className="block h-auto w-full text-fg"
      role="img"
      aria-label={`${title}: treatment group of ${t.length} with ${pctText(bal.propT)} motivated, control group of ${c.length} with ${pctText(bal.propC)} motivated.`}
    >
      <rect x={0.5} y={18} width={140} height={boxH} rx={6} fill="var(--surface-2)" stroke="var(--border)" />
      <rect x={159.5} y={18} width={140} height={boxH} rx={6} fill="var(--surface-2)" stroke="var(--border)" />
      <text x={0} y={12} fontSize={12} fill="var(--fg-2)" fontFamily="var(--font-sans)">
        Treatment ({t.length})
      </text>
      <text x={160} y={12} fontSize={12} fill="var(--fg-2)" fontFamily="var(--font-sans)">
        Control ({c.length})
      </text>
      {dots(t, 0)}
      {dots(c, 160)}
    </svg>
  );
}

function Bar({ label, v, count, total }: { label: string; v: number; count: number; total: number }) {
  return (
    <div className="grid gap-0.5">
      <div className="flex justify-between text-[12px] text-muted">
        <span>{label}</span>
        <span className="tabular-nums">{total ? `${count} of ${total} (${Math.round(v * 100)}%)` : "empty group"}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-3" role="img" aria-label={`${label}: ${Number.isFinite(v) ? Math.round(v * 100) : 0} percent`}>
        <div className="h-full bg-accent" style={{ width: `${Number.isFinite(v) ? v * 100 : 0}%` }} />
      </div>
    </div>
  );
}

interface Batch {
  effect: number;
  propR: number[];
  propS: number[];
  meanR: number[];
  meanS: number[];
}

const BATCH = 200;

export default function RandomAssignment() {
  const subjects = useMemo(() => buildSubjects(40, 77), []);
  const [round, setRound] = useState(0);
  const [effect, setEffect] = useState(0);
  const [reveal, setReveal] = useState(true);
  const [batch, setBatch] = useState<Batch | null>(null);

  const rnd = useMemo(() => randomAssignment(subjects, runRng("assign-random", round)), [subjects, round]);
  const self = useMemo(() => selfSelection(subjects, runRng("assign-self", round)), [subjects, round]);
  const balR = groupBalance(subjects, rnd);
  const balS = groupBalance(subjects, self);
  const meansR = groupMeans(subjects, rnd, effect);
  const meansS = groupMeans(subjects, self, effect);
  const total = subjects.length;
  const lurkTotal = subjects.filter((s) => s.lurking).length;

  const runBatch = () => {
    const propR: number[] = [];
    const propS: number[] = [];
    const meanR: number[] = [];
    const meanS: number[] = [];
    for (let i = 0; i < BATCH; i++) {
      const a = randomAssignment(subjects, runRng("batch-random", i));
      const b = selfSelection(subjects, runRng("batch-self", i));
      const ga = groupBalance(subjects, a);
      const gb = groupBalance(subjects, b);
      const ma = groupMeans(subjects, a, effect);
      const mb = groupMeans(subjects, b, effect);
      if (Number.isFinite(ga.diff)) propR.push(ga.diff);
      if (Number.isFinite(gb.diff)) propS.push(gb.diff);
      if (Number.isFinite(ma.diff)) meanR.push(ma.diff);
      if (Number.isFinite(mb.diff)) meanS.push(mb.diff);
    }
    setBatch({ effect, propR, propS, meanR, meanS });
  };

  const shown = batch && batch.effect === effect ? batch : null;
  const fmtSigned = (v: number, p = 2) => (Number.isFinite(v) ? (v > 0 ? "+" : "") + texNum(v, p) : "n/a");

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="grid min-w-0 gap-4">
        <p className="text-[13px] leading-relaxed text-fg-2">
          Does a new study app raise test scores? The app does nothing unless you set an effect below. Hidden in every student is a lurking trait: being already highly motivated ({lurkTotal} of {total} students). Motivated students score higher on their own.
        </p>
        <div className="grid gap-4 @2xl:grid-cols-2">
          <div className="rounded-lg border border-border p-3">
            <div className="mb-2 text-[13px] font-medium text-fg">Random assignment</div>
            <Groups title="Random assignment" subjects={subjects} treatment={rnd} reveal={reveal} bal={balR} />
            <div className="mt-2 grid gap-1.5">
              <Bar label="Motivated in treatment" v={balR.propT} count={subjects.filter((s) => rnd.has(s.id) && s.lurking).length} total={balR.nT} />
              <Bar label="Motivated in control" v={balR.propC} count={subjects.filter((s) => !rnd.has(s.id) && s.lurking).length} total={balR.nC} />
            </div>
          </div>
          <div className="rounded-lg border border-border p-3">
            <div className="mb-2 text-[13px] font-medium text-fg">Self-selection (students choose)</div>
            <Groups title="Self-selection" subjects={subjects} treatment={self} reveal={reveal} bal={balS} />
            <div className="mt-2 grid gap-1.5">
              <Bar label="Motivated in treatment" v={balS.propT} count={subjects.filter((s) => self.has(s.id) && s.lurking).length} total={balS.nT} />
              <Bar label="Motivated in control" v={balS.propC} count={subjects.filter((s) => !self.has(s.id) && s.lurking).length} total={balS.nC} />
            </div>
          </div>
        </div>

        <div className="grid gap-3 rounded-lg border border-border p-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="primary" onClick={() => setRound((r) => r + 1)}>
              <RefreshCw />
              Re-randomize
            </Button>
            <Button size="sm" onClick={runBatch}>
              Repeat {BATCH} times
            </Button>
            <Switch className="ml-auto" checked={reveal} onChange={setReveal} label="Show the hidden trait (filled = motivated)" />
          </div>
          <Slider label="True effect of the app (points)" value={effect} min={0} max={10} step={1} onChange={setEffect} display={`$${effect}$`} />
        </div>

        <div className="rounded-lg border border-border p-3">
          <div className="mb-1 text-[13px] font-medium text-fg">Repeating the study {BATCH} times</div>
          {shown ? (
            <div className="grid gap-4 @2xl:grid-cols-2">
              {[
                { name: "Random assignment", prop: shown.propR, means: shown.meanR },
                { name: "Self-selection", prop: shown.propS, means: shown.meanS },
              ].map((g) => (
                <div key={g.name}>
                  <div className="text-[12px] text-muted">
                    {g.name}: treatment minus control, share who are motivated
                  </div>
                  <DotPlot
                    data={g.prop}
                    domain={[-1, 1]}
                    binWidth={0.05}
                    height={150}
                    title={`${g.name}: ${g.prop.length} differences in the share of motivated students, mean ${plainNum(mean(g.prop), 2)}.`}
                    refs={[{ x: 0, label: "balanced", color: "var(--success)" }]}
                    tickFormat={(v) => plainNum(v, 1)}
                  />
                  <div className="mt-1 text-[13px] text-fg-2">
                    <Tex>{`\\text{mean difference in motivated share} = ${fmtSigned(mean(g.prop), 2)}`}</Tex>
                  </div>
                  <div className="text-[13px] text-fg-2">
                    <Tex>{`\\text{mean score difference} = ${fmtSigned(mean(g.means), 1)}\\ (\\text{true effect } ${effect})`}</Tex>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-muted">Press “Repeat {BATCH} times” to see how balanced each method is in the long run (uses the current effect setting).</p>
          )}
        </div>
      </div>

      <aside aria-label="Readout" className="grid min-w-0 content-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-[14px]">
        <div>
          <div className="mb-1 text-[12px] text-muted">Balance on the lurking trait (this run)</div>
          <div className="grid gap-1">
            <Tex>{`\\text{random: } ${fmtSigned(balR.propT - balR.propC, 2)} \\text{ (treatment } - \\text{ control)}`}</Tex>
            <Tex>{`\\text{self-selected: } ${fmtSigned(balS.propT - balS.propC, 2)}`}</Tex>
          </div>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">Average score, treatment minus control</div>
          <div className="grid gap-1">
            <Tex>{`\\text{random: } ${texNum(meansR.meanT, 1)} - ${texNum(meansR.meanC, 1)} = ${fmtSigned(meansR.diff, 1)}`}</Tex>
            <Tex>{`\\text{self-selected: } ${texNum(meansS.meanT, 1)} - ${texNum(meansS.meanC, 1)} = ${fmtSigned(meansS.diff, 1)}`}</Tex>
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-muted">The true effect of the app is {effect} points.</p>
        </div>
        <div className="border-t border-border pt-2.5 text-[13px] leading-relaxed text-fg-2">
          <p>
            <strong className="font-medium text-fg">Random assignment</strong> uses chance, so motivated and unmotivated students end up in both groups in about equal shares. Any difference in scores can then be credited to the treatment.
          </p>
          <p className="mt-2">
            <strong className="font-medium text-fg">Self-selection</strong> lets the lurking trait decide who is treated: motivated students volunteer far more often. The groups differ before the treatment starts, so a gap in scores is confounded and cannot be called an effect.
          </p>
        </div>
      </aside>
    </div>
  );
}
