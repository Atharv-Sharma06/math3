/**
 * u3.log-evaluate: evaluate logs with "what power?" reasoning, with a
 * calculator (log = base 10, ln = base e), and by estimating between integers.
 */
import { Frac, frac, gcd } from "@/lib/math/frac";
import type { Distractor, QuestionTemplate } from "../../types";
import { cleanDistractors, fromFracString, logb, logTex, mcq, roundTo, fixed } from "./util";

/* ---------------------------------------------------------------- exact */

interface ExactCase {
  /** LaTeX of the whole log expression. */
  tex: string;
  answer: Frac;
  /** Numeric recomputation recipe for verify(). */
  baseVal: number;
  argVal: number;
  nested?: { a: number; b: number };
  hint: string;
  steps: { text: string; math?: string }[];
  distract: Distractor[];
}

export const evaluateExact: QuestionTemplate = {
  id: "u3.log-evaluate.exact",
  skillId: "u3.log-evaluate",
  title: "Evaluate a logarithm without a calculator",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 50,
  generate({ rng, difficulty }) {
    let c: ExactCase;
    if (difficulty === 1) {
      const b = rng.pick([2, 3, 4, 5, 6, 7, 10]);
      const k = rng.int(2, b === 2 ? 6 : b <= 5 ? 4 : 3);
      const arg = b ** k;
      c = {
        tex: logTex(b, `${arg}`),
        answer: frac(k),
        baseVal: b,
        argVal: arg,
        hint: b === 10 ? "$\\log$ with no base written means base $10$." : `Ask: ${b} to what power equals ${arg}?`,
        steps: [
          { text: `Set the log equal to $y$ and rewrite in exponential form: ${b === 10 ? "the common log has base 10" : `the base is ${b}`}.`, math: `${b}^{y} = ${arg}` },
          { text: `Write ${arg} as a power of ${b}.`, math: `${b}^{y} = ${b}^{${k}}` },
          { text: "Equal bases, so the exponents are equal.", math: `y = ${k}` },
        ],
        distract: [
          { value: String(arg / b), misconception: "concept-misread", feedback: `A log is an EXPONENT, not a quotient: find the power of ${b} that gives ${arg}.` },
          { value: String(k + 1), misconception: "arithmetic", feedback: `Check: $${b}^{${k + 1}}=${b ** (k + 1)}$, not ${arg}.` },
        ],
      };
    } else if (difficulty === 2) {
      const kind = rng.pick(["neg", "zero", "self", "ln"] as const);
      if (kind === "neg") {
        const b = rng.pick([2, 3, 4, 5, 10]);
        const k = rng.int(1, b === 2 ? 5 : 3);
        const arg = frac(1, b ** k);
        c = {
          tex: logTex(b, arg.toTex()),
          answer: frac(-k),
          baseVal: b,
          argVal: arg.toNumber(),
          hint: "An argument between 0 and 1 gives a negative log (when the base is greater than 1).",
          steps: [
            { text: "Rewrite the reciprocal as a power with a negative exponent.", math: `${arg.toTex()} = ${b}^{-${k}}` },
            { text: "The log of a power of the base is the exponent.", math: `${logTex(b, `${b}^{-${k}}`)} = -${k}` },
          ],
          distract: [
            { value: String(k), misconception: "sign-error", feedback: "The argument is less than 1, so the log must be negative." },
            { value: String(b ** k), misconception: "concept-misread", feedback: `You computed $${b}^{${k}}$; a log asks for the exponent that gives $${arg.toTex()}$.` },
          ],
        };
      } else if (kind === "zero") {
        const b = rng.pick([2, 3, 5, 6, 7, 9, 10]);
        c = {
          tex: logTex(b, "1"),
          answer: frac(0),
          baseVal: b,
          argVal: 1,
          hint: "Any nonzero number to the power 0 equals 1.",
          steps: [
            { text: "Rewrite in exponential form.", math: `${b}^{y} = 1` },
            { text: "Any nonzero base to the power 0 is 1, so the exponent is 0.", math: "y = 0" },
          ],
          distract: [
            { value: "1", misconception: "concept-misread", feedback: `$${b}^{1}=${b}$, not 1. It is $${b}^{0}$ that equals 1.` },
            { value: String(b), misconception: "concept-misread", feedback: "A log is an exponent, not the base or the argument." },
          ],
        };
      } else if (kind === "self") {
        const b = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12]);
        c = {
          tex: logTex(b, `${b}`),
          answer: frac(1),
          baseVal: b,
          argVal: b,
          hint: "How many times is the base used as a factor to make itself?",
          steps: [
            { text: "Rewrite in exponential form.", math: `${b}^{y} = ${b}` },
            { text: `${b} is ${b}^1, so the exponent is 1.`, math: "y = 1" },
          ],
          distract: [
            { value: "0", misconception: "concept-misread", feedback: `$\\log_b(1)=0$, but here the argument is ${b}, not 1.` },
            { value: String(b), misconception: "concept-misread", feedback: "The log is the exponent, not the number itself." },
          ],
        };
      } else {
        const k = rng.int(2, 6);
        c = {
          tex: `\\ln\\left(e^{${k}}\\right)`,
          answer: frac(k),
          baseVal: Math.E,
          argVal: Math.E ** k,
          hint: "$\\ln$ is the log with base $e$.",
          steps: [
            { text: "$\\ln$ means $\\log_e$, so it undoes $e^{x}$.", math: `\\ln\\left(e^{${k}}\\right) = \\log_e\\left(e^{${k}}\\right)` },
            { text: "The log of a power of the base is the exponent.", math: `= ${k}` },
          ],
          distract: [
            { value: `${k}*e`, misconception: "exponent-rules", feedback: "Do not multiply by $e$: $\\ln$ and $e^{x}$ cancel each other." },
            { value: String(k + 1), misconception: "arithmetic", feedback: "$\\ln(e^{k})$ equals the exponent $k$ exactly." },
          ],
        };
      }
    } else if (difficulty === 3) {
      let cc = rng.pick([2, 3, 5]);
      let m = rng.pick([2, 3]);
      let n = rng.int(1, m === 2 ? 5 : 4);
      while (gcd(m, n) === m || n % m === 0 || cc ** Math.max(m, n) > 400) {
        cc = rng.pick([2, 3]);
        m = rng.pick([2, 3]);
        n = rng.int(1, 5);
      }
      const neg = rng.chance(0.4);
      const base = cc ** m;
      const argVal = neg ? 1 / cc ** n : cc ** n;
      const ans = new Frac(neg ? -n : n, m);
      const argT = neg ? frac(1, cc ** n).toTex() : `${cc ** n}`;
      c = {
        tex: logTex(base, argT),
        answer: ans,
        baseVal: base,
        argVal,
        hint: `Write both ${base} and the argument as powers of ${cc}.`,
        steps: [
          { text: `Write the base and the argument as powers of ${cc}.`, math: `${base} = ${cc}^{${m}},\\quad ${argT} = ${cc}^{${neg ? -n : n}}` },
          { text: "Rewrite: the base raised to the unknown exponent equals the argument.", math: `\\left(${cc}^{${m}}\\right)^{y} = ${cc}^{${neg ? -n : n}}` },
          { text: "Multiply exponents on the left, then set the exponents equal.", math: `${m}y = ${neg ? -n : n}` },
          { text: "Solve for $y$.", math: `y = ${ans.toTex()}` },
        ],
        distract: [
          { value: new Frac(m, neg ? -n : n).toString(), misconception: "fraction-arithmetic", feedback: "You inverted the fraction: the exponent of the argument goes on top, the base's exponent on the bottom." },
          { value: new Frac(neg ? n : -n, m).toString(), misconception: "sign-error", feedback: neg ? "The argument is less than 1, so the log is negative." : "The argument is greater than 1, so the log is positive." },
          { value: String(neg ? -n : n), misconception: "exponent-rules", feedback: "You forgot to divide by the exponent of the base: $m\\,y = n$ gives $y = n/m$." },
        ],
      };
    } else {
      const kind = rng.pick(["fracbase", "nested"] as const);
      if (kind === "fracbase") {
        const b = rng.pick([2, 3, 4, 5]);
        const k = rng.int(2, b === 2 ? 5 : 3);
        const argInv = rng.chance(0.5);
        const argT = argInv ? frac(1, b ** k).toTex() : `${b ** k}`;
        const ans = frac(argInv ? k : -k);
        c = {
          tex: `\\log_{\\frac{1}{${b}}}\\left(${argT}\\right)`,
          answer: ans,
          baseVal: 1 / b,
          argVal: argInv ? 1 / b ** k : b ** k,
          hint: `$\\frac{1}{${b}} = ${b}^{-1}$.`,
          steps: [
            { text: "Rewrite in exponential form.", math: `\\left(\\frac{1}{${b}}\\right)^{y} = ${argT}` },
            { text: `Write each side with base ${b}.`, math: `${b}^{-y} = ${b}^{${argInv ? -k : k}}` },
            { text: "Set the exponents equal and solve.", math: `-y = ${argInv ? -k : k}\\ \\Rightarrow\\ y = ${ans.toTex()}` },
          ],
          distract: [
            { value: String(-ans.n), misconception: "sign-error", feedback: "A base between 0 and 1 reverses the sign: $\\left(\\tfrac1b\\right)^{y}=b^{-y}$." },
            { value: String(k), misconception: "sign-error", feedback: "Remember $\\frac{1}{b}=b^{-1}$, so the exponent changes sign." },
          ],
        };
      } else {
        const a = 2;
        const k = rng.int(2, 3);
        const b = rng.pick(k === 2 ? [2, 3, 5] : [2, 3]);
        const inner = a ** k;
        const argVal = b ** inner;
        c = {
          tex: `\\log_{${a}}\\left(\\log_{${b}}\\left(${argVal}\\right)\\right)`,
          answer: frac(k),
          baseVal: a,
          argVal,
          nested: { a, b },
          hint: "Evaluate the inside log first.",
          steps: [
            { text: "Work from the inside out. First evaluate the inner log.", math: `\\log_{${b}}\\left(${argVal}\\right) = ${inner}\\quad\\text{since } ${b}^{${inner}} = ${argVal}` },
            { text: "Now the outer log.", math: `\\log_{${a}}\\left(${inner}\\right) = ${k}\\quad\\text{since } ${a}^{${k}} = ${inner}` },
          ],
          distract: [
            { value: String(inner), misconception: "order-of-operations", feedback: "That is only the inner log. Apply the outer log to it as well." },
            { value: String(k + 1), misconception: "arithmetic", feedback: `Check: ${a}^{${k + 1}} = ${a ** (k + 1)}, not ${inner}.` },
          ],
        };
      }
    }
    const spec = {
      kind: "numeric" as const,
      value: c.answer.toNumber(),
      exact: c.answer.toString(),
      display: c.answer.toTex(),
      lowestTerms: true,
      requireExact: true,
    };
    return {
      prompt: `Evaluate without a calculator: $${c.tex}$\n\nGive an integer or a fraction in lowest terms.`,
      answer: spec,
      answerDisplay: `${c.tex} = ${c.answer.toTex()}`,
      inputHint: "A whole number or a fraction like -2/3",
      hints: [
        "A logarithm is an exponent: it asks 'what power of the base gives the argument?'",
        c.hint,
        `Rewrite as $b^{y} = \\text{argument}$ and match the exponents.`,
      ],
      solution: c.steps,
      distractors: cleanDistractors(spec, c.distract),
      misconceptions: ["concept-misread"],
      params: {
        baseVal: c.baseVal,
        argVal: c.argVal,
        nested: c.nested ?? null,
        answer: c.answer.toString(),
      },
    };
  },
  verify(q) {
    const p = q.params as { baseVal: number; argVal: number; nested: { a: number; b: number } | null; answer: string };
    const got = p.nested ? logb(p.nested.a, logb(p.nested.b, p.argVal)) : logb(p.baseVal, p.argVal);
    const want = fromFracString(p.answer);
    return Math.abs(got - want) < 1e-9 ? [] : [`log evaluates to ${got}, answer says ${want}`];
  },
};

