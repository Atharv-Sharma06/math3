/**
 * u8.data-analysis
 */
import type { Rng } from "@/lib/math/rng";
import type { Diagram, QuestionTemplate, Distractor } from "../../types";
import { buildChoice, cap, rp, txt, type Opt } from "./shared";

/* ---------- small statistics helpers (independent of rendering) ---------- */

const sortAsc = (a: number[]) => [...a].sort((x, y) => x - y);
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const mean = (a: number[]) => sum(a) / a.length;
function median(sorted: number[]): number {
  const n = sorted.length;
  const m = Math.floor(n / 2);
  return n % 2 ? sorted[m]! : (sorted[m - 1]! + sorted[m]!) / 2;
}
/** Quartiles by the median-of-halves method (median excluded for odd n), as on a TI-84. */
function quartiles(a: number[]): { q1: number; q3: number } {
  const s = sortAsc(a);
  const m = Math.floor(s.length / 2);
  const lower = s.slice(0, m);
  const upper = s.slice(s.length % 2 ? m + 1 : m);
  return { q1: median(lower), q3: median(upper) };
}
function outliers(a: number[]): number[] {
  const { q1, q3 } = quartiles(a);
  const iqr = q3 - q1;
  return a.filter((v) => v < q1 - 1.5 * iqr || v > q3 + 1.5 * iqr);
}

interface Scenario {
  what: string; // "quiz scores"
  unit: string;
  lo: number;
  hi: number;
  axis: string;
  /** False when the quantity has a natural ceiling, so a planted high outlier would be impossible. */
  canOutlier: boolean;
}
const SCENARIOS: Scenario[] = [
  { what: "scores on a 50-point quiz", unit: "points", lo: 22, hi: 48, axis: "Score (points)", canOutlier: false },
  { what: "minutes of homework done last night", unit: "minutes", lo: 15, hi: 90, axis: "Minutes", canOutlier: true },
  { what: "numbers of text messages sent in one day", unit: "messages", lo: 10, hi: 80, axis: "Messages sent", canOutlier: true },
  { what: "heights, in inches,", unit: "inches", lo: 60, hi: 78, axis: "Height (inches)", canOutlier: false },
  { what: "times, in seconds, to run 100 meters", unit: "seconds", lo: 12, hi: 24, axis: "Time (seconds)", canOutlier: false },
  { what: "daily steps, in hundreds,", unit: "hundreds of steps", lo: 40, hi: 120, axis: "Steps (hundreds)", canOutlier: true },
];

function dotDiagram(sc: Scenario, data: number[], chart: "dot" | "box" | "histogram" = "dot"): Diagram {
  return { type: "stat", chart, data: sortAsc(data), xLabel: sc.axis, caption: `Data: ${sc.what.replace(/,$/, "")}.` };
}

function ints(rng: Rng, n: number, lo: number, hi: number): number[] {
  return Array.from({ length: n }, () => rng.int(lo, hi));
}

