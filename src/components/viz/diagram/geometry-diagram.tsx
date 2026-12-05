"use client";

/**
 * GeometryDiagram: renders a serializable { type: "geometry" } spec.
 *
 * Conventions
 * - Coordinates live in an abstract box [0,width] x [0,height] with y DOWN.
 * - Arc / sector angles are standard math degrees: 0 is to the right (+x),
 *   positive is counterclockwise as seen on screen; an arc runs counterclockwise
 *   from startDeg to endDeg.
 * - Point / segment labels are placed away from the figure's centroid unless
 *   `labelOffset` (in box units) is given.
 * - Sizes (stroke, text, marks) scale with the box so a diagram reads the same
 *   whether the spec is 200 or 600 units wide.
 */
import { useId, useMemo, type ReactNode } from "react";
import type { Diagram, GeoElement, Tone } from "@/lib/questions/types";

type Spec = Extract<Diagram, { type: "geometry" }>;
type V = readonly [number, number];

const TONE: Record<Tone, string> = {
  default: "var(--fg)",
  accent: "var(--accent)",
  muted: "var(--faint)",
  success: "var(--success)",
  danger: "var(--danger)",
  warning: "var(--warning)",
  secondary: "var(--plot-curve-2)",
};
const TEXT_TONE: Record<Tone, string> = { ...TONE, accent: "var(--accent-text)", muted: "var(--muted)" };

const fin = (p: readonly number[] | undefined): boolean => !!p && p.length >= 2 && Number.isFinite(p[0]) && Number.isFinite(p[1]);

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "+": "⁺" };
const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const GREEK: Record<string, string> = {
  theta: "θ",
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "δ",
  pi: "π",
  phi: "φ",
  angle: "∠",
  triangle: "△",
  circ: "°",
  cdot: "·",
  times: "×",
  sqrt: "√",
  parallel: "∥",
  perp: "⊥",
  cong: "≅",
  sim: "∼",
  widehat: "",
  overline: "",
  overarc: "",
  text: "",
  mathrm: "",
  ldots: "…",
  circle: "○",
};

/** Convert light LaTeX in a label into plain Unicode text (labels are drawn as SVG text). */
export function plainLabel(s: string): string {
  let t = s.replace(/\$/g, "").replace(/\^\{?\\circ\}?/g, "°");
  t = t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "$1/$2");
  t = t.replace(/\\([a-zA-Z]+) ?/g, (_, name: string) => GREEK[name] ?? "");
  t = t.replace(/\^\{([^{}]*)\}/g, (_, g: string) => [...g].map((c) => SUP[c] ?? c).join(""));
  t = t.replace(/\^(.)/g, (_, c: string) => SUP[c] ?? `^${c}`);
  t = t.replace(/_\{([^{}]*)\}/g, (_, g: string) => [...g].map((c) => SUB[c] ?? c).join(""));
  t = t.replace(/_(.)/g, (_, c: string) => SUB[c] ?? `_${c}`);
  t = t.replace(/[{}\\]/g, "").replace(/\s+/g, " ").replace(/-/g, "−");
  return t.trim();
}

function anchorFor(dx: number): "start" | "middle" | "end" {
  return dx > 3 ? "start" : dx < -3 ? "end" : "middle";
}

