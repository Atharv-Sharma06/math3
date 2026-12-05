/**
 * u3.log-domain-asymptote: the argument of a log must be positive. Domain in
 * interval notation (inequality first, then interval, as in class), vertical
 * asymptotes, and membership tests.
 */
import { Frac, frac } from "@/lib/math/frac";
import { polyTex } from "@/lib/math/tex";
import type { Distractor, IntervalPart, QuestionTemplate } from "../../types";
import { argTex, cleanDistractors, intervalTex, logTex, plusConst, type Base } from "./util";

const open = (lo: number, hi: number): IntervalPart => ({ lo, hi, loClosed: false, hiClosed: false });

interface DomainCase {
  fTex: string;
  parts: IntervalPart[];
  /** Argument as function of x (for verify). */
  arg: (x: number) => number;
  ineqTex: string;
  steps: { text: string; math?: string }[];
  distract: Distractor[];
  hint: string;
}

function linearCase(rng: import("@/lib/math/rng").Rng, d: number, base: Base): DomainCase {
  let c: number;
  let dd: number;
  if (d === 1) {
    c = 1;
    dd = rng.nonZero(10);
  } else if (d === 2) {
    c = 1;
    dd = rng.nonZero(12);
  } else if (d === 3) {
    c = rng.int(2, 9);
    dd = rng.nonZero(12);
  } else {
    c = -rng.int(1, 7);
    dd = rng.nonZero(12);
  }
  const k = rng.nonZero(8);
  const b = frac(-dd, c);
  const bound = b.toNumber();
  const positive = c > 0;
  const hasK = d >= 2;
  const fTex = (hasK ? plusConst(logTex(base, argTex(c, dd)), k) : logTex(base, argTex(c, dd))) as string;
  const parts = positive ? [open(bound, Infinity)] : [open(-Infinity, bound)];
  const ineqTex = positive ? `x > ${b.toTex()}` : `x < ${b.toTex()}`;
  const negB = b.neg();
  const dist: Distractor[] = [];
  const mkInt = (lo: string, hi: string, lc = "(", rc = ")") => `${lc}${lo}, ${hi}${rc}`;
  const bPlain = b.toString();
  if (positive) {
    dist.push({ value: mkInt(bPlain, "inf", "[", ")"), misconception: "interval-notation", feedback: "The argument must be strictly GREATER than 0, so the endpoint is excluded: use a parenthesis." });
    dist.push({ value: mkInt("-inf", bPlain), misconception: "inequality-direction", feedback: `${c === 1 ? "" : "Dividing by a positive number keeps the direction. "}The argument is positive when $x$ is greater than the boundary.` });
    if (!b.isZero()) dist.push({ value: mkInt(negB.toString(), "inf"), misconception: "sign-error", feedback: "Solve $" + argTex(c, dd) + " > 0$ carefully: move the constant to the other side, which changes its sign." });
    if (hasK) dist.push({ value: mkInt(String(k), "inf"), misconception: "concept-misread", feedback: "The constant added OUTSIDE the log shifts the graph up or down; it does not change the domain." });
  } else {
    dist.push({ value: mkInt(bPlain, "inf"), misconception: "inequality-direction", feedback: "Dividing both sides by a NEGATIVE coefficient flips the inequality: $x$ is LESS than the boundary." });
    dist.push({ value: mkInt("-inf", bPlain, "(", "]"), misconception: "interval-notation", feedback: "The argument must be strictly positive, so the endpoint is excluded." });
    if (!b.isZero()) dist.push({ value: mkInt("-inf", negB.toString()), misconception: "sign-error", feedback: "Check the sign of the boundary when you solve for $x$." });
    dist.push({ value: mkInt("-inf", String(k)), misconception: "concept-misread", feedback: "The constant added OUTSIDE the log does not change the domain." });
  }
  const steps: { text: string; math?: string }[] = [
    { text: "A logarithm is only defined when its argument is positive. Set the argument greater than 0.", math: `${argTex(c, dd)} > 0` },
    {
      text: positive ? (c === 1 ? `${dd > 0 ? "Subtract" : "Add"} $${Math.abs(dd)}$.` : `${dd > 0 ? "Subtract" : "Add"} $${Math.abs(dd)}$, then divide by $${c}$ (positive, so the sign stays).`) : `${dd > 0 ? "Subtract" : "Add"} $${Math.abs(dd)}$, then divide by $${c}$. Dividing by a negative FLIPS the inequality.`,
      math: ineqTex,
    },
    { text: "Write the solution in interval notation.", math: intervalTex(parts) },
  ];
  return {
    fTex,
    parts,
    arg: (x) => c * x + dd,
    ineqTex,
    steps,
    distract: dist,
    hint: positive ? "Solve the inequality for $x$." : "Remember: dividing by a negative number flips the inequality.",
  };
}

