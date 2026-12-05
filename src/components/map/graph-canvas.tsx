"use client";

import { Maximize2, Minus, Plus } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { GRAPH_LAYOUT } from "@/lib/mastery";
import { clamp, cn, pct } from "@/lib/utils";
import {
  ancestorsOf,
  descendantsOf,
  nearestInDirection,
  NODE_H,
  NODE_W,
  wrapLabel,
  type Direction,
  type LBand,
  type LEdge,
  type Layout,
  type LNode,
} from "./graph-utils";
import { GlyphShapes, NODE_STYLE, PENDING_STYLE, STATUS_LABEL } from "./status";

/* ------------------------------------------------------------------ */
/* View math                                                           */
/* ------------------------------------------------------------------ */

/** The view is stored as the world point shown at the centre of the visible area, plus a scale. */
interface View {
  k: number;
  cx: number;
  cy: number;
}
interface Geo {
  w: number;
  h: number;
  /** Pixels at the bottom covered by the mobile detail sheet. */
  inset: number;
}

const MIN_K = 0.15;
const MAX_K = 2.5;
/** Below this scale nodes drop their text; band titles grow instead. */
const DETAIL_K = 0.42;

const screenOf = (v: View, g: Geo) => ({ tx: g.w / 2 - v.cx * v.k, ty: (g.h - g.inset) / 2 - v.cy * v.k });

function fitView(layout: Layout, g: Geo): View {
  const k = clamp(Math.min(g.w / layout.width, (g.h - g.inset) / layout.height) * 0.97, MIN_K, 1);
  return { k, cx: layout.width / 2, cy: layout.height / 2 };
}

/** Readable default: fit when the graph is small, otherwise start at the top-left at a legible scale. */
function defaultView(layout: Layout, g: Geo): View {
  const fit = fitView(layout, g);
  if (fit.k >= 0.5) return fit;
  const k = 0.62;
  return { k, cx: g.w / 2 / k - 8, cy: (g.h - g.inset) / 2 / k - 8 };
}

function clampCenter(v: View, layout: Layout): View {
  return { k: v.k, cx: clamp(v.cx, -120, layout.width + 120), cy: clamp(v.cy, -120, layout.height + 120) };
}

function isVisible(node: LNode, v: View, g: Geo, margin = 24): boolean {
  const { tx, ty } = screenOf(v, g);
  const x1 = node.x * v.k + tx;
  const y1 = node.y * v.k + ty;
  const x2 = (node.x + NODE_W) * v.k + tx;
  const y2 = (node.y + NODE_H) * v.k + ty;
  return x1 >= margin && y1 >= margin && x2 <= g.w - margin && y2 <= g.h - g.inset - margin;
}

function centerOn(node: LNode, v: View, minK: number): View {
  return { k: clamp(Math.max(v.k, minK), MIN_K, MAX_K), cx: node.x + NODE_W / 2, cy: node.y + NODE_H / 2 };
}

/* ------------------------------------------------------------------ */
/* Memoized layers                                                     */
/* ------------------------------------------------------------------ */

const nodeIdOf = (el: EventTarget | null): string | null =>
  el instanceof Element ? (el.closest("[data-node-id]")?.getAttribute("data-node-id") ?? null) : null;

interface NodeViewProps {
  node: LNode;
  detail: boolean;
  pending: boolean;
  dim: boolean;
  selected: boolean;
  tabbable: boolean;
  onActivate: (id: string, via: "pointer" | "keyboard") => void;
  onHover: (id: string | null) => void;
}

