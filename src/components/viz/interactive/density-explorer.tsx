"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { Tex } from "@/components/math/tex";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  REFERENCE_MATERIALS,
  buoyancyInWater,
  closestMaterial,
  convertArea,
  convertMass,
  convertVolume,
  densityFromGramsPerCm3,
  densityToGramsPerCm3,
  halton,
  perArea,
  regionArea,
  solidVolume,
  type LengthUnit,
  type MassDensityUnit,
  type MassUnit,
  type RegionShape,
  type SolidShape,
} from "@/lib/viz-math/geometry-density";
import { ReadList, ReadRow, ReadTitle, Verdict, Workbench, selectClass, texN } from "@/lib/viz-math/geometry-kit";

type Mode = "population" | "mass";

/** Thousands separators that KaTeX renders without a stray gap. */
function texBig(v: number, places = 2): string {
  const r = Number(v.toFixed(places));
  return r.toLocaleString("en-US", { maximumFractionDigits: places }).replace(/,/g, "{,}");
}

/** Plain text with thousands separators. */
function big(v: number, places = 2): string {
  return Number(v.toFixed(places)).toLocaleString("en-US", { maximumFractionDigits: places });
}

/** Text input that keeps what the person types and reports a valid positive number. */
function NumField({ label, value, onValid, unit, hint }: { label: string; value: string; onValid: (text: string) => void; unit?: string; hint?: string }) {
  const id = useId();
  const n = Number(value);
  const bad = value.trim() === "" || !Number.isFinite(n) || n <= 0;
  return (
    <div className="grid gap-1">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex items-center gap-2">
        <Input
          id={id}
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onValid(e.target.value)}
          aria-invalid={bad}
          aria-describedby={hint ? `${id}-h` : undefined}
          className={cn("max-w-40 tabular-nums", bad && "border-danger")}
        />
        {unit && <span className="text-[13px] text-muted">{unit}</span>}
      </div>
      {bad ? (
        <p id={`${id}-h`} className="text-[12px] text-danger">
          Enter a positive number.
        </p>
      ) : (
        hint && (
          <p id={`${id}-h`} className="text-[12px] text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

const pos = (t: string): number | null => {
  const n = Number(t.replace(/,/g, ""));
  return t.trim() !== "" && Number.isFinite(n) && n > 0 ? n : null;
};

/* ================================================================== */
/* Population density                                                 */
/* ================================================================== */

const SHAPES: { value: RegionShape; label: string }[] = [
  { value: "rectangle", label: "Rectangle" },
  { value: "circle", label: "Circle" },
  { value: "triangle", label: "Triangle" },
  { value: "trapezoid", label: "Trapezoid" },
];

const DIM_NAMES: Record<RegionShape, [string, string?, string?]> = {
  rectangle: ["length", "width"],
  circle: ["radius"],
  triangle: ["base", "height"],
  trapezoid: ["base 1", "base 2", "height"],
};

const AREA_FORMULA: Record<RegionShape, (p: string, q: string, s: string) => string> = {
  rectangle: (p, q) => `A = \\ell w = ${p}\\cdot ${q}`,
  circle: (p) => `A = \\pi r^2 = \\pi(${p})^2`,
  triangle: (p, q) => `A = \\tfrac{1}{2}bh = \\tfrac{1}{2}(${p})(${q})`,
  trapezoid: (p, q, s) => `A = \\tfrac{1}{2}(b_1+b_2)h = \\tfrac{1}{2}(${p}+${q})(${s})`,
};

function niceDot(n: number): number {
  const raw = Math.max(1, n / 200);
  const pow = 10 ** Math.floor(Math.log10(raw));
  const m = raw / pow;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * pow;
}

function RegionFigure({ shape, p, q, s, unit, pop }: { shape: RegionShape; p: number; q: number; s: number; unit: LengthUnit; pop: number }) {
  const W = 400;
  const H = 250;
  const boxW = 300;
  const boxH = 160;
  const wUnits = shape === "circle" ? 2 * p : shape === "trapezoid" ? Math.max(p, q) : p;
  const hUnits = shape === "circle" ? 2 * p : shape === "rectangle" ? q : shape === "triangle" ? q : s;
  const k = Math.min(boxW / wUnits, boxH / hUnits);
  const w = wUnits * k;
  const h = hUnits * k;
  const x0 = (W - w) / 2;
  const y0 = 18 + (boxH - h) / 2;
  const cx = x0 + w / 2;

  const outline: ReactNode = useMemo(() => {
    switch (shape) {
      case "rectangle":
        return <rect x={x0} y={y0} width={w} height={h} />;
      case "circle":
        return <circle cx={cx} cy={y0 + h / 2} r={w / 2} />;
      case "triangle":
        return <polygon points={`${x0},${y0 + h} ${x0 + w},${y0 + h} ${cx},${y0}`} />;
      case "trapezoid": {
        const b1 = p * k;
        const b2 = q * k;
        return <polygon points={`${cx - b1 / 2},${y0 + h} ${cx + b1 / 2},${y0 + h} ${cx + b2 / 2},${y0} ${cx - b2 / 2},${y0}`} />;
      }
    }
  }, [shape, x0, y0, w, h, cx, p, q, k]);

  const inside = (u: number, v: number): boolean => {
    // u, v in [0,1] across the bounding box, v down from the top
    switch (shape) {
      case "rectangle":
        return true;
      case "circle":
        return (u - 0.5) ** 2 + (v - 0.5) ** 2 <= 0.25;
      case "triangle":
        return Math.abs(u - 0.5) <= (v * 0.5) * 1;
      case "trapezoid": {
        const top = (q * k) / w;
        const bottom = (p * k) / w;
        const half = (top + (bottom - top) * v) / 2;
        return Math.abs(u - 0.5) <= half;
      }
    }
  };

  const per = niceDot(pop);
  const count = Math.min(420, Math.max(1, Math.round(pop / per)));
  const dots = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 1; out.length < count && i < 30000; i++) {
      const u = halton(i, 2);
      const v = halton(i, 3);
      if (inside(u, v)) out.push([x0 + u * w, y0 + v * h]);
    }
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, shape, x0, y0, w, h, p, q, k]);

  const dimLabel = (v: number) => `${texPlain(v)} ${unit}`;
  const wLabel = shape === "circle" ? `r = ${dimLabel(p)}` : shape === "trapezoid" ? `b₁ = ${dimLabel(p)}` : shape === "triangle" ? `b = ${dimLabel(p)}` : `${dimLabel(p)}`;
  const hLabel = shape === "circle" ? "" : shape === "trapezoid" ? `h = ${dimLabel(s)}` : shape === "triangle" ? `h = ${dimLabel(q)}` : `${dimLabel(q)}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full select-none" role="img" aria-label={`${shape} region with ${big(pop, 0)} people, drawn as ${dots.length} dots of ${big(per, 0)} people each`}>
      <g className="fill-accent-soft stroke-accent" strokeWidth={2} strokeLinejoin="round">
        {outline}
      </g>
      <g className="fill-accent">
        {dots.map((d, i) => (
          <circle key={i} cx={d[0]} cy={d[1]} r={2.1} opacity={0.75} />
        ))}
      </g>
      {shape === "circle" && <line x1={cx} y1={y0 + h / 2} x2={cx + w / 2} y2={y0 + h / 2} className="stroke-fg-2" strokeWidth={1.5} strokeDasharray="5 4" />}
      {shape === "trapezoid" && (
        <text x={cx} y={y0 - 4} textAnchor="middle" fontSize={12} className="fill-fg-2" style={{ paintOrder: "stroke" }}>
          b₂ = {dimLabel(q)}
        </text>
      )}
      <text x={cx} y={y0 + h + 18} textAnchor="middle" fontSize={13} className="fill-fg" style={{ paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>
        {wLabel}
      </text>
      {hLabel && (
        <text x={Math.min(W - 6, x0 + w + 10)} y={y0 + h / 2 + 4} fontSize={13} className="fill-fg" textAnchor={x0 + w + 10 > W - 90 ? "end" : "start"} style={{ paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}>
          {hLabel}
        </text>
      )}
      <text x={8} y={H - 8} fontSize={12} className="fill-muted">
        1 dot ≈ {big(per, 0)} {per === 1 ? "person" : "people"}. Drawn to fit; compare using the numbers.
      </text>
    </svg>
  );
}

const texPlain = (v: number) => String(Number(v.toFixed(2)));

function PopulationDensity() {
  const [shape, setShape] = useState<RegionShape>("rectangle");
  const [dims, setDims] = useState({ p: 20, q: 12, s: 8 });
  const [unit, setUnit] = useState<"mi" | "km">("mi");
  const [report, setReport] = useState<"mi" | "km">("mi");
  const [popText, setPopText] = useState("480000");
  const [find, setFind] = useState<"density" | "population">("density");
  const [densText, setDensText] = useState("5000");
  const [compare, setCompare] = useState(true);
  const [popB, setPopB] = useState("1250000");
  const [areaB, setAreaB] = useState("340");
  const [unitB, setUnitB] = useState<"mi" | "km">("km");

  const area = regionArea(shape, dims);
  const areaIn = (u: LengthUnit) => convertArea(area.value, unit, u);
  const areaReport = areaIn(report);
  const popN = pos(popText);
  const densIn = pos(densText);
  const sq = (u: string) => `\\text{${u}}^2`;

  // Compute population and density in the reporting unit
  let population: number | null = popN;
  let density: number | null = popN ? perArea(popN, areaReport) : null;
  if (find === "population") {
    density = densIn;
    population = densIn ? densIn * areaReport : null;
  }

  const pop = population ?? 1;
  const names = DIM_NAMES[shape];
  const dimRows: { key: "p" | "q" | "s"; label: string }[] = names.map((n, i) => ({ key: (["p", "q", "s"] as const)[i]!, label: n! }));

  const pStr = texPlain(dims.p);
  const qStr = texPlain(dims.q);
  const sStr = texPlain(dims.s);
  const areaCalc = AREA_FORMULA[shape](pStr, qStr, sStr);
  const areaVal = area.piCoeff !== null ? `${texPlain(area.piCoeff)}\\pi \\approx ${texBig(area.value)}` : texBig(area.value);

  // comparison with region B
  const aB = pos(areaB);
  const pB = pos(popB);
  const unitSwitch = unitB !== report;
  const areaBReport = aB ? convertArea(aB, unitB, report) : null;
  const densB = pB && areaBReport ? pB / areaBReport : null;
  const ratio = density && densB ? density / densB : null;

  return (
    <Workbench
      figure={
        <div className="rounded-lg border border-border bg-surface p-2">
          <RegionFigure shape={shape} p={dims.p} q={dims.q} s={dims.s} unit={unit} pop={pop} />
        </div>
      }
      controls={
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Segmented<RegionShape> ariaLabel="Region shape" className="flex-wrap" value={shape} onChange={setShape} options={SHAPES} />
            <Segmented<"mi" | "km">
              ariaLabel="Length unit for the region"
              size="sm"
              value={unit}
              onChange={setUnit}
              options={[
                { value: "mi", label: "miles" },
                { value: "km", label: "kilometers" },
              ]}
            />
          </div>
          <div className="grid gap-3 @lg:grid-cols-2">
            {dimRows.map((d) => (
              <Slider
                key={d.key}
                label={`Region ${d.label}`}
                min={1}
                max={100}
                step={0.5}
                value={dims[d.key]}
                onChange={(v) => setDims((x) => ({ ...x, [d.key]: v }))}
                display={`${texPlain(dims[d.key])} ${unit}`}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-start gap-4">
            <div className="grid gap-1">
              <span className="text-[12px] font-medium text-muted">Find</span>
              <Segmented<"density" | "population"> ariaLabel="What to find" size="sm" value={find} onChange={setFind} options={[{ value: "density", label: "Density" }, { value: "population", label: "Population" }]} />
            </div>
            {find === "density" ? (
              <NumField label="Population" value={popText} onValid={setPopText} unit="people" />
            ) : (
              <NumField label="Population density" value={densText} onValid={setDensText} unit={`people per sq ${report}`} />
            )}
            <div className="grid gap-1">
              <span className="text-[12px] font-medium text-muted">Report per</span>
              <Segmented<"mi" | "km"> ariaLabel="Report density per square" size="sm" value={report} onChange={setReport} options={[{ value: "mi", label: "sq mi" }, { value: "km", label: "sq km" }]} />
            </div>
          </div>
          <div className="grid gap-3 border-t border-border pt-3">
            <Switch checked={compare} onChange={setCompare} label="Compare with a second region" />
            {compare && (
              <div className="flex flex-wrap items-start gap-4">
                <NumField label="Region B population" value={popB} onValid={setPopB} unit="people" />
                <NumField label="Region B area" value={areaB} onValid={setAreaB} />
                <div className="grid gap-1">
                  <span className="text-[12px] font-medium text-muted">Area unit</span>
                  <select aria-label="Region B area unit" className={selectClass} value={unitB} onChange={(e) => setUnitB(e.target.value as "mi" | "km")}>
                    <option value="mi">square miles</option>
                    <option value="km">square kilometers</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      }
      readout={
        <>
          <ReadTitle>Region A</ReadTitle>
          <Tex display className="text-[14px]">{`${areaCalc} = ${areaVal}\\ ${sq(unit)}`}</Tex>
          {unit !== report && <Tex display className="text-[14px]">{`${texBig(area.value)}\\ ${sq(unit)} \\times ${texBig(convertArea(1, unit, report), 6)}\\tfrac{${sq(report)}}{${sq(unit)}} \\approx ${texBig(areaReport)}\\ ${sq(report)}`}</Tex>}
          {find === "density" ? (
            density !== null && popN !== null ? (
              <>
                <Tex display className="text-[14px]">{`D = \\dfrac{\\text{population}}{\\text{area}} = \\dfrac{${texBig(popN, 0)}}{${texBig(areaReport)}} \\approx ${texBig(density)}`}</Tex>
                <Verdict ok>
                  About {big(density)} people per square {report === "mi" ? "mile" : "kilometer"}.
                </Verdict>
              </>
            ) : (
              <Verdict ok={false}>Enter a population greater than 0.</Verdict>
            )
          ) : population !== null && densIn !== null ? (
            <>
              <Tex display className="text-[14px]">{`\\text{population} = D\\cdot A = ${texBig(densIn, 2)}\\cdot ${texBig(areaReport)} \\approx ${texBig(population, 0)}`}</Tex>
              <Verdict ok>About {big(population, 0)} people live in the region.</Verdict>
            </>
          ) : (
            <Verdict ok={false}>Enter a density greater than 0.</Verdict>
          )}
          {compare && density !== null && (
            <div className="mt-3 border-t border-border pt-3">
              <ReadTitle>Compare</ReadTitle>
              {densB !== null && pB !== null && aB !== null ? (
                <>
                  <ReadList>
                    <ReadRow label="D_A" value={`${texBig(density)}\\ \\text{per ${report}}^2`} />
                    <ReadRow label="D_B" value={`${texBig(densB)}\\ \\text{per ${report}}^2`} />
                  </ReadList>
                  {unitSwitch && (
                    <p className="mt-1 text-[12px] text-muted">
                      Region B&apos;s area converted: <Tex>{`${texBig(aB)}\\ ${sq(unitB)} \\approx ${texBig(areaBReport!)}\\ ${sq(report)}`}</Tex>
                    </p>
                  )}
                  <DensityBars a={density} b={densB} />
                  {ratio !== null && (
                    <p className="mt-2 text-[13px] text-fg-2">
                      Region {ratio >= 1 ? "A" : "B"} is about <strong>{ratio >= 1 ? texN(ratio, 2) : texN(1 / ratio, 2)} times</strong> as dense as region {ratio >= 1 ? "B" : "A"}.
                    </p>
                  )}
                </>
              ) : (
                <p className="text-[13px] text-danger">Enter a positive population and area for region B.</p>
              )}
            </div>
          )}
        </>
      }
    />
  );
}

function DensityBars({ a, b }: { a: number; b: number }) {
  const max = Math.max(a, b);
  const row = (name: string, v: number, cls: string) => (
    <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2">
      <span className="text-[12px] text-muted">{name}</span>
      <div className="h-3 rounded-sm bg-surface-2" role="img" aria-label={`Region ${name} density ${big(v)}`}>
        <div className={cn("h-full rounded-sm", cls)} style={{ width: `${Math.max(2, (v / max) * 100)}%` }} />
      </div>
    </div>
  );
  return (
    <div className="mt-2 grid gap-1.5">
      {row("A", a, "bg-accent")}
      {row("B", b, "bg-fg-2")}
    </div>
  );
}

/* ================================================================== */
/* Mass density                                                        */
/* ================================================================== */

const SOLIDS: { value: SolidShape; label: string }[] = [
  { value: "rect-prism", label: "Rectangular prism" },
  { value: "cylinder", label: "Cylinder" },
  { value: "sphere", label: "Sphere" },
];

const SOLID_DIMS: Record<SolidShape, string[]> = {
  "rect-prism": ["length", "width", "height"],
  cylinder: ["radius", "height"],
  sphere: ["radius"],
};

const DENSITY_UNITS: { value: MassDensityUnit; label: string; tex: string }[] = [
  { value: "g/cm3", label: "g/cm³", tex: "\\dfrac{\\text{g}}{\\text{cm}^3}" },
  { value: "kg/m3", label: "kg/m³", tex: "\\dfrac{\\text{kg}}{\\text{m}^3}" },
  { value: "lb/ft3", label: "lb/ft³", tex: "\\dfrac{\\text{lb}}{\\text{ft}^3}" },
];

function SolidFigure({ shape, p, q, s, unit }: { shape: SolidShape; p: number; q: number; s: number; unit: LengthUnit }) {
  const W = 400;
  const H = 250;
  const lab = (v: number) => `${texPlain(v)} ${unit}`;
  const halo = { paintOrder: "stroke" as const, stroke: "var(--surface)", strokeWidth: 4 };
  if (shape === "rect-prism") {
    // cabinet projection: front l x h, depth w at 40% and 35 degrees
    const depthK = 0.42;
    const total = (p + q * depthK) ;
    const totalH = (s + q * depthK * 0.7);
    const k = Math.min(250 / total, 130 / totalH);
    const fw = p * k, fh = s * k;
    const dx = q * k * depthK, dy = q * k * depthK * 0.7;
    const x0 = (W - (fw + dx)) / 2, y0 = 30 + dy + (130 - (fh + dy)) / 2;
    const f = { x: x0, y: y0, w: fw, h: fh };
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full select-none" role="img" aria-label={`Rectangular prism ${lab(p)} by ${lab(q)} by ${lab(s)}`}>
        <g className="stroke-fg-2" strokeWidth={2} strokeLinejoin="round">
          <polygon points={`${f.x},${f.y} ${f.x + dx},${f.y - dy} ${f.x + fw + dx},${f.y - dy} ${f.x + fw},${f.y}`} className="fill-surface-3" />
          <polygon points={`${f.x + fw},${f.y} ${f.x + fw + dx},${f.y - dy} ${f.x + fw + dx},${f.y + fh - dy} ${f.x + fw},${f.y + fh}`} className="fill-surface-2" />
          <rect x={f.x} y={f.y} width={fw} height={fh} className="fill-accent-soft" />
        </g>
        <g fontSize={13} className="fill-fg" style={halo}>
          <text x={f.x + fw / 2} y={f.y + fh + 18} textAnchor="middle">{`ℓ = ${lab(p)}`}</text>
          <text x={f.x - 8} y={f.y + fh / 2 + 4} textAnchor="end">{`h = ${lab(s)}`}</text>
          <text x={f.x + fw + dx / 2 + 8} y={f.y - dy / 2 - 8} textAnchor="start">{`w = ${lab(q)}`}</text>
        </g>
      </svg>
    );
  }
  if (shape === "cylinder") {
    const k = Math.min(110 / p, 130 / (q + p * 0.7));
    const rx = p * k;
    const ry = rx * 0.35;
    const h = q * k;
    const cx = W / 2;
    const top = 40 + ry;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full select-none" role="img" aria-label={`Cylinder with radius ${lab(p)} and height ${lab(q)}`}>
        <g className="stroke-fg-2" strokeWidth={2}>
          <path d={`M${cx - rx},${top} v${h} a${rx},${ry} 0 0 0 ${2 * rx},0 v${-h}`} className="fill-accent-soft" />
          <ellipse cx={cx} cy={top} rx={rx} ry={ry} className="fill-surface-3" />
        </g>
        <line x1={cx} y1={top} x2={cx + rx} y2={top} className="stroke-fg-2" strokeDasharray="5 4" strokeWidth={1.5} />
        <g fontSize={13} className="fill-fg" style={halo}>
          <text x={cx + rx / 2} y={top - 6} textAnchor="middle">{`r = ${lab(p)}`}</text>
          <text x={cx + rx + 10} y={top + h / 2 + 4}>{`h = ${lab(q)}`}</text>
        </g>
      </svg>
    );
  }
  const r = Math.min(75, 75);
  const cx = W / 2;
  const cy = 120;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full select-none" role="img" aria-label={`Sphere with radius ${lab(p)}`}>
      <g className="stroke-fg-2" strokeWidth={2}>
        <circle cx={cx} cy={cy} r={r} className="fill-accent-soft" />
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.32} fill="none" strokeDasharray="5 4" strokeWidth={1.5} />
        <line x1={cx} y1={cy} x2={cx + r} y2={cy} />
      </g>
      <circle cx={cx} cy={cy} r={3} className="fill-fg-2" />
      <text x={cx + r / 2} y={cy - 7} textAnchor="middle" fontSize={13} className="fill-fg" style={halo}>{`r = ${lab(p)}`}</text>
    </svg>
  );
}

function MassDensity() {
  const [shape, setShape] = useState<SolidShape>("rect-prism");
  const [dims, setDims] = useState({ p: 10, q: 5, s: 4 });
  const [unit, setUnit] = useState<LengthUnit>("cm");
  const [massText, setMassText] = useState("540");
  const [massUnit, setMassUnit] = useState<MassUnit>("g");
  const [find, setFind] = useState<"density" | "mass">("density");
  const [densText, setDensText] = useState("2.7");
  const [dUnit, setDUnit] = useState<MassDensityUnit>("g/cm3");

  const vol = solidVolume(shape, dims);
  const volCm3 = convertVolume(vol.value, unit, "cm");
  const m = pos(massText);
  const dIn = pos(densText);

  // density in g/cm³ (the common currency), and mass in grams
  let gcm3: number | null = null;
  let massG: number | null = null;
  if (find === "density") {
    massG = m !== null ? convertMass(m, massUnit, "g") : null;
    gcm3 = massG !== null && volCm3 > 0 ? massG / volCm3 : null;
  } else if (dIn !== null) {
    gcm3 = densityToGramsPerCm3(dIn, dUnit);
    massG = gcm3 * volCm3;
  }

  const names = SOLID_DIMS[shape];
  const keys = ["p", "q", "s"] as const;
  const p = texPlain(dims.p), q = texPlain(dims.q), s = texPlain(dims.s);
  const volFormula =
    shape === "rect-prism" ? `V = \\ell w h = ${p}\\cdot ${q}\\cdot ${s}` : shape === "cylinder" ? `V = \\pi r^2 h = \\pi(${p})^2(${q})` : `V = \\tfrac{4}{3}\\pi r^3 = \\tfrac{4}{3}\\pi(${p})^3`;
  const volExact = vol.piCoeff !== null ? `${texBig(vol.piCoeff, 3)}\\pi \\approx ${texBig(vol.value)}` : texBig(vol.value);
  const unit3 = `\\text{${unit}}^3`;
  const dUnitTex = DENSITY_UNITS.find((u) => u.value === dUnit)!.tex;
  const mUnitTex = `\\text{${massUnit}}`;
  const buoy = gcm3 !== null ? buoyancyInWater(gcm3) : null;
  const closest = gcm3 !== null ? closestMaterial(gcm3) : null;
  const reportVal = gcm3 !== null ? densityFromGramsPerCm3(gcm3, dUnit) : null;

  const ranking =
    gcm3 === null
      ? []
      : [...REFERENCE_MATERIALS.map((r) => ({ name: r.name, d: r.density, you: false })), { name: "Your object", d: gcm3, you: true }].sort((x, y) => x.d - y.d);

  return (
    <Workbench
      figure={
        <div className="rounded-lg border border-border bg-surface p-2">
          <SolidFigure shape={shape} p={dims.p} q={dims.q} s={dims.s} unit={unit} />
        </div>
      }
      controls={
        <div className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Segmented<SolidShape> ariaLabel="Solid" className="flex-wrap" value={shape} onChange={setShape} options={SOLIDS} />
            <Segmented<LengthUnit>
              ariaLabel="Length unit"
              size="sm"
              value={unit}
              onChange={setUnit}
              options={[
                { value: "cm", label: "cm" },
                { value: "m", label: "m" },
                { value: "in", label: "in" },
                { value: "ft", label: "ft" },
              ]}
            />
          </div>
          <div className="grid gap-3 @lg:grid-cols-2">
            {names.map((n, i) => (
              <Slider key={n} label={`Solid ${n}`} min={1} max={100} step={0.5} value={dims[keys[i]!]} onChange={(v) => setDims((x) => ({ ...x, [keys[i]!]: v }))} display={`${texPlain(dims[keys[i]!])} ${unit}`} />
            ))}
          </div>
          <div className="flex flex-wrap items-start gap-4">
            <div className="grid gap-1">
              <span className="text-[12px] font-medium text-muted">Find</span>
              <Segmented<"density" | "mass"> ariaLabel="What to find" size="sm" value={find} onChange={setFind} options={[{ value: "density", label: "Density" }, { value: "mass", label: "Mass" }]} />
            </div>
            {find === "density" ? (
              <>
                <NumField label="Mass" value={massText} onValid={setMassText} />
                <div className="grid gap-1">
                  <span className="text-[12px] font-medium text-muted">Mass unit</span>
                  <Segmented<MassUnit> ariaLabel="Mass unit" size="sm" value={massUnit} onChange={setMassUnit} options={[{ value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "lb", label: "lb" }]} />
                </div>
              </>
            ) : (
              <NumField label="Density" value={densText} onValid={setDensText} />
            )}
            <div className="grid gap-1">
              <span className="text-[12px] font-medium text-muted">{find === "mass" ? "Density unit" : "Report density in"}</span>
              <select aria-label="Density unit" className={selectClass} value={dUnit} onChange={(e) => setDUnit(e.target.value as MassDensityUnit)}>
                {DENSITY_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            {find === "mass" && (
              <div className="grid gap-1">
                <span className="text-[12px] font-medium text-muted">Show mass in</span>
                <Segmented<MassUnit> ariaLabel="Mass unit for the answer" size="sm" value={massUnit} onChange={setMassUnit} options={[{ value: "g", label: "g" }, { value: "kg", label: "kg" }, { value: "lb", label: "lb" }]} />
              </div>
            )}
          </div>
        </div>
      }
      readout={
        <>
          <ReadTitle>Volume</ReadTitle>
          <Tex display className="text-[14px]">{`${volFormula} = ${volExact}\\ ${unit3}`}</Tex>
          {unit !== "cm" && (
            <Tex display className="text-[14px]">{`${texBig(vol.value)}\\ ${unit3} \\approx ${texBig(volCm3)}\\ \\text{cm}^3`}</Tex>
          )}
          {gcm3 !== null && massG !== null && reportVal !== null ? (
            <>
              <ReadTitle>{find === "density" ? "Density" : "Mass"}</ReadTitle>
              {find === "density" && m !== null ? (
                <>
                  {massUnit !== "g" && <Tex display className="text-[14px]">{`${texBig(m)}\\ ${mUnitTex} = ${texBig(massG)}\\ \\text{g}`}</Tex>}
                  <Tex display className="text-[14px]">{`D = \\dfrac{m}{V} = \\dfrac{${texBig(massG)}\\ \\text{g}}{${texBig(volCm3)}\\ \\text{cm}^3} \\approx ${texBig(gcm3, 4)}\\ \\dfrac{\\text{g}}{\\text{cm}^3}`}</Tex>
                  {dUnit !== "g/cm3" && <Tex display className="text-[14px]">{`\\approx ${texBig(reportVal, 3)}\\ ${dUnitTex}`}</Tex>}
                </>
              ) : dIn !== null ? (
                <>
                  {dUnit !== "g/cm3" && <Tex display className="text-[14px]">{`${texBig(dIn)}\\ ${dUnitTex} = ${texBig(gcm3, 4)}\\ \\dfrac{\\text{g}}{\\text{cm}^3}`}</Tex>}
                  <Tex display className="text-[14px]">{`m = D\\cdot V = ${texBig(gcm3, 4)}\\cdot ${texBig(volCm3)} \\approx ${texBig(massG)}\\ \\text{g}`}</Tex>
                  {massUnit !== "g" && <Tex display className="text-[14px]">{`\\approx ${texBig(convertMass(massG, "g", massUnit), 4)}\\ ${mUnitTex}`}</Tex>}
                </>
              ) : null}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {buoy && (
                  <Badge tone={buoy === "floats" ? "success" : buoy === "sinks" ? "warning" : "neutral"}>
                    {buoy === "floats" ? "Floats in water" : buoy === "sinks" ? "Sinks in water" : "Neutrally buoyant"}
                  </Badge>
                )}
                {closest && closest.relDiff < 0.05 && <Badge tone="accent">Close to {closest.name.toLowerCase()}</Badge>}
              </div>
              <p className="mt-1 text-[12px] text-muted">Water is 1 g/cm³ (1000 kg/m³). An object floats when its density is less than the liquid&apos;s.</p>
              <ol className="mt-3 grid list-none gap-1 p-0 text-[13px]" aria-label="Density ranking, lowest to highest">
                {ranking.map((r) => (
                  <li key={r.name} className={cn("flex items-baseline justify-between rounded-md px-2 py-1", r.you ? "bg-accent-soft text-accent-text" : "text-fg-2")}>
                    <span>{r.name}</span>
                    <span className="tabular-nums">{texN(r.d, 3)} g/cm³</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <Verdict ok={false}>Enter a positive {find === "density" ? "mass" : "density"} to see the result.</Verdict>
          )}
        </>
      }
    />
  );
}

/* ================================================================== */

export default function DensityExplorer({ mode: initial = "population" }: { mode?: Mode }) {
  const [mode, setMode] = useState<Mode>(initial === "mass" ? "mass" : "population");
  return (
    <div className="space-y-4">
      <Segmented<Mode>
        ariaLabel="Kind of density"
        value={mode}
        onChange={setMode}
        options={[
          { value: "population", label: "Population density (per area)" },
          { value: "mass", label: "Mass density (per volume)" },
        ]}
      />
      {mode === "population" ? <PopulationDensity /> : <MassDensity />}
    </div>
  );
}
