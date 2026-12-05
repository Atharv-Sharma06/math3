"use client";

/**
 * Plot — the shared SVG coordinate-plane engine.
 *
 * Everything that draws a graph (question diagrams, lesson visuals, lab tools)
 * renders inside <Plot>. Children read the coordinate transform from context:
 *
 *   <Plot x={[-6, 6]} y={[-4, 8]}>
 *     <FnCurve f={(x) => x * x} />
 *     <PlotPoint x={1} y={1} label="(1, 1)" draggable onDrag={...} />
 *   </Plot>
 *
 * The viewBox has a fixed internal width (W = 640) so stroke widths and label
 * sizes are consistent at every screen size; the SVG scales to its container.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/questions/types";

export const W = 640;

export interface PlotCtx {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  width: number;
  height: number;
  /** data → svg */
  sx: (x: number) => number;
  sy: (y: number) => number;
  /** svg → data */
  ix: (px: number) => number;
  iy: (py: number) => number;
  /** client (mouse) coordinates → data coordinates */
  clientToData: (clientX: number, clientY: number) => { x: number; y: number } | null;
  /** px per data unit */
  unitX: number;
  unitY: number;
  clipId: string;
  /** rendered CSS pixels per SVG viewBox unit (1 until measured) */
  pxPerUnit: number;
  /** Multiplier for label font sizes so text never renders below ~10px on small screens. */
  textScale: number;
}

const Ctx = createContext<PlotCtx | null>(null);

export function usePlot(): PlotCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePlot must be used inside <Plot>");
  return c;
}

export const TONE_STROKE: Record<Tone, string> = {
  default: "var(--plot-curve)",
  accent: "var(--accent)",
  muted: "var(--muted)",
  success: "var(--success)",
  danger: "var(--danger)",
  warning: "var(--warning)",
  secondary: "var(--plot-curve-2)",
};

export interface PlotProps {
  x: [number, number];
  y: [number, number];
  /** Height / width. Default: equal unit scale on both axes (clamped to 0.45–1.25). */
  aspect?: number;
  /** Grid spacing in data units (both axes, or [x, y]). */
  step?: number | [number, number];
  /** Tick label every n grid lines (auto by default). */
  labelEvery?: number | [number, number];
  xTicks?: "default" | "pi" | "none";
  yTicks?: "default" | "none";
  grid?: boolean;
  axes?: boolean;
  xLabel?: string;
  yLabel?: string;
  className?: string;
  /** Accessible description of the graph. */
  title?: string;
  children?: ReactNode;
  onPointerDown?: (p: { x: number; y: number }, e: RPointerEvent<SVGSVGElement>) => void;
  onPointerMove?: (p: { x: number; y: number }, e: RPointerEvent<SVGSVGElement>) => void;
  style?: React.CSSProperties;
}

function niceStep(range: number): number {
  const raw = range / 10;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const m = raw / pow;
  const nice = m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10;
  return nice * pow;
}

function fmtTick(v: number): string {
  const r = Math.round(v * 1000) / 1000;
  if (Object.is(r, -0)) return "0";
  return r < 0 ? `−${Math.abs(r)}` : `${r}`;
}

function piLabel(v: number): string {
  // v in units of π/2 multiples
  const k = Math.round(v / (Math.PI / 2));
  if (k === 0) return "0";
  const sign = k < 0 ? "−" : "";
  const a = Math.abs(k);
  if (a % 2 === 0) {
    const n = a / 2;
    return `${sign}${n === 1 ? "" : n}π`;
  }
  return `${sign}${a === 1 ? "" : a}π/2`;
}

