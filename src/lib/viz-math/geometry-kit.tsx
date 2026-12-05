"use client";

/**
 * Shared building blocks for the geometry visualizations: draggable points
 * with angle-aware keyboard control, infinite lines, angle marks, circle arcs,
 * and the workbench / readout layout. Everything here draws inside <Plot>
 * (data coordinates, y up) except the layout helpers.
 */
import { useCallback, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import { TONE_STROKE, usePlot } from "@/components/viz/plot/plot";
import { Tex } from "@/components/math/tex";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/questions/types";
import type { Pt } from "./geometry";

/* ---------------- number formatting ---------------- */

/** Plain-text number with a true minus sign, fixed places (no trailing-zero trimming). */
export function fmt(v: number, places = 1): string {
  const r = Number(v.toFixed(places));
  const s = (Object.is(r, -0) ? 0 : r).toFixed(places);
  return s.replace("-", "−");
}

/** LaTeX number rounded to `places` and trimmed (3.50 -> 3.5). */
export function texN(v: number, places = 2): string {
  const r = Number(v.toFixed(places));
  return `${Object.is(r, -0) ? 0 : r}`;
}

export function deg(v: number, places = 1): string {
  return `${texN(v, places)}^\\circ`;
}

export function snapTo(v: number, step: number): number {
  return Math.round(v / step) * step;
}

/* ---------------- layout ---------------- */

export function Workbench({ figure, controls, readout }: { figure: ReactNode; controls?: ReactNode; readout: ReactNode }) {
  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="min-w-0 space-y-3">
        {figure}
        {controls}
      </div>
      <aside aria-label="Live readout" className="min-w-0 self-start rounded-lg border border-border bg-surface p-3.5 text-[13px]">
        {readout}
      </aside>
    </div>
  );
}

export function ControlRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2.5", className)}>{children}</div>;
}

export function Field({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("grid gap-1", className)}>
      <span className="text-[12px] font-medium text-muted">{label}</span>
      {children}
    </div>
  );
}

export function ReadTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-[13px] font-semibold text-fg">{children}</h3>;
}

export function ReadRow({ label, value, ok }: { label: ReactNode; value: ReactNode; ok?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border py-1.5 last:border-b-0">
      <dt className="min-w-0 text-fg-2">{typeof label === "string" ? <Tex>{label}</Tex> : label}</dt>
      <dd className="flex min-w-0 items-center gap-1.5 text-right tabular-nums text-fg">
        {typeof value === "string" ? <Tex>{value}</Tex> : value}
        {ok !== undefined &&
          (ok ? <Check className="size-3.5 text-success" aria-label="holds" /> : <X className="size-3.5 text-danger" aria-label="does not hold" />)}
      </dd>
    </div>
  );
}

export function ReadList({ children }: { children: ReactNode }) {
  return <dl className="m-0">{children}</dl>;
}

/** A highlighted statement, e.g. "The relationship holds". */
export function Verdict({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <p className={cn("mt-3 rounded-md px-2.5 py-2 text-[13px] leading-snug", ok ? "bg-success-soft text-success" : "bg-warning-soft text-warning")}>{children}</p>
  );
}

export const selectClass =
  "h-8.5 rounded-md border border-border-strong bg-surface px-2 pr-7 text-sm text-fg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

/* ---------------- drawing primitives (inside <Plot>) ---------------- */

const HALO = { paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4, strokeLinejoin: "round" } as const;

export function Txt({
  at,
  children,
  dx = 0,
  dy = 0,
  tone = "default",
  anchor = "middle",
  size = 13,
  italic,
}: {
  at: Pt;
  children: ReactNode;
  dx?: number;
  dy?: number;
  tone?: Tone;
  anchor?: "start" | "middle" | "end";
  size?: number;
  italic?: boolean;
}) {
  const ctx = usePlot();
  if (!Number.isFinite(at[0]) || !Number.isFinite(at[1])) return null;
  return (
    <text
      x={ctx.sx(at[0]) + dx}
      y={ctx.sy(at[1]) + dy}
      textAnchor={anchor}
      fontSize={size}
      fill={tone === "default" ? "var(--fg)" : TONE_STROKE[tone]}
      fontFamily={italic ? "var(--font-serif)" : "var(--font-sans)"}
      fontStyle={italic ? "italic" : undefined}
      {...HALO}
    >
      {children}
    </text>
  );
}

