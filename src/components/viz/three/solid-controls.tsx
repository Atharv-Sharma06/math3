"use client";

import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { Slider } from "@/components/ui/slider";
import {
  DIM_SPECS,
  SOLID_KINDS,
  SOLID_NAMES,
  fmt,
  slantInfo,
  solidMeasures,
  type Dims,
  type SolidKind,
} from "@/lib/viz-math/solids";

/** Labels for the 2-D SolidDiagram, derived from the current dimensions. */
export function diagramLabels(kind: SolidKind, d: Dims): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(d)) out[k] = fmt(v);
  const s = slantInfo(kind, d);
  if (s && kind === "cone") out.l = fmt(s.value);
  if (s && kind === "square-pyramid") out.l = fmt(s.value);
  if (s && kind === "tri-prism") out.c = fmt(s.value);
  return out;
}

export function SolidSelect({ value, onChange }: { value: SolidKind; onChange: (k: SolidKind) => void }) {
  return (
    <label className="grid gap-1.5 text-[13px] text-fg-2">
      Solid
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SolidKind)}
        className="h-8.5 w-full rounded-md border border-border bg-surface px-2 text-sm text-fg hover:border-border-strong focus-visible:outline-2 focus-visible:outline-accent"
      >
        {SOLID_KINDS.map((k) => (
          <option key={k} value={k}>
            {SOLID_NAMES[k]}
          </option>
        ))}
      </select>
    </label>
  );
}

export function DimSliders({ kind, dims, onChange }: { kind: SolidKind; dims: Dims; onChange: (next: Dims) => void }) {
  return (
    <div className="grid gap-3">
      {DIM_SPECS[kind].map((s) => (
        <Slider
          key={s.key}
          label={`$${s.label}$ (${s.name})`}
          display={`$${s.label}=${fmt(dims[s.key]!)}$`}
          value={dims[s.key]!}
          min={s.min}
          max={s.max}
          step={s.step}
          onChange={(v) => onChange({ ...dims, [s.key]: v })}
        />
      ))}
    </div>
  );
}

/** Formulas, substitution and exact + decimal results for area and volume. */
export function MeasureReadout({ kind, dims, showSlantWork }: { kind: SolidKind; dims: Dims; showSlantWork: boolean }) {
  const measures = solidMeasures(kind, dims);
  const slant = slantInfo(kind, dims);
  return (
    <div className="grid gap-4 @lg:grid-cols-2" aria-live="polite">
      {measures.map((m) => (
        <div key={m.key} className="min-w-0">
          <p className="text-[12px] text-muted">{m.name}</p>
          <div className="overflow-x-auto text-[14px]">
            <Tex>{m.formula}</Tex>
          </div>
          <div className="overflow-x-auto text-[14px]">
            <Tex>{`${m.subst}${m.result}`}</Tex>
          </div>
        </div>
      ))}
      {slant && showSlantWork && (
        <div className="min-w-0">
          <p className="text-[12px] text-muted">
            <MathText inline>{`Right triangle gives the ${slant.name} $${slant.symbol}$`}</MathText>
          </p>
          {slant.lines.map((line) => (
            <div key={line} className="overflow-x-auto text-[14px]">
              <Tex>{line}</Tex>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function describeDims(kind: SolidKind, dims: Dims): string {
  return DIM_SPECS[kind].map((s) => `${s.name} ${fmt(dims[s.key]!)}`).join(", ");
}
