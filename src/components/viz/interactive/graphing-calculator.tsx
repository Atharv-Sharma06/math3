"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";
import { Crosshair, Eye, EyeOff, Minus, Plus, RotateCcw, Trash2 } from "lucide-react";
import { FnCurve, Plot, PlotPoint, usePlot, W } from "../plot";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  DEFAULT_PARAMS,
  DEFAULT_VIEW,
  PARAM_NAMES,
  VIEW_ASPECT,
  compileExpr,
  findIntersections,
  findRoots,
  panView,
  sig,
  viewBounds,
  zoomView,
  type Compiled,
  type Fn,
  type ParamName,
  type ParamValues,
  type View,
} from "@/lib/viz-math/functions";
import { cn } from "@/lib/utils";
import { Controls, Figure, Readout, SERIES_COLORS, VizLayout } from "./fn-kit";

interface Row {
  id: number;
  text: string;
  visible: boolean;
}

interface Mark {
  x: number;
  y: number;
  kind: "zero" | "intersection";
  color: string;
}

const MAX_ROWS = 6;
const VB_W = W + 42; // Plot's viewBox width
const fmt = (v: number) => (Math.abs(v) < 1e-9 ? "0" : String(sig(v, 5)));

function Markers({ marks }: { marks: Mark[] }) {
  const ctx = usePlot();
  return (
    <g>
      {marks.map((m, i) => (
        <circle
          key={`${m.kind}${i}`}
          cx={ctx.sx(m.x)}
          cy={ctx.sy(m.y)}
          r={m.kind === "zero" ? 4.5 : 5.5}
          fill={m.kind === "zero" ? "var(--surface)" : m.color}
          stroke={m.color}
          strokeWidth={2}
        >
          <title>{`${m.kind === "zero" ? "Zero" : "Intersection"} at (${fmt(m.x)}, ${fmt(m.y)})`}</title>
        </circle>
      ))}
    </g>
  );
}

