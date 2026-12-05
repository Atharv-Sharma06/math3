"use client";

import { useCallback, useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import { Plot, FnCurve, PlotPoint, PlotLabel } from "@/components/viz/plot";
import { Slider } from "@/components/ui/slider";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import {
  analyzePoly,
  autoYRange,
  endBehavior,
  evalFactored,
  factoredTex,
  tryBuildPoly,
  zeroBehaviorText,
  type ComplexPair,
  type RootSpec,
} from "@/lib/viz-math/polynomial";
import { Figure, Group, Readout, VizLayout, fmt } from "./algebra-kit";

interface Props {
  roots?: number[];
  multiplicities?: number[];
  leading?: number;
}

interface Row extends RootSpec {
  id: number;
}

const X_RANGE: [number, number] = [-7, 7];
const MAX_ROOTS = 5;
const clampInt = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(v)));

export default function PolynomialExplorer({ roots: initRoots, multiplicities, leading: initLeading }: Props = {}) {
  const [rows, setRows] = useState<Row[]>(() => {
    const seen = new Set<number>();
    const rs = (initRoots ?? [-3, 1, 4])
      .map((r) => clampInt(r, -6, 6))
      .filter((r) => (seen.has(r) ? false : (seen.add(r), true)))
      .slice(0, MAX_ROOTS);
    return rs.map((r, i) => ({ id: i, r, m: clampInt(multiplicities?.[i] ?? (initRoots ? 1 : i === 1 ? 2 : 1), 1, 4) }));
  });
  const [nextId, setNextId] = useState(10);
  const [leading, setLeading] = useState(() => (initLeading && initLeading !== 0 ? Math.max(-4, Math.min(4, initLeading)) : 1));
  const [complexOn, setComplexOn] = useState(false);
  const [cx, setCx] = useState<ComplexPair>({ h: 0, k: 1 });

  const complex = complexOn ? cx : null;
  const specs: RootSpec[] = useMemo(() => rows.map(({ r, m }) => ({ r, m })), [rows]);
  const a = useMemo(() => analyzePoly(specs, leading, complex), [specs, leading, complex]);
  const expanded = useMemo(() => tryBuildPoly(specs, leading, complex), [specs, leading, complex]);
  const factored = useMemo(() => factoredTex(specs, leading, complex), [specs, leading, complex]);

  const f = useCallback((x: number) => evalFactored(specs, leading, complex, x), [specs, leading, complex]);
  const yr = useMemo(() => {
    // Frame the interesting region: turning points lie between the outer zeros
    // (Rolle's theorem), so size the y-range from there with a modest margin.
    // The steep tails leave the frame, which still shows end behavior, and the
    // cross/touch behavior at each zero stays clearly visible.
    const rs = specs.map((s) => s.r);
    const lo = Math.max(X_RANGE[0], Math.min(...rs, complex?.h ?? 0) - 0.6);
    const hi = Math.min(X_RANGE[1], Math.max(...rs, complex?.h ?? 0) + 0.6);
    const [yLo, yHi] = autoYRange(f, [lo, hi], 2);
    const half = Math.max(Math.abs(yLo), Math.abs(yHi));
    return [Math.min(yLo, -half * 0.35), Math.max(yHi, half * 0.35)] as [number, number];
  }, [f, specs, complex]);

  const eb = endBehavior(Math.max(1, a.degree), leading);
  const setRow = (id: number, patch: Partial<RootSpec>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const moveRoot = (id: number, x: number) => {
    const nx = clampInt(x, -6, 6);
    setRows((rs) => (rs.some((r) => r.id !== id && r.r === nx) ? rs : rs.map((r) => (r.id === id ? { ...r, r: nx } : r))));
  };
  const addRoot = () => {
    if (rows.length >= MAX_ROOTS) return;
    const used = new Set(rows.map((r) => r.r));
    const pick = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6].find((v) => !used.has(v)) ?? 0;
    setRows((rs) => [...rs, { id: nextId, r: pick, m: 1 }]);
    setNextId((n) => n + 1);
  };

  const title = `Graph of a degree ${a.degree} polynomial with ${rows.length} real zero${rows.length === 1 ? "" : "s"}${complex ? " and one complex pair" : ""}. Zeros: ${a.zeros.map((z) => `x = ${z.r} with multiplicity ${z.m}, ${zeroBehaviorText(z.m)}`).join("; ") || "none"}. Leading coefficient ${leading}. As x goes to positive infinity, f goes to ${eb.right === "\\infty" ? "positive" : "negative"} infinity.`;

  const figure = (
    <Figure>
      <Plot x={X_RANGE} y={yr} aspect={0.62} xLabel="x" yLabel="y" title={title}>
        <FnCurve f={f} samples={500} />
        {rows.map((r, i) => (
          <PlotPoint
            key={r.id}
            x={r.r}
            y={0}
            draggable
            tone="accent"
            r={6}
            keyStep={1}
            dy={-12}
            dx={-4}
            label={`${r.r}`}
            ariaLabel={`Zero ${i + 1}, x equals ${r.r}, multiplicity ${r.m}. Use arrow keys to move.`}
            onDrag={(p) => moveRoot(r.id, p.x)}
          />
        ))}
        {a.yIntercept >= yr[0] && a.yIntercept <= yr[1] && <PlotPoint x={0} y={a.yIntercept} tone="success" r={4} label={`(0, ${fmt(a.yIntercept, 2)})`} />}
        {complex && (
          <PlotLabel x={X_RANGE[0] + 0.3} y={yr[1] - (yr[1] - yr[0]) * 0.07} tone="muted" size={12}>
            {`complex pair ${fmt(complex.h)} ± ${complex.k}i (no x-intercept)`}
          </PlotLabel>
        )}
      </Plot>
      <p className="mt-1 px-1 text-[12px] text-muted">Drag the indigo points along the x-axis, or focus one and use the arrow keys, to move the zeros.</p>
    </Figure>
  );

  const controls = (
    <>
      <Group title="Real zeros">
        <ul className="space-y-2">
          {rows.map((r, i) => (
            <li key={r.id} className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-surface p-2">
              <div className="min-w-0 flex-1 basis-32">
                <Slider label={`Zero ${i + 1}`} display={`$x=${r.r}$`} value={r.r} min={-6} max={6} step={1} onChange={(v) => moveRoot(r.id, v)} />
              </div>
              <Segmented
                ariaLabel={`Multiplicity of zero ${i + 1}`}
                size="sm"
                value={String(r.m)}
                onChange={(v) => setRow(r.id, { m: Number(v) })}
                options={[1, 2, 3, 4].map((m) => ({ value: String(m), label: `×${m}` }))}
              />
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label={`Delete zero ${i + 1}`}
                disabled={rows.length <= 1 && !complexOn}
                onClick={() => setRows((rs) => rs.filter((x) => x.id !== r.id))}
              >
                <X />
              </Button>
            </li>
          ))}
        </ul>
        <Button size="sm" variant="secondary" onClick={addRoot} disabled={rows.length >= MAX_ROOTS}>
          <Plus /> Add a zero
        </Button>
      </Group>
      <Slider
        label="Leading coefficient $a$"
        display={`$${leading}$`}
        value={leading}
        min={-4}
        max={4}
        step={0.5}
        onChange={(v) => setLeading(v === 0 ? (leading < 0 ? 0.5 : -0.5) : v)}
      />
      <Group title="Complex zeros">
        <Switch checked={complexOn} onChange={setComplexOn} label="Add an irreducible quadratic factor" />
        {complexOn && (
          <div className="space-y-2">
            <Slider label="Real part $h$" display={`$${cx.h}$`} value={cx.h} min={-4} max={4} step={1} onChange={(h) => setCx((c) => ({ ...c, h }))} />
            <Slider label="Imaginary part $k$" display={`$${cx.k}$`} value={cx.k} min={1} max={4} step={1} onChange={(k) => setCx((c) => ({ ...c, k }))} />
          </div>
        )}
      </Group>
    </>
  );

  const readout = (
    <Readout label="Polynomial readout">
      <div className="space-y-1">
        <p className="text-muted">Factored form</p>
        <div className="overflow-x-auto text-fg">
          <Tex>{`f(x)=${factored}`}</Tex>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-muted">Standard form</p>
        <div className="overflow-x-auto text-fg">
          {expanded ? <Tex>{`f(x)=${expanded.toTex()}`}</Tex> : <span>Too large to expand exactly. Reduce the multiplicities.</span>}
        </div>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
        <dt className="text-muted">Degree</dt>
        <dd className="text-fg">
          <Tex>{`${a.degree}`}</Tex> <span className="text-muted">({a.degree % 2 === 0 ? "even" : "odd"})</span>
        </dd>
        <dt className="text-muted">y-intercept</dt>
        <dd className="text-fg">
          <Tex>{`(0, ${fmt(a.yIntercept, 3)})`}</Tex>
        </dd>
        <dt className="text-muted">Turning points</dt>
        <dd className="text-fg">
          at most <Tex>{`${a.degree}-1=${a.maxTurningPoints}`}</Tex>
        </dd>
        <dt className="text-muted">Real zeros</dt>
        <dd className="text-fg">
          {a.realZeroCount} distinct, {a.zeros.reduce((s, z) => s + z.m, 0)} counting multiplicity
          {complex ? ", plus 2 complex" : ""}
        </dd>
      </dl>
      <div className="space-y-1">
        <p className="text-muted">End behavior</p>
        <div className="text-fg">
          <Tex>{`x\\to\\infty,\\ f(x)\\to ${eb.right}`}</Tex>
        </div>
        <div className="text-fg">
          <Tex>{`x\\to-\\infty,\\ f(x)\\to ${eb.left}`}</Tex>
        </div>
        <MathText inline className="text-muted">{`Degree ${a.degree} is ${a.degree % 2 === 0 ? "even" : "odd"} and $a${leading > 0 ? ">" : "<"}0$.`}</MathText>
      </div>
      <div className="space-y-1.5">
        <p className="text-muted">At each real zero</p>
        {a.zeros.length === 0 && <p>No real zeros.</p>}
        <ul className="space-y-1">
          {a.zeros.map((z) => (
            <li key={z.r} className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-fg">
              <Tex>{`x=${z.r}`}</Tex>
              <Badge tone={z.behavior === "touches" ? "warning" : "accent"}>{z.behavior === "touches" ? "touches" : "crosses"}</Badge>
              <span className="text-muted">
                multiplicity {z.m}
                {z.m >= 3 ? ", flat" : ""}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
