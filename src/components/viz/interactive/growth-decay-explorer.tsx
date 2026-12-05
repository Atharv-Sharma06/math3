"use client";

import { useCallback, useId, useMemo, useState } from "react";
import { Plot, FnCurve, HLine, PlotPoint } from "@/components/viz/plot";
import { Slider } from "@/components/ui/slider";
import { Segmented } from "@/components/ui/segmented";
import { Badge } from "@/components/ui/badge";
import { inputClass } from "@/components/ui/input";
import { Tex } from "@/components/math/tex";
import { MathText } from "@/components/math/math-text";
import { amountAt, characteristicTime, growthFactor, ratePercent, timeForTarget, type GrowthMode, type GrowthModel } from "@/lib/viz-math/exponential";
import { niceNumber } from "@/lib/viz-math/polynomial";
import { cn } from "@/lib/utils";
import { Figure, Group, Readout, VizLayout, fmt, fmtBig } from "./algebra-kit";

export default function GrowthDecayExplorer() {
  const targetId = useId();
  const [mode, setMode] = useState<GrowthMode>("rate");
  const [a0, setA0] = useState(100);
  const [ratePct, setRatePct] = useState(-8);
  const [period, setPeriod] = useState(5);
  const [horizon, setHorizon] = useState(20);
  const [targetText, setTargetText] = useState("50");

  const model: GrowthModel = useMemo(() => ({ mode, a0, rate: ratePct / 100, period }), [mode, a0, ratePct, period]);
  const b = growthFactor(model);
  const growing = b > 1;
  const flat = b === 1;
  const ch = characteristicTime(model);
  const f = useCallback((t: number) => amountAt(model, t), [model]);

  const target = Number(targetText);
  const targetOk = targetText.trim() !== "" && Number.isFinite(target) && target > 0;
  const tt = targetOk ? timeForTarget(model, target) : NaN;
  const reachable = Number.isFinite(tt) && tt >= 0;

  const xMax = reachable && tt > horizon ? Math.min(400, tt * 1.15) : horizon;
  const yTop = Math.max(a0, f(xMax), reachable ? target : 0) * 1.1;
  const yMax = Math.ceil(yTop / niceNumber(yTop / 6)) * niceNumber(yTop / 6);

  const rows = useMemo(() => {
    const step = niceNumber(xMax / 8);
    const out: number[] = [];
    for (let t = 0; t <= xMax + 1e-9; t += step) out.push(Math.round(t * 1e6) / 1e6);
    return out;
  }, [xMax]);

  const formulaTex = (() => {
    switch (mode) {
      case "rate":
        return `A(t)=${fmt(a0)}\\left(1${ratePct < 0 ? "-" : "+"}${fmt(Math.abs(ratePct) / 100, 4)}\\right)^{t}`;
      case "half-life":
        return `A(t)=${fmt(a0)}\\left(\\dfrac{1}{2}\\right)^{t/${period}}`;
      case "doubling":
        return `A(t)=${fmt(a0)}\\cdot 2^{t/${period}}`;
    }
  })();

  const steps = (() => {
    if (!targetOk) return null;
    const ratio = `\\dfrac{${fmt(target, 4)}}{${fmt(a0)}}`;
    if (mode === "rate") {
      const base = `${fmt(b, 4)}`;
      if (flat) return null;
      return [
        `${fmt(a0)}(${base})^{t}=${fmt(target, 4)}`,
        `(${base})^{t}=${ratio}=${fmt(target / a0, 5)}`,
        `t\\,\\ln(${base})=\\ln(${fmt(target / a0, 5)})`,
        `t=\\dfrac{\\ln(${fmt(target / a0, 5)})}{\\ln(${base})}\\approx ${fmt(tt, 3)}`,
      ];
    }
    const k = mode === "half-life" ? "\\left(\\tfrac{1}{2}\\right)" : "2";
    const lnk = mode === "half-life" ? "\\ln\\left(\\tfrac{1}{2}\\right)" : "\\ln 2";
    return [
      `${fmt(a0)}${k}^{t/${period}}=${fmt(target, 4)}`,
      `${k}^{t/${period}}=${ratio}=${fmt(target / a0, 5)}`,
      `\\dfrac{t}{${period}}\\,${lnk}=\\ln(${fmt(target / a0, 5)})`,
      `t=${period}\\cdot\\dfrac{\\ln(${fmt(target / a0, 5)})}{${lnk}}\\approx ${fmt(tt, 3)}`,
    ];
  })();

  const title = `Graph of ${growing ? "exponential growth" : flat ? "a constant amount" : "exponential decay"} starting at ${a0}. After ${horizon} time units the amount is ${fmt(f(horizon), 2)}.${reachable ? ` The amount reaches ${fmt(target, 2)} at time ${fmt(tt, 2)}.` : ""}`;

  const figure = (
    <Figure>
      <Plot x={[0, xMax]} y={[0, yMax]} aspect={0.62} xLabel="t" yLabel="A" title={title}>
        <FnCurve f={f} tone="accent" samples={240} />
        {reachable && <HLine y={target} tone="muted" label={`A = ${fmt(target, 2)}`} />}
        <PlotPoint x={0} y={a0} tone="secondary" r={4} label={`${fmt(a0)}`} />
        {reachable && tt <= xMax && <PlotPoint x={tt} y={target} tone="success" r={5} label={`t ≈ ${fmt(tt, 2)}`} dx={-6} dy={-12} />}
      </Plot>
    </Figure>
  );

  const controls = (
    <>
      <div className="space-y-1.5">
        <p className="text-[13px] font-medium text-fg">Describe the change by</p>
        <Segmented
          ariaLabel="Model type"
          size="sm"
          value={mode}
          onChange={setMode}
          options={[
            { value: "rate", label: "Percent rate" },
            { value: "half-life", label: "Half-life" },
            { value: "doubling", label: "Doubling time" },
          ]}
        />
      </div>
      <Slider label="Initial amount $A_0$" display={`$${fmt(a0)}$`} value={a0} min={10} max={1000} step={10} onChange={setA0} />
      {mode === "rate" ? (
        <Slider label="Rate per time unit" display={`$${ratePct > 0 ? "+" : ""}${fmt(ratePct, 1)}\\%$`} value={ratePct} min={-30} max={30} step={0.5} onChange={setRatePct} />
      ) : (
        <Slider label={mode === "half-life" ? "Half-life" : "Doubling time"} display={`$${period}$`} value={period} min={1} max={30} step={1} onChange={setPeriod} />
      )}
      <Slider label="Time shown $t$" display={`$${horizon}$`} value={horizon} min={5} max={60} step={1} onChange={setHorizon} />
      <Group title="Solve for time">
        <div className="grid gap-1">
          <label htmlFor={targetId} className="text-[12px] text-muted">
            Target amount
          </label>
          <input
            id={targetId}
            inputMode="decimal"
            value={targetText}
            onChange={(e) => setTargetText(e.target.value)}
            aria-invalid={!targetOk}
            className={cn(inputClass, "h-8 px-2 tabular-nums", !targetOk && "border-danger focus:border-danger focus:ring-danger/25")}
          />
          {!targetOk && <p role="alert" className="text-[12px] text-danger">Enter a positive number.</p>}
        </div>
      </Group>
    </>
  );

  const readout = (
    <Readout label="Growth and decay readout">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone={growing ? "success" : flat ? "neutral" : "warning"}>{growing ? "growth" : flat ? "no change" : "decay"}</Badge>
          <span className="text-fg">
            factor <Tex>{`b=${fmt(b, 5)}`}</Tex>
          </span>
        </div>
        <div className="overflow-x-auto text-fg">
          <Tex>{formulaTex}</Tex>
        </div>
        <div className="overflow-x-auto text-fg">
          <Tex>{`A(t)=${fmt(a0)}\\cdot(${fmt(b, 5)})^{t}`}</Tex>
        </div>
        <MathText inline>
          {`Each time unit the amount changes by $${ratePercent(model) >= 0 ? "+" : ""}${fmt(ratePercent(model), 3)}\\%$.${ch ? ` Equivalent ${ch.kind === "doubling" ? "doubling time" : "half-life"}: $${fmt(ch.value, 3)}$.` : ""}`}
        </MathText>
      </div>
      <div className="space-y-1">
        <p className="text-muted">Amount over time</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px] tabular-nums">
            <caption className="sr-only">Amount at several times</caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="py-1 pr-2 font-medium">
                  t
                </th>
                <th scope="col" className="py-1 text-right font-medium">
                  A(t)
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t} className="border-t border-border text-fg">
                  <td className="py-1 pr-2">{t}</td>
                  <td className="py-1 text-right">{fmtBig(f(t), 2).replace(/\{,\}/g, ",")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-muted">When does the amount reach {targetOk ? fmt(target, 4) : "the target"}?</p>
        {steps && reachable ? (
          <div className="space-y-1 overflow-x-auto text-fg">
            {steps.map((s, i) => (
              <div key={i}>
                <Tex>{s}</Tex>
              </div>
            ))}
          </div>
        ) : targetOk ? (
          <p className="text-fg">
            {flat
              ? "The amount never changes, so it never reaches a different target."
              : growing && target < a0
                ? "A growing amount never drops down to that target."
                : !growing && target > a0
                  ? "A decaying amount never climbs up to that target."
                  : "No solution."}
          </p>
        ) : (
          <p className="text-muted">Enter a target amount to solve for the time.</p>
        )}
      </div>
    </Readout>
  );

  return <VizLayout figure={figure} controls={controls} readout={readout} />;
}
