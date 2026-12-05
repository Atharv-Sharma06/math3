"use client";

import { useCallback, useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Plot } from "../plot";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { clamp } from "@/lib/utils";
import {
  angleBetween,
  angleOf,
  arcAvoiding,
  clampCyclic,
  dist,
  normDeg,
  onCircle,
  sub,
  type Pt,
} from "@/lib/viz-math/geometry";
import { chordsInside, tangentChord, tangentSecant, twoSecants, twoTangents } from "@/lib/viz-math/geometry-circle";
import {
  AngleMark,
  ArcPath,
  Circ,
  ControlRow,
  Dot,
  DragPoint,
  Field,
  LongLine,
  Poly,
  ReadList,
  ReadRow,
  ReadTitle,
  Seg,
  Txt,
  Verdict,
  Workbench,
  fmt,
  selectClass,
  texN,
} from "@/lib/viz-math/geometry-kit";

export type TheoremId = "central-inscribed" | "inscribed-quadrilateral" | "chords-inside" | "secants-outside" | "tangent-chord" | "tangent-secant" | "two-tangents";

const THEOREMS: { id: TheoremId; label: string }[] = [
  { id: "central-inscribed", label: "Central and inscribed angles" },
  { id: "inscribed-quadrilateral", label: "Inscribed quadrilateral" },
  { id: "chords-inside", label: "Two chords (vertex inside)" },
  { id: "secants-outside", label: "Two secants (vertex outside)" },
  { id: "tangent-secant", label: "Tangent and secant" },
  { id: "two-tangents", label: "Two tangents" },
  { id: "tangent-chord", label: "Tangent and chord" },
];

const O: Pt = [0, 0];
const R = 1.8;
const BOX_X = 4.1;
const BOX_Y = 3.0;
const GAP = 12;

const on = (deg: number): Pt => onCircle(O, R, deg);
const deg1 = (v: number) => `${texN(v, 1)}^\\circ`;

/** Label offset (px) pushing a label radially away from the circle. */
function lab(deg: number): { dx: number; dy: number } {
  const t = (deg * Math.PI) / 180;
  return { dx: 17 * Math.cos(t) - 5, dy: -17 * Math.sin(t) + 5 };
}

function slide(dir: { x: number; y: number }, big: boolean): number {
  return (dir.x + dir.y > 0 ? 1 : -1) * (big ? 5 : 1);
}

function clampOutside(p: Pt): Pt {
  let x = clamp(p[0], -BOX_X, BOX_X);
  let y = clamp(p[1], -BOX_Y, BOX_Y);
  const d = Math.hypot(x, y);
  const min = R * 1.18;
  if (d < min) {
    const ux = d < 1e-9 ? 1 : x / d;
    const uy = d < 1e-9 ? 0 : y / d;
    x = ux * min;
    y = uy * min;
  }
  return [x, y];
}

const Formula = ({ children }: { children: string }) => <Tex display className="my-1 text-[14px]">{children}</Tex>;

/** Draggable point on the circle controlled by an angle. */
function CirclePoint({ deg, label, tone = "accent", onDeg }: { deg: number; label: string; tone?: "accent" | "secondary" | "success" | "warning" | "danger"; onDeg: (d: number) => void }) {
  const l = lab(deg);
  return (
    <DragPoint
      at={on(deg)}
      tone={tone}
      label={label}
      dx={l.dx}
      dy={l.dy}
      ariaLabel={`Point ${label} on the circle. Arrow keys slide it around the circle; Shift moves 5 degrees.`}
      valueText={`${label} at ${Math.round(deg)} degrees`}
      onMove={(p) => onDeg(Math.round(angleOf(sub(p, O))))}
      onKey={(dir, big) => onDeg(Math.round(normDeg(deg + slide(dir, big))))}
    />
  );
}

