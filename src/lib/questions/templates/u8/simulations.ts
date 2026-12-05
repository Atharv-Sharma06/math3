/**
 * u8.simulations
 */
import type { Rng } from "@/lib/math/rng";
import type { Diagram, QuestionTemplate, Distractor } from "../../types";
import { buildChoice, rp, txt, type Opt } from "./shared";

/** Number of successes in m Bernoulli(p) trials. */
function binom(rng: Rng, m: number, p: number): number {
  let c = 0;
  for (let i = 0; i < m; i++) if (rng.next() < p) c++;
  return c;
}

/* ------------------------------------------------------------------ */
/* u8.simulations.assign                                               */
/* ------------------------------------------------------------------ */

const EVENTS = [
  { who: "A basketball player", good: "makes a free throw", bad: "misses" },
  { who: "A seed company says a seed", good: "germinates", bad: "fails to germinate" },
  { who: "A bus", good: "arrives on time", bad: "is late" },
  { who: "A spinner", good: "lands on blue", bad: "lands on another color" },
  { who: "A shopper", good: "uses a coupon", bad: "does not use one" },
];

export const simAssign: QuestionTemplate = {
  id: "u8.simulations.assign",
  skillId: "u8.simulations",
  title: "Assign random digits to outcomes",
  difficulties: [1, 2, 3],
  formats: ["numeric", "word-problem"],
  calculator: "optional",
  seconds: 70,
  generate({ rng, difficulty }) {
    const e = rng.pick(EVENTS);
    if (difficulty === 1) {
      const k = rng.int(1, 9);
      return {
        prompt: `${e.who} ${e.good} ${k * 10}% of the time. To simulate one trial you use the calculator command randInt(1, 10, 1), which gives a whole number from 1 to 10, each equally likely.\n\nHow many of the numbers from 1 to 10 should you assign to the outcome "${e.good}"?`,
        answer: { kind: "numeric", value: k, exact: String(k), display: String(k) },
        answerDisplay: `${k}`,
        inputHint: "A whole number",
        hints: [`${k * 10}% is ${k} out of 10.`, "The share of the numbers assigned to an outcome should match its probability."],
        solution: [
          { text: `The probability is ${k * 10}% = ${k}/10.`, math: `\\frac{${k * 10}}{100} = \\frac{${k}}{10}` },
          { text: `randInt(1, 10) has 10 equally likely numbers, so assign ${k} of them to "${e.good}" (for example 1 through ${k}) and the remaining ${10 - k} to "${e.bad}".` },
        ],
        distractors: ([
          { value: String(k * 10), misconception: "concept-misread", feedback: "There are only 10 numbers. Assign the number out of 10 that matches the probability." },
          { value: String(10 - k), misconception: "concept-misread", feedback: `That is the count for "${e.bad}".` },
        ] as Distractor[]).filter((d) => Number(d.value) !== k),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "count10", k, N: 10 },
      };
    }
    if (difficulty === 2) {
      const hr = rng.int(1, 3);
      const hit = rng.int(2, 4);
      const rest = 10 - hr - hit;
      return {
        prompt: `A batter has a ${hr * 10}% chance of a home run, a ${hit * 10}% chance of a single, and otherwise makes an out on each at-bat. To simulate one at-bat, you use randInt(1, 10, 1).\n\nHow many of the numbers from 1 to 10 should be assigned to "out"?`,
        answer: { kind: "numeric", value: rest, exact: String(rest), display: String(rest) },
        answerDisplay: `${rest}`,
        inputHint: "A whole number",
        hints: ["The three outcomes must use up all 10 numbers.", `Home run takes ${hr} number${hr === 1 ? "" : "s"} and single takes ${hit}.`],
        solution: [
          { text: `Home run: ${hr * 10}% = ${hr} of 10 numbers. Single: ${hit * 10}% = ${hit} of 10 numbers.` },
          { text: "The outs get the rest.", math: `10 - ${hr} - ${hit} = ${rest}` },
          { text: `So ${rest} numbers (a ${rest * 10}% chance) are assigned to "out".` },
        ],
        distractors: ([
          { value: String(10 - hr), misconception: "arithmetic", feedback: "Subtract the numbers used for BOTH the home run and the single." },
          { value: String(rest * 10), misconception: "concept-misread", feedback: "There are only 10 numbers; count how many of them, not a percent." },
        ] as Distractor[]).filter((d) => Number(d.value) !== rest),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "rest", hr, hit, rest },
      };
    }
    const pairs: [number, number][] = [[3, 8], [2, 5], [5, 12], [3, 7], [4, 9], [5, 6], [3, 4], [7, 12], [2, 9], [5, 8]];
    const [a, b] = rng.pick(pairs);
    return {
      prompt: `${e.who} ${e.good} with probability $\\frac{${a}}{${b}}$. You will simulate one trial with randInt(1, N, 1), assigning an equal-sized group of whole numbers to each outcome.\n\nWhat is the **smallest** value of $N$ that lets you match the probability exactly?`,
      answer: { kind: "numeric", value: b, exact: String(b), display: String(b) },
      answerDisplay: `N = ${b}`,
      inputHint: "A whole number",
      hints: [`You need ${a}/${b} of the numbers to mean "${e.good}".`, `Is $\\frac{${a}}{${b}}$ already in lowest terms?`],
      solution: [
        { text: `The fraction $\\frac{${a}}{${b}}$ is in lowest terms, so the smallest number of equally likely outcomes that can show it is the denominator.` },
        { text: `With N = ${b}, assign ${a} numbers to "${e.good}" and ${b - a} to "${e.bad}".`, math: `\\frac{${a}}{${b}}` },
      ],
      distractors: ([
        { value: String(a), misconception: "concept-misread", feedback: "N is the total count of numbers, not the number for the event." },
        { value: String(b * 2), misconception: "arithmetic", feedback: `That works, but it is not the smallest: ${b} is enough.` },
        { value: "10", misconception: "concept-misread", feedback: `${a}/${b} is not a whole number of tenths, so 10 numbers cannot match it exactly.` },
      ] as Distractor[]).filter((d) => Number(d.value) !== b && (d.value !== "10" || (a * 10) % b !== 0)),
      misconceptions: ["concept-misread"],
      calculator: "none",
      params: { kind: "minN", a, b },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; k?: number; hr?: number; hit?: number; rest?: number; a?: number; b?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    if (p.kind === "count10") return v / 10 === p.k! / 10 ? [] : ["count mismatch"];
    if (p.kind === "rest") return v + p.hr! + p.hit! === 10 ? [] : ["outcomes do not total 10"];
    // minN: smallest N with a whole-number share for a/b equals b when a/b is in lowest terms
    for (let N = 1; N <= p.b!; N++) if ((p.a! * N) % p.b! === 0) return N === v ? [] : [`smallest N is ${N}`];
    return ["no N found"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.simulations.design                                               */
/* ------------------------------------------------------------------ */

export const simDesign: QuestionTemplate = {
  id: "u8.simulations.design",
  skillId: "u8.simulations",
  title: "Choose a valid simulation",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const e = rng.pick(EVENTS);
    let prompt: string;
    let correct: Opt;
    let wrong: Opt[];
    let hints: string[];
    let steps: { text: string; math?: string }[];
    if (difficulty === 2) {
      const k = rng.int(2, 8);
      prompt = `${e.who} ${e.good} ${k * 10}% of the time. Which calculator command simulates **one** trial?`;
      correct = { label: `randInt(1, 10, 1); a result of 1 through ${k} means "${e.good}"` };
      wrong = [
        { label: `randInt(1, ${k}, 1); any result means "${e.good}"`, misconception: "concept-misread", feedback: `With randInt(1, ${k}) every number would be a success; the probability would be 100%.` },
        { label: `randInt(1, 100, 1); a result of 1 through ${k} means "${e.good}"`, misconception: "concept-misread", feedback: `That gives a ${k}% chance, not ${k * 10}%.` },
        { label: `randInt(1, 10, 1); a result of exactly ${k} means "${e.good}"`, misconception: "concept-misread", feedback: `One number out of ten is a 10% chance; assign ${k} numbers for ${k * 10}%.` },
      ];
      hints = ["Match the share of numbers assigned to the event with its probability.", `${k * 10}% = ${k}/10.`];
      steps = [
        { text: `${k * 10}% = ${k} out of 10, so use ten equally likely numbers.` },
        { text: `Assign ${k} of them (1 through ${k}) to "${e.good}".` },
        { text: `The command is randInt(1, 10, 1).` },
      ];
    } else if (difficulty === 3) {
      const m = rng.pick([2, 3, 4]);
      const game = rng.pick(["a board game", "a carnival game", "a classroom review game", "a role-playing game", "a casino-style practice game"]);
      const goal = rng.pick(["to move a token", "to score points", "to decide a winner", "to collect prizes"]);
      prompt = `In ${game}, the **sum** of ${m} fair six-sided dice is used ${goal}. Which command simulates one roll of all ${m} dice and their sum?`;
      correct = { label: `sum(randInt(1, 6, ${m}))` };
      wrong = [
        { label: `randInt(${m}, ${6 * m}, 1)`, misconception: "concept-misread", feedback: `That makes every sum from ${m} to ${6 * m} equally likely, but sums near the middle are more likely than extreme sums.` },
        { label: `${m} * randInt(1, 6, 1)`, misconception: "concept-misread", feedback: `That rolls ONE die and multiplies it by ${m}; the dice would always match.` },
        { label: `randInt(1, ${6 * m}, 1)`, misconception: "concept-misread", feedback: "A sum of dice cannot be lower than the number of dice, and the sums are not equally likely." },
      ];
      hints = ["Each die must be simulated separately.", "Adding the dice must produce a distribution where middle sums are more likely."];
      steps = [
        { text: `Each die is independent: randInt(1, 6, ${m}) gives ${m} separate die rolls.` },
        { text: "Add them with sum( ... ).", math: `\\text{sum(randInt(1, 6, ${m}))}` },
        { text: `Using one randInt over the whole range of sums would make all sums equally likely, which is wrong.` },
      ];
    } else if (difficulty === 4) {
      const k = rng.int(3, 8);
      const shots = rng.pick([4, 5, 6, 8, 12]);
      prompt = `${e.who} ${e.good} ${k * 10}% of the time. Which simulation of **one trial of ${shots} attempts** can be repeated to estimate probabilities about the number of successes in ${shots} attempts?`;
      correct = { label: `Use randInt(1, 10, ${shots}) and count the results from 1 through ${k}.` };
      wrong = [
        { label: `Use randInt(1, 10, 1) once and see whether it is 1 through ${k}.`, misconception: "concept-misread", feedback: `That simulates a single attempt, not ${shots} attempts.` },
        { label: `Use randInt(1, ${k}, ${shots}) and count the results.`, misconception: "concept-misread", feedback: "Every number would count as a success. The numbers must include non-success outcomes." },
        { label: `Use randInt(1, ${shots}, 10) and count the results from 1 through ${k}.`, misconception: "concept-misread", feedback: "The arguments are in the wrong order: randInt(low, high, number of trials)." },
      ];
      hints = ["The third argument of randInt is the number of random numbers generated.", `One trial needs ${shots} separate attempts.`];
      steps = [
        { text: `One attempt: randInt(1, 10, 1) with 1 through ${k} meaning success (${k * 10}%).` },
        { text: `One trial has ${shots} attempts, so generate ${shots} numbers: randInt(1, 10, ${shots}).` },
        { text: `Count how many results are 1 through ${k}; repeat for many trials.` },
      ];
    } else {
      const k = rng.int(2, 4);
      prompt = `${e.who} ${e.good} ${k * 10}% of the time. A researcher wants to estimate how many attempts it usually takes until the **first success**. Which simulation plan is correct?`;
      correct = { label: `Generate randInt(1, 10, 1) values one at a time until one is 1 through ${k}; record how many values were generated; repeat for many trials and average.` };
      wrong = [
        { label: `Generate randInt(1, 10, 30) once and count the results from 1 through ${k}.`, misconception: "concept-misread", feedback: "That counts successes in a fixed number of attempts. It does not measure the wait for the first success." },
        { label: `Generate randInt(1, ${k}, 1) values until you get a 1; record the count; repeat.`, misconception: "concept-misread", feedback: `That makes the success chance 1/${k}, not ${k * 10}%.` },
        { label: `Compute 100 ÷ ${k * 10} and report the result without simulating.`, misconception: "concept-misread", feedback: "That is not a simulation, and one number cannot show how the wait varies." },
      ];
      hints = ["The waiting time is the number of attempts needed to get the first success.", "Each trial must stop at the first success and record how long it took."];
      steps = [
        { text: `One attempt: randInt(1, 10, 1), with 1 through ${k} meaning success.` },
        { text: "Repeat attempts until the first success, and record the number of attempts for that trial." },
        { text: "Run many trials and average the recorded counts." },
      ];
    }
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt,
      answer,
      answerDisplay: txt(correct.label),
      hints,
      solution: steps,
      misconceptions: ["concept-misread"],
      calculator: "none",
      params: { difficulty },
    };
  },
  verify(q) {
    return q.answer.kind === "choice" && q.answer.options.length >= 3 ? [] : ["expected choice with 3+ options"];
  },
};

