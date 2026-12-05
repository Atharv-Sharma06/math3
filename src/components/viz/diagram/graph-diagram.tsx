"use client";

import { Fragment } from "react";
import type { Diagram, GraphCurve } from "@/lib/questions/types";
import { FnCurve, HLine, ParamCurve, Plot, PlotPoint, Polyline, Segment, VLine, compileFn, usePlot } from "../plot";

type GraphDiagramSpec = Extract<Diagram, { type: "graph" }>;

function EndpointDots({ expr, domain, left, right, tone }: { expr: string; domain: [number, number]; left?: boolean; right?: boolean; tone?: GraphCurve["tone"] }) {
  const f = compileFn(expr);
  const out = [];
  if (left !== undefined) out.push(<PlotPoint key="l" x={domain[0]} y={f(domain[0])} open={!left} tone={tone ?? "default"} r={4.5} />);
  if (right !== undefined) out.push(<PlotPoint key="r" x={domain[1]} y={f(domain[1])} open={!right} tone={tone ?? "default"} r={4.5} />);
  return <>{out}</>;
}

function CurveLabel({ expr, label, domain }: { expr: string; label: string; domain?: [number, number] }) {
  const ctx = usePlot();
  const f = compileFn(expr);
  // Place the label near the right end of the visible curve.
  const a = Math.max(domain?.[0] ?? ctx.xMin, ctx.xMin);
  const b = Math.min(domain?.[1] ?? ctx.xMax, ctx.xMax);
  for (let t = 0.92; t > 0.3; t -= 0.04) {
    const x = a + (b - a) * t;
    const y = f(x);
    if (Number.isFinite(y) && y > ctx.yMin + 0.5 && y < ctx.yMax - 0.5) {
      return (
        <text
          x={ctx.sx(x)}
          y={ctx.sy(y) - 10}
          fontSize={13}
          textAnchor="middle"
          fill="var(--fg-2)"
          fontStyle="italic"
          fontFamily="var(--font-serif)"
          paintOrder="stroke"
          stroke="var(--surface)"
          strokeWidth={4}
        >
          {label}
        </text>
      );
    }
  }
  return null;
}

function Curve({ c }: { c: GraphCurve }) {
  switch (c.kind) {
    case "fn":
      return (
        <>
          <FnCurve f={compileFn(c.expr)} domain={c.domain} tone={c.tone} dashed={c.dashed} />
          {c.endpoints && c.domain && <EndpointDots expr={c.expr} domain={c.domain} left={c.endpoints.left} right={c.endpoints.right} tone={c.tone} />}
          {c.label && <CurveLabel expr={c.expr} label={c.label} domain={c.domain} />}
        </>
      );
    case "piecewise":
      return (
        <>
          {c.pieces.map((p, i) => (
            <Fragment key={i}>
              <FnCurve f={compileFn(p.expr)} domain={p.domain} tone={c.tone} />
              <EndpointDots expr={p.expr} domain={p.domain} left={Number.isFinite(p.domain[0]) ? (p.leftClosed ?? true) : undefined} right={Number.isFinite(p.domain[1]) ? (p.rightClosed ?? true) : undefined} tone={c.tone} />
            </Fragment>
          ))}
        </>
      );
    case "parametric":
      return <ParamCurve x={compileFn(c.x, "t")} y={compileFn(c.y, "t")} t={c.t} tone={c.tone} dashed={c.dashed} />;
    case "segment":
      return <Segment from={c.from} to={c.to} tone={c.tone} dashed={c.dashed} arrow={c.arrow} />;
    case "polyline":
      return <Polyline points={c.points} tone={c.tone} dashed={c.dashed} closed={c.closed} />;
  }
}

export function GraphDiagram({ d }: { d: GraphDiagramSpec }) {
  const finite = (v: number) => (Number.isFinite(v) ? v : undefined);
  return (
    <Plot x={d.x} y={d.y} step={d.step} xTicks={d.xTicks === "pi" ? "pi" : "default"} xLabel={d.xLabel ?? "x"} yLabel={d.yLabel ?? "y"} title={d.caption?.replace(/\$/g, "")}>
      {d.vlines?.map((v, i) => <VLine key={`v${i}`} x={v.x} tone={v.tone} label={v.label} />)}
      {d.hlines?.map((h, i) => <HLine key={`h${i}`} y={h.y} tone={h.tone} label={h.label} />)}
      {d.curves?.map((c, i) => <Curve key={i} c={c} />)}
      {d.points?.map((p, i) =>
        finite(p.x) !== undefined && finite(p.y) !== undefined ? (
          <PlotPoint key={`p${i}`} x={p.x} y={p.y} label={p.label} open={p.open} tone={p.tone ?? "secondary"} r={4.5} />
        ) : null,
      )}
    </Plot>
  );
}
