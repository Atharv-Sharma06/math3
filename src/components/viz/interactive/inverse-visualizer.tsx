"use client";

import { useCallback, useMemo, useState } from "react";
import { Play, Square } from "lucide-react";
import { FnCurve, HLine, ParamCurve, Plot, PlotPoint, Segment } from "../plot";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { num } from "@/lib/math/tex";
import { buildInverse, countHorizontalHits, domainTex, type InversePreset, type Restriction } from "@/lib/viz-math/functions-inverse";
import { useReducedMotion } from "../use-reduced-motion";
import { Controls, Figure, Readout, VizLayout, useSweep } from "./fn-kit";

const X: [number, number] = [-8, 8];
const Y: [number, number] = [-6, 6];
const T: [number, number] = [-8, 8];

const PRESETS: { value: InversePreset; label: string }[] = [
  { value: "linear", label: "Linear" },
  { value: "quadratic", label: "Quadratic" },
  { value: "cubic", label: "Cubic" },
  { value: "sqrt", label: "Square root" },
  { value: "exp", label: "Exponential" },
];

const DEFAULTS: Record<InversePreset, { a: number; h: number; k: number }> = {
  linear: { a: 2, h: 0, k: -1 },
  quadratic: { a: 1, h: 1, k: -2 },
  cubic: { a: 0.5, h: 0, k: 0 },
  sqrt: { a: 1, h: -2, k: -1 },
  exp: { a: 1, h: 0, k: -1 },
};

const r2 = (v: number) => Math.round(v * 100) / 100;

