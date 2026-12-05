/**
 * u8.margin-of-error and u8.confidence-interval
 *
 * Conventions used throughout (stated in every prompt that needs them):
 *  - Quick estimate:   ME ≈ 1/√n           (95% confidence, any proportion)
 *  - Formula:          ME = 2·√(p̂(1 − p̂)/n) (95% confidence)
 *  - Interval:         p̂ ± ME
 */
import type { AnswerSpec, QuestionTemplate, Distractor } from "../../types";
import { buildChoice, CONTEXTS, rp, txt, type Opt } from "./shared";

const CLEAN_N = [100, 400, 625, 1600, 2500, 10000];
const POLL_TOPICS = [
  { who: "randomly selected voters", what: "plan to vote for the incumbent" },
  { who: "randomly selected adults", what: "support a nationwide recycling program" },
  { who: "randomly selected high school students", what: "say they get fewer than 7 hours of sleep on school nights" },
  { who: "randomly selected households", what: "have high-speed internet" },
  { who: "randomly selected teenagers", what: "own a smartphone" },
  { who: "randomly selected registered voters", what: "favor a longer school year" },
];

const meQuick = (n: number) => 100 / Math.sqrt(n); // percent
const meForm = (pHat: number, n: number) => 200 * Math.sqrt((pHat * (1 - pHat)) / n); // percent, pHat as proportion

/* ------------------------------------------------------------------ */
/* u8.margin-of-error.estimate                                         */
/* ------------------------------------------------------------------ */