function quadCase(rng: import("@/lib/math/rng").Rng, base: Base): DomainCase {
  const kind = rng.pick(["diff-sq", "factor", "neg-sq"] as const);
  if (kind === "diff-sq") {
    const p = rng.int(2, 9);
    const parts = [open(-Infinity, -p), open(p, Infinity)];
    return {
      fTex: logTex(base, `x^{2} - ${p * p}`),
      parts,
      arg: (x) => x * x - p * p,
      ineqTex: `x < -${p}\\ \\text{or}\\ x > ${p}`,
      steps: [
        { text: "The argument must be positive.", math: `x^{2} - ${p * p} > 0` },
        { text: "Factor and find where the product is positive (sign chart): the zeros are the boundaries.", math: `(x-${p})(x+${p}) > 0\\ \\Rightarrow\\ x < -${p}\\ \\text{or}\\ x > ${p}` },
        { text: "Write the union of intervals.", math: intervalTex(parts) },
      ],
      distract: [
        { value: `(-${p}, ${p})`, misconception: "inequality-direction", feedback: "$(x-p)(x+p)$ is positive OUTSIDE the zeros, not between them. Test a point." },
        { value: `(${p}, inf)`, misconception: "missed-solution", feedback: "Negative $x$-values like $-" + (p + 1) + "$ also make $x^{2} - " + p * p + "$ positive." },
        { value: `(-inf, -${p}] U [${p}, inf)`, misconception: "interval-notation", feedback: "The argument must be strictly positive: exclude the endpoints with parentheses." },
      ],
      hint: "Factor the difference of squares, then use a sign chart.",
    };
  }
  if (kind === "neg-sq") {
    const p = rng.int(2, 9);
    const parts = [open(-p, p)];
    return {
      fTex: logTex(base, `${p * p} - x^{2}`),
      parts,
      arg: (x) => p * p - x * x,
      ineqTex: `-${p} < x < ${p}`,
      steps: [
        { text: "The argument must be positive.", math: `${p * p} - x^{2} > 0` },
        { text: "Rearrange: $x^{2} < " + p * p + "$, so $x$ is between the two square roots.", math: `-${p} < x < ${p}` },
        { text: "Write in interval notation.", math: intervalTex(parts) },
      ],
      distract: [
        { value: `(-inf, -${p}) U (${p}, inf)`, misconception: "inequality-direction", feedback: "$" + p * p + " - x^{2}$ is positive BETWEEN the zeros (the parabola opens downward)." },
        { value: `[-${p}, ${p}]`, misconception: "interval-notation", feedback: "At $x=\\pm" + p + "$ the argument is 0, which is not allowed: use parentheses." },
        { value: `(-inf, ${p})`, misconception: "missed-solution", feedback: "$x$ also cannot be less than $-" + p + "$ (the argument would be negative)." },
      ],
      hint: "The parabola opens downward, so it is positive between its zeros.",
    };
  }
  let p = rng.int(-6, 6);
  let q = rng.int(-6, 6);
  while (p === q) q = rng.int(-6, 6);
  if (p > q) [p, q] = [q, p];
  const parts = [open(-Infinity, p), open(q, Infinity)];
  const fa = (r: number) => (r === 0 ? "x" : r < 0 ? `(x + ${-r})` : `(x - ${r})`);
  return {
    fTex: logTex(base, `${fa(p)}${fa(q)}`),
    parts,
    arg: (x) => (x - p) * (x - q),
    ineqTex: `x < ${p}\\ \\text{or}\\ x > ${q}`,
    steps: [
      { text: "The argument must be positive.", math: `${fa(p)}${fa(q)} > 0` },
      { text: `The zeros are $x=${p}$ and $x=${q}$. A product of two factors is positive when both are positive or both are negative.`, math: `x < ${p}\\ \\text{or}\\ x > ${q}` },
      { text: "Write the union of intervals.", math: intervalTex(parts) },
    ],
    distract: [
      { value: `(${p}, ${q})`, misconception: "inequality-direction", feedback: "The product is NEGATIVE between the zeros. Test a point." },
      { value: `(${q}, inf)`, misconception: "missed-solution", feedback: `Values below ${p} also work: both factors are negative there.` },
      { value: `(-inf, ${p}] U [${q}, inf)`, misconception: "interval-notation", feedback: "At the zeros the argument is 0, so use parentheses." },
    ],
    hint: "Use a sign chart for the product of the two factors.",
  };
}

