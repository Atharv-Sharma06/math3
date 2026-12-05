"use client";

import { useCallback, useId, useMemo, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Meter } from "@/components/ui/meter";
import { inputClass } from "@/components/ui/input";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { Frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { term } from "@/lib/math/tex";
import { divisionResultTex, longDivisionSteps, parsePolyInput, type LongDivision } from "@/lib/viz-math/polynomial";
import { cn } from "@/lib/utils";
import { Group, Readout, VizLayout } from "./algebra-kit";

interface Props {
  /** Coefficients, highest degree first. */
  dividend?: number[];
  divisor?: number[];
}

type Phase = "setup" | "divide" | "multiply" | "subtract" | "final";

function Term({ c, p, first, muted }: { c: Frac; p: number; first: boolean; muted?: boolean }) {
  if (c.isZero()) return null;
  return (
    <span className={cn("whitespace-nowrap", muted && "text-muted")}>
      <Tex>{term(c, "x", p, first)}</Tex>
    </span>
  );
}

/** Index of the highest nonzero power in a polynomial row, to place the sign-less first term. */
function firstPower(poly: Poly): number {
  return poly.isZero() ? -1 : poly.degree();
}

const CELL = "flex min-h-9 min-w-14 items-center justify-center px-1 text-[16px]";

export default function LongDivisionStepper({ dividend, divisor }: Props = {}) {
  const inA = useId();
  const inB = useId();
  const initN = useMemo(() => Poly.fromHigh(dividend && dividend.length ? dividend.slice(0, 9) : [1, 3, -4, 5]), [dividend]);
  const initD = useMemo(() => Poly.fromHigh(divisor && divisor.length ? divisor.slice(0, 9) : [1, 1, -1]), [divisor]);
  const [textN, setTextN] = useState(() => initN.toPlain());
  const [textD, setTextD] = useState(() => initD.toPlain());
  const [pn, setPn] = useState(initN);
  const [pd, setPd] = useState(initD);
  const [errN, setErrN] = useState<string | null>(null);
  const [errD, setErrD] = useState<string | null>(null);
  const [step, setStep] = useState(0);

  const div: LongDivision = useMemo(() => longDivisionSteps(pn, pd), [pn, pd]);
  const S = div.steps.length;
  const last = 3 * S + 1;
  const t = Math.min(step, last);

  const onN = (v: string) => {
    setTextN(v);
    const r = parsePolyInput(v);
    if (!r.ok) return setErrN(r.error);
    setErrN(null);
    setPn(r.poly);
    setStep(0);
  };
  const onD = (v: string) => {
    setTextD(v);
    const r = parsePolyInput(v);
    if (!r.ok) return setErrD(r.error);
    if (r.poly.isZero()) return setErrD("The divisor cannot be zero.");
    setErrD(null);
    setPd(r.poly);
    setStep(0);
  };

  const next = useCallback(() => setStep((s) => Math.min(last, s + 1)), [last]);
  const back = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);
  const reset = useCallback(() => setStep(0), []);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    const act = e.key === "ArrowRight" || e.key === "ArrowDown" ? next : e.key === "ArrowLeft" || e.key === "ArrowUp" ? back : e.key === "Home" || e.key === "Escape" ? reset : null;
    if (act) {
      e.preventDefault();
      act();
    }
  };

  const N = Math.max(0, pn.degree());
  const dDeg = pd.degree();
  const colOf = (p: number) => N - p + 2; // grid column (1 = divisor column)

  // Current phase
  let phase: Phase = "setup";
  let idx = -1;
  if (t >= last) phase = "final";
  else if (t > 0) {
    idx = Math.floor((t - 1) / 3);
    phase = (["divide", "multiply", "subtract"] as const)[(t - 1) % 3]!;
  }

  // Explanation
  let explain: string;
  const dTex = pd.toTex();
  if (phase === "setup") {
    explain = `Write the dividend under the bracket with every power in order (a missing power is a gap), and the divisor $${dTex}$ on the left.`;
  } else if (phase === "final") {
    explain =
      S === 0
        ? `The dividend's degree is already less than the divisor's, so the quotient is $0$ and the remainder is the dividend.`
        : div.remainder.isZero()
          ? `The remainder is $0$, so the divisor divides the polynomial evenly.`
          : `The remainder's degree is less than the divisor's degree, so we stop: $\\dfrac{f(x)}{d(x)}=q(x)+\\dfrac{r(x)}{d(x)}$.`;
  } else {
    const s = div.steps[idx]!;
    const lead = term(s.before.leading(), "x", s.before.degree(), true);
    const dl = term(pd.leading(), "x", dDeg, true);
    const qt = term(s.qTerm, "x", s.power, true);
    if (phase === "divide") explain = `Divide the leading terms: $\\dfrac{${lead}}{${dl}}=${qt}$. Write it above the bracket in the $x^{${s.power}}$ column.`;
    else if (phase === "multiply") explain = `Multiply the whole divisor by $${qt}$: $(${dTex})(${qt})=${s.product.toTex()}$. Write it under the matching powers.`;
    else
      explain = `Subtract (change every sign): $(${s.before.toTex()})-(${s.product.toTex()})=${s.after.isZero() ? "0" : s.after.toTex()}$. Lower powers come down with it.`;
  }

  // Grid rows
  const cells: React.ReactNode[] = [];
  let row = 1;
  // quotient row
  for (let j = 0; j < S; j++) {
    if (t < 3 * j + 1) break;
    const s = div.steps[j]!;
    const on = j === idx && phase === "divide";
    cells.push(
      <div key={`q${j}`} className={cn(CELL, "rounded-md", on && "bg-accent-soft text-accent-text ring-1 ring-inset ring-accent/50")} style={{ gridColumn: colOf(s.power), gridRow: row }}>
        <Term c={s.qTerm} p={s.power} first={j === 0} />
      </div>,
    );
  }
  row++;
  // divisor + dividend
  cells.push(
    <div key="divisor" className={cn(CELL, "pr-2 text-fg")} style={{ gridColumn: 1, gridRow: row }}>
      <Tex>{pd.toTex()}</Tex>
    </div>,
  );
  const dividendActive = phase === "divide" && idx === 0;
  for (let p = N; p >= 0; p--) {
    const c = pn.coeff(p);
    cells.push(
      <div
        key={`n${p}`}
        className={cn(CELL, "border-t-2 border-fg-2", p === N && "border-l-2", dividendActive && p === N && "rounded-tl-md bg-accent-soft text-accent-text")}
        style={{ gridColumn: colOf(p), gridRow: row }}
      >
        <Term c={c} p={p} first={p === firstPower(pn)} />
      </div>,
    );
  }
  row++;
  for (let j = 0; j < S; j++) {
    const s = div.steps[j]!;
    if (t >= 3 * j + 2) {
      const on = j === idx && phase === "multiply";
      const hi = s.power + dDeg;
      cells.push(
        <div key={`ml${j}`} className="flex min-h-9 items-center justify-end pr-1 text-[15px] text-muted" style={{ gridColumn: 1, gridRow: row }} aria-hidden>
          −
        </div>,
      );
      for (let p = hi; p >= s.power; p--) {
        cells.push(
          <div key={`p${j}-${p}`} className={cn(CELL, "border-b-2 border-fg-2", on && "bg-accent-soft text-accent-text")} style={{ gridColumn: colOf(p), gridRow: row }}>
            <Term c={s.product.coeff(p)} p={p} first={p === hi} />
          </div>,
        );
      }
      row++;
    }
    if (t >= 3 * j + 3) {
      const on = j === idx && phase === "subtract";
      const top = s.after.isZero() ? -1 : s.after.degree();
      if (top < 0) {
        cells.push(
          <div key={`a${j}-0`} className={cn(CELL, on && "rounded-md bg-accent-soft text-accent-text")} style={{ gridColumn: colOf(0), gridRow: row }}>
            <Tex>0</Tex>
          </div>,
        );
      }
      for (let p = top; p >= 0; p--) {
        const c = s.after.coeff(p);
        cells.push(
          <div key={`a${j}-${p}`} className={cn(CELL, on && "bg-accent-soft text-accent-text", on && p === top && "rounded-l-md", on && p === 0 && "rounded-r-md")} style={{ gridColumn: colOf(p), gridRow: row }}>
            <Term c={c} p={p} first={p === top} muted={p < s.power && !on} />
          </div>,
        );
      }
      row++;
    }
  }

  const done = t >= last;
  const check = pd.mul(div.quotient).add(div.remainder);

  const figure = (
    <div
      tabIndex={0}
      onKeyDown={onKey}
      aria-label="Polynomial long division stepper. Use the arrow keys to step forward and back."
      className="space-y-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
    >
      <div className="overflow-x-auto rounded-lg border border-border bg-surface px-3 py-5" role="group" aria-label={`Long division of ${pn.toPlain()} by ${pd.toPlain()}, step ${t} of ${last}`}>
        <div className="mx-auto grid w-max max-w-none" style={{ gridTemplateColumns: `auto repeat(${N + 1}, minmax(3.5rem, auto))` }}>
          {cells}
        </div>
      </div>
      <div className="min-h-[3.25rem] rounded-lg border border-border bg-surface-2 px-3 py-2 text-[14px] text-fg" aria-live="polite">
        <div className="mb-1 flex items-center justify-between text-[12px] text-muted">
          <span>
            Step {t} of {last}
          </span>
          <span className="hidden @lg:inline">
            <Kbd>←</Kbd> <Kbd>→</Kbd> to step
          </span>
        </div>
        <Meter value={t / last} label="Progress" className="mb-2" />
        <MathText inline>{explain}</MathText>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" size="sm" onClick={back} disabled={t === 0}>
          <ChevronLeft /> Back
        </Button>
        <Button variant="primary" size="sm" onClick={next} disabled={done}>
          Next <ChevronRight />
        </Button>
        <Button variant="ghost" size="sm" onClick={reset} disabled={t === 0}>
          <RotateCcw /> Reset
        </Button>
      </div>
    </div>
  );

  const field = (id: string, label: string, value: string, onChange: (v: string) => void, err: string | null, placeholder: string) => (
    <div className="grid gap-1">
      <label htmlFor={id} className="text-[12px] text-muted">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={err !== null}
        aria-describedby={err ? `${id}-err` : undefined}
        placeholder={placeholder}
        className={cn(inputClass, "h-8 px-2 font-mono text-[13px]", err && "border-danger focus:border-danger focus:ring-danger/25")}
      />
      {err && (
        <p id={`${id}-err`} role="alert" className="text-[12px] text-danger">
          {err}
        </p>
      )}
    </div>
  );

  const controls = (
    <Group title="Polynomials">
      {field(inA, "Dividend f(x)", textN, onN, errN, "x^3 + 3x^2 - 4x + 5")}
      {field(inB, "Divisor d(x)", textD, onD, errD, "x^2 + x - 1")}
      <p className="text-[12px] text-muted">Type a polynomial in x, or coefficients such as 1, 3, -4, 5.</p>
    </Group>
  );

  const readout = (
    <Readout label="Division readout">
      <div className="overflow-x-auto text-fg">
        <Tex>{`\\dfrac{${pn.toTex()}}{${dTex}}`}</Tex>
      </div>
      {!done ? (
        <p className="text-muted">Step to the end to see the quotient and remainder.</p>
      ) : (
        <div className="space-y-2.5">
          <div>
            <p className="text-muted">Quotient and remainder</p>
            <div className="overflow-x-auto text-fg">
              <Tex>{`q(x)=${div.quotient.toTex()},\\quad r(x)=${div.remainder.toTex()}`}</Tex>
            </div>
          </div>
          <div>
            <p className="text-muted">In the form q(x) + r(x)/d(x)</p>
            <div className="overflow-x-auto text-fg">
              <Tex>{divisionResultTex(div.quotient, div.remainder, pd)}</Tex>
            </div>
          </div>
          <div>
            <p className="text-muted">Check</p>
            <div className="overflow-x-auto text-fg">
              <Tex>{`d(x)\\,q(x)+r(x)=${check.toTex()}`}</Tex>
            </div>
            <p>{check.equals(pn) ? "This matches the dividend." : "This does not match the dividend."}</p>
          </div>
        </div>
      )}
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