export const dataSummary: QuestionTemplate = {
  id: "u8.data-analysis.summary",
  skillId: "u8.data-analysis",
  title: "Center and spread from a data display",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "graph-interpretation"],
  calculator: "optional",
  seconds: 100,
  generate({ rng, difficulty }) {
    // Difficulty 4 and 5 plant high outliers, so they need a quantity with no natural ceiling.
    const sc = rng.pick(difficulty >= 4 ? SCENARIOS.filter((x) => x.canOutlier) : SCENARIOS);
    const span = sc.hi - sc.lo;
    type Kind = "median" | "range" | "mean" | "iqr" | "outliers" | "drop";
    const kind: Kind = difficulty === 1 ? rng.pick(["median", "range"]) : difficulty === 2 ? "mean" : difficulty === 3 ? "iqr" : difficulty === 4 ? "outliers" : "drop";
    let data: number[];
    let prompt: string;
    let value: number;
    let hints: string[];
    let steps: { text: string; math?: string }[];
    let dist: { value: string; misconception: "arithmetic" | "concept-misread" | "order-of-operations"; feedback: string }[] = [];
    let disp: string;

    if (kind === "median" || kind === "range") {
      const n = rng.pick([7, 9, 11]);
      do data = ints(rng, n, sc.lo, sc.hi);
      while (new Set(data).size < Math.min(n - 1, span - 1) || Math.max(...data) === Math.min(...data));
      const s = sortAsc(data);
      if (kind === "median") {
        value = median(s);
        prompt = `The dot plot shows ${sc.what} for ${n} students. What is the **median**?`;
        hints = ["Put the values in order from least to greatest.", `With ${n} values, the median is the ${(n + 1) / 2}th value in order.`];
        steps = [
          { text: "List the values in order.", math: s.join(",\\; ") },
          { text: `There are ${n} values, so the median is the middle (${(n + 1) / 2}th) one.` },
          { text: "Read it off.", math: `\\text{median} = ${value}` },
        ];
        disp = `\\text{median} = ${value}`;
        const unsortedMid = data[(n - 1) / 2]!;
        dist = [
          { value: String(rp(mean(s), 3)), misconception: "concept-misread", feedback: "That is the mean. The median is the middle value of the ordered list." },
          { value: String(s[s.length - 1]! - s[0]!), misconception: "concept-misread", feedback: "That is the range, max minus min." },
          { value: String(unsortedMid), misconception: "order-of-operations", feedback: "Sort the data first. The median is the middle of the ORDERED list." },
        ];
      } else {
        value = s[s.length - 1]! - s[0]!;
        prompt = `The dot plot shows ${sc.what} for ${n} students. What is the **range**?`;
        hints = ["Range = largest value minus smallest value.", "Find the farthest-left and farthest-right dots."];
        steps = [
          { text: "Find the smallest and largest values on the dot plot.", math: `\\min = ${s[0]},\\quad \\max = ${s[s.length - 1]}` },
          { text: "Subtract.", math: `${s[s.length - 1]} - ${s[0]} = ${value}` },
        ];
        disp = `\\text{range} = ${value}`;
        dist = [
          { value: String(s[s.length - 1]), misconception: "concept-misread", feedback: "That is the maximum. The range is max minus min." },
          { value: String(rp(median(s), 3)), misconception: "concept-misread", feedback: "That is the median. The range measures spread: max minus min." },
        ];
      }
    } else if (kind === "mean") {
      const n = rng.pick([5, 8, 10]);
      do data = ints(rng, n, sc.lo, sc.hi);
      while (sum(data) % n === 0 || new Set(data).size < 3);
      value = mean(data);
      const s = sortAsc(data);
      prompt = `The dot plot shows ${sc.what} for ${n} students. Find the **mean**. Give an exact decimal.`;
      hints = ["The mean is the sum of all the values divided by how many values there are.", "Read each dot's value from the axis, add them, then divide."];
      steps = [
        { text: "Read all the values from the dot plot and add them.", math: `${s.join(" + ")} = ${sum(s)}` },
        { text: `Divide by the number of values, ${n}.`, math: `\\bar{x} = \\frac{${sum(s)}}{${n}} = ${value}` },
      ];
      disp = `\\bar{x} = ${value}`;
      dist = [
        { value: String(rp(median(s), 3)), misconception: "concept-misread", feedback: "That is the median. The mean uses every value: add them and divide by the count." },
        { value: String(sum(s)), misconception: "arithmetic", feedback: "That is the total. Divide it by the number of values." },
        { value: String(rp(sum(s) / (n - 1), 3)), misconception: "arithmetic", feedback: `Divide by the number of values, ${n}.` },
      ];
    } else if (kind === "iqr") {
      const n = rng.pick([8, 10, 12]);
      do data = ints(rng, n, sc.lo, sc.hi);
      while (new Set(data).size < Math.min(n - 2, span - 2));
      const q = quartiles(data);
      value = q.q3 - q.q1;
      const s = sortAsc(data);
      const m = n / 2;
      prompt = `The dot plot shows ${sc.what} for ${n} students. Find the **interquartile range (IQR)**. Use the median of the lower half for $Q_1$ and the median of the upper half for $Q_3$.`;
      hints = ["Split the ordered data into a lower half and an upper half.", "Q1 is the median of the lower half; Q3 is the median of the upper half.", "IQR = Q3 − Q1."];
      steps = [
        { text: "Order the values and split them into two halves.", math: `\\text{lower: } ${s.slice(0, m).join(", ")} \\qquad \\text{upper: } ${s.slice(m).join(", ")}` },
        { text: "Find the median of each half.", math: `Q_1 = ${q.q1}, \\quad Q_3 = ${q.q3}` },
        { text: "Subtract.", math: `\\text{IQR} = ${q.q3} - ${q.q1} = ${value}` },
      ];
      disp = `\\text{IQR} = ${value}`;
      dist = [
        { value: String(s[s.length - 1]! - s[0]!), misconception: "concept-misread", feedback: "That is the range. The IQR is Q3 − Q1, the spread of the middle half." },
        { value: String(q.q3), misconception: "concept-misread", feedback: "That is Q3. Subtract Q1 to get the IQR." },
      ];
    } else if (kind === "outliers") {
      // 12 values in a tight cluster plus 0-2 planted extremes, with no value exactly on a fence
      const n = 12;
      const planted = rng.int(0, 2);
      let cand: number[] = [];
      for (let tries = 0; tries < 200; tries++) {
        cand = ints(rng, n, sc.lo + Math.floor(span * 0.3), sc.lo + Math.floor(span * 0.6));
        for (const idx of rng.sample([...Array(n).keys()], planted)) cand[idx] = sc.hi + rng.int(span, span * 2);
        if (fencesClear(cand)) break;
      }
      data = cand;
      const q = quartiles(data);
      const iqr = q.q3 - q.q1;
      const lowF = q.q1 - 1.5 * iqr;
      const highF = q.q3 + 1.5 * iqr;
      value = outliers(data).length;
      const s = sortAsc(data);
      prompt = `The dot plot shows ${sc.what} for ${n} students. A value is an **outlier** if it is more than $1.5 \\times \\text{IQR}$ below $Q_1$ or above $Q_3$ (use the median of each half for the quartiles).\n\nHow many outliers are in the data?`;
      hints = ["Find Q1 and Q3, then the IQR.", "Compute the fences: Q1 − 1.5·IQR and Q3 + 1.5·IQR.", "Count the values outside the fences."];
      steps = [
        { text: "Order the data and find the quartiles.", math: `Q_1 = ${q.q1},\\; Q_3 = ${q.q3},\\; \\text{IQR} = ${iqr}` },
        { text: "Compute the fences.", math: `${q.q1} - 1.5(${iqr}) = ${lowF}, \\qquad ${q.q3} + 1.5(${iqr}) = ${highF}` },
        { text: `Count the values below ${lowF} or above ${highF}. Largest value is ${s[s.length - 1]}, smallest is ${s[0]}.`, math: `\\text{outliers} = ${value}` },
      ];
      disp = `${value}`;
      dist = ([
        { value: String(value + 1), misconception: "concept-misread", feedback: "Check each candidate against the fences; a value that merely looks far away might still be inside them." },
        { value: String(Math.max(0, value - 1)), misconception: "concept-misread", feedback: "Check both fences, including the lower one." },
      ] as typeof dist).filter((d) => Number(d.value) !== value);
    } else {
      // drop: effect of removing one outlier on the mean (n = 5 -> 4 values, both terminating)
      const baseLo = sc.lo + Math.floor(span * 0.2);
      const base = ints(rng, 4, baseLo, baseLo + Math.max(4, Math.floor(span * 0.2)));
      const out = sc.hi + rng.int(Math.max(15, span), Math.max(30, span * 2));
      data = [...base, out];
      const m5 = mean(data);
      const m4 = mean(base);
      value = m5 - m4;
      const s = sortAsc(data);
      prompt = `The dot plot shows ${sc.what} for 5 students. One value, ${out}, is far from the others (an outlier).\n\nBy how much does the mean **decrease** when the outlier is removed? (Mean with the outlier minus mean without it.)`;
      hints = ["Find the mean of all 5 values, then the mean of the 4 remaining values.", "Subtract: (mean with) − (mean without).", "The outlier pulls the mean up, so the answer is positive."];
      steps = [
        { text: "Mean with all 5 values.", math: `\\frac{${sum(data)}}{5} = ${m5}` },
        { text: `Remove the outlier ${out}; the 4 remaining values sum to ${sum(base)}.`, math: `\\frac{${sum(base)}}{4} = ${m4}` },
        { text: "Subtract.", math: `${m5} - ${m4} = ${rp(value, 4)}` },
      ];
      disp = `${rp(value, 4)}`;
      dist = [
        { value: String(rp(m5, 4)), misconception: "concept-misread", feedback: "That is the mean with the outlier. The question asks for how much it changes." },
        { value: String(rp(out - m4, 4)), misconception: "arithmetic", feedback: "Compare the two MEANS, not the outlier with the new mean." },
        { value: String(rp(median(sortAsc(data)) - median(sortAsc(base)), 4)), misconception: "concept-misread", feedback: "That is the change in the median. The question asks about the mean." },
      ];
      void s;
    }
    value = rp(value, 6);
    // distractors must not equal the answer
    dist = dist.filter((d) => Math.abs(Number(d.value) - value) > 1e-6);
    return {
      prompt,
      diagram: dotDiagram(sc, data),
      answer: { kind: "numeric", value, exact: String(value), display: String(value) },
      answerDisplay: disp,
      inputHint: "A number (decimals allowed)",
      hints,
      solution: steps,
      distractors: dist,
      misconceptions: ["concept-misread"],
      calculator: kind === "mean" || kind === "drop" ? "optional" : "none",
      params: { kind, data },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; data: number[] };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const d = p.data;
    const a = q.answer.value;
    const s = sortAsc(d);
    let e: number;
    switch (p.kind) {
      case "median":
        e = s.length % 2 ? s[(s.length - 1) / 2]! : (s[s.length / 2 - 1]! + s[s.length / 2]!) / 2;
        break;
      case "range":
        e = Math.max(...d) - Math.min(...d);
        break;
      case "mean":
        e = d.reduce((x, y) => x + y) / d.length;
        break;
      case "iqr": {
        const h = s.length / 2;
        const med = (x: number[]) => (x.length % 2 ? x[(x.length - 1) / 2]! : (x[x.length / 2 - 1]! + x[x.length / 2]!) / 2);
        e = med(s.slice(h)) - med(s.slice(0, h));
        break;
      }
      case "outliers": {
        const h = s.length / 2;
        const med = (x: number[]) => (x.length % 2 ? x[(x.length - 1) / 2]! : (x[x.length / 2 - 1]! + x[x.length / 2]!) / 2);
        const q1 = med(s.slice(0, h));
        const q3 = med(s.slice(h));
        const lo = q1 - 1.5 * (q3 - q1);
        const hi = q3 + 1.5 * (q3 - q1);
        e = d.filter((v) => v < lo || v > hi).length;
        // no value sits exactly on a fence (would make the rule ambiguous)
        if (d.some((v) => v === lo || v === hi)) return ["value on a fence"];
        break;
      }
      default: {
        const mx = Math.max(...d);
        const rest = d.filter((_, i) => i !== d.indexOf(mx));
        e = d.reduce((x, y) => x + y) / d.length - rest.reduce((x, y) => x + y) / rest.length;
      }
    }
    return Math.abs(a - e) < 1e-6 ? [] : [`answer ${a} != recomputed ${e}`];
  },
};