/* ---------------------------------------------------------------- calculator */

export const evaluateCalc: QuestionTemplate = {
  id: "u3.log-evaluate.calculator",
  skillId: "u3.log-evaluate",
  title: "Evaluate common and natural logs with a calculator",
  difficulties: [2, 3, 4],
  formats: ["numeric"],
  calculator: "required",
  seconds: 45,
  generate({ rng, difficulty }) {
    const notPow10 = (n: number) => Math.abs(logb(10, n) - Math.round(logb(10, n))) > 1e-9;
    let tex: string;
    let value: number;
    let calcText: string;
    let params: Record<string, unknown>;
    let distract: Distractor[];
    if (difficulty === 2) {
      let n = rng.int(2, 999);
      while (!notPow10(n)) n = rng.int(2, 999);
      tex = `\\log\\left(${n}\\right)`;
      value = Math.log10(n);
      calcText = `log(${n})`;
      params = { type: "log", n };
      distract = [
        { value: String(roundTo(Math.log(n), 3)), misconception: "concept-misread", feedback: "That is $\\ln$ (base $e$). $\\log$ with no base is base 10." },
        { value: String(roundTo(Math.log10(n) * 10, 3)), misconception: "arithmetic", feedback: "Check the decimal point in your calculator result." },
      ];
    } else if (difficulty === 3) {
      const useLn = rng.chance(0.5);
      const whole = rng.chance(0.5);
      const n = whole ? rng.int(2, 400) : roundTo(rng.int(5, 995) / 1000 * (useLn ? 1 : 1), 3);
      tex = useLn ? `\\ln\\left(${n}\\right)` : `\\log\\left(${n}\\right)`;
      value = useLn ? Math.log(n) : Math.log10(n);
      calcText = useLn ? `ln(${n})` : `log(${n})`;
      params = { type: useLn ? "ln" : "log", n };
      distract = [
        { value: String(roundTo(useLn ? Math.log10(n) : Math.log(n), 3)), misconception: "concept-misread", feedback: useLn ? "You used base 10. $\\ln$ is the natural log (base $e$)." : "You used base $e$. $\\log$ with no base is base 10." },
        { value: String(roundTo(-value, 3)), misconception: "sign-error", feedback: n < 1 ? "A number between 0 and 1 has a negative log." : "A number greater than 1 has a positive log." },
      ];
    } else {
      const a = rng.int(2, 5);
      const n = rng.int(11, 99);
      const c = rng.int(2, 4);
      const m = rng.int(3, 40);
      const sign = rng.chance(0.5) ? 1 : -1;
      tex = `${a}\\log\\left(${n}\\right) ${sign === 1 ? "+" : "-"} ${c}\\ln\\left(${m}\\right)`;
      value = a * Math.log10(n) + sign * c * Math.log(m);
      calcText = `${a}log(${n})${sign === 1 ? "+" : "-"}${c}ln(${m})`;
      params = { type: "combo", a, n, c, m, sign };
      distract = [
        { value: String(roundTo(a * Math.log(n) + sign * c * Math.log10(m), 3)), misconception: "concept-misread", feedback: "You swapped the bases: $\\log$ is base 10 and $\\ln$ is base $e$." },
        { value: String(roundTo(Math.log10(n) + sign * Math.log(m), 3)), misconception: "order-of-operations", feedback: "Multiply each log by its coefficient before combining." },
        { value: String(roundTo(a * Math.log10(n) - sign * c * Math.log(m), 3)), misconception: "sign-error", feedback: "Check the sign between the two terms." },
      ];
    }
    const spec = { kind: "numeric" as const, value, places: 3, display: `${fixed(value, 3)}` };
    return {
      prompt: `Use a calculator to evaluate $${tex}$. Round to three decimal places.\n\nRemember: $\\log$ is base 10 and $\\ln$ is base $e$.`,
      answer: spec,
      answerDisplay: `${tex} \\approx ${fixed(value, 3)}`,
      calculator: "required",
      inputHint: `Type like ${calcText}, or enter the decimal`,
      hints: [
        "Which button do you need: LOG (base 10) or LN (base e)?",
        "Enter the log with its argument in parentheses, close the parenthesis, then press equals.",
        difficulty === 4 ? "Evaluate each log separately, multiply by its coefficient, then combine. Round only at the end." : "Do not round until the very last step.",
      ],
      solution: [
        { text: "Choose the right key: LOG for base 10, LN for base $e$." },
        { text: "Enter the expression exactly as written, keeping full calculator precision.", math: tex },
        { text: "Round to three decimal places at the end.", math: `\\approx ${fixed(value, 3)}` },
      ],
      distractors: cleanDistractors(spec, distract),
      misconceptions: ["concept-misread", "rounding"],
      params: { ...params, value },
    };
  },
  verify(q) {
    const p = q.params as { type: string; n: number; a?: number; c?: number; m?: number; sign?: number; value: number };
    let v: number;
    if (p.type === "log") v = Math.log(p.n) / Math.LN10;
    else if (p.type === "ln") v = Math.log(p.n);
    else v = p.a! * (Math.log(p.n) / Math.LN10) + p.sign! * p.c! * Math.log(p.m!);
    return Math.abs(v - p.value) < 1e-9 ? [] : [`recomputed ${v} vs ${p.value}`];
  },
};