const NodeView = memo(function NodeView({ node, detail, pending, dim, selected, tabbable, onActivate, onHover }: NodeViewProps) {
  const st = pending ? PENDING_STYLE : NODE_STYLE[node.status];
  const glyphStatus = pending ? "untested" : node.status;
  const [l1, l2] = wrapLabel(node.label, 21);
  const status = pending ? "" : `, ${STATUS_LABEL[node.status]}${node.status === "untested" ? "" : `, ${pct(node.estimate)}`}`;
  return (
    <g
      data-node-id={node.id}
      data-status={pending ? "pending" : node.status}
      role="button"
      tabIndex={tabbable ? 0 : -1}
      aria-label={`${node.label}${status}`}
      aria-pressed={selected}
      className="group cursor-pointer outline-none transition-opacity duration-150"
      style={{ opacity: dim ? 0.2 : 1 }}
      onClick={() => onActivate(node.id, "pointer")}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onActivate(node.id, "keyboard");
        }
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(node.id)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(null)}
    >
      <title>{node.label}</title>
      {/* Enlarged invisible hit area for touch. */}
      <rect x={node.x - 6} y={node.y - 6} width={NODE_W + 12} height={NODE_H + 12} fill="transparent" />
      <rect
        x={node.x - 4}
        y={node.y - 4}
        width={NODE_W + 8}
        height={NODE_H + 8}
        rx={11}
        fill="none"
        strokeWidth={2}
        className={cn("stroke-accent transition-opacity", selected ? "opacity-100" : "opacity-0 group-focus-visible:opacity-100")}
      />
      <rect
        x={node.x}
        y={node.y}
        width={NODE_W}
        height={NODE_H}
        rx={8}
        style={{ fill: st.fill, stroke: st.stroke, strokeWidth: st.strokeWidth, strokeDasharray: st.dash }}
      />
      <g transform={`translate(${node.x + (detail ? 10 : NODE_W / 2 - 10)} ${node.y + 12})`}>
        <GlyphShapes status={glyphStatus} inverted={st.inverted} />
      </g>
      {detail && (
        <text
          x={node.x + 36}
          y={l2 ? node.y + 19 : node.y + 26}
          fontSize={11.5}
          fontWeight={500}
          style={{ fill: st.text }}
          className="pointer-events-none select-none"
        >
          <tspan x={node.x + 36}>{l1}</tspan>
          {l2 && (
            <tspan x={node.x + 36} dy={14}>
              {l2}
            </tspan>
          )}
        </text>
      )}
    </g>
  );
});

const NodesLayer = memo(function NodesLayer({
  nodes,
  detail,
  pending,
  source,
  anc,
  desc,
  selectedId,
  tabId,
  onActivate,
  onHover,
}: {
  nodes: readonly LNode[];
  detail: boolean;
  pending: boolean;
  source: string | null;
  anc: ReadonlySet<string> | null;
  desc: ReadonlySet<string> | null;
  selectedId: string | null;
  tabId: string | undefined;
  onActivate: NodeViewProps["onActivate"];
  onHover: NodeViewProps["onHover"];
}) {
  return (
    <g>
      {nodes.map((n) => (
        <NodeView
          key={n.id}
          node={n}
          detail={detail}
          pending={pending}
          dim={source !== null && n.id !== source && !anc?.has(n.id) && !desc?.has(n.id)}
          selected={n.id === selectedId}
          tabbable={n.id === tabId}
          onActivate={onActivate}
          onHover={onHover}
        />
      ))}
    </g>
  );
});

type EdgeState = "base" | "dim" | "hl";

const EdgeView = memo(function EdgeView({ edge, state, markers }: { edge: LEdge; state: EdgeState; markers: { base: string; hl: string } }) {
  const related = edge.kind === "related";
  return (
    <path
      d={edge.d}
      fill="none"
      vectorEffect="non-scaling-stroke"
      strokeLinecap="round"
      strokeDasharray={related ? "1 5" : undefined}
      markerEnd={related ? undefined : `url(#${state === "hl" ? markers.hl : markers.base})`}
      style={{
        stroke: state === "hl" ? "var(--accent)" : related ? "var(--muted)" : "var(--border-strong)",
        strokeWidth: state === "hl" ? 1.8 : related ? 1.4 : 1,
        opacity: state === "dim" ? 0.1 : state === "hl" ? 1 : related ? 0.8 : 0.85,
      }}
    />
  );
});

const EdgesLayer = memo(function EdgesLayer({
  edges,
  showRelated,
  source,
  anc,
  desc,
  markers,
}: {
  edges: readonly LEdge[];
  showRelated: boolean;
  source: string | null;
  anc: ReadonlySet<string> | null;
  desc: ReadonlySet<string> | null;
  markers: { base: string; hl: string };
}) {
  const stateOf = (e: LEdge): EdgeState => {
    if (source === null) return "base";
    if (e.kind === "prerequisite") {
      const up = (e.from === source || anc?.has(e.from)) && (e.to === source || anc?.has(e.to));
      const down = (e.from === source || desc?.has(e.from)) && (e.to === source || desc?.has(e.to));
      return up || down ? "hl" : "dim";
    }
    return e.from === source || e.to === source ? "hl" : "dim";
  };
  const items = edges.filter((e) => showRelated || e.kind === "prerequisite").map((e) => ({ e, s: stateOf(e) }));
  return (
    <g aria-hidden>
      {items.filter((i) => i.s !== "hl").map(({ e, s }) => <EdgeView key={e.key} edge={e} state={s} markers={markers} />)}
      {items.filter((i) => i.s === "hl").map(({ e, s }) => <EdgeView key={e.key} edge={e} state={s} markers={markers} />)}
    </g>
  );
});

