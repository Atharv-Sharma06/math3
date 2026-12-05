"use client";

import { useId } from "react";
import type { Diagram } from "@/lib/questions/types";
import { Tex } from "@/components/math/tex";

type Spec = Extract<Diagram, { type: "mapping" }>;

const W = 460;
const OVAL_W = 130;
const ROW = 38;
const TOP = 52;
const LEFT_X = 60;
const RIGHT_X = W - 60;

/** Two ovals (domain, range) with arrows. Values are RichText-lite: plain text or $math$. */
export function MappingDiagram({ d }: { d: Spec }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const rows = Math.max(d.domain.length, d.range.length, 1);
  const H = TOP + rows * ROW + 24;
  const yOf = (count: number, i: number) => TOP + ((rows - count) * ROW) / 2 + i * ROW + ROW / 2;
  const strip = (s: string) => s.replace(/\$/g, "");
  const describe = `Mapping diagram. ${d.arrows.map(([i, j]) => `${strip(d.domain[i] ?? "?")} maps to ${strip(d.range[j] ?? "?")}`).join("; ")}.`;

  const label = (text: string, x: number, y: number) => {
    const isMath = /\$/.test(text);
    const body = isMath ? text.replace(/^\$|\$$/g, "") : text;
    return (
      <foreignObject key={`${x}-${y}-${text}`} x={x - 34} y={y - 14} width={68} height={28} overflow="visible">
        <div className="flex h-full items-center justify-center text-[15px] text-fg">
          {isMath ? <Tex>{body}</Tex> : <span>{text}</span>}
        </div>
      </foreignObject>
    );
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full select-none text-fg" role="img" aria-label={describe}>
      <defs>
        <marker id={`mp${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
        </marker>
      </defs>
      <text x={LEFT_X} y={20} textAnchor="middle" fontSize={13} fill="var(--muted)" fontFamily="var(--font-sans)">
        Domain
      </text>
      <text x={RIGHT_X} y={20} textAnchor="middle" fontSize={13} fill="var(--muted)" fontFamily="var(--font-sans)">
        Range
      </text>
      <ellipse cx={LEFT_X} cy={TOP + (rows * ROW) / 2 + 2} rx={OVAL_W / 2 - 6} ry={(rows * ROW) / 2 + 14} fill="var(--surface-2)" stroke="var(--border-strong)" strokeWidth={1.25} />
      <ellipse cx={RIGHT_X} cy={TOP + (rows * ROW) / 2 + 2} rx={OVAL_W / 2 - 6} ry={(rows * ROW) / 2 + 14} fill="var(--surface-2)" stroke="var(--border-strong)" strokeWidth={1.25} />
      {d.arrows.map(([i, j], k) => {
        if (i < 0 || i >= d.domain.length || j < 0 || j >= d.range.length) return null;
        const y1 = yOf(d.domain.length, i);
        const y2 = yOf(d.range.length, j);
        return <line key={`a${k}`} x1={LEFT_X + 37} y1={y1} x2={RIGHT_X - 37} y2={y2} stroke="var(--accent)" strokeWidth={1.75} markerEnd={`url(#mp${id})`} />;
      })}
      {d.domain.map((t, i) => (
        <g key={`d${i}`}>
          <circle cx={LEFT_X + 30} cy={yOf(d.domain.length, i)} r={2.5} fill="var(--fg-2)" />
          {label(t, LEFT_X - 8, yOf(d.domain.length, i))}
        </g>
      ))}
      {d.range.map((t, i) => (
        <g key={`r${i}`}>
          <circle cx={RIGHT_X - 30} cy={yOf(d.range.length, i)} r={2.5} fill="var(--fg-2)" />
          {label(t, RIGHT_X + 8, yOf(d.range.length, i))}
        </g>
      ))}
    </svg>
  );
}
