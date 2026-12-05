"use client";

import { useState } from "react";
import { Plot } from "../plot";
import { Tex } from "@/components/math/tex";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import { cn } from "@/lib/utils";
import { angleOf, onCircle, sub, type Pt } from "@/lib/viz-math/geometry";
import { arcSector } from "@/lib/viz-math/geometry-arc";
import { AngleMark, ArcPath, Circ, ControlRow, Dot, DragPoint, ReadList, ReadRow, ReadTitle, Seg, Txt, Workbench, fmt, texN } from "@/lib/viz-math/geometry-kit";

type Units = "degrees" | "radians";

const O: Pt = [0, 0];
const PRESETS = [30, 45, 60, 90, 120, 135, 180, 270, 360];

const thetaTex = (deg: number) => `${deg}^\\circ`;
/** Decimal rounded to 3 places (trailing zeros trimmed). */
const dec = (v: number) => texN(v, 3);

export default function ArcSectorExplorer({ units: initialUnits = "degrees" }: { units?: Units }) {
  const [units, setUnits] = useState<Units>(initialUnits === "radians" ? "radians" : "degrees");
  const [radius, setRadius] = useState(6);
  const [deg, setDeg] = useState(120);

  const rad = units === "radians";
  const step = rad ? 15 : 1;
  const setAngle = (d: number) => setDeg(Math.min(360, Math.max(step, Math.round(d / step) * step)));
  const r = Frac.of(radius);
  const m = arcSector(r, deg);
  const rt = r.toTex();
  const radTex = piTex(m.radPi);
  const arcExact = piTex(m.arcPi);
  const areaExact = piTex(m.areaPi);
  const frac360 = `\\dfrac{${deg}}{360}`;

  const theta = rad ? radTex : thetaTex(deg);
  const start: Pt = onCircle(O, 1, 0);
  const end: Pt = onCircle(O, 1, deg % 360);
  const half = Math.min(deg, 359) / 2;

  const title = `Circle of radius ${r.toString()} with a central angle of ${deg} degrees (${fmt(m.radians, 3)} radians). Arc length ${fmt(m.arc, 3)}, sector area ${fmt(m.area, 3)}.`;

  const arcLine = rad
    ? `s = r\\theta = ${rt}\\cdot ${radTex} = ${arcExact}`
    : `s = ${frac360}\\cdot 2\\pi r = ${frac360}\\cdot 2\\pi(${rt}) = ${arcExact}`;
  const areaLine = rad
    ? `A = \\tfrac{1}{2}r^2\\theta = \\tfrac{1}{2}(${rt})^2\\left(${radTex}\\right) = ${areaExact}`
    : `A = ${frac360}\\cdot \\pi r^2 = ${frac360}\\cdot \\pi(${rt})^2 = ${areaExact}`;

  return (
    <div className="space-y-4">
      <Workbench
        figure={
          <Plot x={[-1.45, 1.45]} y={[-1.2, 1.2]} aspect={2.4 / 2.9} grid={false} axes={false} title={title}>
            <Circ c={O} r={1} tone="muted" width={1.5} />
            <ArcPath c={O} r={1} from={0} sweep={Math.min(deg, 359.9)} sector tone="accent" width={5} fillOpacity={0.16} />
            <Seg a={O} b={start} tone="secondary" width={2} />
            <Seg a={O} b={end} tone="secondary" width={2} />
            <Txt at={[0.5, 0]} dy={16} tone="secondary" italic size={14}>
              {`r = ${r.toString()}`}
            </Txt>
            {deg < 360 && <AngleMark vertex={O} from={start} to={end} radius={34} tone="accent" fillOpacity={0} />}
            <Txt at={onCircle(O, 0.3, half)} tone="accent" size={14} dy={4}>
              {rad ? "θ" : `${deg}°`}
            </Txt>
            <Txt at={onCircle(O, 1.12, half)} tone="accent" size={13} dy={4}>
              s
            </Txt>
            <Dot at={O} tone="secondary" r={3} />
            <DragPoint
              at={end}
              tone="accent"
              ariaLabel={`Terminal side of the central angle, currently ${deg} degrees. Arrow keys change the angle by ${step} degrees; Shift by ${step * 5}.`}
              valueText={`${deg} degrees`}
              onMove={(p) => {
                const a = Math.round(angleOf(sub(p, O)));
                // The angle runs counterclockwise from 0 degrees (the initial side) up to 360.
                setAngle(a === 0 ? (deg > 180 ? 360 : step) : a);
              }}
              onKey={(dir, big) => setAngle(deg + (dir.x + dir.y > 0 ? 1 : -1) * step * (big ? 5 : 1))}
            />
          </Plot>
        }
        controls={
          <div className="grid gap-3">
            <ControlRow>
              <Segmented<Units>
                ariaLabel="Angle units"
                value={units}
                onChange={(u) => {
                  setUnits(u);
                  if (u === "radians") setDeg((d) => Math.max(15, Math.round(d / 15) * 15));
                }}
                options={[
                  { value: "degrees", label: "Degrees" },
                  { value: "radians", label: "Radians" },
                ]}
              />
            </ControlRow>
            <div className="grid gap-3 @lg:grid-cols-2">
              <Slider label="Radius $r$" min={1} max={12} step={0.5} value={radius} onChange={setRadius} display={`$${rt}$`} />
              <Slider label="Central angle $\theta$" min={step} max={360} step={step} value={deg} onChange={setAngle} display={`$${theta}$`} />
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Common angles">
              {PRESETS.filter((p) => p % step === 0).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setAngle(p)}
                  aria-pressed={deg === p}
                  className={cn(
                    "h-7 rounded-md border px-2 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-accent",
                    deg === p ? "border-accent bg-accent-soft text-accent-text" : "border-border bg-surface text-fg-2 hover:bg-surface-2",
                  )}
                >
                  <Tex>{rad ? piTex(new Frac(p, 180)) : thetaTex(p)}</Tex>
                </button>
              ))}
            </div>
          </div>
        }
        readout={
          <>
            <ReadTitle>Measures</ReadTitle>
            <ReadList>
              <ReadRow label="\text{Central angle}" value={`${thetaTex(deg)} = ${radTex}\\text{ rad}`} />
              <ReadRow label="\text{Fraction of circle}" value={m.fraction.toTex()} />
              <ReadRow label="\text{Arc length } s" value={`${arcExact} \\approx ${dec(m.arc)}`} />
              <ReadRow label="\text{Sector area } A" value={`${areaExact} \\approx ${dec(m.area)}`} />
              <ReadRow label="\text{Circumference}" value={`${piTex(m.circumferencePi)} \\approx ${dec(2 * Math.PI * r.toNumber())}`} />
              <ReadRow label="\text{Circle area}" value={`${piTex(m.circleAreaPi)} \\approx ${dec(Math.PI * r.toNumber() ** 2)}`} />
            </ReadList>
            <p className="mt-2 text-[12px] text-muted">
              The sector is <Tex>{m.fraction.toTex()}</Tex> of the circle, so both the arc length and the area are that same fraction of the whole.
            </p>
          </>
        }
      />
      <section aria-label="Substitution" className="rounded-lg border border-border bg-surface p-4">
        <h3 className="mb-2 text-sm font-semibold text-fg">{rad ? "Radian formulas (θ in radians)" : "Degree formulas"}</h3>
        <div className="grid gap-3 @2xl:grid-cols-2">
          <div className="min-w-0">
            <p className="text-[13px] text-fg-2">Arc length</p>
            <Tex display className="text-[15px]">{arcLine}</Tex>
            <Tex display className="text-[14px] text-muted">{`s \\approx ${dec(m.arc)}`}</Tex>
          </div>
          <div className="min-w-0">
            <p className="text-[13px] text-fg-2">Sector area</p>
            <Tex display className="text-[15px]">{areaLine}</Tex>
            <Tex display className="text-[14px] text-muted">{`A \\approx ${dec(m.area)}`}</Tex>
          </div>
        </div>
        {rad && (
          <p className="mt-2 text-[13px] text-fg-2">
            With <Tex>{`\\theta`}</Tex> in radians, <Tex>{`s = r\\theta`}</Tex> and <Tex>{`A = \\tfrac12 r^2\\theta`}</Tex> match the degree formulas, using{" "}
            <Tex>{`\\theta_{\\text{rad}} = \\dfrac{\\theta^\\circ}{180}\\pi = ${radTex}`}</Tex>.
          </p>
        )}
      </section>
    </div>
  );
}
