"use client";

import { useMemo, useState } from "react";
import { Plot, FnCurve, HLine, PlotPoint, Segment, VLine } from "../plot";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { num } from "@/lib/math/tex";
import { solveAbs, type AbsRel } from "@/lib/viz-math/functions-abs";
import { inequalityTex, intervalTex, intervalPlain } from "@/lib/viz-math/functions-intervals";
import { Controls, Figure, Readout, VizLayout } from "./fn-kit";

const RELS: { value: AbsRel; label: string }[] = [
  { value: "=", label: "=" },
  { value: "<", label: "<" },
  { value: "<=", label: "≤" },
  { value: ">", label: ">" },
  { value: ">=", label: "≥" },
];
const REL_TEX: Record<AbsRel, string> = { "=": "=", "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
const X: [number, number] = [-10, 10];
const Y: [number, number] = [-6, 10];

/** Props: { mode?: 'equation' | 'inequality' } picks the starting relation. */
export default function AbsValueExplorer({ mode = "equation" }: { mode?: "equation" | "inequality" }) {
  const [a, setA] = useState(1);
  const [h, setH] = useState(1);
  const [k, setK] = useState(0);
  const [c, setC] = useState(4);
  const [rel, setRel] = useState<AbsRel>(mode === "inequality" ? "<" : "=");

  const sol = useMemo(() => solveAbs({ a, h, k, c, rel }), [a, h, k, c, rel]);
  const f = useMemo(() => (x: number) => a * Math.abs(x - h) + k, [a, h, k]);
  const boundary = useMemo(() => {
    if (a === 0 || sol.r === null) return [] as number[];
    const r = sol.r.toNumber();
    // For a < 0 the divided relation is flipped, but the crossing points are still h ± |(c − k)/a|.
    if (r < 0) return [];
    return r === 0 ? [h] : [h - r, h + r];
  }, [a, h, sol.r]);
  const closed = rel === "=" || rel === "<=" || rel === ">=";
  const nonZeroA = (v: number) => setA(v === 0 ? (a > 0 ? -0.5 : 0.5) : v);

  const inner = h === 0 ? "x" : h < 0 ? `x + ${num(-h)}` : `x - ${num(h)}`;
  const title = `Graph of y = ${num(a)} times the absolute value of x minus ${num(h)}, plus ${num(k)}, with the horizontal line y = ${num(c)}. Solution set: ${intervalPlain(sol.parts)}.`;

  const figure = (
    <Figure>
      <Plot x={X} y={Y} step={2} labelEvery={1} xLabel="x" yLabel="y" title={title}>
        <FnCurve f={f} tone="accent" width={2.75} />
        <VLine x={h} tone="muted" />
        <HLine y={c} tone="warning" label={`y = ${num(c)}`} />
        {boundary.map((x) => (
          <Segment key={`d${x}`} from={[x, c]} to={[x, 0]} tone="warning" dashed width={1.25} />
        ))}
        {sol.parts.map((p, i) => (
          <Segment key={`s${i}`} from={[Math.max(p.lo, -100), 0]} to={[Math.min(p.hi, 100), 0]} tone="success" width={7} />
        ))}
        {sol.parts.flatMap((p, i) =>
          [
            Number.isFinite(p.lo) ? <PlotPoint key={`l${i}`} x={p.lo} y={0} tone="success" open={!p.loClosed} r={5.5} /> : null,
            Number.isFinite(p.hi) && p.hi !== p.lo ? <PlotPoint key={`r${i}`} x={p.hi} y={0} tone="success" open={!p.hiClosed} r={5.5} /> : null,
          ],
        )}
        {boundary.map((x) => (
          <PlotPoint key={`b${x}`} x={x} y={c} tone="warning" open={!closed} r={5} label={`x = ${num(x)}`} dy={-12} />
        ))}
        <PlotPoint
          x={X[1] - 2}
          y={c}
          tone="warning"
          r={6}
          draggable
          keyStep={0.5}
          ariaLabel={`Horizontal line y equals ${num(c)}. Use arrow keys to move it.`}
          onDrag={(p) => setC(Math.max(-5, Math.min(9, Math.round(p.y * 2) / 2)))}
        />
        <PlotPoint x={h} y={k} tone="accent" r={4.5} label={`vertex (${num(h)}, ${num(k)})`} dx={8} dy={a >= 0 ? 20 : -12} />
      </Plot>
      <p className="px-2 pb-1 pt-1 text-[12px] text-muted">
        Green on the x-axis is the solution set. Drag the orange handle (or use the slider) to move the line <Tex>{"y = c"}</Tex>.
      </p>
    </Figure>
  );

  const side = (
    <Controls title="Controls">
      <div className="grid gap-1.5">
        <span className="text-[13px] text-fg-2" id="abs-rel-label">
          Compare the graph with the line
        </span>
        <Segmented value={rel} onChange={setRel} options={RELS} ariaLabel="Relation between the graph and the line" />
      </div>
      <Slider label="$a$" value={a} onChange={nonZeroA} min={-4} max={4} step={0.5} display={`$${num(a)}$`} />
      <Slider label="$h$" value={h} onChange={setH} min={-6} max={6} step={0.5} display={`$${num(h)}$`} />
      <Slider label="$k$" value={k} onChange={setK} min={-5} max={5} step={0.5} display={`$${num(k)}$`} />
      <Slider label="$c$ (the line $y = c$)" value={c} onChange={setC} min={-5} max={9} step={0.5} display={`$${num(c)}$`} />
    </Controls>
  );

  const kindBadge = {
    two: ["Two solutions", "success"],
    one: ["One solution", "accent"],
    none: ["No solution", "danger"],
    all: ["All real numbers", "accent"],
    between: ["AND: between the points", "success"],
    outside: ["OR: outside the points", "success"],
  } as const;
  const [badgeText, badgeTone] = kindBadge[sol.kind];

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={side} />
      <Readout label="Solution readout" className="grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Tex>{`y = ${a === 1 ? "" : a === -1 ? "-" : num(a)}\\left|${inner}\\right|${k === 0 ? "" : k < 0 ? ` - ${num(-k)}` : ` + ${num(k)}`}`}</Tex>
          <Tex>{`\\ ${REL_TEX[rel]}\\ ${num(c)}`}</Tex>
          <Badge tone={badgeTone}>{badgeText}</Badge>
        </div>
        <MathText>{sol.summary}</MathText>
        <ol className="ml-5 list-decimal space-y-1 text-fg-2">
          {sol.steps.map((s, i) => (
            <li key={i} className="overflow-x-auto">
              <Tex>{s}</Tex>
            </li>
          ))}
        </ol>
        <div className="grid gap-x-6 gap-y-1 @lg:grid-cols-3">
          <div>
            <span className="text-[13px] text-muted">Interval </span>
            <Tex>{intervalTex(sol.parts)}</Tex>
          </div>
          <div className="@lg:col-span-2">
            <span className="text-[13px] text-muted">Inequality </span>
            <Tex>{sol.kind === "two" && rel === "=" ? sol.parts.map((p) => `x = ${num(p.lo)}`).join("\\ \\text{or}\\ ") : inequalityTex(sol.parts)}</Tex>
          </div>
        </div>
        <ul className="ml-5 list-disc space-y-0.5 text-[13px] text-muted">
          <li>
            <Tex>{"|x - h| = r"}</Tex> has two solutions when <Tex>{"r > 0"}</Tex>, one when <Tex>{"r = 0"}</Tex>, none when <Tex>{"r < 0"}</Tex>.
          </li>
          <li>
            <Tex>{"|x - h| < r"}</Tex> means <Tex>{"-r < x - h < r"}</Tex>: an AND, so one interval. <Tex>{"|x - h| > r"}</Tex> means <Tex>{"x - h < -r"}</Tex> OR <Tex>{"x - h > r"}</Tex>: two rays.
          </li>
        </ul>
      </Readout>
    </div>
  );
}
