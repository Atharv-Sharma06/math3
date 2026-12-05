"use client";

import { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { Plot, PlotPoint, VLine, HLine, Segment, usePlot, TONE_STROKE } from "@/components/viz/plot";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Frac } from "@/lib/math/frac";
import { analyzeRational, evalReduced, type RationalAnalysis } from "@/lib/viz-math/rational";
import { Figure, FracField, Group, Readout, VizLayout } from "./algebra-kit";

interface Props {
  numeratorRoots?: number[];
  denominatorRoots?: number[];
  leading?: number;
}

interface RootRow {
  id: number;
  v: Frac;
}

const X_RANGE: [number, number] = [-8, 8];
const MAX_EACH = 4;

const PRESETS: { name: string; a: number; num: number[]; den: number[] }[] = [
  { name: "Hole and asymptote", a: 1, num: [1, -2], den: [1, 3] },
  { name: "Slant asymptote", a: 1, num: [1, -1], den: [0] },
  { name: "Two vertical asymptotes", a: 2, num: [0], den: [-2, 2] },
  { name: "Double root below", a: 1, num: [-1], den: [2, 2] },
];

/** Curve with samples clustered near both ends of each smooth piece so branches reach the edges. */
function Branch({ f, a, b }: { f: (x: number) => number; a: number; b: number }) {
  const ctx = usePlot();
  const d = useMemo(() => {
    const n = 260;
    const lo = ctx.yMin - (ctx.yMax - ctx.yMin) * 3;
    const hi = ctx.yMax + (ctx.yMax - ctx.yMin) * 3;
    const eps = Math.min(1e-6, (b - a) / 1e4);
    let s = "";
    let down = false;
    for (let i = 0; i <= n; i++) {
      const u = (1 - Math.cos((Math.PI * i) / n)) / 2;
      const x = a + eps + (b - a - 2 * eps) * u;
      const y = f(x);
      if (!Number.isFinite(y)) {
        down = false;
        continue;
      }
      const cy = Math.max(lo, Math.min(hi, y));
      s += `${down ? "L" : "M"}${ctx.sx(x).toFixed(2)},${ctx.sy(cy).toFixed(2)}`;
      down = true;
    }
    return s;
  }, [f, a, b, ctx]);
  return <path d={d} fill="none" stroke={TONE_STROKE.accent} strokeWidth={2.25} strokeLinejoin="round" strokeLinecap="round" />;
}

function viewHeight(an: RationalAnalysis): number {
  const ex = an.excluded.map((e) => e.toNumber());
  const vals: number[] = [];
  for (let i = 0; i <= 480; i++) {
    const x = X_RANGE[0] + ((X_RANGE[1] - X_RANGE[0]) * i) / 480;
    if (ex.some((e) => Math.abs(x - e) < 0.45)) continue;
    const y = evalReduced(an, x);
    if (Number.isFinite(y) && Math.abs(y) < 1e4) vals.push(Math.abs(y));
  }
  vals.sort((p, q) => p - q);
  let Y = vals.length ? vals[Math.floor(vals.length * 0.85)]! * 1.5 : 4;
  const marks: number[] = [];
  if (an.endAsymptote.y) marks.push(Math.abs(an.endAsymptote.y.toNumber()) * 1.4);
  if (an.yIntercept) marks.push(Math.abs(an.yIntercept.toNumber()) * 1.3);
  for (const h of an.holes) marks.push(Math.abs(h.y.toNumber()) * 1.3);
  Y = Math.max(Y, ...marks, 4);
  return Math.ceil(Math.min(Y, 40));
}

let nextRootId = 100;

