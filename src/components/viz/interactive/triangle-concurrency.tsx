"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Plot } from "../plot";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { clamp } from "@/lib/utils";
import {
  angleBetween,
  centroid,
  circumcenter,
  cross,
  dist,
  dot,
  footOnLine,
  incircle,
  locateInTriangle,
  mid,
  orthocenter,
  perp,
  sub,
  triangleKind,
  type Location,
  type Pt,
} from "@/lib/viz-math/geometry";
import {
  AngleMark,
  Circ,
  ControlRow,
  Dot,
  DragPoint,
  LongLine,
  ReadList,
  ReadRow,
  ReadTitle,
  Seg,
  Txt,
  Verdict,
  Workbench,
  fmt,
  snapTo,
  texN,
} from "@/lib/viz-math/geometry-kit";

type Center = "circumcenter" | "incenter" | "centroid" | "orthocenter" | "all";
type Tri = [Pt, Pt, Pt];

const PRESETS: Record<string, Tri> = {
  acute: [[-4, -2], [4, -2], [1, 3]],
  right: [[-3, -2], [3, -2], [-3, 3]],
  obtuse: [[-5, -2], [4, -2], [-1, 1]],
};
const NAMES = ["A", "B", "C"] as const;
const X_LIM = 6.5;
const Y_LIM = 4.5;

const pt = (p: Pt) => `(${texN(p[0], 2)},\\ ${texN(p[1], 2)})`;

function useTriangle() {
  const [tri, setTri] = useState<Tri>(PRESETS.acute!);
  const [snap, setSnap] = useState(true);
  const setVertex = useCallback(
    (i: number, to: readonly [number, number]) => {
      const x = clamp(snap ? snapTo(to[0], 0.5) : to[0], -X_LIM, X_LIM);
      const y = clamp(snap ? snapTo(to[1], 0.5) : to[1], -Y_LIM, Y_LIM);
      setTri((t) => t.map((p, k) => (k === i ? ([x, y] as Pt) : p)) as Tri);
    },
    [snap],
  );
  return { tri, setTri, snap, setSnap, setVertex };
}

/* ---------------- drawings ---------------- */

function CircumcenterLayer({ tri, o }: { tri: Tri; o: Pt }) {
  const R = dist(o, tri[0]);
  return (
    <g>
      <Circ c={o} r={R} tone="accent" width={1.75} dashed />
      {tri.map((v, i) => {
        const w = tri[(i + 1) % 3]!;
        const m = mid(v, w);
        const d = sub(w, v);
        return (
          <g key={i}>
            <LongLine a={m} b={[m[0] + perp(d)[0], m[1] + perp(d)[1]]} tone="accent" width={1.75} />
            <AngleMark vertex={m} from={w} to={[m[0] + perp(d)[0], m[1] + perp(d)[1]]} radius={9} right tone="accent" fillOpacity={0.1} />
            <Dot at={m} tone="accent" r={2.6} />
          </g>
        );
      })}
      {tri.map((v, i) => (
        <Seg key={i} a={o} b={v} tone="accent" dashed width={1.5} opacity={0.8} />
      ))}
      <Dot at={o} tone="accent" r={5} label="O" dx={8} dy={-8} />
    </g>
  );
}

function IncenterLayer({ tri, ic }: { tri: Tri; ic: NonNullable<ReturnType<typeof incircle>> }) {
  return (
    <g>
      <Circ c={ic.center} r={ic.r} tone="success" width={1.75} fillOpacity={0.07} />
      {tri.map((v, i) => (
        <Seg key={i} a={v} b={ic.bisectorFeet[i]!} tone="success" width={1.75} />
      ))}
      {ic.touch.map((t, i) => (
        <g key={i}>
          <Seg a={ic.center} b={t} tone="success" dashed width={1.5} />
          <Dot at={t} tone="success" r={2.6} />
        </g>
      ))}
      <Dot at={ic.center} tone="success" r={5} label="I" dx={8} dy={-8} />
    </g>
  );
}