/** A vertex dot with a halo'd label, no interaction. */
export function Dot({ at, label, tone = "default", r = 4, dx = 8, dy = -8, hollow }: { at: Pt; label?: string; tone?: Tone; r?: number; dx?: number; dy?: number; hollow?: boolean }) {
  const ctx = usePlot();
  if (!Number.isFinite(at[0]) || !Number.isFinite(at[1])) return null;
  const cx = ctx.sx(at[0]);
  const cy = ctx.sy(at[1]);
  const stroke = TONE_STROKE[tone === "default" ? "secondary" : tone];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={hollow ? "var(--surface)" : stroke} stroke={stroke} strokeWidth={1.75} />
      {label && (
        <text x={cx + dx} y={cy + dy} fontSize={13} fill="var(--fg)" fontFamily="var(--font-sans)" {...HALO}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Straight segment in data coordinates. */
export function Seg({ a, b, tone = "default", dashed, width = 2, opacity }: { a: Pt; b: Pt; tone?: Tone; dashed?: boolean; width?: number; opacity?: number }) {
  const ctx = usePlot();
  if (![a[0], a[1], b[0], b[1]].every(Number.isFinite)) return null;
  return (
    <line
      x1={ctx.sx(a[0])}
      y1={ctx.sy(a[1])}
      x2={ctx.sx(b[0])}
      y2={ctx.sy(b[1])}
      stroke={TONE_STROKE[tone === "default" ? "secondary" : tone]}
      strokeWidth={width}
      strokeDasharray={dashed ? "6 5" : undefined}
      strokeLinecap="round"
      opacity={opacity}
    />
  );
}

/** Infinite line through a and b (clipped by the plot). */
export function LongLine({ a, b, tone = "muted", dashed, width = 1.5, opacity }: { a: Pt; b: Pt; tone?: Tone; dashed?: boolean; width?: number; opacity?: number }) {
  const ctx = usePlot();
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy);
  if (!(l > 1e-12) || ![a[0], a[1], b[0], b[1]].every(Number.isFinite)) return null;
  const reach = ((ctx.xMax - ctx.xMin) + (ctx.yMax - ctx.yMin)) * 3;
  const k = reach / l;
  return <Seg a={[a[0] - dx * k, a[1] - dy * k]} b={[a[0] + dx * k, a[1] + dy * k]} tone={tone} dashed={dashed} width={width} opacity={opacity} />;
}

/** Ray from `a` through `b`, extended beyond the plot. */
export function Ray({ a, b, tone = "muted", dashed, width = 1.5 }: { a: Pt; b: Pt; tone?: Tone; dashed?: boolean; width?: number }) {
  const ctx = usePlot();
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy);
  if (!(l > 1e-12)) return null;
  const k = (((ctx.xMax - ctx.xMin) + (ctx.yMax - ctx.yMin)) * 3) / l;
  return <Seg a={a} b={[a[0] + dx * k, a[1] + dy * k]} tone={tone} dashed={dashed} width={width} />;
}

/** Circle in data coordinates. */
export function Circ({ c, r, tone = "default", dashed, width = 2, fillOpacity }: { c: Pt; r: number; tone?: Tone; dashed?: boolean; width?: number; fillOpacity?: number }) {
  const ctx = usePlot();
  if (!(r > 0) || !Number.isFinite(c[0]) || !Number.isFinite(c[1])) return null;
  const color = TONE_STROKE[tone === "default" ? "secondary" : tone];
  return (
    <ellipse
      cx={ctx.sx(c[0])}
      cy={ctx.sy(c[1])}
      rx={r * ctx.unitX}
      ry={r * ctx.unitY}
      fill={fillOpacity ? color : "none"}
      fillOpacity={fillOpacity}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "6 5" : undefined}
    />
  );
}

/** Arc along a circle from `from` degrees counterclockwise `sweep` degrees; optionally a filled sector. */
export function ArcPath({
  c,
  r,
  from,
  sweep,
  tone = "accent",
  width = 4,
  sector,
  fillOpacity = 0.14,
  strokeOpacity,
}: {
  c: Pt;
  r: number;
  from: number;
  sweep: number;
  tone?: Tone;
  width?: number;
  sector?: boolean;
  fillOpacity?: number;
  strokeOpacity?: number;
}) {
  const ctx = usePlot();
  if (!(sweep > 0) || !(r > 0)) return null;
  const n = Math.max(2, Math.ceil(sweep / 3));
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = ((from + (sweep * i) / n) * Math.PI) / 180;
    pts.push(`${ctx.sx(c[0] + r * Math.cos(t)).toFixed(2)},${ctx.sy(c[1] + r * Math.sin(t)).toFixed(2)}`);
  }
  const color = TONE_STROKE[tone === "default" ? "secondary" : tone];
  const line = `M${pts.join("L")}`;
  return (
    <g>
      {sector && <path d={`M${ctx.sx(c[0]).toFixed(2)},${ctx.sy(c[1]).toFixed(2)}L${pts.join("L")}Z`} fill={color} fillOpacity={fillOpacity} stroke="none" />}
      <path d={line} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeOpacity={strokeOpacity} />
    </g>
  );
}

