/**
 * u3.compound-interest: A = P(1 + r/n)^(nt). Teacher conventions: r in
 * decimal form, n table (1, 2, 4, 12, 52, 365), amounts to the cent, solve for
 * time with logs (log expression equals n·t, then divide by n), find r by
 * taking the n·t root.
 */
import type { Distractor, QuestionTemplate } from "../../types";
import { cleanDistractors, pct, roundTo, usd, fixed } from "./util";

const FREQ: Record<number, string> = { 1: "annually", 2: "semiannually", 4: "quarterly", 12: "monthly", 52: "weekly", 365: "daily" };
const FREQ_N: Record<number, string> = { 1: "once", 2: "twice", 4: "four times", 12: "12 times", 52: "52 times", 365: "365 times" };

const CONTEXTS = [
  "A savings account",
  "A certificate of deposit",
  "A college fund",
  "A retirement account",
  "A money-market account",
  "A credit-union account",
];

function growth(P: number, r: number, n: number, t: number): number {
  return P * (1 + r / n) ** (n * t);
}

/** Compact decimal string of a rate such as 0.0425. */
function dec(r: number): string {
  return `${Math.round(r * 1e6) / 1e6}`;
}

/* ---------------------------------------------------------------- amount */

export const compoundAmount: QuestionTemplate = {
  id: "u3.compound-interest.amount",
  skillId: "u3.compound-interest",
  title: "Balance with compound interest",
  difficulties: [1, 2, 3],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const n = difficulty === 1 ? 1 : difficulty === 2 ? rng.pick([2, 4, 12]) : rng.pick([12, 52, 365, 4]);
    const P = difficulty === 3 ? rng.int(10, 400) * 25 : rng.int(2, 40) * 250;
    const r = difficulty === 1 ? rng.int(3, 8) / 100 : difficulty === 2 ? rng.int(5, 15) / 200 : rng.int(7, 26) / 400;
    let t = difficulty === 3 && n >= 4 ? rng.pick([2.5, 4, 7.5, 10, 12, 15, 6]) : rng.int(3, difficulty === 1 ? 10 : 15);
    if (!Number.isInteger(n * t)) t = Math.round(t);
    const A = growth(P, r, n, t);
    const rounded = roundTo(A, 2);
    const spec = { kind: "numeric" as const, value: A, places: 2, unit: "$", display: `\\$${rounded.toLocaleString("en-US", { minimumFractionDigits: 2 })}` };
    const dist: Distractor[] = [
      { value: String(roundTo(P * (1 + r / n) ** t, 2)), misconception: "exponent-rules", feedback: `The exponent is $nt$ = ${n} · ${t}, not just $t$.` },
      { value: String(roundTo(P * (1 + r) ** t, 2)), misconception: "formula-confusion", feedback: `Divide the rate by $n$ and multiply the time by $n$: the factor is $1 + \\frac{r}{n}$ with exponent $nt$.` },
      { value: String(roundTo(P * (1 + r * t), 2)), misconception: "formula-confusion", feedback: "That is SIMPLE interest. Compound interest earns interest on interest, so use an exponent." },
      { value: String(roundTo(P * (1 + (r * 100) / n) ** (n * t), 2)), misconception: "arithmetic", feedback: "Use the rate as a decimal ($" + dec(r) + "$), not as a percent." },
    ];
    const nt = n * t;
    const ctx = rng.pick(CONTEXTS);
    return {
      prompt: `${ctx} starts with ${usd(P)} and earns ${pct(r)}% annual interest, compounded ${FREQ[n]}. What is the balance after ${t} years?\n\nRound to the nearest cent.`,
      answer: spec,
      answerDisplay: `A \\approx \\$${rounded.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      calculator: "required",
      inputHint: "Dollars and cents, like 1234.56",
      hints: [
        "Identify $P$, $r$ (as a decimal), $n$ and $t$ for the formula $A = P\\left(1+\\frac{r}{n}\\right)^{nt}$.",
        `Interest is added ${FREQ_N[n]} per year, so $n=${n}$. The exponent is $nt = ${nt}$.`,
        `Compute $1 + \\frac{${dec(r)}}{${n}}$ and keep full precision; raise it to ${nt} before multiplying by ${usd(P, 0)}.`,
      ],
      solution: [
        { text: "List the values.", math: `P=${P},\\quad r=${dec(r)},\\quad n=${n},\\quad t=${t}` },
        { text: "Substitute into the compound-interest formula.", math: `A = ${P}\\left(1+\\frac{${dec(r)}}{${n}}\\right)^{${n}\\cdot ${t}} = ${P}\\left(1+\\frac{${dec(r)}}{${n}}\\right)^{${nt}}` },
        { text: "Evaluate with full calculator precision (do not round $1 + r/n$ early).", math: `A \\approx ${rounded.toLocaleString("en-US", { minimumFractionDigits: 2 })}` },
        { text: "Round to the cent." , math: `A \\approx \\$${rounded.toLocaleString("en-US", { minimumFractionDigits: 2 })}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["formula-confusion", "exponent-rules", "rounding"],
      params: { P, r, n, t, A },
    };
  },
  verify(q) {
    const p = q.params as { P: number; r: number; n: number; t: number; A: number };
    let bal = p.P;
    const steps = Math.round(p.n * p.t);
    for (let i = 0; i < steps; i++) bal *= 1 + p.r / p.n;
    return Math.abs(bal - p.A) < 1e-6 * p.A ? [] : [`iterated balance ${bal} vs ${p.A}`];
  },
};

