/**
 * u3.growth-decay: y = init(1 ± r)^t, doubling / half-life models
 * y = init(1/2)^(t/h). Teacher's formula strip: "Increasing/Decreasing
 * y = init(1 ± r)^t" and "Half life y = init(1/2)^(x/halflife)".
 */
import { evaluate, parseExpression } from "../../validate/parse";
import type { Distractor, QuestionTemplate } from "../../types";
import { cleanDistractors, mcq, roundTo, usd, fixed , aAnCap } from "./util";

const money = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const factor = (rPct: number, sign: 1 | -1) => (100 + sign * rPct) / 100;

/* ---------------------------------------------------------------- write the model */

type ModelKind = "growth" | "decay" | "doubling" | "half-life" | "k-years" | "continuous";

export const growthWriteModel: QuestionTemplate = {
  id: "u3.growth-decay.write-model",
  skillId: "u3.growth-decay",
  title: "Write an exponential model",
  difficulties: [1, 2, 3],
  formats: ["expression", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const kind: ModelKind =
      difficulty === 1 ? rng.pick(["growth", "decay"] as const) : difficulty === 2 ? rng.pick(["doubling", "half-life", "growth", "decay"] as const) : rng.pick(["k-years", "half-life", "doubling", "continuous"] as const);
    const rPct = rng.int(2, 18);
    const h = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
    const k = rng.pick([2, 3, 4, 5]);
    let story = "";
    let expr = "";
    let tex = "";
    const dist: Distractor[] = [];
    let init = 0;
    let tUnit = "years";
    let name = "";
    let xp = 0;
    switch (kind) {
      case "growth": {
        init = rng.int(2, 60) * 50;
        name = rng.pick(["P", "N", "V"]);
        story = `A town has ${init.toLocaleString("en-US")} residents and its population grows by ${rPct}% each year.`;
        const f = factor(rPct, 1);
        expr = `${init}*(${f})^t`;
        tex = `${init}\\left(${f}\\right)^{t}`;
        xp = f;
        dist.push(
          { value: `${init}*(${factor(rPct, -1)})^t`, misconception: "sign-error", feedback: "Growth uses $1 + r$, not $1 - r$." },
          { value: `${init}*(${rPct / 100})^t`, misconception: "formula-confusion", feedback: `The growth factor is $1 + ${rPct / 100}$, not just ${rPct / 100}.` },
          { value: `${init}*(1+${rPct})^t`, misconception: "arithmetic", feedback: `Write ${rPct}% as the decimal ${rPct / 100}.` },
          { value: `${init}*(1+${rPct / 100}*t)`, misconception: "formula-confusion", feedback: "Repeated percent growth multiplies by the factor each year: it is exponential, not linear." },
        );
        break;
      }
      case "decay": {
        init = rng.int(4, 60) * 500;
        name = "V";
        story = `A new car is worth ${usd(init, 0)} and loses ${rPct}% of its value each year.`;
        const f = factor(rPct, -1);
        expr = `${init}*(${f})^t`;
        tex = `${init}\\left(${f}\\right)^{t}`;
        xp = f;
        dist.push(
          { value: `${init}*(${factor(rPct, 1)})^t`, misconception: "sign-error", feedback: "Depreciation uses $1 - r$, not $1 + r$." },
          { value: `${init}*(${rPct / 100})^t`, misconception: "formula-confusion", feedback: `The factor is $1 - ${rPct / 100}$ = ${f}. Don't use ${rPct / 100} alone.` },
          { value: `${init}*(1-${rPct})^t`, misconception: "arithmetic", feedback: `Write ${rPct}% as the decimal ${rPct / 100}.` },
          { value: `${init}-${init * rPct / 100}*t`, misconception: "formula-confusion", feedback: "Losing a percent of the CURRENT value each year is exponential decay, not a straight line." },
        );
        break;
      }
      case "doubling": {
        init = rng.int(2, 40) * 25;
        tUnit = "hours";
        name = "N";
        story = `A bacteria culture starts with ${init} cells and doubles every ${h} hours.`;
        expr = `${init}*2^(t/${h})`;
        tex = `${init}\\cdot 2^{t/${h}}`;
        dist.push(
          { value: `${init}*2^(${h}*t)`, misconception: "exponent-rules", feedback: `The time $t$ is divided by the doubling time: exponent $\\frac{t}{${h}}$.` },
          { value: `${init}*2^t`, misconception: "exponent-rules", feedback: `That doubles every 1 hour. It doubles every ${h} hours, so the exponent is $\\frac{t}{${h}}$.` },
          { value: `${init}*(1/2)^(t/${h})`, misconception: "sign-error", feedback: "Doubling is growth: the base is 2, not $\\frac12$." },
          { value: `${init}*(2*t/${h})`, misconception: "formula-confusion", feedback: "This is linear. Doubling repeatedly is exponential." },
        );
        break;
      }
      case "half-life": {
        init = rng.int(4, 90) * 10;
        tUnit = "days";
        name = "A";
        story = `${aAnCap(init)} ${init}-gram sample of an isotope has a half-life of ${h} days.`;
        expr = `${init}*(1/2)^(t/${h})`;
        tex = `${init}\\left(\\tfrac12\\right)^{t/${h}}`;
        dist.push(
          { value: `${init}*(1/2)^(${h}*t)`, misconception: "exponent-rules", feedback: `Half-life goes in the DENOMINATOR of the exponent: $\\frac{t}{${h}}$.` },
          { value: `${init}*(1/2)^(${h}/t)`, misconception: "exponent-rules", feedback: "The exponent is time divided by half-life: $\\frac{t}{h}$." },
          { value: `${init}*(1/2)^t`, misconception: "exponent-rules", feedback: `That halves every day. It halves every ${h} days.` },
          { value: `${init}*2^(t/${h})`, misconception: "sign-error", feedback: "Decay by half uses the base $\\frac12$, not 2." },
        );
        break;
      }
      case "k-years": {
        init = rng.int(2, 40) * 100;
        const rr = rng.pick([10, 20, 25, 50, 15, 30]);
        const grow = rng.chance(0.55);
        name = "P";
        const f = factor(rr, grow ? 1 : -1);
        story = `A ${grow ? "population" : "pollutant level"} of ${init.toLocaleString("en-US")} ${grow ? "fish" : "units"} ${grow ? "grows" : "decreases"} by ${rr}% every ${k} years.`;
        expr = `${init}*(${f})^(t/${k})`;
        tex = `${init}\\left(${f}\\right)^{t/${k}}`;
        dist.push(
          { value: `${init}*(${f})^t`, misconception: "exponent-rules", feedback: `The ${rr}% change happens every ${k} years, so the exponent is $\\frac{t}{${k}}$.` },
          { value: `${init}*(${f})^(${k}*t)`, misconception: "exponent-rules", feedback: `Divide $t$ by ${k} (the number of years per change), do not multiply.` },
          { value: `${init}*(${factor(rr, grow ? -1 : 1)})^(t/${k})`, misconception: "sign-error", feedback: grow ? "Growth uses $1 + r$." : "Decrease uses $1 - r$." },
        );
        break;
      }
      case "continuous": {
        init = rng.int(2, 40) * 100;
        name = "P";
        story = `A population of ${init.toLocaleString("en-US")} animals grows continuously at ${rPct}% per year.`;
        expr = `${init}*e^(${rPct / 100}*t)`;
        tex = `${init}e^{${rPct / 100}t}`;
        dist.push(
          { value: `${init}*(1+${rPct / 100})^t`, misconception: "formula-confusion", feedback: "Continuous growth uses the base $e$: $Pe^{rt}$." },
          { value: `${init}*e^(${rPct}*t)`, misconception: "arithmetic", feedback: `Use the rate as a decimal: ${rPct / 100}.` },
          { value: `${init}*e^(${rPct / 100}/t)`, misconception: "exponent-rules", feedback: "The exponent is the product $rt$." },
        );
        break;
      }
    }
    const spec = { kind: "expression" as const, expr, variables: ["t"], sample: { min: 0, max: 6 }, labels: [`${name}(t)`, "y", "f(t)"], display: `${name}(t) = ${tex}` };
    const hintByKind: Record<ModelKind, string> = {
      growth: "Percent growth multiplies by $1 + r$ every period, with $r$ as a decimal.",
      decay: "Percent decrease multiplies by $1 - r$ every period, with $r$ as a decimal.",
      doubling: "Each doubling period multiplies by 2. How many periods have passed after $t$ hours?",
      "half-life": "Each half-life multiplies by $\\frac12$. How many half-lives have passed after $t$ days?",
      "k-years": "The factor $1 \\pm r$ is applied once per $k$ years, so the exponent counts how many $k$-year periods have passed.",
      continuous: "Continuous growth uses $Pe^{rt}$ with $r$ as a decimal.",
    };
    return {
      prompt: `${story}\n\nWrite a function $${name}(t)$ for the ${kind === "growth" ? "population" : kind === "decay" ? "value" : kind === "doubling" ? "number of cells" : kind === "half-life" ? "amount remaining" : kind === "k-years" ? "amount" : "population"} after $t$ ${tUnit === "years" ? "years" : tUnit}.`,
      answer: spec,
      answerDisplay: `${name}(t) = ${tex}`,
      inputHint: "Type like 500*(1.04)^t or 80*2^(t/5)",
      hints: [
        "A starting amount times a repeated factor: $y = \\text{init}\\cdot(\\text{factor})^{\\text{number of periods}}$.",
        hintByKind[kind],
        `The starting amount is ${init}. Put the factor and the exponent together.`,
      ],
      solution: [
        { text: "Identify the starting amount (initial value).", math: `\\text{init} = ${init}` },
        { text: "Find the factor applied each period and how many periods fit in $t$.", math: kind === "doubling" ? `\\text{factor}=2,\\ \\text{periods}=\\frac{t}{${h}}` : kind === "half-life" ? `\\text{factor}=\\tfrac12,\\ \\text{periods}=\\frac{t}{${h}}` : kind === "k-years" ? `\\text{periods}=\\frac{t}{${k}}` : kind === "continuous" ? `\\text{rate}=${rPct / 100}` : `\\text{factor}=${xp}` },
        { text: "Combine.", math: `${name}(t) = ${tex}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["sign-error", "exponent-rules", "formula-confusion"],
      params: { kind, init, rPct, h, k, expr },
    };
  },
  verify(q) {
    const p = q.params as { kind: ModelKind; init: number; rPct: number; h: number; k: number; expr: string };
    if (q.answer.kind !== "expression") return ["expected expression"];
    // independent: compute the value after 3 periods by repeated multiplication
    const y = (t: number): number => {
      switch (p.kind) {
        case "growth":
          return p.init * (1 + p.rPct / 100) ** t;
        case "decay":
          return p.init * (1 - p.rPct / 100) ** t;
        case "doubling":
          return p.init * 2 ** (t / p.h);
        case "half-life":
          return p.init * 0.5 ** (t / p.h);
        case "continuous":
          return p.init * Math.exp((p.rPct / 100) * t);
        default: {
          const m = /\*\(([0-9.]+)\)\^\(t\/(\d+)\)/.exec(p.expr);
          return p.init * Number(m![1]) ** (t / Number(m![2]));
        }
      }
    };
    // compare the answer expression with the independently computed model
    const parsed = parseExpression(q.answer.expr, ["t"]);
    for (const t of [0, 1, 2.5, 6]) {
      const a = evaluate(parsed, { t });
      if (typeof a !== "number" || Math.abs(a - y(t)) > 1e-9 * Math.max(1, Math.abs(a))) return [`t=${t}: ${String(a)} vs ${y(t)}`];
    }
    return [];
  },
};

/* ---------------------------------------------------------------- evaluate the model */

export const growthEvaluate: QuestionTemplate = {
  id: "u3.growth-decay.evaluate",
  skillId: "u3.growth-decay",
  title: "Use a growth or decay model",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 80,
  generate({ rng, difficulty }) {
    if (difficulty === 1) {
      const init = rng.int(2, 60) * 100;
      const r = rng.int(2, 9);
      const t = rng.int(2, 8);
      const v = init * (1 + r / 100) ** t;
      const spec = { kind: "numeric" as const, value: v, places: 0, tolerance: 0.5, display: `${Math.round(v).toLocaleString("en-US")}` };
      const dist: Distractor[] = [
        { value: String(Math.round(init * (1 - r / 100) ** t)), misconception: "sign-error", feedback: "This is growth: multiply by $1 + r$." },
        { value: String(Math.round(init * (1 + (r / 100) * t))), misconception: "formula-confusion", feedback: "Percent growth compounds: use an exponent, not $1 + rt$." },
        { value: String(Math.round(init * (1 + r) ** t)), misconception: "arithmetic", feedback: `Write ${r}% as ${r / 100}.` },
      ];
      return {
        prompt: `A town's population is ${init.toLocaleString("en-US")} and grows by ${r}% per year. Using $P(t) = ${init}(${1 + r / 100})^{t}$, find the population after ${t} years. Round to the nearest whole number.`,
        answer: spec,
        answerDisplay: `P(${t}) \\approx ${Math.round(v).toLocaleString("en-US")}`,
        calculator: "required",
        inputHint: "A whole number",
        hints: ["Substitute $t$ into the model.", `Raise ${1 + r / 100} to the power ${t} first (exponents before multiplication).`, "Round only at the end."],
        solution: [
          { text: "Substitute the time into the model.", math: `P(${t}) = ${init}(${1 + r / 100})^{${t}}` },
          { text: "Evaluate the power, then multiply.", math: `\\approx ${init}\\cdot ${roundTo((1 + r / 100) ** t, 5)}` },
          { text: "Round to a whole number.", math: `\\approx ${Math.round(v).toLocaleString("en-US")}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["sign-error", "formula-confusion"],
        params: { model: "growth", init, r, t, ans: v },
      };
    }
    if (difficulty === 2) {
      const init = rng.int(8, 80) * 500;
      const r = rng.int(6, 22);
      const t = rng.int(3, 12);
      const v = init * (1 - r / 100) ** t;
      const rounded = roundTo(v, 2);
      const spec = { kind: "numeric" as const, value: v, places: 2, unit: "$", display: `\\$${money(rounded)}` };
      const dist: Distractor[] = [
        { value: String(roundTo(init * (1 + r / 100) ** t, 2)), misconception: "sign-error", feedback: "Depreciation uses $1 - r$ (a factor LESS than 1)." },
        { value: String(roundTo(init * (r / 100) ** t, 2)), misconception: "formula-confusion", feedback: `The factor is $1 - ${r / 100} = ${1 - r / 100}$.` },
        { value: String(roundTo(init * (1 - r) ** t, 2)), misconception: "arithmetic", feedback: `Use ${r / 100}, not ${r}, for ${r}%.` },
        { value: String(roundTo(init - init * (r / 100) * t, 2)), misconception: "formula-confusion", feedback: "Losing a percent of the current value each year is exponential, not linear." },
      ];
      return {
        prompt: `A used car is worth ${usd(init, 0)} and depreciates ${r}% per year. What is its value after ${t} years? Use $y = \\text{init}(1-r)^{t}$ and round to the nearest cent.`,
        answer: spec,
        answerDisplay: `y \\approx \\$${money(rounded)}`,
        calculator: "required",
        inputHint: "Dollars and cents",
        hints: [
          "Depreciation means the percent is subtracted: the base is $1 - r$.",
          `Convert ${r}% to ${r / 100}, so the factor is ${roundTo(1 - r / 100, 4)}.`,
          `Evaluate ${init}(${roundTo(1 - r / 100, 4)})^{${t}} and round at the end.`,
        ],
        solution: [
          { text: "Write the decay model.", math: `y = ${init}(1-${r / 100})^{t} = ${init}(${roundTo(1 - r / 100, 4)})^{t}` },
          { text: `Substitute $t=${t}$.`, math: `y = ${init}(${roundTo(1 - r / 100, 4)})^{${t}}` },
          { text: "Evaluate and round to the cent.", math: `y \\approx \\$${money(rounded)}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["sign-error", "formula-confusion"],
        params: { model: "decay", init, r, t, ans: v },
      };
    }
    if (difficulty === 3) {
      const init = rng.int(3, 90);
      const h = rng.pick([2, 3, 5, 8, 12, 14, 53]);
      const t = h * rng.pick([0.5, 1.5, 2.5, 3.5]) + (rng.chance(0.5) ? 0 : rng.int(1, 3));
      const v = init * 0.5 ** (t / h);
      const rounded = fixed(v, 2);
      const spec = { kind: "numeric" as const, value: v, places: 2, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo(init * 0.5 ** (t * h), 2)), misconception: "exponent-rules", feedback: "Divide the time by the half-life: exponent $\\frac{t}{h}$." },
        { value: String(roundTo(init * 0.5 ** (h / t), 2)), misconception: "exponent-rules", feedback: "The exponent is $\\frac{t}{h}$ (time over half-life), not $\\frac{h}{t}$." },
        { value: String(roundTo(init * 2 ** (t / h), 2)), misconception: "sign-error", feedback: "Decay by half uses the base $\\frac12$." },
        { value: String(roundTo(init - v, 2)), misconception: "concept-misread", feedback: "That is the amount that has decayed. The question asks how much REMAINS." },
      ];
      return {
        prompt: `${aAnCap(init)} ${init}-gram sample of a radioactive isotope has a half-life of ${h} days. Using $y = \\text{init}\\left(\\tfrac12\\right)^{x/\\text{half-life}}$, how many grams remain after ${t} days? Round to the nearest hundredth.`,
        answer: spec,
        answerDisplay: `y \\approx ${rounded}\\text{ g}`,
        calculator: "required",
        inputHint: "Grams, 2 decimal places",
        hints: ["Write the model with the given initial amount and half-life.", `The exponent is $\\frac{${t}}{${h}}$ (days divided by half-life).`, "Compute the exponent as a decimal first, then evaluate the power."],
        solution: [
          { text: "Write the half-life model.", math: `y = ${init}\\left(\\tfrac12\\right)^{x/${h}}` },
          { text: `Substitute $x=${t}$.`, math: `y = ${init}\\left(\\tfrac12\\right)^{${t}/${h}} = ${init}\\left(\\tfrac12\\right)^{${roundTo(t / h, 4)}}` },
          { text: "Evaluate and round.", math: `y \\approx ${rounded}\\text{ g}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["exponent-rules", "sign-error"],
        params: { model: "half-life", init, h, t, ans: v },
      };
    }
    const init = rng.int(2, 40) * 100;
    const kk = rng.pick([3, 4, 6, 8, 12]);
    const rr = rng.pick([20, 25, 30, 40, 50]);
    const t = kk * rng.int(2, 5) + rng.int(1, kk - 1);
    const v = init * (1 + rr / 100) ** (t / kk);
    const spec = { kind: "numeric" as const, value: v, places: 0, tolerance: 0.5, display: `${Math.round(v).toLocaleString("en-US")}` };
    const dist: Distractor[] = [
      { value: String(Math.round(init * (1 + rr / 100) ** t)), misconception: "exponent-rules", feedback: `The ${rr}% increase happens every ${kk} years, so the exponent is $\\frac{t}{${kk}}$.` },
      { value: String(Math.round(init * (1 + rr / 100) ** (t * kk))), misconception: "exponent-rules", feedback: `Divide by ${kk}; do not multiply.` },
      { value: String(Math.round(init * (1 - rr / 100) ** (t / kk))), misconception: "sign-error", feedback: "This is growth, so use $1 + r$." },
    ];
    return {
      prompt: `A rabbit population of ${init.toLocaleString("en-US")} grows by ${rr}% every ${kk} years. Write $P(t) = ${init}(${1 + rr / 100})^{t/${kk}}$ and find the population after ${t} years. Round to the nearest whole number.`,
      answer: spec,
      answerDisplay: `P(${t}) \\approx ${Math.round(v).toLocaleString("en-US")}`,
      calculator: "required",
      inputHint: "A whole number",
      hints: [`The exponent counts ${kk}-year periods: $\\frac{${t}}{${kk}}$.`, "Compute the exponent as a decimal, then raise the growth factor to it.", "Multiply by the starting population and round at the end."],
      solution: [
        { text: "Substitute the time.", math: `P(${t}) = ${init}(${1 + rr / 100})^{${t}/${kk}}` },
        { text: "Evaluate the exponent and the power with full precision.", math: `= ${init}(${1 + rr / 100})^{${roundTo(t / kk, 4)}} \\approx ${init}\\cdot ${roundTo((1 + rr / 100) ** (t / kk), 5)}` },
        { text: "Round to the nearest whole number.", math: `\\approx ${Math.round(v).toLocaleString("en-US")}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["exponent-rules", "sign-error"],
      params: { model: "k-years", init, kk, rr, t, ans: v },
    };
  },
  verify(q) {
    const p = q.params as { model: string; init: number; r?: number; t: number; h?: number; kk?: number; rr?: number; ans: number };
    let want: number;
    if (p.model === "growth") want = p.init * Math.exp(p.t * Math.log(1 + p.r! / 100));
    else if (p.model === "decay") want = p.init * Math.exp(p.t * Math.log(1 - p.r! / 100));
    else if (p.model === "half-life") want = p.init * Math.exp(-(p.t / p.h!) * Math.LN2);
    else want = p.init * Math.exp((p.t / p.kk!) * Math.log(1 + p.rr! / 100));
    return Math.abs(want - p.ans) < 1e-7 * Math.max(1, want) ? [] : [`recomputed ${want} vs ${p.ans}`];
  },
};

/* ---------------------------------------------------------------- read a model */

export const growthReadModel: QuestionTemplate = {
  id: "u3.growth-decay.read-model",
  skillId: "u3.growth-decay",
  title: "Interpret an exponential model",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 45,
  generate({ rng, difficulty }) {
    const init = rng.int(2, 60) * 10;
    if (difficulty === 1) {
      const grow = rng.chance(0.5);
      const rPct = rng.pick([3.5, 4, 6, 7.5, 12, 8, 2.5, 15]);
      const b = roundTo(grow ? 1 + rPct / 100 : 1 - rPct / 100, 4);
      const rs = `${rPct}`;
      const correct = `${grow ? "Grows" : "Decays"} by ${rs}% each period`;
      const wrongs = [
        { label: `${grow ? "Grows" : "Decays"} by ${roundTo(b * 100, 2)}% each period`, misconception: "concept-misread" as const, feedback: `${b} is the FACTOR (${roundTo(b * 100, 2)}% of the previous amount), not the percent change.` },
        { label: `${grow ? "Decays" : "Grows"} by ${rs}% each period`, misconception: "sign-error" as const, feedback: `A base ${grow ? "greater" : "less"} than 1 means ${grow ? "growth" : "decay"}.` },
        { label: `${grow ? "Grows" : "Decays"} by ${roundTo(Math.abs(b - 1) * 10, 2)}% each period`, misconception: "arithmetic" as const, feedback: "Subtract 1 from the base and convert the decimal to a percent (multiply by 100)." },
        { label: `${grow ? "Grows" : "Decays"} by ${rs} units each period`, misconception: "formula-confusion" as const, feedback: "Exponential change is a PERCENT of the current amount, not a fixed number of units." },
      ];
      const { options, correct: cid } = mcq(rng, correct, wrongs);
      return {
        prompt: `The model $y = ${init}(${b})^{t}$ describes a quantity, where $t$ is time in periods. Which statement is true?`,
        answer: { kind: "choice", options, correct: cid, display: correct },
        answerDisplay: `\\text{${correct.replace(/%/g, "\\%")}}\\quad (${b} = 1 ${grow ? "+" : "-"} ${roundTo(rPct / 100, 4)})`,
        hints: ["Compare the base with 1: above 1 is growth, below 1 is decay.", "Write the base as $1 \\pm r$.", `$${b} = 1 ${grow ? "+" : "-"} ${roundTo(Math.abs(b - 1), 4)}$, so $r = ${roundTo(Math.abs(b - 1), 4)} = ${rs}\\%$.`],
        solution: [
          { text: "In $y = \\text{init}(1 \\pm r)^t$ the base tells the story.", math: `${b} = 1 ${grow ? "+" : "-"} ${roundTo(Math.abs(b - 1), 4)}` },
          { text: `The base is ${grow ? "greater" : "less"} than 1, so the quantity ${grow ? "grows" : "decays"}, and $r = ${rs}\\%$.` },
        ],
        misconceptions: ["concept-misread", "sign-error"],
        params: { init, b, grow, rPct },
      };
    }
    if (difficulty === 2) {
      const h = rng.pick([2, 3, 5, 6, 10, 12, 20]);
      const correct = `The amount halves every ${h} units of time`;
      const wrongs = [
        { label: `The amount doubles every ${h} units of time`, misconception: "sign-error" as const, feedback: "A base of $\\frac12$ means the amount is cut in half, not doubled." },
        { label: `The amount halves every ${roundTo(1 / h, 3)} units of time`, misconception: "exponent-rules" as const, feedback: `The exponent $\\frac{t}{${h}}$ reaches 1 when $t=${h}$.` },
        { label: "The amount halves every 1 unit of time", misconception: "exponent-rules" as const, feedback: `The divisor ${h} in the exponent is the half-life.` },
        { label: `The amount loses ${h}% each unit of time`, misconception: "concept-misread" as const, feedback: `${h} is a length of time (the half-life), not a percent.` },
      ];
      const { options, correct: cid } = mcq(rng, correct, wrongs);
      return {
        prompt: `A quantity is modeled by $y = ${init}\\left(\\tfrac12\\right)^{t/${h}}$. Which statement describes it?`,
        answer: { kind: "choice", options, correct: cid, display: correct },
        answerDisplay: `\\text{halves every ${h}}`,
        hints: ["The base $\\frac12$ means 'cut in half'.", "The exponent $\\frac{t}{h}$ counts how many half-lives have passed.", `The exponent equals 1 when $t = ${h}$.`],
        solution: [
          { text: "In $y = \\text{init}\\left(\\frac12\\right)^{t/h}$ the denominator $h$ is the half-life.", math: `h = ${h}` },
          { text: `So the amount is multiplied by $\\tfrac12$ every ${h} time units.` },
        ],
        misconceptions: ["exponent-rules", "sign-error"],
        params: { init, h },
      };
    }
    const kk = rng.pick([2, 3, 4, 5, 6]);
    const rPct = rng.pick([10, 20, 25, 30, 40, 50]);
    const grow = rng.chance(0.6);
    const b = roundTo(grow ? 1 + rPct / 100 : 1 - rPct / 100, 3);
    const correct = `${grow ? "Increases" : "Decreases"} by ${rPct}% every ${kk} years`;
    const wrongs = [
      { label: `${grow ? "Increases" : "Decreases"} by ${rPct}% every year`, misconception: "exponent-rules" as const, feedback: `The exponent $\\frac{t}{${kk}}$ means the factor is applied once per ${kk} years.` },
      { label: `${grow ? "Increases" : "Decreases"} by ${roundTo(rPct / kk, 2)}% every year`, misconception: "formula-confusion" as const, feedback: "Percent change compounds; you cannot spread it evenly by dividing the percent." },
      { label: `${grow ? "Increases" : "Decreases"} by ${roundTo(b * 100, 1)}% every ${kk} years`, misconception: "concept-misread" as const, feedback: `${b} is the factor, not the percent change.` },
      { label: `${grow ? "Decreases" : "Increases"} by ${rPct}% every ${kk} years`, misconception: "sign-error" as const, feedback: `A base ${grow ? "above" : "below"} 1 means ${grow ? "growth" : "decay"}.` },
    ];
    const { options, correct: cid } = mcq(rng, correct, wrongs);
    return {
      prompt: `A model is given by $y = ${init}(${b})^{t/${kk}}$ with $t$ in years. Which statement describes it?`,
      answer: { kind: "choice", options, correct: cid, display: correct },
      answerDisplay: `\\text{${correct.replace(/%/g, "\\%")}}`,
      hints: ["Look at the base: is it above or below 1?", "Write the base as $1 \\pm r$ to find the percent.", `The exponent $\\frac{t}{${kk}}$ tells how often the factor is applied.`],
      solution: [
        { text: "Read the percent from the base.", math: `${b} = 1 ${grow ? "+" : "-"} ${roundTo(Math.abs(b - 1), 3)}\\ \\Rightarrow\\ r = ${rPct}\\%` },
        { text: `The exponent $\\frac{t}{${kk}}$ reaches 1 every ${kk} years, so the ${rPct}% change happens once per ${kk} years.` },
      ],
      misconceptions: ["exponent-rules", "concept-misread"],
      params: { init, kk, rPct, grow },
    };
  },
  verify(q) {
    const p = q.params as { b?: number; grow?: boolean; rPct?: number };
    if (p.b !== undefined && p.grow !== undefined && (p.b > 1) !== p.grow) return ["base does not match growth/decay"];
    return [];
  },
};
