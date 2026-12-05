"use client";

import { useCallback, useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Plot } from "../plot";
import { Tex } from "@/components/math/tex";
import { Segmented } from "@/components/ui/segmented";
import { Button } from "@/components/ui/button";
import { clamp } from "@/lib/utils";
import {
  circleFromCenterPoint,
  completeSquareSteps,
  expandSteps,
  generalTex,
  radiusTex,
  radiusValue,
  standardTex,
  toGeneral,
} from "@/lib/viz-math/geometry-circle";
import { Circ, ControlRow, DragPoint, ReadList, ReadRow, ReadTitle, Seg, Txt, Workbench, fmt, texN } from "@/lib/viz-math/geometry-kit";

const X_MAX = 10;
const Y_MAX = 7;
const START_C: [number, number] = [2, 1];
const START_P: [number, number] = [5, 5];

type Mode = "standard" | "complete";

const coord = (p: readonly [number, number]) => `(${fmt(p[0], 0)}, ${fmt(p[1], 0)})`;

export default function CircleEquationExplorer() {
  const [c, setC] = useState<[number, number]>(START_C);
  const [p, setP] = useState<[number, number]>(START_P);
  const [mode, setMode] = useState<Mode>("standard");

  const moveCenter = useCallback(
    (to: readonly [number, number]) => {
      const nx = Math.round(to[0]);
      const ny = Math.round(to[1]);
      // Translate the whole circle, keeping the radius: limit the shift so the point stays on the grid.
      let dx = clamp(nx, -X_MAX, X_MAX) - c[0];
      let dy = clamp(ny, -Y_MAX, Y_MAX) - c[1];
      dx = clamp(dx, -X_MAX - p[0], X_MAX - p[0]);
      dy = clamp(dy, -Y_MAX - p[1], Y_MAX - p[1]);
      setC([c[0] + dx, c[1] + dy]);
      setP([p[0] + dx, p[1] + dy]);
    },
    [c, p],
  );

  const movePoint = useCallback(
    (to: readonly [number, number]) => {
      let nx = clamp(Math.round(to[0]), -X_MAX, X_MAX);
      let ny = clamp(Math.round(to[1]), -Y_MAX, Y_MAX);
      if (nx === c[0] && ny === c[1]) {
        // radius 0 is not a circle: keep the point one unit away
        nx = c[0] + (c[0] < X_MAX ? 1 : -1);
        ny = c[1];
      }
      setP([nx, ny]);
    },
    [c],
  );

  const form = useMemo(() => circleFromCenterPoint(c, p), [c, p]);
  const general = useMemo(() => toGeneral(form), [form]);
  const rValue = radiusValue(form.r2);
  const rTex = radiusTex(form.r2);
  const rIsExact = Number.isInteger(rValue);
  const expand = useMemo(() => expandSteps(form), [form]);
  const complete = useMemo(() => completeSquareSteps(general), [general]);

  const title = `Circle with center ${coord(c)} and radius ${fmt(rValue, 2)}, through the point ${coord(p)}. Equation: (x ${c[0] >= 0 ? "−" : "+"} ${Math.abs(c[0])})² + (y ${c[1] >= 0 ? "−" : "+"} ${Math.abs(c[1])})² = ${form.r2.toString()}.`;

  return (
    <div className="space-y-4">
      <Workbench
        figure={
          <Plot x={[-X_MAX, X_MAX]} y={[-7.5, 7.5]} aspect={0.75} step={1} labelEvery={[2, 2]} xLabel="x" yLabel="y" title={title}>
            <Circ c={c} r={rValue} tone="accent" width={2.5} fillOpacity={0.07} />
            <Seg a={c} b={p} tone="secondary" dashed width={1.75} />
            <Txt at={[(c[0] + p[0]) / 2, (c[1] + p[1]) / 2]} dy={-7} tone="secondary" italic>
              r
            </Txt>
            <DragPoint at={c} tone="accent" label={coord(c)} ariaLabel="Circle center. Drag or use arrow keys to move the whole circle." keyStep={1} onMove={moveCenter} valueText={`center ${coord(c)}`} />
            <DragPoint
              at={p}
              tone="secondary"
              label={coord(p)}
              ariaLabel="Point on the circle. Drag or use arrow keys to change the radius."
              keyStep={1}
              onMove={movePoint}
              valueText={`point ${coord(p)}, radius ${fmt(rValue, 2)}`}
            />
          </Plot>
        }
        controls={
          <ControlRow>
            <Segmented<Mode>
              ariaLabel="Equation view"
              value={mode}
              onChange={setMode}
              options={[
                { value: "standard", label: "Standard to general" },
                { value: "complete", label: "Complete the square" },
              ]}
            />
            <Button variant="ghost" size="sm" onClick={() => { setC(START_C); setP(START_P); }}>
              <RotateCcw /> Reset
            </Button>
            <p className="text-[12px] text-muted">Drag the center to move the circle, drag the other point to resize it. Arrow keys move a focused point one unit.</p>
          </ControlRow>
        }
        readout={
          <>
            <ReadTitle>Circle</ReadTitle>
            <ReadList>
              <ReadRow label="\text{Center }(h,k)" value={`(${texN(c[0], 0)},\\ ${texN(c[1], 0)})`} />
              <ReadRow label="\text{Point on circle}" value={`(${texN(p[0], 0)},\\ ${texN(p[1], 0)})`} />
              <ReadRow label="r^2 = (x-h)^2+(y-k)^2" value={`${form.r2.toTex()}`} />
              <ReadRow label="\text{Radius } r" value={rIsExact ? rTex : `${rTex} \\approx ${texN(rValue, 3)}`} />
            </ReadList>
            <h3 className="mb-1.5 mt-4 text-[13px] font-semibold text-fg">Standard form</h3>
            <Tex display>{standardTex(form)}</Tex>
            <h3 className="mb-1.5 mt-3 text-[13px] font-semibold text-fg">General form</h3>
            <Tex display>{generalTex(general)}</Tex>
            <p className="mt-2 text-[12px] text-muted">
              Check: <Tex>{`\\left(${texN(p[0] - c[0], 0)}\\right)^2 + \\left(${texN(p[1] - c[1], 0)}\\right)^2 = ${form.r2.toTex()}`}</Tex>
            </p>
          </>
        }
      />
      <section aria-label={mode === "standard" ? "Expanding the standard form" : "Completing the square"} className="rounded-lg border border-border bg-surface p-4">
        <h3 className="mb-3 text-sm font-semibold text-fg">{mode === "standard" ? "Expand to the general form" : "Complete the square to recover the circle"}</h3>
        <ol className="m-0 grid list-none gap-3 p-0">
          {(mode === "standard" ? expand : complete.steps).map((s, i) => (
            <li key={i} className="grid gap-1 @lg:grid-cols-[1.5rem_minmax(0,1fr)]">
              <span className="text-[12px] tabular-nums text-faint">{i + 1}</span>
              <div className="min-w-0">
                <p className="mb-0.5 text-[13px] text-fg-2">{s.title}</p>
                <Tex display className="text-[15px]">{s.tex}</Tex>
              </div>
            </li>
          ))}
        </ol>
        {mode === "complete" && (
          <p className="mt-3 text-[13px] text-fg-2">
            Center <Tex>{`\\left(${complete.circle.h.toTex()},\\ ${complete.circle.k.toTex()}\\right)`}</Tex>, radius{" "}
            <Tex>{`r = \\sqrt{${complete.circle.r2.toTex()}} = ${rTex}`}</Tex>. The constant added to each side is{" "}
            <Tex>{`\\left(\\tfrac{D}{2}\\right)^2 = ${complete.circle.h.mul(complete.circle.h).toTex()}`}</Tex> for x and{" "}
            <Tex>{`\\left(\\tfrac{E}{2}\\right)^2 = ${complete.circle.k.mul(complete.circle.k).toTex()}`}</Tex> for y.
          </p>
        )}
      </section>
    </div>
  );
}