/** Filled polygon in data coordinates. */
export function Poly({ pts, tone = "default", fillOpacity = 0, width = 2, dashed }: { pts: readonly Pt[]; tone?: Tone; fillOpacity?: number; width?: number; dashed?: boolean }) {
  const ctx = usePlot();
  if (pts.some((p) => !Number.isFinite(p[0]) || !Number.isFinite(p[1]))) return null;
  const d = pts.map((p, i) => `${i ? "L" : "M"}${ctx.sx(p[0]).toFixed(2)},${ctx.sy(p[1]).toFixed(2)}`).join("") + "Z";
  const color = TONE_STROKE[tone === "default" ? "secondary" : tone];
  return <path d={d} fill={fillOpacity ? color : "none"} fillOpacity={fillOpacity} stroke={color} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dashed ? "6 5" : undefined} />;
}

/**
 * Angle mark at `vertex` between rays toward `from` and `to`, drawn at a fixed
 * pixel radius (smaller angle). `right` draws a square. Label sits on the bisector.
 */
export function AngleMark({
  vertex,
  from,
  to,
  radius = 24,
  label,
  right,
  tone = "accent",
  fillOpacity = 0.16,
}: {
  vertex: Pt;
  from: Pt;
  to: Pt;
  radius?: number;
  label?: string;
  right?: boolean;
  tone?: Tone;
  fillOpacity?: number;
}) {
  const ctx = usePlot();
  const vx = ctx.sx(vertex[0]);
  const vy = ctx.sy(vertex[1]);
  const a1 = Math.atan2(ctx.sy(from[1]) - vy, ctx.sx(from[0]) - vx);
  const a2 = Math.atan2(ctx.sy(to[1]) - vy, ctx.sx(to[0]) - vx);
  if (![vx, vy, a1, a2].every(Number.isFinite)) return null;
  let d = a2 - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d <= -Math.PI) d += 2 * Math.PI;
  if (Math.abs(d) < 1e-6) return null;
  const color = TONE_STROKE[tone === "default" ? "secondary" : tone];
  const p1: [number, number] = [vx + radius * Math.cos(a1), vy + radius * Math.sin(a1)];
  const p2: [number, number] = [vx + radius * Math.cos(a2), vy + radius * Math.sin(a2)];
  const mid = a1 + d / 2;
  const lr = radius + 13;
  const lx = vx + lr * Math.cos(mid);
  const ly = vy + lr * Math.sin(mid) + 4;
  let shape: ReactNode;
  if (right) {
    const s = radius * 0.72;
    const u1: [number, number] = [Math.cos(a1) * s, Math.sin(a1) * s];
    const u2: [number, number] = [Math.cos(a2) * s, Math.sin(a2) * s];
    const path = `M${vx},${vy}l${u1[0]},${u1[1]}l${u2[0]},${u2[1]}l${-u1[0]},${-u1[1]}Z`;
    shape = <path d={path} fill={color} fillOpacity={fillOpacity} stroke={color} strokeWidth={1.5} strokeLinejoin="round" />;
  } else {
    const sweep = d > 0 ? 1 : 0;
    const path = `M${vx},${vy}L${p1[0]},${p1[1]}A${radius},${radius} 0 0 ${sweep} ${p2[0]},${p2[1]}Z`;
    shape = <path d={path} fill={color} fillOpacity={fillOpacity} stroke={color} strokeWidth={1.5} strokeLinejoin="round" />;
  }
  return (
    <g>
      {shape}
      {label && (
        <text x={lx} y={ly} textAnchor="middle" fontSize={12} fill={color === TONE_STROKE.accent ? "var(--accent-text)" : color} fontFamily="var(--font-sans)" {...HALO}>
          {label}
        </text>
      )}
    </g>
  );
}

/* ---------------- draggable point ---------------- */