/* ---------------------------------------------------------------- solve for time */

export const compoundTime: QuestionTemplate = {
  id: "u3.compound-interest.solve-time",
  skillId: "u3.compound-interest",
  title: "How long to reach a goal?",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 120,
  generate({ rng, difficulty }) {
    const n = difficulty === 2 ? 1 : difficulty === 3 ? rng.pick([2, 4, 12]) : rng.pick([4, 12, 52, 365]);
    const r = difficulty === 2 ? rng.int(4, 9) / 100 : rng.int(8, 36) / 400;
    let P: number;
    let target: number;
    let goal: string;
    let ratioTex: string;
    if (difficulty <= 3) {
      const mult = difficulty === 2 ? 2 : rng.pick([2, 3]);
      P = rng.int(2, 30) * 500;
      target = P * mult;
      goal = mult === 2 ? `to double` : `to triple`;
      ratioTex = `${mult}`;
    } else {
      P = rng.int(4, 40) * 250;
      let t0 = rng.int(30, 220) / 10;
      target = Math.round(growth(P, r, n, t0) / 100) * 100;
      while (target < P * 1.25) {
        t0 += 6;
        target = Math.round(growth(P, r, n, t0) / 100) * 100;
      }
      goal = `to reach ${usd(target, 0)}`;
      ratioTex = `\\frac{${target}}{${P}}`;
    }
    const ratio = target / P;
    const base = 1 + r / n;
    const t = Math.log(ratio) / (n * Math.log(base));
    const rounded = fixed(t, 2);
    const spec = { kind: "numeric" as const, value: t, places: 2, display: `${rounded}` };
    const ntVal = Math.log(ratio) / Math.log(base);
    const dist: Distractor[] = [
      { value: String(roundTo(ntVal, 2)), misconception: "order-of-operations", feedback: `That is $nt$, the number of compounding periods. Divide by $n = ${n}$ to get years.` },
      { value: String(roundTo(Math.log(ratio) / Math.log(1 + r), 2)), misconception: "formula-confusion", feedback: `Use the periodic rate $\\frac{r}{n}$ and the exponent $nt$, not the annual factor $1+r$.` },
      { value: String(roundTo(Math.log(ratio) / (n * r), 2)), misconception: "formula-confusion", feedback: "$\\ln(1+x)$ is not equal to $x$. Divide by $n\\ln\\left(1+\\frac{r}{n}\\right)$." },
    ];
    if (n > 1) dist.push({ value: String(roundTo(Math.log(ratio) / Math.log(base) * n, 2)), misconception: "order-of-operations", feedback: "Divide by $n$ at the end; do not multiply." });
    const ctx = rng.pick(CONTEXTS);
    const eqLeft = difficulty <= 3 ? `${ratioTex}P` : `${target}`;
    return {
      prompt: `${ctx} earns ${pct(r)}% annual interest, compounded ${FREQ[n]}. How many years will it take for ${difficulty <= 3 ? "an initial deposit" : `a deposit of ${usd(P, 0)}`} ${goal}?\n\nRound to two decimal places.`,
      answer: spec,
      answerDisplay: `t \\approx ${rounded}\\text{ years}`,
      calculator: "required",
      inputHint: "Years, rounded to 2 decimal places",
      hints: [
        difficulty <= 3 ? "The deposit amount cancels: set $A = " + ratioTex + "P$ and divide both sides by $P$." : "Divide both sides by the principal to isolate the exponential.",
        "Take a log of both sides (or rewrite in log form) so the exponent $nt$ comes down.",
        `The log expression equals $nt$, so DIVIDE by $n=${n}$ at the end.`,
      ],
      solution: [
        { text: "Write the equation.", math: `${eqLeft} = ${difficulty <= 3 ? "P" : P}\\left(1+\\frac{${dec(r)}}{${n}}\\right)^{${n === 1 ? "" : n}t}` },
        { text: "Divide by the principal to isolate the exponential.", math: `${ratioTex} = \\left(${roundTo(base, 6)}\\right)^{${n === 1 ? "" : n}t}` },
        { text: "Rewrite in log form (or take $\\ln$ of both sides) and use the power rule.", math: `${n === 1 ? "" : n}t = \\frac{\\ln ${difficulty <= 3 ? ratioTex : `\\left(${roundTo(ratio, 6)}\\right)`}}{\\ln ${roundTo(base, 6)}}` },
        { text: n === 1 ? "Round." : `Divide by ${n} and round.`, math: `t \\approx ${rounded}\\text{ years}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["order-of-operations", "formula-confusion", "rounding"],
      params: { P, r, n, target, t },
    };
  },
  verify(q) {
    const p = q.params as { P: number; r: number; n: number; target: number; t: number };
    const A = growth(p.P, p.r, p.n, p.t);
    return Math.abs(A - p.target) < 1e-6 * p.target ? [] : [`balance at t is ${A}, target ${p.target}`];
  },
};

/* ---------------------------------------------------------------- principal or rate */

export const compoundUnknown: QuestionTemplate = {
  id: "u3.compound-interest.principal-or-rate",
  skillId: "u3.compound-interest",
  title: "Find the principal or the rate",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 130,
  generate({ rng, difficulty }) {
    const mode: "principal" | "rate" = difficulty === 3 ? "principal" : difficulty === 4 ? "rate" : rng.pick(["principal", "rate"] as const);
    const n = difficulty === 3 ? rng.pick([4, 12]) : rng.pick([4, 12, 52, 365]);
    const ctx = rng.pick(CONTEXTS);
    if (mode === "principal") {
      const r = rng.int(8, 28) / 400;
      const t = rng.pick([5, 8, 10, 12, 15, 18, 20]);
      const A = rng.pick([10000, 15000, 20000, 25000, 40000, 50000, 75000, 100000, 250000]);
      const P = A / (1 + r / n) ** (n * t);
      const rounded = roundTo(P, 2);
      const spec = { kind: "numeric" as const, value: P, places: 2, unit: "$", display: `\\$${rounded.toLocaleString("en-US", { minimumFractionDigits: 2 })}` };
      const dist: Distractor[] = [
        { value: String(roundTo(A * (1 + r / n) ** (n * t), 2)), misconception: "formula-confusion", feedback: "That grows the target even further. To find the PRESENT amount, divide by the growth factor." },
        { value: String(roundTo(A / (1 + r / n) ** t, 2)), misconception: "exponent-rules", feedback: `Use the exponent $nt = ${n * t}$, not just $t$.` },
        { value: String(roundTo(A - A * r * t, 2)), misconception: "formula-confusion", feedback: "Compound interest is not simple interest: divide by $\\left(1+\\frac{r}{n}\\right)^{nt}$." },
      ];
      return {
        prompt: `${ctx} pays ${pct(r)}% annual interest, compounded ${FREQ[n]}. How much must be deposited now so that the balance will be ${usd(A, 0)} after ${t} years?\n\nRound to the nearest cent.`,
        answer: spec,
        answerDisplay: `P \\approx \\$${rounded.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
        calculator: "required",
        inputHint: "Dollars and cents",
        hints: [
          "Here the unknown is the principal $P$, which is multiplied by the growth factor.",
          "Divide both sides by $\\left(1+\\frac{r}{n}\\right)^{nt}$.",
          `Compute $\\left(1+\\frac{${dec(r)}}{${n}}\\right)^{${n * t}}$ first, keeping all digits.`,
        ],
        solution: [
          { text: "Write the formula with the known values.", math: `${A} = P\\left(1+\\frac{${dec(r)}}{${n}}\\right)^{${n}\\cdot ${t}}` },
          { text: "Divide both sides by the growth factor.", math: `P = \\frac{${A}}{\\left(1+\\frac{${dec(r)}}{${n}}\\right)^{${n * t}}}` },
          { text: "Evaluate and round to the cent.", math: `P \\approx \\$${rounded.toLocaleString("en-US", { minimumFractionDigits: 2 })}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["formula-confusion", "exponent-rules"],
        params: { mode, A, r, n, t, ans: P },
      };
    }
    const P = rng.int(4, 40) * 250;
    const t = rng.pick([3, 4, 5, 6, 8, 10]);
    const gain = rng.pick([1.25, 1.3, 1.4, 1.5, 1.6, 1.8, 2.2]);
    const A = Math.round(P * gain);
    const ratio = A / P;
    const r = n * (ratio ** (1 / (n * t)) - 1);
    const pctVal = r * 100;
    const rounded = fixed(pctVal, 2);
    const spec = { kind: "numeric" as const, value: pctVal, places: 2, unit: "%", display: `${rounded}\\%` };
    const dist: Distractor[] = [
      { value: String(roundTo((ratio ** (1 / (n * t)) - 1) * 100, 2)), misconception: "order-of-operations", feedback: `That is the rate PER PERIOD, $\\frac{r}{n}$. Multiply by $n = ${n}$ to get the annual rate.` },
      { value: String(roundTo((ratio ** (1 / t) - 1) * 100, 2)), misconception: "exponent-rules", feedback: `Take the $nt$-th root (here ${n * t}), not the $t$-th root.` },
      { value: String(roundTo(((ratio - 1) / t) * 100, 2)), misconception: "formula-confusion", feedback: "That is the simple-interest rate. For compound interest, take the $nt$-th root." },
    ];
    return {
      prompt: `${usd(P, 0)} is invested in ${ctx.toLowerCase()} with interest compounded ${FREQ[n]}. After ${t} years the balance is ${usd(A, 0)}. What annual interest rate was earned?\n\nGive the rate as a percent, rounded to the nearest hundredth of a percent.`,
      answer: spec,
      answerDisplay: `r \\approx ${rounded}\\%`,
      calculator: "required",
      inputHint: "A percent such as 6.43",
      hints: [
        "Divide both sides by $P$ so the growth factor is alone.",
        `Undo the exponent $nt = ${n * t}$ by taking the ${n * t}th root (raise both sides to the power $\\frac{1}{${n * t}}$).`,
        `Subtract 1, then multiply by $n = ${n}$ to get $r$, and convert to a percent.`,
      ],
      solution: [
        { text: "Substitute the known values.", math: `${A} = ${P}\\left(1+\\frac{r}{${n}}\\right)^{${n}\\cdot ${t}}` },
        { text: "Divide by the principal.", math: `${roundTo(ratio, 6)} = \\left(1+\\frac{r}{${n}}\\right)^{${n * t}}` },
        { text: `Take the ${n * t}th root of both sides.`, math: `${roundTo(ratio, 6)}^{1/${n * t}} = 1+\\frac{r}{${n}}` },
        { text: "Subtract 1 and multiply by $n$.", math: `r = ${n}\\left(${roundTo(ratio, 6)}^{1/${n * t}} - 1\\right) \\approx ${roundTo(r, 5)}` },
        { text: "Write as a percent, rounded.", math: `r \\approx ${rounded}\\%` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["order-of-operations", "exponent-rules"],
      params: { mode, P, A, n, t, ans: pctVal },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; P?: number; A: number; r?: number; n: number; t: number; ans: number };
    if (p.mode === "principal") {
      const A = growth(p.ans, p.r!, p.n, p.t);
      return Math.abs(A - p.A) < 1e-6 * p.A ? [] : [`P grows to ${A}, expected ${p.A}`];
    }
    const A = growth(p.P!, p.ans / 100, p.n, p.t);
    return Math.abs(A - p.A) < 1e-6 * p.A ? [] : [`balance with this rate is ${A}, expected ${p.A}`];
  },
};

/* ---------------------------------------------------------------- identify parts (match) */

export const compoundIdentify: QuestionTemplate = {
  id: "u3.compound-interest.identify-parts",
  skillId: "u3.compound-interest",
  title: "Identify P, r, n and t",
  difficulties: [1, 2],
  formats: ["matching", "word-problem"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const n = rng.pick([1, 2, 4, 12, 52, 365]);
    const P = rng.int(4, 40) * 250;
    const r = rng.int(6, 36) / 400;
    let t = rng.int(3, 20);
    while (t === n) t = rng.int(3, 20);
    const rDec = dec(r);
    const prompt =
      difficulty === 1
        ? `The balance of an account is modeled by\n\n$$A = ${P}\\left(1+\\frac{${rDec}}{${n}}\\right)^{${n}\\cdot ${t}}.$$\n\nMatch each quantity with its value.`
        : `${rng.pick(CONTEXTS)} opens with ${usd(P, 0)} at ${pct(r)}% annual interest, compounded ${FREQ[n]}, and is left alone for ${t} years. Match each quantity in $A = P\\left(1+\\frac{r}{n}\\right)^{nt}$ with its value.`;
    const left = [
      { id: "P", label: "Principal $P$ (starting amount, in dollars)" },
      { id: "r", label: "Annual rate $r$ (as a decimal)" },
      { id: "n", label: "Compounding periods per year $n$" },
      { id: "t", label: "Time $t$ (in years)" },
    ];
    const vals: Record<string, string> = { P: `$${P}$`, r: `$${rDec}$`, n: `$${n}$`, t: `$${t}$` };
    const order = rng.shuffle(["P", "r", "n", "t"]);
    const right = order.map((k, i) => ({ id: `v${i}`, label: vals[k]! }));
    const pairs: Record<string, string> = {};
    order.forEach((k, i) => (pairs[k] = `v${i}`));
    return {
      prompt,
      answer: { kind: "match", left, right, pairs, display: `P=${P},\\ r=${rDec},\\ n=${n},\\ t=${t}` },
      answerDisplay: `P=${P},\\quad r=${rDec},\\quad n=${n},\\quad t=${t}`,
      hints: [
        "$P$ is the money you start with; $t$ is how long it grows, in years.",
        "$r$ must be a decimal: divide the percent by 100. $n$ is how many times per year interest is added.",
        "In the exponent $nt$, the two numbers multiplied are $n$ and $t$; inside the parentheses $\\frac{r}{n}$ shows $r$ and $n$.",
      ],
      solution: [
        { text: "Read $P$, $r$, $n$ and $t$ from the model or the description.", math: `P=${P},\\ r=${rDec},\\ n=${n},\\ t=${t}` },
        { text: `Interest compounded ${FREQ[n]} means $n=${n}$ periods per year.` },
        { text: "Convert the percent to a decimal for $r$.", math: `${pct(r)}\\% = ${rDec}` },
      ],
      misconceptions: ["formula-confusion"],
      params: { P, r, n, t },
    };
  },
  verify(q) {
    const p = q.params as { P: number; r: number; n: number; t: number };
    return p.n !== p.t && p.P > 0 && p.r > 0 && p.r < 0.2 ? [] : ["ambiguous or unrealistic values"];
  },
};

