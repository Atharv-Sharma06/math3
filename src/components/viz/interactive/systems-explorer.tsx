"use client";

import { useMemo, useState } from "react";
import { FnCurve, Plot, PlotPoint, VLine } from "../plot";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { num } from "@/lib/math/tex";
import {
  checkPoint,
  isDegenerate,
  isVertical,
  lineFromSlopeIntercept,
  lineFromStandard,
  lineTex,
  lineY,
  quadraticTex,
  slopeInterceptTex,
  slopeLineTex,
  solveLineQuadratic,
  solveLinear,
  type Line,
} from "@/lib/viz-math/functions-systems";
import { Controls, Figure, Readout, VizLayout } from "./fn-kit";

type Mode = "linear" | "linear-quadratic";
type Form = "slope" | "standard";

const X: [number, number] = [-10, 10];
const Y: [number, number] = [-8, 8];

function LineCurve({ line, tone }: { line: Line; tone: "accent" | "secondary" }) {
  if (isDegenerate(line)) return null;
  if (isVertical(line)) return <VLine x={line.C.div(line.A).toNumber()} tone={tone} dashed={false} />;
  return <FnCurve f={(x) => lineY(line, x)} tone={tone} width={2.75} />;
}

/** Props: { mode?: 'linear' | 'linear-quadratic' } */
export default function SystemsExplorer({ mode: initialMode = "linear" }: { mode?: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [form, setForm] = useState<Form>("slope");
  // slope-intercept lines
  const [m1, setM1] = useState(1);
  const [b1, setB1] = useState(-1);
  const [m2, setM2] = useState(-0.5);
  const [b2, setB2] = useState(4);
  // standard-form lines
  const [s1, setS1] = useState({ A: 1, B: -1, C: 1 });
  const [s2, setS2] = useState({ A: 1, B: 2, C: 8 });
  // quadratic + line
  const [q, setQ] = useState({ a: 1, b: 0, c: -3 });
  const [l, setL] = useState({ m: 1, n: -1 });

  const line1 = useMemo(() => (form === "slope" ? lineFromSlopeIntercept(m1, b1) : lineFromStandard(s1.A, s1.B, s1.C)), [form, m1, b1, s1]);
  const line2 = useMemo(() => (form === "slope" ? lineFromSlopeIntercept(m2, b2) : lineFromStandard(s2.A, s2.B, s2.C)), [form, m2, b2, s2]);
  const lin = useMemo(() => solveLinear(line1, line2), [line1, line2]);
  const ql = useMemo(() => solveLineQuadratic(q, l), [q, l]);

  const qf = useMemo(() => (x: number) => q.a * x * x + q.b * x + q.c, [q]);
  const lf = useMemo(() => (x: number) => l.m * x + l.n, [l]);

  let title: string;
  if (mode === "linear") {
    title =
      lin.kind === "one"
        ? `Two lines intersecting at (${lin.x.toString()}, ${lin.y.toString()}).`
        : lin.kind === "none"
          ? "Two parallel lines that never meet: no solution."
          : lin.kind === "infinite"
            ? "Two equations that graph the same line: infinitely many solutions."
            : "A line is not valid because both coefficients are zero.";
  } else {
    title = `A parabola and a line with ${ql.count === "infinite" ? "infinitely many" : ql.count} intersection point${ql.count === 1 ? "" : "s"}.`;
  }

  const figure = (
    <Figure>
      <Plot x={X} y={Y} step={2} labelEvery={1} xLabel="x" yLabel="y" title={title}>
        {mode === "linear" ? (
          <>
            <LineCurve line={line1} tone="accent" />
            <LineCurve line={line2} tone="secondary" />
            {lin.kind === "one" && (
              <PlotPoint x={lin.x.toNumber()} y={lin.y.toNumber()} tone="success" r={6} label={`(${lin.x.toString()}, ${lin.y.toString()})`} />
            )}
          </>
        ) : (
          <>
            <FnCurve f={qf} tone="accent" width={2.75} />
            <FnCurve f={lf} tone="secondary" width={2.75} />
            {ql.points.map((p, i) => (
              <PlotPoint
                key={i}
                x={p.x}
                y={p.y}
                tone="success"
                r={6}
                label={p.exact ? `(${p.exact.x.toString()}, ${p.exact.y.toString()})` : `(${Math.round(p.x * 100) / 100}, ${Math.round(p.y * 100) / 100})`}
                dy={i === 0 ? -12 : 20}
              />
            ))}
          </>
        )}
      </Plot>
    </Figure>
  );

  const side = (
    <Controls title="Controls">
      <Segmented
        value={mode}
        onChange={setMode}
        ariaLabel="System type"
        options={[
          { value: "linear", label: "Line and line" },
          { value: "linear-quadratic", label: "Line and parabola" },
        ]}
      />
      {mode === "linear" ? (
        <>
          <Segmented
            value={form}
            onChange={setForm}
            ariaLabel="Equation form"
            size="sm"
            options={[
              { value: "slope", label: "Slope-intercept" },
              { value: "standard", label: "Standard form" },
            ]}
          />
          {form === "slope" ? (
            <>
              <Slider label="Line 1 slope $m_1$" value={m1} onChange={setM1} min={-5} max={5} step={0.5} display={`$${num(m1)}$`} />
              <Slider label="Line 1 intercept $b_1$" value={b1} onChange={setB1} min={-8} max={8} step={0.5} display={`$${num(b1)}$`} />
              <Slider label="Line 2 slope $m_2$" value={m2} onChange={setM2} min={-5} max={5} step={0.5} display={`$${num(m2)}$`} />
              <Slider label="Line 2 intercept $b_2$" value={b2} onChange={setB2} min={-8} max={8} step={0.5} display={`$${num(b2)}$`} />
            </>
          ) : (
            <>
              <Slider label="Line 1: $A_1$" value={s1.A} onChange={(v) => setS1({ ...s1, A: v })} min={-6} max={6} step={1} display={`$${s1.A}$`} />
              <Slider label="Line 1: $B_1$" value={s1.B} onChange={(v) => setS1({ ...s1, B: v })} min={-6} max={6} step={1} display={`$${s1.B}$`} />
              <Slider label="Line 1: $C_1$" value={s1.C} onChange={(v) => setS1({ ...s1, C: v })} min={-12} max={12} step={1} display={`$${s1.C}$`} />
              <Slider label="Line 2: $A_2$" value={s2.A} onChange={(v) => setS2({ ...s2, A: v })} min={-6} max={6} step={1} display={`$${s2.A}$`} />
              <Slider label="Line 2: $B_2$" value={s2.B} onChange={(v) => setS2({ ...s2, B: v })} min={-6} max={6} step={1} display={`$${s2.B}$`} />
              <Slider label="Line 2: $C_2$" value={s2.C} onChange={(v) => setS2({ ...s2, C: v })} min={-12} max={12} step={1} display={`$${s2.C}$`} />
            </>
          )}
        </>
      ) : (
        <>
          <Slider label="Parabola $a$" value={q.a} onChange={(v) => setQ({ ...q, a: v })} min={-3} max={3} step={0.5} display={`$${num(q.a)}$`} />
          <Slider label="Parabola $b$" value={q.b} onChange={(v) => setQ({ ...q, b: v })} min={-6} max={6} step={0.5} display={`$${num(q.b)}$`} />
          <Slider label="Parabola $c$" value={q.c} onChange={(v) => setQ({ ...q, c: v })} min={-6} max={6} step={0.5} display={`$${num(q.c)}$`} />
          <Slider label="Line slope $m$" value={l.m} onChange={(v) => setL({ ...l, m: v })} min={-5} max={5} step={0.5} display={`$${num(l.m)}$`} />
          <Slider label="Line intercept $n$" value={l.n} onChange={(v) => setL({ ...l, n: v })} min={-6} max={6} step={0.5} display={`$${num(l.n)}$`} />
        </>
      )}
    </Controls>
  );

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={side} />
      <Readout label="System readout" className="grid gap-2">
        {mode === "linear" ? (
          <LinearReadout line1={line1} line2={line2} result={lin} />
        ) : (
          <QuadReadout q={q} l={l} r={ql} />
        )}
      </Readout>
    </div>
  );
}

