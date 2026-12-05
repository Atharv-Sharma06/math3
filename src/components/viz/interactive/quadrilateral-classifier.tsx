"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Plot, usePlot } from "../plot";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { clamp } from "@/lib/utils";
import {
  KIND_LABEL,
  QUAD_PRESETS,
  allNames,
  analyzeQuad,
  slopeTex,
  sqrtTex,
  type IPt,
  type Quad,
  type QuadAnalysis,
} from "@/lib/viz-math/geometry-quad";
import { AngleMark, ControlRow, Dot, DragPoint, Field, Poly, ReadList, ReadRow, ReadTitle, Workbench, fmt, selectClass } from "@/lib/viz-math/geometry-kit";
import { TONE_STROKE } from "../plot";

const NAMES = ["A", "B", "C", "D"] as const;
const X_LIM = 6;
const Y_LIM = 4;
const START: Quad = QUAD_PRESETS.find((p) => p.id === "parallelogram")!.pts;

const ptTex = (p: IPt) => `(${p[0]},\\ ${p[1]})`;

/** Congruence ticks and parallel chevrons drawn on the sides. */
function SideMarks({ a }: { a: QuadAnalysis }) {
  const ctx = usePlot();
  const color = TONE_STROKE.secondary;
  const out: React.ReactNode[] = [];
  // Congruence ticks: one group per distinct length shared by 2+ sides
  const groups = new Map<number, number[]>();
  a.sides.forEach((s, i) => groups.set(s.len2, [...(groups.get(s.len2) ?? []), i]));
  let tickCount = 0;
  for (const idx of groups.values()) {
    if (idx.length < 2) continue;
    tickCount += 1;
    for (const i of idx) {
      const s = a.sides[i]!;
      const mx = ctx.sx((s.from[0] + s.to[0]) / 2);
      const my = ctx.sy((s.from[1] + s.to[1]) / 2);
      const dx = ctx.sx(s.to[0]) - ctx.sx(s.from[0]);
      const dy = ctx.sy(s.to[1]) - ctx.sy(s.from[1]);
      const l = Math.hypot(dx, dy) || 1;
      const ux = dx / l, uy = dy / l;
      for (let t = 0; t < tickCount; t++) {
        const o = (t - (tickCount - 1) / 2) * 5;
        const cx = mx + ux * o, cy = my + uy * o;
        out.push(<line key={`t${i}-${t}`} x1={cx - uy * 6} y1={cy + ux * 6} x2={cx + uy * 6} y2={cy - ux * 6} stroke={color} strokeWidth={2} strokeLinecap="round" />);
      }
    }
  }
  // Parallel chevrons: one chevron for AB∥CD, two for BC∥DA
  const chev = (i: number, n: number, key: string) => {
    const s = a.sides[i]!;
    const mx = ctx.sx((s.from[0] + s.to[0]) / 2);
    const my = ctx.sy((s.from[1] + s.to[1]) / 2);
    const dx = ctx.sx(s.to[0]) - ctx.sx(s.from[0]);
    const dy = ctx.sy(s.to[1]) - ctx.sy(s.from[1]);
    const l = Math.hypot(dx, dy) || 1;
    const ux = dx / l, uy = dy / l;
    for (let t = 0; t < n; t++) {
      const o = (t - (n - 1) / 2) * 7;
      // chevron centred beside the side so it never collides with the congruence ticks
      const cx = mx + ux * o - uy * 11;
      const cy = my + uy * o + ux * 11;
      const p1 = `${cx - ux * 4 - uy * 4},${cy - uy * 4 + ux * 4}`;
      const p2 = `${cx + ux * 2},${cy + uy * 2}`;
      const p3 = `${cx - ux * 4 + uy * 4},${cy - uy * 4 - ux * 4}`;
      out.push(<polyline key={`${key}${t}`} points={`${p1} ${p2} ${p3}`} fill="none" stroke="var(--accent)" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />);
    }
  };
  if (a.facts.abParallelCd) {
    chev(0, 1, "pa");
    chev(2, 1, "pc");
  }
  if (a.facts.bcParallelDa) {
    chev(1, 2, "pb");
    chev(3, 2, "pd");
  }
  return <g>{out}</g>;
}