export function Plot({
  x,
  y,
  aspect,
  step,
  labelEvery,
  xTicks = "default",
  yTicks = "default",
  grid = true,
  axes = true,
  xLabel,
  yLabel,
  className,
  title,
  children,
  onPointerDown,
  onPointerMove,
  style,
}: PlotProps) {
  const [xMin, xMax] = x;
  const [yMin, yMax] = y;
  const ratio = aspect ?? Math.min(1.25, Math.max(0.45, (yMax - yMin) / (xMax - xMin)));
  const width = W;
  const height = Math.round(W * ratio);
  // The <svg> element lives in state (not a ref) so the context stays pure for render.
  const [svgEl, setSvgEl] = useState<SVGSVGElement | null>(null);
  const [pxPerUnit, setPxPerUnit] = useState(1);
  useEffect(() => {
    if (!svgEl) return;
    const measure = () => {
      const w = svgEl.getBoundingClientRect().width;
      if (w > 0) setPxPerUnit(w / (width + 42));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svgEl);
    return () => ro.disconnect();
  }, [svgEl, width]);
  const rawId = useId();
  const clipId = `clip${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  const ctx = useMemo<PlotCtx>(() => {
    const unitX = width / (xMax - xMin);
    const unitY = height / (yMax - yMin);
    const sx = (v: number) => (v - xMin) * unitX;
    const sy = (v: number) => height - (v - yMin) * unitY;
    const ix = (px: number) => xMin + px / unitX;
    const iy = (py: number) => yMin + (height - py) / unitY;
    const clientToData = (cx: number, cy: number) => {
      const svg = svgEl;
      if (!svg) return null;
      const m = svg.getScreenCTM();
      if (!m) return null;
      const pt = new DOMPoint(cx, cy).matrixTransform(m.inverse());
      return { x: ix(pt.x), y: iy(pt.y) };
    };
    // Labels are sized in viewBox units; when the plot is drawn small (phones),
    // grow them so a 12-unit label still renders at >= ~10px.
    const textScale = Math.min(2.2, Math.max(1, 10.2 / (12 * pxPerUnit)));
    return { xMin, xMax, yMin, yMax, width, height, sx, sy, ix, iy, clientToData, unitX, unitY, clipId, pxPerUnit, textScale };
  }, [xMin, xMax, yMin, yMax, width, height, clipId, svgEl, pxPerUnit]);

  const [stepX, stepY] = Array.isArray(step)
    ? step
    : step
      ? [step, step]
      : xTicks === "pi"
        ? [Math.PI / 2, niceStep(yMax - yMin)]
        : [niceStep(xMax - xMin), niceStep(yMax - yMin)];
  const pxPerGridX = stepX * ctx.unitX;
  const pxPerGridY = stepY * ctx.unitY;
  const [everyX, everyY] = Array.isArray(labelEvery)
    ? labelEvery
    : labelEvery
      ? [labelEvery, labelEvery]
      : [Math.max(1, Math.ceil((34 * ctx.textScale) / pxPerGridX)), Math.max(1, Math.ceil((22 * ctx.textScale) / pxPerGridY))];
  const ts = ctx.textScale;

  const xLines: number[] = [];
  for (let v = Math.ceil(xMin / stepX) * stepX; v <= xMax + 1e-9; v += stepX) xLines.push(v);
  const yLines: number[] = [];
  for (let v = Math.ceil(yMin / stepY) * stepY; v <= yMax + 1e-9; v += stepY) yLines.push(v);

  const axisY = yMin <= 0 && yMax >= 0 ? ctx.sy(0) : yMin > 0 ? height : 0;
  const axisX = xMin <= 0 && xMax >= 0 ? ctx.sx(0) : xMin > 0 ? 0 : width;

  // Left margin: wide enough for the longest y-axis label drawn to the left of the
  // axis (12-unit digits are about 7 units wide), so 4-digit labels like 1600 fit.
  const yLabelX = Math.max(-4, Math.min(width - 4, axisX - 6));
  const yLabelChars =
    yTicks === "none" || !axes
      ? 0
      : Math.max(0, ...yLines.filter((v) => Math.abs(v) >= 1e-9 && Math.round(v / stepY) % everyY === 0).map((v) => fmtTick(v).length));
  const padLeft = Math.max(28 * ts, yLabelChars * 7.1 * ts - yLabelX + 3);

  const handle = (fn?: (p: { x: number; y: number }, e: RPointerEvent<SVGSVGElement>) => void) =>
    fn
      ? (e: RPointerEvent<SVGSVGElement>) => {
          const p = ctx.clientToData(e.clientX, e.clientY);
          if (p) fn(p, e);
        }
      : undefined;

  return (
    <Ctx.Provider value={ctx}>
      <svg
        ref={setSvgEl}
        viewBox={`${-padLeft} ${-14 * ctx.textScale} ${width + padLeft + 14 * ctx.textScale} ${height + 40 * ctx.textScale}`}
        className={cn("block h-auto w-full select-none touch-none text-fg", className)}
        role="figure"
        aria-label={title ?? "Coordinate graph"}
        onPointerDown={handle(onPointerDown)}
        onPointerMove={handle(onPointerMove)}
        style={style}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={0} y={0} width={width} height={height} />
          </clipPath>
          <marker id={`${clipId}-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--plot-axis)" />
          </marker>
        </defs>
        <rect x={0} y={0} width={width} height={height} fill="var(--surface)" />
        {grid && (
          <g stroke="var(--plot-grid)" strokeWidth={1} shapeRendering="crispEdges">
            {xLines.map((v) => (
              <line key={`gx${v}`} x1={ctx.sx(v)} x2={ctx.sx(v)} y1={0} y2={height} />
            ))}
            {yLines.map((v) => (
              <line key={`gy${v}`} x1={0} x2={width} y1={ctx.sy(v)} y2={ctx.sy(v)} />
            ))}
          </g>
        )}
        {axes && (
          <g>
            <line
              x1={0}
              x2={width}
              y1={axisY}
              y2={axisY}
              stroke="var(--plot-axis)"
              strokeWidth={1.25}
              markerEnd={`url(#${clipId}-arrow)`}
              markerStart={`url(#${clipId}-arrow)`}
            />
            <line
              x1={axisX}
              x2={axisX}
              y1={height}
              y2={0}
              stroke="var(--plot-axis)"
              strokeWidth={1.25}
              markerEnd={`url(#${clipId}-arrow)`}
              markerStart={`url(#${clipId}-arrow)`}
            />
            <g fontSize={12 * ts} fill="var(--muted)" fontFamily="var(--font-sans)">
              {xTicks !== "none" &&
                xLines.map((v, i) =>
                  Math.abs(v) < 1e-9 || Math.round(v / stepX) % everyX !== 0 ? null : (
                    <text key={`tx${i}`} x={ctx.sx(v)} y={Math.min(height + 14 * ts, Math.max(14 * ts, axisY + 15 * ts))} textAnchor="middle">
                      {xTicks === "pi" ? piLabel(v) : fmtTick(v)}
                    </text>
                  ),
                )}
              {yTicks !== "none" &&
                yLines.map((v, i) =>
                  Math.abs(v) < 1e-9 || Math.round(v / stepY) % everyY !== 0 ? null : (
                    <text
                      key={`ty${i}`}
                      x={Math.max(-4, Math.min(width - 4, axisX - 6))}
                      y={ctx.sy(v) + 4 * ts}
                      textAnchor="end"
                    >
                      {fmtTick(v)}
                    </text>
                  ),
                )}
            </g>
            {xLabel && (
              <text x={width - 2} y={axisY - 7} textAnchor="end" fontSize={13 * ts} fontStyle="italic" fill="var(--fg-2)" fontFamily="var(--font-serif)">
                {xLabel}
              </text>
            )}
            {yLabel && (
              <text x={axisX + 7} y={12 * ts} fontSize={13 * ts} fontStyle="italic" fill="var(--fg-2)" fontFamily="var(--font-serif)">
                {yLabel}
              </text>
            )}
          </g>
        )}
        <g clipPath={`url(#${clipId})`}>{children}</g>
        <rect x={0} y={0} width={width} height={height} fill="none" stroke="var(--border)" strokeWidth={1} />
      </svg>
    </Ctx.Provider>
  );
}