/** Props: { preset?: 'linear' | 'quadratic' | 'cubic' | 'sqrt' | 'exp' } */
export default function InverseVisualizer({ preset: initialPreset = "quadratic" }: { preset?: InversePreset }) {
  const [preset, setPreset] = useState<InversePreset>(initialPreset);
  const [p, setP] = useState(DEFAULTS[initialPreset]);
  const [restricted, setRestricted] = useState(true);
  const [side, setSide] = useState<"right" | "left">("right");
  const [x0, setX0] = useState(2.5);
  const [c, setC] = useState(1);
  const reduced = useReducedMotion();
  const sweep = useSweep(
    useCallback((v: number) => setC(Math.round(v * 20) / 20), []),
    -5,
    5,
    6000,
  );

  const restrict: Restriction = preset === "quadratic" ? (restricted ? side : "none") : "none";
  const model = useMemo(() => buildInverse(preset, p, restrict), [preset, p, restrict]);
  const reflect = useMemo(() => ({ x: (t: number) => model.f(t), y: (t: number) => t }), [model]);

  // Keep the point inside the domain of f (restricted domain included).
  const dom = model.domain[0]!;
  const px = Math.min(Math.max(x0, Math.max(dom.lo, T[0])), Math.min(dom.hi, T[1]));
  const py = model.f(px);
  const finite = Number.isFinite(py);

  const hitXs = useMemo(() => countHorizontalHits(model, c, T[0], T[1]), [model, c]);
  const dt = domainTex(model);

  const pickPreset = (v: InversePreset) => {
    sweep.stop();
    setPreset(v);
    setP(DEFAULTS[v]);
    setX0(v === "sqrt" ? 2 : v === "quadratic" ? 2.5 : 1);
  };

  const title = `Graph of f, the line y = x, and the reflection of f over y = x. ${model.oneToOne ? "f is one-to-one, so the reflection is the graph of the inverse function." : "f is not one-to-one, so the reflection is not a function."} The horizontal line y = ${num(c)} meets f ${hitXs.length} time${hitXs.length === 1 ? "" : "s"}.`;

  const figure = (
    <Figure>
      <Plot x={X} y={Y} step={2} labelEvery={1} xLabel="x" yLabel="y" title={title}>
        <FnCurve f={(x) => x} tone="muted" dashed width={1.75} />
        <FnCurve f={model.f} tone="accent" width={2.75} />
        <ParamCurve x={reflect.x} y={reflect.y} t={T} tone={model.oneToOne ? "success" : "danger"} width={2.75} samples={500} dashed={!model.oneToOne} />
        <HLine y={c} tone="warning" />
        {hitXs.map((hx, i) => (
          <PlotPoint key={`h${i}`} x={hx} y={c} tone={hitXs.length > 1 ? "danger" : "success"} r={5} />
        ))}
        <PlotPoint
          x={-7}
          y={c}
          tone="warning"
          r={6}
          draggable
          keyStep={0.5}
          ariaLabel={`Horizontal line test at y equals ${num(c)}. Use arrow keys to move it.`}
          onDrag={(q) => setC(Math.max(-5.5, Math.min(5.5, Math.round(q.y * 20) / 20)))}
        />
        {finite && (
          <>
            <Segment from={[px, py]} to={[py, px]} tone="muted" dashed width={1.25} />
            <PlotPoint x={py} y={px} tone="secondary" r={5} label={`(${r2(py)}, ${r2(px)})`} dy={-12} />
            <PlotPoint
              x={px}
              y={py}
              tone="accent"
              r={6}
              label={`(${r2(px)}, ${r2(py)})`}
              dy={18}
              draggable
              keyStep={0.5}
              ariaLabel={`Point on f at x equals ${r2(px)}. Use arrow keys to move it along the graph.`}
              onDrag={(q) => setX0(Math.round(q.x * 20) / 20)}
            />
          </>
        )}
      </Plot>
      <p className="px-2 pb-1 pt-1 text-[12px] text-muted">
        Blue: <Tex>{"f"}</Tex>. Dashed gray: <Tex>{"y = x"}</Tex>. {model.oneToOne ? "Green: the inverse" : "Dashed red: the reflection (not a function)"}. Orange: horizontal line test.
      </p>
    </Figure>
  );

  const controls = (
    <Controls title="Controls">
      <Segmented value={preset} onChange={pickPreset} options={PRESETS} ariaLabel="Function type" size="sm" className="flex-wrap" />
      <Slider label="$a$" value={p.a} onChange={(v) => setP({ ...p, a: v })} min={-3} max={3} step={0.5} display={`$${num(p.a)}$`} />
      <Slider label="$h$" value={p.h} onChange={(v) => setP({ ...p, h: v })} min={-4} max={4} step={0.5} display={`$${num(p.h)}$`} />
      <Slider label="$k$" value={p.k} onChange={(v) => setP({ ...p, k: v })} min={-4} max={4} step={0.5} display={`$${num(p.k)}$`} />
      {preset === "quadratic" && (
        <div className="grid gap-2">
          <Switch checked={restricted} onChange={setRestricted} label="Restrict the domain" />
          {restricted && (
            <Segmented
              value={side}
              onChange={setSide}
              ariaLabel="Which half of the parabola to keep"
              size="sm"
              options={[
                { value: "right", label: `x ≥ ${num(p.h)}` },
                { value: "left", label: `x ≤ ${num(p.h)}` },
              ]}
            />
          )}
        </div>
      )}
      <Slider label="Point on $f$: $x$" value={px} onChange={setX0} min={Math.max(dom.lo, T[0] + 1)} max={Math.min(dom.hi, T[1] - 1)} step={0.05} display={`$${r2(px)}$`} />
      <Slider label="Horizontal line $y =$" value={c} onChange={setC} min={-5.5} max={5.5} step={0.05} display={`$${r2(c)}$`} />
      {!reduced && (
        <Button variant="subtle" size="sm" className="justify-self-start" onClick={sweep.running ? sweep.stop : sweep.start}>
          {sweep.running ? <Square /> : <Play />} {sweep.running ? "Stop sweep" : "Sweep the line"}
        </Button>
      )}
    </Controls>
  );

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={controls} />
      <Readout label="Inverse readout" className="grid gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Tex>{model.fTex}</Tex>
          <Badge tone={model.oneToOne ? "success" : "danger"}>{model.oneToOne ? "One-to-one" : "Not one-to-one"}</Badge>
        </div>
        {model.invTex ? (
          <div>
            <Tex display>{model.invTex}</Tex>
          </div>
        ) : (
          <p className="text-fg-2">
            <Tex>{"f^{-1}"}</Tex> is not a function here.
          </p>
        )}
        <MathText>{model.note}</MathText>
        <div className="grid gap-x-6 gap-y-1 @lg:grid-cols-2">
          <div>
            <span className="text-[13px] text-muted">Domain of f </span>
            <Tex>{dt.domain}</Tex>
          </div>
          <div>
            <span className="text-[13px] text-muted">Range of f </span>
            <Tex>{dt.range}</Tex>
          </div>
          {model.oneToOne && (
            <>
              <div>
                <span className="text-[13px] text-muted">Domain of f⁻¹ (range of f) </span>
                <Tex>{dt.range}</Tex>
              </div>
              <div>
                <span className="text-[13px] text-muted">Range of f⁻¹ (domain of f) </span>
                <Tex>{dt.domain}</Tex>
              </div>
            </>
          )}
        </div>
        {finite && (
          <div className="grid gap-0.5">
            <div>
              <span className="text-[13px] text-muted">Swap x and y: </span>
              <Tex>{`\\left(${r2(px)},\\ ${r2(py)}\\right) \\text{ on } f \\ \\longleftrightarrow\\ \\left(${r2(py)},\\ ${r2(px)}\\right) \\text{ on the reflection}`}</Tex>
            </div>
            {model.finv && Number.isFinite(model.finv(py)) && (
              <div className="text-fg-2">
                <Tex>{`f^{-1}\\!\\left(${r2(py)}\\right) = ${r2(model.finv(py))} = ${r2(px)}`}</Tex>
              </div>
            )}
          </div>
        )}
        <div>
          <span className="text-[13px] text-muted">Horizontal line test at </span>
          <Tex>{`y = ${r2(c)}`}</Tex>
          <span className="text-fg-2">
            {" "}
            meets <Tex>{"f"}</Tex> {hitXs.length} time{hitXs.length === 1 ? "" : "s"}
            {hitXs.length > 1 ? `, at x = ${hitXs.map((v) => r2(v)).join(" and x = ")}: two inputs share one output, so f⁻¹ would give two answers.` : "."}
          </span>
        </div>
        {model.steps.length > 0 && (
          <div>
            <div className="text-[13px] font-medium text-fg-2">Swap x and y, then solve for y</div>
            <ol className="ml-5 mt-1 list-decimal space-y-1 text-fg-2">
              {model.steps.map((s, i) => (
                <li key={i} className="overflow-x-auto">
                  <Tex>{s}</Tex>
                </li>
              ))}
            </ol>
          </div>
        )}
      </Readout>
    </div>
  );
}