/* ---------------------------------------------------------------- estimate */

export const evaluateBetween: QuestionTemplate = {
  id: "u3.log-evaluate.between",
  skillId: "u3.log-evaluate",
  title: "Estimate a logarithm between two integers",
  difficulties: [2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 50,
  generate({ rng, difficulty }) {
    const b = rng.pick([2, 3, 5, 10]);
    let k: number;
    let argTex: string;
    let argVal: number;
    if (difficulty === 2) {
      k = rng.int(1, b === 2 ? 5 : b === 10 ? 3 : 3);
      const lo = b ** k;
      const hi = b ** (k + 1);
      argVal = rng.int(lo + Math.ceil((hi - lo) * 0.1), hi - Math.ceil((hi - lo) * 0.1));
      argTex = `${argVal}`;
    } else {
      const e = rng.int(1, 3);
      const lo = 1 / b ** (e + 1);
      const hi = 1 / b ** e;
      argVal = roundTo(lo + (hi - lo) * rng.pick([0.3, 0.5, 0.7]), b === 10 ? 4 : 3);
      k = Math.floor(logb(b, argVal) + 1e-12);
      argTex = `${argVal}`;
    }
    const L = (x: number, y: number) => `$${x}$ and $${y}$`;
    const { options, correct } = mcq(
      rng,
      L(k, k + 1),
      [
        { label: L(k + 1, k + 2), misconception: "concept-misread", feedback: `Compare the argument with consecutive powers of ${b}: $${b}^{${k + 1}}$ is already too big.` },
        { label: L(k - 1, k), misconception: "concept-misread", feedback: `$${b}^{${k}}$ is smaller than the argument, so the log is at least ${k}.` },
        { label: L(-(k + 1), -k), misconception: "sign-error", feedback: difficulty === 3 ? "An argument between 0 and 1 gives a NEGATIVE log, so check which negative integers it falls between." : "The argument is greater than 1, so the log is positive." },
        { label: L(k, k + 2), misconception: "arithmetic", feedback: "Two consecutive integers differ by 1." },
      ],
    );
    const tex = logTex(b, argTex);
    return {
      prompt: `Without a calculator, between which two consecutive integers does $${tex}$ lie?`,
      answer: { kind: "choice", options, correct, display: `${k} \\text{ and } ${k + 1}` },
      answerDisplay: `${k} < ${tex} < ${k + 1}`,
      hints: [
        `Think of the powers of ${b}: ..., $${b}^{${k}}$, $${b}^{${k + 1}}$, ...`,
        `Where does ${argTex} fall among those powers?`,
        "The log is the exponent, so it falls between the exponents of the two powers that surround the argument.",
      ],
      solution: [
        { text: `List consecutive powers of ${b} near ${argTex}.`, math: `${b}^{${k}} = ${powVal(b, k)},\\quad ${b}^{${k + 1}} = ${powVal(b, k + 1)}` },
        { text: `The argument sits between them.`, math: `${powVal(b, k)} < ${argTex} < ${powVal(b, k + 1)}` },
        { text: "Taking logs (an increasing function for base > 1) keeps the order, so the log lies between the exponents.", math: `${k} < ${tex} < ${k + 1}` },
      ],
      misconceptions: ["concept-misread", "sign-error"],
      params: { b, k, argVal },
    };
  },
  verify(q) {
    const p = q.params as { b: number; k: number; argVal: number };
    const v = logb(p.b, p.argVal);
    return v > p.k && v < p.k + 1 ? [] : [`log is ${v}, not in (${p.k}, ${p.k + 1})`];
  },
};

function powVal(b: number, k: number): string {
  return k >= 0 ? `${b ** k}` : frac(1, b ** -k).toTex();
}
