"use client";

import type { Diagram } from "@/lib/questions/types";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { cn } from "@/lib/utils";

/** Render a cell string: bare numbers/fractions as math, anything with $ as RichText. */
function CellContent({ s }: { s: string }) {
  const t = s.trim().replace(/[−–]/g, "-");
  if (t === "") return null;
  if (t.includes("$")) return <MathText inline>{t}</MathText>;
  const m = /^(-?)(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(t);
  if (m) return <Tex>{`${m[1]}\\frac{${m[2]}}{${m[3]}}`}</Tex>;
  if (/^[+-]?\d+(\.\d+)?$/.test(t)) return <Tex>{t}</Tex>;
  return <MathText inline>{t}</MathText>;
}

export interface SyntheticTableProps {
  divisor: string;
  top: string[];
  /** Same length as `top`; the first entry is normally blank. */
  middle: string[];
  bottom: string[];
  /** Cells shown as "?" */
  hiddenMiddle?: ReadonlySet<number>;
  hiddenBottom?: ReadonlySet<number>;
  /** Cells to highlight (for steppers). */
  activeTop?: ReadonlySet<number>;
  activeMiddle?: ReadonlySet<number>;
  activeBottom?: ReadonlySet<number>;
  /** Cells whose values are not yet revealed (shown empty). */
  unrevealedMiddle?: ReadonlySet<number>;
  unrevealedBottom?: ReadonlySet<number>;
  /** Mark the last bottom cell as the remainder. */
  boxRemainder?: boolean;
  ariaLabel?: string;
  className?: string;
}

const CELL = "flex h-10 min-w-10 items-center justify-center px-1.5 text-[17px] tabular-nums transition-colors";

/**
 * The classic synthetic-division layout: divisor in the left box, the
 * coefficients in the top row, products in the middle row, sums below the rule.
 */
export function SyntheticTable({
  divisor,
  top,
  middle,
  bottom,
  hiddenMiddle,
  hiddenBottom,
  activeTop,
  activeMiddle,
  activeBottom,
  unrevealedMiddle,
  unrevealedBottom,
  boxRemainder = true,
  ariaLabel,
  className,
}: SyntheticTableProps) {
  const n = top.length;
  const cols = `auto repeat(${n}, minmax(2.5rem, 1fr))`;
  const hl = (on?: boolean) => (on ? "bg-accent-soft text-accent-text ring-1 ring-inset ring-accent/50 rounded-md" : "");
  const body = (s: string, hidden: boolean, unrevealed: boolean) =>
    hidden ? <span className="font-medium text-accent-text">?</span> : unrevealed ? null : <CellContent s={s} />;
  return (
    <div role="table" aria-label={ariaLabel ?? "Synthetic division"} className={cn("mx-auto grid w-full max-w-full justify-center text-fg", className)} style={{ gridTemplateColumns: cols }}>
      {/* top row */}
      <div role="row" className="contents">
        <div role="cell" aria-label={`Divisor ${divisor}`} className="row-span-1 flex h-10 min-w-10 items-center justify-center px-2.5 text-[17px]">
          <span className="rounded-md border border-border-strong px-2 py-0.5 tabular-nums">
            <CellContent s={divisor} />
          </span>
        </div>
        {top.map((s, i) => (
          <div key={`t${i}`} role="cell" className={cn(CELL, i === 0 && "border-l-2 border-fg-2", hl(activeTop?.has(i)))}>
            <CellContent s={s} />
          </div>
        ))}
      </div>
      {/* middle row */}
      <div role="row" className="contents">
        <div role="cell" aria-hidden className={CELL} />
        {middle.map((s, i) => (
          <div key={`m${i}`} role="cell" className={cn(CELL, "text-fg-2", i === 0 && "border-l-2 border-fg-2", hl(activeMiddle?.has(i)))}>
            {body(s, hiddenMiddle?.has(i) ?? false, unrevealedMiddle?.has(i) ?? false)}
          </div>
        ))}
      </div>
      {/* bottom row */}
      <div role="row" className="contents">
        <div role="cell" aria-hidden className={CELL} />
        {bottom.map((s, i) => {
          const isRem = boxRemainder && i === n - 1;
          return (
            <div key={`b${i}`} role="cell" className={cn("border-t-2 border-fg-2", i === 0 && "border-l-2")}>
              <div
                className={cn(
                  CELL,
                  "font-medium",
                  isRem && "mx-auto my-1 h-8 rounded-md border border-border-strong",
                  hl(activeBottom?.has(i)),
                )}
                aria-label={isRem ? "Remainder" : undefined}
              >
                {body(s, hiddenBottom?.has(i) ?? false, unrevealedBottom?.has(i) ?? false)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SyntheticDiagram({ d }: { d: Extract<Diagram, { type: "synthetic" }> }) {
  const n = d.top.length;
  // Middle may be given without the leading blank cell; align it under the coefficients.
  const shift = d.middle.length === n - 1 ? 1 : 0;
  const middle = shift ? ["", ...d.middle] : [...d.middle];
  while (middle.length < n) middle.push("");
  const bottom = [...d.bottom];
  while (bottom.length < n) bottom.push("");
  const hiddenMiddle = new Set<number>();
  const hiddenBottom = new Set<number>();
  for (const h of d.hidden ?? []) (h.row === "middle" ? hiddenMiddle : hiddenBottom).add(h.index + (h.row === "middle" ? shift : 0));
  const label = `Synthetic division by x ${d.divisor.trim().startsWith("-") ? "+" : "-"} ${d.divisor.trim().replace(/^-/, "")}. Top row ${d.top.join(", ")}. Middle row ${middle.map((m, i) => (hiddenMiddle.has(i) ? "unknown" : m || "blank")).join(", ")}. Bottom row ${bottom.map((m, i) => (hiddenBottom.has(i) ? "unknown" : m)).join(", ")}.`;
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-surface px-3 py-4">
      <SyntheticTable divisor={d.divisor} top={d.top} middle={middle} bottom={bottom} hiddenMiddle={hiddenMiddle} hiddenBottom={hiddenBottom} boxRemainder ariaLabel={label} />
    </div>
  );
}
