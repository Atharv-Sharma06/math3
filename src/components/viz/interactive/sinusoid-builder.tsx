"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tex } from "@/components/math/tex";
import { FnCurve, HLine, Plot, PlotLabel, PlotPoint, Segment, ShadeBetween } from "../plot";
import {
  periodTex,
  piOrDecimalTex,
  sinusoidAlternate,
  sinusoidAt,
  sinusoidFeatures,
  sinusoidKeyPoints,
  sinusoidTex,
  type SinFn,
  type Sinusoid,
} from "@/lib/viz-math/trig-models";
import { texNum } from "@/lib/viz-math/trig";

const XMIN = -2 * Math.PI;
const XMAX = 4 * Math.PI;
const DEFAULTS = { A: 2, B: 1, kC: 0, D: 0 };

export default function SinusoidBuilder({ fn: initialFn = "sin" }: { fn?: SinFn }) {
  const [fn, setFn] = useState<SinFn>(initialFn);
  const [A, setA] = useState(DEFAULTS.A);
  const [B, setB] = useState(DEFAULTS.B);
  const [kC, setKC] = useState(DEFAULTS.kC);
  const [D, setD] = useState(DEFAULTS.D);
  const [parent, setParent] = useState(false);
  const [notes, setNotes] = useState(true);

  const C = (kC * Math.PI) / 12;
  const s: Sinusoid = useMemo(() => ({ fn, A, B, C, D }), [fn, A, B, C, D]);
  const f = useMemo(() => (x: number) => sinusoidAt(s, x), [s]);
  const parentFn = useMemo(() => (fn === "sin" ? Math.sin : Math.cos), [fn]);
  const feat = sinusoidFeatures(s);
  const key = useMemo(() => sinusoidKeyPoints(s), [s]);
  const alt = useMemo(() => sinusoidAlternate(s), [s]);
  const P = feat.period;
  const hasCycle = Number.isFinite(P) && !feat.degenerate;
  const bracketY = Math.max(-8.2, Math.min(8.2, D - feat.amplitude - 1.1));

  const desc = `Graph of ${fn === "sin" ? "sine" : "cosine"} with amplitude ${feat.amplitude}, ${hasCycle ? `period ${texNum(P, 3)}` : "no period"}, phase shift ${texNum(C, 3)} and midline y = ${D}. Maximum ${feat.max}, minimum ${feat.min}.`;

  const periodWork = B === 0 ? "\\text{none (B = 0 gives a constant)}" : `\\frac{2\\pi}{|B|} = \\frac{2\\pi}{|${texNum(B)}|} = ${periodTex(B)}`;

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="grid min-w-0 gap-4">
        <Plot x={[XMIN, XMAX]} y={[-9, 9]} aspect={0.52} step={[Math.PI / 2, 1]} labelEvery={[2, 2]} xTicks="pi" xLabel="x" yLabel="y" title={desc}>
          {parent && <FnCurve f={parentFn} tone="muted" dashed width={2} />}
          {notes && (
            <>
              <HLine y={D} tone="warning" label={`midline y = ${texNum(D)}`} />
              {feat.amplitude > 0 && (
                <>
                  <HLine y={feat.max} tone="success" label={`max ${texNum(feat.max)}`} />
                  <HLine y={feat.min} tone="success" label={`min ${texNum(feat.min)}`} />
                </>
              )}
            </>
          )}
          {hasCycle && notes && <ShadeBetween f={f} g={() => D} domain={[C, C + P]} tone="accent" opacity={0.13} />}
          <FnCurve f={f} tone="secondary" width={2.5} samples={900} />
          {hasCycle && <FnCurve f={f} domain={[C, C + P]} tone="accent" width={4.5} samples={400} />}
          {notes && C !== 0 && (
            <>
              <Segment from={[0, D]} to={[C, D]} tone="warning" width={3} arrow />
              <PlotLabel x={C / 2} y={D + (C > 0 ? 0.7 : 0.7)} tone="warning" anchor="middle" size={12}>
                shift {piOrDecimalTextPlain(C)}
              </PlotLabel>
            </>
          )}
          {hasCycle && notes && (
            <>
              <Segment from={[C, bracketY]} to={[C + P, bracketY]} tone="accent" width={2} arrow />
              <Segment from={[C + P, bracketY]} to={[C, bracketY]} tone="accent" width={2} arrow />
              <Segment from={[C, bracketY - 0.5]} to={[C, bracketY + 0.5]} tone="accent" width={2} />
              <Segment from={[C + P, bracketY - 0.5]} to={[C + P, bracketY + 0.5]} tone="accent" width={2} />
              <PlotLabel x={C + P / 2} y={bracketY + 0.9} tone="accent" anchor="middle" size={12}>
                one period
              </PlotLabel>
            </>
          )}
          {key.map((k, i) => (
            <PlotPoint key={i} x={k.x} y={k.y} tone={k.kind === "mid" ? "warning" : "success"} r={4.5} />
          ))}
        </Plot>

        <div className="grid gap-3 rounded-lg border border-border p-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Segmented
              ariaLabel="Parent function"
              value={fn}
              onChange={setFn}
              size="sm"
              options={[
                { value: "sin", label: "Sine" },
                { value: "cos", label: "Cosine" },
              ]}
            />
            <Switch checked={parent} onChange={setParent} label={`Show parent y = ${fn} x`} />
            <Switch checked={notes} onChange={setNotes} label="Show midline, extremes, period and shift" />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setA(DEFAULTS.A);
                setB(DEFAULTS.B);
                setKC(DEFAULTS.kC);
                setD(DEFAULTS.D);
              }}
            >
              Reset
            </Button>
          </div>
          <div className="grid gap-x-6 gap-y-2 @lg:grid-cols-2">
            <Slider label="$A$ (vertical stretch, negative reflects)" value={A} min={-4} max={4} step={0.5} onChange={setA} display={`$${texNum(A)}$`} />
            <Slider label="$B$ (horizontal squeeze, may be negative)" value={B} min={-4} max={4} step={0.5} onChange={setB} display={`$${texNum(B)}$`} />
            <Slider label="$C$ (phase shift)" value={kC} min={-24} max={24} step={1} onChange={setKC} display={`$${piOrDecimalTex(C)}$`} />
            <Slider label="$D$ (vertical shift)" value={D} min={-4} max={4} step={0.5} onChange={setD} display={`$${texNum(D)}$`} />
          </div>
        </div>
      </div>

      <aside aria-label="Readout" className="grid min-w-0 content-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-[14px]">
        <div className="sr-only" aria-live="polite">
          {desc}
        </div>
        <div>
          <div className="mb-1 text-[12px] text-muted">Equation</div>
          <Tex>{sinusoidTex(s)}</Tex>
          <div className="mt-1 text-[12px] text-muted">
            <Tex>{`y = A\\${fn}\\big(B(x - C)\\big) + D`}</Tex>
          </div>
        </div>
        <div className="grid gap-1.5 border-t border-border pt-2.5">
          <Tex>{`\\text{amplitude} = |A| = ${texNum(feat.amplitude)}`}</Tex>
          <Tex>{`\\text{period} = ${periodWork}`}</Tex>
          <Tex>{`\\text{phase shift} = C = ${piOrDecimalTex(C)}\\ (${C > 0 ? "\\text{right}" : C < 0 ? "\\text{left}" : "\\text{none}"})`}</Tex>
          <Tex>{`\\text{midline: } y = D = ${texNum(D)}`}</Tex>
          <Tex>{`\\text{max} = ${texNum(feat.max)},\\ \\text{min} = ${texNum(feat.min)}`}</Tex>
        </div>
        <ul className="grid list-disc gap-1 pl-4 text-[12.5px] leading-relaxed text-muted marker:text-faint">
          {A < 0 && <li>A is negative, so the graph is reflected across the midline; the amplitude is still |A|.</li>}
          {B < 0 && <li>B is negative, so the period uses |B|. Sine is odd, so sin(−u) = −sin u; cosine is even, so cos(−u) = cos u.</li>}
          {A === 0 && <li>A = 0 flattens the graph to the midline.</li>}
          {B === 0 && <li>B = 0 makes the input constant, so there is no cycle.</li>}
          {fn === "sin" ? <li>A cycle of sine starts on the midline at x = C.</li> : <li>A cycle of cosine starts at an extreme at x = C (the maximum if A &gt; 0).</li>}
        </ul>
        {hasCycle && (
          <div className="border-t border-border pt-2.5">
            <div className="mb-1 text-[12px] text-muted">Key points of one cycle</div>
            <table className="w-full text-[13px]">
              <tbody>
                {key.map((k, i) => (
                  <tr key={i} className="border-t border-border first:border-t-0">
                    <td className="py-1 pr-2 text-muted">{k.kind === "max" ? "max" : k.kind === "min" ? "min" : "midline"}</td>
                    <td className="py-1 text-right">
                      <Tex>{`\\left(${piOrDecimalTex(k.x)},\\ ${texNum(k.y)}\\right)`}</Tex>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {alt && (
          <div className="border-t border-border pt-2.5">
            <div className="mb-1 text-[12px] text-muted">Same graph as a {fn === "sin" ? "cosine" : "sine"}</div>
            <Tex>{sinusoidTex(alt)}</Tex>
          </div>
        )}
      </aside>
    </div>
  );
}

function piOrDecimalTextPlain(v: number): string {
  // plain-text version for SVG labels
  return piOrDecimalTex(v)
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
    .replace(/\\pi/g, "π")
    .replace(/-/g, "\u2212");
}
