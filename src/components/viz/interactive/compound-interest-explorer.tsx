"use client";

import { useMemo, useState } from "react";
import { Plot, FnCurve } from "@/components/viz/plot";
import { Slider } from "@/components/ui/slider";
import { Segmented } from "@/components/ui/segmented";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { compoundBalance, continuousBalance, fmtMoney, ruleOf72, timeToDouble, toCents } from "@/lib/viz-math/exponential";
import { niceNumber } from "@/lib/viz-math/polynomial";
import { Figure, Group, Readout, VizLayout, fmt } from "./algebra-kit";

type View = "balance" | "gain";

interface Plan {
  key: string;
  label: string;
  n: number; // Infinity => continuous
  color: string;
}

const PLANS: Plan[] = [
  { key: "1", label: "Annually (n = 1)", n: 1, color: "var(--faint)" },
  { key: "4", label: "Quarterly (n = 4)", n: 4, color: "var(--success)" },
  { key: "12", label: "Monthly (n = 12)", n: 12, color: "var(--warning)" },
  { key: "365", label: "Daily (n = 365)", n: 365, color: "var(--plot-curve-2)" },
  { key: "inf", label: "Continuous", n: Infinity, color: "var(--accent)" },
];

const bal = (P: number, r: number, n: number, t: number) => (Number.isFinite(n) ? compoundBalance(P, r, n, t) : continuousBalance(P, r, t));
const money = (v: number) => {
  const c = toCents(v);
  return `\\$${c.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,/g, "{,}")}`;
};