export interface DragPointProps {
  at: Pt;
  label?: string;
  tone?: Tone;
  r?: number;
  dx?: number;
  dy?: number;
  /** Pointer drag: receives data coordinates. */
  onMove: (p: Pt) => void;
  /**
   * Keyboard: receives a unit direction (arrow keys) and whether Shift is held.
   * Default nudges the point by `keyStep` in data units.
   */
  onKey?: (dir: { x: -1 | 0 | 1; y: -1 | 0 | 1 }, big: boolean) => void;
  keyStep?: number;
  ariaLabel: string;
  valueText?: string;
}

export function DragPoint({ at, label, tone = "accent", r = 6, dx = 9, dy = -10, onMove, onKey, keyStep = 0.25, ariaLabel, valueText }: DragPointProps) {
  const ctx = usePlot();
  const dragging = useRef(false);
  const onDown = useCallback((e: PointerEvent<SVGGElement>) => {
    e.stopPropagation();
    dragging.current = true;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
  }, []);
  const onPtrMove = useCallback(
    (e: PointerEvent<SVGGElement>) => {
      if (!dragging.current) return;
      const p = ctx.clientToData(e.clientX, e.clientY);
      if (p) onMove([p.x, p.y]);
    },
    [ctx, onMove],
  );
  const onUp = useCallback((e: PointerEvent<SVGGElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    try {
      (e.currentTarget as Element).releasePointerCapture(e.pointerId);
    } catch {
      /* pointer already released */
    }
  }, []);
  const onKeyDown = useCallback(
    (e: KeyboardEvent<SVGGElement>) => {
      const map: Record<string, { x: -1 | 0 | 1; y: -1 | 0 | 1 }> = {
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        ArrowUp: { x: 0, y: 1 },
        ArrowDown: { x: 0, y: -1 },
      };
      const dir = map[e.key];
      if (!dir) return;
      e.preventDefault();
      if (onKey) onKey(dir, e.shiftKey);
      else {
        const k = e.shiftKey ? keyStep * 4 : keyStep;
        onMove([at[0] + dir.x * k, at[1] + dir.y * k]);
      }
    },
    [onKey, onMove, at, keyStep],
  );
  if (!Number.isFinite(at[0]) || !Number.isFinite(at[1])) return null;
  const cx = ctx.sx(at[0]);
  const cy = ctx.sy(at[1]);
  const color = TONE_STROKE[tone];
  return (
    <g
      onPointerDown={onDown}
      onPointerMove={onPtrMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="slider"
      aria-label={ariaLabel}
      aria-valuetext={valueText ?? `(${fmt(at[0], 2)}, ${fmt(at[1], 2)})`}
      aria-valuenow={Number(at[0].toFixed(2))}
      style={{ cursor: "grab", outline: "none" }}
      className="group"
    >
      <circle cx={cx} cy={cy} r={Math.max(r + 14, 22 / ctx.pxPerUnit)} fill="transparent" />
      <circle cx={cx} cy={cy} r={r + 5} fill={color} opacity={0.16} className="transition-opacity group-hover:opacity-30" />
      <circle cx={cx} cy={cy} r={r + 6} fill="none" stroke="var(--accent)" strokeWidth={2} className="opacity-0 group-focus-visible:opacity-100" />
      <circle cx={cx} cy={cy} r={r} fill={color} stroke="var(--surface)" strokeWidth={1.5} />
      {label && (
        <text x={cx + dx} y={cy + dy} fontSize={14} fontWeight={600} fill="var(--fg)" fontFamily="var(--font-sans)" {...HALO}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Congruence tick marks (n = 1..4) centered at fraction `at` along segment a→b. */
export function TickMark({ a, b, n = 1, tone = "secondary", at = 0.5 }: { a: Pt; b: Pt; n?: number; tone?: Tone; at?: number }) {
  const ctx = usePlot();
  const x1 = ctx.sx(a[0]), y1 = ctx.sy(a[1]), x2 = ctx.sx(b[0]), y2 = ctx.sy(b[1]);
  const dx = x2 - x1, dy = y2 - y1;
  const l = Math.hypot(dx, dy);
  if (!(l > 1e-6)) return null;
  const ux = dx / l, uy = dy / l;
  const mx = x1 + dx * at, my = y1 + dy * at;
  const color = TONE_STROKE[tone === "default" ? "secondary" : tone];
  return (
    <g stroke={color} strokeWidth={2} strokeLinecap="round">
      {Array.from({ length: Math.min(4, n) }, (_, t) => {
        const o = (t - (Math.min(4, n) - 1) / 2) * 5;
        const cx = mx + ux * o, cy = my + uy * o;
        return <line key={t} x1={cx - uy * 6} y1={cy + ux * 6} x2={cx + uy * 6} y2={cy - ux * 6} />;
      })}
    </g>
  );
}