function LinearReadout({ line1, line2, result }: { line1: Line; line2: Line; result: ReturnType<typeof solveLinear> }) {
  return (
    <>
      <div className="grid gap-1 @lg:grid-cols-2">
        <div>
          <span className="text-[13px] text-muted">Line 1 </span>
          <Tex>{isDegenerate(line1) ? "0 = " + line1.C.toTex() : lineTex(line1)}</Tex>
          {!isDegenerate(line1) && (
            <span className="text-muted">
              {" "}
              (<Tex>{slopeInterceptTex(line1)}</Tex>)
            </span>
          )}
        </div>
        <div>
          <span className="text-[13px] text-muted">Line 2 </span>
          <Tex>{isDegenerate(line2) ? "0 = " + line2.C.toTex() : lineTex(line2)}</Tex>
          {!isDegenerate(line2) && (
            <span className="text-muted">
              {" "}
              (<Tex>{slopeInterceptTex(line2)}</Tex>)
            </span>
          )}
        </div>
      </div>
      {result.kind === "one" && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="success">One solution</Badge>
            <Tex>{`(x, y) = \\left(${result.x.toTex()},\\ ${result.y.toTex()}\\right)`}</Tex>
            <span className="text-[13px] text-muted">(the lines cross once; consistent and independent)</span>
          </div>
          <div className="grid gap-0.5 text-fg-2">
            {[line1, line2].map((ln, i) => {
              const c = checkPoint(ln, result.x, result.y);
              return (
                <div key={i}>
                  <span className="text-[13px] text-muted">Check line {i + 1}: </span>
                  <Tex>{`${ln.A.toTex()}\\left(${result.x.toTex()}\\right) + ${ln.B.toTex()}\\left(${result.y.toTex()}\\right) = ${c.lhs.toTex()}`}</Tex>
                  {c.ok ? " ✓" : ""}
                </div>
              );
            })}
          </div>
        </>
      )}
      {result.kind === "none" && (
        <div className="grid gap-1">
          <Badge tone="danger" className="justify-self-start">No solution</Badge>
          <MathText>The lines are **parallel**: same slope, different intercepts, so they never meet. The system is inconsistent.</MathText>
        </div>
      )}
      {result.kind === "infinite" && (
        <div className="grid gap-1">
          <Badge tone="accent" className="justify-self-start">Infinitely many solutions</Badge>
          <MathText>The two equations describe the **same line** (coincident). Every point on it solves both equations.</MathText>
        </div>
      )}
      {result.kind === "invalid" && <p className="text-fg-2">Set at least one of A and B to a nonzero value so each equation is a line.</p>}
    </>
  );
}