function CentroidLayer({ tri, g, labels }: { tri: Tri; g: Pt; labels: boolean }) {
  return (
    <g>
      {tri.map((v, i) => {
        const m = mid(tri[(i + 1) % 3]!, tri[(i + 2) % 3]!);
        return (
          <g key={i}>
            <Seg a={v} b={g} tone="warning" width={3.25} />
            <Seg a={g} b={m} tone="warning" width={1.75} dashed />
            <Dot at={m} tone="warning" r={2.6} />
            {labels && (
              <>
                <Txt at={mid(v, g)} dy={-6} size={11} tone="warning">
                  {fmt(dist(v, g), 2)}
                </Txt>
                <Txt at={mid(g, m)} dy={-6} size={11} tone="warning">
                  {fmt(dist(g, m), 2)}
                </Txt>
              </>
            )}
          </g>
        );
      })}
      <Dot at={g} tone="warning" r={5} label="G" dx={8} dy={-8} />
    </g>
  );
}

function OrthocenterLayer({ tri, h }: { tri: Tri; h: Pt }) {
  return (
    <g>
      {tri.map((v, i) => {
        const p = tri[(i + 1) % 3]!;
        const q = tri[(i + 2) % 3]!;
        const f = footOnLine(v, p, q);
        // foot outside the side → extend the side (dashed) so the altitude visibly meets it
        const tParam = dot(sub(f, p), sub(q, p)) / Math.max(1e-12, dot(sub(q, p), sub(q, p)));
        const outside = tParam < -1e-9 || tParam > 1 + 1e-9;
        const nearEnd = tParam < 0 ? p : q;
        const isVertex = dist(f, p) < 1e-9 || dist(f, q) < 1e-9;
        return (
          <g key={i}>
            <LongLine a={v} b={f} tone="danger" width={1.5} opacity={0.5} />
            <Seg a={v} b={f} tone="danger" width={2.25} />
            {outside && <Seg a={nearEnd} b={f} tone="danger" dashed width={1.5} opacity={0.8} />}
            {!isVertex && dist(v, f) > 1e-9 && <AngleMark vertex={f} from={v} to={outside ? nearEnd : tParam < 0.5 ? p : q} radius={9} right tone="danger" fillOpacity={0.1} />}
            {!isVertex && <Dot at={f} tone="danger" r={2.6} />}
          </g>
        );
      })}
      <Dot at={h} tone="danger" r={5} label="H" dx={8} dy={-8} />
    </g>
  );
}

/* ---------------- readouts ---------------- */

const KIND_NOTE: Record<string, string> = {
  acute: "all three angles are acute",
  right: "one angle is a right angle",
  obtuse: "one angle is obtuse",
};

function where(loc: Location): string {
  return loc === "inside" ? "inside" : loc === "on" ? "on" : "outside";
}

function LocationNote({ name, loc, kind, expectation }: { name: string; loc: Location; kind: string; expectation: Record<string, Location> }) {
  const expected = expectation[kind];
  return (
    <Verdict ok={true}>
      The {name} is <strong>{where(loc)}</strong> this {kind} triangle{expected && expected === loc ? ", as expected." : "."}
    </Verdict>
  );
}