export default function RationalExplorer({ numeratorRoots, denominatorRoots, leading }: Props = {}) {
  const seed = (rs: number[]): RootRow[] => rs.slice(0, MAX_EACH).map((v) => ({ id: nextRootId++, v: Frac.of(Math.max(-9, Math.min(9, Math.round(v)))) }));
  const [a, setA] = useState(() => (leading && leading !== 0 ? Math.max(-4, Math.min(4, leading)) : 1));
  const [nums, setNums] = useState<RootRow[]>(() => seed(numeratorRoots ?? (denominatorRoots ? [] : PRESETS[0]!.num)));
  const [dens, setDens] = useState<RootRow[]>(() => seed(denominatorRoots ?? (numeratorRoots ? [] : PRESETS[0]!.den)));

  const an = useMemo(
    () => analyzeRational({ a: Frac.of(a), numRoots: nums.map((r) => r.v), denRoots: dens.map((r) => r.v) }),
    [a, nums, dens],
  );
  const f = useMemo(() => (x: number) => evalReduced(an, x), [an]);
  const Y = useMemo(() => viewHeight(an), [an]);

  const breaks = an.excluded.map((e) => e.toNumber()).filter((e) => e > X_RANGE[0] && e < X_RANGE[1]);
  const edges = [X_RANGE[0], ...breaks, X_RANGE[1]];
  const ea = an.endAsymptote;

  const addRoot = (which: "num" | "den") => {
    const list = which === "num" ? nums : dens;
    if (list.length >= MAX_EACH) return;
    const used = new Set(list.map((r) => r.v.toString()));
    const pick = [1, -1, 2, -2, 3, -3, 0, 4, -4].find((v) => !used.has(String(v))) ?? 1;
    const row = { id: nextRootId++, v: Frac.of(pick) };
    (which === "num" ? setNums : setDens)((rs) => [...rs, row]);
  };
  const setRoot = (which: "num" | "den", id: number, v: Frac) => (which === "num" ? setNums : setDens)((rs) => rs.map((r) => (r.id === id ? { ...r, v } : r)));
  const delRoot = (which: "num" | "den", id: number) => (which === "num" ? setNums : setDens)((rs) => rs.filter((r) => r.id !== id));
  const preset = (p: (typeof PRESETS)[number]) => {
    setA(p.a);
    setNums(p.num.map((v) => ({ id: nextRootId++, v: Frac.of(v) })));
    setDens(p.den.map((v) => ({ id: nextRootId++, v: Frac.of(v) })));
  };

  const plain = (f: Frac) => f.toString();
  const title = `Graph of a rational function. Holes: ${an.holes.map((h) => `(${plain(h.x)}, ${plain(h.y)})`).join(", ") || "none"}. Vertical asymptotes: ${an.verticalAsymptotes.map((v) => `x = ${plain(v.x)}`).join(", ") || "none"}. ${
    ea.kind === "zero" || ea.kind === "ratio" ? `Horizontal asymptote y = ${plain(ea.y!)}.` : ea.kind === "slant" ? `Slant asymptote y = ${ea.quotient!.toPlain()}.` : "No horizontal or slant asymptote."
  }`;

  const figure = (
    <Figure>
      <Plot x={X_RANGE} y={[-Y, Y]} aspect={0.62} xLabel="x" yLabel="y" title={title}>
        {an.verticalAsymptotes.map((v) => (
          <VLine key={`va${v.x.toString()}`} x={v.x.toNumber()} tone="danger" label={`x = ${plain(v.x)}`} />
        ))}
        {(ea.kind === "zero" || ea.kind === "ratio") && <HLine y={ea.y!.toNumber()} tone="warning" label={`y = ${plain(ea.y!)}`} />}
        {ea.kind === "slant" && ea.slant && (
          <Segment
            from={[X_RANGE[0], ea.slant.m.toNumber() * X_RANGE[0] + ea.slant.b.toNumber()]}
            to={[X_RANGE[1], ea.slant.m.toNumber() * X_RANGE[1] + ea.slant.b.toNumber()]}
            tone="warning"
            dashed
          />
        )}
        {edges.slice(0, -1).map((e, i) => (
          <Branch key={`${e}-${edges[i + 1]}`} f={f} a={e} b={edges[i + 1]!} />
        ))}
        {an.xIntercepts.map((x) => (
          <PlotPoint key={`xi${x.x.toString()}`} x={x.x.toNumber()} y={0} tone="success" r={4} />
        ))}
        {an.yIntercept && <PlotPoint x={0} y={an.yIntercept.toNumber()} tone="success" r={4} />}
        {an.holes.map((h) => (
          <PlotPoint key={`h${h.x.toString()}`} x={h.x.toNumber()} y={h.y.toNumber()} open tone="default" r={5} label={`(${plain(h.x)}, ${plain(h.y)})`} />
        ))}
      </Plot>
      <p className="mt-1 px-1 text-[12px] text-muted">
        Dashed red lines are vertical asymptotes, the dashed amber line is the end asymptote, open circles are holes, and green dots are intercepts.
      </p>
    </Figure>
  );

  const rootList = (which: "num" | "den", rows: RootRow[], heading: string) => (
    <Group title={heading}>
      <ul className="grid gap-2">
        {rows.map((r, i) => (
          <li key={r.id} className="flex items-end gap-2">
            <FracField className="min-w-0 flex-1" label={`${which === "num" ? "Numerator" : "Denominator"} root ${i + 1} (x = …)`} value={r.v} min={-9} max={9} onChange={(v) => setRoot(which, r.id, v)} />
            <Button size="icon" variant="ghost" aria-label={`Delete ${which === "num" ? "numerator" : "denominator"} root ${i + 1}`} onClick={() => delRoot(which, r.id)}>
              <X />
            </Button>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <p className="text-[12px] text-muted">No factors: this part is just 1.</p>}
      <Button size="sm" variant="secondary" onClick={() => addRoot(which)} disabled={rows.length >= MAX_EACH}>
        <Plus /> Add a factor
      </Button>
    </Group>
  );

  const controls = (
    <>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Example functions">
        {PRESETS.map((p) => (
          <Button key={p.name} size="sm" variant="secondary" onClick={() => preset(p)}>
            {p.name}
          </Button>
        ))}
      </div>
      <Slider
        label="Leading coefficient $a$"
        display={`$${Frac.of(a).toTex()}$`}
        value={a}
        min={-4}
        max={4}
        step={0.5}
        onChange={(v) => setA(v === 0 ? (a < 0 ? 0.5 : -0.5) : v)}
      />
      {rootList("num", nums, "Numerator factors (x − root)")}
      {rootList("den", dens, "Denominator factors (x − root)")}
      <p className="text-[12px] text-muted">Repeat a value to make a factor appear twice. Roots can be integers or fractions such as 1/2.</p>
    </>
  );

  const list = (items: string[], empty: string) => (items.length ? items.join(",\\; ") : `\\text{${empty}}`);
  const readout = (
    <Readout label="Rational function analysis">
      <div className="space-y-1">
        <p className="text-muted">Function</p>
        <div className="overflow-x-auto text-fg">
          <Tex>{`f(x)=${an.originalTex}`}</Tex>
        </div>
        <p className="text-muted">After cancelling common factors</p>
        <div className="overflow-x-auto text-fg">
          <Tex>{`f(x)=${an.reducedTex}`}</Tex>
        </div>
      </div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5">
        <dt className="text-muted">Holes</dt>
        <dd className="text-fg">
          <Tex>{list(an.holes.map((h) => `(${h.x.toTex()}, ${h.y.toTex()})`), "none")}</Tex>
        </dd>
        <dt className="text-muted">Vertical asymptotes</dt>
        <dd className="text-fg">
          <Tex>{list(an.verticalAsymptotes.map((v) => `x=${v.x.toTex()}`), "none")}</Tex>
        </dd>
        <dt className="text-muted">{ea.kind === "slant" ? "Slant asymptote" : ea.kind === "none" ? "End behavior" : "Horizontal asymptote"}</dt>
        <dd className="text-fg">
          <Tex>
            {ea.kind === "zero" || ea.kind === "ratio"
              ? `y=${ea.y!.toTex()}`
              : ea.kind === "slant"
                ? `y=${ea.quotient!.toTex()}`
                : `\\text{none (follows } y=${ea.quotient!.toTex()}\\text{)}`}
          </Tex>
        </dd>
        <dt className="text-muted">x-intercepts</dt>
        <dd className="text-fg">
          <Tex>{list(an.xIntercepts.map((x) => `(${x.x.toTex()}, 0)`), "none")}</Tex>
        </dd>
        <dt className="text-muted">y-intercept</dt>
        <dd className="text-fg">
          <Tex>{an.yIntercept ? `(0, ${an.yIntercept.toTex()})` : "\\text{none}"}</Tex>
        </dd>
        <dt className="text-muted">Domain</dt>
        <dd className="space-y-0.5 text-fg">
          <div className="overflow-x-auto">
            <Tex>{an.domainInterval}</Tex>
          </div>
          <div className="overflow-x-auto">
            <Tex>{an.domainSet}</Tex>
          </div>
        </dd>
      </dl>
      <div className="space-y-1.5">
        <p className="text-muted">Why</p>
        <ul className="space-y-1.5">
          {an.features.map((t, i) => (
            <li key={i} className="border-l-2 border-border pl-2 text-fg-2">
              <MathText inline>{t}</MathText>
            </li>
          ))}
        </ul>
      </div>
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