/** Props: { initial?: string[] }  expressions in x; the letters a, b, c, h, k become sliders. */
export default function GraphingCalculator({ initial }: { initial?: string[] }) {
  const seed = initial && initial.length > 0 ? initial.slice(0, MAX_ROWS) : ["x^2 - 4", "x + 2"];
  const nextId = useRef(seed.length);
  const [rows, setRows] = useState<Row[]>(() => seed.map((text, id) => ({ id, text, visible: true })));
  const [params, setParams] = useState<ParamValues>(DEFAULT_PARAMS);
  const [view, setView] = useState<View>(DEFAULT_VIEW);
  const [traceRow, setTraceRow] = useState<number | null>(0);
  const [traceX, setTraceX] = useState(1);
  const [showZeros, setShowZeros] = useState(true);
  const [showInt, setShowInt] = useState(true);

  const wrapRef = useRef<HTMLDivElement>(null);
  const bounds = viewBounds(view);

  /* ---------------- compile ---------------- */
  const texts = rows.map((r) => r.text).join("\u0000");
  const compiled = useMemo<Compiled[]>(() => rows.map((r) => compileExpr(r.text, () => params)), [texts, params]); // eslint-disable-line react-hooks/exhaustive-deps
  const fns = useMemo<(Fn | null)[]>(() => compiled.map((c) => (c.ok ? (x: number) => c.fn(x) : null)), [compiled]);
  const usedParams = useMemo(() => {
    const s = new Set<ParamName>();
    compiled.forEach((c) => c.ok && c.params.forEach((p) => s.add(p)));
    return PARAM_NAMES.filter((p) => s.has(p));
  }, [compiled]);

  /* ---------------- zeros and intersections (deferred while panning) ---------------- */
  const dView = useDeferredValue(view);
  const marks = useMemo<Mark[]>(() => {
    const b = viewBounds(dView);
    const out: Mark[] = [];
    const live = rows.map((r, i) => ({ r, f: fns[i]!, i })).filter((q) => q.r.visible && q.f);
    if (showZeros) {
      for (const { f, i } of live) {
        for (const x of findRoots(f, b.x[0], b.x[1], 500)) out.push({ x, y: 0, kind: "zero", color: SERIES_COLORS[rows[i]!.id % SERIES_COLORS.length]! });
      }
    }
    if (showInt) {
      for (let u = 0; u < live.length; u++)
        for (let v = u + 1; v < live.length; v++)
          for (const x of findIntersections(live[u]!.f, live[v]!.f, b.x[0], b.x[1], 500)) {
            const y = live[u]!.f(x);
            if (Number.isFinite(y)) out.push({ x, y, kind: "intersection", color: "var(--fg)" });
          }
    }
    return out.slice(0, 40);
  }, [rows, fns, dView, showZeros, showInt]);

  /* ---------------- trace ---------------- */
  const traceIdx = traceRow === null ? -1 : rows.findIndex((r) => r.id === traceRow);
  const traceFn = traceIdx >= 0 ? fns[traceIdx] : null;
  const traceY = traceFn ? traceFn(traceX) : NaN;
  const traceColor = traceIdx >= 0 ? SERIES_COLORS[rows[traceIdx]!.id % SERIES_COLORS.length]! : "var(--accent)";

  /* ---------------- geometry helpers ---------------- */
  const toData = useCallback(
    (clientX: number, clientY: number) => {
      const svg = wrapRef.current?.querySelector("svg");
      if (!svg) return null;
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0) return null;
      const s = rect.width / VB_W;
      const vx = (clientX - rect.left) / s - 28;
      const vy = (clientY - rect.top) / s - 14;
      const b = viewBounds(view);
      const per = view.w / W;
      return { x: b.x[0] + vx * per, y: b.y[1] - vy * per, dataPerPx: per / s };
    },
    [view],
  );

  /* ---------------- pointer: pan, pinch, click-to-trace ---------------- */
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const lastPinch = useRef<number | null>(null);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    if (pointers.current.size === 1) start.current = { x: e.clientX, y: e.clientY, moved: false };
    else {
      start.current = null;
      const [a, b] = [...pointers.current.values()];
      lastPinch.current = Math.hypot(a!.x - b!.x, a!.y - b!.y);
    }
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a!.x - b!.x, a!.y - b!.y);
      if (lastPinch.current && d > 0) {
        const mid = toData((a!.x + b!.x) / 2, (a!.y + b!.y) / 2);
        const factor = lastPinch.current / d;
        if (mid) setView((v) => zoomView(v, factor, mid.x, mid.y));
      }
      lastPinch.current = d;
      return;
    }
    const geo = toData(e.clientX, e.clientY);
    if (!geo || !start.current) return;
    if (Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 4) start.current.moved = true;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    if (dx !== 0 || dy !== 0) setView((v) => panView(v, -dx * geo.dataPerPx, dy * geo.dataPerPx));
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const wasClick = pointers.current.size === 1 && start.current && !start.current.moved;
    pointers.current.delete(e.pointerId);
    lastPinch.current = null;
    if (wasClick && traceRow !== null) {
      const p = toData(e.clientX, e.clientY);
      if (p) setTraceX(p.x);
    }
    if (pointers.current.size === 0) start.current = null;
  };

  // Wheel zoom needs a non-passive listener so the page does not scroll.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const p = toData(e.clientX, e.clientY);
      const factor = Math.exp(Math.max(-200, Math.min(200, e.deltaY)) * 0.0015);
      setView((v) => (p ? zoomView(v, factor, p.x, p.y) : zoomView(v, factor)));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [toData]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const step = view.w * 0.05;
    const map: Record<string, () => void> = {
      ArrowLeft: () => setView((v) => panView(v, -step, 0)),
      ArrowRight: () => setView((v) => panView(v, step, 0)),
      ArrowUp: () => setView((v) => panView(v, 0, step)),
      ArrowDown: () => setView((v) => panView(v, 0, -step)),
      "+": () => setView((v) => zoomView(v, 0.8)),
      "=": () => setView((v) => zoomView(v, 0.8)),
      "-": () => setView((v) => zoomView(v, 1.25)),
      "0": () => setView(DEFAULT_VIEW),
    };
    const fn = map[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  /* ---------------- row editing ---------------- */
  const setRow = (id: number, patch: Partial<Row>) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const addRow = () => {
    if (rows.length >= MAX_ROWS) return;
    const id = nextId.current++;
    setRows((rs) => [...rs, { id, text: "", visible: true }]);
  };
  const removeRow = (id: number) => {
    setRows((rs) => rs.filter((r) => r.id !== id));
    if (traceRow === id) setTraceRow(null);
  };

  const visibleCount = rows.filter((r, i) => r.visible && fns[i]).length;
  const title = `Graph with ${visibleCount} plotted expression${visibleCount === 1 ? "" : "s"}. Window x from ${fmt(bounds.x[0])} to ${fmt(bounds.x[1])}, y from ${fmt(bounds.y[0])} to ${fmt(bounds.y[1])}.${marks.length ? ` ${marks.length} zero or intersection point${marks.length === 1 ? "" : "s"} marked.` : ""}`;

  const figure = (
    <Figure>
      <div
        ref={wrapRef}
        tabIndex={0}
        role="group"
        aria-label="Graph area. Drag to pan, scroll or pinch to zoom, arrow keys pan, plus and minus zoom, zero resets."
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
        className="relative cursor-grab touch-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent active:cursor-grabbing"
      >
        <Plot x={bounds.x} y={bounds.y} aspect={VIEW_ASPECT} xLabel="x" yLabel="y" title={title}>
          {rows.map((r, i) => {
            const f = fns[i];
            return r.visible && f ? <FnCurve key={r.id} f={f} color={SERIES_COLORS[r.id % SERIES_COLORS.length]} width={2.5} samples={500} /> : null;
          })}
          <Markers marks={marks} />
          {traceFn && Number.isFinite(traceY) && (
            <PlotPoint
              x={traceX}
              y={traceY}
              r={6}
              tone="default"
              draggable
              keyStep={view.w / 100}
              ariaLabel="Trace point. Use left and right arrow keys to move it along the curve."
              onDrag={(p) => setTraceX(p.x)}
              label={`(${fmt(traceX)}, ${fmt(traceY)})`}
              dy={-12}
            />
          )}
        </Plot>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1.5">
        <p className="text-[12px] text-muted">Drag to pan, scroll or pinch to zoom.</p>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-sm" aria-label="Zoom in" onClick={() => setView((v) => zoomView(v, 0.8))}>
            <Plus />
          </Button>
          <Button variant="ghost" size="icon-sm" aria-label="Zoom out" onClick={() => setView((v) => zoomView(v, 1.25))}>
            <Minus />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setView(DEFAULT_VIEW)}>
            <RotateCcw /> Reset view
          </Button>
        </div>
      </div>
    </Figure>
  );

  const side = (
    <>
      <Controls title="Expressions">
        <div className="grid gap-2.5">
          {rows.map((r, i) => {
            const c = compiled[i]!;
            const color = SERIES_COLORS[r.id % SERIES_COLORS.length]!;
            const errId = `gc-err-${r.id}`;
            return (
              <div key={r.id} className="grid gap-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-pressed={r.visible}
                    aria-label={`${r.visible ? "Hide" : "Show"} expression ${i + 1}`}
                    onClick={() => setRow(r.id, { visible: !r.visible })}
                    className="grid size-7 shrink-0 place-items-center rounded-md text-fg-2 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="grid size-5 place-items-center rounded-full" style={{ background: r.visible ? color : "transparent", border: `2px solid ${color}` }}>
                      {r.visible ? <Eye className="size-3 text-bg" /> : <EyeOff className="size-3" style={{ color }} />}
                    </span>
                  </button>
                  <Input
                    value={r.text}
                    onChange={(e) => setRow(r.id, { text: e.target.value })}
                    aria-label={`Expression ${i + 1}`}
                    aria-invalid={!c.ok && !c.empty ? true : undefined}
                    aria-describedby={!c.ok && !c.empty ? errId : undefined}
                    placeholder="y = x^2 - 4"
                    spellCheck={false}
                    autoComplete="off"
                    className={cn("h-8 min-w-0 font-mono text-[13px]", !c.ok && !c.empty && "border-danger focus:border-danger")}
                  />
                  <Button
                    variant={traceRow === r.id ? "subtle" : "ghost"}
                    size="icon-sm"
                    aria-pressed={traceRow === r.id}
                    aria-label={`Trace expression ${i + 1}`}
                    disabled={!c.ok}
                    onClick={() => {
                      setTraceRow(traceRow === r.id ? null : r.id);
                    }}
                  >
                    <Crosshair />
                  </Button>
                  <Button variant="ghost" size="icon-sm" aria-label={`Remove expression ${i + 1}`} onClick={() => removeRow(r.id)}>
                    <Trash2 />
                  </Button>
                </div>
                {!c.ok && !c.empty && (
                  <p id={errId} className="pl-8 text-[12px] text-danger">
                    {c.error}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <Button variant="secondary" size="sm" className="justify-self-start" onClick={addRow} disabled={rows.length >= MAX_ROWS}>
          <Plus /> Add expression
        </Button>
        {usedParams.length > 0 && (
          <div className="grid gap-2 border-t border-border pt-3">
            <div className="text-[13px] font-medium text-fg-2">Parameters</div>
            {usedParams.map((p) => (
              <Slider
                key={p}
                label={`$${p}$`}
                value={params[p]}
                onChange={(v) => setParams((s) => ({ ...s, [p]: Math.round(v * 100) / 100 }))}
                min={-5}
                max={5}
                step={0.1}
                display={`$${params[p]}$`}
              />
            ))}
          </div>
        )}
      </Controls>
      <Controls title="Analysis">
        <Switch checked={showZeros} onChange={setShowZeros} label="Mark zeros" />
        <Switch checked={showInt} onChange={setShowInt} label="Mark intersections" />
      </Controls>
    </>
  );

  const zeros = marks.filter((m) => m.kind === "zero");
  const ints = marks.filter((m) => m.kind === "intersection");

  return (
    <div className="grid gap-4">
      <VizLayout figure={figure} side={side} />
      <Readout label="Graph readout" className="grid gap-3">
        <div>
          <div className="text-[13px] font-medium text-fg-2">Trace</div>
          {traceFn ? (
            <div className="mt-1 grid gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block size-2.5 rounded-full" style={{ background: traceColor }} aria-hidden />
                <Tex>{Number.isFinite(traceY) ? `(x,\\ y) = \\left(${fmt(traceX)},\\ ${fmt(traceY)}\\right)` : `x = ${fmt(traceX)}:\\ \\text{undefined}`}</Tex>
              </div>
              <Slider
                label="Trace $x$"
                value={Math.min(bounds.x[1], Math.max(bounds.x[0], traceX))}
                onChange={setTraceX}
                min={bounds.x[0]}
                max={bounds.x[1]}
                step={view.w / 500}
                display={`$${fmt(traceX)}$`}
              />
            </div>
          ) : (
            <p className="text-fg-2">Choose the crosshair beside an expression, then drag the point, click the graph, or use the slider.</p>
          )}
        </div>
        <div className="grid gap-x-6 gap-y-2 @lg:grid-cols-2">
          <div>
            <div className="text-[13px] font-medium text-fg-2">Zeros in view</div>
            {!showZeros ? (
              <p className="text-muted">Turned off.</p>
            ) : zeros.length === 0 ? (
              <p className="text-muted">None in this window.</p>
            ) : (
              <ul className="mt-0.5 grid gap-0.5">
                {zeros.slice(0, 10).map((m, i) => (
                  <li key={i}>
                    <Tex>{`x = ${fmt(m.x)}`}</Tex>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <div className="text-[13px] font-medium text-fg-2">Intersections in view</div>
            {!showInt ? (
              <p className="text-muted">Turned off.</p>
            ) : ints.length === 0 ? (
              <p className="text-muted">None in this window.</p>
            ) : (
              <ul className="mt-0.5 grid gap-0.5">
                {ints.slice(0, 10).map((m, i) => (
                  <li key={i}>
                    <Tex>{`\\left(${fmt(m.x)},\\ ${fmt(m.y)}\\right)`}</Tex>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <p className="text-[12px] text-muted">
          Window: <Tex>{`${fmt(bounds.x[0])} \\le x \\le ${fmt(bounds.x[1])}`}</Tex>, <Tex>{`${fmt(bounds.y[0])} \\le y \\le ${fmt(bounds.y[1])}`}</Tex>. Type expressions such as 2(x-1)^2 - 3, sqrt(x+4), |x|, log_2(x), or a*x^2 + b with free parameters.
        </p>
      </Readout>
    </div>
  );
}
