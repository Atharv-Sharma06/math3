"use client";

import type { ReactNode } from "react";
import type { Diagram } from "@/lib/questions/types";
import { MathText } from "@/components/math/math-text";
import { cn } from "@/lib/utils";

type Spec = Extract<Diagram, { type: "solid" }>;
type Kind = Spec["solid"];

/**
 * Crisp 2-D schematic of a solid (oblique line drawing, dashed hidden edges).
 *
 * Label keys (case-insensitive):
 *  - cylinder: r (radius), d (diameter), h (height)
 *  - cone: r, d, h, l (slant height)
 *  - sphere: r, d.  hemisphere: r, d, h
 *  - rect-prism: l (length), w (width), h (height)
 *  - tri-prism: a (vertical leg), b (base leg), c (hypotenuse), h (prism length)
 *  - square-pyramid: s (base edge), h (height), l (slant height)
 *  - rect-pyramid: l (base length), w (base width), h (height), sl (slant height)
 * Common words (radius, height, width, length, diameter, slant, base) are accepted
 * too. A label that does not belong on the figure is listed under it, so nothing is lost.
 * A label of "?" is highlighted as the unknown.
 */

const ALIASES: Record<string, string> = {
  radius: "r",
  height: "h",
  diameter: "d",
  width: "w",
  length: "len",
  slant: "sl",
  "slant height": "sl",
  slantheight: "sl",
  base: "base",
  edge: "base",
};

const NAMES: Record<Kind, string> = {
  "rect-prism": "rectangular prism",
  "tri-prism": "triangular prism",
  cylinder: "cylinder",
  cone: "cone",
  "square-pyramid": "square pyramid",
  "rect-pyramid": "rectangular pyramid",
  sphere: "sphere",
  hemisphere: "hemisphere",
};

const OUTLINE = "var(--fg-2)";
const HIDDEN = "var(--muted)";
const MEASURE = "var(--accent)";
const FILL = "var(--surface-2)";
const SW = 1.75;

function Lbl({ x, y, text, anchor = "middle" }: { x: number; y: number; text?: string; anchor?: "start" | "middle" | "end" }) {
  if (!text) return null;
  const unknown = text.trim() === "?";
  if (/[$\\]/.test(text)) {
    const w = 130;
    const h = 28;
    const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
    const justify = anchor === "middle" ? "justify-center" : anchor === "end" ? "justify-end" : "justify-start";
    return (
      <foreignObject x={left} y={y - h / 2} width={w} height={h} style={{ overflow: "visible" }}>
        <div className={cn("flex h-full items-center text-[13px] text-fg", justify)}>
          <span className="rounded bg-surface/80 px-0.5">
            <MathText inline>{text}</MathText>
          </span>
        </div>
      </foreignObject>
    );
  }
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={13}
      fontWeight={unknown ? 700 : 500}
      style={{ fill: unknown ? "var(--accent-text)" : "var(--fg)", stroke: "var(--surface)", strokeWidth: 3.5, paintOrder: "stroke", strokeLinejoin: "round" }}
    >
      {text}
    </text>
  );
}

type P = [number, number];
const line = (a: P, b: P, color = OUTLINE, extra: { dash?: boolean; w?: number } = {}) => (
  <line
    x1={a[0]}
    y1={a[1]}
    x2={b[0]}
    y2={b[1]}
    stroke={color}
    strokeWidth={extra.w ?? SW}
    strokeLinecap="round"
    strokeDasharray={extra.dash ? "5 4" : undefined}
  />
);
const poly = (pts: P[], fill = "none") => (
  <polygon points={pts.map((p) => p.join(",")).join(" ")} fill={fill} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
);
const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const rightAngle = (c: P, dx: number, dy: number, s = 9) => (
  <polyline
    points={`${c[0] + dx * s},${c[1]} ${c[0] + dx * s},${c[1] + dy * s} ${c[0]},${c[1] + dy * s}`}
    fill="none"
    stroke={MEASURE}
    strokeWidth={1.25}
  />
);

