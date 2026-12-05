"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Segmented } from "@/components/ui/segmented";
import { Button } from "@/components/ui/button";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Frac, frac } from "@/lib/math/frac";
import { combinedTime, hoursMinutes, jobDone, netTimeAgainst, soloTimeFromTogether, type WorkMode } from "@/lib/viz-math/workrate";
import { useReducedMotion } from "@/components/viz/use-reduced-motion";
import { cn } from "@/lib/utils";
import { Figure, Readout, VizLayout, fmt } from "./algebra-kit";

interface Props {
  /** Hours worker A needs alone. */
  a?: number;
  /** Hours worker B needs alone. */
  b?: number;
}

function Bar({ label, value, tone, detail }: { label: string; value: number; tone: "accent" | "success" | "danger" | "muted"; detail: string }) {
  const w = Math.max(0, Math.min(1, value));
  const color = { accent: "bg-accent", success: "bg-success", danger: "bg-danger", muted: "bg-faint" }[tone];
  return (
    <div className="space-y-1">
      <div className="flex items-baseline justify-between gap-2 text-[13px]">
        <span className="text-fg-2">{label}</span>
        <span className="tabular-nums text-fg">{detail}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(w * 100)} className="h-6 overflow-hidden rounded-md bg-surface-3 ring-1 ring-inset ring-border">
        <div className={cn("h-full", color)} style={{ width: `${w * 100}%` }} />
      </div>
    </div>
  );
}