function fencesClear(a: number[]): boolean {
  const { q1, q3 } = quartiles(a);
  const iqr = q3 - q1;
  if (iqr === 0) return false;
  return !a.some((v) => v === q1 - 1.5 * iqr || v === q3 + 1.5 * iqr);
}

/* ------------------------------------------------------------------ */
/* u8.data-analysis.choose-measure                                     */
/* ------------------------------------------------------------------ */

export const dataChooseMeasure: QuestionTemplate = {
  id: "u8.data-analysis.choose-measure",
  skillId: "u8.data-analysis",
  title: "Choose the right center and spread",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice", "graph-interpretation"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const hasOutlier = rng.chance(0.5);
    const sc = rng.pick(hasOutlier ? SCENARIOS.filter((x) => x.canOutlier) : SCENARIOS);
    const span = sc.hi - sc.lo;
    let data: number[] = [];
    for (let tries = 0; tries < 100; tries++) {
      const n = 12;
      data = Array.from({ length: n }, () => rng.int(sc.lo + Math.floor(span * 0.25), sc.lo + Math.floor(span * 0.6)));
      if (hasOutlier) data[rng.int(0, n - 1)] = sc.hi + rng.int(Math.floor(span * 0.8), span * 2);
      if (!fencesClear(data)) continue;
      if ((outliers(data).length > 0) === hasOutlier) break;
    }
    const out = outliers(data);
    const flagged = out.length > 0;
    const correctLabel = flagged ? "Median and IQR" : "Mean and standard deviation";
    const wrongLabel = flagged ? "Mean and standard deviation" : "Median and IQR";
    const chart = difficulty === 4 ? "box" : "dot";
    const correct: Opt = { label: correctLabel };
    const wrong: Opt[] = [
      {
        label: wrongLabel,
        misconception: "concept-misread",
        feedback: flagged
          ? "Outliers pull the mean and standard deviation toward them. With outliers, use the median and IQR, which resist extreme values."
          : "With no outliers and a fairly symmetric shape, the mean and standard deviation use all the data and are the better summary.",
      },
    ];
    if (difficulty >= 3) {
      wrong.push(
        { label: "Mean and IQR", misconception: "concept-misread", feedback: "Pair them correctly: mean goes with standard deviation; median goes with IQR." },
        { label: "Median and standard deviation", misconception: "concept-misread", feedback: "Pair them correctly: median goes with IQR; mean goes with standard deviation." },
      );
    }
    const { answer } = buildChoice(rng, correct, wrong);
    const q = quartiles(data);
    const iqr = q.q3 - q.q1;
    return {
      prompt: `The graph shows ${sc.what} for 12 students.\n\nWhich pair of measures best describes the center and spread of these data?`,
      diagram: dotDiagram(sc, data, chart),
      answer,
      answerDisplay: txt(correctLabel),
      hints: ["Look for any values that sit far away from the rest of the data.", "If there are outliers, use the median and IQR. If not, the mean and standard deviation are fine."],
      solution: [
        { text: "Check for outliers with the fences $Q_1 - 1.5\\cdot\\text{IQR}$ and $Q_3 + 1.5\\cdot\\text{IQR}$.", math: `Q_1 = ${q.q1},\\; Q_3 = ${q.q3},\\; \\text{IQR} = ${iqr}` },
        { text: flagged ? `The value${out.length > 1 ? "s" : ""} ${out.join(", ")} lie${out.length > 1 ? "" : "s"} beyond the fences, so there ${out.length > 1 ? "are outliers" : "is an outlier"}.` : "No value lies beyond the fences, so there are no outliers." },
        { text: flagged ? "Outliers distort the mean and standard deviation, so use the **median and IQR**." : "Without outliers, the **mean and standard deviation** use all the data and describe it well." },
      ],
      misconceptions: ["concept-misread"],
      calculator: "none",
      params: { data, flagged, correctLabel },
    };
  },
  verify(q) {
    if (q.answer.kind !== "choice") return ["expected choice"];
    const p = q.params as { data: number[]; flagged: boolean; correctLabel: string };
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    const f = outliers(p.data).length > 0;
    return f === p.flagged && opt.label === (f ? "Median and IQR" : "Mean and standard deviation") ? [] : ["inconsistent"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.data-analysis.empirical                                          */
/* ------------------------------------------------------------------ */

const NORMALS: { what: string; be: string; unit: string; means: number[]; sds: number[] }[] = [
  { what: "heights of adult women", be: "are", unit: "inches", means: [63, 64, 64.5, 65], sds: [2, 2.5, 3] },
  { what: "scores on a placement exam", be: "are", unit: "points", means: [70, 72, 75, 80], sds: [4, 5, 6, 8, 10] },
  { what: "battery life of a phone model", be: "is", unit: "hours", means: [10, 12, 14, 16], sds: [1, 1.5, 2] },
  { what: "daily commute times in a city", be: "are", unit: "minutes", means: [24, 28, 30, 35], sds: [4, 5, 6] },
  { what: "weights of bags of rice labeled 50 pounds", be: "are", unit: "pounds", means: [50, 51, 52], sds: [0.5, 1, 1.5] },
];

/** Percent of a normal distribution between z-scores using the 68-95 rule (integer z in [-2, 2]). */
function pctBetween(z1: number, z2: number): number {
  // cumulative percent below z using 50 + half-bands: 0-1: 34, 1-2: 13.5, beyond 2: 2.5
  const cum = (z: number) => {
    const a = Math.abs(z);
    const half = a <= 0 ? 0 : a <= 1 ? 34 * a : a <= 2 ? 34 + 13.5 * (a - 1) : 50;
    return z < 0 ? 50 - half : 50 + half;
  };
  return cum(z2) - cum(z1);
}

export const dataEmpirical: QuestionTemplate = {
  id: "u8.data-analysis.empirical",
  skillId: "u8.data-analysis",
  title: "Mean ± standard deviation intervals",
  difficulties: [2, 3, 4, 5],
  formats: ["interval", "numeric", "word-problem"],
  calculator: "optional",
  seconds: 80,
  generate({ rng, difficulty }) {
    const nd = rng.pick(NORMALS);
    const mu = rng.pick(nd.means);
    const s = rng.pick(nd.sds);
    const desc = `${nd.what} (in ${nd.unit}) ${nd.be} approximately normally distributed with mean ${mu} and standard deviation ${s}`;
    if (difficulty <= 3) {
      const k = difficulty === 2 ? 2 : rng.pick([1, 2]);
      const pct = k === 1 ? 68 : 95;
      const lo = mu - k * s;
      const hi = mu + k * s;
      return {
        prompt: `The ${desc}.\n\nBetween what two values do about ${pct}% of the data fall? Write your answer as an interval $(\\text{low}, \\text{high})$.`,
        answer: { kind: "interval", parts: [{ lo, hi, loClosed: false, hiClosed: false }], notation: "interval", display: `(${lo}, ${hi})` },
        answerDisplay: `(${lo},\\; ${hi})`,
        inputHint: "An interval like (60, 70)",
        hints: [`About ${pct}% of the data lie within ${k} standard deviation${k > 1 ? "s" : ""} of the mean.`, `Compute mean − ${k === 1 ? "" : k + " × "}SD and mean + ${k === 1 ? "" : k + " × "}SD.`],
        solution: [
          { text: `For a normal distribution, about ${pct}% of values lie within ${k} standard deviation${k > 1 ? "s" : ""} of the mean (the 68–95 rule).` },
          { text: "Compute the endpoints.", math: `${mu} - ${k}(${s}) = ${lo}, \\qquad ${mu} + ${k}(${s}) = ${hi}` },
          { text: "Write the interval.", math: `(${lo},\\; ${hi})` },
        ],
        distractors: [
          { lo: mu - s, hi: mu + s, misconception: "concept-misread" as const, feedback: "One standard deviation each way captures about 68% of the data; for 95% go out two standard deviations." },
          { lo: mu - (k + 1) * s, hi: mu + (k + 1) * s, misconception: "concept-misread" as const, feedback: "That goes out one standard deviation too far." },
          { lo: mu - s * k * 2, hi: mu + s * k * 2, misconception: "arithmetic" as const, feedback: "Go out k standard deviations from the mean, not 2k." },
        ]
          .filter((d, i, arr) => !(d.lo === lo && d.hi === hi) && arr.findIndex((e) => e.lo === d.lo && e.hi === d.hi) === i)
          .map((d) => ({ value: `(${d.lo}, ${d.hi})`, misconception: d.misconception, feedback: d.feedback })),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "interval", mu, s, k, lo, hi },
      };
    }
    // numeric percent (d4) or count (d5)
    const bands: { z1: number; z2: number; text: (m: number, sd: number) => string }[] = [
      { z1: -1, z2: 2, text: (m, sd) => `between ${m - sd} and ${m + 2 * sd}` },
      { z1: -2, z2: 1, text: (m, sd) => `between ${m - 2 * sd} and ${m + sd}` },
      { z1: 1, z2: 99, text: (m, sd) => `greater than ${m + sd}` },
      { z1: -99, z2: -2, text: (m, sd) => `less than ${m - 2 * sd}` },
      { z1: 1, z2: 2, text: (m, sd) => `between ${m + sd} and ${m + 2 * sd}` },
      { z1: -99, z2: 1, text: (m, sd) => `less than ${m + sd}` },
    ];
    const b = rng.pick(bands);
    const pct = pctBetween(b.z1, b.z2);
    const pctExact = rp(pct, 2);
    const phrase = b.text(mu, s);
    if (difficulty === 4) {
      return {
        prompt: `The ${desc}.\n\nUsing the 68–95 rule, about what percent of the data are ${phrase}?`,
        answer: { kind: "numeric", value: pctExact, unit: "%", exact: String(pctExact), display: `${pctExact}\\%` },
        answerDisplay: `${pctExact}\\%`,
        inputHint: "A percent, like 13.5",
        hints: ["Convert the values into numbers of standard deviations from the mean.", "Use the bands: 34% from the mean to 1 SD, 13.5% from 1 to 2 SD, and 2.5% beyond 2 SD on each side.", "Add the bands that lie inside the region."],
        solution: [
          { text: `Convert endpoints to z-scores: ${phrase} means ${describeZ(b.z1, b.z2)}.` },
          { text: "Use the bands on each side of the mean: 34%, 13.5%, 2.5%." },
          { text: "Add the bands that lie in the region.", math: `${pctExact}\\%` },
        ],
        distractors: ([
          { value: "68", misconception: "concept-misread", feedback: "68% is only the region within 1 SD of the mean. Work out which bands your region covers." },
          { value: "95", misconception: "concept-misread", feedback: "95% is only the region within 2 SD of the mean on both sides." },
        ] as Distractor[]).filter((d) => Number(d.value) !== pctExact),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "pct", mu, s, z1: b.z1, z2: b.z2, pct: pctExact },
      };
    }
    const N = rng.pick([200, 400, 600, 800, 1000]);
    const cnt = (N * pctExact) / 100;
    return {
      prompt: `The ${desc}. A sample of ${N} such values is collected, and the sample is also approximately normal.\n\nAbout how many of the ${N} values would you expect to be ${phrase}? (Use the 68–95 rule.)`,
      answer: { kind: "numeric", value: cnt, exact: String(cnt), display: String(cnt), tolerance: 0 },
      answerDisplay: `${cnt}`,
      inputHint: "A whole number",
      hints: ["First find the percent of the data in that region using the 68–95 rule.", "Then take that percent of the sample size."],
      solution: [
        { text: `Convert to z-scores: ${phrase} means ${describeZ(b.z1, b.z2)}.` },
        { text: `By the 68–95 rule about ${pctExact}% of the data lie in this region.` },
        { text: "Take that percent of the sample.", math: `${N} \\times ${rp(pctExact / 100, 4)} = ${cnt}` },
      ],
      distractors: ([
        { value: String(pctExact), misconception: "concept-misread", feedback: "That is the percent. The question asks for a number of values out of the sample." },
        { value: String(rp(N * 0.68, 4)), misconception: "concept-misread", feedback: "68% applies only to the region within 1 SD of the mean on both sides." },
      ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - cnt) > 1e-9),
      misconceptions: ["concept-misread"],
      calculator: "optional",
      params: { kind: "count", mu, s, z1: b.z1, z2: b.z2, pct: pctExact, N, cnt },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; mu: number; s: number; k?: number; lo?: number; hi?: number; z1?: number; z2?: number; N?: number };
    if (p.kind === "interval") {
      if (q.answer.kind !== "interval") return ["expected interval"];
      const part = q.answer.parts[0]!;
      return part.lo === p.mu - p.k! * p.s && part.hi === p.mu + p.k! * p.s ? [] : ["interval mismatch"];
    }
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // recompute by summing elementary bands
    const bandsList = [
      { a: -99, b: -2, w: 2.5 },
      { a: -2, b: -1, w: 13.5 },
      { a: -1, b: 0, w: 34 },
      { a: 0, b: 1, w: 34 },
      { a: 1, b: 2, w: 13.5 },
      { a: 2, b: 99, w: 2.5 },
    ];
    let pct = 0;
    for (const bd of bandsList) if (bd.a >= p.z1! && bd.b <= p.z2!) pct += bd.w;
    const want = p.kind === "pct" ? pct : (p.N! * pct) / 100;
    return Math.abs(q.answer.value - want) < 1e-9 ? [] : [`got ${q.answer.value}, want ${want}`];
  },
};

function describeZ(z1: number, z2: number): string {
  const f = (z: number) => (z === 0 ? "the mean" : `${Math.abs(z)} SD ${z < 0 ? "below" : "above"} the mean`);
  if (z1 <= -99) return `less than ${f(z2)}`;
  if (z2 >= 99) return `greater than ${f(z1)}`;
  return `from ${f(z1)} to ${f(z2)}`;
}

export { cap };
