"use client";

import { useCallback, useMemo, useState } from "react";
import { Play, Square } from "lucide-react";
import { HLine, ParamCurve, Plot, PlotPoint, VLine } from "../plot";
import { Tex } from "@/components/math/tex";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label, Select } from "@/components/ui/input";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { num } from "@/lib/math/tex";
import { RELATIONS, RELATION_IDS, hits, snap, verdict, type RelationId, type TestDirection } from "@/lib/viz-math/functions-relations";
import { useReducedMotion } from "../use-reduced-motion";
import { Controls, Figure, Readout, VizLayout, useSweep } from "./fn-kit";

const R: [number, number] = [-6, 6];
const clamp = (v: number) => Math.max(-5.5, Math.min(5.5, v));

/** Props: { test?: 'vertical' | 'horizontal' } */
export default function VerticalLineTest({ test: initialTest = "vertical" }: { test?: TestDirection }) {
  const [dir, setDir] = useState<TestDirection>(initialTest);
  const [id, setId] = useState<RelationId>("parabola");
  const [c, setC] = useState(0);
  const reduced = useReducedMotion();
  const rel = RELATIONS[id];

  const setSnapped = useCallback((v: number) => setC(snap(clamp(v), 0.5)), []);
  const sweep = useSweep((v) => setC(snap(v, 0.5)), -5, 5, 6000);

  const v = useMemo(() => verdict(rel, R), [rel]);
  const pts = useMemo(() => hits(rel, dir, c), [rel, dir, c]);
  const count = pts.length;
  const coordName = dir === "vertical" ? "x" : "y";

  const title = `${rel.label}. The ${dir} line ${coordName} = ${num(c)} meets the graph ${count} time${count === 1 ? "" : "s"}. ${v.isFunction ? "The relation is a function" : "The relation is not a function"}${v.isFunction ? (v.oneToOne ? " and is one-to-one." : " but is not one-to-one.") : "."}`;

  const figure = (
    <Figure>
      <Plot x={R} y={R} step={1} labelEvery={1} xLabel="x" yLabel="y" title={title}>
        {rel.curves.map((cv, i) => (
          <ParamCurve key={i} x={cv.x} y={cv.y} t={cv.t} tone="default" width={2.75} samples={500} />
        ))}
        {rel.points?.map((p, i) => <PlotPoint key={`pt${i}`} x={p[0]} y={p[1]} tone="default" r={4.5} />)}
        {dir === "vertical" ? <VLine x={c} tone="warning" dashed={false} /> : <HLine y={c} tone="warning" dashed={false} />}
        {pts.map((p, i) => (
          <PlotPoint
            key={`h${i}`}
            x={p[0]}
            y={p[1]}
            tone={count > 1 ? "danger" : "success"}
            r={6}
            label={`(${num(Math.round(p[0] * 100) / 100)}, ${num(Math.round(p[1] * 100) / 100)})`}
            dx={10}
            dy={-10}
          />
        ))}
        <PlotPoint
          x={dir === "vertical" ? c : -5.2}
          y={dir === "vertical" ? -5.2 : c}
          tone="warning"
          r={7}
          draggable
          keyStep={0.5}
          ariaLabel={`${dir === "vertical" ? "Vertical" : "Horizontal"} test line at ${coordName} equals ${num(c)}. Use arrow keys to move it.`}
          onDrag={(p) => setSnapped(dir === "vertical" ? p.x : p.y)}
        />
      </Plot>
    </Figure>
  );

  const side = (
    <Controls title="Controls">
      <div className="grid gap-1">
        <Label htmlFor="vlt-rel">Relation</Label>
        <Select
          id="vlt-rel"
          value={id}
          onChange={(e) => {
            sweep.stop();
            setId(e.target.value as RelationId);
          }}
        >
          {RELATION_IDS.map((rid) => (
            <option key={rid} value={rid}>
              {RELATIONS[rid].label}
            </option>
          ))}
        </Select>
      </div>
      <Segmented
        value={dir}
        onChange={setDir}
        ariaLabel="Test direction"
        options={[
          { value: "vertical", label: "Vertical line test" },
          { value: "horizontal", label: "Horizontal line test" },
        ]}
      />
      <Slider label={`Line position $${coordName} =$`} value={c} onChange={(x) => setSnapped(x)} min={-5.5} max={5.5} step={0.5} display={`$${num(c)}$`} />
      {!reduced && (
        <Button variant="subtle" size="sm" className="justify-self-start" onClick={sweep.running ? sweep.stop : sweep.start}>
          {sweep.running ? <Square /> : <Play />} {sweep.running ? "Stop sweep" : "Sweep the line across"}
        </Button>
      )}
    </Controls>
  );

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={side} />
      <Readout label="Line test readout" className="grid gap-2">
        <div>
          <Tex>{rel.tex}</Tex>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span>
            The {dir} line <Tex>{`${coordName} = ${num(c)}`}</Tex> meets the graph{" "}
            <strong>
              {count} time{count === 1 ? "" : "s"}
            </strong>
            .
          </span>
          <Badge tone={count > 1 ? "danger" : count === 1 ? "success" : "neutral"}>{count === 0 ? "No intersection" : count === 1 ? "One point" : `${count} points`}</Badge>
        </div>
        <div className="grid gap-1 @lg:grid-cols-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] text-muted">Is it a function?</span>
            <Badge tone={v.isFunction ? "success" : "danger"}>{v.isFunction ? "Yes" : "No"}</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] text-muted">Is it one-to-one?</span>
            <Badge tone={v.oneToOne ? "success" : "danger"}>{v.oneToOne ? "Yes" : "No"}</Badge>
          </div>
        </div>
        <p className="text-fg-2">
          {!v.isFunction && v.verticalWitness ? (
            <>
              Not a function: the vertical line <Tex>{`x = ${num(Math.round(v.verticalWitness.x * 100) / 100)}`}</Tex> hits it at{" "}
              {v.verticalWitness.ys.length} points, so that input has {v.verticalWitness.ys.length} outputs. Not a function means it cannot be a one-to-one function either.
            </>
          ) : v.horizontalWitness ? (
            <>
              It is a function (every vertical line hits it at most once), but it is not one-to-one: the horizontal line{" "}
              <Tex>{`y = ${num(Math.round(v.horizontalWitness.y * 100) / 100)}`}</Tex> hits it {v.horizontalWitness.xs.length} times, so two inputs share one output.
            </>
          ) : (
            <>Every vertical and every horizontal line hits it at most once: it is a one-to-one function, so its inverse is also a function.</>
          )}
        </p>
      </Readout>
    </div>
  );
}
