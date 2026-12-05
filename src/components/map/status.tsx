import type { CSSProperties } from "react";
import type { SkillStatus } from "@/lib/mastery";

export const STATUS_LABEL: Record<SkillStatus, string> = {
  mastered: "Mastered",
  proficient: "Proficient",
  developing: "Developing",
  weak: "Needs work",
  "review-due": "Review due",
  insufficient: "Not enough data",
  untested: "Not started",
};

export const STATUS_HINT: Record<SkillStatus, string> = {
  mastered: "Strong, recent, independent work",
  proficient: "Solid, with some room to grow",
  developing: "Getting there; keep practicing",
  weak: "Recent answers show gaps",
  "review-due": "Was solid; retention is fading",
  insufficient: "Too few answers to judge",
  untested: "No practice yet",
};

/** Legend order: strongest to least known. */
export const LEGEND_ORDER: readonly SkillStatus[] = [
  "mastered",
  "proficient",
  "developing",
  "weak",
  "review-due",
  "insufficient",
  "untested",
];

export interface NodeStyle {
  fill: string;
  stroke: string;
  strokeWidth: number;
  dash?: string;
  text: string;
  /** Glyph drawn on a filled node uses inverted colours. */
  inverted: boolean;
}

const mix = (c: string, pct: number) => `color-mix(in srgb, var(${c}) ${pct}%, var(--surface))`;

export const NODE_STYLE: Record<SkillStatus, NodeStyle> = {
  mastered: { fill: "var(--m-mastered)", stroke: "var(--m-mastered)", strokeWidth: 1, text: "var(--accent-fg)", inverted: true },
  proficient: { fill: mix("--m-proficient", 24), stroke: "var(--m-proficient)", strokeWidth: 1.25, text: "var(--fg)", inverted: false },
  developing: { fill: mix("--m-developing", 30), stroke: "var(--m-developing)", strokeWidth: 1, text: "var(--fg)", inverted: false },
  weak: { fill: "var(--danger-soft)", stroke: "var(--m-weak)", strokeWidth: 1.5, text: "var(--fg)", inverted: false },
  "review-due": { fill: "var(--surface)", stroke: "var(--accent)", strokeWidth: 1.5, text: "var(--fg)", inverted: false },
  insufficient: { fill: "var(--surface)", stroke: "var(--faint)", strokeWidth: 1, dash: "4 3", text: "var(--fg-2)", inverted: false },
  untested: { fill: "var(--surface)", stroke: "var(--border-strong)", strokeWidth: 1, text: "var(--fg-2)", inverted: false },
};

export const PENDING_STYLE: NodeStyle = { ...NODE_STYLE.untested, text: "var(--fg-2)" };

const S = (v: string): CSSProperties => ({ stroke: `var(${v})` });

/**
 * Status glyph drawn in a 20x20 box centred at (10,10). Each status has a
 * distinct shape (check, half, bang, clock, dashed, hollow) so colour is
 * never the only signal.
 */
export function GlyphShapes({ status, inverted = false }: { status: SkillStatus; inverted?: boolean }) {
  const line = { fill: "none", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  switch (status) {
    case "mastered":
      return (
        <>
          <circle cx={10} cy={10} r={8} style={{ fill: inverted ? "var(--accent-fg)" : "var(--m-mastered)" }} />
          <path d="M6.2 10.3l2.6 2.6 5-5.4" {...line} style={S(inverted ? "--m-mastered" : "--accent-fg")} />
        </>
      );
    case "proficient":
      return (
        <>
          <circle cx={10} cy={10} r={8} style={{ fill: "var(--m-proficient)" }} />
          <path d="M6.2 10.3l2.6 2.6 5-5.4" {...line} style={S("--accent-fg")} />
        </>
      );
    case "developing":
      return (
        <>
          <circle cx={10} cy={10} r={7.2} fill="none" strokeWidth={1.5} style={S("--m-proficient")} />
          <path d="M10 2.8a7.2 7.2 0 0 0 0 14.4z" style={{ fill: "var(--m-proficient)", stroke: "none" }} />
        </>
      );
    case "weak":
      return (
        <>
          <circle cx={10} cy={10} r={7.5} strokeWidth={1.7} style={{ fill: "var(--surface)", stroke: "var(--m-weak)" }} />
          <path d="M10 6v5" {...line} style={S("--m-weak")} />
          <circle cx={10} cy={13.6} r={1} style={{ fill: "var(--m-weak)", stroke: "none" }} />
        </>
      );
    case "review-due":
      return (
        <>
          <circle cx={10} cy={10} r={7.5} strokeWidth={1.7} style={{ fill: "var(--surface)", stroke: "var(--accent)" }} />
          <path d="M10 5.8V10l2.8 1.8" {...line} strokeWidth={1.5} style={S("--accent")} />
        </>
      );
    case "insufficient":
      return (
        <>
          <circle cx={10} cy={10} r={7.5} fill="none" strokeWidth={1.5} strokeDasharray="2.6 2.4" style={S("--muted")} />
          <circle cx={10} cy={10} r={1.1} style={{ fill: "var(--muted)", stroke: "none" }} />
        </>
      );
    default:
      return <circle cx={10} cy={10} r={7.5} fill="none" strokeWidth={1.5} style={S("--faint")} />;
  }
}

/** Inline status icon for HTML contexts. */
export function StatusIcon({ status, size = 16, className }: { status: SkillStatus; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden className={className} focusable="false">
      <GlyphShapes status={status} />
    </svg>
  );
}
