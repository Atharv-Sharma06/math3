"use client";

import { Tex } from "@/components/math/tex";
import type { Section } from "@/lib/viz-math/solids";
import { fmt } from "@/lib/viz-math/solids";

/** The 2-D cross section in the plane's own coordinates, drawn to a fixed scale. */
export function SectionFigure({ section, extent }: { section: Section; extent: number }) {
  const W = 220;
  const H = 150;
  const pts = section.points2;
  let body: React.ReactNode = null;
  if (pts.length >= 3) {
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const k = Math.min(W, H) / (extent * 1.25);
    const d = pts.map((p, i) => `${i ? "L" : "M"}${(W / 2 + (p[0] - cx) * k).toFixed(2)} ${(H / 2 - (p[1] - cy) * k).toFixed(2)}`).join("") + "Z";
    body = <path d={d} fill="var(--accent-soft-2)" stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" />;
  } else if (pts.length === 2) {
    body = <line x1={W / 2 - 40} y1={H / 2} x2={W / 2 + 40} y2={H / 2} stroke="var(--accent)" strokeWidth={3} strokeLinecap="round" />;
  } else if (pts.length === 1) {
    body = <circle cx={W / 2} cy={H / 2} r={3.5} fill="var(--accent)" />;
  }
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full max-w-[260px] rounded-md border border-border bg-surface-2"
      role="img"
      aria-label={`Cross section: ${section.name}, area about ${fmt(section.area)} square units`}
    >
      {body}
    </svg>
  );
}

/** Name, drawing and area working for a section. */
export function SectionReadout({ section, extent }: { section: Section; extent: number }) {
  const degenerate = section.shape === "point" || section.shape === "segment" || section.shape === "touch";
  return (
    <div className="grid gap-3" aria-live="polite">
      <div>
        <p className="text-[12px] text-muted">The cross section is</p>
        <p className="text-[17px] font-semibold text-fg" data-testid="section-name">
          {section.name.charAt(0).toUpperCase() + section.name.slice(1)}
        </p>
      </div>
      {!degenerate && <SectionFigure section={section} extent={extent} />}
      {!degenerate && (
        <div className="grid gap-1 text-[14px]">
          {section.areaLines.map((line, i) => (
            <div key={`${i}-${line}`} className="overflow-x-auto">
              <Tex>{line}</Tex>
            </div>
          ))}
          <p className="text-[12px] text-muted">
            {section.exactArea
              ? "Area from the formula for this shape."
              : "No simple formula for this shape, so the area is computed from the outline's coordinates (shoelace formula)."}
          </p>
        </div>
      )}
    </div>
  );
}
