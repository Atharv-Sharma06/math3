"use client";

import { cn } from "@/lib/utils";

/** Segmented control for choosing one of a few modes. */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
  size = "md",
  ariaLabel,
}: {
  value: T;
  onChange: (v: T) => void;
  options: readonly { value: T; label: React.ReactNode }[];
  className?: string;
  size?: "sm" | "md";
  ariaLabel?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn("inline-flex rounded-md bg-surface-2 p-0.5 ring-1 ring-inset ring-border", className)}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-[5px] px-2.5 font-medium transition-colors",
              size === "sm" ? "h-6 text-[12px]" : "h-7 text-[13px]",
              active ? "bg-surface text-fg shadow-sm ring-1 ring-border" : "text-muted hover:text-fg",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