export default function CompoundInterestExplorer() {
  const [P, setP] = useState(1000);
  const [rPct, setRPct] = useState(5);
  const [t, setT] = useState(10);
  const [sel, setSel] = useState("12");
  const [view, setView] = useState<View>("balance");

  const r = rPct / 100;
  const plan = PLANS.find((p) => p.key === sel) ?? PLANS[2]!;

  const finals = useMemo(() => PLANS.map((p) => ({ ...p, A: bal(P, r, p.n, t) })), [P, r, t]);
  const maxA = finals[finals.length - 1]!.A;
  const yRange = useMemo<[number, number]>(() => {
    if (view === "balance") {
      const step = niceNumber((maxA - P) / 5 || 1);
      return [Math.floor((P * 0.95) / step) * step, Math.ceil((maxA * 1.03) / step) * step];
    }
    const top = Math.max(maxA - finals[0]!.A, 0.01) * 1.15;
    return [0, Math.ceil(top / niceNumber(top / 5)) * niceNumber(top / 5)];
  }, [view, maxA, P, finals]);

  const fns = useMemo(
    () =>
      PLANS.map((p) => (x: number) =>
        view === "balance" ? bal(P, r, p.n, x) : bal(P, r, p.n, x) - bal(P, r, 1, x),
      ),
    [P, r, view],
  );

  const n = plan.n;
  const A = bal(P, r, n, t);
  const rStr = fmt(r, 4);
  const subst = Number.isFinite(n)
    ? `A=${P}\\left(1+\\dfrac{${rStr}}{${n}}\\right)^{${n}\\cdot ${t}}=${P}\\left(${fmt(1 + r / n, 6)}\\right)^{${n * t}}=${money(A)}`
    : `A=${P}\\,e^{${rStr}\\cdot ${t}}=${P}\\,e^{${fmt(r * t, 4)}}=${money(A)}`;
  const tDouble = timeToDouble(r, n);
  const dStep = Math.max(1, Math.ceil(t / 10));
  const rows = useMemo(() => {
    const out: number[] = [];
    for (let y = dStep; y < t; y += dStep) out.push(y);
    out.push(t);
    return out;
  }, [t, dStep]);

  const title = `Line graph of balance over ${t} years for ${fmtMoney(P)} at ${rPct} percent. After ${t} years: ${finals.map((f) => `${f.label} ${fmtMoney(f.A)}`).join(", ")}.`;

  const figure = (
    <Figure>
      <Plot x={[0, t]} y={yRange} aspect={0.62} xLabel="years" yLabel={view === "balance" ? "balance" : "extra"} title={title}>
        {PLANS.map((p, i) => (
          <FnCurve key={p.key} f={fns[i]!} color={p.color} width={p.key === sel ? 3 : 1.75} samples={160} opacity={p.key === sel ? 1 : 0.8} />
        ))}
      </Plot>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 px-1 text-[12px] text-muted" aria-label="Legend">
        {PLANS.map((p) => (
          <li key={p.key} className="inline-flex items-center gap-1.5">
            <span aria-hidden className="inline-block h-0.5 w-5" style={{ background: p.color }} />
            {p.label}
          </li>
        ))}
      </ul>
    </Figure>
  );

  const controls = (
    <>
      <Slider label="Principal $P$" display={`$${money(P)}$`} value={P} min={100} max={20000} step={100} onChange={setP} />
      <Slider label="Annual rate $r$" display={`$${fmt(rPct, 2)}\\%$`} value={rPct} min={0.5} max={15} step={0.25} onChange={setRPct} />
      <Slider label="Time $t$ in years" display={`$${t}$`} value={t} min={1} max={40} step={1} onChange={setT} />
      <Group title="Graph shows">
        <Segmented
          ariaLabel="Graph view"
          size="sm"
          value={view}
          onChange={setView}
          options={[
            { value: "balance", label: "Balance" },
            { value: "gain", label: "Extra over annual" },
          ]}
        />
      </Group>
      <Group title="Compounding used in the formula">
        <Segmented
          ariaLabel="Compounding frequency"
          size="sm"
          className="flex-wrap"
          value={sel}
          onChange={setSel}
          options={PLANS.map((p) => ({ value: p.key, label: p.n === Infinity ? "Continuous" : `n = ${p.n}` }))}
        />
      </Group>
    </>
  );

  const readout = (
    <Readout label="Compound interest readout">
      <div className="space-y-1">
        <p className="text-muted">{Number.isFinite(n) ? "Compound interest formula" : "Continuous compounding formula"}</p>
        <div className="overflow-x-auto text-fg">
          <Tex>{Number.isFinite(n) ? "A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}" : "A=Pe^{rt}"}</Tex>
        </div>
        <div className="overflow-x-auto text-fg">
          <Tex>{subst}</Tex>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-muted">After {t} years</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px] tabular-nums">
            <caption className="sr-only">Balance after {t} years for each compounding frequency</caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="py-1 pr-2 font-medium">
                  Compounding
                </th>
                <th scope="col" className="py-1 text-right font-medium">
                  Balance
                </th>
              </tr>
            </thead>
            <tbody>
              {finals.map((f) => (
                <tr key={f.key} className={`border-t border-border ${f.key === sel ? "text-accent-text" : "text-fg"}`}>
                  <th scope="row" className="py-1 pr-2 text-left font-normal">
                    {f.label}
                  </th>
                  <td className="py-1 text-right">{fmtMoney(f.A)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Interest earned with {plan.n === Infinity ? "continuous compounding" : `n = ${plan.n}`}: <strong className="text-fg">{fmtMoney(A - P)}</strong>.
        </p>
      </div>
      <div className="space-y-1">
        <p className="text-muted">Year by year ({plan.n === Infinity ? "continuous" : `n = ${plan.n}`})</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px] tabular-nums">
            <caption className="sr-only">Balances over time</caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="py-1 pr-2 font-medium">
                  Year
                </th>
                <th scope="col" className="py-1 text-right font-medium">
                  Balance
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((y) => (
                <tr key={y} className="border-t border-border text-fg">
                  <td className="py-1 pr-2">{y}</td>
                  <td className="py-1 text-right">{fmtMoney(bal(P, r, n, y))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-muted">Time to double (solve with logs)</p>
        <div className="space-y-1 overflow-x-auto text-fg">
          {Number.isFinite(n) ? (
            <>
              <Tex>{`2P=P\\left(1+\\dfrac{${rStr}}{${n}}\\right)^{${n}t}`}</Tex>
              <Tex>{`\\ln 2=${n}t\\,\\ln\\left(${fmt(1 + r / n, 6)}\\right)`}</Tex>
              <Tex>{`t=\\dfrac{\\ln 2}{${n}\\ln(${fmt(1 + r / n, 6)})}\\approx ${fmt(tDouble, 2)}\\text{ years}`}</Tex>
            </>
          ) : (
            <>
              <Tex>{`2P=Pe^{${rStr}t}`}</Tex>
              <Tex>{`\\ln 2=${rStr}t`}</Tex>
              <Tex>{`t=\\dfrac{\\ln 2}{${rStr}}\\approx ${fmt(tDouble, 2)}\\text{ years}`}</Tex>
            </>
          )}
        </div>
        <MathText inline className="text-muted">{`Rule of 72 estimate: $72/${fmt(rPct, 2)}\\approx ${fmt(ruleOf72(rPct), 2)}$ years.`}</MathText>
      </div>
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
