"use client";

import { useCallback, useMemo, useState } from "react";
import { Plot, FnCurve, ParamCurve, PlotPoint, VLine, HLine, Segment } from "@/components/viz/plot";
import { Slider } from "@/components/ui/slider";
import { Segmented } from "@/components/ui/segmented";
import { Badge } from "@/components/ui/badge";
import { Tex } from "@/components/math/tex";
import { analyzeExp, expValue, keyPoints, type ExpParams } from "@/lib/viz-math/exponential";
import { Figure, Readout, VizLayout, fmt } from "./algebra-kit";

type Mode = "exp" | "log" | "both";

interface Props {
  mode?: Mode;
}

const RANGE: [number, number] = [-7, 7];

const signed = (v: number) => (v < 0 ? `-${fmt(-v)}` : `+${fmt(v)}`);

function expTex(p: ExpParams): string {
  const coef = p.a === 1 ? "" : p.a === -1 ? "-" : `${fmt(p.a)}\\cdot `;
  const ex = p.h === 0 ? "x" : `x${signed(-p.h)}`;
  const k = p.k === 0 ? "" : signed(p.k);
  return `y=${coef}${fmt(p.b)}^{${ex}}${k}`;
}

function logTex(p: ExpParams): string {
  const arg = `\\dfrac{x${p.k === 0 ? "" : signed(-p.k)}}{${fmt(p.a)}}`;
  const inner = p.a === 1 ? `x${p.k === 0 ? "" : signed(-p.k)}` : arg;
  return `y=${p.h === 0 ? "" : `${fmt(p.h)}+`}\\log_{${fmt(p.b)}}\\left(${inner}\\right)`;
}

