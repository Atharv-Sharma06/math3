/**
 * u6.work-problems — combined work (add RATES, not times), distance/rate/time
 * with a current or wind, and a rational concentration model.
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { round } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, Distractor, Question, QuestionTemplate } from "../../types";
import { safeDistractors, search, setSpec, valsPlain, valsTex } from "./_kit";

const NAMES = ["Maya", "Jordan", "Priya", "Marcus", "Elena", "Devon", "Sofia", "Andre", "Hana", "Luis", "Noor", "Caleb"];

function twoNames(rng: Rng): [string, string] {
  const [a, b] = rng.sample(NAMES, 2);
  return [a!, b!];
}

/** Numeric answer: exact fraction (requireExact) or rounded with a calculator. */
function numeric(value: Frac, mode: "exact" | "round", places = 2, unit?: string): Extract<AnswerSpec, { kind: "numeric" }> {
  if (mode === "exact") {
    return {
      kind: "numeric",
      value: value.toNumber(),
      exact: value.toString(),
      display: value.toTex(),
      requireExact: true,
      lowestTerms: true,
      ...(unit ? { unit } : {}),
    };
  }
  return { kind: "numeric", value: value.toNumber(), places, display: `\\approx ${round(value.toNumber(), places)}`, ...(unit ? { unit } : {}) };
}

/* ------------------------------------------------------------------ */
/* Working together                                                     */
/* ------------------------------------------------------------------ */

const SCENES: { who: string; task: string; unit: "hours" | "minutes" }[] = [
  { who: "worker", task: "paint a fence", unit: "hours" },
  { who: "worker", task: "assemble a shipment of orders", unit: "hours" },
  { who: "worker", task: "mow the school's fields", unit: "hours" },
  { who: "worker", task: "stuff a batch of envelopes", unit: "minutes" },
  { who: "worker", task: "shelve a delivery of library books", unit: "minutes" },
];