export const marginEstimate: QuestionTemplate = {
  id: "u8.margin-of-error.estimate",
  skillId: "u8.margin-of-error",
  title: "Estimate the margin of error from n",
  difficulties: [1, 2, 3],
  formats: ["numeric", "word-problem"],
  calculator: "optional",
  seconds: 70,
  generate({ rng, difficulty }) {
    const t = rng.pick(POLL_TOPICS);
    if (difficulty === 1) {
      const n = rng.pick(CLEAN_N);
      const me = meQuick(n);
      const root = Math.sqrt(n);
      return {
        prompt: `A poll surveys ${n} ${t.who}. A quick estimate of the margin of error (at 95% confidence) is $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$.\n\nWhat is the margin of error as a percent?`,
        answer: { kind: "numeric", value: rp(me, 6), unit: "%", exact: String(rp(me, 6)), display: `${rp(me, 6)}\\%` },
        answerDisplay: `\\text{ME} \\approx ${rp(me, 6)}\\%`,
        inputHint: "A percent, like 4 or 2.5",
        hints: [`Take the square root of ${n}.`, `Then compute 1 ÷ ${root} and convert to a percent.`],
        solution: [
          { text: "Use the estimate for the margin of error.", math: "\\text{ME} \\approx \\frac{1}{\\sqrt{n}}" },
          { text: `Substitute $n = ${n}$.`, math: `\\frac{1}{\\sqrt{${n}}} = \\frac{1}{${root}} = ${rp(me / 100, 6)}` },
          { text: "Convert to a percent.", math: `${rp(me / 100, 6)} = ${rp(me, 6)}\\%` },
        ],
        distractors: ([
          { value: String(rp(100 / n, 6)), misconception: "margin-of-error", feedback: "Take the SQUARE ROOT of n first: ME ≈ 1/√n, not 1/n." },
          { value: String(rp(1 / root, 6)), misconception: "rounding", feedback: "That is the decimal form. The question asks for a percent: multiply by 100." },
        ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - me) > 1e-6),
        misconceptions: ["margin-of-error"],
        calculator: "optional",
        params: { kind: "quick", n },
      };
    }
    if (difficulty === 2) {
      const n = rng.int(3, 20) * 100 + rng.pick([0, 50]);
      const me = meQuick(n);
      const ans = rp(me, 1);
      return {
        prompt: `A poll surveys ${n} ${t.who}. Use $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$ to estimate the margin of error.\n\nGive the margin of error as a percent, rounded to the nearest tenth.`,
        answer: { kind: "numeric", value: me, unit: "%", places: 1, display: `${ans}\\%` },
        answerDisplay: `\\text{ME} \\approx ${ans}\\%`,
        inputHint: "A percent rounded to 1 decimal place",
        hints: [`Compute $\\sqrt{${n}}$ on a calculator.`, "Divide 1 by that value, then multiply by 100 for a percent.", "Round only at the end."],
        solution: [
          { text: "Use the estimate.", math: "\\text{ME} \\approx \\frac{1}{\\sqrt{n}}" },
          { text: `Substitute $n = ${n}$.`, math: `\\frac{1}{\\sqrt{${n}}} \\approx ${rp(me / 100, 5)}` },
          { text: "Convert to a percent and round to the nearest tenth.", math: `\\approx ${ans}\\%` },
        ],
        distractors: ([{ value: String(rp(100 / n, 2)), misconception: "margin-of-error", feedback: "Use the square root of n: ME ≈ 1/√n." }] as Distractor[]).filter((d) => Math.abs(Number(d.value) - me) > 0.06),
        misconceptions: ["margin-of-error"],
        calculator: "required",
        params: { kind: "quick", n },
      };
    }
    // difficulty 3: difference between two polls
    const nA = rng.int(3, 8) * 100 + rng.pick([0, 50]);
    const nB = nA * rng.pick([2, 3, 4, 5]);
    const diff = meQuick(nA) - meQuick(nB);
    const ans = rp(diff, 1);
    return {
      prompt: `Poll A surveys ${nA} ${t.who}; Poll B surveys ${nB} ${t.who}. Use $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$ for each.\n\nBy how many **percentage points** is the margin of error of Poll A larger than that of Poll B? Round to the nearest tenth.`,
      answer: { kind: "numeric", value: diff, places: 1, display: String(ans) },
      answerDisplay: `\\approx ${ans}\\text{ percentage points}`,
      inputHint: "A number of percentage points, rounded to 1 decimal place",
      hints: ["Find each margin of error separately as a percent.", "Subtract Poll B's from Poll A's.", "Keep full precision until the final subtraction."],
      solution: [
        { text: "Margin of error of Poll A.", math: `\\frac{1}{\\sqrt{${nA}}} \\approx ${rp(meQuick(nA) / 100, 5)} = ${rp(meQuick(nA), 3)}\\%` },
        { text: "Margin of error of Poll B.", math: `\\frac{1}{\\sqrt{${nB}}} \\approx ${rp(meQuick(nB) / 100, 5)} = ${rp(meQuick(nB), 3)}\\%` },
        { text: "Subtract and round.", math: `${rp(meQuick(nA), 3)} - ${rp(meQuick(nB), 3)} \\approx ${ans}` },
      ],
      distractors: ([
        { value: String(rp(meQuick(nA), 1)), misconception: "concept-misread", feedback: "That is just Poll A's margin of error. Subtract Poll B's." },
        { value: String(rp(100 / nA - 100 / nB, 2)), misconception: "margin-of-error", feedback: "Use 1/√n for each poll, not 1/n." },
      ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - diff) > 0.06),
      misconceptions: ["margin-of-error"],
      calculator: "required",
      params: { kind: "diff", nA, nB },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; n?: number; nA?: number; nB?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const e = p.kind === "quick" ? (1 / Math.sqrt(p.n!)) * 100 : (1 / Math.sqrt(p.nA!) - 1 / Math.sqrt(p.nB!)) * 100;
    return Math.abs(q.answer.value - e) < 1e-5 ? [] : [`got ${q.answer.value}, expected ${e}`];
  },
};

/* ------------------------------------------------------------------ */
/* u8.margin-of-error.formula                                          */
/* ------------------------------------------------------------------ */

export const marginFormula: QuestionTemplate = {
  id: "u8.margin-of-error.formula",
  skillId: "u8.margin-of-error",
  title: "Margin of error from the sample proportion",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 120,
  generate({ rng, difficulty }) {
    const t = rng.pick(POLL_TOPICS);
    const formulaTex = "\\text{ME} = 2\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}";
    if (difficulty === 3) {
      const pPct = rng.pick([20, 30, 35, 40, 45, 55, 60, 65, 70, 80]);
      const n = rng.int(4, 20) * 100;
      const me = meForm(pPct / 100, n);
      const ans = rp(me, 1);
      return {
        prompt: `In a poll of ${n} ${t.who}, ${pPct}% ${t.what}. Use the 95% margin of error formula $${formulaTex}$.\n\nFind the margin of error as a percent, rounded to the nearest tenth.`,
        answer: { kind: "numeric", value: me, unit: "%", places: 1, display: `${ans}\\%` },
        answerDisplay: `\\text{ME} \\approx ${ans}\\%`,
        inputHint: "A percent rounded to 1 decimal place",
        hints: [`Write $\\hat{p}$ as a decimal: ${pPct / 100}.`, `Compute $\\hat{p}(1-\\hat{p}) = ${rp((pPct / 100) * (1 - pPct / 100), 4)}$, divide by ${n}, take the square root, then double.`, "Convert to a percent at the end."],
        solution: [
          { text: "Write the proportion as a decimal.", math: `\\hat{p} = ${pPct / 100},\\quad n = ${n}` },
          { text: "Substitute into the formula.", math: `\\text{ME} = 2\\sqrt{\\frac{${pPct / 100}(${rp(1 - pPct / 100, 4)})}{${n}}}` },
          { text: "Evaluate and convert to a percent.", math: `\\text{ME} \\approx ${rp(me / 100, 5)} = ${ans}\\%` },
        ],
        distractors: ([
          { value: String(rp(me / 2, 1)), misconception: "margin-of-error", feedback: "Don't forget the factor of 2 for 95% confidence." },
          { value: String(rp((200 * Math.sqrt((pPct / 100) * (1 - pPct / 100))) / n, 2)), misconception: "arithmetic", feedback: "The square root applies to the whole fraction $\\hat{p}(1-\\hat{p})/n$, including the n." },
          { value: String(rp(meQuick(n), 1)), misconception: "margin-of-error", feedback: "That uses the quick estimate 1/√n, which assumes $\\hat{p} = 0.5$. Here use the formula with the actual $\\hat{p}$." },
        ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - me) > 0.06),
        misconceptions: ["margin-of-error"],
        calculator: "required",
        params: { kind: "form", pPct, n },
      };
    }
    if (difficulty === 4) {
      const n = rng.pick([400, 500, 600, 800, 900, 1000, 1200, 1500]);
      let x = 0;
      do x = Math.round((n * rng.int(25, 75)) / 100);
      while (Math.abs(x / n - 0.5) < 0.04);
      const pHat = x / n;
      const me = meForm(pHat, n);
      const ans = rp(me, 1);
      return {
        prompt: `In a random sample of ${n} ${t.who.replace("randomly selected ", "")}, ${x} ${t.what}. Use $${formulaTex}$ with $\\hat{p}$ computed from the sample.\n\nFind the 95% margin of error as a percent, rounded to the nearest tenth. Do not round $\\hat{p}$ before computing.`,
        answer: { kind: "numeric", value: me, unit: "%", places: 1, display: `${ans}\\%` },
        answerDisplay: `\\text{ME} \\approx ${ans}\\%`,
        inputHint: "A percent rounded to 1 decimal place",
        hints: [`First find $\\hat{p} = ${x}/${n}$.`, "Substitute into the formula using the full-precision value of $\\hat{p}$.", "Double the square root, then convert to a percent."],
        solution: [
          { text: "Compute the sample proportion.", math: `\\hat{p} = \\frac{${x}}{${n}} \\approx ${rp(pHat, 4)}` },
          { text: "Substitute into the formula.", math: `\\text{ME} = 2\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{${n}}}` },
          { text: "Evaluate; convert to a percent and round.", math: `\\text{ME} \\approx ${rp(me / 100, 5)} \\approx ${ans}\\%` },
        ],
        distractors: ([
          { value: String(rp(me / 2, 1)), misconception: "margin-of-error", feedback: "Don't forget the factor of 2 for 95% confidence." },
          { value: String(rp(meQuick(n), 1)), misconception: "margin-of-error", feedback: "1/√n is the quick estimate (which uses $\\hat p = 0.5$). Use the formula with the actual $\\hat{p}$." },
        ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - me) > 0.06),
        misconceptions: ["margin-of-error", "rounding"],
        calculator: "required",
        params: { kind: "form", pPct: pHat * 100, n },
      };
    }
    // difficulty 5: compare formula with quick estimate for p-hat far from 0.5
    const pPct = rng.pick([10, 15, 20, 85, 90]);
    const n = rng.pick([400, 600, 900, 1200, 1600]);
    const quick = meQuick(n);
    const form = meForm(pPct / 100, n);
    const diff = quick - form;
    const ans = rp(diff, 1);
    return {
      prompt: `A poll of ${n} ${t.who} finds that ${pPct}% ${t.what}. Two students estimate the 95% margin of error:\n\n- Student 1 uses $\\frac{1}{\\sqrt{n}}$.\n- Student 2 uses $${formulaTex}$.\n\nBy how many percentage points is Student 1's estimate larger than Student 2's? Round to the nearest tenth.`,
      answer: { kind: "numeric", value: diff, places: 1, display: String(ans) },
      answerDisplay: `\\approx ${ans}\\text{ percentage points}`,
      inputHint: "A number of percentage points, rounded to 1 decimal place",
      hints: ["Compute each student's margin of error as a percent.", "Subtract Student 2's from Student 1's.", `The quick estimate matches the formula only when $\\hat{p}$ is near 0.5. Here $\\hat{p}$ is far from 0.5.`],
      solution: [
        { text: "Student 1.", math: `\\frac{1}{\\sqrt{${n}}} \\approx ${rp(quick / 100, 5)} = ${rp(quick, 3)}\\%` },
        { text: "Student 2.", math: `2\\sqrt{\\frac{${pPct / 100}(${rp(1 - pPct / 100, 2)})}{${n}}} \\approx ${rp(form / 100, 5)} = ${rp(form, 3)}\\%` },
        { text: "Subtract and round.", math: `${rp(quick, 3)} - ${rp(form, 3)} \\approx ${ans}` },
      ],
      distractors: ([
        { value: String(rp(form, 1)), misconception: "concept-misread", feedback: "That is Student 2's margin of error. Find the difference between the two estimates." },
        { value: String(rp(form - quick, 1)), misconception: "sign-error", feedback: "Subtract in the order the question asks: Student 1 minus Student 2." },
      ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - diff) > 0.06),
      misconceptions: ["margin-of-error"],
      calculator: "required",
      params: { kind: "cmp", pPct, n },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; pPct: number; n: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const pHat = p.pPct / 100;
    // independent: ME² = 4 p q / n
    const meSq = (4 * pHat * (1 - pHat)) / p.n;
    const form = Math.sqrt(meSq) * 100;
    const e = p.kind === "cmp" ? (1 / Math.sqrt(p.n)) * 100 - form : form;
    return Math.abs(q.answer.value - e) < 1e-5 ? [] : [`got ${q.answer.value}, expected ${e}`];
  },
};

/* ------------------------------------------------------------------ */
/* u8.margin-of-error.sample-size                                      */
/* ------------------------------------------------------------------ */

export const marginSampleSize: QuestionTemplate = {
  id: "u8.margin-of-error.sample-size",
  skillId: "u8.margin-of-error",
  title: "Sample size needed for a target margin of error",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 110,
  generate({ rng, difficulty }) {
    const t = rng.pick(POLL_TOPICS);
    const orgs = ["a local newspaper", "a school-board candidate", "a market-research firm", "a state health department"];
    const org = rng.pick(orgs);
    if (difficulty <= 3) {
      const m = difficulty === 2 ? rng.pick([10, 5, 4, 2]) : rng.pick([3, 6, 8, 2.5, 1.5, 7]);
      const nMin = Math.ceil(10000 / (m * m) - 1e-9);
      return {
        prompt: `${cap2(org)} plans a poll of ${t.who}. They want a margin of error of **at most ${m}%**. Use $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$.\n\nWhat is the smallest whole-number sample size that works?`,
        answer: { kind: "numeric", value: nMin, exact: String(nMin), display: String(nMin) },
        answerDisplay: `n \\ge ${rp(10000 / (m * m), 2)} \\Rightarrow n = ${nMin}`,
        inputHint: "A whole number",
        hints: [`Set $\\frac{1}{\\sqrt{n}} \\le ${m / 100}$.`, "Solve for n by squaring: $n \\ge \\left(\\frac{1}{\\text{ME}}\\right)^2$.", "Round UP to the next whole number if needed."],
        solution: [
          { text: "Write the condition.", math: `\\frac{1}{\\sqrt{n}} \\le ${m / 100}` },
          { text: "Solve for $n$ by rearranging and squaring.", math: `\\sqrt{n} \\ge \\frac{1}{${m / 100}} = ${rp(100 / m, 4)} \\;\\Rightarrow\\; n \\ge ${rp(10000 / (m * m), 3)}` },
          { text: `Sample sizes are whole numbers, and a smaller sample would give a larger margin of error, so round up.`, math: `n = ${nMin}` },
        ],
        distractors: ([
          { value: String(Math.round(100 / m)), misconception: "margin-of-error", feedback: "You forgot to square. $\\sqrt{n} \\ge 1/\\text{ME}$, so $n \\ge (1/\\text{ME})^2$." },
          { value: String(Math.floor(10000 / (m * m) - 1e-9) + (Number.isInteger(10000 / (m * m)) ? 0 : 0)), misconception: "rounding", feedback: "Round UP: rounding down would give a margin of error slightly larger than allowed." },
          { value: String(Math.round(1 / m)), misconception: "margin-of-error", feedback: "Convert the percent to a decimal first (3% = 0.03), then use $n \\ge (1/\\text{ME})^2$." },
        ] as Distractor[]).filter((d) => Number(d.value) !== nMin),
        misconceptions: ["margin-of-error", "rounding"],
        calculator: "required",
        params: { kind: "quick", m, nMin },
      };
    }
    if (difficulty === 4) {
      const pHat = rng.pick([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]);
      const m = rng.pick([2, 3, 4, 5]);
      const nMin = Math.ceil((4 * pHat * (1 - pHat)) / (m / 100) ** 2 - 1e-9);
      return {
        prompt: `${cap2(org)} plans a poll of ${t.who}. An earlier poll found $\\hat{p} = ${pHat}$. They want a 95% margin of error of **at most ${m}%**, using $\\text{ME} = 2\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ with that $\\hat{p}$.\n\nWhat is the smallest whole-number sample size that works?`,
        answer: { kind: "numeric", value: nMin, exact: String(nMin), display: String(nMin) },
        answerDisplay: `n = ${nMin}`,
        inputHint: "A whole number",
        hints: [`Set $2\\sqrt{\\frac{${pHat}(${rp(1 - pHat, 2)})}{n}} \\le ${m / 100}$.`, "Square both sides and solve for n: $n \\ge \\frac{4\\hat{p}(1-\\hat{p})}{\\text{ME}^2}$.", "Round up."],
        solution: [
          { text: "Write the inequality.", math: `2\\sqrt{\\frac{${pHat}(${rp(1 - pHat, 2)})}{n}} \\le ${m / 100}` },
          { text: "Square both sides and solve for $n$.", math: `\\frac{4(${pHat})(${rp(1 - pHat, 2)})}{n} \\le ${rp((m / 100) ** 2, 6)} \\;\\Rightarrow\\; n \\ge ${rp((4 * pHat * (1 - pHat)) / (m / 100) ** 2, 3)}` },
          { text: "Round up to a whole number.", math: `n = ${nMin}` },
        ],
        distractors: ([
          { value: String(Math.ceil(10000 / (m * m) - 1e-9)), misconception: "margin-of-error", feedback: `That uses the quick estimate, which assumes $\\hat{p} = 0.5$. The earlier poll gives $\\hat{p} = ${pHat}$, so use the formula.` },
          { value: String(Math.ceil((pHat * (1 - pHat)) / (m / 100) ** 2 - 1e-9)), misconception: "arithmetic", feedback: "Keep the factor of 2 in the formula: after squaring it becomes 4." },
        ] as Distractor[]).filter((d) => Number(d.value) !== nMin),
        misconceptions: ["margin-of-error"],
        calculator: "required",
        params: { kind: "form", pHat, m, nMin },
      };
    }
    // difficulty 5: cost
    const m = rng.pick([5, 4, 2.5, 2]);
    const costEach = rng.pick([3, 4, 5, 6, 8]);
    const nMin = Math.ceil(10000 / (m * m) - 1e-9);
    const total = nMin * costEach;
    return {
      prompt: `${cap2(org)} will pay \\$${costEach} for each person surveyed. The poll of ${t.who} must have a margin of error of at most ${m}%, using $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$.\n\nWhat is the minimum total cost, in dollars?`,
      answer: { kind: "numeric", value: total, exact: String(total), display: `\\$${total}`, unit: "$" },
      answerDisplay: `${nMin} \\times \\$${costEach} = \\$${total}`,
      inputHint: "A dollar amount",
      hints: ["First find the smallest sample size that gives the required margin of error.", `Then multiply by the cost per person, \\$${costEach}.`],
      solution: [
        { text: "Find the smallest sample size.", math: `\\frac{1}{\\sqrt{n}} \\le ${m / 100} \\Rightarrow n \\ge ${rp(10000 / (m * m), 3)} \\Rightarrow n = ${nMin}` },
        { text: "Multiply by the cost per respondent.", math: `${nMin} \\times ${costEach} = ${total}` },
      ],
      distractors: ([
        { value: String(nMin), misconception: "concept-misread", feedback: "That is the sample size. The question asks for the total cost." },
        { value: String(Math.round(100 / m) * costEach), misconception: "margin-of-error", feedback: "Square to solve for n: $n \\ge (1/\\text{ME})^2$." },
      ] as Distractor[]).filter((d) => Number(d.value) !== total),
      misconceptions: ["margin-of-error"],
      calculator: "required",
      params: { kind: "cost", m, costEach, nMin, total },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; m?: number; pHat?: number; nMin: number; costEach?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const target = p.kind === "form" ? p.m! / 100 : p.m! / 100;
    const ME = (n: number) => (p.kind === "form" ? 2 * Math.sqrt((p.pHat! * (1 - p.pHat!)) / n) : 1 / Math.sqrt(n));
    // nMin satisfies the bound; nMin-1 does not.
    const okAt = ME(p.nMin) <= target + 1e-12;
    const failsBelow = ME(p.nMin - 1) > target - 1e-12;
    const expectedAnswer = p.kind === "cost" ? p.nMin * p.costEach! : p.nMin;
    const issues: string[] = [];
    if (!okAt) issues.push("nMin does not meet the target");
    if (!failsBelow) issues.push("nMin-1 also meets the target");
    if (q.answer.value !== expectedAnswer) issues.push("answer mismatch");
    return issues;
  },
};

function cap2(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ------------------------------------------------------------------ */
/* u8.margin-of-error.effect                                           */
/* ------------------------------------------------------------------ */

export const marginEffect: QuestionTemplate = {
  id: "u8.margin-of-error.effect",
  skillId: "u8.margin-of-error",
  title: "How sample size changes the margin of error",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const t = rng.pick(POLL_TOPICS);
    const base = rng.pick([100, 200, 250, 400, 500, 900]);
    const k = rng.pick([4, 9, 16, 25]);
    const root = Math.sqrt(k);
    const bigger = rng.chance(0.65) || difficulty === 1;
    const word = (r: number, up: boolean) => (up ? `${r} times as large` : `1/${r} as large`);
    if (difficulty <= 2) {
      const n2 = bigger ? base * k : base;
      const n1 = bigger ? base : base * k;
      const correct: Opt = { label: `The margin of error becomes ${word(root, !bigger)}.` };
      const wrong: Opt[] = [
        { label: `The margin of error becomes ${word(k, !bigger)}.`, misconception: "margin-of-error", feedback: `ME depends on $\\sqrt{n}$, so multiplying n by ${k} changes ME by a factor of $\\sqrt{${k}} = ${root}$, not ${k}.` },
        { label: `The margin of error becomes ${word(root, bigger)}.`, misconception: "margin-of-error", feedback: "A bigger sample gives a SMALLER margin of error, and a smaller sample gives a larger one." },
        { label: "The margin of error stays the same.", misconception: "margin-of-error", feedback: "ME ≈ 1/√n depends on the sample size." },
      ];
      const { answer } = buildChoice(rng, correct, wrong);
      return {
        prompt: `A poll of ${n1} ${t.who} is repeated with ${n2} ${t.who} (about the same population). Using $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$, how does the margin of error change?`,
        answer,
        answerDisplay: txt(correct.label),
        hints: ["Use ME ≈ 1/√n. What happens to √n when n is multiplied or divided by " + k + "?", `$\\sqrt{${k}} = ${root}$`],
        solution: [
          { text: `The sample size goes from ${n1} to ${n2}, a factor of ${bigger ? k : `1/${k}`}.` },
          { text: "The margin of error depends on $1/\\sqrt{n}$, so it changes by the factor $1/\\sqrt{\\text{factor}}$.", math: bigger ? `\\frac{1}{\\sqrt{${k}}} = \\frac{1}{${root}}` : `\\frac{1}{\\sqrt{1/${k}}} = ${root}` },
          { text: `So the margin of error becomes ${word(root, !bigger)}.` },
        ],
        misconceptions: ["margin-of-error"],
        calculator: "none",
        params: { kind: "factor", base, k, bigger },
      };
    }
    if (difficulty === 3) {
      const target = rng.pick([2, 3, 4, 5]);
      const correct: Opt = { label: `${target * target} times as many` };
      const wrong: Opt[] = [
        { label: `${target} times as many`, misconception: "margin-of-error", feedback: `Cutting ME to 1/${target} requires multiplying n by ${target}² = ${target * target}, since ME depends on $\\sqrt{n}$.` },
        { label: `${target + 1} times as many`, misconception: "arithmetic", feedback: `Cutting ME to 1/${target} means $\\sqrt{n}$ must grow by a factor of ${target}.` },
        { label: `${target * (target + 1)} times as many`, misconception: "margin-of-error", feedback: `Square the factor: $\\sqrt{n}$ must grow ${target} times, so n must grow ${target}² times.` },
      ];
      const { answer } = buildChoice(rng, correct, wrong);
      return {
        prompt: `A polling firm currently surveys ${base * 4} ${t.who}. They want to reduce the margin of error to 1/${target} of its current size. About how many times as large must the sample be?`,
        answer,
        answerDisplay: txt(correct.label),
        hints: ["ME ≈ 1/√n, so ME is cut by a factor of c when √n grows by a factor of c.", "If √n must be multiplied by c, then n must be multiplied by c²."],
        solution: [
          { text: `To make ME ${target} times smaller, $\\sqrt{n}$ must be ${target} times larger.` },
          { text: "Square that factor to get the change in n.", math: `${target}^2 = ${target * target}` },
          { text: `The sample must be ${target * target} times as large.` },
        ],
        misconceptions: ["margin-of-error"],
        calculator: "none",
        params: { kind: "inverse", target },
      };
    }
    // difficulty 4: valid conclusion comparing two polls
    const a = rng.pick([400, 625, 900, 1600]);
    const f = rng.pick([4, 9]);
    const b = a * f;
    const correct: Opt = { label: `Poll B's margin of error is about 1/${Math.sqrt(f)} as large, but neither poll's margin of error accounts for bias.` };
    const wrong: Opt[] = [
      { label: `Poll B's margin of error is about 1/${f} as large, and Poll B is guaranteed to be unbiased.`, misconception: "margin-of-error", feedback: "ME ≈ 1/√n, so it changes by 1/√" + f + ", not 1/" + f + ". Also, a large sample does not guarantee freedom from bias." },
      { label: "Poll A has the smaller margin of error because it is easier to run carefully.", misconception: "margin-of-error", feedback: "A larger sample gives a smaller margin of error." },
      { label: `Poll B's margin of error is about 1/${Math.sqrt(f)} as large, and its smaller margin of error means it cannot be biased.`, misconception: "bias-type", feedback: "Margin of error only reflects random sampling variation. A poll with a small margin of error can still be badly biased." },
    ];
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt: `Poll A surveys ${a} ${t.who} chosen with a method that leaves out part of the population. Poll B uses the same method with ${b} ${t.who}.\n\nWhich statement is correct? (Use $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$.)`,
      answer,
      answerDisplay: txt(correct.label),
      hints: ["Compare $1/\\sqrt{a}$ and $1/\\sqrt{b}$.", "What does margin of error measure, and what does it NOT measure?"],
      solution: [
        { text: `Poll B's sample is ${f} times as large, so its ME is $1/\\sqrt{${f}} = 1/${Math.sqrt(f)}$ as large.` },
        { text: "Margin of error describes random sampling variation only." },
        { text: "Both polls use the same flawed selection method, so both have the same bias; more data does not remove it." },
      ],
      misconceptions: ["margin-of-error", "bias-type"],
      calculator: "none",
      params: { kind: "bias-compare", a, b, f },
    };
  },
  verify(q) {
    return q.answer.kind === "choice" ? [] : ["expected choice"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.confidence-interval.build                                        */
/* ------------------------------------------------------------------ */

const fmt = (x: number) => String(rp(x, 3));

export const ciBuild: QuestionTemplate = {
  id: "u8.confidence-interval.build",
  skillId: "u8.confidence-interval",
  title: "Build a confidence interval p̂ ± ME",
  difficulties: [1, 2, 3],
  formats: ["interval", "word-problem"],
  calculator: "optional",
  seconds: 80,
  generate({ rng, difficulty }) {
    const t = rng.pick(POLL_TOPICS);
    if (difficulty === 1) {
      const me = rng.pick([2, 3, 4, 5, 6]);
      const p = rng.int(me + 8, 92 - me);
      const lo = p - me;
      const hi = p + me;
      return {
        prompt: `In a random sample of ${t.who.replace("randomly selected ", "")}, ${p}% ${t.what}. The margin of error is ${me}%.\n\nWrite the confidence interval for the percent of the whole population who ${t.what}, as an interval $(\\text{low}, \\text{high})$ in percent (no % sign).`,
        answer: { kind: "interval", parts: [{ lo, hi, loClosed: false, hiClosed: false }], notation: "interval", display: `(${lo}, ${hi})` },
        answerDisplay: `(${lo},\\; ${hi})`,
        inputHint: "An interval like (45, 55)",
        hints: ["The interval is the statistic plus and minus the margin of error.", `Subtract ${me} for the low end and add ${me} for the high end.`],
        solution: [
          { text: "A confidence interval has the form (statistic − ME, statistic + ME).", math: "\\hat{p} \\pm \\text{ME}" },
          { text: "Compute both endpoints.", math: `${p} - ${me} = ${lo}, \\qquad ${p} + ${me} = ${hi}` },
          { text: `The true percent is likely between ${lo}% and ${hi}%.`, math: `(${lo},\\; ${hi})` },
        ],
        distractors: [
          { value: `(${p - 2 * me}, ${p + 2 * me})`, misconception: "margin-of-error", feedback: "The margin of error is already the distance to go from the statistic. Do not double it." },
          { value: `(${p}, ${p + me})`, misconception: "margin-of-error", feedback: "The interval goes below the statistic as well as above it: p̂ − ME to p̂ + ME." },
          { value: `(${me}, ${p})`, misconception: "concept-misread", feedback: "Add and subtract the margin of error from the sample percent." },
        ],
        misconceptions: ["margin-of-error"],
        calculator: "none",
        params: { kind: "pm", p, me, lo, hi },
      };
    }
    if (difficulty === 2) {
      const n = rng.pick([100, 400, 625, 1600, 2500]);
      const me = 100 / Math.sqrt(n);
      const p = rng.int(Math.ceil(me) + 8, Math.floor(92 - me));
      const lo = p - me;
      const hi = p + me;
      return {
        prompt: `A random sample of ${n} ${t.who.replace("randomly selected ", "")} finds that ${p}% ${t.what}. Estimate the margin of error with $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$.\n\nWrite the interval $(\\text{low}, \\text{high})$ in percent that is likely to contain the true population percent.`,
        answer: { kind: "interval", parts: [{ lo, hi, loClosed: false, hiClosed: false }], notation: "interval", display: `(${lo}, ${hi})` },
        answerDisplay: `(${fmt(lo)},\\; ${fmt(hi)})`,
        inputHint: "An interval like (45, 55)",
        hints: [`Find the margin of error: $1/\\sqrt{${n}}$ as a percent.`, "Then use statistic ± margin of error."],
        solution: [
          { text: "Estimate the margin of error.", math: `\\text{ME} \\approx \\frac{1}{\\sqrt{${n}}} = ${fmt(me / 100)} = ${fmt(me)}\\%` },
          { text: "Add and subtract it from the sample percent.", math: `${p} - ${fmt(me)} = ${fmt(lo)}, \\qquad ${p} + ${fmt(me)} = ${fmt(hi)}` },
          { text: `Write the interval.`, math: `(${fmt(lo)},\\; ${fmt(hi)})` },
        ],
        distractors: [
          { value: `(${fmt(p - 100 / n)}, ${fmt(p + 100 / n)})`, misconception: "margin-of-error", feedback: "ME ≈ 1/√n, not 1/n." },
          { value: `(${fmt(p - 2 * me)}, ${fmt(p + 2 * me)})`, misconception: "margin-of-error", feedback: "1/√n is already the 95% margin of error. Do not double it." },
        ],
        misconceptions: ["margin-of-error"],
        calculator: "optional",
        params: { kind: "pm", p, me, lo, hi, n },
      };
    }
    // difficulty 3: counts → decimal proportion
    const n = rng.pick([400, 1600, 2500, 10000]);
    const me = 1 / Math.sqrt(n);
    const pPct = rng.int(Math.ceil(me * 100) + 8, Math.floor(92 - me * 100));
    const x = (n / 100) * pPct;
    const p = pPct / 100;
    const lo = rp(p - me, 4);
    const hi = rp(p + me, 4);
    return {
      prompt: `In a random sample of ${n} ${t.who.replace("randomly selected ", "")}, ${x} ${t.what}. Use $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$.\n\nGive the interval $(\\text{low}, \\text{high})$ for the population **proportion**, as decimals.`,
      answer: { kind: "interval", parts: [{ lo, hi, loClosed: false, hiClosed: false }], notation: "interval", display: `(${lo}, ${hi})` },
      answerDisplay: `(${lo},\\; ${hi})`,
      inputHint: "An interval of decimals, like (0.45, 0.55)",
      hints: [`Find $\\hat{p} = ${x}/${n}$ as a decimal.`, `Margin of error: $1/\\sqrt{${n}}$.`, "Then $\\hat{p} \\pm \\text{ME}$."],
      solution: [
        { text: "Compute the sample proportion.", math: `\\hat{p} = \\frac{${x}}{${n}} = ${p}` },
        { text: "Estimate the margin of error.", math: `\\text{ME} \\approx \\frac{1}{\\sqrt{${n}}} = ${rp(me, 4)}` },
        { text: "Add and subtract.", math: `${p} \\pm ${rp(me, 4)} \\;\\Rightarrow\\; (${lo},\\; ${hi})` },
      ],
      distractors: [
        { value: `(${rp(p - 1 / n, 4)}, ${rp(p + 1 / n, 4)})`, misconception: "margin-of-error", feedback: "ME ≈ 1/√n, not 1/n." },
        { value: `(${rp(p * 100 - me * 100, 2)}, ${rp(p * 100 + me * 100, 2)})`, misconception: "concept-misread", feedback: "The question asks for decimals (proportions), not percents." },
      ],
      misconceptions: ["margin-of-error"],
      calculator: "optional",
      params: { kind: "counts", n, x, p, me, lo, hi },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; p: number; me: number; lo: number; hi: number; n?: number; x?: number };
    if (q.answer.kind !== "interval") return ["expected interval"];
    const part = q.answer.parts[0]!;
    const pp = p.kind === "counts" ? p.x! / p.n! : p.p;
    const mm = p.kind === "pm" && p.n === undefined ? p.me : p.kind === "counts" ? 1 / Math.sqrt(p.n!) : 100 / Math.sqrt(p.n!);
    const issues: string[] = [];
    if (Math.abs(part.lo - (pp - mm)) > 1e-3 || Math.abs(part.hi - (pp + mm)) > 1e-3) issues.push("endpoints differ from p±ME");
    if (!(part.lo < pp && pp < part.hi)) issues.push("p-hat not inside");
    return issues;
  },
};

/* ------------------------------------------------------------------ */
/* u8.confidence-interval.formula (composite)                          */
/* ------------------------------------------------------------------ */

export const ciFormula: QuestionTemplate = {
  id: "u8.confidence-interval.formula",
  skillId: "u8.confidence-interval",
  title: "95% confidence interval for a proportion",
  difficulties: [4, 5],
  formats: ["numeric", "word-problem", "multiple-choice"],
  calculator: "required",
  seconds: 150,
  generate({ rng, difficulty }) {
    const t = rng.pick(POLL_TOPICS);
    const n = rng.pick([400, 500, 600, 800, 900, 1000, 1200, 1500]);
    const claimThreshold = 50;
    let x = 0;
    let pHat = 0;
    let me = 0;
    let lo = 0;
    let hi = 0;
    for (let i = 0; i < 200; i++) {
      x = Math.round((n * rng.int(40, 62)) / 100);
      pHat = x / n;
      me = meForm(pHat, n);
      lo = pHat * 100 - me;
      hi = pHat * 100 + me;
      // avoid interval endpoints within 0.15 of 50 (keeps the claim question unambiguous)
      if (Math.abs(lo - claimThreshold) > 0.15 && Math.abs(hi - claimThreshold) > 0.15) break;
    }
    const lo1 = rp(lo, 1);
    const hi1 = rp(hi, 1);
    const above = lo > claimThreshold;
    const below = hi < claimThreshold;
    const parts: Extract<AnswerSpec, { kind: "composite" }>["parts"] = [
      { id: "lo", label: "Lower bound (%)", answer: { kind: "numeric", value: lo, unit: "%", places: 1 }, inputHint: "to 1 decimal place" },
      { id: "hi", label: "Upper bound (%)", answer: { kind: "numeric", value: hi, unit: "%", places: 1 }, inputHint: "to 1 decimal place" },
    ];
    const claimLabelYes = "Yes: the entire interval is above 50%.";
    const claimLabelNo = "No: 50% is a plausible value (or the interval is below 50%), so a majority is not established.";
    if (difficulty === 5) {
      const { answer: ch } = buildChoice(
        rng,
        { label: above ? claimLabelYes : claimLabelNo },
        [{ label: above ? claimLabelNo : claimLabelYes, misconception: "margin-of-error", feedback: above ? "The whole interval is above 50%, so a majority is supported." : "Because the interval reaches 50% or below, we cannot conclude a majority; p̂ above 50% alone is not enough." }],
      );
      parts.push({ id: "claim", label: "Does this poll provide convincing evidence that a majority (more than 50%) of the population " + t.what + "?", answer: ch });
    }
    void below;
    return {
      prompt: `A random sample of ${n} ${t.who.replace("randomly selected ", "")} is surveyed, and ${x} of them ${t.what}. The sample is large enough: there are more than 10 successes and 10 failures.\n\nUse $\\hat{p} = ${x}/${n}$ and $\\text{ME} = 2\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}$ to build the 95% confidence interval $\\hat{p} \\pm \\text{ME}$. Give its endpoints as percents rounded to the nearest tenth.${difficulty === 5 ? " Then decide whether the poll supports a claim." : ""}`,
      answer: { kind: "composite", parts, display: `(${lo1}\\%, ${hi1}\\%)` },
      answerDisplay: `(${lo1}\\%,\\; ${hi1}\\%)${difficulty === 5 ? (above ? "\\text{; majority supported}" : "\\text{; majority not established}") : ""}`,
      hints: [`$\\hat{p} = ${x}/${n} \\approx ${rp(pHat, 4)}$. Compute the margin of error first.`, "Then subtract and add it to $\\hat{p}$ (as percents).", "Do not round until the end."],
      solution: [
        { text: "Sample proportion.", math: `\\hat{p} = \\frac{${x}}{${n}} \\approx ${rp(pHat, 4)}` },
        { text: "Margin of error.", math: `\\text{ME} = 2\\sqrt{\\frac{${rp(pHat, 4)}(${rp(1 - pHat, 4)})}{${n}}} \\approx ${rp(me / 100, 4)} = ${rp(me, 2)}\\%` },
        { text: "Confidence interval.", math: `${rp(pHat * 100, 2)}\\% \\pm ${rp(me, 2)}\\% \\;\\Rightarrow\\; (${lo1}\\%,\\; ${hi1}\\%)` },
        ...(difficulty === 5
          ? [{ text: above ? "Every value in the interval is above 50%, so the data support a majority." : "The interval is not entirely above 50%, so a majority is not established, even if $\\hat{p}$ is above 50%." }]
          : []),
      ],
      misconceptions: ["margin-of-error"],
      calculator: "required",
      params: { n, x, pHat, me, lo, hi, difficulty },
    };
  },
  verify(q) {
    const p = q.params as { n: number; x: number; lo: number; hi: number };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const ph = p.x / p.n;
    const me = Math.sqrt((4 * ph * (1 - ph)) / p.n) * 100;
    const issues: string[] = [];
    const lo = q.answer.parts.find((x) => x.id === "lo")!.answer;
    const hi = q.answer.parts.find((x) => x.id === "hi")!.answer;
    if (lo.kind !== "numeric" || hi.kind !== "numeric") return ["parts must be numeric"];
    if (Math.abs(lo.value - (ph * 100 - me)) > 1e-9) issues.push("lo mismatch");
    if (Math.abs(hi.value - (ph * 100 + me)) > 1e-9) issues.push("hi mismatch");
    if (ph * p.n < 10 || (1 - ph) * p.n < 10) issues.push("conditions fail");
    return issues;
  },
};

/* ------------------------------------------------------------------ */
/* u8.confidence-interval.interpret                                    */
/* ------------------------------------------------------------------ */

export const ciInterpret: QuestionTemplate = {
  id: "u8.confidence-interval.interpret",
  skillId: "u8.confidence-interval",
  title: "Interpret a confidence interval",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const c = rng.pick(CONTEXTS);
    const n = rng.pick([400, 625, 900, 1100, 1600, 2000]);
    const p = rng.int(15, 85);
    // Report a margin of error consistent with n and p-hat (95% formula), rounded to a whole percent.
    const me = Math.max(1, Math.round(meForm(p / 100, n)));
    const lo = p - me;
    const hi = p + me;
    const setup = `A random sample of ${n} of ${c.whole} is surveyed. The poll reports that ${p}% ${c.trait}, with a margin of error of about ${me}% at the 95% confidence level. The 95% confidence interval is (${lo}%, ${hi}%).`;
    if (difficulty <= 4) {
      const correct: Opt = { label: `We are 95% confident that the true percent of all ${c.noun} who ${c.trait} is between ${lo}% and ${hi}%.` };
      const all: Opt[] = [
        { label: `Between ${lo}% and ${hi}% of the ${n} ${c.noun} in the sample ${c.trait}.`, misconception: "margin-of-error", feedback: "In the sample, exactly " + p + "% did. The interval describes where the true POPULATION percent probably lies." },
        { label: `The poll made a mistake of up to ${me}%, so the results cannot be trusted.`, misconception: "margin-of-error", feedback: "Margin of error is natural sampling variability, not a mistake." },
        { label: `${95}% of all ${c.noun} ${c.trait}.`, misconception: "margin-of-error", feedback: "95% is the confidence level, not the percent of the population with the trait." },
        { label: `There is a 95% chance that the next sample will have a sample percent between ${lo}% and ${hi}%.`, misconception: "margin-of-error", feedback: "The interval is about the population percent, not a prediction for the next sample." },
      ];
      const wrong = rng.sample(all, difficulty === 2 ? 2 : 3);
      const { answer } = buildChoice(rng, correct, wrong);
      return {
        prompt: `${setup}\n\nWhich statement is the correct interpretation of this interval?`,
        answer,
        answerDisplay: txt(correct.label),
        hints: ["The interval is an estimate for the population parameter, not a description of the sample.", "Margin of error is natural sampling variability, not a mistake in the poll."],
        solution: [
          { text: `The sample percent is ${p}% (a statistic). The interval ${p}% ± ${me}% gives plausible values for the **population** percent (the parameter).` },
          { text: "The 95% describes how reliable the method is, not how many individuals have the trait." },
          { text: `Correct interpretation: we are 95% confident the true percent of ${c.whole} who ${c.trait} is between ${lo}% and ${hi}%.` },
        ],
        misconceptions: ["margin-of-error"],
        calculator: "none",
        params: { kind: "interpret", p, me, lo, hi, n },
      };
    }
    const correct: Opt = { label: "If we repeated the sampling many times, about 95% of the intervals built this way would contain the true population percent." };
    const wrong: Opt[] = [
      { label: "About 95% of the sample percents from repeated samples would fall inside this particular interval.", misconception: "margin-of-error", feedback: "The interval is built around one sample; it is not guaranteed to contain 95% of other sample percents." },
      { label: "There is a 95% probability that the true percent is in this interval, so the true percent changes from sample to sample.", misconception: "margin-of-error", feedback: "The true percent is fixed. It is the intervals that vary from sample to sample." },
      { label: `95% of the ${c.noun} in the population are within ${me}% of ${p}%.`, misconception: "margin-of-error", feedback: "That mixes up individuals and the population proportion. The interval is about the proportion, not about individuals." },
    ];
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt: `${setup}\n\nWhat does the **95% confidence level** mean?`,
      answer,
      answerDisplay: txt(correct.label),
      hints: ["The confidence level describes the method, over many repeated samples.", "The true population percent is a fixed number; the interval changes from sample to sample."],
      solution: [
        { text: "A confidence level is a statement about the long-run success rate of the method." },
        { text: "Each random sample gives its own interval $\\hat{p} \\pm \\text{ME}$." },
        { text: "About 95% of those intervals capture the fixed true percent; this particular interval either does or does not." },
      ],
      misconceptions: ["margin-of-error"],
      calculator: "none",
      params: { kind: "level", p, me },
    };
  },
  verify(q) {
    if (q.answer.kind !== "choice") return ["expected choice"];
    const p = q.params as { kind: string; p: number; me: number; lo: number; hi: number; n?: number };
    if (p.kind !== "interpret") return [];
    // the reported margin of error must be consistent with n and p-hat (95% formula, whole percent)
    const expected = Math.max(1, Math.round(meForm(p.p / 100, p.n!)));
    const issues: string[] = [];
    if (p.me !== expected) issues.push(`reported ME ${p.me}% inconsistent with n=${p.n}, p-hat=${p.p}% (expected ${expected}%)`);
    if (p.lo !== p.p - p.me || p.hi !== p.p + p.me) issues.push("interval is not p-hat ± ME");
    return issues;
  },
};

/* ------------------------------------------------------------------ */
/* u8.confidence-interval.decision                                     */
/* ------------------------------------------------------------------ */

export const ciDecision: QuestionTemplate = {
  id: "u8.confidence-interval.decision",
  skillId: "u8.confidence-interval",
  title: "Use an interval to evaluate a claim",
  difficulties: [3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "optional",
  seconds: 90,
  generate({ rng, difficulty }) {
    const t = rng.pick(POLL_TOPICS);
    const thr = difficulty === 5 ? rng.pick([30, 40, 45, 55, 60]) : 50;
    const kind = rng.pick(["above", "contains", "below"] as const);
    const n = rng.pick([400, 625, 1600, 2500]);
    const useN = difficulty >= 4;
    let me = useN ? 100 / Math.sqrt(n) : rng.pick([2, 3, 4, 5]);
    me = rp(me, 3);
    let p: number;
    const k = rng.int(1, 4);
    if (kind === "above") p = thr + Math.ceil(me) + k;
    else if (kind === "below") p = thr - Math.ceil(me) - k;
    else p = thr + rng.pick([-1, 1]) * rng.int(1, Math.max(1, Math.floor(me - 1)));
    const lo = p - me;
    const hi = p + me;
    const claim = `more than ${thr}%`;
    const A = `The interval is entirely above ${thr}%, so the data support the claim.`;
    const B = `The interval includes ${thr}%, so the claim is plausible but not established.`;
    const C = `The interval is entirely below ${thr}%, so the data do not support the claim.`;
    const D = `Since the sample percent is ${p > thr ? "above" : "below"} ${thr}%, the claim is ${p > thr ? "proven" : "disproven"}.`;
    const correctLabel = kind === "above" ? A : kind === "below" ? C : B;
    const wrongs = ([A, B, C].filter((x) => x !== correctLabel) as string[]).concat(kind === "contains" || kind === "above" ? [D] : []);
    const { answer } = buildChoice(
      rng,
      { label: correctLabel },
      wrongs.slice(0, 3).map((l) => ({ label: l, misconception: "margin-of-error" as const, feedback: l === D ? "A single sample percent does not prove anything about the population: you must account for the margin of error." : "Compare the WHOLE interval with the claimed value." })),
    );
    const meText = useN ? `Use $\\text{ME} \\approx \\frac{1}{\\sqrt{n}}$ with $n = ${n}$.` : `The margin of error is ${me}%.`;
    return {
      prompt: `A candidate claims that ${claim} of ${t.who.replace("randomly selected ", "")} ${t.what}. In a random sample${useN ? ` of ${n}` : ""}, ${p}% ${t.what}. ${meText}\n\nWhat can you conclude about the claim?`,
      answer,
      answerDisplay: txt(correctLabel),
      hints: ["Build the interval sample percent ± margin of error.", `Compare the interval with ${thr}%: is it entirely above, entirely below, or does it include ${thr}%?`],
      solution: [
        ...(useN ? [{ text: "Estimate the margin of error.", math: `\\text{ME} \\approx \\frac{1}{\\sqrt{${n}}} = ${me}\\%` }] : []),
        { text: "Build the interval.", math: `${p} \\pm ${me} \\;\\Rightarrow\\; (${rp(lo, 3)}\\%,\\; ${rp(hi, 3)}\\%)` },
        { text: correctLabel },
      ],
      misconceptions: ["margin-of-error"],
      calculator: "optional",
      params: { kind, p, me, lo, hi, thr },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; lo: number; hi: number; thr: number };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const actual = p.lo > p.thr ? "above" : p.hi < p.thr ? "below" : "contains";
    return actual === p.kind ? [] : [`geometry says ${actual} but kind is ${p.kind}`];
  },
};

/* ------------------------------------------------------------------ */
/* u8.confidence-interval.conditions                                   */
/* ------------------------------------------------------------------ */

export const ciConditions: QuestionTemplate = {
  id: "u8.confidence-interval.conditions",
  skillId: "u8.confidence-interval",
  title: "Conditions for a confidence interval",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const c = rng.pick(CONTEXTS);
    const kinds = difficulty === 2 ? (["ok", "notrandom"] as const) : (["ok", "notrandom", "fewsuccess", "fewfailure"] as const);
    const kind = rng.pick(kinds);
    const n = rng.pick([40, 50, 60, 80, 120, 150, 200]);
    let x: number;
    let how: string;
    if (kind === "fewsuccess") x = rng.int(2, 8);
    else if (kind === "fewfailure") x = n - rng.int(2, 8);
    else x = rng.int(12, n - 12);
    if (kind === "notrandom") how = rng.pick([`the first ${n} ${c.noun} who volunteered to answer`, `${n} ${c.noun} who happened to be nearby`, `${n} ${c.noun} chosen because they were the easiest to reach`]);
    else how = `${n} ${c.noun} chosen with a random number generator`;
    const L_OK = "Yes: the sample is random, and there are at least 10 successes and 10 failures.";
    const L_NR = "No: the sample is not random, so the interval does not describe the population.";
    const L_FS = "No: there are fewer than 10 successes.";
    const L_FF = "No: there are fewer than 10 failures.";
    const label = { ok: L_OK, notrandom: L_NR, fewsuccess: L_FS, fewfailure: L_FF }[kind];
    const pool: Record<string, string> = { ok: L_OK, notrandom: L_NR, fewsuccess: L_FS, fewfailure: L_FF };
    const wrongKeys = Object.keys(pool).filter((k) => k !== kind);
    const wrongLabels = rng.sample(wrongKeys, difficulty === 2 ? 2 : 3).map((k) => pool[k]!);
    const { answer } = buildChoice(
      rng,
      { label },
      wrongLabels.map((l) => ({ label: l, misconception: "margin-of-error" as const, feedback: "Check both conditions: how the sample was chosen, and the number of successes and failures in the sample." })),
    );
    return {
      prompt: `A student wants to build a 95% confidence interval for the proportion of ${c.whole} who ${c.trait}. She uses ${how}. In the sample, ${x} ${c.trait} and ${n - x} do not.\n\nIs it appropriate to build a confidence interval for the population proportion from this sample?`,
      answer,
      answerDisplay: txt(label),
      hints: ["There are two conditions: the sample must be random, and it must be large enough.", "Large enough: at least 10 successes and at least 10 failures in the sample."],
      solution: [
        { text: `Random? ${kind === "notrandom" ? "No: the sample was not chosen randomly." : "Yes, a random number generator was used."}` },
        { text: `Successes: ${x}. Failures: ${n - x}. ${x >= 10 && n - x >= 10 ? "Both are at least 10." : x < 10 ? "There are fewer than 10 successes." : "There are fewer than 10 failures."}` },
        { text: label },
      ],
      misconceptions: ["margin-of-error", "bias-type"],
      calculator: "none",
      params: { kind, n, x },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; n: number; x: number };
    const actual = p.kind === "notrandom" ? "notrandom" : p.x < 10 ? "fewsuccess" : p.n - p.x < 10 ? "fewfailure" : "ok";
    return actual === p.kind ? [] : ["kind does not match counts"];
  },
};
