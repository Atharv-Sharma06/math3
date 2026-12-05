/**
 * u8.population-sample and u8.sampling-methods
 */
import { frac } from "@/lib/math/frac";
import type { Difficulty, QuestionTemplate, Distractor } from "../../types";
import { buildChoice, CONTEXTS, cap, commas, popSize, rp, txt, type Opt } from "./shared";

/* ------------------------------------------------------------------ */
/* u8.population-sample.identify                                       */
/* ------------------------------------------------------------------ */

const SAMPLE_SIZES = [100, 150, 200, 250, 300, 400, 500];

export const populationIdentify: QuestionTemplate = {
  id: "u8.population-sample.identify",
  skillId: "u8.population-sample",
  title: "Population, sample, parameter and statistic",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const c = rng.pick(CONTEXTS);
    const N = popSize(rng, c);
    const n = rng.pick(SAMPLE_SIZES);
    const p = rng.int(10, 40) * 2; // even, so n*p/100 is an integer for every n above
    const k = (n * p) / 100;
    const who = c.noun;
    const setup =
      `A researcher wants to estimate what percent of ${c.whole} ${c.trait}. ` +
      `She randomly selects ${n} of them, and ${k} of the ${n} sampled ${who} say they ${c.trait}, which is ${p}%.`;
    const kind: "population" | "sample" | "type" | "which" | "symbol" | "change" =
      difficulty === 1
        ? rng.pick(["population", "sample"] as const)
        : difficulty === 2
          ? "type"
          : difficulty === 3
            ? "which"
            : rng.pick(["symbol", "change"] as const);

    let prompt = "";
    let correct: Opt;
    let wrong: Opt[];
    let hints: string[];
    let steps: { text: string; math?: string }[];
    const sampleLabel = `the ${n} ${who} who were randomly selected`;
    const popLabel = cap(c.whole);
    const hit = `the ${k} sampled ${who} who ${c.trait}`;

    if (kind === "population") {
      prompt = `${setup}\n\nWhat is the **population** in this study?`;
      correct = { label: popLabel };
      wrong = [
        { label: cap(sampleLabel), misconception: "concept-misread", feedback: "That group is the sample, the part of the population that was actually surveyed." },
        { label: cap(hit), misconception: "concept-misread", feedback: `That is only the members of the sample with the trait, not the whole group being studied.` },
        { label: `The ${p}% who ${c.trait}`, misconception: "concept-misread", feedback: "That is a number computed from the sample, not a group of individuals." },
      ];
      hints = ["The population is the entire group the researcher wants to learn about.", "Look for the group in the first sentence: who is she trying to describe?"];
      steps = [
        { text: "The population is the entire group the researcher wants information about." },
        { text: `She wants to know about ${c.whole}, so that whole group is the population.` },
        { text: `The ${n} randomly selected ${who} are only the sample.` },
      ];
    } else if (kind === "sample") {
      prompt = `${setup}\n\nWhat is the **sample** in this study?`;
      correct = { label: cap(sampleLabel) };
      wrong = [
        { label: popLabel, misconception: "concept-misread", feedback: "The population is the whole group. The sample is the part of it that was actually selected and surveyed." },
        { label: cap(hit), misconception: "concept-misread", feedback: "The sample is everyone who was selected, not just those who have the trait." },
        { label: `The ${p}% who ${c.trait}`, misconception: "concept-misread", feedback: "A percent is a statistic computed from the sample; it is not the sample itself." },
      ];
      hints = ["The sample is the part of the population that is actually surveyed.", "Which group did she randomly select and ask?"];
      steps = [
        { text: "The sample is the subset of the population that was selected and measured." },
        { text: `She randomly selected ${n} ${who} and asked each one.`, math: `n = ${n}` },
        { text: `So the sample is the ${n} randomly selected ${who}, and ${c.whole} is the population.` },
      ];
    } else if (kind === "type") {
      const fromSample = rng.chance(0.5);
      const q = rng.int(10, 90);
      if (fromSample) {
        prompt = `${setup}\n\nThe value ${p}% describes the sampled ${who}. Is ${p}% a parameter or a statistic?`;
      } else {
        prompt = `The complete records of Brightline Analytics show that ${q}% of ${c.whole} ${c.trait}. This value comes from every single one of them.\n\nIs ${q}% a parameter or a statistic?`;
      }
      const sOpt: Opt = { label: "A statistic, because it describes a sample" };
      const pOpt: Opt = { label: "A parameter, because it describes a population" };
      correct = fromSample ? sOpt : pOpt;
      wrong = [
        fromSample
          ? { ...pOpt, misconception: "concept-misread", feedback: "A parameter describes the whole population. This number came from a sample, so it is a statistic." }
          : { ...sOpt, misconception: "concept-misread", feedback: "This number describes every member of the population, so it is a parameter." },
        { label: "A sample, because it is a percent", misconception: "concept-misread", feedback: "A sample is a group of individuals. A percent is a numerical summary." },
        { label: "A population, because it is a percent of people", misconception: "concept-misread", feedback: "A population is a group of individuals. A percent is a numerical summary." },
      ];
      hints = ["A parameter summarizes a whole population; a statistic summarizes a sample.", "Ask: did the number come from everyone in the population, or only from some of them?"];
      steps = [
        { text: "Parameter = numerical summary of the **population**. Statistic = numerical summary of a **sample**." },
        { text: fromSample ? `The ${p}% was computed from the ${n} sampled ${who} only.` : `The ${q}% was computed from every member of the population.` },
        { text: fromSample ? "So it is a statistic." : "So it is a parameter." },
      ];
    } else if (kind === "which") {
      const askStat = rng.chance(0.5);
      prompt = `${setup}\n\nWhich of the following is a **${askStat ? "statistic" : "parameter"}**?`;
      const stat: Opt = { label: `The ${p}% of the sampled ${who} who ${c.trait}` };
      const par: Opt = { label: `The true percent of ${c.whole} who ${c.trait} (unknown)` };
      const variable: Opt = { label: `Each person's answer about whether they ${c.trait}`, misconception: "concept-misread", feedback: "That is the variable being studied (what is measured), not a number summarizing it." };
      const size: Opt = { label: `The sample size, ${n}`, misconception: "concept-misread", feedback: "The sample size tells how many were surveyed; it does not summarize their responses." };
      correct = askStat ? stat : par;
      const other = askStat ? par : stat;
      wrong = [
        { ...other, misconception: "concept-misread", feedback: askStat ? "That describes the whole population, so it is a parameter." : "That was computed from the sample, so it is a statistic." },
        variable,
        size,
      ];
      hints = [
        "A parameter describes the population. A statistic describes the sample.",
        "Both must be numerical summaries. A group of people, or the thing being measured, is neither.",
      ];
      steps = [
        { text: "A parameter is a number that describes a population. A statistic is a number that describes a sample." },
        { text: `The ${p}% was computed from the ${n} sampled ${who}, so it is a statistic. The true percent for ${c.whole} is the parameter.` },
        { text: askStat ? "Choose the number computed from the sample." : "Choose the number that describes the entire population." },
      ];
    } else if (kind === "symbol") {
      prompt = `${setup}\n\nLet $\\hat{p}$ be the sample proportion and $p$ the proportion of ${c.whole} who ${c.trait}. Which statement is correct?`;
      correct = { label: `$\\hat{p} = ${p / 100}$ is a statistic, and $p$ is the parameter being estimated.` };
      wrong = [
        { label: `$\\hat{p} = ${p / 100}$ is a parameter, and $p$ is the statistic.`, misconception: "concept-misread", feedback: "These are reversed. The sample proportion $\\hat p$ is the statistic; $p$ describes the population." },
        { label: `Both $\\hat{p}$ and $p$ are statistics because both are proportions.`, misconception: "concept-misread", feedback: "Being a proportion does not decide it. What matters is whether it describes a sample or the population." },
        { label: `Both $\\hat{p}$ and $p$ are parameters because the sample was random.`, misconception: "concept-misread", feedback: "Random selection does not turn a sample summary into a parameter." },
      ];
      hints = ["$\\hat{p}$ (p-hat) is the proportion in the sample. $p$ is the proportion in the population.", "A statistic comes from a sample. A parameter belongs to the population."];
      steps = [
        { text: `$\\hat{p}$ is computed from the sample: ${k} out of ${n}.`, math: `\\hat{p} = \\frac{${k}}{${n}} = ${p / 100}` },
        { text: "Because it is computed from a sample, $\\hat{p}$ is a statistic." },
        { text: `$p$ is the unknown proportion of ${c.whole} with the trait, so $p$ is the parameter.` },
      ];
    } else {
      prompt = `${setup}\n\nShe now takes a **second** random sample of ${n} ${who} from the same population. Which value is most likely to change from the first sample to the second?`;
      correct = { label: `The sample percent (the statistic)` };
      wrong = [
        { label: `The true percent for the whole population (the parameter)`, misconception: "concept-misread", feedback: "The parameter is a fixed value for the population. It does not depend on which sample is chosen." },
        { label: "Both change, since both depend on the sample", misconception: "concept-misread", feedback: "Only the statistic depends on which individuals were sampled." },
        { label: "Neither changes, because both samples are random and the same size", misconception: "margin-of-error", feedback: "Different random samples contain different people, so sample statistics vary from sample to sample. That variation is the idea behind margin of error." },
      ];
      hints = ["The parameter belongs to the population; the statistic belongs to the sample.", "Would a different group of people give exactly the same percent?"];
      steps = [
        { text: "The parameter is a fixed (though unknown) number describing the whole population." },
        { text: "A new random sample contains different individuals, so the statistic computed from it will usually be a little different." },
        { text: "The sample percent changes from sample to sample; the true percent does not." },
      ];
    }
    const { answer, correctLabel } = buildChoice(rng, correct, wrong);
    return {
      prompt,
      answer,
      answerDisplay: txt(correctLabel),
      hints,
      solution: steps,
      misconceptions: ["concept-misread"],
      calculator: "none",
      params: { kind, N, n, k, p, ctx: c.noun },
    };
  },
  verify(q) {
    const p = q.params as { n: number; k: number; p: number };
    const probs: string[] = [];
    if (Math.abs((p.k / p.n) * 100 - p.p) > 1e-9) probs.push("percent does not match k/n");
    if (q.answer.kind !== "choice") probs.push("expected choice");
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* u8.population-sample.statistic                                      */
/* ------------------------------------------------------------------ */

const QUANTITIES = [
  { q: "hours of sleep last night", unit: "hours", lo: 5, hi: 10 },
  { q: "minutes spent on homework last night", unit: "minutes", lo: 20, hi: 120 },
  { q: "number of text messages sent yesterday", unit: "messages", lo: 10, hi: 90 },
  { q: "number of books read this year", unit: "books", lo: 1, hi: 20 },
  { q: "daily commute time", unit: "minutes", lo: 5, hi: 60 },
];

export const populationStatistic: QuestionTemplate = {
  id: "u8.population-sample.statistic",
  skillId: "u8.population-sample",
  title: "Computing a sample statistic",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["fraction", "numeric", "word-problem"],
  calculator: "optional",
  seconds: 90,
  generate({ rng, difficulty }) {
    const c = rng.pick(CONTEXTS);
    const N = popSize(rng, c);
    const sizes = difficulty === 1 ? [20, 25, 40, 50] : SAMPLE_SIZES;
    const n = rng.pick(sizes);

    if (difficulty === 1) {
      const k = rng.int(3, n - 3);
      const f = frac(k, n);
      return {
        prompt: `A random sample of ${n} ${c.noun} from ${c.whole} was surveyed. Of these, ${k} ${c.trait}.\n\nWhat is the sample proportion $\\hat{p}$ of ${c.noun} in the sample who ${c.trait}? Write it as a fraction in lowest terms.`,
        answer: { kind: "numeric", value: k / n, exact: f.toString(), display: f.toTex(), lowestTerms: true },
        answerDisplay: `\\hat{p} = ${f.toTex()}`,
        inputHint: "A fraction in lowest terms, like 3/8",
        hints: ["The sample proportion is the number with the trait divided by the sample size.", `Use ${k} out of ${n}, then reduce.`],
        solution: [
          { text: "A sample proportion is (number with the trait) ÷ (sample size)." , math: "\\hat{p} = \\frac{\\text{number with trait}}{n}" },
          { text: `Substitute ${k} and ${n}.`, math: `\\hat{p} = \\frac{${k}}{${n}}` },
          { text: "Reduce to lowest terms.", math: `\\hat{p} = ${f.toTex()}` },
        ],
        distractors: ([
          { value: `${k}/${N}`, misconception: "concept-misread", feedback: "Divide by the sample size, not by the size of the whole population." },
          { value: `${n - k}/${n}`, misconception: "concept-misread", feedback: `That is the proportion that do NOT ${c.trait}.` },
          { value: `${n}/${k}`, misconception: "arithmetic", feedback: "A proportion is part over whole, so the sample size goes in the denominator." },
        ] as Distractor[]).filter((d) => {
          const [a, b] = d.value.split("/").map(Number);
          return a! / b! !== k / n;
        }),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "frac", n, k },
      };
    }

    if (difficulty === 2) {
      const p = rng.int(10, 40) * 2;
      const k = (n * p) / 100;
      return {
        prompt: `A random sample of ${n} ${c.noun} from ${c.whole} was surveyed. Of these, ${k} ${c.trait}.\n\nWhat percent of the sample ${c.trait}? This percent is a statistic.`,
        answer: { kind: "numeric", value: p, unit: "%", exact: String(p), display: `${p}\\%` },
        answerDisplay: `${p}\\%`,
        inputHint: "Enter a percent, like 35 or 35%",
        hints: ["Divide the number who have the trait by the sample size, then multiply by 100.", `${k} ÷ ${n} gives a decimal; convert it to a percent.`],
        solution: [
          { text: "Compute the proportion in the sample.", math: `\\hat{p} = \\frac{${k}}{${n}} = ${p / 100}` },
          { text: "Convert to a percent by multiplying by 100.", math: `${p / 100} \\times 100 = ${p}\\%` },
          { text: "Since it summarizes a sample, it is a statistic (the unknown population percent is the parameter)." },
        ],
        distractors: ([
          { value: String(100 - p), misconception: "concept-misread", feedback: "That is the percent who do NOT have the trait." },
          { value: String(rp(p / 100, 2)), misconception: "rounding", feedback: "That is the decimal form. The question asks for a percent." },
          { value: String(rp((k / N) * 100, 2)), misconception: "concept-misread", feedback: "Divide by the sample size, not by the whole population." },
        ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - p) > 1e-6),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "pct", n, k, p },
      };
    }

    if (difficulty === 3) {
      const qty = rng.pick(QUANTITIES);
      const m = rng.pick([4, 5, 8]);
      const values: number[] = [];
      for (let i = 0; i < m; i++) values.push(rng.int(qty.lo, qty.hi));
      let sum = values.reduce((a, b) => a + b, 0);
      // make the mean terminate nicely: n in {4,5,8} always terminates, but avoid a trivial integer-only case
      if (sum % m === 0) {
        if (values[0]! > qty.lo) values[0]! -= 1;
        else values[0]! += 1;
        sum = values.reduce((a, b) => a + b, 0);
      }
      const mean = sum / m;
      const mp = frac(sum, m);
      return {
        prompt: `A random sample of ${m} ${c.noun} from ${c.whole} reported their ${qty.q}: ${values.join(", ")}.\n\nFind the sample mean $\\bar{x}$. This value is a statistic that estimates the population mean $\\mu$.`,
        answer: { kind: "numeric", value: mean, exact: String(mean), display: String(mean) },
        answerDisplay: `\\bar{x} = ${mean}`,
        inputHint: "A decimal, like 6.25",
        hints: ["The sample mean is the sum of the values divided by how many there are.", `Add the ${m} values, then divide by ${m}.`],
        solution: [
          { text: "Add the sample values.", math: `${values.join(" + ")} = ${sum}` },
          { text: `Divide by the sample size, $n = ${m}$.`, math: `\\bar{x} = \\frac{${sum}}{${m}} = ${mean}` },
          { text: "$\\bar{x}$ is a statistic because it comes from a sample; $\\mu$ is the parameter it estimates." },
        ],
        distractors: ([
          { value: String(rp(sum / (m + 1), 3)), misconception: "arithmetic", feedback: `Divide by the number of values, ${m}.` },
          { value: String(sum), misconception: "arithmetic", feedback: "That is the total. Divide by the number of values to get the mean." },
          { value: String(rp([...values].sort((a, b) => a - b)[Math.floor(m / 2)]!, 3)), misconception: "concept-misread", feedback: "That is a middle value (close to the median), not the mean." },
        ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - mean) > 1e-6),
        misconceptions: ["arithmetic"],
        calculator: "optional",
        params: { kind: "mean", values, m, mean, exact: mp.toString() },
      };
    }

    if (difficulty === 4) {
      const claimed = rng.int(20, 70);
      const p = rng.pick([-1, 1]) * rng.int(2, 7) + claimed;
      const pp = Math.round(p / 2) * 2; // even percent so k is an integer
      const adj = pp === claimed ? pp + 2 : pp;
      const k = (n * adj) / 100;
      const diff = Math.abs(adj - claimed);
      return {
        prompt: `The company claims that ${claimed}% of ${c.whole} ${c.trait}. To check, a random sample of ${n} ${c.noun} is taken, and ${k} of them ${c.trait}.\n\nBy how many **percentage points** does the sample statistic differ from the claimed parameter?`,
        answer: { kind: "numeric", value: diff, exact: String(diff), display: String(diff) },
        answerDisplay: `${diff} \\text{ percentage point${diff === 1 ? "" : "s"}}`,
        inputHint: "A number of percentage points, like 4",
        hints: ["First find the sample percent (the statistic).", `Then compare it with the claimed ${claimed}% (the parameter) by subtracting.`, "A difference is always reported as a positive number of percentage points."],
        solution: [
          { text: "Compute the sample percent (statistic).", math: `\\hat{p} = \\frac{${k}}{${n}} \\times 100 = ${adj}\\%` },
          { text: `The claimed value is the parameter, ${claimed}%.` },
          { text: "Subtract and take the positive difference.", math: `|${adj} - ${claimed}| = ${diff}` },
        ],
        distractors: ([
          { value: String(adj), misconception: "concept-misread", feedback: "That is the sample percent itself. The question asks how far it is from the claimed percent." },
          { value: String(adj + claimed), misconception: "arithmetic", feedback: "Subtract to find a difference; do not add." },
          { value: String(rp(((adj - claimed) / claimed) * 100, 1)), misconception: "concept-misread", feedback: "That is a relative (percent) change. The question asks for percentage points: the plain difference." },
        ] as Distractor[]).filter((d) => Math.abs(Number(d.value) - diff) > 1e-6),
        misconceptions: ["concept-misread"],
        calculator: "optional",
        params: { kind: "diff", n, k, claimed, adj, diff },
      };
    }

    // difficulty 5: two random samples pooled
    const n1 = rng.pick([200, 250, 300, 400]);
    const n2 = rng.pick([150, 200, 500, 600].filter((x) => x !== n1));
    const k1 = Math.round((n1 * rng.int(30, 60)) / 100);
    const k2 = Math.round((n2 * rng.int(30, 60)) / 100);
    const combined = ((k1 + k2) / (n1 + n2)) * 100;
    const ans = rp(combined, 1);
    const avgOnly = rp(((k1 / n1 + k2 / n2) / 2) * 100, 1);
    return {
      prompt: `Two independent random samples are taken from ${c.whole}. In the first sample, ${k1} of ${n1} ${c.noun} ${c.trait}. In the second, ${k2} of ${n2} ${c.trait}.\n\nTreat the two samples as one combined sample. What is the combined sample statistic $\\hat{p}$ as a percent? Round to the nearest tenth of a percent.`,
      answer: { kind: "numeric", value: combined, unit: "%", places: 1, display: `${ans}\\%` },
      answerDisplay: `\\hat{p} \\approx ${ans}\\%`,
      inputHint: "A percent rounded to 1 decimal place",
      hints: ["Combine the counts and the sample sizes before dividing.", `Total with the trait: ${k1} + ${k2}. Total sample size: ${n1} + ${n2}.`, "Averaging the two percents only works if the samples are the same size."],
      solution: [
        { text: "Add the counts and the sample sizes.", math: `${k1} + ${k2} = ${k1 + k2}, \\quad ${n1} + ${n2} = ${n1 + n2}` },
        { text: "Divide the combined count by the combined size.", math: `\\hat{p} = \\frac{${k1 + k2}}{${n1 + n2}} \\approx ${rp(combined / 100, 4)}` },
        { text: "Convert to a percent and round to one decimal place.", math: `\\hat{p} \\approx ${ans}\\%` },
      ],
      distractors: Math.abs(avgOnly - ans) > 0.05
        ? [{ value: String(avgOnly), misconception: "arithmetic", feedback: "Averaging the two sample percents ignores that the samples have different sizes. Pool the counts instead." }]
        : [],
      misconceptions: ["arithmetic"],
      calculator: "required",
      params: { kind: "pooled", n1, n2, k1, k2, combined },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string | number[]>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const a = q.answer.value;
    switch (p.kind) {
      case "frac":
        return Math.abs(a - (p.k as number) / (p.n as number)) < 1e-12 ? [] : ["fraction mismatch"];
      case "pct":
        return Math.abs(a - ((p.k as number) / (p.n as number)) * 100) < 1e-9 ? [] : ["pct mismatch"];
      case "mean": {
        const v = p.values as number[];
        return Math.abs(a - v.reduce((x, y) => x + y, 0) / v.length) < 1e-12 ? [] : ["mean mismatch"];
      }
      case "diff":
        return Math.abs(a - Math.abs(((p.k as number) / (p.n as number)) * 100 - (p.claimed as number))) < 1e-9 ? [] : ["diff mismatch"];
      case "pooled":
        return Math.abs(a - (((p.k1 as number) + (p.k2 as number)) / ((p.n1 as number) + (p.n2 as number))) * 100) < 1e-9 ? [] : ["pooled mismatch"];
    }
    return ["unknown kind"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.sampling-methods.identify                                        */
/* ------------------------------------------------------------------ */

type Method = "srs" | "systematic" | "stratified" | "cluster" | "convenience" | "voluntary";

const METHOD_LABEL: Record<Method, string> = {
  srs: "Simple random sample",
  systematic: "Systematic sample",
  stratified: "Stratified sample",
  cluster: "Cluster sample",
  convenience: "Convenience sample",
  voluntary: "Voluntary response sample",
};

const METHOD_NOTE: Record<Method, string> = {
  srs: "every member has the same chance and every group of that size is equally likely (names from a hat)",
  systematic: "a random starting point, then every kth member",
  stratified: "split into groups and randomly sample FROM EVERY group",
  cluster: "randomly choose SOME groups and survey EVERYONE in them",
  convenience: "surveying whoever is easiest to reach",
  voluntary: "people decide for themselves whether to take part",
};

export const samplingIdentify: QuestionTemplate = {
  id: "u8.sampling-methods.identify",
  skillId: "u8.sampling-methods",
  title: "Identify the sampling method",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const c = rng.pick(CONTEXTS);
    const noun = c.noun;
    const n = rng.pick([40, 50, 60, 80, 100, 120, 150]);
    const kStep = rng.int(3, 12);
    const Nsys = n * kStep;
    const g = rng.int(6, 12) * 2; // number of groups
    const m = rng.pick([5, 8, 10, 12, 15, 20]);
    const sel = rng.int(2, 4);
    const N = popSize(rng, c);

    const describe: Record<Method, string> = {
      srs: `The researcher numbers all ${commas(N)} ${noun} on the list, then uses a random number generator to pick ${n} different numbers. Those ${n} ${noun} are surveyed.`,
      systematic: `The ${commas(Nsys)} ${noun} are listed alphabetically. The researcher picks a random starting position among the first ${kStep} names and then surveys every ${kStep}th name after it.`,
      stratified: `The researcher divides ${c.whole} into groups by ${c.stratum}, then randomly selects ${m} ${noun} from each group to survey.`,
      cluster: `The ${noun} are already organized into ${g} ${c.cluster}. The researcher randomly selects ${sel} of the ${c.cluster} and surveys every one of the ${noun} in those ${c.cluster}.`,
      convenience: `The researcher stands at the main entrance and surveys the first ${n} ${noun} who walk by.`,
      voluntary: `The researcher posts a link to an online survey on the organization's website. The ${n} ${noun} who choose to fill it out make up the sample.`,
    };

    let pool: Method[];
    let method: Method;
    let prompt: string;
    let hints: string[];
    if (difficulty === 1) {
      pool = ["srs", "stratified", "cluster", "systematic"];
      method = rng.pick(pool);
      prompt = `A researcher studies ${c.whole}. ${describe[method]}\n\nWhat type of sampling method is this?`;
      hints = ["Look for how the sample was chosen: by a random draw, by groups, or by a pattern?", "Does the researcher sample from every group, from only some groups, or from the whole list?"];
    } else if (difficulty === 2) {
      pool = ["srs", "stratified", "cluster", "systematic", "convenience"];
      method = rng.pick(pool);
      prompt = `A researcher studies ${c.whole}. ${describe[method]}\n\nWhat type of sampling method is this?`;
      hints = ["Ask whether chance or convenience decided who was chosen.", "Cluster: only SOME groups, but EVERYONE in them. Stratified: EVERY group, but only SOME people in each."];
    } else if (difficulty === 3) {
      pool = ["srs", "stratified", "cluster", "systematic", "convenience", "voluntary"];
      method = rng.pick(pool);
      prompt = `A researcher studies ${c.whole}. ${describe[method]}\n\nWhich sampling method does this describe?`;
      hints = ["Decide first whether the selection was random at all.", "If groups are involved, compare: are all groups used (stratified) or only a randomly chosen few (cluster)?"];
    } else if (difficulty === 4) {
      // Look-alike pairs: stratified vs cluster, systematic vs srs, convenience vs voluntary
      method = rng.pick(["stratified", "cluster", "systematic", "convenience"] as Method[]);
      const extra: Record<string, string> = {
        stratified: ` The researcher chose this plan so that every one of the ${c.stratum} would be represented.`,
        cluster: ` The researcher chose this plan because traveling to every ${c.cluster.replace(/s$/, "")} would be too costly.`,
        systematic: ` The first position is chosen by a random draw, and no further random selection is made.`,
        convenience: ` The researcher says, "I only had a free hour, so I took whoever was nearby."`,
      };
      pool = ["srs", "stratified", "cluster", "systematic", "convenience", "voluntary"];
      prompt = `A researcher studies ${c.whole}. ${describe[method]}${extra[method]}\n\nWhich sampling method does this describe?`;
      hints = ["Reread how the individuals were chosen, not why the researcher chose the plan.", "Systematic needs a fixed interval; stratified needs sampling inside every group; cluster samples whole groups."];
    } else {
      // difficulty 5: choose the best method for the stated goal
      const goal = rng.pick(["stratified", "cluster", "srs"] as const);
      const goalText: Record<typeof goal, string> = {
        stratified: `A researcher studying ${c.whole} is worried that a simple random sample might, by chance, include very few from some of the ${c.stratum}. She wants every one of the ${c.stratum} to be represented in the sample, and she can randomly select people from within each group.`,
        cluster: `A researcher studying ${c.whole} cannot afford to visit individuals one at a time. The ${noun} are already organized into ${c.cluster}, and it is cheap to survey everyone at a handful of ${c.cluster} in one visit.`,
        srs: `A researcher studying ${c.whole} has a complete numbered list of all ${commas(N)} ${noun}. No subgroup is of special interest, and she wants every member to have the same chance of being selected.`,
      };
      method = goal;
      pool = ["srs", "stratified", "cluster", "systematic"];
      prompt = `${goalText[goal]}\n\nWhich sampling method fits her goal best?`;
      hints = ["Match the goal to the method's purpose, not just its mechanics.", "Representation of every subgroup points to one method; cutting travel cost by sampling whole groups points to another."];
    }

    const options = pool.filter((x) => x !== method);
    const swap: Partial<Record<Method, Method>> = { cluster: "stratified", stratified: "cluster", srs: "systematic", systematic: "srs", convenience: "voluntary", voluntary: "convenience" };
    const wrongMethods: Method[] = [];
    if (swap[method] && options.includes(swap[method]!)) wrongMethods.push(swap[method]!);
    for (const o of rng.shuffle(options)) if (!wrongMethods.includes(o) && wrongMethods.length < 3) wrongMethods.push(o);
    const { answer } = buildChoice(
      rng,
      { label: METHOD_LABEL[method] },
      wrongMethods.map((w) => ({
        label: METHOD_LABEL[w],
        misconception: "sampling-method" as const,
        feedback:
          (w === "cluster" && method === "stratified") || (w === "stratified" && method === "cluster")
            ? "Cluster and stratified sampling are easy to mix up. Cluster: randomly choose SOME groups, then survey everyone in them. Stratified: take a random sample FROM EVERY group."
            : `That would be ${METHOD_NOTE[w]}. Compare that with how the people were actually chosen here.`,
      })),
    );
    return {
      prompt,
      answer,
      answerDisplay: txt(METHOD_LABEL[method]),
      hints,
      solution: [
        { text: "Identify how the individuals in the sample were chosen." },
        { text: `Here, ${METHOD_NOTE[method]}.` },
        { text: `This matches a **${METHOD_LABEL[method].toLowerCase()}**.` },
      ],
      misconceptions: ["sampling-method"],
      calculator: "none",
      params: { method, difficulty },
    };
  },
  verify(q) {
    const p = q.params as { method: Method };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const opt = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct);
    return opt && opt.label === METHOD_LABEL[p.method] ? [] : ["correct option does not match method"];
  },
};

/* ------------------------------------------------------------------ */
/* u8.sampling-methods.allocation                                      */
/* ------------------------------------------------------------------ */

const STRATA_SETS = [
  { place: "Hillcrest High School", prep: "at", noun: "students", names: ["freshmen", "sophomores", "juniors", "seniors"] },
  { place: "Brightwater Manufacturing", prep: "at", noun: "employees", names: ["day-shift", "evening-shift", "night-shift"] },
  { place: "Granville County", prep: "in", noun: "voters", names: ["ages 18 to 29", "ages 30 to 49", "ages 50 to 64", "ages 65 and older"] },
  { place: "Summit Fitness", prep: "at", noun: "members", names: ["basic", "standard", "premium"] },
];

export const samplingAllocation: QuestionTemplate = {
  id: "u8.sampling-methods.allocation",
  skillId: "u8.sampling-methods",
  title: "Sampling plan calculations",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["fraction", "numeric", "word-problem"],
  calculator: "optional",
  seconds: 90,
  generate({ rng, difficulty }) {
    const set = rng.pick(STRATA_SETS);
    if (difficulty === 1) {
      const N = rng.pick([200, 250, 400, 500, 600, 800, 1000]);
      const n = rng.pick([10, 20, 25, 40, 50].filter((x) => x < N / 4 && N % 1 === 0));
      const f = frac(n, N);
      return {
        prompt: `A simple random sample of ${n} ${set.noun} is chosen from the ${N} ${set.noun} ${set.prep} ${set.place}.\n\nWhat is the probability that one particular member is selected? Give a fraction in lowest terms.`,
        answer: { kind: "numeric", value: n / N, exact: f.toString(), display: f.toTex(), lowestTerms: true },
        answerDisplay: f.toTex(),
        inputHint: "A fraction in lowest terms",
        hints: ["In a simple random sample every member has the same chance.", `${n} of the ${N} members get picked.`],
        solution: [
          { text: "Every member is equally likely to be chosen, so the chance is (sample size) ÷ (population size).", math: `P = \\frac{n}{N}` },
          { text: "Substitute and reduce.", math: `\\frac{${n}}{${N}} = ${f.toTex()}` },
        ],
        distractors: ([
          { value: `1/${n}`, misconception: "concept-misread", feedback: "That would be the chance if only one member were chosen from a group of that size, but there are more members than that." },
          { value: `${N - n}/${N}`, misconception: "concept-misread", feedback: "That is the chance of NOT being selected." },
        ] as Distractor[]).filter((d) => {
          const [a, b] = d.value.split("/").map(Number);
          return a! / b! !== n / N;
        }),
        misconceptions: ["concept-misread"],
        calculator: "none",
        params: { kind: "srs", N, n },
      };
    }
    if (difficulty === 2) {
      const n = rng.pick([20, 25, 30, 40, 50, 60]);
      const k = rng.int(4, 15);
      const N = n * k;
      return {
        prompt: `A quality-control team wants a **systematic sample** of ${n} items from a production list of ${commas(N)} items. They will randomly choose a starting item and then take every $k$th item after it.\n\nWhat is $k$?`,
        answer: { kind: "numeric", value: k, exact: String(k), display: String(k) },
        answerDisplay: `k = ${k}`,
        inputHint: "A whole number",
        hints: ["The interval is the population size divided by the sample size.", `${commas(N)} ÷ ${n}`],
        solution: [
          { text: "In a systematic sample, the step size is the population size divided by the sample size.", math: `k = \\frac{N}{n}` },
          { text: "Substitute.", math: `k = \\frac{${commas(N)}}{${n}} = ${k}` },
          { text: `They will take every ${k}th item, after a random start.` },
        ],
        distractors: ([
          { value: String(N - n), misconception: "arithmetic", feedback: "Divide the population size by the sample size; do not subtract." },
          { value: String(n), misconception: "concept-misread", feedback: "The sample size is not the step. The step is N ÷ n." },
        ] as Distractor[]).filter((d) => Number(d.value) !== k),
        misconceptions: ["sampling-method"],
        calculator: "none",
        params: { kind: "sys-k", N, n, k },
      };
    }
    if (difficulty === 4) {
      const k = rng.int(8, 20);
      const r = rng.int(2, k - 1);
      const j = rng.int(4, 9);
      const ans = r + (j - 1) * k;
      return {
        prompt: `A systematic sample is taken from a numbered list of ${set.noun} ${set.prep} ${set.place}. A random number between 1 and ${k} gives a starting position of ${r}, and then every ${k}th ${set.noun.replace(/s$/, "")} after that is chosen.\n\nWhat is the list position of the ${j}th ${set.noun.replace(/s$/, "")} selected?`,
        answer: { kind: "numeric", value: ans, exact: String(ans), display: String(ans) },
        answerDisplay: `${r} + ${j - 1}\\cdot ${k} = ${ans}`,
        inputHint: "A position number",
        hints: ["The first position chosen is the start. Each later one adds the step size.", `The ${j}th selection is ${j - 1} steps after the start.`],
        solution: [
          { text: `The 1st selection is position ${r}. Each new selection adds ${k}.` },
          { text: `The ${j}th selection is ${j - 1} steps after the first.`, math: `r + (j-1)k = ${r} + ${j - 1}\\cdot ${k}` },
          { text: "Compute.", math: `${r} + ${(j - 1) * k} = ${ans}` },
        ],
        distractors: ([
          { value: String(r + j * k), misconception: "arithmetic", feedback: `The start counts as the first selection, so add only ${j - 1} steps.` },
          { value: String(r * j * k), misconception: "arithmetic", feedback: "Positions increase by adding the step, not by multiplying." },
        ] as Distractor[]).filter((d) => Number(d.value) !== ans),
        misconceptions: ["arithmetic"],
        calculator: "none",
        params: { kind: "sys-pos", k, r, j, ans },
      };
    }
    // difficulty 3 and 5: proportional stratified allocation
    const sizes = set.names.map(() => rng.int(2, 9) * 100);
    const total = sizes.reduce((a, b) => a + b, 0);
    // sample size = total/10 or total/20, always a whole number for each stratum when sizes are multiples of 100
    const n = total / 10;
    const share = sizes.map((s) => (s * n) / total); // = s / 10
    const idx = rng.int(0, sizes.length - 1);
    const table = {
      type: "table" as const,
      headers: ["Group", `Number of ${set.noun}`],
      rows: set.names.map((nm, i) => [nm, String(sizes[i])]),
      caption: `Total: ${commas(total)} ${set.noun}`,
    };
    if (difficulty === 3) {
      return {
        prompt: `A stratified random sample of ${n} ${set.noun} will be taken from ${set.place}, with each group's share of the sample proportional to its share of the population.\n\nHow many of the sampled ${set.noun} should come from the ${set.names[idx]} group?`,
        diagram: table,
        answer: { kind: "numeric", value: share[idx]!, exact: String(share[idx]), display: String(share[idx]) },
        answerDisplay: `${share[idx]}`,
        inputHint: "A whole number",
        hints: ["Find that group's fraction of the whole population.", `Multiply the fraction ${sizes[idx]}/${total} by the sample size ${n}.`],
        solution: [
          { text: `The total population is ${total}.`, math: sizes.join(" + ") + ` = ${total}` },
          { text: `The ${set.names[idx]} group is a fraction ${sizes[idx]}/${total} of the population.` },
          { text: "Take that same fraction of the sample.", math: `\\frac{${sizes[idx]}}{${total}} \\times ${n} = ${share[idx]}` },
        ],
        distractors: ([
          { value: String(rp(n / sizes.length, 1)), misconception: "sampling-method", feedback: "Equal numbers from each group is not proportional. A larger group should supply more of the sample." },
          { value: String(sizes[idx]), misconception: "concept-misread", feedback: "That is the size of the group in the population, not the number to sample." },
        ] as Distractor[]).filter((d) => Number(d.value) !== share[idx]),
        misconceptions: ["sampling-method"],
        calculator: "optional",
        params: { kind: "strat", sizes, total, n, idx, share },
      };
    }
    // difficulty 5: how many more from one group than another
    const j = (idx + 1 + rng.int(0, sizes.length - 2)) % sizes.length;
    const diff = Math.abs(share[idx]! - share[j]!);
    // avoid equal groups
    if (diff === 0) sizes[j] = sizes[j]! + 100;
    let iA = idx;
    let iB = j;
    if (sizes[iA]! < sizes[iB]!) [iA, iB] = [iB, iA];
    const total2 = sizes.reduce((a, b) => a + b, 0);
    const n2 = total2 / 10;
    const sh2 = sizes.map((s) => s / 10);
    const diff2 = Math.abs(sh2[iA]! - sh2[iB]!);
    const table2 = { ...table, rows: set.names.map((nm, i) => [nm, String(sizes[i])]), caption: `Total: ${commas(total2)} ${set.noun}` };
    return {
      prompt: `A stratified random sample of ${n2} ${set.noun} will be taken from ${set.place}, proportional to group size.\n\nHow many **more** ${set.noun} will be sampled from the ${set.names[iA]} group than from the ${set.names[iB]} group? (Enter a positive number.)`,
      diagram: table2,
      answer: { kind: "numeric", value: diff2, exact: String(diff2), display: String(diff2) },
      answerDisplay: `${sh2[iA]!} - ${sh2[iB]!} = ${sh2[iA]! - sh2[iB]!}`.replace(/= -/, "= -"),
      inputHint: "A positive whole number",
      hints: ["Find the number sampled from each group, then compare.", `Each group contributes (group size ÷ ${total2}) × ${n2}.`, `Here that works out to one sampled ${set.noun.replace(/s$/, "")} for every 10 in the group.`],
      solution: [
        { text: `Total population: ${total2}. Sample: ${n2}, so the sampling fraction is ${n2}/${total2} = 1/10.` },
        { text: `${cap(set.names[iA]!)}: ${sizes[iA]}/10 = ${sh2[iA]}. ${cap(set.names[iB]!)}: ${sizes[iB]}/10 = ${sh2[iB]}.` },
        { text: "Subtract to compare.", math: `|${sh2[iA]} - ${sh2[iB]}| = ${diff2}` },
      ],
      distractors: ([
        { value: String(Math.abs(sizes[iA]! - sizes[iB]!)), misconception: "concept-misread", feedback: "That is the difference in population sizes. Convert each to its share of the sample first." },
      ] as Distractor[]).filter((d) => Number(d.value) !== diff2),
      misconceptions: ["concept-misread"],
      calculator: "optional",
      params: { kind: "strat-diff", sizes, total: total2, n: n2, idx: iA, j: iB, diff: diff2 },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | number[] | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const a = q.answer.value;
    switch (p.kind) {
      case "srs":
        return Math.abs(a - (p.n as number) / (p.N as number)) < 1e-12 ? [] : ["srs mismatch"];
      case "sys-k":
        return (p.N as number) === (p.n as number) * a ? [] : ["N != n*k"];
      case "sys-pos": {
        // list the first j positions explicitly
        const pos: number[] = [];
        for (let i = 0; i < (p.j as number); i++) pos.push((p.r as number) + i * (p.k as number));
        return pos[pos.length - 1] === a ? [] : ["position mismatch"];
      }
      case "strat": {
        const sizes = p.sizes as number[];
        const total = sizes.reduce((x, y) => x + y, 0);
        const exact = (sizes[p.idx as number]! * (p.n as number)) / total;
        return Math.abs(a - exact) < 1e-9 && Number.isInteger(exact) ? [] : ["strat mismatch"];
      }
      case "strat-diff": {
        const sizes = p.sizes as number[];
        const total = sizes.reduce((x, y) => x + y, 0);
        const n = p.n as number;
        const e = (sizes[p.idx as number]! * n) / total - (sizes[p.j as number]! * n) / total;
        // "how many MORE from the first group than the second": the first group must be the larger one
        if (e <= 0) return ["asks 'how many more' but the first group is not larger"];
        return Math.abs(a - e) < 1e-9 && total === n * 10 ? [] : ["strat diff mismatch"];
      }
    }
    return ["unknown kind"];
  },
};

export type { Difficulty };