export const domainOfLog: QuestionTemplate = {
  id: "u3.log-domain-asymptote.domain",
  skillId: "u3.log-domain-asymptote",
  title: "Domain of a logarithmic function",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["interval"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>([2, 3, 5, 10, "e"]);
    const c = difficulty === 5 ? quadCase(rng, base) : linearCase(rng, difficulty, base);
    const spec = { kind: "interval" as const, parts: c.parts, notation: "interval" as const, display: intervalTex(c.parts) };
    return {
      prompt: `Find the domain of $f(x) = ${c.fTex}$. Write your answer in interval notation (type inf for $\\infty$).`,
      answer: spec,
      answerDisplay: `D = ${intervalTex(c.parts)}\\quad\\left(${c.ineqTex}\\right)`,
      inputHint: "Interval notation like (2, inf) or (-inf, -3) U (3, inf)",
      hints: ["What must be true about the argument of a logarithm?", "Set the argument greater than 0 and solve the inequality for $x$.", c.hint],
      solution: c.steps,
      distractors: cleanDistractors(spec, c.distract),
      misconceptions: ["domain-restriction", "interval-notation", "inequality-direction"],
      params: { parts: c.parts.map((p) => [p.lo, p.hi]), probe: [-10.5, -6.3, -3.1, -1.5, -0.2, 0.2, 1.5, 3.1, 6.3, 10.5].map((x) => [x, c.arg(x)]) },
    };
  },
  verify(q) {
    const p = q.params as { parts: [number, number][]; probe: [number, number][] };
    const probs: string[] = [];
    for (const [x, a] of p.probe) {
      const inDom = p.parts.some(([lo, hi]) => x > lo && x < hi);
      if (inDom !== a > 0) probs.push(`x=${x}: argument ${a} but interval membership ${inDom}`);
    }
    return probs;
  },
};

/* ---------------------------------------------------------------- vertical asymptote */

export const asymptoteOfLog: QuestionTemplate = {
  id: "u3.log-domain-asymptote.vertical-asymptote",
  skillId: "u3.log-domain-asymptote",
  title: "Vertical asymptote of a logarithmic function",
  difficulties: [1, 2, 3],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 45,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(difficulty === 1 ? [2, 3, 10] : [2, 3, 5, 10, "e"]);
    let c = 1;
    let d = rng.nonZero(10);
    let a = 1;
    let k = 0;
    if (difficulty >= 2) {
      k = rng.nonZero(9);
      a = rng.pick([1, 2, -1, 3, -2]);
    }
    if (difficulty === 3) {
      c = rng.pick([2, 3, 4, 5, -2, -3]);
      d = rng.nonZero(12);
    }
    const asym = frac(-d, c);
    const lead = a === 1 ? "" : a === -1 ? "-" : `${a}`;
    const f = plusConst(`${lead}${logTex(base, argTex(c, d))}`, k);
    const spec = { kind: "numeric" as const, value: asym.toNumber(), exact: asym.toString(), display: asym.toTex(), lowestTerms: true };
    const dist: Distractor[] = [];
    if (!asym.isZero()) dist.push({ value: asym.neg().toString(), misconception: "sign-error", feedback: "Solve $" + argTex(c, d) + " = 0$: move the constant to the other side (sign changes), then divide by the coefficient." });
    if (k !== 0) dist.push({ value: String(k), misconception: "concept-misread", feedback: "The constant outside the log shifts the graph vertically. A VERTICAL asymptote is a value of $x$ where the ARGUMENT is zero. A log has no horizontal asymptote." });
    if (c !== 1) dist.push({ value: new Frac(-c, d).toString(), misconception: "fraction-arithmetic", feedback: `Divide by the coefficient: $x = -\\frac{${d}}{${c}}$ (constant over coefficient).` });
    if (c !== 1) dist.push({ value: String(-d), misconception: "order-of-operations", feedback: "Don't forget to divide by the coefficient of $x$ after moving the constant." });
    return {
      prompt: `Find the vertical asymptote of $f(x) = ${f}$. Write it as $x = {?}$ (enter just the number, as an integer or a fraction in lowest terms).`,
      answer: spec,
      answerDisplay: `x = ${asym.toTex()}`,
      inputHint: "A number like -3 or 5/2 (writing x = -3 also works)",
      hints: [
        "A vertical asymptote of a log is where the argument approaches 0.",
        `Solve $${argTex(c, d)} = 0$ for $x$.`,
        k !== 0 || a !== 1 ? "The constant and coefficient outside the log do not affect where the asymptote is." : "Subtract the constant and divide by the coefficient.",
      ],
      solution: [
        { text: "The graph has a vertical asymptote where the argument of the log equals 0 (its domain boundary).", math: `${argTex(c, d)} = 0` },
        { text: "Solve for $x$.", math: `x = ${asym.toTex()}` },
        ...(k !== 0 ? [{ text: `The ${k > 0 ? "+" : "-"}${Math.abs(k)} outside the log only shifts the graph ${k > 0 ? "up" : "down"}, so the asymptote stays at $x = ${asym.toTex()}$.` }] : []),
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["sign-error", "concept-misread"],
      params: { c, d, a, k, base, asym: asym.toString() },
    };
  },
  verify(q) {
    const p = q.params as { c: number; d: number; asym: string };
    const [n, dd] = p.asym.split("/").map(Number);
    const x = (n ?? 0) / (dd ?? 1);
    return Math.abs(p.c * x + p.d) < 1e-9 ? [] : ["argument is not 0 at the asymptote"];
  },
};