export function GeometryDiagram({ d }: { d: Spec }) {
  const rawId = useId();
  const clipId = `geo${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const model = useMemo(() => build(d, clipId), [d, clipId]);
  return (
    <svg
      viewBox={model.viewBox}
      className="block h-auto w-full select-none text-fg"
      role="img"
      aria-label={model.aria}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{model.aria}</title>
      <defs>
        <clipPath id={clipId}>
          <rect x={model.clip[0]} y={model.clip[1]} width={model.clip[2]} height={model.clip[3]} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>{model.back}</g>
      <g>{model.mid}</g>
      <g>{model.front}</g>
    </svg>
  );
}

/** Round to 0.01: server and browser trig can differ in the last digit, which breaks hydration. */
const r2 = (x: number) => Math.round(x * 100) / 100;
function roundDeep<T>(v: T): T {
  if (typeof v === "number") return (Number.isFinite(v) ? r2(v) : v) as T;
  if (Array.isArray(v)) return v.map(roundDeep) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, roundDeep(x)])) as T;
  return v;
}

function build(spec: Spec, clipId: string) {
  const d = roundDeep(spec);
  const w = Number.isFinite(d.width) && d.width > 0 ? d.width : 300;
  const h = Number.isFinite(d.height) && d.height > 0 ? d.height : 300;
  const pad = Math.max(w, h) * 0.05 + 8;
  const s = Math.min(2.4, Math.max(0.5, (Math.max(w, h) + 2 * pad) / 430));
  const els = (d.elements ?? []).filter(Boolean);

  // Centroid of the figure, used to push labels outward.
  const cpts: V[] = [];
  for (const e of els) {
    if (e.kind === "point" && fin(e.at)) cpts.push(e.at);
    else if (e.kind === "polygon") cpts.push(...e.points.filter(fin));
    else if (e.kind === "circle" && fin(e.center)) cpts.push(e.center);
  }
  const cen: V = cpts.length ? [cpts.reduce((a, p) => a + p[0], 0) / cpts.length, cpts.reduce((a, p) => a + p[1], 0) / cpts.length] : [w / 2, h / 2];

  const away = (p: V, k: number): [number, number] => {
    let vx = p[0] - cen[0];
    let vy = p[1] - cen[1];
    const l = Math.hypot(vx, vy);
    if (l < 1e-6) return [0, -k];
    vx /= l;
    vy /= l;
    return [vx * k, vy * k];
  };

  const sw = 2 * s;
  const fs = (size?: "sm" | "md" | "lg") => (size === "sm" ? 12 : size === "lg" ? 18 : 14.5) * s;
  const halo = { paintOrder: "stroke" as const, stroke: "var(--surface)", strokeWidth: 4 * s, strokeLinejoin: "round" as const };
  const reach = (w + h) * 4;

  const back: ReactNode[] = [];
  const mid: ReactNode[] = [];
  const front: ReactNode[] = [];
  const counts: Record<string, number> = {};

  const labelNode = (key: string, at: V, text: string, tone: Tone | undefined, off: [number, number], size?: "sm" | "md" | "lg", dyBase = 0) => {
    const t = plainLabel(text);
    if (!t) return;
    const x = at[0] + off[0];
    const y = at[1] + off[1];
    const baseline = off[1] > 3 * s ? fs(size) * 0.8 : off[1] < -3 * s ? 0 : fs(size) * 0.34;
    front.push(
      <text key={key} x={r2(x)} y={r2(y + baseline + dyBase)} textAnchor={anchorFor(off[0])} fontSize={fs(size)} fill={TEXT_TONE[tone ?? "default"]} fontFamily="var(--font-sans)" {...halo}>
        {t}
      </text>,
    );
  };

  els.forEach((e: GeoElement, i) => {
    counts[e.kind] = (counts[e.kind] ?? 0) + 1;
    const key = `${e.kind}${i}`;
    const tone: Tone = ("tone" in e && e.tone) || "default";
    const stroke = TONE[tone];
    switch (e.kind) {
      case "point": {
        if (!fin(e.at)) return;
        const [x, y] = e.at;
        front.push(
          <circle key={key} cx={x} cy={y} r={3.8 * s} fill={e.hollow ? "var(--surface)" : stroke} stroke={stroke} strokeWidth={1.6 * s} />,
        );
        if (e.label) {
          const off = e.labelOffset && fin(e.labelOffset) ? ([e.labelOffset[0], e.labelOffset[1]] as [number, number]) : away(e.at, 13 * s);
          labelNode(`${key}l`, e.at, e.label, e.tone, off);
        }
        return;
      }
      case "segment": {
        if (!fin(e.from) || !fin(e.to)) return;
        mid.push(<line key={key} x1={e.from[0]} y1={e.from[1]} x2={e.to[0]} y2={e.to[1]} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeDasharray={e.dashed ? `${6 * s} ${5 * s}` : undefined} />);
        const dx = e.to[0] - e.from[0];
        const dy = e.to[1] - e.from[1];
        const l = Math.hypot(dx, dy);
        const m: V = [(e.from[0] + e.to[0]) / 2, (e.from[1] + e.to[1]) / 2];
        if (l > 1e-6 && e.ticks && e.ticks > 0) {
          const ux = dx / l, uy = dy / l;
          const nx = -uy, ny = ux;
          const n = Math.min(4, Math.floor(e.ticks));
          const gap = 4.5 * s;
          for (let t = 0; t < n; t++) {
            const o = (t - (n - 1) / 2) * gap;
            const cx = m[0] + ux * o, cy = m[1] + uy * o;
            mid.push(<line key={`${key}t${t}`} x1={r2(cx - nx * 5 * s)} y1={r2(cy - ny * 5 * s)} x2={r2(cx + nx * 5 * s)} y2={r2(cy + ny * 5 * s)} stroke={stroke} strokeWidth={1.7 * s} strokeLinecap="round" />);
          }
        }
        if (e.label && l > 1e-6) {
          // perpendicular offset, on the side away from the centroid
          let nx = -dy / l, ny = dx / l;
          if ((m[0] - cen[0]) * nx + (m[1] - cen[1]) * ny < 0) {
            nx = -nx;
            ny = -ny;
          }
          labelNode(`${key}l`, m, e.label, e.tone, [nx * 13 * s, ny * 13 * s]);
        }
        return;
      }
      case "ray":
      case "line": {
        let a: V, b: V;
        if (e.kind === "ray") {
          if (!fin(e.from) || !fin(e.through)) return;
          a = e.from;
          b = e.through;
        } else {
          if (!e.through || !fin(e.through[0]) || !fin(e.through[1])) return;
          a = e.through[0];
          b = e.through[1];
        }
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const l = Math.hypot(dx, dy);
        if (l < 1e-9) return;
        const k = reach / l;
        const x1 = e.kind === "ray" ? a[0] : a[0] - dx * k;
        const y1 = e.kind === "ray" ? a[1] : a[1] - dy * k;
        back.push(
          <line key={key} x1={r2(x1)} y1={r2(y1)} x2={r2(a[0] + dx * k)} y2={r2(a[1] + dy * k)} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeDasharray={"dashed" in e && e.dashed ? `${6 * s} ${5 * s}` : undefined} />,
        );
        if (e.kind === "ray" && e.label) labelNode(`${key}l`, [b[0], b[1]], e.label, e.tone, away(b, 12 * s));
        return;
      }
      case "circle": {
        if (!fin(e.center) || !(e.r > 0)) return;
        (e.fill ? back : mid).push(
          <circle key={key} cx={e.center[0]} cy={e.center[1]} r={e.r} fill={e.fill ? stroke : "none"} fillOpacity={e.fill ? 0.12 : undefined} stroke={stroke} strokeWidth={sw} strokeDasharray={e.dashed ? `${6 * s} ${5 * s}` : undefined} />,
        );
        return;
      }
      case "arc":
      case "sector": {
        if (!fin(e.center) || !(e.r > 0) || !Number.isFinite(e.startDeg) || !Number.isFinite(e.endDeg)) return;
        let sweep = ((e.endDeg - e.startDeg) % 360 + 360) % 360;
        if (sweep < 1e-9 && Math.abs(e.endDeg - e.startDeg) > 1e-9) sweep = 360;
        const pointAt = (deg: number, r = e.r): [number, number] => {
          const t = (deg * Math.PI) / 180;
          return [e.center[0] + r * Math.cos(t), e.center[1] - r * Math.sin(t)];
        };
        const n = Math.max(2, Math.ceil(sweep / 4));
        const pts = Array.from({ length: n + 1 }, (_, j) => pointAt(e.startDeg + (sweep * j) / n));
        const path = pts.map((p, j) => `${j ? "L" : "M"}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("");
        if (e.kind === "sector") {
          back.push(
            <path key={key} d={`M${e.center[0]},${e.center[1]}L${pts.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("L")}Z`} fill={stroke} fillOpacity={0.16} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />,
          );
        } else {
          mid.push(<path key={key} d={path} fill="none" stroke={stroke} strokeWidth={(e.width ?? 2.5) * s} strokeLinecap="round" />);
          if (e.label) {
            const m = pointAt(e.startDeg + sweep / 2, e.r + 14 * s);
            labelNode(`${key}l`, [m[0], m[1]], e.label, e.tone, [0, 0], undefined, 4 * s);
          }
        }
        return;
      }
      case "polygon": {
        const pts = e.points.filter(fin);
        if (pts.length < 2) return;
        const path = pts.map((p, j) => `${j ? "L" : "M"}${p[0]},${p[1]}`).join("") + "Z";
        (e.fill ? back : mid).push(
          <path key={key} d={path} fill={e.fill ? stroke : "none"} fillOpacity={e.fill ? 0.14 : undefined} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" strokeDasharray={e.dashed ? `${6 * s} ${5 * s}` : undefined} />,
        );
        return;
      }
      case "angle": {
        if (!fin(e.vertex) || !fin(e.from) || !fin(e.to)) return;
        const [vx, vy] = e.vertex;
        const a1 = Math.atan2(e.from[1] - vy, e.from[0] - vx);
        const a2 = Math.atan2(e.to[1] - vy, e.to[0] - vx);
        let dd = a2 - a1;
        while (dd > Math.PI) dd -= 2 * Math.PI;
        while (dd <= -Math.PI) dd += 2 * Math.PI;
        const r = 20 * s;
        const color = TONE[e.tone ?? "accent"];
        let shape: ReactNode;
        if (e.right) {
          const q = r * 0.72;
          const u1: V = [r2(Math.cos(a1) * q), r2(Math.sin(a1) * q)];
          const u2: V = [r2(Math.cos(a2) * q), r2(Math.sin(a2) * q)];
          shape = <path d={`M${vx},${vy}l${u1[0]},${u1[1]}l${u2[0]},${u2[1]}l${-u1[0]},${-u1[1]}Z`} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={1.5 * s} strokeLinejoin="round" />;
        } else {
          const sweepFlag = dd > 0 ? 1 : 0;
          shape = (
            <path
              d={`M${vx},${vy}L${r2(vx + r * Math.cos(a1))},${r2(vy + r * Math.sin(a1))}A${r2(r)},${r2(r)} 0 0 ${sweepFlag} ${r2(vx + r * Math.cos(a2))},${r2(vy + r * Math.sin(a2))}Z`}
              fill={color}
              fillOpacity={0.14}
              stroke={color}
              strokeWidth={1.5 * s}
              strokeLinejoin="round"
            />
          );
        }
        mid.push(<g key={key}>{shape}</g>);
        if (e.label) {
          const m = a1 + dd / 2;
          const lr = r + 15 * s;
          labelNode(`${key}l`, [vx + lr * Math.cos(m), vy + lr * Math.sin(m)], e.label, e.tone ?? "accent", [0, 0], "sm", 4 * s);
        }
        return;
      }
      case "label": {
        if (!fin(e.at) || !e.text) return;
        labelNode(key, e.at, e.text, e.tone, [0, 0], e.size, fs(e.size) * 0.34);
        return;
      }
    }
  });

  const names = Object.entries(counts).map(([k, n]) => `${n} ${k}${n > 1 ? "s" : ""}`);
  const labels = els
    .flatMap((e) => ("label" in e && typeof e.label === "string" ? [plainLabel(e.label)] : e.kind === "label" ? [plainLabel(e.text)] : []))
    .filter(Boolean);
  const aria =
    (d.caption ? plainLabel(d.caption) + ". " : "") +
    `Geometry diagram${names.length ? ` with ${names.join(", ")}` : ""}${labels.length ? `. Labels: ${labels.slice(0, 16).join(", ")}` : ""}.`;

  return {
    viewBox: `${-pad} ${-pad} ${w + 2 * pad} ${h + 2 * pad}`,
    clip: [-pad, -pad, w + 2 * pad, h + 2 * pad] as const,
    back,
    mid,
    front,
    aria,
    clipId,
  };
}