export default function WorkRateVisual({ a: initA, b: initB }: Props = {}) {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<WorkMode>("together");
  const [a, setA] = useState(() => Math.max(1, Math.min(20, Math.round(initA ?? 6))));
  const [b, setB] = useState(() => Math.max(1, Math.min(20, Math.round(initB ?? 3))));
  const [t, setT] = useState(2);
  const [prog, setProg] = useState(1);
  const [playing, setPlaying] = useState(false);

  const model = useMemo(() => {
    const A = frac(a);
    let B: Frac | null;
    let T: Frac | null;
    if (mode === "together") {
      B = frac(b);
      T = combinedTime(A, B);
    } else if (mode === "against") {
      B = frac(b);
      T = netTimeAgainst(A, B);
    } else {
      T = frac(t);
      B = soloTimeFromTogether(A, T);
    }
    return { A, B, T };
  }, [mode, a, b, t]);

  const { A, B, T } = model;
  const Tn = T ? T.toNumber() : null;
  const Bn = B ? B.toNumber() : null;
  const horizon = Tn ?? a;
  const time = prog * horizon;
  const done = Bn ? jobDone(time, a, Bn, mode) : { a: time / a, b: 0, total: time / a };

  // Animate the elapsed-time scrubber (skipped entirely under reduced motion).
  const raf = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let start: number | null = null;
    const from = prog >= 1 ? 0 : prog;
    const dur = 4500 * (1 - from);
    const tick = (now: number) => {
      if (start === null) start = now;
      const p = Math.min(1, from + (1 - from) * ((now - start) / Math.max(1, dur)));
      setProg(p);
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const stop = () => setPlaying(false);
  const rateA = A.n === 0 ? frac(0) : frac(1).div(A);
  const rateB = B ? frac(1).div(B) : null;
  const sign = mode === "against" ? "-" : "+";
  const pct = (v: number) => `${fmt(v * 100, 1)}%`;

  const unit = mode === "against" ? "tank" : "job";
  const figure = (
    <Figure className="space-y-4 p-4">
      <div className="space-y-3" role="group" aria-label={`Progress after ${fmt(time, 2)} hours`}>
        <Bar label={mode === "against" ? "Pipe A (fills)" : "Worker A alone"} value={done.a} tone="accent" detail={`${pct(done.a)} of the ${unit}`} />
        <Bar label={mode === "against" ? "Drain B (empties)" : "Worker B alone"} value={Math.abs(done.b)} tone={mode === "against" ? "danger" : "success"} detail={B ? `${pct(Math.abs(done.b))} of the ${unit}` : "—"} />
        <div className="border-t border-border pt-3">
          <Bar label={mode === "against" ? "Tank level (A minus B)" : "Together"} value={done.total} tone="muted" detail={B ? `${pct(done.total)} complete` : "—"} />
        </div>
      </div>
      {Tn === null ? (
        <p className="text-[13px] text-danger">
          The drain is at least as fast as the pipe, so the tank never fills. Make B slower than A (more hours).
        </p>
      ) : B === null ? (
        <p className="text-[13px] text-danger">Together they must be faster than A alone, so pick a time less than A&apos;s.</p>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-[10rem] flex-1">
            <Slider
              label="Time elapsed"
              display={`$${fmt(time, 2)}$ h`}
              value={prog}
              min={0}
              max={1}
              step={0.005}
              onChange={(v) => {
                stop();
                setProg(v);
              }}
            />
          </div>
          {!reduced && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                if (!playing && prog >= 1) setProg(0);
                setPlaying((p) => !p);
              }}
              aria-pressed={playing}
            >
              {playing ? <Pause /> : <Play />} {playing ? "Pause" : "Play"}
            </Button>
          )}
        </div>
      )}
    </Figure>
  );

  const controls = (
    <>
      <div className="space-y-1.5">
        <p className="text-[13px] font-medium text-fg">Situation</p>
        <Segmented
          ariaLabel="Work-rate situation"
          size="sm"
          value={mode}
          onChange={(m) => {
            stop();
            setMode(m);
            setProg(1);
            // A drain at least as fast as the pipe never fills the tank, so start from a pair that does.
            if (m === "against" && b <= a) {
              if (a === b) {
                const pipe = Math.min(a, 10);
                setA(pipe);
                setB(pipe * 2);
              } else {
                setA(b);
                setB(a);
              }
            }
          }}
          options={[
            { value: "together", label: "Together" },
            { value: "against", label: "Fill and drain" },
            { value: "solve-b", label: "Find B" },
          ]}
        />
      </div>
      <Slider label={mode === "against" ? "Pipe A alone takes $a$ hours" : "Worker A alone takes $a$ hours"} display={`$${a}$`} value={a} min={1} max={20} step={1} onChange={(v) => (stop(), setA(v))} />
      {mode === "solve-b" ? (
        <Slider label="Together they take $t$ hours" display={`$${t}$`} value={t} min={1} max={20} step={1} onChange={(v) => (stop(), setT(v))} />
      ) : (
        <Slider label={mode === "against" ? "Drain B alone takes $b$ hours" : "Worker B alone takes $b$ hours"} display={`$${b}$`} value={b} min={1} max={20} step={1} onChange={(v) => (stop(), setB(v))} />
      )}
    </>
  );

  const eq = (() => {
    if (mode === "together" && B && T && rateB) {
      return (
        <>
          <Tex>{`\\dfrac{1}{${a}} ${sign} \\dfrac{1}{${B.toTex()}} = \\dfrac{1}{t}`}</Tex>
          <Tex>{`\\dfrac{${B.toTex()}}{${A.mul(B).toTex()}} + \\dfrac{${a}}{${A.mul(B).toTex()}} = \\dfrac{${A.add(B).toTex()}}{${A.mul(B).toTex()}} = \\dfrac{1}{t}`}</Tex>
          <Tex>{`t=\\dfrac{ab}{a+b}=\\dfrac{${A.mul(B).toTex()}}{${A.add(B).toTex()}}=${T.toTex()}\\text{ hours}`}</Tex>
        </>
      );
    }
    if (mode === "against" && B && T) {
      return (
        <>
          <Tex>{`\\dfrac{1}{${a}} - \\dfrac{1}{${B.toTex()}} = \\dfrac{1}{t}`}</Tex>
          <Tex>{`\\dfrac{${B.toTex()}-${a}}{${A.mul(B).toTex()}}=\\dfrac{${B.sub(A).toTex()}}{${A.mul(B).toTex()}}=\\dfrac{1}{t}`}</Tex>
          <Tex>{`t=\\dfrac{ab}{b-a}=${T.toTex()}\\text{ hours}`}</Tex>
        </>
      );
    }
    if (mode === "solve-b" && B && T) {
      return (
        <>
          <Tex>{`\\dfrac{1}{${a}} + \\dfrac{1}{b} = \\dfrac{1}{${T.toTex()}}`}</Tex>
          <Tex>{`\\dfrac{1}{b}=\\dfrac{1}{${T.toTex()}}-\\dfrac{1}{${a}}=${frac(1).div(T).sub(rateA).toTex()}`}</Tex>
          <Tex>{`b=\\dfrac{at}{a-t}=${B.toTex()}\\text{ hours}`}</Tex>
        </>
      );
    }
    return null;
  })();

  const readout = (
    <Readout label="Work-rate readout">
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1">
        <dt className="text-muted">Rate of A</dt>
        <dd className="text-fg">
          <Tex>{`\\dfrac{1}{${a}}=${rateA.toTex()}`}</Tex> per hour
        </dd>
        <dt className="text-muted">Rate of B</dt>
        <dd className="text-fg">{rateB ? <><Tex>{`\\dfrac{1}{${B!.toTex()}}=${rateB.toTex()}`}</Tex> per hour</> : "—"}</dd>
        <dt className="text-muted">{mode === "against" ? "Net rate" : "Combined rate"}</dt>
        <dd className="text-fg">
          {rateB && T ? (
            <>
              <Tex>{`${rateA.toTex()} ${sign} ${rateB.toTex()} = ${(mode === "against" ? rateA.sub(rateB) : rateA.add(rateB)).toTex()}`}</Tex> per hour
            </>
          ) : (
            "—"
          )}
        </dd>
      </dl>
      {eq ? <div className="space-y-1 overflow-x-auto text-fg">{eq}</div> : <p className="text-muted">No solution for these values.</p>}
      {T && B && (
        <p className="text-fg">
          <MathText inline>{mode === "solve-b" ? `B alone takes $${fmt(Bn!, 3)}$ hours, about ${hoursMinutes(Bn!)}.` : `Together: $${fmt(Tn!, 3)}$ hours, about ${hoursMinutes(Tn!)}.`}</MathText>
        </p>
      )}
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
