"use client";

import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { exactLogInteger, repeatedMultiplication } from "@/lib/viz-math/exponential";
import { Figure, Group, Readout, VizLayout } from "./algebra-kit";

interface Props {
  base?: number;
}

/** Number to compact LaTeX (up to 4 significant digits, plain notation for moderate sizes). */
function sig(v: number): string {
  if (!Number.isFinite(v)) return "\\text{undefined}";
  if (v === 0) return "0";
  const abs = Math.abs(v);
  if (abs >= 1e6 || abs < 1e-4) {
    const e = Math.floor(Math.log10(abs));
    return `${Number((v / 10 ** e).toPrecision(3))}\\times10^{${e}}`;
  }
  const s = Number(v.toPrecision(4));
  return s >= 1000 ? s.toLocaleString("en-US").replace(/,/g, "{,}") : `${s}`;
}

const SCALE_MIN = -3;
const SCALE_MAX = 8;

export default function LogMeaning({ base: initBase }: Props = {}) {
  const [b, setB] = useState(() => (initBase && initBase > 0 && initBase !== 1 ? Math.min(10, Math.max(0.25, initBase)) : 2));
  const [u, setU] = useState(() => Math.log10(8));
  const [snap, setSnap] = useState<number | null>(3);

  const onBase = (v: number) => {
    const nb = Math.abs(v - 1) < 0.01 ? (v >= b ? 1.25 : 0.75) : v;
    setB(nb);
  };

  const x = snap !== null ? b ** snap : 10 ** u;
  const rm = useMemo(() => repeatedMultiplication(b, x), [b, x]);
  const y = rm.y;
  const exactInt = snap !== null ? snap : rm.isInteger ? Math.round(y) : null;
  const exact = exactInt !== null || exactLogInteger(b, x) !== null;
  const whole = rm.wholeSteps;
  const frac = Number.isFinite(y) ? y - whole : 0;
  const mulSym = whole >= 0 ? "\\times" : "\\div";
  const absWhole = Math.abs(whole);

  const bTex = sig(b);
  const xTex = sig(x);
  const yTex = exact && exactInt !== null ? `${exactInt}` : sig(y);

  // exponent scale
  const W = 600;
  const px = (v: number) => 20 + ((v - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * (W - 40);
  const yClamped = Math.max(SCALE_MIN, Math.min(SCALE_MAX, y));

  const title = `To get from 1 to ${sig(x).replace(/\\/g, "")} by repeatedly multiplying by ${bTex}, you multiply ${Number.isFinite(y) ? (Math.round(y * 1000) / 1000).toString() : "an undefined number of"} times, so the log base ${bTex} of ${sig(x).replace(/\\/g, "")} is ${Number.isFinite(y) ? (Math.round(y * 1000) / 1000).toString() : "undefined"}.`;

  const figure = (
    <Figure className="space-y-4 p-4">
      <div role="img" aria-label={title} className="space-y-4">
        <div className="space-y-2">
          <p className="text-[13px] text-muted">
            Start at <Tex>1</Tex> and {whole >= 0 ? "multiply" : "divide"} by <Tex>{bTex}</Tex>, one step at a time.
          </p>
          <ol className="flex flex-wrap items-center gap-y-2 text-[14px]" aria-label="Repeated multiplication steps">
            {rm.products.map((v, i) => (
              <li key={i} className="flex items-center">
                {i > 0 && (
                  <span className="mx-1.5 flex flex-col items-center text-[11px] leading-none text-muted" aria-hidden>
                    <Tex>{`${mulSym}${bTex}`}</Tex>
                    <span className="mt-0.5 h-px w-6 bg-border-strong" />
                  </span>
                )}
                <span className={`rounded-md border px-2 py-1 tabular-nums ${i === rm.products.length - 1 && frac === 0 ? "border-accent bg-accent-soft text-accent-text" : "border-border bg-surface-2 text-fg"}`}>
                  <Tex>{sig(v)}</Tex>
                </span>
              </li>
            ))}
            {absWhole > 12 && <li className="ml-2 text-muted">… ({absWhole} steps in all)</li>}
            {frac !== 0 && Number.isFinite(y) && (
              <li className="flex items-center">
                <span className="mx-1.5 flex flex-col items-center text-[11px] leading-none text-muted" aria-hidden>
                  <Tex>{`${mulSym}${bTex}^{${sig(Math.abs(frac))}}`}</Tex>
                  <span className="mt-0.5 h-px w-6 border-t border-dashed border-border-strong" />
                </span>
                <span className="rounded-md border border-dashed border-accent bg-accent-soft px-2 py-1 tabular-nums text-accent-text">
                  <Tex>{xTex}</Tex>
                </span>
              </li>
            )}
          </ol>
          <p className="text-[13px] text-fg-2">
            {rm.isInteger || exact ? (
              <>
                That takes exactly <Tex>{yTex}</Tex> {Math.abs(Number(yTex)) === 1 ? "multiplication" : "multiplications"}.
              </>
            ) : (
              <>
                {absWhole} full {absWhole === 1 ? "step" : "steps"} get you to <Tex>{sig(rm.products[rm.products.length - 1] ?? 1)}</Tex>; a partial step of <Tex>{sig(Math.abs(frac))}</Tex> more reaches <Tex>{xTex}</Tex>.
              </>
            )}
          </p>
        </div>

        <div>
          <p className="mb-1 text-[13px] text-muted">The exponent scale: a logarithm is a position on this line.</p>
          <svg viewBox={`0 0 ${W} 74`} className="block h-auto w-full text-fg" aria-hidden>
            <line x1={px(SCALE_MIN)} x2={px(SCALE_MAX)} y1={30} y2={30} stroke="var(--plot-axis)" strokeWidth={1.5} />
            {Array.from({ length: SCALE_MAX - SCALE_MIN + 1 }, (_, i) => SCALE_MIN + i).map((n) => (
              <g key={n}>
                <line x1={px(n)} x2={px(n)} y1={25} y2={35} stroke="var(--plot-axis)" strokeWidth={1.5} />
                <text x={px(n)} y={50} textAnchor="middle" fontSize={12} fill="var(--muted)" fontFamily="var(--font-sans)">
                  {n}
                </text>
                <text x={px(n)} y={66} textAnchor="middle" fontSize={10.5} fill="var(--faint)" fontFamily="var(--font-sans)">
                  {(() => {
                    const v = b ** n;
                    return v >= 1e5 || v < 1e-3 ? "" : `${Number(v.toPrecision(3))}`;
                  })()}
                </text>
              </g>
            ))}
            {Number.isFinite(y) && (
              <g>
                <path d={`M${px(yClamped)},30 l-6,-12 h12 z`} fill="var(--accent)" />
                <text x={px(yClamped)} y={11} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--accent-text)" fontFamily="var(--font-sans)">
                  {y < SCALE_MIN || y > SCALE_MAX ? "off scale" : `${Math.round(y * 100) / 100}`}
                </text>
              </g>
            )}
          </svg>
          <p className="px-1 text-[11px] text-faint">Top numbers are exponents; the small numbers below are the values {`b`}^exponent they stand for.</p>
        </div>
      </div>
    </Figure>
  );

  const controls = (
    <>
      <Slider label="Base $b$" display={`$${bTex}$`} value={b} min={0.25} max={10} step={0.25} onChange={onBase} />
      <Slider
        label="Value $x$"
        display={`$${xTex}$`}
        value={snap !== null ? Math.log10(b ** snap) : u}
        min={-2}
        max={3}
        step={0.01}
        onChange={(v) => {
          setSnap(null);
          setU(v);
        }}
      />
      <Group title="Jump to a power of the base">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Powers of the base">
          {[-2, -1, 0, 1, 2, 3, 4, 5].map((n) => {
            const v = b ** n;
            const ok = v >= 0.01 && v <= 1000;
            return (
              <Button
                key={n}
                size="sm"
                variant={snap === n ? "primary" : "secondary"}
                disabled={!ok}
                onClick={() => {
                  setSnap(n);
                  setU(Math.log10(v));
                }}
                aria-label={`x equals base to the power ${n}`}
              >
                <Tex>{`b^{${n}}`}</Tex>
              </Button>
            );
          })}
        </div>
      </Group>
    </>
  );

  const readout = (
    <Readout label="Logarithm readout">
      <div className="space-y-1.5 overflow-x-auto text-fg">
        <Tex>{`b^{y}=x\\iff \\log_{b}x=y`}</Tex>
        <div>
          <Tex>{`${bTex}^{${exact ? yTex : `\\approx ${sig(y)}`}}=${xTex}\\iff \\log_{${bTex}}${xTex}=${exact ? "" : "\\approx "}${yTex}`}</Tex>
        </div>
      </div>
      <MathText inline>
        {`The logarithm answers: **what exponent** on $${bTex}$ gives $${xTex}$? Here that exponent is $${exact ? "" : "\\approx "}${yTex}$.`}
      </MathText>
      {b < 1 && <p className="text-muted">With a base between 0 and 1, each step shrinks the number, so values below 1 need positive exponents.</p>}
      {Number.isFinite(y) && y < 0 && b > 1 && <p className="text-muted">A negative exponent means dividing by the base, so values below 1 have negative logarithms.</p>}
      {exactInt === 0 && <p className="text-muted">Zero multiplications leave you at 1, so any base has log of 1 equal to 0.</p>}
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
