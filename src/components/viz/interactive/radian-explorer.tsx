"use client";

import { useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Tex } from "@/components/math/tex";
import { Plot, usePlot } from "../plot";
import { arcLength, piMultiple } from "@/lib/viz-math/trig-models";
import { radToDeg, texNum } from "@/lib/viz-math/trig";
import { piTex } from "@/lib/math/tex";

const TWO_PI = 2 * Math.PI;
const CHUNK = ["var(--accent)", "var(--plot-curve-2)"] as const;

function polar(rad: number, r = 1): [number, number] {
  return [r * Math.cos(rad), r * Math.sin(rad)];
}

function Arc({ a0, a1, r, stroke, width }: { a0: number; a1: number; r: number; stroke: string; width: number }) {
  const ctx = usePlot();
  const n = Math.max(2, Math.ceil(((a1 - a0) * 180) / Math.PI / 3));
  let d = "";
  for (let i = 0; i <= n; i++) {
    const [x, y] = polar(a0 + ((a1 - a0) * i) / n, r);
    d += `${i ? "L" : "M"}${ctx.sx(x).toFixed(2)},${ctx.sy(y).toFixed(2)}`;
  }
  return <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="butt" />;
}

function Circle({ theta }: { theta: number }) {
  const ctx = usePlot();
  const cx = ctx.sx(0);
  const cy = ctx.sy(0);
  const full = Math.floor(theta + 1e-9);
  const chunks = Array.from({ length: full + 1 }, (_, i) => ({ i, a0: i, a1: Math.min(i + 1, theta) })).filter((c) => c.a1 - c.a0 > 1e-6);
  const [tx, ty] = polar(theta);
  const [ex, ey] = polar(0);
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={ctx.unitX} ry={ctx.unitY} fill="none" stroke="var(--border-strong)" strokeWidth={1} />
      {theta > 1e-6 && (
        <path
          d={`M${cx},${cy}L${ctx.sx(ex)},${ctx.sy(ey)}${Array.from({ length: Math.ceil(theta * 20) + 1 }, (_, k) => {
            const [x, y] = polar((theta * k) / Math.ceil(theta * 20));
            return `L${ctx.sx(x).toFixed(2)},${ctx.sy(y).toFixed(2)}`;
          }).join("")}Z`}
          fill="var(--accent)"
          opacity={0.07}
        />
      )}
      {chunks.map((c) => (
        <Arc key={c.i} a0={c.a0} a1={c.a1} r={1} stroke={CHUNK[c.i % 2]!} width={5} />
      ))}
      {Array.from({ length: full }, (_, k) => {
        const a = k + 1;
        const [x, y] = polar(a, 1);
        const [lx, ly] = polar(a, 1.16);
        return (
          <g key={a}>
            <circle cx={ctx.sx(x)} cy={ctx.sy(y)} r={3.5} fill="var(--surface)" stroke="var(--fg-2)" strokeWidth={1.5} />
            <text x={ctx.sx(lx)} y={ctx.sy(ly) + 4} textAnchor="middle" fontSize={12} fill="var(--fg-2)" fontFamily="var(--font-sans)">
              {a}
            </text>
          </g>
        );
      })}
      <line x1={cx} y1={cy} x2={ctx.sx(ex)} y2={ctx.sy(ey)} stroke="var(--fg)" strokeWidth={1.75} />
      <text x={ctx.sx(0.5)} y={cy + 17} textAnchor="middle" fontSize={13} fill="var(--fg)" fontStyle="italic" fontFamily="var(--font-serif)">
        r
      </text>
      <line x1={cx} y1={cy} x2={ctx.sx(tx)} y2={ctx.sy(ty)} stroke="var(--fg)" strokeWidth={1.75} />
      <circle cx={ctx.sx(tx)} cy={ctx.sy(ty)} r={4.5} fill="var(--fg)" />
      <circle cx={cx} cy={cy} r={3} fill="var(--fg)" />
      {theta > 0.08 && (
        <text
          x={ctx.sx(0.3 * Math.cos(theta / 2))}
          y={ctx.sy(0.3 * Math.sin(theta / 2)) + 4}
          textAnchor="middle"
          fontSize={13}
          fill="var(--accent-text)"
          fontFamily="var(--font-serif)"
          fontStyle="italic"
        >
          θ
        </text>
      )}
    </g>
  );
}

