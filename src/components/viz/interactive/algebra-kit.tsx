"use client";

/**
 * Small layout + input helpers shared by the algebra visualizations
 * (polynomial / rational / exponential families).
 */
import { useId, useState, type ReactNode } from "react";
import { Frac } from "@/lib/math/frac";
import { parseFracText } from "@/lib/viz-math/polynomial";
import { inputClass } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/** Figure on the left, controls + readout in a side panel from 1024px. */
export function VizLayout({ figure, controls, readout, className }: { figure: ReactNode; controls?: ReactNode; readout?: ReactNode; className?: string }) {
  return (
    <div className={cn("grid min-w-0 gap-4 @4xl:grid-cols-[minmax(0,1fr)_280px]", className)}>
      <div className="min-w-0 space-y-3">{figure}</div>
      <div className="min-w-0 space-y-4">
        {controls && <div className="space-y-3.5">{controls}</div>}
        {readout}
      </div>
    </div>
  );
}

/** Live readout box (announced politely to screen readers). */
export function Readout({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <section aria-label={label ?? "Readout"} aria-live="polite" className={cn("min-w-0 space-y-2 rounded-lg border border-border bg-surface-2 p-3 text-[13px] text-fg-2", className)}>
      {children}
    </section>
  );
}

export function Group({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("space-y-2", className)}>
      <h3 className="text-[13px] font-medium text-fg">{title}</h3>
      {children}
    </div>
  );
}

/** A figure panel: hairline border, surface background. */
export function Figure({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("overflow-hidden rounded-lg border border-border bg-surface p-2", className)}>{children}</div>;
}

/** Integer input that lets the user type freely, and commits valid in-range values. */
export function IntField({
  label,
  value,
  onChange,
  min,
  max,
  className,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  className?: string;
}) {
  const id = useId();
  const [text, setText] = useState(String(value));
  const [prev, setPrev] = useState(value);
  if (prev !== value) {
    setPrev(value);
    setText(String(value));
  }
  const bad = text !== "" && !(/^-?\d+$/.test(text) && Number(text) >= min && Number(text) <= max);
  return (
    <div className={cn("grid gap-1", className)}>
      <label htmlFor={id} className="text-[12px] text-muted">
        {label}
      </label>
      <input
        id={id}
        inputMode="numeric"
        value={text}
        aria-invalid={bad}
        onChange={(e) => {
          const t = e.target.value.replace("−", "-");
          setText(t);
          if (/^-?\d+$/.test(t)) {
            const n = Number(t);
            if (n >= min && n <= max) onChange(n);
          }
        }}
        onBlur={() => setText(String(value))}
        className={cn(inputClass, "h-8 px-2 tabular-nums", bad && "border-danger focus:border-danger focus:ring-danger/25")}
      />
    </div>
  );
}

/** Rational-number input ("3", "-1/2", "2.5"). */
export function FracField({
  label,
  value,
  onChange,
  min = -20,
  max = 20,
  className,
}: {
  label: string;
  value: Frac;
  onChange: (v: Frac) => void;
  min?: number;
  max?: number;
  className?: string;
}) {
  const id = useId();
  const [text, setText] = useState(value.toString());
  const [prev, setPrev] = useState(value);
  if (!prev.equals(value)) {
    setPrev(value);
    const p = parseFracText(text);
    if (!(p && p.equals(value))) setText(value.toString());
  }
  const parsed = parseFracText(text);
  const bad = text !== "" && (!parsed || parsed.toNumber() < min || parsed.toNumber() > max);
  return (
    <div className={cn("grid gap-1", className)}>
      <label htmlFor={id} className="text-[12px] text-muted">
        {label}
      </label>
      <input
        id={id}
        value={text}
        aria-invalid={bad}
        onChange={(e) => {
          const t = e.target.value.replace("−", "-");
          setText(t);
          const p = parseFracText(t);
          if (p && p.toNumber() >= min && p.toNumber() <= max) onChange(p);
        }}
        onBlur={() => setText(value.toString())}
        className={cn(inputClass, "h-8 px-2 tabular-nums", bad && "border-danger focus:border-danger focus:ring-danger/25")}
      />
    </div>
  );
}

/** Format a number for text/LaTeX without trailing noise. */
export function fmt(v: number, places = 3): string {
  if (!Number.isFinite(v)) return "\\text{undefined}";
  const r = Math.round(v * 10 ** places) / 10 ** places;
  return `${Object.is(r, -0) ? 0 : r}`;
}

/** Large values get thousands separators in LaTeX-safe form. */
export function fmtBig(v: number, places = 2): string {
  if (!Number.isFinite(v)) return "\\text{undefined}";
  return v.toLocaleString("en-US", { maximumFractionDigits: places }).replace(/,/g, "{,}");
}