/* ------------------------------------------------------------------ */
/* Curves                                                              */
/* ------------------------------------------------------------------ */

export interface FnCurveProps {
  f: (x: number) => number;
  domain?: [number, number];
  tone?: Tone;
  color?: string;
  dashed?: boolean;
  width?: number;
  /** Max samples (adaptive refinement adds detail near steep parts). */
  samples?: number;
  opacity?: number;
}

/**
 * Samples f and builds a path, breaking the line at undefined values and at
 * vertical-asymptote-like jumps so rational/tangent graphs never draw false
 * vertical segments.
 */
export function buildFnPath(f: (x: number) => number, ctx: PlotCtx, domain?: [number, number], samples = 600): string {
  const a = Math.max(domain?.[0] ?? ctx.xMin, ctx.xMin - 1e-9);
  const b = Math.min(domain?.[1] ?? ctx.xMax, ctx.xMax + 1e-9);
  if (!(b > a)) return "";
  const n = samples;
  const yRange = ctx.yMax - ctx.yMin;
  const lo = ctx.yMin - yRange * 2;
  const hi = ctx.yMax + yRange * 2;
  let d = "";
  let penDown = false;
  let prevY: number | null = null;
  let prevX = a;
  const safe = (x: number) => {
    try {
      const v = f(x);
      return typeof v === "number" ? v : NaN;
    } catch {
      return NaN;
    }
  };
  const emit = (x: number, yv: number) => {
    const cy = Math.max(lo, Math.min(hi, yv));
    const px = ctx.sx(x).toFixed(2);
    const py = ctx.sy(cy).toFixed(2);
    d += penDown ? `L${px},${py}` : `M${px},${py}`;
    penDown = true;
  };
  for (let i = 0; i <= n; i++) {
    const xv = a + ((b - a) * i) / n;
    const yv = safe(xv);
    if (!Number.isFinite(yv)) {
      penDown = false;
      prevY = null;
      prevX = xv;
      continue;
    }
    if (prevY !== null) {
      const jump = Math.abs(yv - prevY);
      if (jump > yRange * 0.9) {
        // Check the midpoint: a true asymptote has a huge or opposite-signed midpoint.
        const mid = safe((xv + prevX) / 2);
        const between = Number.isFinite(mid) && mid >= Math.min(yv, prevY) - 1e-9 && mid <= Math.max(yv, prevY) + 1e-9;
        if (!between) penDown = false;
      }
    }
    emit(xv, yv);
    prevY = yv;
    prevX = xv;
  }
  return d;
}

