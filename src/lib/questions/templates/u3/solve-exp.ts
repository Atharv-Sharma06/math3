/**
 * u3.solve-exp: exponential equations with unlike bases. Teacher method:
 * (1) isolate the exponential, (2) rewrite in log form (or take ln of both
 * sides), (3) use change of base, (4) solve. Also: squared exponents (two
 * answers), "no solution" when b^x would have to be <= 0, and unlike bases.
 */
import { Frac, frac } from "@/lib/math/frac";
import { polyTex } from "@/lib/math/tex";
import type { Distractor, QuestionTemplate } from "../../types";
import { argTex, cleanDistractors, expTermTex, logb, plusConst, roundTo, type Base, fixed } from "./util";

const bVal = (b: Base) => (b === "e" ? Math.E : b);
const bTex = (b: Base) => (b === "e" ? "e" : `${b}`);

function isIrrationalLog(b: Base, n: number): boolean {
  const v = logb(bVal(b), n);
  return Math.abs(v - Math.round(v * 4) / 4) > 1e-6;
}

/* ---------------------------------------------------------------- isolate */

export const solveExpIsolate: QuestionTemplate = {
  id: "u3.solve-exp.isolate",
  skillId: "u3.solve-exp",
  title: "Isolate the exponential, then use logs",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 120,
  generate({ rng, difficulty }) {
    const base: Base = difficulty >= 4 && rng.chance(0.5) ? "e" : rng.pick<Base>([2, 3, 4, 5, 6, 7, 10]);
    let a: Frac = frac(1);
    let m = 1;
    let k = 0;
    let c = 0;
    if (difficulty >= 2) c = rng.nonZero(difficulty === 2 ? 9 : 14);
    if (difficulty === 3) {
      a = frac(rng.pick([2, 3, 4, 5]));
      m = rng.pick([2, 3, -1, -2]);
      k = rng.pick([0, 1, -1, 2, -2, 3]);
    }
    if (difficulty >= 4) {
      a = rng.pick([frac(2), frac(3), frac(5), frac(-2), frac(-3), frac(1, 2), frac(1, 4)]);
      m = rng.pick([2, 3, 4, -1, -2, -3]);
      k = rng.nonZero(5);
    }
    if (difficulty === 5) {
      a = rng.pick([frac(-2), frac(-4), frac(-1, 2), frac(3), frac(-5), frac(7)]);
    }
    // Choose N = b^(mx+k) first so the isolated exponential is a positive integer that is not a power of the base.
    let N = 0;
    for (let i = 0; i < 200; i++) {
      N = rng.int(2, difficulty >= 4 ? 90 : 50);
      if (isIrrationalLog(base, N)) break;
    }
    // d = a*N + c must be an integer
    const dFrac = a.mul(N).add(c);
    if (!dFrac.isInteger()) N *= a.d;
    const d = a.mul(N).add(c).toNumber();
    if (!Number.isInteger(d)) throw new Error("solve-exp: non-integer right side");
    const B = bVal(base);
    const x = (Math.log(N) / Math.log(B) - k) / m;
    const eqTex = `${plusConst(expTermTex(a, base, argTex(m, k)), c)} = ${d}`;
    const rounded = fixed(x, 3);
    const spec = { kind: "numeric" as const, value: x, places: 3, display: `${rounded}` };
    const lg = (v: number) => Math.log(v) / Math.log(B);
    const typed = (v: number) => String(roundTo(v, 3));
    const dist: Distractor[] = [];
    if (c !== 0 && d > 0) {
      dist.push({ value: typed((lg(d) - k) / m), misconception: "order-of-operations", feedback: `Isolate the exponential FIRST: ${c > 0 ? "subtract" : "add"} $${Math.abs(c)}$ before rewriting in log form. A term added to an exponential cannot be absorbed into the log.` });
    }
    if (a.toNumber() !== 1 && d - c > 0) {
      dist.push({ value: typed((lg(d - c) - k) / m), misconception: "order-of-operations", feedback: `You must also divide by the coefficient $${a.toTex()}$ before rewriting in log form.` });
    }
    dist.push({ value: typed((1 / lg(N) - k) / m), misconception: "formula-confusion", feedback: "Your change-of-base ratio is upside down: $\\log_b N = \\frac{\\log N}{\\log b}$." });
    dist.push(
      base === "e"
        ? { value: typed((Math.log10(N) - k) / m), misconception: "concept-misread", feedback: "The base is $e$, so use $\\ln$ (natural log), not $\\log$." }
        : { value: typed((Math.log10(N) - k) / m), misconception: "formula-confusion", feedback: `You must divide by $\\log ${bTex(base)}$: the exponent is $\\log_{${bTex(base)}} N = \\frac{\\log N}{\\log ${bTex(base)}}$.` },
    );
    dist.push({ value: typed((N / B - k) / m), misconception: "concept-misread", feedback: "Dividing does not undo an exponent. Rewrite the equation in LOG form instead." });
    if (m !== 1 || k !== 0) {
      dist.push({ value: typed(lg(N) - k), misconception: "order-of-operations", feedback: m !== 1 ? `Don't forget to divide by the coefficient $${m}$ on $x$ in the exponent.` : "Check the sign when you move the constant in the exponent." });
      dist.push({ value: typed((lg(N) + k) / m), misconception: "sign-error", feedback: `The exponent is $${argTex(m, k)}$: ${k > 0 ? "subtract" : "add"} $${Math.abs(k)}$ to solve for the $x$ term.` });
    }
    const nStep = a.toNumber() === 1 ? `${bTex(base)}^{${argTex(m, k)}} = ${N}` : `${bTex(base)}^{${argTex(m, k)}} = ${N}`;
    const steps: { text: string; math?: string }[] = [];
    if (c !== 0) steps.push({ text: `Isolate the exponential: ${c > 0 ? "subtract" : "add"} $${Math.abs(c)}$ on both sides.`, math: `${expTermTex(a, base, argTex(m, k))} = ${d - c}` });
    if (a.toNumber() !== 1) steps.push({ text: `Divide both sides by $${a.toTex()}$.`, math: nStep });
    if (c === 0 && a.toNumber() === 1) steps.push({ text: "The exponential is already isolated.", math: nStep });
    steps.push({ text: base === "e" ? "Take the natural log of both sides ($\\ln$ undoes $e^{x}$)." : "Rewrite in logarithmic form (the base stays the base).", math: `${argTex(m, k)} = ${base === "e" ? `\\ln(${N})` : `\\log_{${base}}(${N})`}` });
    if (base !== "e") steps.push({ text: "Use change of base so a calculator can evaluate it.", math: `${argTex(m, k)} = \\frac{\\log ${N}}{\\log ${base}}` });
    if (m !== 1 || k !== 0) steps.push({ text: `Solve the remaining linear equation for $x$ (${k !== 0 ? `${k > 0 ? "add" : "subtract"} $${Math.abs(k)}$` : ""}${k !== 0 && m !== 1 ? ", then " : ""}${m !== 1 ? `divide by $${m}$` : ""}).`, math: `x = \\frac{${base === "e" ? `\\ln ${N}` : `\\frac{\\log ${N}}{\\log ${base}}`}${k === 0 ? "" : k > 0 ? ` - ${k}` : ` + ${-k}`}}{${m}}` });
    steps.push({ text: "Round at the very end.", math: `x \\approx ${rounded}` });
    return {
      prompt: `Solve for $x$. Round to three decimal places.\n\n$$${eqTex}$$`,
      answer: spec,
      answerDisplay: `x \\approx ${rounded}`,
      calculator: "required",
      inputHint: "A decimal rounded to 3 places, or an expression like log(5)/log(3)",
      hints: [
        "Get the exponential expression by itself first: undo anything added to it, then anything multiplying it.",
        base === "e" ? "Then take $\\ln$ of both sides: $\\ln\\left(e^{u}\\right)=u$." : `Then rewrite in log form and use change of base: $\\log_{${base}} N = \\frac{\\log N}{\\log ${base}}$.`,
        `After isolating you should have $${nStep}$.`,
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["order-of-operations", "formula-confusion", "rounding"],
      params: { base, a: a.toString(), m, k, c, d, N, x },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; a: string; m: number; k: number; c: number; d: number; x: number };
    const [an, ad] = p.a.split("/").map(Number);
    const a = (an ?? 1) / (ad ?? 1);
    const lhs = a * bVal(p.base) ** (p.m * p.x + p.k) + p.c;
    return Math.abs(lhs - p.d) < 1e-7 * Math.max(1, Math.abs(p.d)) ? [] : [`LHS ${lhs} != ${p.d}`];
  },
};

/* ---------------------------------------------------------------- squared exponent */

export const solveExpSquared: QuestionTemplate = {
  id: "u3.solve-exp.squared-exponent",
  skillId: "u3.solve-exp",
  title: "Exponent with x squared",
  difficulties: [3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(difficulty === 3 ? [3, 4, 5] : [2, 3, 4, 5, 10, "e"]);
    const variant = difficulty === 3 ? "pm" : rng.pick(["pm", "pm", "zero-p"] as const);
    const a = rng.pick([2, 3, 5]);
    const c = rng.nonZero(9);
    let eqTex: string;
    let values: number[];
    let exact: string[];
    let display: string;
    let exponentTex: string;
    let n = 0;
    let pp = 0;
    if (variant === "pm") {
      n = difficulty === 3 ? rng.pick([4, 9, 16, 25]) : rng.pick([5, 6, 7, 8, 10, 12, 18, 20]);
      exponentTex = polyTex([1, 0, -n], "x");
      const root = Math.sqrt(n);
      // simplified radical
      let out = 1;
      let inside = n;
      for (let f = 2; f * f <= inside; f++) while (inside % (f * f) === 0) { inside /= f * f; out *= f; }
      const plainPos = inside === 1 ? `${out}` : out === 1 ? `sqrt(${inside})` : `${out}*sqrt(${inside})`;
      const texPos = inside === 1 ? `${out}` : out === 1 ? `\\sqrt{${inside}}` : `${out}\\sqrt{${inside}}`;
      values = [root, -root];
      exact = [plainPos, `-${plainPos}`];
      display = `x = \\pm ${texPos}`;
      eqTex = `${a}\\cdot ${bTex(base)}^{${exponentTex}} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${a + c}`;
    } else {
      pp = rng.nonZero(7);
      exponentTex = polyTex([1, -pp, 0], "x");
      values = [0, pp];
      exact = ["0", String(pp)];
      display = `x = 0 \\text{ or } x = ${pp}`;
      eqTex = `${a}\\cdot ${bTex(base)}^{${exponentTex}} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${a + c}`;
    }
    const spec = { kind: "set" as const, values, exact, display, requireExact: true };
    const ppc = Math.abs(pp) === 1 ? "" : String(Math.abs(pp));
    const dist: Distractor[] = [];
    if (variant === "pm") {
      dist.push({ value: exact[0]!, misconception: "missed-solution", feedback: "$x^{2} = n$ has TWO solutions: take the positive AND the negative square root." });
      dist.push({ value: `${n}, ${-n}`, misconception: "concept-misread", feedback: "You must take the square root: $x^{2}=n$ gives $x=\\pm\\sqrt{n}$." });
      dist.push({ value: "no solution", misconception: "concept-misread", feedback: `After isolating, the exponential equals 1, which IS possible: ${bTex(base)}^{0}=1.` });
    } else {
      dist.push({ value: String(pp), misconception: "missed-solution", feedback: "Setting the exponent to 0 gives a quadratic with TWO roots; factor out $x$ to find both." });
      dist.push({ value: "0", misconception: "missed-solution", feedback: `Factor $x^{2} ${pp < 0 ? "+" : "-"} ${ppc}x = x(x ${pp < 0 ? "+" : "-"} ${Math.abs(pp)})$: there is a second root.` });
      dist.push({ value: `${-pp}, 0`, misconception: "sign-error", feedback: "Check the sign of the nonzero root by factoring." });
    }
    const exponentSolveTex = variant === "pm" ? `x^{2}-${n}=0\\ \\Rightarrow\\ x^{2}=${n}` : `x^{2}${pp < 0 ? "+" : "-"}${ppc}x=0\\ \\Rightarrow\\ x(x${pp < 0 ? "+" : "-"}${Math.abs(pp)})=0`;
    return {
      prompt: `Solve for $x$. Give exact values (you may use ± or list every solution).\n\n$$${eqTex}$$`,
      answer: spec,
      answerDisplay: display,
      inputHint: "List all solutions, like 3, -3 or ±sqrt(7)",
      hints: [
        "Isolate the exponential first: undo the added constant, then divide by the coefficient.",
        `The isolated side is 1. Since $${bTex(base)}^{0} = 1$, the exponent must equal 0.`,
        "Set the exponent equal to 0 and solve the resulting quadratic. Look for two solutions.",
      ],
      solution: [
        { text: `${c > 0 ? "Subtract" : "Add"} $${Math.abs(c)}$ on both sides, then divide by ${a}.`, math: `${bTex(base)}^{${exponentTex}} = 1` },
        { text: `Write 1 as a power of ${bTex(base)}: $1 = ${bTex(base)}^{0}$. Equal bases mean equal exponents (equivalently, $\\log_{${bTex(base)}}(1)=0$).`, math: `${exponentTex} = 0` },
        { text: variant === "pm" ? "Solve for $x$: take both square roots." : "Factor and use the zero-product property.", math: exponentSolveTex },
        { text: "State every solution.", math: display },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["missed-solution"],
      params: { base, a, c, variant, n, pp, values },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; a: number; c: number; variant: string; n: number; pp: number; values: number[] };
    const probs: string[] = [];
    for (const x of p.values) {
      const expo = p.variant === "pm" ? x * x - p.n : x * x - p.pp * x;
      const lhs = p.a * bVal(p.base) ** expo + p.c;
      if (Math.abs(lhs - (p.a + p.c)) > 1e-6) probs.push(`x=${x} gives ${lhs}`);
    }
    return probs;
  },
};

/* ---------------------------------------------------------------- exists or not */

export const solveExpExists: QuestionTemplate = {
  id: "u3.solve-exp.exists-or-not",
  skillId: "u3.solve-exp",
  title: "Does the exponential equation have a solution?",
  difficulties: [2, 3, 4],
  formats: ["set", "word-problem"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const base: Base = difficulty === 4 && rng.chance(0.5) ? "e" : rng.pick<Base>([2, 3, 4, 5, 6, 10]);
    const a = rng.pick([2, 3, 4, 5]) * (difficulty >= 3 && rng.chance(0.4) ? -1 : 1);
    const m = difficulty === 2 ? 1 : rng.pick([2, 3, -1, -2]);
    const k = difficulty === 2 ? 0 : rng.pick([0, 1, -1, 2, -3]);
    const c = rng.nonZero(10);
    const solvable = rng.chance(0.45);
    let N: number;
    if (solvable) {
      N = rng.int(2, 40);
      let guard = 0;
      while (!isIrrationalLog(base, N) && guard++ < 50) N = rng.int(2, 40);
    } else {
      N = rng.pick([0, 0, -1, -2, -3, -5, -8]);
    }
    const d = a * N + c;
    const B = bVal(base);
    const x = solvable ? (Math.log(N) / Math.log(B) - k) / m : NaN;
    const eqTex = `${plusConst(expTermTex(a, base, argTex(m, k)), c)} = ${d}`;
    const spec = solvable
      ? { kind: "set" as const, values: [x], places: 3, display: `x \\approx ${fixed(x, 3)}` }
      : { kind: "set" as const, values: [] as number[], display: "\\text{no solution}" };
    const dist: Distractor[] = [];
    if (solvable) {
      dist.push({ value: "no solution", misconception: "concept-misread", feedback: `After isolating, the exponential equals the POSITIVE number ${N}, so a solution exists.` });
      dist.push({ value: String(roundTo((Math.log(Math.abs(d)) / Math.log(B) - k) / m, 3)), misconception: "order-of-operations", feedback: "Isolate the exponential (subtract the constant, divide by the coefficient) before taking logs." });
    } else {
      const wrong = N === 0 ? 0 : Math.log(Math.abs(N)) / Math.log(B);
      dist.push({ value: String(roundTo((wrong - k) / m, 3)), misconception: "extraneous-solution", feedback: "A power with a positive base is ALWAYS positive, so it can never equal zero or a negative number." });
      dist.push({ value: "0", misconception: "concept-misread", feedback: `Substitute: $x=0$ does not satisfy the equation. After isolating, ${bTex(base)} to a power would have to equal ${N}.` });
    }
    const steps: { text: string; math?: string }[] = [
      { text: `Isolate the exponential: ${c > 0 ? "subtract" : "add"} $${Math.abs(c)}$ and divide by $${a}$.`, math: `${bTex(base)}^{${argTex(m, k)}} = ${N}` },
    ];
    if (solvable) {
      steps.push({ text: "The right side is positive, so rewrite in log form.", math: `${argTex(m, k)} = ${base === "e" ? `\\ln(${N})` : `\\log_{${base}}(${N})`}` });
      steps.push({ text: "Solve and round.", math: `x \\approx ${fixed(x, 3)}` });
    } else {
      steps.push({ text: `A positive base raised to ANY real power is positive. It can never equal ${N}.` });
      steps.push({ text: "So there is no real solution.", math: "\\text{no solution}" });
    }
    return {
      prompt: `Solve for $x$. If there is no solution, enter no solution. Otherwise round to three decimal places.\n\n$$${eqTex}$$`,
      answer: spec,
      answerDisplay: solvable ? `x \\approx ${fixed(x, 3)}` : "\\text{no solution}",
      calculator: "required",
      inputHint: "A decimal, or the words no solution",
      hints: [
        "Isolate the exponential expression first.",
        `What values can ${bTex(base)} raised to a power ever equal?`,
        "If the isolated exponential would have to be zero or negative, stop: there is no solution.",
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["concept-misread", "order-of-operations"],
      params: { base, a, m, k, c, d, N, solvable, x: solvable ? x : null },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; a: number; m: number; k: number; c: number; d: number; N: number; solvable: boolean; x: number | null };
    const isolated = (p.d - p.c) / p.a;
    if (Math.abs(isolated - p.N) > 1e-9) return ["isolated value mismatch"];
    if (p.solvable) {
      const lhs = p.a * bVal(p.base) ** (p.m * p.x! + p.k) + p.c;
      return Math.abs(lhs - p.d) < 1e-7 * Math.max(1, Math.abs(p.d)) && isolated > 0 ? [] : ["substitution failed"];
    }
    return isolated <= 0 ? [] : ["claimed no solution but isolated value is positive"];
  },
};

/* ---------------------------------------------------------------- unlike bases */

export const solveExpUnlike: QuestionTemplate = {
  id: "u3.solve-exp.unlike-bases",
  skillId: "u3.solve-exp",
  title: "Exponentials with different bases",
  difficulties: [3, 4, 5],
  formats: ["numeric"],
  calculator: "required",
  seconds: 140,
  generate({ rng, difficulty }) {
    let b1 = 2;
    let b2 = 3;
    let m1 = 1;
    let m2 = 1;
    let k1 = 0;
    let k2 = 0;
    let a = 1;
    let cc = 1;
    let x = 0;
    for (let i = 0; i < 300; i++) {
      [b1, b2] = rng.sample([2, 3, 5, 6, 7, 10], 2) as [number, number];
      m1 = difficulty === 3 ? 1 : rng.pick([1, 2, 3]);
      m2 = difficulty === 3 ? 1 : rng.pick([1, 2, -1]);
      k1 = rng.nonZero(5);
      k2 = rng.nonZero(5);
      a = difficulty === 5 ? rng.pick([2, 3, 5]) : 1;
      cc = difficulty === 5 ? rng.pick([1, 4, 7]) : 1;
      const den = m1 * Math.log(b1) - m2 * Math.log(b2);
      if (Math.abs(den) < 0.25 || (a > 1 && a === b1) || (cc > 1 && cc === b2)) continue;
      x = (Math.log(cc) - Math.log(a) + k2 * Math.log(b2) - k1 * Math.log(b1)) / den;
      if (Math.abs(x) < 40 && Math.abs(x) > 0.05) break;
    }
    const left = `${a === 1 ? "" : `${a}\\cdot `}${b1}^{${argTex(m1, k1)}}`;
    const right = `${cc === 1 ? "" : `${cc}\\cdot `}${b2}^{${argTex(m2, k2)}}`;
    const rounded = fixed(x, 3);
    const spec = { kind: "numeric" as const, value: x, places: 3, display: `${rounded}` };
    const ln1 = Math.log(b1);
    const ln2 = Math.log(b2);
    const den0 = m1 * ln1 - m2 * ln2;
    const rhs0 = Math.log(cc) - Math.log(a) + k2 * ln2 - k1 * ln1;
    const dist: Distractor[] = [
      {
        value: String(roundTo((Math.log(cc) - Math.log(a) - k2 * ln2 + k1 * ln1) / den0, 3)),
        misconception: "sign-error",
        feedback: "Check the signs when you move the constant terms to the other side.",
      },
      {
        value: String(roundTo(rhs0 / (m1 * ln1 + m2 * ln2), 3)),
        misconception: "sign-error",
        feedback: "Collect the $x$ terms carefully: subtracting the right side's $x$ term changes its sign.",
      },
      {
        value: String(roundTo((k2 - k1) / (m1 - m2 === 0 ? 1 : m1 - m2), 3)),
        misconception: "exponent-rules",
        feedback: "You cannot set exponents equal when the BASES are different. Take a log of both sides first.",
      },
    ];
    const rhsParts: { neg: boolean; text: string }[] = [];
    const lnPart = (c: number, b: number) => `${Math.abs(c) === 1 ? "" : Math.abs(c)}\\ln ${b}`;
    if (cc !== 1) rhsParts.push({ neg: false, text: lnPart(1, cc) });
    if (a !== 1) rhsParts.push({ neg: true, text: lnPart(1, a) });
    rhsParts.push({ neg: k2 < 0, text: lnPart(k2, b2) });
    rhsParts.push({ neg: k1 > 0, text: lnPart(k1, b1) });
    const rhsTex = rhsParts.map((p, i) => (i === 0 ? (p.neg ? "-" : "") : p.neg ? " - " : " + ") + p.text).join("");
    const steps: { text: string; math?: string }[] = [
      { text: "The bases differ and neither is a power of the other, so take the natural log (or common log) of both sides.", math: `\\ln\\left(${left}\\right) = \\ln\\left(${right}\\right)` },
      { text: "Use the power rule to bring the exponents down in front.", math: `${a === 1 ? "" : `\\ln ${a} + `}\\left(${argTex(m1, k1)}\\right)\\ln ${b1} = ${cc === 1 ? "" : `\\ln ${cc} + `}\\left(${argTex(m2, k2)}\\right)\\ln ${b2}` },
      { text: "Distribute, then collect the $x$ terms on one side and the constants on the other.", math: `x\\left(${m1 === 1 ? "" : m1}\\ln ${b1} ${m2 < 0 ? "+" : "-"} ${Math.abs(m2) === 1 ? "" : Math.abs(m2)}\\ln ${b2}\\right) = ${rhsTex}` },
      { text: "Factor out $x$ and divide. Keep full precision until the end.", math: `x \\approx ${rounded}` },
    ];
    return {
      prompt: `Solve for $x$. Round to three decimal places.\n\n$$${left} = ${right}$$`,
      answer: spec,
      answerDisplay: `x \\approx ${rounded}`,
      calculator: "required",
      inputHint: "A decimal rounded to 3 places",
      hints: [
        "The bases are different, and neither is a power of the other, so you cannot set exponents equal yet.",
        "Take $\\ln$ of both sides and use $\\ln\\left(b^{u}\\right)=u\\ln b$ to bring the exponents down.",
        "Distribute, collect all terms with $x$ on one side, factor out $x$, and divide.",
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["exponent-rules", "sign-error", "rounding"],
      params: { b1, b2, m1, m2, k1, k2, a, cc, x },
    };
  },
  verify(q) {
    const p = q.params as { b1: number; b2: number; m1: number; m2: number; k1: number; k2: number; a: number; cc: number; x: number };
    // Compare in log space to avoid overflow: ln(a) + (m1 x + k1) ln b1 vs ln(cc) + (m2 x + k2) ln b2.
    const l = Math.log(p.a) + (p.m1 * p.x + p.k1) * Math.log(p.b1);
    const r = Math.log(p.cc) + (p.m2 * p.x + p.k2) * Math.log(p.b2);
    return Math.abs(l - r) < 1e-9 * Math.max(1, Math.abs(l)) ? [] : [`ln LHS ${l} != ln RHS ${r}`];
  },
};