/** Radius-length bars laid end to end along the arc's straightened length. */
function Strip({ theta }: { theta: number }) {
  const W = 640;
  const pad = 14;
  const unit = (W - 2 * pad) / 6.6;
  const y = 22;
  const h = 26;
  const full = Math.floor(theta + 1e-9);
  const cells = Array.from({ length: 7 }, (_, i) => i);
  const x = (v: number) => pad + v * unit;
  return (
    <svg viewBox={`0 0 ${W} 92`} className="block h-auto w-full" role="img" aria-label={`Radius-length bars laid along the arc: ${texNum(theta, 3)} radii for the current angle, with markers at π and 2π radii.`}>
      {cells.map((i) => (
        <rect key={i} x={x(i)} y={y} width={unit} height={h} fill="none" stroke="var(--border-strong)" strokeDasharray={i > full ? "3 3" : undefined} />
      ))}
      {Array.from({ length: full + 1 }, (_, i) => {
        const w = Math.min(1, theta - i);
        if (w <= 1e-6) return null;
        return (
          <g key={i}>
            <rect x={x(i)} y={y} width={w * unit} height={h} fill={CHUNK[i % 2]} opacity={0.88} />
            {w >= 0.5 && (
              <text x={x(i) + (w * unit) / 2} y={y + 17} textAnchor="middle" fontSize={13} fill="var(--bg)" fontStyle="italic" fontFamily="var(--font-serif)">
                {w >= 0.999 ? "r" : `${texNum(w, 2)} r`}
              </text>
            )}
          </g>
        );
      })}
      {[
        { v: Math.PI, t: "π radii" },
        { v: TWO_PI, t: "2π radii" },
      ].map((m) => (
        <g key={m.t}>
          <line x1={x(m.v)} x2={x(m.v)} y1={y - 8} y2={y + h + 8} stroke="var(--warning)" strokeWidth={1.75} strokeDasharray="4 3" />
          <text x={x(m.v)} y={y + h + 24} textAnchor="middle" fontSize={12} fill="var(--warning)" fontFamily="var(--font-sans)">
            {m.t} ≈ {texNum(m.v, 3)}
          </text>
        </g>
      ))}
      <text x={pad} y={14} fontSize={12} fill="var(--muted)" fontFamily="var(--font-sans)">
        Arc length in radii (each box is one radius long)
      </text>
      <text x={x(0)} y={y + h + 24} fontSize={12} fill="var(--muted)" fontFamily="var(--font-sans)">
        0
      </text>
    </svg>
  );
}