export function SolidDiagram({ d }: { d: Spec }) {
  // Normalise label keys; remember each original key so unplaced ones can be listed.
  const norm = new Map<string, { key: string; value: string }>();
  for (const [k, v] of Object.entries(d.labels ?? {})) {
    if (v === undefined || v === null || String(v).trim() === "") continue;
    const lower = k.trim().toLowerCase();
    norm.set(ALIASES[lower] ?? lower, { key: k, value: String(v) });
  }
  const used = new Set<string>();
  const get = (...names: string[]): string | undefined => {
    for (const n of names) {
      const hit = norm.get(n);
      if (hit) {
        used.add(n);
        return hit.value;
      }
    }
    return undefined;
  };

  const cx = 160;
  let body: ReactNode = null;

  switch (d.solid) {
    case "cylinder": {
      const rx = 72;
      const ry = 21;
      const yt = 52;
      const yb = 188;
      const r = get("r");
      const dia = get("d");
      const h = get("h");
      const hx = cx + rx + 18;
      body = (
        <>
          <path d={`M${cx - rx} ${yt} V${yb} A${rx} ${ry} 0 0 0 ${cx + rx} ${yb} V${yt}`} fill={FILL} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M${cx - rx} ${yb} A${rx} ${ry} 0 0 1 ${cx + rx} ${yb}`} fill="none" stroke={HIDDEN} strokeWidth={SW} strokeDasharray="5 4" />
          <ellipse cx={cx} cy={yt} rx={rx} ry={ry} fill={FILL} stroke={OUTLINE} strokeWidth={SW} />
          {dia && line([cx - rx, yt], [cx + rx, yt], MEASURE)}
          {r && line([cx, yt], [cx + rx, yt], MEASURE)}
          {r && <circle cx={cx} cy={yt} r={2.5} fill={MEASURE} />}
          <Lbl x={cx + rx / 2} y={yt + (dia ? 12 : -9)} text={r} />
          <Lbl x={cx - rx / 2} y={yt - 10} text={dia} />
          {h && line([hx, yt], [hx, yb], MEASURE)}
          {h && line([hx - 4, yt], [hx + 4, yt], MEASURE)}
          {h && line([hx - 4, yb], [hx + 4, yb], MEASURE)}
          <Lbl x={hx + 7} y={(yt + yb) / 2} text={h} anchor="start" />
        </>
      );
      break;
    }
    case "cone": {
      const rx = 78;
      const ry = 22;
      const yt = 36;
      const yb = 186;
      const r = get("r");
      const dia = get("d");
      const h = get("h");
      const l = get("sl", "l");
      body = (
        <>
          <path d={`M${cx} ${yt} L${cx - rx} ${yb} A${rx} ${ry} 0 0 0 ${cx + rx} ${yb} Z`} fill={FILL} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M${cx - rx} ${yb} A${rx} ${ry} 0 0 1 ${cx + rx} ${yb}`} fill="none" stroke={HIDDEN} strokeWidth={SW} strokeDasharray="5 4" />
          {h && line([cx, yt], [cx, yb], MEASURE, { dash: true })}
          {dia && line([cx - rx, yb], [cx + rx, yb], MEASURE)}
          {r && line([cx, yb], [cx + rx, yb], MEASURE)}
          {(h || r) && rightAngle([cx, yb], 1, -1)}
          {(h || r || dia) && <circle cx={cx} cy={yb} r={2.5} fill={MEASURE} />}
          {l && line([cx, yt], [cx + rx, yb], MEASURE)}
          <Lbl x={cx + 7} y={(yt + yb) / 2 - 8} text={h} anchor="start" />
          <Lbl x={cx + rx / 2} y={yb - 9} text={r} />
          <Lbl x={cx - rx / 2} y={yb + 11} text={dia} />
          <Lbl x={cx + rx / 2 + 12} y={(yt + yb) / 2 - 2} text={l} anchor="start" />
        </>
      );
      break;
    }
    case "sphere": {
      const R = 84;
      const cy = 120;
      const ry = 24;
      const r = get("r");
      const dia = get("d");
      body = (
        <>
          <circle cx={cx} cy={cy} r={R} fill={FILL} stroke={OUTLINE} strokeWidth={SW} />
          <path d={`M${cx - R} ${cy} A${R} ${ry} 0 0 0 ${cx + R} ${cy}`} fill="none" stroke={OUTLINE} strokeWidth={1.1} opacity={0.6} />
          <path d={`M${cx - R} ${cy} A${R} ${ry} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={HIDDEN} strokeWidth={1.1} strokeDasharray="5 4" />
          {dia && line([cx - R, cy], [cx + R, cy], MEASURE)}
          {r && line([cx, cy], [cx + R, cy], MEASURE)}
          {(r || dia) && <circle cx={cx} cy={cy} r={2.5} fill={MEASURE} />}
          <Lbl x={cx + R / 2} y={cy - 11} text={r} />
          <Lbl x={cx - R / 2} y={cy + (r ? 13 : -11)} text={dia} />
        </>
      );
      break;
    }
    case "hemisphere": {
      const R = 92;
      const yb = 168;
      const ry = 26;
      const r = get("r");
      const dia = get("d");
      const h = get("h");
      body = (
        <>
          <path d={`M${cx - R} ${yb} A${R} ${R} 0 0 1 ${cx + R} ${yb} A${R} ${ry} 0 0 1 ${cx - R} ${yb} Z`} fill={FILL} stroke="none" />
          <path d={`M${cx - R} ${yb} A${R} ${R} 0 0 1 ${cx + R} ${yb}`} fill="none" stroke={OUTLINE} strokeWidth={SW} />
          <path d={`M${cx - R} ${yb} A${R} ${ry} 0 0 0 ${cx + R} ${yb}`} fill="none" stroke={OUTLINE} strokeWidth={SW} />
          <path d={`M${cx - R} ${yb} A${R} ${ry} 0 0 1 ${cx + R} ${yb}`} fill="none" stroke={HIDDEN} strokeWidth={SW} strokeDasharray="5 4" />
          {h && line([cx, yb], [cx, yb - R], MEASURE, { dash: true })}
          {dia && line([cx - R, yb], [cx + R, yb], MEASURE)}
          {r && line([cx, yb], [cx + R, yb], MEASURE)}
          {(h && (r || dia)) && rightAngle([cx, yb], 1, -1)}
          {(r || dia || h) && <circle cx={cx} cy={yb} r={2.5} fill={MEASURE} />}
          <Lbl x={cx + R / 2} y={yb - 11} text={r} />
          <Lbl x={cx - R / 2} y={yb + (r ? 14 : -11)} text={dia} />
          <Lbl x={cx - 7} y={yb - R / 2} text={h} anchor="end" />
        </>
      );
      break;
    }
    case "rect-prism": {
      const len = get("len", "l");
      const w = get("w");
      const h = get("h");
      const FTL: P = [58, 104];
      const FTR: P = [198, 104];
      const FBR: P = [198, 204];
      const FBL: P = [58, 204];
      const o: P = [62, -48];
      const add = (p: P): P => [p[0] + o[0], p[1] + o[1]];
      const BTL = add(FTL);
      const BTR = add(FTR);
      const BBR = add(FBR);
      const BBL = add(FBL);
      body = (
        <>
          {poly([FTL, FTR, FBR, FBL], FILL)}
          {poly([FTL, FTR, BTR, BTL], FILL)}
          {poly([FTR, FBR, BBR, BTR], FILL)}
          {line(FBL, BBL, HIDDEN, { dash: true })}
          {line(BBL, BBR, HIDDEN, { dash: true })}
          {line(BBL, BTL, HIDDEN, { dash: true })}
          {len && line(FBL, FBR, MEASURE, { w: 2.5 })}
          {w && line(FBR, BBR, MEASURE, { w: 2.5 })}
          {h && line(FTL, FBL, MEASURE, { w: 2.5 })}
          <Lbl x={mid(FBL, FBR)[0]} y={FBL[1] + 15} text={len} />
          <Lbl x={mid(FBR, BBR)[0] + 8} y={mid(FBR, BBR)[1] + 14} text={w} anchor="start" />
          <Lbl x={FTL[0] - 8} y={mid(FTL, FBL)[1]} text={h} anchor="end" />
        </>
      );
      break;
    }
    case "tri-prism": {
      const a = get("a");
      const b = get("b", "w", "base");
      const c = get("c");
      const h = get("h", "len", "l");
      const FA: P = [64, 204];
      const FB: P = [200, 204];
      const FC: P = [64, 96];
      const o: P = [58, -44];
      const add = (p: P): P => [p[0] + o[0], p[1] + o[1]];
      const BA = add(FA);
      const BB = add(FB);
      const BC = add(FC);
      body = (
        <>
          {poly([FC, FB, BB, BC], FILL)}
          {poly([FA, FB, FC], FILL)}
          {line(FA, BA, HIDDEN, { dash: true })}
          {line(BA, BB, HIDDEN, { dash: true })}
          {line(BA, BC, HIDDEN, { dash: true })}
          {rightAngle(FA, 1, -1)}
          {b && line(FA, FB, MEASURE, { w: 2.5 })}
          {a && line(FA, FC, MEASURE, { w: 2.5 })}
          {c && line(FC, FB, MEASURE, { w: 2.5 })}
          {h && line(FB, BB, MEASURE, { w: 2.5 })}
          <Lbl x={mid(FA, FB)[0]} y={FA[1] + 15} text={b} />
          <Lbl x={FA[0] - 8} y={mid(FA, FC)[1]} text={a} anchor="end" />
          <Lbl x={mid(FC, FB)[0] + 10} y={mid(FC, FB)[1] - 12} text={c} anchor="start" />
          <Lbl x={mid(FB, BB)[0] + 9} y={mid(FB, BB)[1] + 12} text={h} anchor="start" />
        </>
      );
      break;
    }
    case "square-pyramid":
    case "rect-pyramid": {
      const square = d.solid === "square-pyramid";
      const len = square ? get("s", "base", "len") : get("len", "l");
      const w = square ? undefined : get("w");
      const h = get("h");
      const sl = square ? get("sl", "l") : get("sl");
      const FL: P = square ? [74, 188] : [48, 188];
      const FR: P = square ? [206, 188] : [214, 188];
      const BL: P = square ? [124, 152] : [96, 152];
      const BR: P = square ? [256, 152] : [262, 152];
      const center: P = [(FL[0] + FR[0] + BL[0] + BR[0]) / 4, (FL[1] + BL[1]) / 2];
      const apex: P = [center[0], 38];
      const front = mid(FL, FR);
      body = (
        <>
          {poly([FL, FR, BR, BL], FILL)}
          {line(FL, BL, HIDDEN, { dash: true })}
          {line(BL, BR, HIDDEN, { dash: true })}
          {line(apex, BL, HIDDEN, { dash: true })}
          {poly([FL, FR, apex], FILL)}
          {poly([FR, BR, apex], FILL)}
          {line(FL, FR)}
          {len && line(FL, FR, MEASURE, { w: 2.5 })}
          {w && line(FR, BR, MEASURE, { w: 2.5 })}
          {h && line(apex, center, MEASURE, { dash: true })}
          {sl && line(apex, front, MEASURE, { w: 2.5 })}
          {(h || sl) && line(center, front, MEASURE, { dash: true, w: 1.25 })}
          {(h || sl) && rightAngle(center, -1, 1, 8)}
          <Lbl x={front[0]} y={FL[1] + 15} text={len} />
          <Lbl x={mid(FR, BR)[0] + 8} y={mid(FR, BR)[1] + 14} text={w} anchor="start" />
          <Lbl x={center[0] + 7} y={(apex[1] + center[1]) / 2 - 6} text={h} anchor="start" />
          <Lbl x={mid(apex, front)[0] - 8} y={mid(apex, front)[1] + 8} text={sl} anchor="end" />
        </>
      );
      break;
    }
  }

  const leftover = [...norm.entries()].filter(([k]) => !used.has(k)).map(([, v]) => v);
  const given = [...norm.values()].map((v) => `${v.key} equals ${v.value.replace(/\$/g, "")}`).join(", ");
  return (
    <div>
      <svg
        viewBox="0 0 320 240"
        className="mx-auto block h-auto w-full max-w-[420px]"
        role="img"
        aria-label={`Diagram of a ${NAMES[d.solid]}${given ? ` with ${given}` : ""}`}
      >
        {body}
      </svg>
      {leftover.length > 0 && (
        <ul className="mt-1 flex flex-wrap justify-center gap-x-4 text-[13px] text-fg-2">
          {leftover.map((l) => (
            <li key={l.key}>
              <MathText inline>{`${l.key} = ${l.value}`}</MathText>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
