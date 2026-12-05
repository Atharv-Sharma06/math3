"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Plot } from "../plot";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Tex } from "@/components/math/tex";
import { dist, type Pt } from "@/lib/viz-math/geometry";
import { DEFAULT_PARA, applyMode, drag, measures, vertices, type Handle, type ParaMode, type ParaState } from "@/lib/viz-math/geometry-para";
import {
  AngleMark,
  ControlRow,
  Dot,
  DragPoint,
  Poly,
  ReadList,
  ReadRow,
  ReadTitle,
  Seg,
  TickMark,
  Verdict,
  Workbench,
  fmt,
  texN,
} from "@/lib/viz-math/geometry-kit";

const LIM_X = 6.6;
const LIM_Y = 4.6;

const inBounds = (p: Pt) => Math.abs(p[0]) <= LIM_X && Math.abs(p[1]) <= LIM_Y;
const tol = (a: number, b: number) => Math.abs(a - b) < 1e-6;
const yes = (v: boolean) => (v ? "\\text{yes}" : "\\text{no}");
const d1 = (v: number) => `${texN(v, 1)}^\\circ`;

export default function ParallelogramProperties() {
  const [mode, setMode] = useState<ParaMode>("parallelogram");
  const [s, setS] = useState<ParaState>(DEFAULT_PARA);

  const m = useMemo(() => measures(s), [s]);
  const { A, B, C, D } = m.P;
  const M = m.midAC;
  const V: Pt[] = [A, B, C, D];

  const move = (h: Handle, to: Pt) => {
    const next = drag(s, h, to, mode);
    const vs = vertices(next);
    if ([vs.A, vs.B, vs.C, vs.D].every(inBounds)) setS(next);
  };
  const choose = (next: ParaMode) => {
    setMode(next);
    const adj = applyMode(s, next);
    const vs = vertices(adj);
    setS([vs.A, vs.B, vs.C, vs.D].every(inBounds) ? adj : { ...adj, A: [-3, -1.5], a: Math.min(adj.a, 5), b: Math.min(adj.b, 3.2) });
  };

  const rect = mode === "rectangle" || mode === "square";
  const rhomb = mode === "rhombus" || mode === "square";
  const diagCong = tol(m.AC, m.BD);
  const diagPerp = tol(m.diagAngle, 90);
  const allSides = tol(m.AB, m.BC);
  const bisectsAngle = tol(m.acHalf.withAB, m.acHalf.withAD);
  const title = `Parallelogram ABCD. Sides ${fmt(m.AB, 2)} and ${fmt(m.BC, 2)}; angles ${fmt(m.angleA, 1)} and ${fmt(m.angleB, 1)} degrees; diagonals ${fmt(m.AC, 2)} and ${fmt(m.BD, 2)} meet at their common midpoint.`;

  const keyNudge = (h: Handle, cur: Pt) => (dir: { x: number; y: number }, big: boolean) => move(h, [cur[0] + dir.x * (big ? 0.5 : 0.1), cur[1] + dir.y * (big ? 0.5 : 0.1)]);

  return (
    <Workbench
      figure={
        <Plot x={[-7, 7]} y={[-5, 5]} aspect={10 / 14} grid={false} axes={false} title={title}>
          <Poly pts={V} tone="accent" fillOpacity={0.1} width={2.5} />
          <Seg a={A} b={C} tone="muted" dashed width={1.75} />
          <Seg a={B} b={D} tone="muted" dashed width={1.75} />
          <TickMark a={A} b={B} n={1} />
          <TickMark a={D} b={C} n={1} />
          <TickMark a={B} b={C} n={rhomb ? 1 : 2} />
          <TickMark a={A} b={D} n={rhomb ? 1 : 2} />
          <TickMark a={A} b={M} n={1} tone="warning" at={0.5} />
          <TickMark a={M} b={C} n={1} tone="warning" at={0.5} />
          <TickMark a={B} b={M} n={2} tone="warning" at={0.5} />
          <TickMark a={M} b={D} n={2} tone="warning" at={0.5} />
          {V.map((v, i) => (
            <AngleMark
              key={i}
              vertex={v}
              from={V[(i + 3) % 4]!}
              to={V[(i + 1) % 4]!}
              radius={20}
              right={rect}
              tone={i % 2 === 0 ? "accent" : "success"}
              label={rect ? "" : `${texN([m.angleA, m.angleB, m.angleC, m.angleD][i]!, 0)}°`}
            />
          ))}
          {diagPerp && <AngleMark vertex={M} from={A} to={B} radius={11} right tone="secondary" fillOpacity={0.1} />}
          <Dot at={M} tone="warning" r={3.5} label="M" dx={8} dy={16} />
          <DragPoint at={A} tone="accent" label="A" dx={-20} dy={20} ariaLabel="Vertex A. Drag to move the whole parallelogram; arrow keys nudge it." valueText={`A at (${fmt(A[0], 2)}, ${fmt(A[1], 2)})`} onMove={(p) => move("A", p)} onKey={keyNudge("A", A)} />
          <DragPoint at={B} tone="accent" label="B" dx={10} dy={20} ariaLabel="Vertex B. Drag to change side AB; arrow keys nudge it." valueText={`B at (${fmt(B[0], 2)}, ${fmt(B[1], 2)})`} onMove={(p) => move("B", p)} onKey={keyNudge("B", B)} />
          <DragPoint at={D} tone="accent" label="D" dx={-20} dy={-10} ariaLabel="Vertex D. Drag to change side AD; arrow keys nudge it." valueText={`D at (${fmt(D[0], 2)}, ${fmt(D[1], 2)})`} onMove={(p) => move("D", p)} onKey={keyNudge("D", D)} />
          <Dot at={C} tone="secondary" r={4.5} label="C" dx={10} dy={-10} />
        </Plot>
      }
      controls={
        <ControlRow>
          <Segmented<ParaMode>
            ariaLabel="Extra constraint"
            className="flex-wrap"
            value={mode}
            onChange={choose}
            options={[
              { value: "parallelogram", label: "Parallelogram" },
              { value: "rectangle", label: "Rectangle" },
              { value: "rhombus", label: "Rhombus" },
              { value: "square", label: "Square" },
            ]}
          />
          <Button variant="ghost" size="sm" onClick={() => { setMode("parallelogram"); setS(DEFAULT_PARA); }}>
            <RotateCcw /> Reset
          </Button>
          <p className="basis-full text-[12px] text-muted">
            Drag A, B or D; C is always B + D − A, so the figure stays a parallelogram. Tick marks show congruent sides and half-diagonals; the extra constraints add the properties of special parallelograms.
          </p>
        </ControlRow>
      }
      readout={
        <>
          <ReadTitle>Every parallelogram</ReadTitle>
          <ReadList>
            <ReadRow label="AB,\ CD" value={`${texN(m.AB, 2)},\\ ${texN(m.CD, 2)}`} ok={tol(m.AB, m.CD)} />
            <ReadRow label="BC,\ DA" value={`${texN(m.BC, 2)},\\ ${texN(m.DA, 2)}`} ok={tol(m.BC, m.DA)} />
            <ReadRow label="\angle A,\ \angle C" value={`${d1(m.angleA)},\\ ${d1(m.angleC)}`} ok={tol(m.angleA, m.angleC)} />
            <ReadRow label="\angle B,\ \angle D" value={`${d1(m.angleB)},\\ ${d1(m.angleD)}`} ok={tol(m.angleB, m.angleD)} />
            <ReadRow label="\angle A+\angle B" value={d1(m.angleA + m.angleB)} ok={tol(m.angleA + m.angleB, 180)} />
            <ReadRow label="\angle B+\angle C" value={d1(m.angleB + m.angleC)} ok={tol(m.angleB + m.angleC, 180)} />
            <ReadRow label="AM,\ MC" value={`${texN(dist(A, M), 2)},\\ ${texN(dist(M, C), 2)}`} ok={tol(dist(A, M), dist(M, C))} />
            <ReadRow label="BM,\ MD" value={`${texN(dist(B, m.midBD), 2)},\\ ${texN(dist(m.midBD, D), 2)}`} ok={tol(dist(B, m.midBD), dist(m.midBD, D))} />
            <ReadRow label="\text{Midpoints of }AC,\ BD" value={`(${texN(M[0], 2)},\\ ${texN(M[1], 2)})`} ok={tol(M[0], m.midBD[0]) && tol(M[1], m.midBD[1])} />
          </ReadList>
          <h3 className="mb-2 mt-4 text-[13px] font-semibold text-fg">Special cases</h3>
          <ReadList>
            <ReadRow label="\text{Right angles (rectangle)}" value={yes(tol(m.angleA, 90))} ok={tol(m.angleA, 90)} />
            <ReadRow label="AC,\ BD\ \text{congruent}" value={`${texN(m.AC, 2)},\\ ${texN(m.BD, 2)}`} ok={diagCong} />
            <ReadRow label="\text{All sides }\cong\text{ (rhombus)}" value={yes(allSides)} ok={allSides} />
            <ReadRow label="AC\perp BD" value={d1(m.diagAngle)} ok={diagPerp} />
            <ReadRow label="AC\ \text{bisects }\angle A" value={`${d1(m.acHalf.withAB)},\\ ${d1(m.acHalf.withAD)}`} ok={bisectsAngle} />
          </ReadList>
          <Verdict ok={true}>
            {mode === "parallelogram" && "Opposite sides and angles are congruent, consecutive angles are supplementary, and the diagonals bisect each other. Nothing more is guaranteed."}
            {mode === "rectangle" && "A rectangle is a parallelogram with right angles. Extra property: the diagonals are congruent."}
            {mode === "rhombus" && "A rhombus is a parallelogram with four congruent sides. Extra properties: the diagonals are perpendicular and bisect the angles."}
            {mode === "square" && "A square is both: congruent diagonals, perpendicular diagonals, and each diagonal bisects a pair of right angles into two 45° angles."}
          </Verdict>
          <p className="mt-2 text-[12px] text-muted">
            Area: <Tex>{`ab\\sin\\theta = ${texN(m.area, 2)}`}</Tex>.
          </p>
        </>
      }
    />
  );
}

