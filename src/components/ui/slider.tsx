"use client";

import { Slider as RSlider } from "radix-ui";
import { cn } from "@/lib/utils";
import { MathText } from "@/components/math/math-text";

export interface SliderProps {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  label?: string;
  /** Formatted value shown at the right (RichText allowed). */
  display?: string;
  className?: string;
  disabled?: boolean;
}

/** Labelled parameter slider used by every interactive visualization. */
export function Slider({ value, onChange, min, max, step = 1, label, display, className, disabled }: SliderProps) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      {(label || display) && (
        <div className="flex items-baseline justify-between gap-3 text-[13px]">
          {label && <MathText inline className="text-fg-2">{label}</MathText>}
          {display !== undefined && <MathText inline className="tabular-nums text-fg">{display}</MathText>}
        </div>
      )}
      <RSlider.Root
        className="relative flex h-5 w-full touch-none select-none items-center"
        value={[value]}
        onValueChange={(v) => onChange(v[0] ?? value)}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
      >
        <RSlider.Track className="relative h-1 grow overflow-hidden rounded-full bg-surface-3">
          <RSlider.Range className="absolute h-full bg-accent" />
        </RSlider.Track>
        <RSlider.Thumb
          aria-label={label?.replace(/\$/g, "") ?? "Value"}
          aria-valuetext={display?.replace(/\$/g, "")}
          className="block size-4 rounded-full border border-border-strong bg-surface shadow-sm transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-accent" />
      </RSlider.Root>
    </div>
  );
}