function QuadReadout({ q, l, r }: { q: { a: number; b: number; c: number }; l: { m: number; n: number }; r: ReturnType<typeof solveLineQuadratic> }) {
  const D = r.discriminant;
  return (
    <>
      <div className="grid gap-1 @lg:grid-cols-2">
        <div>
          <span className="text-[13px] text-muted">Parabola </span>
          <Tex>{quadraticTex(q)}</Tex>
        </div>
        <div>
          <span className="text-[13px] text-muted">Line </span>
          <Tex>{slopeLineTex(l)}</Tex>
        </div>
      </div>
      {r.linearCase ? (
        <p className="text-fg-2">With <Tex>{"a = 0"}</Tex> the parabola becomes a line, so the system is two lines.</p>
      ) : (
        <div className="grid gap-0.5 text-fg-2">
          <div>
            <span className="text-[13px] text-muted">Set equal: </span>
            <Tex>{`${r.A.toTex()}x^2 + \\left(${r.B.toTex()}\\right)x + \\left(${r.C.toTex()}\\right) = 0`}</Tex>
          </div>
          <div>
            <span className="text-[13px] text-muted">Discriminant: </span>
            <Tex>{`b^2 - 4ac = ${D.toTex()}`}</Tex>
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {r.count === "infinite" ? (
          <Badge tone="accent">Infinitely many solutions</Badge>
        ) : (
          <Badge tone={r.count === 0 ? "danger" : "success"}>
            {r.count === 0 ? "No intersection" : r.count === 1 ? "One intersection (tangent or crossing once)" : "Two intersections"}
          </Badge>
        )}
        {r.count === 1 && !r.linearCase && <span className="text-[13px] text-muted">discriminant is 0</span>}
        {r.count === 2 && <span className="text-[13px] text-muted">discriminant is positive</span>}
        {r.count === 0 && !r.linearCase && <span className="text-[13px] text-muted">discriminant is negative</span>}
      </div>
      {r.points.map((p, i) => (
        <div key={i}>
          {p.exact ? (
            <Tex>{`\\left(${p.exact.x.toTex()},\\ ${p.exact.y.toTex()}\\right)`}</Tex>
          ) : (
            <span>
              <Tex>{`x = \\frac{${num(-r.B.toNumber())} ${i === 0 ? "-" : "+"} \\sqrt{${D.toTex()}}}{${num(2 * r.A.toNumber())}} \\approx ${Math.round(p.x * 1000) / 1000}`}</Tex>
              {", "}
              <Tex>{`y \\approx ${Math.round(p.y * 1000) / 1000}`}</Tex>
            </span>
          )}
        </div>
      ))}
    </>
  );
}