/* ---------------------------------------------------------------- test values */

export const domainTestValues: QuestionTemplate = {
  id: "u3.log-domain-asymptote.test-values",
  skillId: "u3.log-domain-asymptote",
  title: "Which values are in the domain?",
  difficulties: [2, 3, 4],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>([2, 3, 10, "e"]);
    const B = rng.int(-6, 7);
    const c = difficulty === 2 ? 1 : rng.pick(difficulty === 3 ? [2, 3, 4] : [-1, -2, -3, 2]);
    const d = -c * B;
    const k = rng.nonZero(6);
    const arg = polyTex([c, d]);
    const fx = plusConst(logTex(base, arg), k);
    const inDomain = (x: number) => c * x + d > 0;
    // Candidate values around the boundary (the boundary itself is a trap).
    const pool = [B, B + 1, B - 1, B + 3, B - 3, B + 5, B - 5, B + 2, B - 2].filter((x, i, arr) => arr.indexOf(x) === i);
    let cands: number[] = [];
    for (let i = 0; i < 100; i++) {
      cands = [B, ...rng.sample(pool.filter((x) => x !== B), 4)];
      const nIn = cands.filter(inDomain).length;
      if (nIn >= 1 && nIn <= 3) break;
    }
    const ordered = rng.shuffle(cands).sort((x, y) => x - y);
    const ids = ["a", "b", "c", "d", "e"];
    const options = ordered.map((x, i) => {
      const val = c * x + d;
      return {
        id: ids[i]!,
        label: `$x = ${x}$`,
        ...(inDomain(x)
          ? {}
          : {
              misconception: "domain-restriction" as const,
              feedback: val === 0 ? `At $x=${x}$ the argument is exactly 0, and the argument must be GREATER than 0.` : `At $x=${x}$ the argument is ${val}, which is negative.`,
            }),
      };
    });
    const correct = ordered.flatMap((x, i) => (inDomain(x) ? [ids[i]!] : []));
    const inList = ordered.filter(inDomain);
    return {
      prompt: `Let $f(x) = ${fx}$. Select ALL of the values of $x$ that are in the domain of $f$.`,
      answer: { kind: "multi", options, correct, display: inList.map((x) => `x=${x}`).join(",\\ ") },
      answerDisplay: `${inList.map((x) => `x=${x}`).join(",\\ ")}\\quad (\\text{domain: } ${c > 0 ? `x > ${B}` : `x < ${B}`})`,
      hints: [
        "A value is in the domain if the argument of the log is positive there.",
        `Find the boundary by solving $${arg} = 0$, or substitute each candidate into $${arg}$.`,
        "The boundary value itself is NOT in the domain.",
      ],
      solution: [
        { text: "The argument must be positive.", math: `${arg} > 0` },
        { text: `Solve: the boundary is $x = ${B}$ and the domain is ${c > 0 ? "everything to the right" : "everything to the left"}.`, math: c > 0 ? `x > ${B}` : `x < ${B}` },
        { text: "Check each candidate against the inequality (the boundary itself fails because the argument would be 0).", math: ordered.map((x) => `x=${x}\\ ${inDomain(x) ? "\\checkmark" : "\\times"}`).join(",\\ ") },
      ],
      misconceptions: ["domain-restriction"],
      params: { c, d, B, cands: ordered, correctValues: inList },
    };
  },
  verify(q) {
    const p = q.params as { c: number; d: number; B: number; cands: number[]; correctValues: number[] };
    const want = p.cands.filter((x) => p.c * x + p.d > 0);
    const probs: string[] = [];
    if (JSON.stringify(want) !== JSON.stringify(p.correctValues)) probs.push("domain membership mismatch");
    if (p.c * p.B + p.d !== 0) probs.push("boundary is not a zero of the argument");
    return probs;
  },
};