export default function TriangleConcurrency({ center: initial = "circumcenter" }: { center?: Center }) {
  const { tri, setTri, snap, setSnap, setVertex } = useTriangle();
  const [center, setCenter] = useState<Center>(initial);
  const [A, B, C] = tri;

  const m = useMemo(() => {
    const kind = triangleKind(A, B, C);
    if (kind === "degenerate") return { kind } as const;
    const o = circumcenter(A, B, C)!;
    const g = centroid(A, B, C);
    const h = orthocenter(A, B, C)!;
    const ic = incircle(A, B, C)!;
    return {
      kind,
      o,
      g,
      h,
      ic,
      angles: [angleBetween(A, B, C), angleBetween(B, C, A), angleBetween(C, A, B)] as const,
      loc: { o: locateInTriangle(o, A, B, C), h: locateInTriangle(h, A, B, C), g: locateInTriangle(g, A, B, C), i: locateInTriangle(ic.center, A, B, C) },
    } as const;
  }, [A, B, C]);

  const show = (c: Exclude<Center, "all">) => center === c || center === "all";
  const kindLabel = m.kind === "degenerate" ? "collinear" : m.kind;

  let readout: ReactNode;
  if (m.kind === "degenerate") {
    readout = <Verdict ok={false}>The three points are collinear, so there is no triangle. Drag one vertex off the line.</Verdict>;
  } else {
    const { o, g, h, ic } = m;
    const R = dist(o, A);
    const medians = tri.map((v, i) => {
      const mp = mid(tri[(i + 1) % 3]!, tri[(i + 2) % 3]!);
      return { v: NAMES[i]!, vg: dist(v, g), gm: dist(g, mp) };
    });
    const sideD = [distToSide(ic.center, B, C), distToSide(ic.center, C, A), distToSide(ic.center, A, B)];
    const euler = {
      og: dist(o, g),
      gh: dist(g, h),
      collinear: Math.abs(cross(sub(g, o), sub(h, o))) < 1e-8 * Math.max(1, dist(o, h)),
    };
    readout = (
      <>
        <ReadTitle>Triangle</ReadTitle>
        <ReadList>
          <ReadRow label="\text{Type}" value={`\\text{${kindLabel}}`} />
          <ReadRow label="\angle A,\ \angle B,\ \angle C" value={`${texN(m.angles[0], 1)}^\\circ,\\ ${texN(m.angles[1], 1)}^\\circ,\\ ${texN(m.angles[2], 1)}^\\circ`} />
        </ReadList>
        <p className="mt-1 text-[12px] text-muted">The triangle is {kindLabel}: {KIND_NOTE[m.kind]}.</p>

        {center === "circumcenter" && (
          <>
            <ReadTitle>Circumcenter</ReadTitle>
            <ReadList>
              <ReadRow label="O" value={pt(o)} />
              <ReadRow label="OA" value={texN(dist(o, A), 3)} />
              <ReadRow label="OB" value={texN(dist(o, B), 3)} />
              <ReadRow label="OC" value={texN(dist(o, C), 3)} ok={Math.abs(dist(o, A) - dist(o, B)) < 1e-7 && Math.abs(dist(o, B) - dist(o, C)) < 1e-7} />
            </ReadList>
            <p className="mt-1 text-[12px] text-muted">The perpendicular bisectors meet at the point equidistant from all three vertices, the center of the circle through them (radius <Tex>{`R=${texN(R, 3)}`}</Tex>).</p>
            <LocationNote name="circumcenter" loc={m.loc.o} kind={m.kind} expectation={{ acute: "inside", right: "on", obtuse: "outside" }} />
            {m.kind === "right" && <p className="mt-1 text-[12px] text-muted">For a right triangle it is the midpoint of the hypotenuse.</p>}
          </>
        )}
        {center === "incenter" && (
          <>
            <ReadTitle>Incenter</ReadTitle>
            <ReadList>
              <ReadRow label="I" value={pt(ic.center)} />
              <ReadRow label="d(I,\overline{AB})" value={texN(sideD[2]!, 3)} />
              <ReadRow label="d(I,\overline{BC})" value={texN(sideD[0]!, 3)} />
              <ReadRow label="d(I,\overline{CA})" value={texN(sideD[1]!, 3)} ok={Math.abs(sideD[0]! - sideD[1]!) < 1e-7 && Math.abs(sideD[1]! - sideD[2]!) < 1e-7} />
            </ReadList>
            <p className="mt-1 text-[12px] text-muted">The angle bisectors meet at the point equidistant from the three sides: the center of the inscribed circle, radius <Tex>{`r=${texN(ic.r, 3)}`}</Tex>.</p>
            <LocationNote name="incenter" loc={m.loc.i} kind={m.kind} expectation={{ acute: "inside", right: "inside", obtuse: "inside" }} />
          </>
        )}
        {center === "centroid" && (
          <>
            <ReadTitle>Centroid</ReadTitle>
            <ReadList>
              <ReadRow label="G" value={pt(g)} />
              {medians.map((md) => (
                <ReadRow key={md.v} label={`${md.v}G : G\\text{M}_${md.v}`} value={`${texN(md.vg, 2)} : ${texN(md.gm, 2)}`} ok={Math.abs(md.vg - 2 * md.gm) < 1e-7} />
              ))}
              <ReadRow label="\text{Ratio } AG \div GM" value={texN(medians[0]!.vg / Math.max(1e-12, medians[0]!.gm), 3)} />
            </ReadList>
            <p className="mt-1 text-[12px] text-muted">
              Each median is cut 2 : 1 by the centroid, the vertex end being the longer part. <Tex>{`G=\\left(\\frac{x_1+x_2+x_3}{3},\\frac{y_1+y_2+y_3}{3}\\right)`}</Tex>
            </p>
            <LocationNote name="centroid" loc={m.loc.g} kind={m.kind} expectation={{ acute: "inside", right: "inside", obtuse: "inside" }} />
          </>
        )}
        {center === "orthocenter" && (
          <>
            <ReadTitle>Orthocenter</ReadTitle>
            <ReadList>
              <ReadRow label="H" value={pt(h)} />
              <ReadRow label="\overrightarrow{AH}\cdot\overrightarrow{BC}" value={texN(dot(sub(h, A), sub(C, B)), 3)} ok={Math.abs(dot(sub(h, A), sub(C, B))) < 1e-7} />
              <ReadRow label="\overrightarrow{BH}\cdot\overrightarrow{CA}" value={texN(dot(sub(h, B), sub(A, C)), 3)} ok={Math.abs(dot(sub(h, B), sub(A, C))) < 1e-7} />
              <ReadRow label="\overrightarrow{CH}\cdot\overrightarrow{AB}" value={texN(dot(sub(h, C), sub(B, A)), 3)} ok={Math.abs(dot(sub(h, C), sub(B, A))) < 1e-7} />
            </ReadList>
            <p className="mt-1 text-[12px] text-muted">A zero dot product means the segment from a vertex to H is perpendicular to the opposite side: the three altitudes are concurrent at H.</p>
            <LocationNote name="orthocenter" loc={m.loc.h} kind={m.kind} expectation={{ acute: "inside", right: "on", obtuse: "outside" }} />
            {m.kind === "right" && <p className="mt-1 text-[12px] text-muted">For a right triangle it sits at the vertex of the right angle.</p>}
            {m.kind === "obtuse" && <p className="mt-1 text-[12px] text-muted">The altitudes meet only when extended beyond the triangle (dashed).</p>}
          </>
        )}
        {center === "all" && (
          <>
            <ReadTitle>All four centers</ReadTitle>
            <ReadList>
              <ReadRow label="O\ \text{(circum)}" value={pt(o)} />
              <ReadRow label="G\ \text{(centroid)}" value={pt(g)} />
              <ReadRow label="H\ \text{(ortho)}" value={pt(h)} />
              <ReadRow label="I\ \text{(in)}" value={pt(ic.center)} />
            </ReadList>
            {euler.og < 1e-9 ? (
              <Verdict ok>O, G and H coincide: this is an equilateral triangle, so the Euler line collapses to a point.</Verdict>
            ) : (
              <>
                <ReadTitle>Euler line (O, G, H)</ReadTitle>
                <ReadList>
                  <ReadRow label="OG" value={texN(euler.og, 3)} />
                  <ReadRow label="GH" value={texN(euler.gh, 3)} />
                  <ReadRow label="GH \div OG" value={texN(euler.gh / euler.og, 3)} ok={Math.abs(euler.gh - 2 * euler.og) < 1e-7} />
                  <ReadRow label="\text{O, G, H collinear}" value={euler.collinear ? "\\text{yes}" : "\\text{no}"} ok={euler.collinear} />
                </ReadList>
                <p className="mt-1 text-[12px] text-muted">The centroid always lies one third of the way from O to H. The incenter is usually not on this line.</p>
              </>
            )}
          </>
        )}
      </>
    );
  }

  const euler = m.kind !== "degenerate" && center === "all" && dist(m.o, m.h) > 1e-9;
  const title = `Triangle ABC with A at ${fmt(A[0], 1)}, ${fmt(A[1], 1)}; B at ${fmt(B[0], 1)}, ${fmt(B[1], 1)}; C at ${fmt(C[0], 1)}, ${fmt(C[1], 1)}. It is ${kindLabel}. Showing ${center === "all" ? "all four centers" : center}.`;

  return (
    <Workbench
      figure={
        <Plot x={[-7, 7]} y={[-5, 5]} aspect={10 / 14} step={1} labelEvery={[2, 2]} grid axes={false} title={title}>
          {m.kind !== "degenerate" && (
            <>
              {show("circumcenter") && <CircumcenterLayer tri={tri} o={m.o} />}
              {show("incenter") && <IncenterLayer tri={tri} ic={m.ic} />}
              {show("orthocenter") && <OrthocenterLayer tri={tri} h={m.h} />}
              {show("centroid") && <CentroidLayer tri={tri} g={m.g} labels={center === "centroid"} />}
              {euler && <LongLine a={m.o} b={m.h} tone="secondary" dashed width={1.75} />}
            </>
          )}
          <Seg a={A} b={B} tone="secondary" width={2.5} />
          <Seg a={B} b={C} tone="secondary" width={2.5} />
          <Seg a={C} b={A} tone="secondary" width={2.5} />
          {tri.map((v, i) => (
            <DragPoint
              key={i}
              at={v}
              tone="secondary"
              label={NAMES[i]}
              dx={i === 1 ? 10 : -22}
              dy={i === 2 ? -12 : 20}
              keyStep={snap ? 0.5 : 0.25}
              ariaLabel={`Vertex ${NAMES[i]}. Drag or use arrow keys.`}
              valueText={`${NAMES[i]} at (${fmt(v[0], 2)}, ${fmt(v[1], 2)})`}
              onMove={(p) => setVertex(i, p)}
            />
          ))}
        </Plot>
      }
      controls={
        <ControlRow>
          <Segmented<Center>
            ariaLabel="Triangle center"
            className="flex-wrap"
            value={center}
            onChange={setCenter}
            options={[
              { value: "circumcenter", label: "Circumcenter" },
              { value: "incenter", label: "Incenter" },
              { value: "centroid", label: "Centroid" },
              { value: "orthocenter", label: "Orthocenter" },
              { value: "all", label: "All + Euler line" },
            ]}
          />
          <Segmented<string>
            ariaLabel="Triangle presets"
            size="sm"
            value={presetOf(tri)}
            onChange={(v) => v in PRESETS && setTri(PRESETS[v]!)}
            options={[
              { value: "acute", label: "Acute" },
              { value: "right", label: "Right" },
              { value: "obtuse", label: "Obtuse" },
            ]}
          />
          <Switch checked={snap} onChange={setSnap} label="Snap to half-units" />
          <Button variant="ghost" size="sm" onClick={() => setTri(PRESETS.acute!)}>
            <RotateCcw /> Reset
          </Button>
        </ControlRow>
      }
      readout={readout}
    />
  );
}

function distToSide(p: Pt, a: Pt, b: Pt): number {
  return Math.abs(cross(sub(b, a), sub(p, a))) / Math.max(1e-12, dist(a, b));
}

function presetOf(t: Tri): string {
  for (const [k, v] of Object.entries(PRESETS)) if (v.every((p, i) => p[0] === t[i]![0] && p[1] === t[i]![1])) return k;
  return "";
}