export function FnCurve({ f, domain, tone = "default", color, dashed, width = 2.25, samples = 600, opacity }: FnCurveProps) {
  const ctx = usePlot();
  const d = useMemo(() => buildFnPath(f, ctx, domain, samples), [f, ctx, domain, samples]);
  return (
    <path
      d={d}
      fill="none"
      stroke={color ?? TONE_STROKE[tone]}
      strokeWidth={width}
      strokeDasharray={dashed ? "7 6" : undefined}
      strokeLinejoin="round"
      strokeLinecap="round"
      opacity={opacity}
    />
  );
}

/** Parametric curve (x(t), y(t)). */
export function ParamCurve({
  x,
  y,
  t,
  tone = "default",
  dashed,
  width = 2.25,
  samples = 400,
}: {
  x: (t: number) => number;
  y: (t: number) => number;
  t: [number, number];
  tone?: Tone;
  dashed?: boolean;
  width?: number;
  samples?: number;
}) {
  const ctx = usePlot();
  const d = useMemo(() => {
    let s = "";
    let down = false;
    for (let i = 0; i <= samples; i++) {
      const tv = t[0] + ((t[1] - t[0]) * i) / samples;
      const xv = x(tv);
      const yv = y(tv);
      if (!Number.isFinite(xv) || !Number.isFinite(yv)) {
        down = false;
        continue;
      }
      s += `${down ? "L" : "M"}${ctx.sx(xv).toFixed(2)},${ctx.sy(yv).toFixed(2)}`;
      down = true;
    }
    return s;
  }, [x, y, t, samples, ctx]);
  return <path d={d} fill="none" stroke={TONE_STROKE[tone]} strokeWidth={width} strokeDasharray={dashed ? "7 6" : undefined} strokeLinejoin="round" />;
}

/* ------------------------------------------------------------------ */
/* Lines, points, labels                                               */
/* ------------------------------------------------------------------ */

