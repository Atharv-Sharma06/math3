"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Tex } from "@/components/math/tex";
import { FnCurve, HLine, Plot, PlotLabel, PlotPoint, Polyline, Segment, VLine, usePlot } from "../plot";
import { useReducedMotion } from "../use-reduced-motion";
import {
  ferrisHeight,
  ferrisModel,
  ferrisModelAt,
  ferrisModelTex,
  ferrisPosition,
  ferrisReduced,
  ferrisSolve,
  type Ferris,
  type FerrisDir,
  type FerrisStart,
} from "@/lib/viz-math/trig-models";
import { texNum } from "@/lib/viz-math/trig";

const START_LABEL: Record<FerrisStart, string> = { bottom: "Bottom", top: "Top", right: "3 o'clock", left: "9 o'clock" };

function Wheel({ w, t, y }: { w: Ferris; t: number; y: number }) {
  const ctx = usePlot();
  const cx = ctx.sx(0);
  const cy = ctx.sy(w.c);
  const rx = ctx.unitX * w.r;
  const ry = ctx.unitY * w.r;
  const pos = ferrisPosition(w, t);
  const seats = 12;
  return (
    <g>
      <line x1={ctx.sx(ctx.xMin)} x2={ctx.sx(ctx.xMax)} y1={ctx.sy(0)} y2={ctx.sy(0)} stroke="var(--fg-2)" strokeWidth={2} />
      <Polyline points={[[-w.r * 0.55, 0], [0, w.c], [w.r * 0.55, 0]]} tone="muted" width={3} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="var(--fg-2)" strokeWidth={2.25} />
      {Array.from({ length: seats }, (_, i) => {
        const a = (i * 2 * Math.PI) / seats;
        const x = ctx.sx(w.r * Math.cos(a));
        const yy = ctx.sy(w.c + w.r * Math.sin(a));
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={x} y2={yy} stroke="var(--border-strong)" strokeWidth={1} />
            <circle cx={x} cy={yy} r={3} fill="var(--surface-3)" stroke="var(--fg-2)" strokeWidth={1} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={4} fill="var(--fg-2)" />
      <HLine y={y} tone="warning" />
      <Segment from={[pos.x, 0]} to={[pos.x, pos.y]} tone="accent" dashed width={2} />
      <line x1={cx} y1={cy} x2={ctx.sx(pos.x)} y2={ctx.sy(pos.y)} stroke="var(--accent)" strokeWidth={2} />
      <PlotPoint x={pos.x} y={pos.y} tone="accent" r={8} />
      <PlotLabel x={pos.x + (pos.x >= 0 ? w.r * 0.08 : -w.r * 0.08)} y={pos.y / 2} tone="accent" anchor={pos.x >= 0 ? "start" : "end"} size={13}>
        {`h = ${texNum(pos.y, 1)}`}
      </PlotLabel>
    </g>
  );
}

export default function FerrisWheel({ radius = 15, center = 20, period = 12 }: { radius?: number; center?: number; period?: number }) {
  const reduced = useReducedMotion();
  const [r, setR] = useState(Math.max(1, Math.round(radius)));
  const [c0, setC] = useState(Math.round(center));
  const [P, setP] = useState(Math.max(2, Math.round(period)));
  const [start, setStart] = useState<FerrisStart>("bottom");
  const [dir, setDir] = useState<FerrisDir>("ccw");
  const [t, setT] = useState(0);
  const [userPlay, setUserPlay] = useState<boolean | null>(null);
  const [speed, setSpeed] = useState<"1" | "2" | "4">("1");
  const [yQuery, setYQuery] = useState<number | null>(null);

  const playing = userPlay ?? !reduced;
  const c = Math.max(c0, r);
  const w: Ferris = useMemo(() => ({ r, c, P, start, dir }), [r, c, P, start, dir]);
  const span = 2 * P;
  const tt = t % span;

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const k = Number(speed);
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setT((v) => (v + dt * k) % span);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, span]);

  const lo = c - r;
  const hi = c + r;
  const y = Math.max(Math.max(0, Math.floor(lo) - 2), Math.min(Math.ceil(hi) + 2, yQuery ?? Math.round(c + r / 2)));
  const model = useMemo(() => ferrisModel(w), [w]);
  const modelFn = useCallback((x: number) => ferrisModelAt(model, x), [model]);
  const tex = useMemo(() => ferrisModelTex(w), [w]);
  const sols = useMemo(() => ferrisSolve(w, y), [w, y]);
  const reduceEq = useMemo(() => ferrisReduced(w, y), [w, y]);
  const h = ferrisHeight(w, tt);
  const tRound = Math.round(tt * 10) / 10;
  /** Height at the displayed (rounded) time, so every readout agrees while the wheel is turning. */
  const hRound = ferrisHeight(w, tRound);

  const m = Math.max(4, r * 0.25);
  const wy: [number, number] = [-Math.max(2, 0.1 * hi), hi + m];
  const wx: [number, number] = [-(r + m), r + m];
  const wheelAspect = Math.min(1.2, Math.max(0.55, (wy[1] - wy[0]) / (wx[1] - wx[0])));
  const gy: [number, number] = [0, hi + m];
  const yStep = hi + m > 60 ? 10 : hi + m > 30 ? 5 : 2;

  const desc = `Rider at height ${texNum(hRound, 1)} at time ${texNum(tRound, 1)}. Wheel radius ${r}, axle height ${c}, period ${P}.`;

  return (
    <div className="grid gap-4 @4xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="grid min-w-0 gap-4">
        <div className="grid items-start gap-3 @2xl:grid-cols-2">
          <Plot x={wx} y={wy} aspect={wheelAspect} step={yStep} labelEvery={[99, 1]} yLabel="height" title={`Ferris wheel. ${desc}`} grid={false}>
            <Wheel w={w} t={tt} y={y} />
          </Plot>
          <Plot x={[0, span]} y={gy} aspect={wheelAspect} step={[P / 4, yStep]} labelEvery={[2, 1]} xLabel="time t" yLabel="height h" title={`Height versus time graph. ${desc}`}>
            <HLine y={c} tone="muted" label={`midline ${texNum(c)}`} />
            <HLine y={hi} tone="muted" />
            <HLine y={lo} tone="muted" />
            <HLine y={y} tone="warning" label={`y = ${texNum(y)}`} />
            <VLine x={P} tone="muted" />
            <FnCurve f={modelFn} tone="muted" dashed width={1.75} samples={400} />
            {tt > 0 && <FnCurve f={modelFn} domain={[0, tt]} tone="accent" width={3.5} samples={400} />}
            {sols.map((s, i) => (
              <PlotPoint key={`a${i}`} x={s} y={y} tone="warning" r={5} />
            ))}
            {sols.map((s, i) => (
              <PlotPoint key={`b${i}`} x={s + P} y={y} tone="warning" open r={4.5} />
            ))}
            <PlotPoint x={tt} y={h} tone="accent" r={6} />
          </Plot>
        </div>

        <div className="grid gap-3 rounded-lg border border-border p-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="primary"
              onClick={() => setUserPlay(!playing)}
              aria-label={playing ? "Pause the wheel" : "Play the wheel"}
            >
              {playing ? <Pause /> : <Play />}
              {playing ? "Pause" : "Play"}
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setT(0);
                setUserPlay(false);
              }}
              aria-label="Restart at time 0"
            >
              <RotateCcw />
              Restart
            </Button>
            <Segmented
              ariaLabel="Playback speed"
              size="sm"
              value={speed}
              onChange={setSpeed}
              options={[
                { value: "1", label: "1×" },
                { value: "2", label: "2×" },
                { value: "4", label: "4×" },
              ]}
            />
            <span className="ml-auto text-[13px] tabular-nums text-muted">
              t = {texNum(tRound, 1)}, h = {texNum(hRound, 1)}
            </span>
          </div>
          <Slider
            label="Time t (scrub)"
            value={Math.round(tt * 10) / 10}
            min={0}
            max={span}
            step={0.1}
            onChange={(v) => {
              setT(v);
              setUserPlay(false);
            }}
            display={`$${texNum(tt, 1)}$`}
          />
          <div className="grid gap-x-6 gap-y-2 @lg:grid-cols-3">
            <Slider label="Radius $r$" value={r} min={2} max={40} step={1} onChange={setR} display={`$${r}$`} />
            <Slider label="Axle height $c$" value={c} min={r} max={Math.max(60, r)} step={1} onChange={setC} display={`$${c}$`} />
            <Slider label="Period $P$ (time per turn)" value={P} min={2} max={60} step={1} onChange={setP} display={`$${P}$`} />
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className="flex items-center gap-2 text-[13px] text-fg-2">
              Start
              <Segmented
                ariaLabel="Starting position"
                size="sm"
                value={start}
                onChange={(v) => {
                  setStart(v);
                  setT(0);
                }}
                options={(Object.keys(START_LABEL) as FerrisStart[]).map((k) => ({ value: k, label: START_LABEL[k] }))}
              />
            </div>
            <div className="flex items-center gap-2 text-[13px] text-fg-2">
              Direction
              <Segmented
                ariaLabel="Rotation direction"
                size="sm"
                value={dir}
                onChange={setDir}
                options={[
                  { value: "ccw", label: "Counterclockwise" },
                  { value: "cw", label: "Clockwise" },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <aside aria-label="Readout" className="grid min-w-0 content-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-[14px]">
        <div className="sr-only" aria-live="off">
          {desc}
        </div>
        <div>
          <div className="mb-1 text-[12px] text-muted">Model for this start</div>
          <div className="grid gap-1.5 overflow-x-auto">
            <Tex>{tex.general}</Tex>
            <Tex>{tex.substituted}</Tex>
            {tex.simplified !== tex.substituted && <Tex>{tex.simplified}</Tex>}
          </div>
          <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
            {start === "bottom" && "Starting at the bottom, the height begins at its minimum, so the cosine is reflected: −r cos."}
            {start === "top" && "Starting at the top, the height begins at its maximum: +r cos."}
            {(start === "right" || start === "left") &&
              `Starting at ${start === "right" ? "3" : "9"} o'clock the rider begins at the axle height, so a sine fits. Turning ${dir === "ccw" ? "clockwise" : "counterclockwise"} instead would flip its sign.`}
            {(start === "bottom" || start === "top") && " The direction of rotation does not change the height graph from here."}
          </p>
        </div>
        <div className="grid gap-1 border-t border-border pt-2.5">
          <Tex>{`\\text{amplitude} = r = ${r},\\ \\text{midline } y = ${c}`}</Tex>
          <Tex>{`\\text{min} = ${c} - ${r} = ${lo},\\ \\text{max} = ${c} + ${r} = ${hi}`}</Tex>
          <Tex>{`\\text{period} = P = ${P},\\ B = \\dfrac{2\\pi}{${P}}`}</Tex>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">Height at t = {texNum(tRound, 1)}</div>
          <Tex>{`h(${texNum(tRound, 1)}) = ${model.a < 0 ? "-" : ""}${r}\\${model.fn}\\!\\left(\\dfrac{2\\pi\\cdot ${texNum(tRound, 1)}}{${P}}\\right) + ${c} = ${texNum(ferrisModelAt(model, tRound), 2)}`}</Tex>
        </div>
        <div className="border-t border-border pt-2.5">
          <div className="mb-1 text-[12px] text-muted">When is the rider at height y?</div>
          <Slider
            label="Height $y$"
            value={y}
            min={Math.max(0, Math.floor(lo) - 2)}
            max={Math.ceil(hi) + 2}
            step={0.5}
            onChange={setYQuery}
            display={`$${texNum(y)}$`}
          />
          <div className="mt-2 grid gap-1.5">
            <Tex>{`${model.a < 0 ? "-" : ""}${r}\\${model.fn}\\!\\left(\\dfrac{2\\pi t}{${P}}\\right) + ${c} = ${texNum(y)}`}</Tex>
            <Tex>{`\\${model.fn}\\!\\left(\\dfrac{2\\pi t}{${P}}\\right) = ${texNum(reduceEq.value, 3)}`}</Tex>
          </div>
          {!reduceEq.feasible || sols.length === 0 ? (
            <p className="mt-1.5 text-[13px] text-danger">
              No solution: the rider only reaches heights from {lo} to {hi}.
            </p>
          ) : (
            <div className="mt-1.5 grid gap-1">
              <div className="text-[13px] text-fg-2">
                {sols.length === 1 ? "One time in one period" : `${sols.length} times in one period`} (0 ≤ t &lt; {P}):
              </div>
              <Tex>{`t \\approx ${sols.map((s) => texNum(s, 2)).join(",\\ ")}`}</Tex>
              <div className="text-[12px] text-muted">
                Then every {P} units again: <Tex>{`t = t_0 + ${P}k`}</Tex>.
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
