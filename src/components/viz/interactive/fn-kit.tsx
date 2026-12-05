"use client";

/**
 * Small shared building blocks for the function visualizations: responsive
 * layout, readout box, numeric text field and a user-started sweep animation.
 */
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/input";

/** Figure first; a side panel appears next to it when the container is wide. */
export function VizLayout({ figure, side, className }: { figure: ReactNode; side: ReactNode; className?: string }) {
  return (
    <div className={cn("@container w-full min-w-0", className)}>
      <div className="grid min-w-0 gap-4 @min-[860px]:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">{figure}</div>
        <div className="grid min-w-0 content-start gap-4">{side}</div>
      </div>
    </div>
  );
}

/** Frame around a figure. */
export function Figure({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("overflow-hidden rounded-lg border border-border bg-surface p-1.5", className)}>{children}</div>;
}

/** Live readout area (announced politely to screen readers). */
export function Readout({ children, className, label = "Readout" }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <section aria-label={label} aria-live="polite" className={cn("min-w-0 rounded-lg border border-border bg-surface-2/60 p-3 text-[14px] leading-relaxed text-fg", className)}>
      {children}
    </section>
  );
}

/** Group of controls with a quiet heading. */
export function Controls({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid min-w-0 gap-3", className)}>
      {title && <h3 className="text-[13px] font-semibold text-fg">{title}</h3>}
      {children}
    </div>
  );
}

/**
 * Numeric text input that lets the student type freely ("-", "2.") and only
 * commits valid numbers. Empty commits `null` when `allowEmpty` is set.
 */
export function NumField({
  label,
  value,
  onChange,
  allowEmpty,
  placeholder,
  className,
  min,
  max,
  hideLabel,
}: {
  label: string;
  value: number | null;
  onChange: (v: number | null) => void;
  allowEmpty?: boolean;
  placeholder?: string;
  className?: string;
  min?: number;
  max?: number;
  hideLabel?: boolean;
}) {
  const id = useId();
  const show = (v: number | null) => (v === null ? "" : String(v));
  // While editing, show the student's draft; otherwise always show the live value.
  const [draft, setDraft] = useState(show(value));
  const [focused, setFocused] = useState(false);
  const shown = focused ? draft : show(value);
  const parse = (text: string): number | null | undefined => {
    const t = text.trim().replace(/−/g, "-");
    if (t === "") return allowEmpty ? null : undefined;
    if (allowEmpty && /^[-+]?(inf|infinity|∞)$/i.test(t)) return null;
    if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return undefined;
    const n = Number(t);
    if (!Number.isFinite(n)) return undefined;
    if (min !== undefined && n < min) return undefined;
    if (max !== undefined && n > max) return undefined;
    return n;
  };
  const invalid = shown.trim() !== "" && parse(shown) === undefined;
  return (
    <div className={cn("grid min-w-0 gap-1", className)}>
      <Label htmlFor={id} className={hideLabel ? "sr-only" : undefined}>
        {label}
      </Label>
      <Input
        id={id}
        inputMode="decimal"
        value={shown}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        onFocus={() => {
          setDraft(show(value));
          setFocused(true);
        }}
        onBlur={() => {
          setFocused(false);
          setDraft(show(value));
        }}
        onChange={(e) => {
          setDraft(e.target.value);
          const v = parse(e.target.value);
          if (v !== undefined) onChange(v);
        }}
        className={cn("h-8 px-2 font-mono text-[13px]", invalid && "border-danger focus:border-danger")}
      />
    </div>
  );
}

/**
 * A user-started sweep: drives `set` from `from` to `to` and back once. Does
 * nothing when reduced motion is on (callers hide the button in that case).
 */
export function useSweep(set: (v: number) => void, from: number, to: number, durationMs = 5000) {
  const [running, setRunning] = useState(false);
  const raf = useRef<number | null>(null);
  const stop = useCallback(() => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
    setRunning(false);
  }, []);
  const start = useCallback(() => {
    stop();
    setRunning(true);
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / durationMs);
      const u = t < 0.5 ? t * 2 : (1 - t) * 2;
      set(from + (to - from) * u);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else stop();
    };
    raf.current = requestAnimationFrame(tick);
  }, [durationMs, from, set, stop, to]);
  useEffect(() => () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
  }, []);
  return { running, start, stop };
}

/** Tokenized series colors (all adapt to dark mode). */
export const SERIES_COLORS = [
  "var(--accent)",
  "var(--plot-curve-2)",
  "var(--success)",
  "var(--danger)",
  "var(--warning)",
  "var(--m-proficient)",
] as const;