export const workTogether: QuestionTemplate = {
  id: "u6.work-problems.together",
  skillId: "u6.work-problems",
  title: "Working together",
  difficulties: [1, 2, 3, 4],
  formats: ["word-problem", "fraction", "numeric"],
  calculator: "optional",
  seconds: 150,
  generate({ rng, difficulty }) {
    if (difficulty === 4) {
      // fill with two pipes, drain with a third
      const built = search(rng, () => {
        const a = rng.int(3, 12);
        const b = rng.int(3, 15);
        const c = rng.int(5, 24);
        if (a === b || c === a || c === b) return null;
        const rate = frac(1, a).add(frac(1, b)).sub(frac(1, c));
        if (rate.sign() <= 0) return null;
        const t = frac(1).div(rate);
        if (t.isInteger()) return null;
        return { a, b, c, t };
      });
      const { a, b, c, t } = built;
      const containers = rng.pick(["swimming pool", "storage tank", "water trough", "fish tank"]);
      const ans = numeric(t, "round", 2, "hours");
      const distractors: Distractor[] = [
        { value: String(round(1 / (1 / a + 1 / b + 1 / c), 2)), misconception: "formula-confusion", feedback: "The drain REMOVES water, so its rate is subtracted, not added." },
        { value: String(round((a * b) / (a + b), 2)), misconception: "concept-misread", feedback: "This ignores the drain. Include $-\\frac{1}{" + c + "}$ in the sum of rates." },
        ...(a + b - c > 0 ? [{ value: String(a + b - c), misconception: "formula-confusion" as const, feedback: "Add and subtract RATES (jobs per hour), not times." }] : []),
      ];
      return {
        prompt: `Pipe A can fill a ${containers} in ${a} hours and pipe B can fill it in ${b} hours. A drain can empty the full ${containers} in ${c} hours. With both pipes open and the drain open, how many hours does it take to fill the empty ${containers}?\n\nRound to the nearest hundredth of an hour.`,
        answer: ans,
        answerDisplay: `\\approx ${round(t.toNumber(), 2)}\\text{ hours}`,
        calculator: "required",
        inputHint: "A decimal rounded to 2 places",
        hints: [
          `Each pipe fills $\\frac{1}{\\text{time}}$ of the tank per hour. The drain removes $\\frac{1}{${c}}$ per hour.`,
          `Together: $\\frac{1}{${a}} + \\frac{1}{${b}} - \\frac{1}{${c}} = \\frac{1}{t}$.`,
          `Multiply by the LCD $${a * b * c}\\,t$ (or add the rates numerically), then solve for $t$.`,
        ],
        solution: [
          { text: "Write each rate as the fraction of the job done per hour. The drain is negative.", math: `\\frac{1}{${a}} + \\frac{1}{${b}} - \\frac{1}{${c}} = \\frac{1}{t}` },
          { text: "Combine the rates over a common denominator.", math: `\\frac{${rate3(a, b, c)}}{${a * b * c}} = \\frac{1}{t}` },
          { text: "Take the reciprocal to get the time.", math: `t = \\frac{${a * b * c}}{${rate3(a, b, c)}} \\approx ${round(t.toNumber(), 2)}` },
        ],
        distractors: safeDistractors(ans, distractors),
        misconceptions: ["formula-confusion"],
        params: { a, b, c, t: t.toNumber() },
      };
    }
    const mode = difficulty === 1 ? "integer" : difficulty === 2 ? "fraction" : "round";
    const built = search(rng, () => {
      const a = rng.int(2, difficulty === 1 ? 20 : 30);
      const b = rng.int(2, difficulty === 1 ? 20 : 30);
      if (a === b) return null;
      const t = frac(a * b, a + b);
      if (mode === "integer" && !t.isInteger()) return null;
      if (mode === "fraction" && (t.isInteger() || t.d > 12)) return null;
      if (mode === "round" && (t.isInteger() || t.d <= 4)) return null;
      return { a, b, t };
    });
    const { a, b, t } = built;
    const scene = rng.pick(difficulty >= 3 ? SCENES.filter((s) => s.unit === "minutes") : SCENES.filter((s) => s.unit === "hours"));
    const [n1, n2] = twoNames(rng);
    const unit = scene.unit;
    const ans = mode === "round" ? numeric(t, "round", 1, unit) : numeric(t, "exact", 0, unit);
    const distractors: Distractor[] = [
      { value: String(a + b), misconception: "formula-confusion", feedback: "Do not add the times. Add the RATES: each person does $\\frac{1}{\\text{time}}$ of the job per " + unit.slice(0, -1) + "." },
      { value: frac(a + b, 2).toString(), misconception: "formula-confusion", feedback: "Working together must be FASTER than either person alone, so the answer is less than both times — not their average." },
      { value: frac(a + b, a * b).toString(), misconception: "concept-misread", feedback: "$\\frac{1}{a} + \\frac{1}{b}$ is the combined RATE (jobs per " + unit.slice(0, -1) + "). The time is its reciprocal." },
    ];
    const rateSum = frac(1, a).add(frac(1, b));
    return {
      prompt: `${n1} can ${scene.task} in ${a} ${unit}. ${n2} can do the same job in ${b} ${unit}. Working together, how many ${unit} will it take them to ${scene.task}?\n\n${
        mode === "round" ? `Round to the nearest tenth of a ${unit.slice(0, -1)}.` : mode === "fraction" ? "Give an exact answer as a fraction in lowest terms." : "Give a whole number."
      }`,
      answer: ans,
      answerDisplay: mode === "round" ? `\\approx ${round(t.toNumber(), 1)}\\text{ ${unit}}` : `${t.toTex()}\\text{ ${unit}}`,
      calculator: mode === "round" ? "required" : "none",
      inputHint: mode === "fraction" ? "A fraction like 20/7" : mode === "round" ? "A decimal rounded to 1 place" : "A whole number",
      hints: [
        `${n1} does $\\frac{1}{${a}}$ of the job per ${unit.slice(0, -1)} and ${n2} does $\\frac{1}{${b}}$.`,
        `Add the rates and set the sum equal to $\\frac{1}{t}$: $\\frac{1}{${a}} + \\frac{1}{${b}} = \\frac{1}{t}$.`,
        `The combined rate is $${rateSum.toTex()}$ per ${unit.slice(0, -1)}. Take the reciprocal.`,
      ],
      solution: [
        { text: "Work rates add (times do not). Each rate is 1 job divided by the time alone.", math: `\\frac{1}{${a}} + \\frac{1}{${b}} = \\frac{1}{t}` },
        { text: `Multiply every term by the LCD, $${a * b}t$ (or add the fractions).`, math: `${b}t + ${a}t = ${a * b}` },
        { text: "Solve for $t$.", math: `t = \\frac{${a * b}}{${a + b}}${t.toTex() !== `\\frac{${a * b}}{${a + b}}` ? ` = ${t.toTex()}` : ""}${mode === "round" ? ` \\approx ${round(t.toNumber(), 1)}` : ""}` },
        { text: `Check: the answer is smaller than both ${a} and ${b}, as it must be when two people share the work.` },
      ],
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["formula-confusion", "concept-misread"],
      params: { a, b, t: t.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c?: number; t: number };
    const rate = 1 / p.a + 1 / p.b - (p.c ? 1 / p.c : 0);
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    return Math.abs(1 / rate - q.answer.value) < 1e-9 ? [] : [`1/rates = ${1 / rate} but answer ${q.answer.value}`];
  },
};

function rate3(a: number, b: number, c: number): number {
  return b * c + a * c - a * b;
}

/* ------------------------------------------------------------------ */
/* Unknown individual time (quadratic)                                  */
/* ------------------------------------------------------------------ */

export const workUnknown: QuestionTemplate = {
  id: "u6.work-problems.unknown-time",
  skillId: "u6.work-problems",
  title: "Find the time alone",
  difficulties: [4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "none",
  seconds: 260,
  generate({ rng, difficulty }) {
    const built = search(rng, () => {
      const a = rng.int(3, 14);
      const k = rng.int(1, 8);
      const b = a + k;
      const t = frac(a * b, a + b);
      if ([1, 2, 4, 5, 10, 20, 25, 50, 100].indexOf(t.d) < 0) return null;
      return { a, b, k, t };
    });
    const { a, b, k, t } = built;
    const askSlow = difficulty === 5 && rng.chance(0.6);
    const [n1, n2] = twoNames(rng);
    const task = rng.pick(["prepare the gym for an event", "process a stack of applications", "clean the school's greenhouse", "sort the donated clothing"]);
    const tDec = String(t.toNumber());
    const rate = frac(a + b, a * b);
    const rp = rate.n;
    const rq = rate.d;
    const quad = new Poly([-rq * k, rp * k - 2 * rq, rp]);
    const r2 = frac(0).sub(t.mul(k)).div(a); // other root of x^2 + (k-2t)x - kt
    const ans: AnswerSpec = { kind: "numeric", value: askSlow ? b : a, exact: String(askSlow ? b : a), display: String(askSlow ? b : a), requireExact: true, unit: "hours" };
    const distractors: Distractor[] = [
      { value: String(askSlow ? a : b), misconception: "concept-misread", feedback: askSlow ? "That is the faster person's time. The question asks for the SLOWER person." : "That is the slower person's time. The question asks for the FASTER person." },
      { value: r2.toString(), misconception: "extraneous-solution", feedback: "A time cannot be negative. Reject that root and use the positive one." },
    ];
    return {
      prompt: `${n1} and ${n2} work together to ${task}. Working together they finish in ${t.toNumber()} hours. Working alone, ${n2} takes ${k} hour${k === 1 ? "" : "s"} longer than ${n1}.\n\nHow many hours would ${askSlow ? n2 : n1} need working alone?`,
      answer: ans,
      answerDisplay: `${askSlow ? b : a}\\text{ hours}`,
      inputHint: "A whole number of hours",
      hints: [
        `Let $x$ be ${n1}'s time alone. Then ${n2}'s time is $x + ${k}$.`,
        `Add the rates: $\\frac{1}{x} + \\frac{1}{x + ${k}} = \\frac{1}{${tDec}}$. Multiply by the LCD to clear fractions.`,
        `You get a quadratic with one positive and one negative root. Times cannot be negative.`,
      ],
      solution: [
        { text: `Let $x$ = ${n1}'s time alone, so ${n2}'s time is $x + ${k}$. Rates add.`, math: `\\frac{1}{x} + \\frac{1}{x + ${k}} = \\frac{1}{${tDec}}` },
        { text: `The combined rate $\\frac{1}{${tDec}}$ equals $${rate.toTex()}$ of the job per hour. Multiply by the LCD $${rq}\\,x(x + ${k})$.`, math: `${rq}(x + ${k}) + ${rq}x = ${rp === 1 ? "" : rp}x(x + ${k})` },
        { text: "Collect everything on one side.", math: `${quad.toTex()} = 0` },
        { text: `Factor or use the quadratic formula: the roots are $x = ${a}$ and $x = ${r2.toTex()}$. A time cannot be negative, so $x = ${a}$.`, math: `x = ${a},\\quad x + ${k} = ${b}` },
        { text: `Check: $\\frac{1}{${a}} + \\frac{1}{${b}} = ${rate.toTex()}${rate.n === 1 ? "" : ` = \\frac{1}{${tDec}}`}$.` },
      ],
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["extraneous-solution", "concept-misread"],
      params: { a, b, k, t: t.toNumber(), askSlow },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; k: number; t: number; askSlow: boolean };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const problems: string[] = [];
    if (Math.abs(1 / p.a + 1 / p.b - 1 / p.t) > 1e-12) problems.push("rates do not sum to 1/t");
    if (p.b - p.a !== p.k) problems.push("difference of times is not k");
    if (q.answer.value !== (p.askSlow ? p.b : p.a)) problems.push("answer is not the requested time");
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* Distance / rate / time with a current or wind                        */
/* ------------------------------------------------------------------ */

export const workTravel: QuestionTemplate = {
  id: "u6.work-problems.travel",
  skillId: "u6.work-problems",
  title: "Rates with a current or wind",
  difficulties: [2, 3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "none",
  seconds: 220,
  generate({ rng, difficulty }) {
    if (difficulty === 2) {
      const built = search(rng, () => {
        const v = rng.int(10, 30);
        const c = rng.int(2, 8);
        const t = rng.int(2, 6);
        if (v - c < 4 || v + c <= v - c) return null;
        return { v, c, t, d1: t * (v + c), d2: t * (v - c) };
      });
      const { v, c, d1, d2, t } = built;
      const ans: AnswerSpec = { kind: "numeric", value: v, exact: String(v), display: String(v), requireExact: true, unit: "mph" };
      return {
        prompt: `A boat travels ${d1} miles downstream in the same time it takes to travel ${d2} miles upstream. The river's current is ${c} mph.\n\nWhat is the speed of the boat in still water, in mph?`,
        answer: ans,
        answerDisplay: `${v}\\text{ mph}`,
        inputHint: "A number of mph",
        hints: [
          "Let $x$ be the boat's speed in still water. Downstream the current ADDS to it; upstream it SUBTRACTS.",
          `Since $\\text{time} = \\frac{\\text{distance}}{\\text{speed}}$ and the times are equal: $\\frac{${d1}}{x + ${c}} = \\frac{${d2}}{x - ${c}}$.`,
          "Cross-multiply and solve the linear equation.",
        ],
        solution: [
          { text: "Equal times: distance ÷ speed is the same both ways. Downstream speed is $x + c$, upstream is $x - c$.", math: `\\frac{${d1}}{x + ${c}} = \\frac{${d2}}{x - ${c}}` },
          { text: "Cross-multiply.", math: `${d1}(x - ${c}) = ${d2}(x + ${c})` },
          { text: "Distribute and collect the $x$ terms.", math: `${d1 - d2}x = ${c * (d1 + d2)}` },
          { text: "Divide.", math: `x = ${v}\\text{ mph}` },
          { text: `Check: ${d1} ÷ ${v + c} = ${t} hours and ${d2} ÷ ${v - c} = ${t} hours.` },
        ],
        distractors: safeDistractors(ans, [
          { value: String(v + c), misconception: "concept-misread", feedback: "That is the DOWNSTREAM speed. The question asks for the speed in still water." },
          { value: String(v - c), misconception: "concept-misread", feedback: "That is the UPSTREAM speed. The question asks for the speed in still water." },
        ]),
        misconceptions: ["concept-misread", "sign-error"],
        params: { kind: 1, v, c, d1, d2, t },
      };
    }
    if (difficulty === 3) {
      const built = search(rng, () => {
        const p = rng.int(120, 300);
        const w = rng.int(10, 45);
        const t = rng.int(2, 4);
        return { p, w, t, d1: t * (p + w), d2: t * (p - w) };
      });
      const { p, w, d1, d2, t } = built;
      const ans: AnswerSpec = { kind: "numeric", value: w, exact: String(w), display: String(w), requireExact: true, unit: "mph" };
      return {
        prompt: `A plane flies at a steady ${p} mph in still air. In the same amount of time it can fly ${d1} miles with a tailwind or ${d2} miles into the same wind.\n\nWhat is the wind speed, in mph?`,
        answer: ans,
        answerDisplay: `${w}\\text{ mph}`,
        inputHint: "A number of mph",
        hints: [
          "Let $w$ be the wind speed. With the wind the speed is $p + w$; against it, $p - w$.",
          `Equal times: $\\frac{${d1}}{${p} + w} = \\frac{${d2}}{${p} - w}$.`,
          "Cross-multiply, then solve for $w$.",
        ],
        solution: [
          { text: "Equal times means the two distance ÷ speed fractions are equal.", math: `\\frac{${d1}}{${p} + w} = \\frac{${d2}}{${p} - w}` },
          { text: "Cross-multiply.", math: `${d1}(${p} - w) = ${d2}(${p} + w)` },
          { text: "Expand and gather the $w$ terms.", math: `${d1 * p - d2 * p} = ${d1 + d2}w` },
          { text: "Solve.", math: `w = ${w}\\text{ mph}` },
        ],
        distractors: safeDistractors(ans, [
          { value: String(p + w), misconception: "concept-misread", feedback: "That is the plane's speed with the wind, not the wind speed itself." },
          { value: String(p - w), misconception: "concept-misread", feedback: "That is the plane's ground speed against the wind, not the wind speed itself." },
        ]),
        misconceptions: ["concept-misread", "sign-error"],
        params: { kind: 2, p, w, d1, d2, t },
      };
    }
    if (difficulty === 4) {
      const built = search(rng, () => {
        const s = rng.int(30, 62);
        const k = rng.pick([4, 5, 6, 8, 10, 12, 20]);
        const t = rng.int(2, 5);
        return { s, k, t, d1: t * s, d2: t * (s + k) };
      });
      const { s, k, d1, d2, t } = built;
      const [n1, n2] = twoNames(rng);
      const ans: AnswerSpec = { kind: "numeric", value: s + k, exact: String(s + k), display: String(s + k), requireExact: true, unit: "mph" };
      return {
        prompt: `${n1} drives ${d1} miles in the same time ${n2} drives ${d2} miles. ${n2} drives ${k} mph faster than ${n1}.\n\nHow fast does ${n2} drive, in mph?`,
        answer: ans,
        answerDisplay: `${s + k}\\text{ mph}`,
        inputHint: "A number of mph",
        hints: [
          `Let $x$ be ${n1}'s speed. Then ${n2}'s speed is $x + ${k}$.`,
          `Equal times: $\\frac{${d1}}{x} = \\frac{${d2}}{x + ${k}}$.`,
          `Solving gives ${n1}'s speed — but the question asks about ${n2}.`,
        ],
        solution: [
          { text: `Let $x$ = ${n1}'s speed, so ${n2}'s speed is $x + ${k}$. The times are equal.`, math: `\\frac{${d1}}{x} = \\frac{${d2}}{x + ${k}}` },
          { text: "Cross-multiply.", math: `${d1}(x + ${k}) = ${d2}x` },
          { text: "Collect the $x$ terms and solve.", math: `${d1 * k} = ${d2 - d1}x \\Rightarrow x = ${s}` },
          { text: `That is ${n1}'s speed. ${n2} drives $x + ${k}$.`, math: `${s} + ${k} = ${s + k}\\text{ mph}` },
        ],
        distractors: safeDistractors(ans, [{ value: String(s), misconception: "concept-misread", feedback: `$x = ${s}$ is ${n1}'s speed. Re-read the question: it asks for ${n2}'s speed, $x + ${k}$.` }]),
        misconceptions: ["concept-misread"],
        params: { kind: 3, s, k, d1, d2, t },
      };
    }
    // Level 5: round trip with a known total time -> quadratic
    const built = search(rng, () => {
      const v = rng.int(8, 20);
      const c = rng.int(1, 6);
      const d = rng.int(10, 90);
      if (v - c < 3) return null;
      const T = frac(2 * d * v, v * v - c * c);
      if ([1, 2, 5, 10].indexOf(T.d) < 0 || T.toNumber() > 12) return null;
      return { v, c, d, T };
    });
    const { v, c, d, T } = built;
    const ans: AnswerSpec = { kind: "numeric", value: v, exact: String(v), display: String(v), requireExact: true, unit: "mph" };
    const Tn = T.toNumber();
    return {
      prompt: `A boat makes a round trip on a river with a ${c} mph current: ${d} miles upstream and then ${d} miles back downstream. The whole trip takes ${Tn} hours.\n\nWhat is the boat's speed in still water, in mph?`,
      answer: ans,
      answerDisplay: `${v}\\text{ mph}`,
      inputHint: "A number of mph",
      hints: [
        "Let $x$ be the speed in still water. Upstream time + downstream time = total time.",
        `$\\frac{${d}}{x - ${c}} + \\frac{${d}}{x + ${c}} = ${Tn}$. Multiply by the LCD $(x - ${c})(x + ${c})$.`,
        "You get a quadratic. Only the positive root makes sense (and must exceed the current).",
      ],
      solution: [
        { text: "Time = distance ÷ speed for each leg; the two times add to the total.", math: `\\frac{${d}}{x - ${c}} + \\frac{${d}}{x + ${c}} = ${Tn}` },
        { text: "Multiply every term by the LCD and expand.", math: `${d}(x + ${c}) + ${d}(x - ${c}) = ${Tn}(x^2 - ${c * c})` },
        { text: T.d > 1 ? "Simplify to a quadratic (multiply through by the denominator of the total time to clear the decimal)." : "Simplify to a quadratic.", math: `${T.n}x^2 - ${2 * d * T.d}x - ${T.n * c * c} = 0` },
        { text: "Solve (factor or quadratic formula). The negative root is rejected.", math: `x = ${v}\\text{ mph}` },
        { text: `Check: ${d} ÷ ${v - c} + ${d} ÷ ${v + c} = ${(d / (v - c) + d / (v + c)).toFixed(3).replace(/\.?0+$/, "")} hours.` },
      ],
      distractors: safeDistractors(ans, [
        { value: String(v - c), misconception: "concept-misread", feedback: "That is the upstream speed, not the speed in still water." },
        { value: String(v + c), misconception: "concept-misread", feedback: "That is the downstream speed, not the speed in still water." },
      ]),
      misconceptions: ["concept-misread", "extraneous-solution"],
      params: { kind: 4, v, c, d, T: Tn },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const problems: string[] = [];
    const ans = q.answer.value;
    if (p.kind === 1) {
      if (Math.abs(p.d1 / (ans + p.c) - p.d2 / (ans - p.c)) > 1e-9) problems.push("times differ");
    } else if (p.kind === 2) {
      if (Math.abs(p.d1 / (p.p + ans) - p.d2 / (p.p - ans)) > 1e-9) problems.push("times differ");
    } else if (p.kind === 3) {
      if (Math.abs(p.d1 / (ans - p.k) - p.d2 / ans) > 1e-9) problems.push("times differ");
    } else if (Math.abs(p.d / (ans - p.c) + p.d / (ans + p.c) - p.T) > 1e-9) problems.push("round-trip time differs");
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* Concentration model C(t) = k t / (t^2 + m)                           */
/* ------------------------------------------------------------------ */

export const workModel: QuestionTemplate = {
  id: "u6.work-problems.model",
  skillId: "u6.work-problems",
  title: "A rational concentration model",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric", "set", "interval"],
  calculator: "optional",
  seconds: 240,
  generate({ rng, difficulty }) {
    const drug = rng.pick(["antibiotic", "pain reliever", "allergy medicine", "vitamin supplement"]);
    if (difficulty === 3) {
      const k = rng.pick([20, 30, 40, 50, 60]);
      const m = rng.pick([4, 9, 16, 25, 36]);
      const t0 = rng.pick([2, 3, 4, 5, 6, 7, 8].filter((v) => v * v !== m && (k * v * 100) % (v * v + m) !== 0));
      const value = (k * t0) / (t0 * t0 + m);
      const ans: AnswerSpec = { kind: "numeric", value, places: 2, unit: "mg/L", display: `\\approx ${round(value, 2)}` };
      return {
        prompt: `After taking a dose of ${drug}, the concentration in a patient's blood (in mg/L) is modeled by\n\n$$C(t) = \\frac{${k}t}{t^2 + ${m}}$$\n\nwhere $t$ is the number of hours after the dose. Find the concentration ${t0} hours after the dose. Round to the nearest hundredth.`,
        answer: ans,
        answerDisplay: `C(${t0}) \\approx ${round(value, 2)}\\text{ mg/L}`,
        calculator: "required",
        inputHint: "A decimal rounded to 2 places",
        hints: ["Substitute $t$ into BOTH the numerator and the denominator.", `Numerator: $${k}(${t0}) = ${k * t0}$. Denominator: $${t0}^2 + ${m}$.`, "Divide, then round."],
        solution: [
          { text: `Substitute $t = ${t0}$.`, math: `C(${t0}) = \\frac{${k}(${t0})}{${t0}^2 + ${m}}` },
          { text: "Evaluate the numerator and the denominator separately (square first).", math: `= \\frac{${k * t0}}{${t0 * t0 + m}}` },
          { text: "Divide and round to two decimals.", math: `\\approx ${round(value, 2)}` },
        ],
        distractors: safeDistractors(ans, [
          { value: String(round((k * t0) / (t0 + m), 2)), misconception: "order-of-operations", feedback: "Square $t$ first: the denominator is $t^2 + " + m + "$, not $t + " + m + "$." },
          { value: String(round((k * t0) / (t0 * t0) + m, 2)), misconception: "order-of-operations", feedback: "The whole denominator $t^2 + " + m + "$ divides the numerator — put it in parentheses on a calculator." },
        ]),
        misconceptions: ["order-of-operations"],
        params: { mode: "eval", k, m, t0 },
      };
    }
    const built = search(rng, () => {
      const t1 = rng.pick([1, 1.5, 2, 2.5, 3, 4, 5]);
      const t2 = rng.pick([6, 8, 9, 10, 12, 15, 16, 20]);
      const c = rng.pick([2, 3, 4, 5, 6]);
      const m = t1 * t2;
      const k = c * (t1 + t2);
      if (!Number.isInteger(m) || !Number.isInteger(k) || k > 90) return null;
      return { t1, t2, c, m, k };
    });
    const { t1, t2, c, m, k } = built;
    const f1 = Frac.of(t1);
    const f2 = Frac.of(t2);
    const setAns = setSpec([f1, f2], `t = ${valsTex([f1, f2])}`);
    const prompt = `After taking a dose of ${drug}, the concentration in a patient's blood (in mg/L) is modeled by\n\n$$C(t) = \\frac{${k}t}{t^2 + ${m}}$$\n\nwhere $t$ is the number of hours after the dose.`;
    const solution = [
      { text: `Set $C(t) = ${c}$ and clear the denominator by multiplying by $t^2 + ${m}$ (it is never zero).`, math: `${k}t = ${c}(t^2 + ${m})` },
      { text: "Move everything to one side.", math: `${c}t^2 - ${k}t + ${c * m} = 0` },
      { text: `Divide by ${c} and factor.`, math: `t^2 - ${frac(k, c).toTex()}t + ${m} = 0 \\Rightarrow (t - ${f1.toTex()})(t - ${f2.toTex()}) = 0` },
      { text: "Both roots are positive times, so both are valid.", math: `t = ${f1.toTex()}\\ \\text{or}\\ t = ${f2.toTex()}` },
    ];
    const hints = [
      `Set $C(t) = ${c}$ and multiply both sides by $t^2 + ${m}$.`,
      `You get $${c}t^2 - ${k}t + ${c * m} = 0$. Divide by ${c} first.`,
      "Factor the quadratic. Both roots are positive, so both are meaningful here.",
    ];
    if (difficulty === 4) {
      return {
        prompt: `${prompt}\n\nAt what times is the concentration exactly ${c} mg/L? List all times in hours, separated by commas.`,
        answer: setAns,
        answerDisplay: `t = ${valsTex([f1, f2])}`,
        inputHint: "Times separated by commas, like 2, 8",
        hints,
        solution,
        distractors: safeDistractors(setAns, [
          { value: valsPlain([f1]), misconception: "missed-solution", feedback: "A quadratic gives two solutions, and the concentration reaches this level twice: on the way up and on the way down." },
          { value: valsPlain([f2]), misconception: "missed-solution", feedback: "A quadratic gives two solutions, and the concentration reaches this level twice: on the way up and on the way down." },
        ]),
        misconceptions: ["missed-solution"],
        params: { mode: "solve", k, m, c, t1, t2 },
      };
    }
    const intervalAns: AnswerSpec = { kind: "interval", parts: [{ lo: t1, hi: t2, loClosed: true, hiClosed: true }], notation: "any", variable: "t", display: `\\left[${f1.toTex()},\\ ${f2.toTex()}\\right]` };
    return {
      prompt: `${prompt}\n\nThe medicine is effective whenever the concentration is at least ${c} mg/L.\n\n(a) At what times is the concentration exactly ${c} mg/L?\n\n(b) For which times $t$ is the medicine effective? Write your answer in interval notation.`,
      answer: {
        kind: "composite",
        parts: [
          { id: "times", label: `(a) Times when $C(t) = ${c}$`, answer: setAns, inputHint: "separated by commas" },
          { id: "interval", label: "(b) Effective times, in interval notation", answer: intervalAns, inputHint: "like [1, 5]" },
        ],
        display: `t = ${valsTex([f1, f2])};\\ \\left[${f1.toTex()},\\ ${f2.toTex()}\\right]`,
      },
      answerDisplay: `t = ${valsTex([f1, f2])};\\quad \\left[${f1.toTex()},\\ ${f2.toTex()}\\right]`,
      hints: [...hints.slice(0, 2), `For part (b): the concentration is above ${c} between the two times you found.`],
      solution: [
        ...solution,
        { text: `Between the two times the curve is above ${c}. At exactly those times it equals ${c}, so the endpoints are included.`, math: `\\left[${f1.toTex()},\\ ${f2.toTex()}\\right]` },
      ],
      misconceptions: ["missed-solution", "inequality-direction"],
      params: { mode: "interval", k, m, c, t1, t2 },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; k: number; m: number; c?: number; t1?: number; t2?: number; t0?: number };
    const C = (t: number) => (p.k * t) / (t * t + p.m);
    const problems: string[] = [];
    if (p.mode === "eval") {
      if (q.answer.kind !== "numeric" || Math.abs(C(p.t0!) - q.answer.value) > 1e-12) problems.push("evaluation mismatch");
      return problems;
    }
    for (const t of [p.t1!, p.t2!]) if (Math.abs(C(t) - p.c!) > 1e-9) problems.push(`C(${t}) != ${p.c}`);
    // the concentration exceeds c strictly between the roots and is below c outside
    const mid = (p.t1! + p.t2!) / 2;
    if (C(mid) <= p.c!) problems.push("C should exceed c between the roots");
    if (C(p.t1! / 2) >= p.c! || C(p.t2! * 2) >= p.c!) problems.push("C should be below c outside the roots");
    return problems;
  },
};

type _Q = Question;
void (null as unknown as _Q);
