"use client";

import { useEffect, useRef, useState } from "react";
import type { Diagram } from "@/lib/questions/types";
import { MathText } from "@/components/math/math-text";

/** True when the element's content is wider than its box (so it scrolls sideways). */
function useOverflowsX<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [overflows, setOverflows] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setOverflows(el.scrollWidth > el.clientWidth + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, overflows };
}

export function TableDiagram({ d }: { d: Extract<Diagram, { type: "table" }> }) {
  const { ref, overflows } = useOverflowsX<HTMLDivElement>();
  return (
    <div className="grid gap-1.5">
      <div
        ref={ref}
        className="overflow-x-auto scroll-thin"
        // Make the scroll region reachable and announced for keyboard users when it scrolls.
        tabIndex={overflows ? 0 : undefined}
        role={overflows ? "region" : undefined}
        aria-label={overflows ? "Table (scrolls sideways)" : undefined}
      >
        <table className="mx-auto border-collapse text-[15px] tabular-nums">
          <thead>
            <tr>
              {d.headers.map((h, i) => (
                <th key={i} className="border-b border-border-strong px-4 py-1.5 text-center font-medium text-fg-2">
                  <MathText inline>{h}</MathText>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {d.rows.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                {r.map((c, j) => (
                  <td key={j} className="px-4 py-1.5 text-center">
                    <MathText inline>{c}</MathText>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {overflows && <p className="text-right text-[12px] text-muted">Scroll sideways to see the whole table →</p>}
    </div>
  );
}