export default function CircleTheorems({ theorem: initial = "central-inscribed" }: { theorem?: TheoremId }) {
  const [theorem, setTheorem] = useState<TheoremId>(THEOREMS.some((t) => t.id === initial) ? initial : "central-inscribed");

  // cyclic point sets (counterclockwise) — kept ordered by clampCyclic
  const [ci, setCi] = useState<number[]>([210, 330, 60, 120]); // A, B, C, D
  const [iq, setIq] = useState<number[]>([20, 100, 200, 290]);
  const [ch, setCh] = useState<number[]>([30, 110, 210, 300]);
  const [tc, setTc] = useState<[number, number]>([90, 215]); // tangent point T, chord end B
  const [P, setP] = useState<Pt>([4, 0.5]);
  const [q, setQ] = useState<[number, number]>([140, 222]);
  const [flip, setFlip] = useState(false);

  const moveCyclic = useCallback((set: (f: (a: number[]) => number[]) => void, i: number, d: number) => set((a) => clampCyclic(a, i, d, GAP)), []);

  const reset = () => {
    setCi([210, 330, 60, 120]);
    setIq([20, 100, 200, 290]);
    setCh([30, 110, 210, 300]);
    setTc([90, 215]);
    setP([4, 0.5]);
    setQ([140, 222]);
    setFlip(false);
  };

  let figure: ReactNode = null;
  let readout: ReactNode = null;
  let description = "";
  let hint = "Drag the labelled points around the circle; arrow keys slide a focused point.";

  const letters = ["A", "B", "C", "D"] as const;

  if (theorem === "central-inscribed") {
    const [a, b, c, d] = ci as [number, number, number, number];
    const arc = arcAvoiding(a, b, c);
    const A = on(a), B = on(b), C = on(c), D = on(d);
    const insC = angleBetween(C, A, B);
    const insD = angleBetween(D, A, B);
    description = `Arc AB measures ${fmt(arc, 0)} degrees. Inscribed angles ACB and ADB each measure ${fmt(insC, 1)} degrees.`;
    figure = (
      <>
        <ArcPath c={O} r={R * 0.3} from={a} sweep={arc} sector tone="accent" width={1.5} fillOpacity={0.2} />
        <ArcPath c={O} r={R} from={a} sweep={arc} tone="accent" width={5} />
        <Circ c={O} r={R} tone="secondary" width={2} />
        <Seg a={O} b={A} tone="accent" width={2} />
        <Seg a={O} b={B} tone="accent" width={2} />
        {[C, D].map((v, i) => (
          <g key={i}>
            <Seg a={v} b={A} tone="success" width={2} />
            <Seg a={v} b={B} tone="success" width={2} />
            <AngleMark vertex={v} from={A} to={B} radius={22} tone="success" label={`${texN(angleBetween(v, A, B), 1)}°`} />
          </g>
        ))}
        <Txt at={onCircle(O, R * 0.52, a + arc / 2)} tone="accent" size={13} dy={4}>{`${texN(arc, 0)}°`}</Txt>
        <Dot at={O} tone="secondary" r={2.5} label="O" dx={6} dy={14} />
        {ci.map((deg, i) => (
          <CirclePoint key={i} deg={deg} label={letters[i]!} tone={i < 2 ? "accent" : "success"} onDeg={(v) => moveCyclic(setCi, i, v)} />
        ))}
      </>
    );
    readout = (
      <>
        <ReadTitle>Inscribed angle theorem</ReadTitle>
        <ReadList>
          <ReadRow label={"\\text{Arc } \\overset{\\frown}{AB}"} value={deg1(arc)} />
          <ReadRow label="\text{Central } \angle AOB" value={deg1(arc)} />
          <ReadRow label="\angle ACB" value={deg1(insC)} />
          <ReadRow label="\angle ADB" value={deg1(insD)} ok={Math.abs(insC - insD) < 1e-6} />
        </ReadList>
        <Formula>{`m\\angle ACB = \\tfrac{1}{2}\\,m\\overset{\\frown}{AB} = \\tfrac{1}{2}(${texN(arc, 1)}^\\circ) = ${deg1(arc / 2)}`}</Formula>
        <Verdict ok={Math.abs(insC - arc / 2) < 1e-6}>
          The inscribed angle is half its intercepted arc (the central angle), and every inscribed angle on the same arc is equal.
        </Verdict>
        {arc > 180 && <p className="mt-2 text-[12px] text-muted">The arc is greater than 180°, so the inscribed angles are obtuse.</p>}
      </>
    );
  } else if (theorem === "inscribed-quadrilateral") {
    const [a, b, c, d] = iq as [number, number, number, number];
    const V = [on(a), on(b), on(c), on(d)];
    const ang = V.map((v, i) => angleBetween(v, V[(i + 3) % 4]!, V[(i + 1) % 4]!));
    // arc intercepted by each interior angle = the arc between its neighbours that excludes the vertex
    const arcs = [arcAvoiding(d, b, a), arcAvoiding(a, c, b), arcAvoiding(b, d, c), arcAvoiding(c, a, d)];
    description = `Cyclic quadrilateral ABCD with angles ${ang.map((x) => fmt(x, 1)).join(", ")} degrees. Opposite angles sum to ${fmt(ang[0]! + ang[2]!, 1)} and ${fmt(ang[1]! + ang[3]!, 1)} degrees.`;
    figure = (
      <>
        <Circ c={O} r={R} tone="secondary" width={2} />
        <Poly pts={V} tone="accent" fillOpacity={0.1} width={2.25} />
        {V.map((v, i) => (
          <AngleMark key={i} vertex={v} from={V[(i + 3) % 4]!} to={V[(i + 1) % 4]!} radius={20} tone={i % 2 === 0 ? "accent" : "success"} label={`${texN(ang[i]!, 0)}°`} />
        ))}
        {iq.map((deg, i) => (
          <CirclePoint key={i} deg={deg} label={letters[i]!} tone={i % 2 === 0 ? "accent" : "success"} onDeg={(v) => moveCyclic(setIq, i, v)} />
        ))}
      </>
    );
    readout = (
      <>
        <ReadTitle>Opposite angles</ReadTitle>
        <ReadList>
          {letters.map((L, i) => (
            <ReadRow key={L} label={`\\angle ${L}=\\tfrac{1}{2}(${texN(arcs[i]!, 0)}^\\circ)`} value={deg1(ang[i]!)} />
          ))}
          <ReadRow label="\angle A + \angle C" value={deg1(ang[0]! + ang[2]!)} ok={Math.abs(ang[0]! + ang[2]! - 180) < 1e-6} />
          <ReadRow label="\angle B + \angle D" value={deg1(ang[1]! + ang[3]!)} ok={Math.abs(ang[1]! + ang[3]! - 180) < 1e-6} />
        </ReadList>
        <Verdict ok>Each interior angle is half the arc cut off by the other two vertices, and opposite arcs total 360°, so opposite angles are supplementary.</Verdict>
      </>
    );
  } else if (theorem === "chords-inside") {
    const [a, b, c, d] = ch as [number, number, number, number];
    const r = chordsInside(O, R, [a, b, c, d]);
    const A = on(a), B = on(b), C = on(c), D = on(d);
    if (r) {
      const arcBC = arcAvoiding(b, c, a);
      const arcDA = arcAvoiding(d, a, b);
      const formula = (r.arcAB + r.arcCD) / 2;
      description = `Chords AC and BD cross at P. Angle APB measures ${fmt(r.angleAPB, 1)} degrees; arcs AB and CD measure ${fmt(r.arcAB, 0)} and ${fmt(r.arcCD, 0)} degrees.`;
      figure = (
        <>
          <ArcPath c={O} r={R} from={a} sweep={r.arcAB} tone="accent" width={5} />
          <ArcPath c={O} r={R} from={c} sweep={r.arcCD} tone="accent" width={5} />
          <Circ c={O} r={R} tone="secondary" width={2} />
          <Seg a={A} b={C} tone="secondary" width={2} />
          <Seg a={B} b={D} tone="secondary" width={2} />
          <AngleMark vertex={r.P} from={A} to={B} radius={20} tone="accent" label={`${texN(r.angleAPB, 1)}°`} />
          <AngleMark vertex={r.P} from={C} to={D} radius={20} tone="accent" fillOpacity={0.1} />
          <Txt at={onCircle(O, R * 0.82, a + r.arcAB / 2)} tone="accent" size={12} dy={4}>{`${texN(r.arcAB, 0)}°`}</Txt>
          <Txt at={onCircle(O, R * 0.82, c + r.arcCD / 2)} tone="accent" size={12} dy={4}>{`${texN(r.arcCD, 0)}°`}</Txt>
          <Dot at={r.P} tone="secondary" r={3} label="P" dx={8} dy={16} />
          {ch.map((deg, i) => (
            <CirclePoint key={i} deg={deg} label={letters[i]!} onDeg={(v) => moveCyclic(setCh, i, v)} />
          ))}
        </>
      );
      readout = (
        <>
          <ReadTitle>Angle formed by two chords</ReadTitle>
          <ReadList>
            <ReadRow label={"\\text{Arc } \\overset{\\frown}{AB}"} value={deg1(r.arcAB)} />
            <ReadRow label={"\\text{Arc } \\overset{\\frown}{CD}"} value={deg1(r.arcCD)} />
            <ReadRow label="\text{Measured } \angle APB" value={deg1(r.angleAPB)} ok={Math.abs(r.angleAPB - formula) < 1e-6} />
            <ReadRow label="\angle BPC" value={deg1(angleBetween(r.P, B, C))} ok={Math.abs(angleBetween(r.P, B, C) - (arcBC + arcDA) / 2) < 1e-6} />
          </ReadList>
          <Formula>{`m\\angle APB = \\tfrac{1}{2}\\left(${texN(r.arcAB, 1)}^\\circ + ${texN(r.arcCD, 1)}^\\circ\\right) = ${deg1(formula)}`}</Formula>
          <Verdict ok>The angle is half the SUM of the arc it intercepts and the arc its vertical angle intercepts. Its supplement uses arcs BC and DA ({texN(arcBC, 0)}° and {texN(arcDA, 0)}°).</Verdict>
        </>
      );
    }
  } else if (theorem === "tangent-chord") {
    const r = tangentChord(O, R, tc[0], tc[1], 2.6);
    description = `Tangent at T and chord TB. The angle between them measures ${fmt(r.angle, 1)} degrees, half of arc TB, ${fmt(r.arc, 0)} degrees.`;
    figure = (
      <>
        <ArcPath c={O} r={R} from={tc[0]} sweep={r.arc} tone="accent" width={5} />
        <Circ c={O} r={R} tone="secondary" width={2} />
        <LongLine a={r.rayCw} b={r.rayCcw} tone="muted" width={1.75} />
        <Seg a={r.T} b={r.B} tone="secondary" width={2.25} />
        <Seg a={O} b={r.T} tone="muted" dashed width={1.25} />
        <AngleMark vertex={r.T} from={r.rayCcw} to={r.B} radius={22} tone="accent" label={`${texN(r.angle, 1)}°`} />
        <AngleMark vertex={r.T} from={r.rayCw} to={r.B} radius={22} tone="success" fillOpacity={0.1} label={`${texN(r.other, 1)}°`} />
        <Txt at={onCircle(O, R * 0.8, tc[0] + r.arc / 2)} tone="accent" size={12} dy={4}>{`${texN(r.arc, 0)}°`}</Txt>
        <CirclePoint deg={tc[0]} label="T" tone="accent" onDeg={(v) => setTc(([, b]) => [v, b])} />
        <CirclePoint deg={tc[1]} label="B" tone="secondary" onDeg={(v) => setTc(([t]) => [t, v === t ? normDeg(v + 1) : v])} />
      </>
    );
    readout = (
      <>
        <ReadTitle>Tangent and chord</ReadTitle>
        <ReadList>
          <ReadRow label={"\\text{Arc } \\overset{\\frown}{TB}"} value={deg1(r.arc)} />
          <ReadRow label="\text{Angle with tangent}" value={deg1(r.angle)} ok={Math.abs(r.angle - r.arc / 2) < 1e-6} />
          <ReadRow label="\text{Other side}" value={deg1(r.other)} ok={Math.abs(r.other - (360 - r.arc) / 2) < 1e-6} />
        </ReadList>
        <Formula>{`m\\angle = \\tfrac{1}{2}\\,m\\overset{\\frown}{TB} = \\tfrac{1}{2}(${texN(r.arc, 1)}^\\circ) = ${deg1(r.arc / 2)}`}</Formula>
        <Verdict ok>The angle between a tangent and a chord is half the arc it cuts off, just like an inscribed angle. The angle on the other side uses the other arc ({texN(360 - r.arc, 0)}°).</Verdict>
      </>
    );
  } else {
    // vertex-outside theorems
    const Pt0 = P;
    const Q1 = on(q[0]);
    const Q2 = on(q[1]);
    const movePoint = (p: readonly [number, number]) => setP(clampOutside([p[0], p[1]]));
    const nudgeP = (dir: { x: number; y: number }, big: boolean) => setP((cur) => clampOutside([cur[0] + dir.x * (big ? 1 : 0.2), cur[1] + dir.y * (big ? 1 : 0.2)]));
    const pDrag = (
      <DragPoint
        at={Pt0}
        tone="secondary"
        label="P"
        dx={10}
        dy={-12}
        ariaLabel="Point P outside the circle. Drag or use arrow keys to move it."
        valueText={`P at (${fmt(Pt0[0], 2)}, ${fmt(Pt0[1], 2)})`}
        onMove={movePoint}
        onKey={nudgeP}
      />
    );
    if (theorem === "secants-outside") {
      const r = twoSecants(Pt0, O, R, Q1, Q2);
      if (r) {
        const formula = (r.farArc - r.nearArc) / 2;
        const f1 = angleOf(sub(r.s1.far, O)), n1 = angleOf(sub(r.s1.near, O)), f2 = angleOf(sub(r.s2.far, O)), n2 = angleOf(sub(r.s2.near, O));
        const sweepFar = (from: number, to: number, avoid: number) => ({ from: arcAvoiding(from, to, avoid) === normDeg(to - from) ? from : to, sweep: arcAvoiding(from, to, avoid) });
        const fa = sweepFar(f1, f2, n1);
        const na = sweepFar(n1, n2, f1);
        description = `Two secants from P. The angle at P measures ${fmt(r.angle, 1)} degrees: half of the far arc ${fmt(r.farArc, 0)} minus the near arc ${fmt(r.nearArc, 0)}.`;
        figure = (
          <>
            <ArcPath c={O} r={R} from={fa.from} sweep={fa.sweep} tone="accent" width={5} />
            <ArcPath c={O} r={R} from={na.from} sweep={na.sweep} tone="warning" width={5} />
            <Circ c={O} r={R} tone="secondary" width={2} />
            <Seg a={Pt0} b={r.s1.far} tone="secondary" width={2} />
            <Seg a={Pt0} b={r.s2.far} tone="secondary" width={2} />
            <AngleMark vertex={Pt0} from={r.s1.far} to={r.s2.far} radius={26} tone="accent" label={`${texN(r.angle, 1)}°`} />
            <Dot at={r.s1.near} tone="warning" r={3.5} label="A" {...lab(n1)} />
            <Dot at={r.s1.far} tone="accent" r={3.5} label="B" {...lab(f1)} />
            <Dot at={r.s2.near} tone="warning" r={3.5} label="C" {...lab(n2)} />
            <Dot at={r.s2.far} tone="accent" r={3.5} label="D" {...lab(f2)} />
            {pDrag}
            <CirclePoint deg={q[0]} label="Q" tone="success" onDeg={(v) => setQ(([, b]) => [v, b])} />
            <CirclePoint deg={q[1]} label="Q′" tone="success" onDeg={(v) => setQ(([a]) => [a, v])} />
          </>
        );
        readout = (
          <>
            <ReadTitle>Two secants</ReadTitle>
            <ReadList>
              <ReadRow label={"\\text{Far arc } \\overset{\\frown}{BD}"} value={deg1(r.farArc)} />
              <ReadRow label={"\\text{Near arc } \\overset{\\frown}{AC}"} value={deg1(r.nearArc)} />
              <ReadRow label="\text{Measured } \angle P" value={deg1(r.angle)} ok={Math.abs(r.angle - formula) < 0.05} />
            </ReadList>
            <Formula>{`m\\angle P = \\tfrac{1}{2}\\left(${texN(r.farArc, 1)}^\\circ - ${texN(r.nearArc, 1)}^\\circ\\right) = ${deg1(formula)}`}</Formula>
            <Verdict ok>A vertex outside the circle: the angle is half the DIFFERENCE of the far and near arcs. Q and Q′ choose the two secant lines.</Verdict>
          </>
        );
      }
    } else if (theorem === "tangent-secant") {
      const r = tangentSecant(Pt0, O, R, Q1, flip);
      if (r) {
        const formula = (r.farArc - r.nearArc) / 2;
        const t = angleOf(sub(r.T, O)), n = angleOf(sub(r.s.near, O)), f = angleOf(sub(r.s.far, O));
        const fa = { from: arcAvoiding(t, f, n) === normDeg(f - t) ? t : f, sweep: arcAvoiding(t, f, n) };
        const na = { from: arcAvoiding(t, n, f) === normDeg(n - t) ? t : n, sweep: arcAvoiding(t, n, f) };
        description = `A tangent and a secant from P. The angle at P measures ${fmt(r.angle, 1)} degrees: half of the far arc ${fmt(r.farArc, 0)} minus the near arc ${fmt(r.nearArc, 0)}.`;
        figure = (
          <>
            <ArcPath c={O} r={R} from={fa.from} sweep={fa.sweep} tone="accent" width={5} />
            <ArcPath c={O} r={R} from={na.from} sweep={na.sweep} tone="warning" width={5} />
            <Circ c={O} r={R} tone="secondary" width={2} />
            <Seg a={Pt0} b={r.T} tone="secondary" width={2} />
            <Seg a={Pt0} b={r.s.far} tone="secondary" width={2} />
            <Seg a={O} b={r.T} tone="muted" dashed width={1.25} />
            <AngleMark vertex={r.T} from={O} to={Pt0} radius={9} right tone="muted" fillOpacity={0.1} />
            <AngleMark vertex={Pt0} from={r.T} to={r.s.far} radius={26} tone="accent" label={`${texN(r.angle, 1)}°`} />
            <Dot at={r.T} tone="accent" r={3.5} label="T" {...lab(t)} />
            <Dot at={r.s.near} tone="warning" r={3.5} label="A" {...lab(n)} />
            <Dot at={r.s.far} tone="accent" r={3.5} label="B" {...lab(f)} />
            {pDrag}
            <CirclePoint deg={q[0]} label="Q" tone="success" onDeg={(v) => setQ(([, b]) => [v, b])} />
          </>
        );
        readout = (
          <>
            <ReadTitle>Tangent and secant</ReadTitle>
            <ReadList>
              <ReadRow label={"\\text{Far arc } \\overset{\\frown}{TB}"} value={deg1(r.farArc)} />
              <ReadRow label={"\\text{Near arc } \\overset{\\frown}{TA}"} value={deg1(r.nearArc)} />
              <ReadRow label="\text{Measured } \angle P" value={deg1(r.angle)} ok={Math.abs(r.angle - formula) < 0.05} />
            </ReadList>
            <Formula>{`m\\angle P = \\tfrac{1}{2}\\left(${texN(r.farArc, 1)}^\\circ - ${texN(r.nearArc, 1)}^\\circ\\right) = ${deg1(formula)}`}</Formula>
            <Verdict ok>The tangent meets the circle at one point T, so one of the two arcs ends at T. Same rule: half the difference of the far and near arcs.</Verdict>
          </>
        );
      }
    } else {
      const r = twoTangents(Pt0, O, R);
      if (r) {
        const t1 = angleOf(sub(r.T1, O)), t2 = angleOf(sub(r.T2, O));
        const pa = angleOf(sub(Pt0, O));
        const minorFrom = arcAvoiding(t1, t2, normDeg(pa + 180)) === normDeg(t2 - t1) ? t1 : t2;
        const majorFrom = minorFrom === t1 ? t2 : t1;
        const formula = (r.farArc - r.nearArc) / 2;
        description = `Two tangents from P. The angle at P measures ${fmt(r.angle, 1)} degrees: half of the major arc ${fmt(r.farArc, 0)} minus the minor arc ${fmt(r.nearArc, 0)}.`;
        figure = (
          <>
            <ArcPath c={O} r={R} from={majorFrom} sweep={r.farArc} tone="accent" width={4} strokeOpacity={0.55} />
            <ArcPath c={O} r={R} from={minorFrom} sweep={r.nearArc} tone="warning" width={5} />
            <Circ c={O} r={R} tone="secondary" width={2} />
            <Seg a={Pt0} b={r.T1} tone="secondary" width={2} />
            <Seg a={Pt0} b={r.T2} tone="secondary" width={2} />
            <Seg a={O} b={r.T1} tone="muted" dashed width={1.25} />
            <Seg a={O} b={r.T2} tone="muted" dashed width={1.25} />
            <AngleMark vertex={r.T1} from={O} to={Pt0} radius={9} right tone="muted" fillOpacity={0.1} />
            <AngleMark vertex={r.T2} from={O} to={Pt0} radius={9} right tone="muted" fillOpacity={0.1} />
            <AngleMark vertex={Pt0} from={r.T1} to={r.T2} radius={26} tone="accent" label={`${texN(r.angle, 1)}°`} />
            <Dot at={r.T1} tone="accent" r={3.5} label="S" {...lab(t1)} />
            <Dot at={r.T2} tone="accent" r={3.5} label="T" {...lab(t2)} />
            {pDrag}
          </>
        );
        readout = (
          <>
            <ReadTitle>Two tangents</ReadTitle>
            <ReadList>
              <ReadRow label="\text{Minor arc}" value={deg1(r.nearArc)} />
              <ReadRow label="\text{Major arc}" value={deg1(r.farArc)} />
              <ReadRow label="\text{Measured } \angle P" value={deg1(r.angle)} ok={Math.abs(r.angle - formula) < 0.05} />
              <ReadRow label="PS,\ PT" value={`${texN(dist(Pt0, r.T1), 3)},\\ ${texN(dist(Pt0, r.T2), 3)}`} ok={Math.abs(dist(Pt0, r.T1) - dist(Pt0, r.T2)) < 1e-7} />
            </ReadList>
            <Formula>{`m\\angle P = \\tfrac{1}{2}\\left(${texN(r.farArc, 1)}^\\circ - ${texN(r.nearArc, 1)}^\\circ\\right) = ${deg1(formula)}`}</Formula>
            <Verdict ok>
              Both tangent arcs end at the tangent points, so the angle is half the difference of the major and minor arcs, which also equals 180° − {texN(r.nearArc, 1)}° = {texN(180 - r.nearArc, 1)}°. The two tangent segments are equal.
            </Verdict>
          </>
        );
      }
    }
    hint = theorem === "two-tangents" ? "Drag P (it stays outside the circle) or use the arrow keys." : "Drag P and the green points; arrow keys also work (Shift for bigger steps).";
  }

  const label = THEOREMS.find((t) => t.id === theorem)!.label;

  return (
    <Workbench
      figure={
        <Plot x={[-4.4, 4.4]} y={[-3.3, 3.3]} aspect={0.75} grid={false} axes={false} title={`${label}. ${description}`}>
          {figure}
        </Plot>
      }
      controls={
        <ControlRow>
          <Field label="Theorem">
            <select className={selectClass} aria-label="Theorem" value={theorem} onChange={(e) => setTheorem(e.target.value as TheoremId)}>
              {THEOREMS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </Field>
          {theorem === "tangent-secant" && <Switch checked={flip} onChange={setFlip} label="Use the other tangent" />}
          <Button variant="ghost" size="sm" onClick={reset}>
            <RotateCcw /> Reset
          </Button>
          <p className="basis-full text-[12px] text-muted">{hint}</p>
        </ControlRow>
      }
      readout={readout ?? <Verdict ok={false}>Move the points so the lines meet the circle.</Verdict>}
    />
  );
}

