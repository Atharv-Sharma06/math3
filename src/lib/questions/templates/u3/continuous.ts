/**
 * u3.continuous-growth: A = P·e^(rt), doubling/tripling time with ln,
 * comparing compounding frequencies, choosing the right model, and fitting
 * k from two data points (population challenge problem).
 */
import type { Distractor, QuestionTemplate } from "../../types";
import { cleanDistractors, mcq, pct, roundTo, usd, fixed } from "./util";

const FREQ: Record<number, string> = { 1: "annually", 2: "semiannually", 4: "quarterly", 12: "monthly", 52: "weekly", 365: "daily" };
const dec = (r: number) => `${Math.round(r * 1e6) / 1e6}`;
const money = (v: number) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------------------------------------------------------------- amount */

export const continuousAmount: QuestionTemplate = {
  id: "u3.continuous-growth.amount",
  skillId: "u3.continuous-growth",
  title: "Continuous compounding balance",
  difficulties: [1, 2, 3],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const P = rng.int(2, 40) * (difficulty === 3 ? 250 : 500);
    const r = difficulty === 1 ? rng.int(3, 8) / 100 : rng.int(5, 16) / 200;
    const t = difficulty === 1 ? rng.int(2, 10) : rng.int(5, 20);
    const cont = P * Math.exp(r * t);
    if (difficulty < 3) {
      const rounded = roundTo(cont, 2);
      const spec = { kind: "numeric" as const, value: cont, places: 2, unit: "$", display: `\\$${money(rounded)}` };
      const dist: Distractor[] = [
        { value: String(roundTo(P * (1 + r) ** t, 2)), misconception: "formula-confusion", feedback: "That is annual compounding. Continuous compounding uses $A = Pe^{rt}$." },
        { value: String(roundTo(P * Math.exp(r) * t, 2)), misconception: "order-of-operations", feedback: "The exponent is the PRODUCT $rt$: $e^{rt}$, not $e^{r}\\cdot t$." },
        { value: String(roundTo(P * Math.exp(r * t) - P, 2)), misconception: "concept-misread", feedback: "That is only the INTEREST earned. The balance includes the principal." },
      ];
      return {
        prompt: `${usd(P, 0)} is deposited in an account paying ${pct(r)}% annual interest, compounded continuously. What is the balance after ${t} years?\n\nRound to the nearest cent.`,
        answer: spec,
        answerDisplay: `A \\approx \\$${money(rounded)}`,
        calculator: "required",
        inputHint: "Dollars and cents",
        hints: [
          "Continuous compounding uses a different formula from $A = P(1+r/n)^{nt}$.",
          "Use $A = Pe^{rt}$ with $r$ as a decimal.",
          `Compute the exponent $rt = ${dec(r)}\\cdot ${t}$ first, then use the $e^{x}$ key.`,
        ],
        solution: [
          { text: "Choose the continuous-compounding formula and list the values.", math: `A = Pe^{rt},\\quad P=${P},\\ r=${dec(r)},\\ t=${t}` },
          { text: "Substitute.", math: `A = ${P}\\,e^{${dec(r)}\\cdot ${t}} = ${P}\\,e^{${roundTo(r * t, 6)}}` },
          { text: "Evaluate and round to the cent.", math: `A \\approx \\$${money(rounded)}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["formula-confusion", "order-of-operations"],
        params: { P, r, t, mode: "amount", ans: cont },
      };
    }
    const n = rng.pick([4, 12, 365]);
    const disc = P * (1 + r / n) ** (n * t);
    const diff = cont - disc;
    const spec = { kind: "numeric" as const, value: diff, tolerance: 0.011, unit: "$", display: `\\$${money(roundTo(diff, 2))}` };
    const dist: Distractor[] = [
      { value: String(roundTo(cont, 2)), misconception: "concept-misread", feedback: "That is the continuous balance. The question asks how much MORE it earns than the other account." },
      { value: String(roundTo(-diff, 2)), misconception: "sign-error", feedback: "Continuous compounding earns more, so subtract (continuous) − (discrete)." },
      { value: String(roundTo(P * (1 + r) ** t - disc, 2)), misconception: "formula-confusion", feedback: "Continuous compounding uses $Pe^{rt}$, not $P(1+r)^t$." },
    ];
    return {
      prompt: `Two accounts each start with ${usd(P, 0)} and pay ${pct(r)}% annual interest. Account A compounds ${FREQ[n]}; Account B compounds continuously. How much more is in Account B than in Account A after ${t} years?\n\nRound to the nearest cent.`,
      answer: spec,
      answerDisplay: `B - A \\approx \\$${money(roundTo(diff, 2))}`,
      calculator: "required",
      inputHint: "Dollars and cents",
      hints: [
        "Compute each balance with its own formula.",
        `Account A: $P\\left(1+\\frac{r}{${n}}\\right)^{${n}t}$. Account B: $Pe^{rt}$.`,
        "Keep full precision in both balances and subtract at the end.",
      ],
      solution: [
        { text: `Account A (compounded ${FREQ[n]}).`, math: `A = ${P}\\left(1+\\frac{${dec(r)}}{${n}}\\right)^{${n * t}} \\approx ${money(disc)}` },
        { text: "Account B (continuous).", math: `B = ${P}e^{${dec(r)}\\cdot ${t}} \\approx ${money(cont)}` },
        { text: "Subtract.", math: `B - A \\approx \\$${money(roundTo(diff, 2))}` },
        { text: "More frequent compounding earns more, but the gain from continuous compounding is small." },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["formula-confusion", "sign-error"],
      params: { P, r, t, n, mode: "compare", ans: diff },
    };
  },
  verify(q) {
    const p = q.params as { P: number; r: number; t: number; n?: number; mode: string; ans: number };
    const cont = p.P * Math.exp(p.r * p.t);
    if (p.mode === "amount") return Math.abs(cont - p.ans) < 1e-6 * cont ? [] : ["amount mismatch"];
    // independent check: e^{rt} as the limit of ever more frequent compounding
    let bal = p.P;
    const N = 1_000_000;
    for (let i = 0; i < N; i++) bal *= 1 + (p.r * p.t) / N;
    const disc = p.P * (1 + p.r / p.n!) ** (p.n! * p.t);
    const probs: string[] = [];
    if (Math.abs(bal - cont) > 1e-5 * cont) probs.push("e^{rt} limit mismatch");
    if (Math.abs(cont - disc - p.ans) > 1e-6) probs.push("difference mismatch");
    return probs;
  },
};

/* ---------------------------------------------------------------- doubling time */

export const continuousTime: QuestionTemplate = {
  id: "u3.continuous-growth.doubling-time",
  skillId: "u3.continuous-growth",
  title: "Doubling and tripling time (continuous)",
  difficulties: [2, 3, 4],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const r = rng.int(8, 36) / 400;
    let mult: number;
    let P: number;
    let target: number;
    let phrase: string;
    if (difficulty === 2) {
      mult = 2;
      P = rng.int(2, 30) * 500;
      target = 2 * P;
      phrase = "double";
    } else if (difficulty === 3) {
      mult = rng.pick([3, 4, 5]);
      P = rng.int(2, 30) * 500;
      target = mult * P;
      phrase = mult === 3 ? "triple" : `grow to ${mult} times its starting value`;
    } else {
      P = rng.int(4, 40) * 250;
      target = Math.round((P * rng.pick([1.5, 2.4, 3.2, 4.5, 6])) / 100) * 100;
      mult = target / P;
      phrase = `reach ${usd(target, 0)}`;
    }
    const t = Math.log(mult) / r;
    const rounded = fixed(t, 2);
    const spec = { kind: "numeric" as const, value: t, places: 2, display: `${rounded}` };
    const dist: Distractor[] = [
      { value: String(roundTo(Math.log10(mult) / r, 2)), misconception: "concept-misread", feedback: "Because the base is $e$, use the NATURAL log ($\\ln$), not $\\log$." },
      { value: String(roundTo(Math.log(mult) * r, 2)), misconception: "order-of-operations", feedback: "Divide by $r$ (the exponent is $rt$), do not multiply." },
      { value: String(roundTo(mult / r, 2)), misconception: "formula-confusion", feedback: "You must take the log of the growth multiple, not use the multiple itself." },
      { value: String(roundTo(Math.log(mult) / (r * 100), 2)), misconception: "arithmetic", feedback: "Use $r$ as a decimal." },
    ];
    return {
      prompt: `An account pays ${pct(r)}% annual interest, compounded continuously. How many years will it take for ${difficulty === 4 ? `a deposit of ${usd(P, 0)} to ${phrase}` : `a deposit to ${phrase}`}?\n\nRound to two decimal places.`,
      answer: spec,
      answerDisplay: `t \\approx ${rounded}\\text{ years}`,
      calculator: "required",
      inputHint: "Years, 2 decimal places",
      hints: [
        difficulty === 4 ? "Set $Pe^{rt}$ equal to the target and divide by $P$." : "The principal does not matter: set $A$ equal to the multiple of $P$ and divide by $P$.",
        "Take the natural log of both sides: $\\ln\\left(e^{rt}\\right) = rt$.",
        "Divide by $r$ (as a decimal).",
      ],
      solution: [
        { text: "Set up the equation.", math: `${difficulty === 4 ? target : `${mult}P`} = ${difficulty === 4 ? P : "P"}\\,e^{${dec(r)}t}` },
        { text: "Divide by the principal.", math: `${difficulty === 4 ? `\\frac{${target}}{${P}} = ${roundTo(mult, 5)}` : `${mult}`} = e^{${dec(r)}t}` },
        { text: "Take the natural log of both sides.", math: `\\ln ${difficulty === 4 ? roundTo(mult, 5) : mult} = ${dec(r)}\\,t` },
        { text: "Solve for $t$ and round.", math: `t = \\frac{\\ln ${difficulty === 4 ? roundTo(mult, 5) : mult}}{${dec(r)}} \\approx ${rounded}\\text{ years}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["concept-misread", "order-of-operations"],
      params: { r, mult, P, target, t },
    };
  },
  verify(q) {
    const p = q.params as { r: number; P: number; target: number; t: number };
    const A = p.P * Math.exp(p.r * p.t);
    return Math.abs(A - p.target) < 1e-6 * p.target ? [] : [`balance ${A} vs target ${p.target}`];
  },
};

/* ---------------------------------------------------------------- choose the model */

export const continuousChooseModel: QuestionTemplate = {
  id: "u3.continuous-growth.choose-model",
  skillId: "u3.continuous-growth",
  title: "Choose the correct compound-interest model",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 45,
  generate({ rng, difficulty }) {
    const P = rng.int(2, 30) * 500;
    const r = rng.int(4, 30) / 400;
    const t = rng.int(3, 15);
    const continuous = difficulty === 1 ? true : difficulty === 2 ? false : rng.chance(0.5);
    const n = rng.pick([2, 4, 12, 365]);
    const rd = dec(r);
    const rp = pct(r);
    let correct: string;
    let wrongs: { label: string; misconception: "formula-confusion" | "exponent-rules" | "arithmetic"; feedback: string }[];
    if (continuous) {
      correct = `$A = ${P}e^{${rd}\\cdot ${t}}$`;
      wrongs = [
        { label: `$A = ${P}\\left(1+${rd}\\right)^{${t}}$`, misconception: "formula-confusion", feedback: "That is annual compounding. 'Compounded continuously' means the base is $e$." },
        { label: `$A = ${P}e^{${rp}\\cdot ${t}}$`, misconception: "arithmetic", feedback: `Use the rate as a decimal (${rd}), not ${rp}.` },
        { label: `$A = ${P}\\left(1+\\frac{${rd}}{${n}}\\right)^{${n}\\cdot ${t}}$`, misconception: "formula-confusion", feedback: "That formula is for compounding a FIXED number of times per year." },
        { label: `$A = ${P}e^{${rd}/${t}}$`, misconception: "exponent-rules", feedback: "The exponent is the PRODUCT $rt$, not a quotient." },
      ];
    } else {
      correct = `$A = ${P}\\left(1+\\frac{${rd}}{${n}}\\right)^{${n}\\cdot ${t}}$`;
      wrongs = [
        { label: `$A = ${P}e^{${rd}\\cdot ${t}}$`, misconception: "formula-confusion", feedback: "$Pe^{rt}$ is for CONTINUOUS compounding. This account compounds a fixed number of times per year." },
        { label: `$A = ${P}\\left(1+\\frac{${rd}}{${n}}\\right)^{${t}}$`, misconception: "exponent-rules", feedback: `The exponent must be $nt = ${n}\\cdot ${t}$, not just $t$.` },
        { label: `$A = ${P}\\left(1+${rd}\\right)^{${n}\\cdot ${t}}$`, misconception: "formula-confusion", feedback: `Divide the rate by $n$: the factor is $1+\\frac{r}{n}$.` },
        { label: `$A = ${P}\\left(1+\\frac{${rp}}{${n}}\\right)^{${n}\\cdot ${t}}$`, misconception: "arithmetic", feedback: `Use the rate as a decimal (${rd}), not ${rp}.` },
      ];
    }
    const { options, correct: cid } = mcq(rng, correct, wrongs);
    return {
      prompt: `${usd(P, 0)} is invested at ${rp}% annual interest, compounded ${continuous ? "continuously" : FREQ[n]}. Which equation gives the balance $A$ after ${t} years?`,
      answer: { kind: "choice", options, correct: cid, display: correct.replace(/\$/g, "") },
      answerDisplay: correct.replace(/\$/g, ""),
      hints: [
        continuous ? "The phrase 'compounded continuously' selects the formula with the base $e$." : "A fixed number of compounding periods per year selects the formula with $\\left(1+\\frac{r}{n}\\right)^{nt}$.",
        "The rate goes in as a decimal.",
        continuous ? `Use $A = Pe^{rt}$ with $P=${P}$, $r=${rd}$, $t=${t}$.` : `Here $n=${n}$, so the exponent is $nt = ${n * t}$ and the factor is $1+\\frac{${rd}}{${n}}$.`,
      ],
      solution: [
        { text: continuous ? "Continuous compounding uses $A = Pe^{rt}$." : "Compounding $n$ times a year uses $A = P\\left(1+\\frac{r}{n}\\right)^{nt}$.", math: continuous ? "A = Pe^{rt}" : "A = P\\left(1+\\frac{r}{n}\\right)^{nt}" },
        { text: "Substitute the values with the rate in decimal form.", math: correct.replace(/\$/g, "") },
      ],
      misconceptions: ["formula-confusion", "exponent-rules"],
      params: { P, r, t, n, continuous },
    };
  },
  verify(q) {
    const p = q.params as { P: number; r: number; t: number };
    return p.P > 0 && p.r > 0 && p.t > 0 ? [] : ["bad parameters"];
  },
};

/* ---------------------------------------------------------------- two data points */

export const continuousTwoPoint: QuestionTemplate = {
  id: "u3.continuous-growth.two-point",
  skillId: "u3.continuous-growth",
  title: "Fit a continuous growth rate from two data points",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 140,
  generate({ rng, difficulty }) {
    const noun = rng.pick(["town", "colony", "fishery"] as const);
    const unitWord = noun === "town" ? "residents" : noun === "colony" ? "bacteria" : "fish";
    const y0 = rng.int(2000, 2010);
    const gap = rng.int(5, 12);
    const y1 = y0 + gap;
    const P0 = rng.int(12, 90) * 100;
    const k = rng.int(8, 45) / 1000;
    const P1 = Math.round(P0 * Math.exp(k * gap));
    const kFit = Math.log(P1 / P0) / gap;
    const common = `The population of a ${noun} was ${P0.toLocaleString("en-US")} ${unitWord} in ${y0} and ${P1.toLocaleString("en-US")} in ${y1}. Assume continuous exponential growth, $P(t)=P_0e^{kt}$ with $t$ in years since ${y0}.`;
    if (difficulty === 3) {
      const pctVal = kFit * 100;
      const rounded = fixed(pctVal, 2);
      const spec = { kind: "numeric" as const, value: pctVal, places: 2, unit: "%", display: `${rounded}\\%` };
      const dist: Distractor[] = [
        { value: String(roundTo(((P1 - P0) / P0 / gap) * 100, 2)), misconception: "formula-confusion", feedback: "That is the average linear percent change. Continuous growth needs $k = \\frac{\\ln(P_1/P_0)}{t}$." },
        { value: String(roundTo(Math.log(P1 / P0) * 100, 2)), misconception: "order-of-operations", feedback: `Divide by the elapsed time, ${gap} years.` },
        { value: String(roundTo((Math.log10(P1 / P0) / gap) * 100, 2)), misconception: "concept-misread", feedback: "Use the natural log: the model is based on $e$." },
      ];
      return {
        prompt: `${common}\n\nFind the continuous growth rate $k$ as a percent per year, rounded to two decimal places.`,
        answer: spec,
        answerDisplay: `k \\approx ${rounded}\\%`,
        calculator: "required",
        inputHint: "A percent such as 2.47",
        hints: [
          `Use $t=${gap}$ and $P(${gap}) = ${P1}$, with $P_0 = ${P0}$.`,
          "Divide both sides by $P_0$, then take the natural log of both sides.",
          "Divide $\\ln(P_1/P_0)$ by the number of years, then convert to a percent.",
        ],
        solution: [
          { text: "Substitute the second data point.", math: `${P1} = ${P0}e^{k\\cdot ${gap}}` },
          { text: "Divide by $P_0$ and take $\\ln$.", math: `\\ln\\left(\\frac{${P1}}{${P0}}\\right) = ${gap}k` },
          { text: "Solve for $k$.", math: `k = \\frac{\\ln(${roundTo(P1 / P0, 5)})}{${gap}} \\approx ${roundTo(kFit, 5)}` },
          { text: "Convert to a percent.", math: `k \\approx ${rounded}\\%` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["formula-confusion", "order-of-operations"],
        params: { mode: "k", P0, P1, gap, ans: pctVal },
      };
    }
    const futureYear = y1 + rng.int(4, 12);
    const tFut = futureYear - y0;
    if (difficulty === 4) {
      const popF = P0 * Math.exp(kFit * tFut);
      const nearest = Math.round(popF / 100) * 100;
      const spec = { kind: "numeric" as const, value: popF, tolerance: 150, display: `${nearest.toLocaleString("en-US")}` };
      const dist: Distractor[] = [
        { value: String(Math.round((P1 + (P1 - P0) * ((tFut - gap) / gap)) / 100) * 100), misconception: "formula-confusion", feedback: "That assumes LINEAR growth. The model is exponential." },
        { value: String(Math.round((P1 * Math.exp(kFit * tFut)) / 100) * 100), misconception: "concept-misread", feedback: `Measure $t$ from ${y0} (where $P_0$ is), or use $P_1$ with only the years since ${y1}.` },
        { value: String(Math.round((P0 * Math.exp(roundTo(kFit * 100, 0) / 100 * tFut)) / 100) * 100), misconception: "rounding", feedback: "Keep full precision in $k$ (do not round to a whole percent)." },
      ];
      return {
        prompt: `${common}\n\nUse the model to predict the population in ${futureYear}. Round to the nearest hundred.`,
        answer: spec,
        answerDisplay: `P(${tFut}) \\approx ${nearest.toLocaleString("en-US")}`,
        calculator: "required",
        inputHint: "A whole number, rounded to the nearest hundred",
        hints: [
          "First find $k$ from the two data points, keeping full precision.",
          `Then evaluate $P(t) = ${P0}e^{kt}$ for $t = ${futureYear} - ${y0} = ${tFut}$.`,
          "Store $k$ in your calculator rather than retyping a rounded value.",
        ],
        solution: [
          { text: "Find $k$.", math: `k = \\frac{\\ln(${P1}/${P0})}{${gap}} \\approx ${roundTo(kFit, 5)}` },
          { text: `Years from ${y0} to ${futureYear}.`, math: `t = ${tFut}` },
          { text: "Evaluate the model.", math: `P(${tFut}) = ${P0}e^{${roundTo(kFit, 5)}\\cdot ${tFut}} \\approx ${nearest.toLocaleString("en-US")}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["formula-confusion", "rounding"],
        params: { mode: "predict", P0, P1, gap, tFut, ans: popF },
      };
    }
    const mult = rng.pick([2, 2.5, 3, 4]);
    const tTarget = Math.log(mult) / kFit;
    const yearTarget = y0 + tTarget;
    const target = Math.round(P0 * mult);
    const rounded = fixed(yearTarget, 1);
    const spec = { kind: "numeric" as const, value: yearTarget, places: 1, display: `${rounded}` };
    const dist: Distractor[] = [
      { value: String(roundTo(tTarget, 1)), misconception: "concept-misread", feedback: `That is the number of years since ${y0}. The question asks for the calendar YEAR.` },
      { value: String(roundTo(y1 + tTarget, 1)), misconception: "concept-misread", feedback: `$t$ is measured from ${y0}, not from ${y1}.` },
      { value: String(roundTo(y0 + Math.log10(mult) / kFit, 1)), misconception: "concept-misread", feedback: "Use the natural log with the base-$e$ model." },
    ];
    return {
      prompt: `${common}\n\nIn what year will the population first reach ${target.toLocaleString("en-US")}? Give the year to the nearest tenth.`,
      answer: spec,
      answerDisplay: `\\text{year} \\approx ${rounded}`,
      calculator: "required",
      inputHint: "A year such as 2031.4",
      hints: [
        "Find $k$ first from the two data points.",
        `Solve $${target} = ${P0}e^{kt}$: divide by ${P0}, then take $\\ln$.`,
        `Add the resulting $t$ to ${y0} to get the calendar year.`,
      ],
      solution: [
        { text: "Find $k$.", math: `k = \\frac{\\ln(${P1}/${P0})}{${gap}} \\approx ${roundTo(kFit, 5)}` },
        { text: "Set the model equal to the target and isolate the exponential.", math: `\\frac{${target}}{${P0}} = e^{kt}\\ \\Rightarrow\\ ${roundTo(target / P0, 5)} = e^{${roundTo(kFit, 5)}t}` },
        { text: "Take $\\ln$ and solve for $t$.", math: `t = \\frac{\\ln(${roundTo(target / P0, 5)})}{${roundTo(kFit, 5)}} \\approx ${roundTo(tTarget, 2)}` },
        { text: `Add to ${y0}.`, math: `${y0} + ${roundTo(tTarget, 2)} \\approx ${rounded}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["concept-misread", "order-of-operations"],
      params: { mode: "year", P0, P1, gap, y0, target, ans: yearTarget },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; P0: number; P1: number; gap: number; tFut?: number; y0?: number; target?: number; ans: number };
    const k = Math.log(p.P1 / p.P0) / p.gap;
    if (p.mode === "k") return Math.abs(p.P0 * Math.exp((p.ans / 100) * p.gap) - p.P1) < 1e-6 * p.P1 ? [] : ["k does not reproduce P1"];
    if (p.mode === "predict") return Math.abs(p.P0 * Math.exp(k * p.tFut!) - p.ans) < 1e-6 * p.ans ? [] : ["prediction mismatch"];
    const t = p.ans - p.y0!;
    return Math.abs(p.P0 * Math.exp(k * t) - p.target!) < 1e-6 * p.target! * 3 ? [] : ["target year mismatch"];
  },
};