export default function QuadrilateralClassifier() {
  const [pts, setPts] = useState<Quad>(START);
  const a = useMemo(() => analyzeQuad(pts), [pts]);
  const valid = a.kind !== "invalid";

  const move = (i: number, to: readonly [number, number]) => {
    const x = clamp(Math.round(to[0]), -X_LIM, X_LIM);
    const y = clamp(Math.round(to[1]), -Y_LIM, Y_LIM);
    setPts((q) => q.map((p, k) => (k === i ? ([x, y] as IPt) : p)) as unknown as Quad);
  };

  const rightAt = valid
    ? pts.map((_, i) => {
        const s0 = a.sides[(i + 3) % 4]!;
        const s1 = a.sides[i]!;
        return s0.dx * s1.dx + s0.dy * s1.dy === 0;
      })
    : [];
  const names = allNames(a);
  const f = a.facts;
  const title = `Quadrilateral ABCD with vertices ${pts.map((p, i) => `${NAMES[i]} (${p[0]}, ${p[1]})`).join(", ")}. Classified as ${KIND_LABEL[a.kind].toLowerCase()}.`;

  return (
    <div className="space-y-4">
      <Workbench
        figure={
          <Plot x={[-7, 7]} y={[-5, 5]} aspect={10 / 14} step={1} labelEvery={[2, 2]} xLabel="x" yLabel="y" title={title}>
            {valid && <Poly pts={pts} tone="accent" fillOpacity={0.1} width={2.5} />}
            {!valid && <Poly pts={pts} tone="danger" fillOpacity={0} width={2} dashed />}
            {valid && (
              <>
                <DiagLines a={a} />
                <SideMarks a={a} />
                {pts.map((p, i) =>
                  rightAt[i] ? (
                    <AngleMark key={i} vertex={p} from={pts[(i + 3) % 4]!} to={pts[(i + 1) % 4]!} radius={12} right tone="secondary" fillOpacity={0.08} />
                  ) : null,
                )}
                <Dot at={[a.midpoints[0][0].toNumber(), a.midpoints[0][1].toNumber()]} tone="warning" r={3.2} />
                {!f.diagonalsBisect && <Dot at={[a.midpoints[1][0].toNumber(), a.midpoints[1][1].toNumber()]} tone="warning" r={3.2} hollow />}
              </>
            )}
            {pts.map((p, i) => (
              <DragPoint
                key={i}
                at={p}
                tone="accent"
                label={`${NAMES[i]} (${fmt(p[0], 0)}, ${fmt(p[1], 0)})`}
                dx={i === 1 || i === 2 ? 10 : -64}
                dy={i === 2 || i === 3 ? -12 : 20}
                keyStep={1}
                ariaLabel={`Vertex ${NAMES[i]}. Drag or use arrow keys to move one unit.`}
                valueText={`${NAMES[i]} at (${p[0]}, ${p[1]})`}
                onMove={(to) => move(i, to)}
              />
            ))}
          </Plot>
        }
        controls={
          <ControlRow>
            <Field label="Load an example">
              <select
                className={selectClass}
                aria-label="Load an example quadrilateral"
                value=""
                onChange={(e) => {
                  const p = QUAD_PRESETS.find((x) => x.id === e.target.value);
                  if (p) setPts(p.pts);
                }}
              >
                <option value="">Choose a shape…</option>
                {QUAD_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </Field>
            <Button variant="ghost" size="sm" onClick={() => setPts(START)}>
              <RotateCcw /> Reset
            </Button>
            <p className="basis-full text-[12px] text-muted">Vertices snap to whole numbers so slopes and lengths stay exact. Keep A, B, C, D in order around the figure.</p>
          </ControlRow>
        }
        readout={
          <>
            <ReadTitle>Classification</ReadTitle>
            <div className="mb-2 flex flex-wrap items-center gap-1.5">
              <Badge tone={valid ? "accent" : "danger"}>{KIND_LABEL[a.kind]}</Badge>
              {names.length > 1 && <span className="text-[12px] text-muted">also: {names.slice(1).join(", ")}</span>}
            </div>
            {valid ? (
              <div className="space-y-1.5 text-[13px] leading-snug text-fg-2">
                {a.reasons.map((r, i) => (
                  <MathText key={i}>{r}</MathText>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-danger">{a.invalidReason}</p>
            )}
            {valid && (
              <ReadList>
                <ReadRow label="\text{Perimeter}" value={fmt(a.perimeter, 2)} />
                <ReadRow label="\text{Area}" value={fmt(a.area, 2)} />
              </ReadList>
            )}
          </>
        }
      />
      {valid && (
        <div className="grid gap-4 @2xl:grid-cols-2">
          <section aria-label="Sides" className="rounded-lg border border-border bg-surface p-3.5 text-[13px]">
            <ReadTitle>Sides: slope and length</ReadTitle>
            <ReadList>
              {a.sides.map((s) => (
                <ReadRow
                  key={s.name}
                  label={`\\overline{${s.name}}\\ ${ptTex(s.from)}\\to${ptTex(s.to)}`}
                  value={`m=${slopeTex(s.slope)},\\ d=${sqrtTex(s.len2)}`}
                />
              ))}
            </ReadList>
            <p className="mt-2 text-[12px] text-muted">
              Slope <Tex>{`m=\\dfrac{y_2-y_1}{x_2-x_1}`}</Tex>, distance <Tex>{`d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`}</Tex>.
            </p>
          </section>
          <section aria-label="Diagonals and tests" className="rounded-lg border border-border bg-surface p-3.5 text-[13px]">
            <ReadTitle>Diagonals and tests</ReadTitle>
            <ReadList>
              <ReadRow
                label={"\\overline{AC}"}
                value={`d=${sqrtTex(a.diagonals[0].len2)},\\ \\text{mid }\\left(${a.midpoints[0][0].toTex()},\\ ${a.midpoints[0][1].toTex()}\\right)`}
              />
              <ReadRow
                label={"\\overline{BD}"}
                value={`d=${sqrtTex(a.diagonals[1].len2)},\\ \\text{mid }\\left(${a.midpoints[1][0].toTex()},\\ ${a.midpoints[1][1].toTex()}\\right)`}
              />
              <ReadRow label="\overline{AB}\parallel\overline{CD}" value={f.abParallelCd ? "\\text{yes}" : "\\text{no}"} ok={f.abParallelCd} />
              <ReadRow label="\overline{BC}\parallel\overline{DA}" value={f.bcParallelDa ? "\\text{yes}" : "\\text{no}"} ok={f.bcParallelDa} />
              <ReadRow label="\text{Opposite sides }\cong" value={f.oppositeSidesCongruent ? "\\text{yes}" : "\\text{no}"} ok={f.oppositeSidesCongruent} />
              <ReadRow label="\text{All sides }\cong" value={f.allSidesCongruent ? "\\text{yes}" : "\\text{no}"} ok={f.allSidesCongruent} />
              <ReadRow label="\text{Right angles}" value={f.rightAngles ? "\\text{yes}" : "\\text{no}"} ok={f.rightAngles} />
              <ReadRow label="\text{Diagonals bisect each other}" value={f.diagonalsBisect ? "\\text{yes}" : "\\text{no}"} ok={f.diagonalsBisect} />
              <ReadRow label="\text{Diagonals }\cong" value={f.diagonalsCongruent ? "\\text{yes}" : "\\text{no}"} ok={f.diagonalsCongruent} />
              <ReadRow label="\text{Diagonals }\perp" value={f.diagonalsPerpendicular ? "\\text{yes}" : "\\text{no}"} ok={f.diagonalsPerpendicular} />
            </ReadList>
            <p className="mt-2 text-[12px] text-muted">
              Course definitions: a trapezoid has exactly one pair of parallel sides; a kite has two pairs of adjacent congruent sides and no congruent opposite sides.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}

function DiagLines({ a }: { a: QuadAnalysis }) {
  const ctx = usePlot();
  return (
    <g stroke="var(--faint)" strokeWidth={1.5} strokeDasharray="6 5">
      {a.diagonals.map((d) => (
        <line key={d.name} x1={ctx.sx(d.from[0])} y1={ctx.sy(d.from[1])} x2={ctx.sx(d.to[0])} y2={ctx.sy(d.to[1])} />
      ))}
    </g>
  );
}