export function VLine({ x, tone = "muted", dashed = true, label }: { x: number; tone?: Tone; dashed?: boolean; label?: string }) {
  const ctx = usePlot();
  return (
    <g>
      <line x1={ctx.sx(x)} x2={ctx.sx(x)} y1={0} y2={ctx.height} stroke={TONE_STROKE[tone]} strokeWidth={1.5} strokeDasharray={dashed ? "6 5" : undefined} />
      {label && (
        <text x={ctx.sx(x) + 5} y={14 * ctx.textScale} fontSize={12 * ctx.textScale} fill={TONE_STROKE[tone]} fontFamily="var(--font-sans)">
          {label}
        </text>
      )}
    </g>
  );
}

export function HLine({ y, tone = "muted", dashed = true, label }: { y: number; tone?: Tone; dashed?: boolean; label?: string }) {
  const ctx = usePlot();
  return (
    <g>
      <line x1={0} x2={ctx.width} y1={ctx.sy(y)} y2={ctx.sy(y)} stroke={TONE_STROKE[tone]} strokeWidth={1.5} strokeDasharray={dashed ? "6 5" : undefined} />
      {label && (
        <text x={ctx.width - 4} y={ctx.sy(y) - 5} textAnchor="end" fontSize={12 * ctx.textScale} fill={TONE_STROKE[tone]} fontFamily="var(--font-sans)">
          {label}
        </text>
      )}
    </g>
  );
}

export function Segment({
  from,
  to,
  tone = "default",
  dashed,
  width = 2,
  arrow,
}: {
  from: [number, number];
  to: [number, number];
  tone?: Tone;
  dashed?: boolean;
  width?: number;
  arrow?: boolean;
}) {
  const ctx = usePlot();
  const id = `${ctx.clipId}-seg-arrow`;
  return (
    <g>
      {arrow && (
        <defs>
          <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill={TONE_STROKE[tone]} />
          </marker>
        </defs>
      )}
      <line
        x1={ctx.sx(from[0])}
        y1={ctx.sy(from[1])}
        x2={ctx.sx(to[0])}
        y2={ctx.sy(to[1])}
        stroke={TONE_STROKE[tone]}
        strokeWidth={width}
        strokeDasharray={dashed ? "6 5" : undefined}
        strokeLinecap="round"
        markerEnd={arrow ? `url(#${id})` : undefined}
      />
    </g>
  );
}

export function Polyline({
  points,
  tone = "default",
  dashed,
  closed,
  fill,
  width = 2,
}: {
  points: [number, number][];
  tone?: Tone;
  dashed?: boolean;
  closed?: boolean;
  fill?: string;
  width?: number;
}) {
  const ctx = usePlot();
  const d = points.map((p, i) => `${i ? "L" : "M"}${ctx.sx(p[0]).toFixed(2)},${ctx.sy(p[1]).toFixed(2)}`).join("") + (closed ? "Z" : "");
  return <path d={d} fill={fill ?? "none"} stroke={TONE_STROKE[tone]} strokeWidth={width} strokeDasharray={dashed ? "6 5" : undefined} strokeLinejoin="round" />;
}

/** Shade the region between f and g (or the x-axis) over [a, b]. */
export function ShadeBetween({
  f,
  g = () => 0,
  domain,
  tone = "accent",
  opacity = 0.14,
}: {
  f: (x: number) => number;
  g?: (x: number) => number;
  domain: [number, number];
  tone?: Tone;
  opacity?: number;
}) {
  const ctx = usePlot();
  const n = 200;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= n; i++) {
    const xv = domain[0] + ((domain[1] - domain[0]) * i) / n;
    top.push(`${ctx.sx(xv).toFixed(2)},${ctx.sy(f(xv)).toFixed(2)}`);
    bottom.push(`${ctx.sx(xv).toFixed(2)},${ctx.sy(g(xv)).toFixed(2)}`);
  }
  return <path d={`M${top.join("L")}L${bottom.reverse().join("L")}Z`} fill={TONE_STROKE[tone]} opacity={opacity} />;
}

export interface PlotPointProps {
  x: number;
  y: number;
  label?: string;
  open?: boolean;
  tone?: Tone;
  r?: number;
  /** Label offset in px. */
  dx?: number;
  dy?: number;
  draggable?: boolean;
  /** Called with data coordinates while dragging. */
  onDrag?: (p: { x: number; y: number }) => void;
  onDragEnd?: () => void;
  /** Accessible label for keyboard dragging. */
  ariaLabel?: string;
  /** Keyboard nudge step in data units. */
  keyStep?: number;
}

