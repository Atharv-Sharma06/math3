"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { FnCurve, HLine, Plot, PlotPoint, VLine } from "../plot";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Button } from "@/components/ui/button";
import { Select, Label } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { num } from "@/lib/math/tex";
import type { Frac } from "@/lib/math/frac";
import {
  IDENTITY,
  PARENTS,
  PARENT_IDS,
  asymptotes,
  describeTransformations,
  domainRangeTex,
  equationTex,
  generalFormTex,
  mapKeyPoints,
  sentence,
  transformed,
  type ParentId,
} from "@/lib/viz-math/functions-transform";
import { Controls, Figure, Readout, VizLayout } from "./fn-kit";

const plain = (f: Frac) => {
  const s = f.toString();
  return s.startsWith("-") ? `−${s.slice(1)}` : s;
};
const ptLabel = (p: [Frac, Frac]) => `(${plain(p[0])}, ${plain(p[1])})`;

const OPTION_TEXT: Record<ParentId, string> = { "x^2": "x²", abs: "|x|", sqrt: "√x", "x^3": "x³", linear: "x", exp: "2^x", log: "log₂ x", recip: "1/x" };

/** Props: { parent?: 'x^2'|'abs'|'sqrt'|'x^3'|'linear'|'exp'|'log'|'recip' } (the exp parent is 2^x, log is log base 2). */
export default function TransformationExplorer({ parent: initialParent = "x^2" }: { parent?: ParentId }) {
  const [parentId, setParentId] = useState<ParentId>(PARENT_IDS.includes(initialParent) ? initialParent : "x^2");
  const [p, setP] = useState(IDENTITY);
  const parent = PARENTS[parentId];

  const g = useMemo(() => transformed(parent, p), [parent, p]);
  const points = useMemo(() => mapKeyPoints(parent, p), [parent, p]);
  const eq = equationTex(parent, p);
  const steps = describeTransformations(p);
  const dr = domainRangeTex(parent, p);
  const asym = asymptotes(parent, p);
  const nonZero = (key: "a" | "b") => (v: number) => setP((s) => ({ ...s, [key]: v === 0 ? (s[key] > 0 ? -0.5 : 0.5) : v }));
  const set = (key: "h" | "k") => (v: number) => setP((s) => ({ ...s, [key]: v }));
  const changed = p.a !== 1 || p.b !== 1 || p.h !== 0 || p.k !== 0;

  const title = `Graph of the parent ${parent.label.toLowerCase()} function (dashed) and its transformation (solid). ${sentence(steps).replace(/\$/g, "")}`;

  const figure = (
    <Figure>
      <Plot x={[-10, 10]} y={[-8, 8]} step={2} labelEvery={1} xLabel="x" yLabel="y" title={title}>
        {asym.vertical !== undefined && <VLine x={asym.vertical} tone="warning" />}
        {asym.horizontal !== undefined && <HLine y={asym.horizontal} tone="warning" />}
        <FnCurve f={parent.f} tone="muted" dashed width={2} />
        <FnCurve f={g} tone="accent" width={2.75} />
        {points.map((m, i) => (
          <PlotPoint key={`o${i}`} x={m.from[0].toNumber()} y={m.from[1].toNumber()} tone="muted" r={3.5} />
        ))}
        {points.map((m, i) => (
          <PlotPoint key={`n${i}`} x={m.to[0].toNumber()} y={m.to[1].toNumber()} tone="accent" r={4.5} label={ptLabel(m.to)} dy={i % 2 === 0 ? -10 : 18} />
        ))}
      </Plot>
      <p className="px-2 pb-1 pt-1 text-[12px] text-muted">
        Dashed: parent <Tex>{`f(x) = ${parent.tex}`}</Tex>. Solid: transformed graph with its key points labelled.
      </p>
    </Figure>
  );

  const side = (
    <Controls title="Controls">
      <div className="grid gap-1">
        <Label htmlFor="tx-parent">Parent function</Label>
        <Select id="tx-parent" value={parentId} onChange={(e) => setParentId(e.target.value as ParentId)}>
          {PARENT_IDS.map((id) => (
            <option key={id} value={id}>
              {PARENTS[id].label} ({OPTION_TEXT[id]})
            </option>
          ))}
        </Select>
      </div>
      <Slider label="$a$ (vertical stretch / reflection)" value={p.a} onChange={nonZero("a")} min={-4} max={4} step={0.5} display={`$${num(p.a)}$`} />
      <Slider label="$b$ (horizontal scale / reflection, $b \neq 0$)" value={p.b} onChange={nonZero("b")} min={-4} max={4} step={0.5} display={`$${num(p.b)}$`} />
      <Slider label="$h$ (horizontal shift)" value={p.h} onChange={set("h")} min={-6} max={6} step={0.5} display={`$${num(p.h)}$`} />
      <Slider label="$k$ (vertical shift)" value={p.k} onChange={set("k")} min={-6} max={6} step={0.5} display={`$${num(p.k)}$`} />
      <Button variant="subtle" size="sm" onClick={() => setP(IDENTITY)} disabled={!changed} className="justify-self-start">
        <RotateCcw /> Reset to parent
      </Button>
    </Controls>
  );

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={side} />
      <Readout label="Transformation readout" className="grid gap-3">
        <div className="grid gap-1">
          <Tex display>{eq}</Tex>
          <div className="text-[12px] text-muted">
            Teacher form: <Tex>{generalFormTex(parent)}</Tex>
          </div>
        </div>
        <div>
          <div className="text-[13px] font-medium text-fg-2">Transformations, in order</div>
          {steps.length === 0 ? (
            <p className="text-fg-2">None yet. Move a slider to transform the parent graph.</p>
          ) : (
            <ol className="ml-5 mt-1 list-decimal space-y-0.5 text-fg-2">
              {steps.map((s, i) => (
                <li key={i}>
                  <MathText inline>{s}</MathText>
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="grid gap-x-6 gap-y-1 @lg:grid-cols-2">
          <div>
            <span className="text-[13px] text-muted">Domain </span>
            <Tex>{dr.domain}</Tex>
          </div>
          <div>
            <span className="text-[13px] text-muted">Range </span>
            <Tex>{dr.range}</Tex>
          </div>
        </div>
        <div>
          <div className="text-[13px] font-medium text-fg-2">
            Key points: <Tex>{"(x, y) \\to \\left(\\frac{x}{b} + h,\\ a\\,y + k\\right)"}</Tex>
          </div>
          <ul className="mt-1 grid gap-x-6 gap-y-0.5 @lg:grid-cols-2">
            {points.map((m, i) => (
              <li key={i} className="tabular-nums">
                <Tex>{`(${m.from[0].toTex()}, ${m.from[1].toTex()}) \\to (${m.to[0].toTex()}, ${m.to[1].toTex()})`}</Tex>
              </li>
            ))}
          </ul>
        </div>
      </Readout>
    </div>
  );
}
