/**
 * u3.change-of-base: log_b(x) = log(x)/log(b) = ln(x)/ln(b).
 */
import { Frac } from "@/lib/math/frac";
import type { Distractor, QuestionTemplate } from "../../types";
import { cleanDistractors, fromFracString, logb, mcq, roundTo, fixed } from "./util";

/* ---------------------------------------------------------------- evaluate */

export const changeEvaluate: QuestionTemplate = {
  id: "u3.change-of-base.evaluate",
  skillId: "u3.change-of-base",
  title: "Evaluate a log with change of base",
  difficulties: [1, 2, 3],
  formats: ["numeric"],
  calculator: "required",
  seconds: 60,
  generate({ rng, difficulty }) {
    let b: number;
    let n: number;
    const isPower = (b2: number, n2: number) => Math.abs(logb(b2, n2) - Math.round(logb(b2, n2))) < 1e-9;
    do {
      if (difficulty === 1) {
        b = rng.pick([2, 3]);
        n = rng.int(3, 40);
      } else if (difficulty === 2) {
        b = rng.int(4, 9);
        n = rng.int(10, 500);
      } else {
        b = rng.int(11, 25);
        n = rng.int(30, 3000);
      }
    } while (isPower(b, n) || n === b);
    const value = logb(b, n);
    const useLn = rng.chance(0.4);
    const num = useLn ? `\\ln\\left(${n}\\right)` : `\\log\\left(${n}\\right)`;
    const den = useLn ? `\\ln\\left(${b}\\right)` : `\\log\\left(${b}\\right)`;
    const fn = useLn ? "ln" : "log";
    const rounded = fixed(value, 3);
    const spec = { kind: "numeric" as const, value, places: 3, display: `${rounded}` };
    const dist: Distractor[] = [
      { value: `${fn}(${b})/${fn}(${n})`, misconception: "formula-confusion", feedback: "The ratio is upside down. In change of base the ARGUMENT's log goes on TOP: $\\log_b x = \\frac{\\log x}{\\log b}$." },
      { value: `${fn}(${n})-${fn}(${b})`, misconception: "log-rules", feedback: "A difference of logs is the log of a quotient, not a quotient of logs. Divide the two logs." },
      { value: `${fn}(${n})/${b}`, misconception: "formula-confusion", feedback: `You must divide by the LOG of the base, $\\${fn}(${b})$, not by ${b} itself.` },
    ];
    return {
      prompt: `Use the change-of-base formula to evaluate $\\log_{${b}}\\left(${n}\\right)$. Round to three decimal places.`,
      answer: spec,
      answerDisplay: `\\log_{${b}}(${n}) = \\frac{${num}}{${den}} \\approx ${rounded}`,
      calculator: "required",
      inputHint: `Type ${fn}(${n})/${fn}(${b}) or the decimal`,
      hints: [
        "Calculators only have LOG (base 10) and LN (base e), so rewrite the log with one of those.",
        "Change of base: $\\log_b x = \\dfrac{\\log x}{\\log b}$. The argument goes on top, the base underneath.",
        `Enter $${fn}(${n}) \\div ${fn}(${b})$ with parentheses around each log, and round only at the end.`,
      ],
      solution: [
        { text: "Apply the change-of-base formula (argument over base).", math: `\\log_{${b}}(${n}) = \\frac{${num}}{${den}}` },
        { text: "Evaluate each log with full calculator precision.", math: `\\frac{${roundTo(useLn ? Math.log(n) : Math.log10(n), 5)}}{${roundTo(useLn ? Math.log(b) : Math.log10(b), 5)}}` },
        { text: "Divide and round to three decimal places.", math: `\\approx ${rounded}` },
        { text: `Check: $${b}^{${rounded}} \\approx ${roundTo(b ** Number(rounded), 1)}$, close to ${n}.` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["formula-confusion", "rounding"],
      params: { b, n, value },
    };
  },
  verify(q) {
    const p = q.params as { b: number; n: number; value: number };
    const viaLn = Math.log(p.n) / Math.log(p.b);
    const viaLog = Math.log10(p.n) / Math.log10(p.b);
    const probs: string[] = [];
    if (Math.abs(viaLn - p.value) > 1e-9 || Math.abs(viaLog - p.value) > 1e-9) probs.push("value mismatch");
    if (Math.abs(p.b ** p.value - p.n) > 1e-6 * p.n) probs.push("b^value != n");
    return probs;
  },
};

/* ---------------------------------------------------------------- chain */

export const changeChain: QuestionTemplate = {
  id: "u3.change-of-base.chain",
  skillId: "u3.change-of-base",
  title: "Chain of logarithms",
  difficulties: [3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const c = rng.pick([2, 3, 5]);
    let p: number;
    let q: number;
    if (difficulty === 3) {
      p = 1;
      q = rng.int(2, c === 2 ? 5 : 3);
    } else {
      p = rng.pick([2, 3]);
      q = rng.int(1, c === 2 ? 5 : 3);
      while (q % p === 0) q = rng.int(1, 5);
    }
    const base = c ** p;
    const arg = c ** q;
    const pool = [3, 5, 6, 7, 10, 11, 13].filter((v) => v !== c);
    const mids = rng.sample(pool, difficulty === 5 ? 2 : 1);
    const chain = [base, ...mids, arg];
    const factors: string[] = [];
    for (let i = 0; i < chain.length - 1; i++) factors.push(`\\log_{${chain[i]}}\\left(${chain[i + 1]}\\right)`);
    const expr = factors.join("\\cdot ");
    const ans = new Frac(q, p);
    const spec = { kind: "numeric" as const, value: ans.toNumber(), exact: ans.toString(), display: ans.toTex(), lowestTerms: true, requireExact: true };
    const m1 = mids[0]!;
    const dist: Distractor[] = [
      { value: new Frac(p, q).toString(), misconception: "formula-confusion", feedback: "The ratio is inverted. The final argument's log goes on top, the first base's log underneath." },
      { value: String(q * p), misconception: "arithmetic", feedback: `Reduce correctly: the answer is $\\log_{${base}}(${arg})$, which you can find by writing both as powers of ${c}.` },
      { value: String(m1), misconception: "concept-misread", feedback: "The intermediate numbers cancel in the chain; they do not appear in the answer." },
    ];
    const ratioTex = factors.map((_, i) => `\\frac{\\log ${chain[i + 1]}}{\\log ${chain[i]}}`).join("\\cdot ");
    return {
      prompt: `Evaluate exactly, without a calculator: $${expr}$\n\nGive an integer or a fraction in lowest terms.`,
      answer: spec,
      answerDisplay: `${expr} = ${ans.toTex()}`,
      inputHint: "A whole number or a fraction like 5/2",
      hints: [
        "Rewrite each log with change of base, using the same base (like $\\log$) for every factor.",
        "After rewriting, the middle terms cancel like a telescoping product.",
        `What remains is $\\log_{${base}}(${arg})$. Write ${base} and ${arg} as powers of ${c}.`,
      ],
      solution: [
        { text: "Change every log to the same base (common log).", math: ratioTex },
        { text: "The numerator of each fraction cancels the denominator of the next one.", math: `= \\frac{\\log ${arg}}{\\log ${base}} = \\log_{${base}}(${arg})` },
        { text: `Write both numbers as powers of ${c}.`, math: `${base}=${c}^{${p}},\\quad ${arg}=${c}^{${q}}` },
        {
          text: (p === 1 ? "Solve $" + c + "^{y} = " + c + "^{" + q + "}$" : "Solve $\\left(" + c + "^{" + p + "}\\right)^{y} = " + c + "^{" + q + "}$") + " by equating exponents.",
          math: p === 1 ? `y=${q}` : `${p}y=${q}\\ \\Rightarrow\\ y=${ans.toTex()}`,
        },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["formula-confusion"],
      params: { chain, answer: ans.toString() },
    };
  },
  verify(q) {
    const p = q.params as { chain: number[]; answer: string };
    let prod = 1;
    for (let i = 0; i < p.chain.length - 1; i++) prod *= Math.log(p.chain[i + 1]!) / Math.log(p.chain[i]!);
    return Math.abs(prod - fromFracString(p.answer)) < 1e-9 ? [] : [`product ${prod} vs ${p.answer}`];
  },
};

/* ---------------------------------------------------------------- choose form */

export const changeChooseForm: QuestionTemplate = {
  id: "u3.change-of-base.choose-form",
  skillId: "u3.change-of-base",
  title: "Choose a change-of-base expression",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 40,
  generate({ rng, difficulty }) {
    const b = rng.int(3, 9);
    const n = rng.int(10, 90);
    const fn = rng.pick(["log", "ln"] as const);
    const F = (x: number) => `\\${fn}\\left(${x}\\right)`;
    const other = fn === "log" ? "ln" : "log";
    if (difficulty === 1) {
      const { options, correct } = mcq(rng, `$\\dfrac{${F(n)}}{${F(b)}}$`, [
        { label: `$\\dfrac{${F(b)}}{${F(n)}}$`, misconception: "formula-confusion", feedback: "Upside down: the argument's log goes on top." },
        { label: `$${F(n)} - ${F(b)}$`, misconception: "log-rules", feedback: "A difference of logs is not the same as a quotient of logs." },
        { label: `$\\dfrac{${F(n)}}{${b}}$`, misconception: "formula-confusion", feedback: "Divide by the LOG of the base, not by the base itself." },
        { label: `$\\${fn}\\left(\\dfrac{${n}}{${b}}\\right)$`, misconception: "log-rules", feedback: "$\\log\\frac{x}{b}$ is not $\\log_b x$." },
      ]);
      return {
        prompt: `Which expression is equal to $\\log_{${b}}\\left(${n}\\right)$?`,
        answer: { kind: "choice", options, correct, display: `\\dfrac{${F(n)}}{${F(b)}}` },
        answerDisplay: `\\log_{${b}}(${n}) = \\dfrac{${F(n)}}{${F(b)}}`,
        hints: ["Change of base writes a log of any base as a quotient of two logs with a base your calculator has.", "The argument is the numerator and the base is the denominator.", `$\\log_b x = \\dfrac{\\log x}{\\log b}$.`],
        solution: [
          { text: "Recall the change-of-base formula.", math: "\\log_b x = \\frac{\\log x}{\\log b}" },
          { text: `Here the base is ${b} and the argument is ${n}.`, math: `\\log_{${b}}(${n}) = \\frac{${F(n)}}{${F(b)}}` },
        ],
        misconceptions: ["formula-confusion"],
        params: { b, n },
      };
    }
    if (difficulty === 2) {
      const typed = (x: string) => `$\\texttt{${x}}$`;
      const { options, correct } = mcq(rng, typed(`${fn}(${n})/${fn}(${b})`), [
        { label: typed(`${fn}(${n}/${b})`), misconception: "log-rules", feedback: "That is $\\log$ of the quotient $n \\div b$, a different number." },
        { label: typed(`${fn}(${n})/${b}`), misconception: "formula-confusion", feedback: "You must divide by the log of the base." },
        { label: typed(`${fn}(${b})/${fn}(${n})`), misconception: "formula-confusion", feedback: "Upside down: argument on top." },
        { label: typed(`${fn}(${n}) - ${fn}(${b})`), misconception: "log-rules", feedback: "Subtracting logs is not dividing them." },
      ]);
      return {
        prompt: `Which calculator entry gives $\\log_{${b}}\\left(${n}\\right)$?`,
        answer: { kind: "choice", options, correct, display: `\\texttt{${fn}(${n})/${fn}(${b})}` },
        answerDisplay: `\\log_{${b}}(${n}) = \\dfrac{${F(n)}}{${F(b)}}`,
        hints: ["Change of base turns the log into a quotient of two logs.", "Parentheses matter: each log gets its own parentheses.", `Argument on top: $${fn}(${n})$ divided by $${fn}(${b})$.`],
        solution: [
          { text: "Use $\\log_b x = \\dfrac{\\log x}{\\log b}$.", math: `\\log_{${b}}(${n}) = \\frac{${F(n)}}{${F(b)}}` },
          { text: "Type each log with its own parentheses, then divide.", math: `\\texttt{${fn}(${n})/${fn}(${b})}` },
        ],
        misconceptions: ["formula-confusion", "order-of-operations"],
        params: { b, n },
      };
    }
    // d3: which is NOT equivalent
    const equivalents = [
      `\\dfrac{${F(n)}}{${F(b)}}`,
      `\\dfrac{\\${other}\\left(${n}\\right)}{\\${other}\\left(${b}\\right)}`,
      `\\dfrac{\\log_{2}\\left(${n}\\right)}{\\log_{2}\\left(${b}\\right)}`,
      `\\dfrac{1}{\\log_{${n}}\\left(${b}\\right)}`,
    ];
    const bad = [`\\dfrac{${F(b)}}{${F(n)}}`, `${F(n)} - ${F(b)}`, `\\dfrac{${F(n)}}{${b}}`];
    const wrongPick = rng.sample(equivalents, 3);
    const nonEq = rng.pick(bad);
    const { options, correct } = mcq(
      rng,
      `$${nonEq}$`,
      wrongPick.map((e) => ({
        label: `$${e}$`,
        misconception: "concept-misread" as const,
        feedback: "This one IS equal to $\\log_{" + b + "}(" + n + ")$. The question asks which is NOT equal.",
      })),
    );
    return {
      prompt: `Three of these expressions equal $\\log_{${b}}\\left(${n}\\right)$. Which one does NOT?`,
      answer: { kind: "choice", options, correct, display: nonEq },
      answerDisplay: nonEq,
      hints: [
        `Change of base works with ANY positive base other than 1, not just 10 or $e$.`,
        `Valid forms always have the argument's log on top and the base's log underneath (or the reciprocal of $\\log_{${n}}(${b})$).`,
        "Test the suspicious expression with a calculator and compare it to $\\log_{" + b + "}(" + n + ")$.",
      ],
      solution: [
        { text: "Valid change-of-base forms put the log of the argument over the log of the base, in any one consistent base.", math: `\\log_{${b}}(${n}) = \\frac{\\log_k ${n}}{\\log_k ${b}}` },
        { text: "Also $\\log_b x = \\dfrac{1}{\\log_x b}$, because swapping base and argument inverts the value." },
        { text: "The expression that breaks these patterns is the one that is NOT equal.", math: nonEq },
      ],
      misconceptions: ["formula-confusion", "log-rules"],
      params: { b, n, nonEq },
    };
  },
  verify(q) {
    const p = q.params as { b: number; n: number };
    if (q.answer.kind !== "choice") return ["expected choice"];
    return p.b > 1 && p.n > 1 ? [] : ["bad parameters"];
  },
};