/* ------------------------------------------------------------------ */
/* shared simulated-result generator                                   */
/* ------------------------------------------------------------------ */

interface SimData {
  m: number;
  p: number;
  T: number;
  data: number[];
}

function simulate(rng: Rng, m: number, p: number, T: number): SimData {
  return { m, p, T, data: Array.from({ length: T }, () => binom(rng, m, p)) };
}

function simDiagram(s: SimData, xLabel: string): Diagram {
  return { type: "stat", chart: "dot", data: [...s.data].sort((a, b) => a - b), xLabel, caption: `${s.T} simulated trials.` };
}

/** Exact P(X >= k) for X ~ Binomial(m, p), rounded to 2 decimals (used as a quoted theoretical value). */
function binomTail(m: number, p: number, k: number): number {
  let total = 0;
  for (let x = k; x <= m; x++) {
    let c = 1;
    for (let i = 1; i <= x; i++) c = (c * (m - x + i)) / i;
    total += c * p ** x * (1 - p) ** (m - x);
  }
  return total;
}

/* ------------------------------------------------------------------ */
/* u8.simulations.estimate                                             */
/* ------------------------------------------------------------------ */

export const simEstimate: QuestionTemplate = {
  id: "u8.simulations.estimate",
  skillId: "u8.simulations",
  title: "Estimate a probability from simulated trials",
  difficulties: [1, 2, 3],
  formats: ["numeric", "graph-interpretation", "word-problem"],
  calculator: "optional",
  seconds: 80,
  generate({ rng, difficulty }) {
    const m = 10;
    const p = rng.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
    const T = rng.pick([20, 25, 40, 50]);
    const s = simulate(rng, m, p, T);
    const rateText = rng.pick([
      `A basketball player makes ${p * 100}% of her free throws.`,
      `A seed company says ${p * 100}% of its seeds germinate.`,
      `A volleyball player gets ${p * 100}% of her serves in.`,
      `A call-center agent closes a sale on ${p * 100}% of calls.`,
    ]);
    const intro = `${rateText} In a simulation of ${m} attempts, the number of successes was recorded. The dot plot shows the results of ${T} simulated trials.`;
    const dia = simDiagram(s, `Number of successes in ${m} attempts`);
    // choose a threshold k with at least 1 and at most T-1 trials at/above it
    let k = 0;
    for (let tries = 0; tries < 50; tries++) {
      k = Math.round(m * p) + rng.int(-2, 2);
      const c = s.data.filter((x) => x >= k).length;
      if (c >= 1 && c <= T - 1) break;
    }
    const count = s.data.filter((x) => x >= k).length;
    const frac = count / T;
    if (difficulty === 1) {
      return {
        prompt: `${intro}\n\nIn how many of the ${T} trials were there **at least ${k}** successes?`,
        diagram: dia,
        answer: { kind: "numeric", value: count, exact: String(count), display: String(count) },
        answerDisplay: `${count}`,
        inputHint: "A whole number (count the dots)",
        hints: [`"At least ${k}" includes ${k} and everything larger.`, `Add up the dots at ${k} and to the right.`],
        solution: [
          { text: `Count the dots at ${k} or more on the dot plot.` },
          { text: `There are ${count} such trials out of ${T}.`, math: `${count}` },
        ],
        distractors: ([
          { value: String(s.data.filter((x) => x === k).length), misconception: "concept-misread", feedback: `"At least ${k}" includes all values from ${k} upward, not just ${k}.` },
          { value: String(s.data.filter((x) => x > k).length), misconception: "concept-misread", feedback: `"At least" includes ${k} itself.` },
        ] as Distractor[]).filter((d) => Number(d.value) !== count),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "count", k, T, data: s.data },
      };
    }
    if (difficulty === 2) {
      return {
        prompt: `${intro}\n\nUse the simulation to estimate the probability of getting **at least ${k}** successes in ${m} attempts. Give a decimal.`,
        diagram: dia,
        answer: { kind: "numeric", value: frac, exact: String(frac), display: String(frac) },
        answerDisplay: `\\frac{${count}}{${T}} = ${frac}`,
        inputHint: "A decimal, like 0.35",
        hints: ["Simulated probability = (number of trials with the event) ÷ (total number of trials).", `Count the trials with at least ${k} successes.`],
        solution: [
          { text: `Count the trials with ${k} or more successes: ${count}.` },
          { text: `There were ${T} trials in all.` },
          { text: "Divide.", math: `\\frac{${count}}{${T}} = ${frac}` },
        ],
        distractors: ([
          { value: String(count), misconception: "concept-misread", feedback: "That is the count. Divide it by the total number of trials to get a probability." },
          { value: String(rp(s.data.filter((x) => x === k).length / T, 4)), misconception: "concept-misread", feedback: `"At least ${k}" includes ${k} and everything above it.` },
          { value: String(rp(1 - frac, 4)), misconception: "concept-misread", feedback: `That is the probability of FEWER than ${k} successes.` },
        ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - frac) > 1e-9),
        misconceptions: ["concept-misread"],
        calculator: "optional",
        params: { kind: "prob", k, T, data: s.data },
      };
    }
    const theo = rp(binomTail(m, p, k), 2);
    const gap = Math.abs(frac - theo) * 100;
    return {
      prompt: `${intro}\n\nThe theoretical probability of at least ${k} successes is about ${theo}. By how many **percentage points** does the simulated probability differ from the theoretical value? (Give a positive number.)`,
      diagram: dia,
      answer: { kind: "numeric", value: rp(gap, 6), display: String(rp(gap, 4)), places: 1 },
      answerDisplay: `|${frac} - ${theo}| \\times 100 = ${rp(gap, 2)}`,
      inputHint: "A number of percentage points, rounded to 1 decimal place",
      hints: [`First compute the simulated probability: (trials with at least ${k}) ÷ ${T}.`, `Subtract the theoretical value ${theo} and take the positive difference.`, "Multiply by 100 to express it in percentage points."],
      solution: [
        { text: `${count} of ${T} trials had at least ${k} successes.`, math: `\\frac{${count}}{${T}} = ${frac}` },
        { text: `Subtract the theoretical value.`, math: `|${frac} - ${theo}| = ${rp(Math.abs(frac - theo), 4)}` },
        { text: "Convert to percentage points.", math: `${rp(gap, 2)}` },
      ],
      distractors: ([
        { value: String(rp(Math.abs(frac - theo), 4)), misconception: "rounding", feedback: "That is the difference as a decimal. Multiply by 100 for percentage points." },
        { value: String(rp(frac * 100, 1)), misconception: "concept-misread", feedback: "That is the simulated probability as a percent. Compare it with the theoretical value." },
      ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - gap) > 0.06),
      misconceptions: ["concept-misread"],
      calculator: "optional",
      params: { kind: "gap", k, T, theo, data: s.data },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; k: number; T: number; data: number[]; theo?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const count = p.data.reduce((c, x) => c + (x >= p.k ? 1 : 0), 0);
    if (p.data.length !== p.T) return ["data length != T"];
    const e = p.kind === "count" ? count : p.kind === "prob" ? count / p.T : Math.abs(count / p.T - p.theo!) * 100;
    return Math.abs(q.answer.value - e) < 1e-6 ? [] : [`got ${q.answer.value}, expected ${e}`];
  },
};