export default function RadianExplorer() {
  const [theta, setTheta] = useState(1);
  const [r, setR] = useState(5);
  const [editing, setEditing] = useState<string | null>(null);
  const degId = useId();

  const set = (v: number) => setTheta(Math.max(0, Math.min(TWO_PI, v)));
  const deg = radToDeg(theta);
  const s = arcLength(r, theta);
  const mult = useMemo(() => piMultiple(theta, 12), [theta]);
  const degRounded = Math.round(deg * 100) / 100;
  const degIsInt = Math.abs(deg - Math.round(deg)) < 1e-6;

  const thetaExact = mult ? piTex(mult) : null;
  const sExact = mult ? piTex(mult.mul(r)) : null;

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_290px]">
      <div className="grid min-w-0 gap-4">
        <Plot
          x={[-1.55, 1.55]}
          y={[-1.45, 1.45]}
          aspect={0.935}
          grid={false}
          axes={false}
          title={`A circle with one radius wrapped along the arc. The angle is ${texNum(theta, 3)} radians, which is ${texNum(deg, 1)} degrees, so the arc is ${texNum(theta, 3)} radii long.`}
          className="mx-auto max-w-[460px]"
        >
          <Circle theta={theta} />
        </Plot>
        <Strip theta={theta} />
        <div className="grid gap-3 rounded-lg border border-border p-3">
          <Slider label="Angle θ (radians)" value={Math.round(theta * 1000) / 1000} min={0} max={Math.round(TWO_PI * 1000) / 1000} step={0.001} onChange={set} display={`$${thetaExact ? `${thetaExact} \\approx ` : ""}${texNum(theta, 3)}$ rad`} />
          <div className="flex flex-wrap items-end gap-3">
            <div className="grid gap-1">
              <Label htmlFor={degId}>Angle in degrees</Label>
              <Input
                id={degId}
                type="number"
                inputMode="decimal"
                min={0}
                max={360}
                step={1}
                className="w-28 tabular-nums"
                value={editing ?? String(degRounded)}
                onFocus={() => setEditing(String(degRounded))}
                onBlur={() => setEditing(null)}
                onChange={(e) => {
                  setEditing(e.target.value);
                  const v = parseFloat(e.target.value);
                  if (Number.isFinite(v)) set((v * Math.PI) / 180);
                }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Button size="sm" onClick={() => set(1)}>
                1 radian
              </Button>
              <Button size="sm" onClick={() => set(Math.PI)}>
                Half turn (π)
              </Button>
              <Button size="sm" onClick={() => set(TWO_PI)}>
                Full turn (2π)
              </Button>
            </div>
          </div>
          <Slider label="Radius r" value={r} min={1} max={10} step={1} onChange={setR} display={`$${r}$ units`} />
        </div>
      </div>

      <aside aria-label="Readout" className="grid min-w-0 content-start gap-3 rounded-lg border border-border bg-surface p-3.5 text-[14px]">
        <div>
          <div className="mb-1 text-[12px] text-muted">One radian</div>
          <p className="text-[13px] leading-relaxed text-fg-2">
            An angle of 1 radian cuts off an arc exactly as long as the radius. The angle {texNum(theta, 3)} rad cuts off {texNum(theta, 3)} {Math.abs(theta - 1) < 5e-4 ? "radius" : "radii"} of arc.
          </p>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">Degrees to radians</div>
          {degIsInt ? (
            <Tex>{`\\theta = ${Math.round(deg)}^\\circ \\cdot \\frac{\\pi}{180^\\circ} = ${thetaExact ?? texNum(theta, 4)}\\text{ rad}`}</Tex>
          ) : (
            <Tex>{`\\theta = ${texNum(deg, 2)}^\\circ \\cdot \\frac{\\pi}{180^\\circ} \\approx ${texNum(theta, 4)}\\text{ rad}`}</Tex>
          )}
          <div className="mt-1">
            <Tex>{`${texNum(theta, 4)}\\text{ rad} \\cdot \\frac{180^\\circ}{\\pi} \\approx ${texNum(deg, 2)}^\\circ`}</Tex>
          </div>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">Arc length</div>
          <Tex>{`s = r\\theta = ${r}\\cdot ${thetaExact ?? texNum(theta, 3)} = ${sExact && mult ? `${sExact} \\approx ` : ""}${texNum(s, 3)}`}</Tex>
          <div className="mt-1 text-[12px] text-muted">
            <Tex>{`\\dfrac{s}{r} = \\theta`}</Tex> radii fit on the arc.
          </div>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">Radii around the circle</div>
          <div className="grid gap-1">
            <Tex>{`\\text{half turn: }\\pi \\approx ${texNum(Math.PI, 4)}\\text{ radii}`}</Tex>
            <Tex>{`\\text{full turn: }2\\pi \\approx ${texNum(TWO_PI, 4)}\\text{ radii}`}</Tex>
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
            A half turn takes 3 whole radii plus {texNum(Math.PI - 3, 4)} of another, so a half turn is π radians, not a whole number of them.
          </p>
        </div>
      </aside>
    </div>
  );
}