export default function ExpLogExplorer({ mode: initMode }: Props = {}) {
  const [mode, setMode] = useState<Mode>(initMode ?? "both");
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);

  const p: ExpParams = useMemo(() => ({ a, b, h, k }), [a, b, h, k]);
  const an = useMemo(() => analyzeExp(p), [p]);
  const pts = useMemo(() => keyPoints(p), [p]);
  const f = useCallback((x: number) => expValue(p, x), [p]);
  const showExp = mode !== "log";
  const showLog = mode !== "exp";
  const increasing = (a > 0 && b > 1) || (a < 0 && b < 1);

  const onBase = (v: number) => {
    if (Math.abs(v - 1) < 0.01) setB(v >= b ? 1.1 : 0.9);
    else setB(Math.round(v * 100) / 100);
  };

  const title = `Graph of ${showExp ? `the exponential y = ${fmt(a)} times ${fmt(b)} to the power x minus ${fmt(h)}, plus ${fmt(k)}` : ""}${showExp && showLog ? " and " : ""}${showLog ? "its inverse logarithm" : ""}. The base is ${fmt(b)}, so the exponential is ${b > 1 ? "growth" : "decay"}${a < 0 ? " reflected over the x-axis" : ""}. Horizontal asymptote y = ${fmt(k)}${showLog ? `; the logarithm has vertical asymptote x = ${fmt(k)}` : ""}.`;

  const figure = (
    <Figure>
      <Plot x={RANGE} y={RANGE} aspect={1} xLabel="x" yLabel="y" title={title}>
        {mode === "both" && <Segment from={[RANGE[0], RANGE[0]]} to={[RANGE[1], RANGE[1]]} tone="muted" dashed width={1.25} />}
        {showExp && <HLine y={k} tone="muted" label={`y = ${fmt(k)}`} />}
        {showLog && <VLine x={k} tone="muted" label={`x = ${fmt(k)}`} />}
        {showExp && <FnCurve f={f} tone="accent" samples={500} />}
        {showLog && <ParamCurve x={(t) => expValue(p, t)} y={(t) => t} t={[-10, 10]} tone={mode === "both" ? "secondary" : "accent"} samples={600} />}
        {mode === "both" &&
          pts.map((q, i) => (
            <Segment key={`s${i}`} from={[q.x, q.y]} to={[q.y, q.x]} tone="muted" dashed width={1} />
          ))}
        {showExp && pts.map((q, i) => <PlotPoint key={`e${i}`} x={q.x} y={q.y} tone="accent" r={4} />)}
        {showLog && pts.map((q, i) => <PlotPoint key={`l${i}`} x={q.y} y={q.x} tone={mode === "both" ? "secondary" : "accent"} r={4} />)}
      </Plot>
      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[12px] text-muted">
        {showExp && (
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="inline-block h-0.5 w-5 bg-accent" /> exponential
          </span>
        )}
        {showLog && (
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className={`inline-block h-0.5 w-5 ${mode === "both" ? "bg-fg" : "bg-accent"}`} /> logarithm (inverse)
          </span>
        )}
        {mode === "both" && <span>Dashed diagonal: y = x, the line of reflection.</span>}
      </div>
    </Figure>
  );

  const controls = (
    <>
      <div className="space-y-1.5">
        <p className="text-[13px] font-medium text-fg">Show</p>
        <Segmented
          ariaLabel="Which graph to show"
          size="sm"
          value={mode}
          onChange={setMode}
          options={[
            { value: "exp", label: "Exponential" },
            { value: "log", label: "Logarithm" },
            { value: "both", label: "Both" },
          ]}
        />
      </div>
      <Slider label="Base $b$" display={`$${fmt(b)}$`} value={b} min={0.2} max={6} step={0.05} onChange={onBase} />
      <Slider label="Stretch $a$" display={`$${fmt(a)}$`} value={a} min={-4} max={4} step={0.5} onChange={(v) => setA(v === 0 ? (a < 0 ? 0.5 : -0.5) : v)} />
      <Slider label="Horizontal shift $h$" display={`$${h}$`} value={h} min={-4} max={4} step={1} onChange={setH} />
      <Slider label="Vertical shift $k$" display={`$${k}$`} value={k} min={-4} max={4} step={1} onChange={setK} />
      <p className="text-[12px] text-muted">The base can be any positive number except 1.</p>
    </>
  );

  const readout = (
    <Readout label="Exponential and logarithm readout">
      <div className="space-y-1.5 overflow-x-auto text-fg">
        {showExp && <Tex>{expTex(p)}</Tex>}
        {showLog && <div><Tex>{logTex(p)}</Tex></div>}
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge tone={b > 1 ? "success" : "warning"}>{b > 1 ? "growth: b > 1" : "decay: 0 < b < 1"}</Badge>
        <Badge tone="neutral">{increasing ? "increasing" : "decreasing"}</Badge>
      </div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
        {showExp && (
          <>
            <dt className="text-muted">Domain</dt>
            <dd className="text-fg">
              <Tex>{an.expDomain}</Tex>
            </dd>
            <dt className="text-muted">Range</dt>
            <dd className="text-fg">
              <Tex>{an.expRange}</Tex>
            </dd>
            <dt className="text-muted">Asymptote</dt>
            <dd className="text-fg">
              <Tex>{`y=${fmt(k)}`}</Tex>
            </dd>
            <dt className="text-muted">y-intercept</dt>
            <dd className="text-fg">
              <Tex>{`(0, ${fmt(an.yIntercept)})`}</Tex>
            </dd>
            <dt className="text-muted">x-intercept</dt>
            <dd className="text-fg">{an.xIntercept !== null ? <Tex>{`(${fmt(an.xIntercept)}, 0)`}</Tex> : "none"}</dd>
          </>
        )}
        {showLog && (
          <>
            <dt className="text-muted">Log domain</dt>
            <dd className="text-fg">
              <Tex>{an.logDomain}</Tex>
            </dd>
            <dt className="text-muted">Log range</dt>
            <dd className="text-fg">
              <Tex>{an.logRange}</Tex>
            </dd>
            <dt className="text-muted">Log asymptote</dt>
            <dd className="text-fg">
              <Tex>{`x=${fmt(k)}`}</Tex>
            </dd>
            <dt className="text-muted">Log x-intercept</dt>
            <dd className="text-fg">
              <Tex>{`(${fmt(an.yIntercept)}, 0)`}</Tex>
            </dd>
          </>
        )}
      </dl>
      <div className="space-y-1">
        <p className="text-muted">Key points: (x, y) on the exponential becomes (y, x) on the inverse</p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[15rem] border-collapse text-[13px] tabular-nums">
            <caption className="sr-only">Key points of the exponential and the matching points of its inverse</caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="py-1 pr-2 font-medium">
                  Exponential
                </th>
                <th scope="col" className="py-1 font-medium">
                  Logarithm
                </th>
              </tr>
            </thead>
            <tbody>
              {pts.map((q, i) => (
                <tr key={i} className="border-t border-border text-fg">
                  <td className="py-1 pr-2">
                    <Tex>{`(${fmt(q.x)}, ${fmt(q.y)})`}</Tex>
                  </td>
                  <td className="py-1">
                    <Tex>{`(${fmt(q.y)}, ${fmt(q.x)})`}</Tex>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