/* ------------------------------------------------------------------ */
/* u8.simulations.unusual                                              */
/* ------------------------------------------------------------------ */

export const simUnusual: QuestionTemplate = {
  id: "u8.simulations.unusual",
  skillId: "u8.simulations",
  title: "Decide whether a result is unusual",
  difficulties: [4, 5],
  formats: ["multiple-choice", "graph-interpretation", "word-problem"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const m = 10;
    const p = 0.5;
    const T = rng.pick([50, 100]);
    let s = simulate(rng, m, p, T);
    let k = 0;
    let unusual = false;
    for (let attempt = 0; attempt < 400; attempt++) {
      s = simulate(rng, m, p, T);
      const cands: { k: number; unusual: boolean }[] = [];
      for (let kk = 6; kk <= 10; kk++) {
        const f = s.data.filter((x) => x >= kk).length / T;
        // at least one dot at k or beyond, so the cutoff is visible on the plotted axis
        if (f > 0 && f <= 0.04) cands.push({ k: kk, unusual: true });
        else if (f >= 0.1) cands.push({ k: kk, unusual: false });
      }
      // want both kinds available sometimes; pick randomly among the clear candidates
      if (cands.length > 0) {
        const pick = rng.pick(cands);
        k = pick.k;
        unusual = pick.unusual;
        break;
      }
    }
    const count = s.data.filter((x) => x >= k).length;
    const pct = rp((count / T) * 100, 1);
    const claimant = rng.pick(["A free-throw shooter", "A volleyball server", "A dart player", "A trivia contestant"]);
    const intro = `${claimant} says they succeed 50% of the time. In a test of ${m} tries, they succeed ${k} times. To judge this, a simulation of a 50% success rate (${m} tries per trial) was run ${T} times; the dot plot shows the number of successes in each trial. Treat a result as **unusual** if it happens in fewer than 5% of trials.`;
    const dia = simDiagram(s, `Successes in ${m} tries`);
    let prompt: string;
    let correct: Opt;
    let wrong: Opt[];
    if (difficulty === 4) {
      prompt = `${intro}\n\nIs getting ${k} or more successes unusual?`;
      const yes = `Yes: only ${count} of ${T} trials (${pct}%) had ${k} or more successes, which is under 5%.`;
      const no = `No: ${count} of ${T} trials (${pct}%) had ${k} or more successes, which is at least 5%.`;
      correct = { label: unusual ? yes : no };
      wrong = [
        { label: unusual ? no.replace(/^No: /, "No: ") : yes, misconception: "concept-misread", feedback: unusual ? "Count the dots at " + k + " and above and compare with 5% of " + T + "." : "Count the dots at " + k + " and above; that fraction is at least 5%." },
        { label: `Yes: ${k} is not exactly 5 successes, so it differs from 50%.`, misconception: "concept-misread", feedback: "Results vary from trial to trial. A result is unusual only if it rarely happens in the simulation." },
        { label: "Cannot tell: a simulation can never show whether a result is unusual.", misconception: "concept-misread", feedback: "Simulated frequencies are exactly how we judge whether a result is unusual." },
      ];
    } else {
      prompt = `${intro}\n\nWhich conclusion is best supported by the simulation?`;
      const strong = `The result is unusual (${pct}% of trials), so there is evidence the true success rate is greater than 50%.`;
      const weak = `The result is not unusual (${pct}% of trials), so there is not convincing evidence the true success rate is greater than 50%.`;
      correct = { label: unusual ? strong : weak };
      wrong = [
        { label: unusual ? weak : strong, misconception: "concept-misread", feedback: unusual ? "Fewer than 5% of simulated trials were this extreme, so the result is unusual." : "At least 5% of simulated trials were this extreme, so the result is not unusual." },
        { label: `The result proves the true success rate is exactly ${k * 10}%.`, misconception: "concept-misread", feedback: "One sample cannot prove an exact value; the simulation only tells us what is plausible if the rate were 50%." },
        { label: "The simulation proves the player's claim of 50% is true.", misconception: "concept-misread", feedback: "A simulation of 50% shows what would happen if the claim were true; it cannot prove it." },
      ];
    }
    const { answer } = buildChoice(rng, correct, wrong);
    return {
      prompt,
      diagram: dia,
      answer,
      answerDisplay: txt(correct.label),
      hints: [`Count the dots at ${k} and to the right.`, `Divide by ${T} and compare with 5%.`],
      solution: [
        { text: `Count the simulated trials with ${k} or more successes: ${count}.` },
        { text: `Fraction: ${count}/${T} = ${pct}%.`, math: `\\frac{${count}}{${T}} = ${rp(count / T, 4)}` },
        { text: unusual ? "That is less than 5%, so the result would rarely happen if the true rate were 50%: it is unusual." : "That is at least 5%, so a result like this is fairly common when the true rate is 50%: it is not unusual." },
      ],
      misconceptions: ["concept-misread"],
      calculator: "none",
      params: { k, T, data: s.data, unusual },
    };
  },
  verify(q) {
    const p = q.params as { k: number; T: number; data: number[]; unusual: boolean };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const f = p.data.filter((x) => x >= p.k).length / p.T;
    if (f > 0.04 && f < 0.1) return ["borderline fraction"];
    if (p.data.every((x) => x < p.k)) return ["no plotted value at or beyond the cutoff, so the axis does not reach it"];
    if ((f < 0.05) !== p.unusual) return ["unusual flag disagrees with data"];
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    const isNo = /^No:|is not unusual/.test(opt.label);
    return isNo === !p.unusual ? [] : ["correct option text disagrees"];
  },
};
