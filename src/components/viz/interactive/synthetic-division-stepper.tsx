"use client";

import { useCallback, useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Meter } from "@/components/ui/meter";
import { inputClass } from "@/components/ui/input";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { factorTex } from "@/lib/math/tex";
import { parsePolyInput } from "@/lib/viz-math/polynomial";
import { SyntheticTable } from "@/components/viz/diagram/synthetic-diagram";
import { useReducedMotion } from "@/components/viz/use-reduced-motion";
import { cn } from "@/lib/utils";
import { FracField, Group, Readout, VizLayout } from "./algebra-kit";

interface Props {
  /** Coefficients, highest degree first (0 for missing terms). */
  coefficients?: number[];
  k?: number;
}

const DEFAULT_COEFFS = [1, -2, -5, 6];

export default function SyntheticDivisionStepper({ coefficients, k: initK }: Props = {}) {
  const reduced = useReducedMotion();
  const inputId = useId();
  const initial = useMemo(() => Poly.fromHigh(coefficients && coefficients.length ? coefficients.slice(0, 9) : DEFAULT_COEFFS), [coefficients]);
  const [text, setText] = useState(() => initial.toPlain());
  const [poly, setPoly] = useState<Poly>(initial);
  const [error, setError] = useState<string | null>(null);
  const [k, setK] = useState<Frac>(() => Frac.of(initK ?? 3));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const result = useMemo(() => poly.synthetic(k), [poly, k]);
  const n = result.top.length;
  const lastStep = 2 * n;
  const isPlaying = playing && step < lastStep;

  useEffect(() => {
    if (!playing || step >= lastStep) return;
    const id = window.setTimeout(() => setStep((s) => Math.min(lastStep, s + 1)), 1100);
    return () => window.clearTimeout(id);
  }, [playing, step, lastStep]);

  const onText = (v: string) => {
    setText(v);
    const r = parsePolyInput(v);
    if (r.ok) {
      setPoly(r.poly);
      setError(null);
      setStep(0);
      setPlaying(false);
    } else setError(r.error);
  };
  const onK = (v: Frac) => {
    setK(v);
    setStep(0);
    setPlaying(false);
  };

  const next = useCallback(() => setStep((s) => Math.min(lastStep, s + 1)), [lastStep]);
  const back = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);
  const reset = useCallback(() => {
    setStep(0);
    setPlaying(false);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (t.tagName === "INPUT") return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      back();
    } else if (e.key === "Home" || e.key === "Escape") {
      e.preventDefault();
      reset();
    }
  };

  // Which cells are revealed / active at this step.
  const topS = result.top.map((c) => c.toString());
  const midS = result.middle.map((c, i) => (i === 0 ? "" : c.toString()));
  const botS = result.bottom.map((c) => c.toString());
  const unrevMid = new Set<number>();
  const unrevBot = new Set<number>();
  for (let i = 0; i < n; i++) {
    if (i > 0 && step < 2 * i) unrevMid.add(i);
    if (step < (i === 0 ? 1 : 2 * i + 1)) unrevBot.add(i);
  }
  const activeTop = new Set<number>();
  const activeMid = new Set<number>();
  const activeBot = new Set<number>();
  let explain: string;
  const kt = k.toTex();
  if (step === 0) {
    explain = `Write the coefficients of $f(x)$ in order, using $0$ for any missing power, and put the zero of the divisor, $k=${kt}$, in the box.`;
  } else if (step === 1) {
    activeTop.add(0);
    activeBot.add(0);
    explain = `Bring down the first coefficient: $${result.bottom[0]!.toTex()}$.`;
  } else if (step < lastStep) {
    const i = Math.floor(step / 2);
    if (step % 2 === 0) {
      activeBot.add(i - 1);
      activeMid.add(i);
      explain = `Multiply: $${result.bottom[i - 1]!.toTex()}\\cdot ${k.isInteger() && k.n < 0 ? `(${kt})` : kt}=${result.middle[i]!.toTex()}$. Write it under the next coefficient.`;
    } else {
      activeTop.add(i);
      activeMid.add(i);
      activeBot.add(i);
      explain = `Add the column: $${result.top[i]!.toTex()}+${result.middle[i]!.isInteger() && result.middle[i]!.n < 0 ? `(${result.middle[i]!.toTex()})` : result.middle[i]!.toTex()}=${result.bottom[i]!.toTex()}$.`;
    }
  } else {
    for (let i = 0; i < n; i++) activeBot.add(i);
    explain =
      n === 1
        ? `The only number is the remainder, $${result.remainder.toTex()}$.`
        : `The last number is the remainder, $${result.remainder.toTex()}$. The other numbers are the coefficients of the quotient, one degree lower.`;
  }

  const done = step === lastStep;
  const fk = poly.evalFrac(k);
  const divisorTex = `x${k.isZero() ? "" : k.sign() > 0 ? ` - ${k.toTex()}` : ` + ${k.abs().toTex()}`}`;
  const q = result.quotient;
  const label = `Synthetic division of ${poly.toPlain()} by ${divisorTex.replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2")}. Step ${step} of ${lastStep}.`;

  const figure = (
    <div
      tabIndex={0}
      onKeyDown={onKey}
      aria-label="Synthetic division stepper. Use the arrow keys to step forward and back."
      className="space-y-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
    >
      <div className="overflow-x-auto rounded-lg border border-border bg-surface px-3 py-5">
        <SyntheticTable
          divisor={k.toString()}
          top={topS}
          middle={midS}
          bottom={botS}
          unrevealedMiddle={unrevMid}
          unrevealedBottom={unrevBot}
          activeTop={activeTop}
          activeMiddle={activeMid}
          activeBottom={activeBot}
          boxRemainder={done}
          ariaLabel={label}
        />
      </div>
      <div className="min-h-[3.25rem] rounded-lg border border-border bg-surface-2 px-3 py-2 text-[14px] text-fg" aria-live="polite">
        <div className="mb-1 flex items-center justify-between text-[12px] text-muted">
          <span>
            Step {step} of {lastStep}
          </span>
          <span className="hidden @lg:inline">
            <Kbd>←</Kbd> <Kbd>→</Kbd> to step
          </span>
        </div>
        <Meter value={step / lastStep} label="Progress" className="mb-2" />
        <MathText inline>{explain}</MathText>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" size="sm" onClick={back} disabled={step === 0}>
          <ChevronLeft /> Back
        </Button>
        <Button variant="primary" size="sm" onClick={next} disabled={done}>
          Next <ChevronRight />
        </Button>
        <Button variant="ghost" size="sm" onClick={reset} disabled={step === 0}>
          <RotateCcw /> Reset
        </Button>
        {!reduced && (
          <Button variant="ghost" size="sm" onClick={() => {
              if (done) {
                setStep(0);
                setPlaying(true);
              } else setPlaying((p) => !p);
            }}
            aria-pressed={isPlaying}
          >
            {isPlaying ? <Pause /> : <Play />} {isPlaying ? "Pause" : "Play"}
          </Button>
        )}
      </div>
    </div>
  );

  const controls = (
    <>
      <Group title="Dividend">
        <div className="grid gap-1">
          <label htmlFor={inputId} className="text-[12px] text-muted">
            Polynomial or coefficients, highest power first
          </label>
          <input
            id={inputId}
            value={text}
            onChange={(e) => onText(e.target.value)}
            spellCheck={false}
            autoComplete="off"
            aria-invalid={error !== null}
            aria-describedby={error ? `${inputId}-err` : undefined}
            placeholder="x^3 - 2x^2 - 5x + 6   or   1, -2, -5, 6"
            className={cn(inputClass, "h-8 px-2 font-mono text-[13px]", error && "border-danger focus:border-danger focus:ring-danger/25")}
          />
          {error ? (
            <p id={`${inputId}-err`} role="alert" className="text-[12px] text-danger">
              {error}
            </p>
          ) : (
            <p className="text-[12px] text-muted">Missing powers become 0 automatically.</p>
          )}
        </div>
      </Group>
      <FracField label="Zero of the divisor, k (divide by x − k)" value={k} onChange={onK} />
    </>
  );

  const readout = (
    <Readout label="Division readout">
      <div className="space-y-1 text-fg">
        <Tex>{`\\dfrac{${poly.toTex()}}{${divisorTex}}`}</Tex>
      </div>
      {!done ? (
        <p className="text-muted">Step through to the end to see the quotient, the remainder and the theorem checks.</p>
      ) : (
        <div className="space-y-2.5">
          <div>
            <p className="text-muted">Quotient and remainder</p>
            <div className="overflow-x-auto text-fg">
              <Tex>{`q(x)=${q.toTex()},\\quad r=${result.remainder.toTex()}`}</Tex>
            </div>
          </div>
          <div>
            <p className="text-muted">Result</p>
            <div className="overflow-x-auto text-fg">
              <Tex>{`f(x)=(${divisorTex})\\left(${q.toTex()}\\right)${result.remainder.isZero() ? "" : result.remainder.sign() > 0 ? `+${result.remainder.toTex()}` : result.remainder.toTex()}`}</Tex>
            </div>
          </div>
          <div>
            <p className="text-muted">Remainder Theorem</p>
            <div className="overflow-x-auto text-fg">
              <Tex>{`f(${kt})=${fk.toTex()}=r`}</Tex>
            </div>
            <p>Plugging in <Tex>{`x=${kt}`}</Tex> gives the same number as the last cell.</p>
          </div>
          <div>
            <p className="text-muted">Factor Theorem</p>
            {result.remainder.isZero() ? (
              <p className="text-fg">
                The remainder is <Tex>0</Tex>, so <Tex>{k.isZero() ? "x" : factorTex(k)}</Tex> is a factor of <Tex>f(x)</Tex> and <Tex>{`x=${kt}`}</Tex> is a zero.
              </p>
            ) : (
              <p className="text-fg">
                The remainder is not <Tex>0</Tex>, so <Tex>{k.isZero() ? "x" : factorTex(k)}</Tex> is not a factor and <Tex>{`x=${kt}`}</Tex> is not a zero.
              </p>
            )}
          </div>
        </div>
      )}
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
