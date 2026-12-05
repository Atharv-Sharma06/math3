"use client";

import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Plot } from "../plot";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { Tex } from "@/components/math/tex";
import { clamp } from "@/lib/utils";
import { angleOf, mid, normDeg, onCircle, sub, type Pt } from "@/lib/viz-math/geometry";
import { chordChord, secantSecant, tangentSecantProducts } from "@/lib/viz-math/geometry-circle";
import {
  AngleMark,
  Circ,
  ControlRow,
  Dot,
  DragPoint,
  ReadList,
  ReadRow,
  ReadTitle,
  Seg,
  Txt,
  Verdict,
  Workbench,
  fmt,
  texN,
} from "@/lib/viz-math/geometry-kit";

export type SegmentCase = "chord-chord" | "secant-secant" | "tangent-secant";

const O: Pt = [0, 0];
const R = 1.8;
/** Display scale: the circle has radius 5 units. */
const K = 5 / R;
const BOX_X = 4.1;
const BOX_Y = 3.0;

const on = (d: number): Pt => onCircle(O, R, d);
const u = (v: number) => v * K;

function lab(deg: number) {
  const t = (deg * Math.PI) / 180;
  return { dx: 17 * Math.cos(t) - 5, dy: -17 * Math.sin(t) + 5 };
}

function clampInside(p: Pt): Pt {
  const x = clamp(p[0], -R, R);
  const y = clamp(p[1], -R, R);
  const d = Math.hypot(x, y);
  const max = R * 0.8;
  return d > max ? [(x / d) * max, (y / d) * max] : [x, y];
}

function clampOutside(p: Pt): Pt {
  let x = clamp(p[0], -BOX_X, BOX_X);
  let y = clamp(p[1], -BOX_Y, BOX_Y);
  const d = Math.hypot(x, y);
  const min = R * 1.2;
  if (d < min) {
    x = d < 1e-9 ? min : (x / d) * min;
    y = d < 1e-9 ? 0 : (y / d) * min;
  }
  return [x, y];
}

const DEFAULTS: Record<SegmentCase, { P: Pt; q: [number, number] }> = {
  "chord-chord": { P: [0.2, 0.15], q: [70, 205] },
  "secant-secant": { P: [3.9, 0.4], q: [150, 220] },
  "tangent-secant": { P: [3.9, 0.5], q: [165, 0] },
};

const num = (v: number) => texN(u(v), 2);