export function PlotPoint({
  x,
  y,
  label,
  open,
  tone = "accent",
  r = 5,
  dx = 8,
  dy = -9,
  draggable,
  onDrag,
  onDragEnd,
  ariaLabel,
  keyStep = 0.5,
}: PlotPointProps) {
  const ctx = usePlot();
  const dragging = useRef(false);
  const onDown = useCallback(
    (e: React.PointerEvent<SVGGElement>) => {
      if (!draggable) return;
      e.stopPropagation();
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
    },
    [draggable],
  );
  const onMove = useCallback(
    (e: React.PointerEvent<SVGGElement>) => {
      if (!dragging.current || !onDrag) return;
      const p = ctx.clientToData(e.clientX, e.clientY);
      if (p) onDrag(p);
    },
    [ctx, onDrag],
  );
  const onUp = useCallback(
    (e: React.PointerEvent<SVGGElement>) => {
      if (!dragging.current) return;
      dragging.current = false;
      (e.currentTarget as Element).releasePointerCapture(e.pointerId);
      onDragEnd?.();
    },
    [onDragEnd],
  );
  const onKey = useCallback(
    (e: React.KeyboardEvent<SVGGElement>) => {
      if (!draggable || !onDrag) return;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (!d) return;
      e.preventDefault();
      onDrag({ x: x + d[0]! * keyStep, y: y + d[1]! * keyStep });
    },
    [draggable, onDrag, x, y, keyStep],
  );
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  const cx = ctx.sx(x);
  const cy = ctx.sy(y);
  const stroke = TONE_STROKE[tone];
  return (
    <g
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
      tabIndex={draggable ? 0 : undefined}
      role={draggable ? "slider" : undefined}
      aria-label={draggable ? (ariaLabel ?? `Point at (${x.toFixed(2)}, ${y.toFixed(2)})`) : undefined}
      aria-valuetext={draggable ? `(${x.toFixed(2)}, ${y.toFixed(2)})` : undefined}
      style={{ cursor: draggable ? "grab" : undefined, outline: "none" }}
      className="group"
    >
      {draggable && <circle cx={cx} cy={cy} r={Math.max(r + 10, 22 / ctx.pxPerUnit)} fill="transparent" />}
      {draggable && <circle cx={cx} cy={cy} r={r + 5} fill={stroke} opacity={0.14} className="transition-opacity group-hover:opacity-25 group-focus:opacity-30" />}
      <circle cx={cx} cy={cy} r={r} fill={open ? "var(--surface)" : stroke} stroke={stroke} strokeWidth={2} />
      {label && (
        <text
          x={cx + dx * ctx.textScale}
          y={cy + dy * ctx.textScale}
          fontSize={13 * ctx.textScale}
          fill="var(--fg)"
          fontFamily="var(--font-sans)"
          paintOrder="stroke"
          stroke="var(--surface)"
          strokeWidth={4}
          strokeLinejoin="round"
        >
          {label}
        </text>
      )}
    </g>
  );
}

export function PlotLabel({
  x,
  y,
  children,
  tone = "default",
  anchor = "start",
  size = 13,
  italic,
}: {
  x: number;
  y: number;
  children: ReactNode;
  tone?: Tone;
  anchor?: "start" | "middle" | "end";
  size?: number;
  italic?: boolean;
}) {
  const ctx = usePlot();
  return (
    <text
      x={ctx.sx(x)}
      y={ctx.sy(y)}
      textAnchor={anchor}
      fontSize={size * ctx.textScale}
      fill={tone === "default" ? "var(--fg)" : TONE_STROKE[tone]}
      fontFamily={italic ? "var(--font-serif)" : "var(--font-sans)"}
      fontStyle={italic ? "italic" : undefined}
      paintOrder="stroke"
      stroke="var(--surface)"
      strokeWidth={4}
      strokeLinejoin="round"
    >
      {children}
    </text>
  );
}