const BandsLayer = memo(function BandsLayer({
  bands,
  width,
  detail,
  summaries,
}: {
  bands: readonly LBand[];
  width: number;
  detail: boolean;
  summaries: Record<string, string> | null;
}) {
  const x = GRAPH_LAYOUT.padX - 18;
  const w = width - 2 * x;
  return (
    <g>
      {bands.map((b) => (
        <g key={b.group} data-band={b.group}>
          <rect x={x} y={b.y} width={w} height={b.height} rx={10} style={{ fill: "var(--surface-2)", stroke: "var(--border)", opacity: 0.55 }} />
          <text x={x + 18} y={b.y + (detail ? 20 : 25)} fontSize={detail ? 13 : 22} fontWeight={600} className="select-none" style={{ fill: "var(--fg)" }}>
            {b.title}
            <tspan fontWeight={400} dx={8} style={{ fill: "var(--muted)" }}>
              {b.subtitle}
            </tspan>
          </text>
          {summaries?.[b.group] && (
            <text x={x + w - 18} y={b.y + (detail ? 20 : 25)} fontSize={detail ? 12 : 18} textAnchor="end" className="select-none tabular-nums" style={{ fill: "var(--muted)" }}>
              {summaries[b.group]}
            </text>
          )}
        </g>
      ))}
    </g>
  );
});

/* ------------------------------------------------------------------ */
/* Canvas                                                              */
/* ------------------------------------------------------------------ */

export interface CenterRequest {
  id: string;
  /** Monotonic token: a request is applied once. */
  n: number;
  /** center: always centre (and zoom in to readable). reveal: only move if the node is off screen. */
  mode: "center" | "reveal";
}

export interface GraphCanvasProps {
  layout: Layout;
  /** Changing this resets the view (new filter). */
  layoutKey: string;
  pending: boolean;
  showRelated: boolean;
  selectedId: string | null;
  centerRequest: CenterRequest | null;
  /** Fraction of the canvas height covered by the mobile detail sheet (0 when none). */
  insetRatio: number;
  summaries: Record<string, string> | null;
  onActivate: (id: string, via: "pointer" | "keyboard") => void;
  onEscape: () => void;
  className?: string;
}

const KEY_DIR: Record<string, Direction> = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };

export function GraphCanvas({
  layout,
  layoutKey,
  pending,
  showRelated,
  selectedId,
  centerRequest,
  insetRatio,
  summaries,
  onActivate,
  onEscape,
  className,
}: GraphCanvasProps) {
  const reduced = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const markers = useMemo(() => ({ base: `m-base-${uid}`, hl: `m-hl-${uid}` }), [uid]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const geo: Geo = useMemo(() => {
    const w = size.w || 1000;
    const h = size.h || 640;
    return { w, h, inset: Math.round(h * insetRatio) };
  }, [size.w, size.h, insetRatio]);

  const baseView = useMemo(() => defaultView(layout, geo), [layout, geo]);
  const [userView, setUserView] = useState<View | null>(null);
  const [smooth, setSmooth] = useState(false);
  const view = userView ?? baseView;

  // Latest values for imperative event handlers (wheel, pointer, keyboard).
  const viewRef = useRef(view);
  const geoRef = useRef(geo);
  const layoutRef = useRef(layout);
  useEffect(() => {
    viewRef.current = view;
    geoRef.current = geo;
    layoutRef.current = layout;
  });

  // Adjust state while rendering (no effects): reset on new layout, apply centre requests once.
  const [prevKey, setPrevKey] = useState(layoutKey);
  const [handledN, setHandledN] = useState(-1);
  const [centeredId, setCenteredId] = useState<string | null>(null);
  const [lastFocus, setLastFocus] = useState<string | null>(null);
  const [prevSelected, setPrevSelected] = useState<string | null>(null);
  const keyChanged = prevKey !== layoutKey;
  if (keyChanged) {
    setPrevKey(layoutKey);
    setUserView(null);
    setSmooth(false);
  }
  if (centerRequest && centerRequest.n !== handledN) {
    setHandledN(centerRequest.n);
    const node = layout.byId.get(centerRequest.id);
    if (node) {
      const cur = keyChanged ? baseView : view;
      if (centerRequest.mode === "center" || !isVisible(node, cur, geo)) {
        setUserView(clampCenter(centerOn(node, cur, centerRequest.mode === "center" ? 0.85 : 0), layout));
        setSmooth(true);
      }
      setCenteredId(node.id);
    }
  }
  if (selectedId !== prevSelected) {
    setPrevSelected(selectedId);
    if (selectedId) setLastFocus(selectedId);
  }

  const commit = useCallback((v: View, animate = false) => {
    const next = clampCenter({ ...v, k: clamp(v.k, MIN_K, MAX_K) }, layoutRef.current);
    viewRef.current = next;
    setSmooth(animate);
    setUserView(next);
  }, []);

  /** Zoom by `factor` keeping the screen point (px, py) fixed. */
  const zoomAt = useCallback(
    (px: number, py: number, factor: number, animate = false) => {
      const v = viewRef.current;
      const g = geoRef.current;
      const k2 = clamp(v.k * factor, MIN_K, MAX_K);
      const { tx, ty } = screenOf(v, g);
      const wx = (px - tx) / v.k;
      const wy = (py - ty) / v.k;
      commit({ k: k2, cx: wx - (px - g.w / 2) / k2, cy: wy - (py - (g.h - g.inset) / 2) / k2 }, animate);
    },
    [commit],
  );
  const zoomCentre = useCallback(
    (factor: number) => {
      const g = geoRef.current;
      zoomAt(g.w / 2, (g.h - g.inset) / 2, factor, !reduced);
    },
    [zoomAt, reduced],
  );
  const fit = useCallback(() => commit(fitView(layoutRef.current, geoRef.current), !reduced), [commit, reduced]);

  // Measure the container.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (r) setSize((s) => (Math.abs(s.w - r.width) < 1 && Math.abs(s.h - r.height) < 1 ? s : { w: r.width, h: r.height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Wheel zoom needs a non-passive listener to stop the page from scrolling.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0018)));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  /* Pointer gestures: one finger/mouse pans, two fingers pinch. */
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ dragging: false, startX: 0, startY: 0, pinchDist: 0, pinchX: 0, pinchY: 0 });

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if ((e.target as Element).closest("[data-map-control]")) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (pointers.current.size === 1) {
      g.dragging = false;
      g.startX = e.clientX;
      g.startY = e.clientY;
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()] as [{ x: number; y: number }, { x: number; y: number }];
      g.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      g.pinchX = (a.x + b.x) / 2;
      g.pinchY = (a.y + b.y) / 2;
      g.dragging = true;
    }
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const el = containerRef.current;
    const g = gesture.current;
    const rect = el?.getBoundingClientRect();
    const cur = { x: e.clientX, y: e.clientY };
    pointers.current.set(e.pointerId, cur);
    if (!rect) return;
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()] as [{ x: number; y: number }, { x: number; y: number }];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      if (g.pinchDist > 0 && dist > 0) {
        zoomAt(mx - rect.left, my - rect.top, dist / g.pinchDist);
        const v = viewRef.current;
        commit({ ...v, cx: v.cx - (mx - g.pinchX) / v.k, cy: v.cy - (my - g.pinchY) / v.k });
      }
      g.pinchDist = dist;
      g.pinchX = mx;
      g.pinchY = my;
      return;
    }
    if (!g.dragging) {
      if (Math.hypot(cur.x - g.startX, cur.y - g.startY) < 5) return;
      g.dragging = true;
      try {
        el?.setPointerCapture(e.pointerId);
      } catch {}
    }
    const v = viewRef.current;
    commit({ ...v, cx: v.cx - (cur.x - prev.x) / v.k, cy: v.cy - (cur.y - prev.y) / v.k });
  };
  const endPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 0) gesture.current.dragging = false;
    else if (pointers.current.size === 1) {
      // Continue as a pan from the remaining finger without a jump.
      gesture.current.pinchDist = 0;
    }
  };

  /* Highlighting: hover > keyboard focus > selection. */
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);
  const source = [hoverId, focusId, selectedId].find((id): id is string => !!id && layout.byId.has(id)) ?? null;
  const anc = useMemo(() => (source ? ancestorsOf(source) : null), [source]);
  const desc = useMemo(() => (source ? descendantsOf(source) : null), [source]);

  const tabId = (lastFocus && layout.byId.has(lastFocus) ? lastFocus : null) ?? (selectedId && layout.byId.has(selectedId) ? selectedId : null) ?? layout.nodes[0]?.id;

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const dir = KEY_DIR[e.key];
    const id = nodeIdOf(e.target);
    if (dir && id) {
      e.preventDefault();
      const from = layout.byId.get(id);
      const next = from && nearestInDirection(from, layout.nodes, dir);
      if (next) {
        containerRef.current?.querySelector<SVGGElement>(`[data-node-id="${next.id}"]`)?.focus({ preventScroll: true });
        if (!isVisible(next, viewRef.current, geoRef.current, 40)) commit(centerOn(next, viewRef.current, 0), !reduced);
      }
      return;
    }
    if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      zoomCentre(1.3);
    } else if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      zoomCentre(1 / 1.3);
    } else if (e.key === "0") {
      e.preventDefault();
      fit();
    } else if (e.key === "Escape") {
      onEscape();
    }
  };

  const onFocus = (e: React.FocusEvent) => {
    const id = nodeIdOf(e.target);
    if (id) {
      setFocusId(id);
      setLastFocus(id);
    }
  };
  const onBlur = (e: React.FocusEvent) => {
    if (!nodeIdOf(e.relatedTarget)) setFocusId(null);
  };

  const { tx, ty } = screenOf(view, geo);
  const detail = view.k >= DETAIL_K;
  const move = smooth && !reduced;

  return (
    <div
      ref={containerRef}
      data-testid="map-canvas"
      data-center-id={centeredId ?? ""}
      data-zoom={view.k.toFixed(3)}
      className={cn(
        "relative cursor-grab touch-none select-none overflow-hidden rounded-lg border border-border bg-surface active:cursor-grabbing",
        className,
      )}
      onPointerDown={(e) => {
        setSmooth(false);
        onPointerDown(e);
      }}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <svg
        className="absolute inset-0 size-full"
        role="group"
        aria-label="Knowledge map. Use the arrow keys to move between skills, Enter to open one, plus and minus to zoom, and 0 to fit the map."
      >
        <defs>
          <marker id={markers.base} viewBox="0 0 8 8" refX={7} refY={4} markerWidth={7} markerHeight={7} orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0 0.8L7 4L0 7.2z" style={{ fill: "var(--border-strong)" }} />
          </marker>
          <marker id={markers.hl} viewBox="0 0 8 8" refX={7} refY={4} markerWidth={8} markerHeight={8} orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0 0.8L7 4L0 7.2z" style={{ fill: "var(--accent)" }} />
          </marker>
        </defs>
        <g
          data-testid="map-viewport"
          style={{
            transform: `translate(${tx}px, ${ty}px) scale(${view.k})`,
            transformOrigin: "0 0",
            transition: move ? "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
          }}
        >
          <BandsLayer bands={layout.bands} width={layout.width} detail={detail} summaries={pending ? null : summaries} />
          <EdgesLayer edges={layout.edges} showRelated={showRelated} source={source} anc={anc} desc={desc} markers={markers} />
          <NodesLayer
            nodes={layout.nodes}
            detail={detail}
            pending={pending}
            source={source}
            anc={anc}
            desc={desc}
            selectedId={selectedId}
            tabId={tabId}
            onActivate={onActivate}
            onHover={setHoverId}
          />
        </g>
      </svg>

      <div data-map-control className="absolute bottom-3 right-3 flex flex-col gap-1.5">
        <Button variant="secondary" size="icon" className="size-9 shadow-sm" aria-label="Zoom in" title="Zoom in (+)" onClick={() => zoomCentre(1.3)}>
          <Plus />
        </Button>
        <Button variant="secondary" size="icon" className="size-9 shadow-sm" aria-label="Zoom out" title="Zoom out (-)" onClick={() => zoomCentre(1 / 1.3)}>
          <Minus />
        </Button>
        <Button variant="secondary" size="icon" className="size-9 shadow-sm" aria-label="Fit map to screen" title="Fit to screen (0)" onClick={fit}>
          <Maximize2 />
        </Button>
      </div>
    </div>
  );
}