export default function CircleSegments({ case: initial = "chord-chord" }: { case?: SegmentCase }) {
  const [kase, setKase] = useState<SegmentCase>(["chord-chord", "secant-secant", "tangent-secant"].includes(initial) ? initial : "chord-chord");
  const [state, setState] = useState(DEFAULTS);
  const [solve, setSolve] = useState(false);
  const { P, q } = state[kase];

  const setP = (p: Pt) => setState((s) => ({ ...s, [kase]: { ...s[kase], P: kase === "chord-chord" ? clampInside(p) : clampOutside(p) } }));
  const setQ = (i: 0 | 1, d: number) => setState((s) => ({ ...s, [kase]: { ...s[kase], q: i === 0 ? [d, s[kase].q[1]] : [s[kase].q[0], d] } }));
  const nudge = (dir: { x: number; y: number }, big: boolean) => setP([P[0] + dir.x * (big ? 0.5 : 0.1), P[1] + dir.y * (big ? 0.5 : 0.1)]);

  const pPoint = (
    <DragPoint
      at={P}
      tone="secondary"
      label="P"
      dx={10}
      dy={-12}
      ariaLabel={kase === "chord-chord" ? "Point P inside the circle. Drag or use arrow keys." : "Point P outside the circle. Drag or use arrow keys."}
      valueText={`P at (${fmt(u(P[0]), 2)}, ${fmt(u(P[1]), 2)})`}
      onMove={(p) => setP([p[0], p[1]])}
      onKey={nudge}
    />
  );
  const qPoint = (i: 0 | 1, label: string, tone: "accent" | "success") => (
    <DragPoint
      key={i}
      at={on(q[i])}
      tone={tone}
      label={label}
      {...lab(q[i])}
      ariaLabel={`Point ${label} on the circle. Arrow keys slide it around the circle; Shift moves 5 degrees.`}
      valueText={`${label} at ${Math.round(q[i])} degrees`}
      onMove={(p) => setQ(i, Math.round(angleOf(sub(p, O))))}
      onKey={(dir, big) => setQ(i, Math.round(normDeg(q[i] + (dir.x + dir.y > 0 ? 1 : -1) * (big ? 5 : 1))))}
    />
  );

  /** Length label sitting beside a segment. */
  const segLabel = (a: Pt, b: Pt, text: string, tone: "accent" | "success" | "warning" | "danger") => {
    const m = mid(a, b);
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    // offset perpendicular to the segment (in screen px; plot y is flipped)
    return <Txt at={m} dx={(-dy / l) * 13} dy={(-dx / l) * 13 + 4} tone={tone} size={12}>{text}</Txt>;
  };

  let figure: ReactNode = null;
  let readout: ReactNode = null;
  let description = "";

  if (kase === "chord-chord") {
    const r = chordChord(P, O, R, on(q[0]), on(q[1]));
    if (r) {
      const eq = Math.abs(r.product1 - r.product2) < 1e-9;
      const xs = [r.a, r.b, r.c, r.d].map((v) => u(v));
      const lbl = (i: number) => (solve && i === 3 ? "x" : texN(xs[i]!, 2));
      description = `Chords through P: ${fmt(xs[0]!, 2)} times ${fmt(xs[1]!, 2)} equals ${fmt(xs[2]!, 2)} times ${fmt(xs[3]!, 2)}.`;
      figure = (
        <>
          <Circ c={O} r={R} tone="secondary" width={2} />
          <Seg a={r.chord1.near} b={P} tone="accent" width={3} />
          <Seg a={P} b={r.chord1.far} tone="accent" width={3} />
          <Seg a={r.chord2.near} b={P} tone="success" width={3} />
          <Seg a={P} b={r.chord2.far} tone="success" width={3} />
          {segLabel(r.chord1.near, P, lbl(0), "accent")}
          {segLabel(P, r.chord1.far, lbl(1), "accent")}
          {segLabel(r.chord2.near, P, lbl(2), "success")}
          {segLabel(P, r.chord2.far, lbl(3), "success")}
          <Dot at={r.chord1.near} tone="accent" r={3} />
          <Dot at={r.chord1.far} tone="accent" r={3} />
          <Dot at={r.chord2.near} tone="success" r={3} />
          <Dot at={r.chord2.far} tone="success" r={3} />
          {pPoint}
          {qPoint(0, "Q", "accent")}
          {qPoint(1, "Q′", "success")}
        </>
      );
      readout = (
        <>
          <ReadTitle>Chord–chord product</ReadTitle>
          <ReadList>
            <ReadRow label="a \cdot b" value={`${num(r.a)} \\cdot ${num(r.b)} \\approx ${texN(u(r.a) * u(r.b), 2)}`} />
            <ReadRow label="c \cdot d" value={`${num(r.c)} \\cdot ${num(r.d)} \\approx ${texN(u(r.c) * u(r.d), 2)}`} ok={eq} />
          </ReadList>
          <Tex display className="my-1 text-[14px]">{`(${lbl(0)})(${lbl(1)}) ${solve ? "=" : "\\approx"} (${lbl(2)})(${lbl(3)})`}</Tex>
          {solve && (
            <Tex display className="my-1 text-[14px]">{`x = \\dfrac{${texN(xs[0]! * xs[1]!, 2)}}{${texN(xs[2]!, 2)}} = ${texN(xs[3]!, 2)}`}</Tex>
          )}
          <Verdict ok={eq}>Two chords through the same interior point: the product of the pieces of one chord equals the product of the pieces of the other.</Verdict>
        </>
      );
    }
  } else if (kase === "secant-secant") {
    const r = secantSecant(P, O, R, on(q[0]), on(q[1]));
    if (r) {
      const eq = Math.abs(r.product1 - r.product2) < 1e-9;
      const xs = [r.outside1, r.whole1, r.outside2, r.whole2].map((v) => u(v));
      const lbl = (i: number) => (solve && i === 3 ? "x" : texN(xs[i]!, 2));
      description = `Secants from P: whole times outside is ${fmt(xs[0]! * xs[1]!, 2)} for both.`;
      figure = (
        <>
          <Circ c={O} r={R} tone="secondary" width={2} />
          <Seg a={P} b={r.s1.far} tone="accent" width={1.5} />
          <Seg a={P} b={r.s1.near} tone="accent" width={4} />
          <Seg a={P} b={r.s2.far} tone="success" width={1.5} />
          <Seg a={P} b={r.s2.near} tone="success" width={4} />
          {segLabel(P, r.s1.near, `${lbl(0)}`, "accent")}
          {segLabel(P, r.s2.near, `${lbl(2)}`, "success")}
          <Txt at={mid(P, r.s1.far)} dx={0} dy={-10} tone="accent" size={11}>{`whole ${lbl(1)}`}</Txt>
          <Txt at={mid(P, r.s2.far)} dx={0} dy={18} tone="success" size={11}>{`whole ${lbl(3)}`}</Txt>
          <Dot at={r.s1.near} tone="accent" r={3} />
          <Dot at={r.s1.far} tone="accent" r={3} />
          <Dot at={r.s2.near} tone="success" r={3} />
          <Dot at={r.s2.far} tone="success" r={3} />
          {pPoint}
          {qPoint(0, "Q", "accent")}
          {qPoint(1, "Q′", "success")}
        </>
      );
      readout = (
        <>
          <ReadTitle>Secant–secant product</ReadTitle>
          <ReadList>
            <ReadRow label="\text{outside}_1 \cdot \text{whole}_1" value={`${num(r.outside1)} \\cdot ${num(r.whole1)} \\approx ${texN(xs[0]! * xs[1]!, 2)}`} />
            <ReadRow label="\text{outside}_2 \cdot \text{whole}_2" value={`${num(r.outside2)} \\cdot ${num(r.whole2)} \\approx ${texN(xs[2]! * xs[3]!, 2)}`} ok={eq} />
          </ReadList>
          <Tex display className="my-1 text-[14px]">{`(${lbl(0)})(${lbl(1)}) ${solve ? "=" : "\\approx"} (${lbl(2)})(${lbl(3)})`}</Tex>
          {solve && <Tex display className="my-1 text-[14px]">{`x = \\dfrac{${texN(xs[0]! * xs[1]!, 2)}}{${texN(xs[2]!, 2)}} = ${texN(xs[3]!, 2)}`}</Tex>}
          <Verdict ok={eq}>Whole secant times its outside part is the same for both secants. The whole length runs from P to the far point.</Verdict>
        </>
      );
    }
  } else {
    const r = tangentSecantProducts(P, O, R, on(q[0]));
    if (r) {
      const eq = Math.abs(r.tSquared - r.product) < 1e-9;
      const t = u(r.t), o = u(r.outside), w = u(r.whole);
      const lt = solve ? "x" : texN(t, 2);
      description = `Tangent length ${fmt(t, 2)}; whole ${fmt(w, 2)} times outside ${fmt(o, 2)} equals ${fmt(o * w, 2)}, and the tangent squared is ${fmt(t * t, 2)}.`;
      figure = (
        <>
          <Circ c={O} r={R} tone="secondary" width={2} />
          <Seg a={P} b={r.T} tone="warning" width={3} />
          <Seg a={O} b={r.T} tone="muted" dashed width={1.25} />
          <AngleMark vertex={r.T} from={O} to={P} radius={9} right tone="muted" fillOpacity={0.1} />
          <Seg a={P} b={r.s.far} tone="accent" width={1.5} />
          <Seg a={P} b={r.s.near} tone="accent" width={4} />
          {segLabel(P, r.T, `t = ${lt}`, "warning")}
          {segLabel(P, r.s.near, texN(o, 2), "accent")}
          <Txt at={mid(P, r.s.far)} dy={-10} tone="accent" size={11}>{`whole ${texN(w, 2)}`}</Txt>
          <Dot at={r.T} tone="warning" r={3.5} label="T" {...lab(angleOf(sub(r.T, O)))} />
          <Dot at={r.s.near} tone="accent" r={3} />
          <Dot at={r.s.far} tone="accent" r={3} />
          {pPoint}
          {qPoint(0, "Q", "accent")}
        </>
      );
      readout = (
        <>
          <ReadTitle>Tangent–secant</ReadTitle>
          <ReadList>
            <ReadRow label="t^2" value={`${texN(t, 2)}^2 \\approx ${texN(t * t, 2)}`} />
            <ReadRow label="\text{outside}\cdot\text{whole}" value={`${texN(o, 2)} \\cdot ${texN(w, 2)} \\approx ${texN(o * w, 2)}`} ok={eq} />
          </ReadList>
          <Tex display className="my-1 text-[14px]">{`(${lt})^2 ${solve ? "=" : "\\approx"} (${texN(o, 2)})(${texN(w, 2)})`}</Tex>
          {solve && <Tex display className="my-1 text-[14px]">{`x = \\sqrt{${texN(o * w, 2)}} = ${texN(t, 2)}`}</Tex>}
          <Verdict ok={eq}>The tangent segment squared equals the whole secant times its outside part.</Verdict>
        </>
      );
    }
  }

  const titles: Record<SegmentCase, string> = {
    "chord-chord": "Two chords",
    "secant-secant": "Two secants",
    "tangent-secant": "Tangent and secant",
  };

  return (
    <Workbench
      figure={
        <Plot x={[-4.4, 4.4]} y={[-3.3, 3.3]} aspect={0.75} grid={false} axes={false} title={`${titles[kase]}. ${description}`}>
          {figure}
        </Plot>
      }
      controls={
        <ControlRow>
          <Segmented<SegmentCase>
            ariaLabel="Segment relationship"
            className="flex-wrap"
            value={kase}
            onChange={setKase}
            options={[
              { value: "chord-chord", label: "Chord–chord" },
              { value: "secant-secant", label: "Secant–secant" },
              { value: "tangent-secant", label: "Tangent–secant" },
            ]}
          />
          <Switch checked={solve} onChange={setSolve} label="Solve for x" />
          <Button variant="ghost" size="sm" onClick={() => setState(DEFAULTS)}>
            <RotateCcw /> Reset
          </Button>
          <p className="basis-full text-[12px] text-muted">The circle has radius 5. Drag P and the points on the circle; arrow keys also work (Shift for larger steps).</p>
        </ControlRow>
      }
      readout={readout ?? <Verdict ok={false}>Move the points so the lines meet the circle.</Verdict>}
    />
  );
}
