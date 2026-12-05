/** u1.inverse-algebraic (additional templates), u1.composition and u1.inverse-verify. */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { linearTex, num, polyPlain, polyTex, shiftTex, signed, term } from "@/lib/math/tex";
import type { AnswerSpec, QuestionTemplate } from "../../types";
import { D, P, choiceSpec, close, compose, distinctInts, ev, intervalAnswer, iv, ivTex, lin, safe, subTex, type Iv, type Opt } from "./util";

const IA = "u1.inverse-algebraic";
const CP = "u1.composition";
const IV = "u1.inverse-verify";

/* ------------------------------------------------------------------ */
/* Inverse algebraic                                                   */
/* ------------------------------------------------------------------ */

export const iaEvaluate: QuestionTemplate = {
  id: `${IA}.evaluate-inverse`,
  skillId: IA,
  title: "Evaluate an inverse value",
  difficulties: [1, 2, 3],
  formats: ["numeric"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    if (difficulty === 1) {
      const xs = distinctInts(rng, 4, -4, 9).sort((a, b) => a - b);
      const ys = distinctInts(rng, 4, -6, 12);
      const i = rng.int(0, 3);
      const target = ys[i]!;
      const ans = xs[i]!;
      const answer: AnswerSpec = { kind: "numeric", value: ans, exact: `${ans}` };
      return {
        prompt: `Some values of a one-to-one function $f$ are in the table. Find $f^{-1}(${target})$.`,
        diagram: { type: "table", headers: ["$x$", "$f(x)$"], rows: xs.map((x, j) => [`$${x}$`, `$${ys[j]}$`]) },
        answer,
        answerDisplay: `${ans}`,
        hints: [`$f^{-1}(${target})$ asks: what input of $f$ gives the output ${target}?`, `Find ${target} in the $f(x)$ column and read the $x$ beside it.`],
        solution: [
          { text: `$f^{-1}(${target}) = x$ means $f(x) = ${target}$.` },
          { text: `In the table, $f(${ans}) = ${target}$.`, math: `f^{-1}(${target}) = ${ans}` },
        ],
        distractors: safe(answer, [
          D(`${target}`, "inverse-procedure", "That is the output of $f$. The inverse takes that output back to its INPUT."),
          D(`${ys[(i + 1) % 4]}`, "concept-misread", "Find the row whose $f(x)$ value is the number inside $f^{-1}(\\ldots)$."),
        ]),
        misconceptions: ["inverse-procedure"],
        params: { kind: "table", xs, ys, i },
      };
    }
    if (difficulty === 2) {
      const m = rng.nonZero(6, 2);
      const b = rng.nonZero(9);
      const x0 = rng.nonZero(7);
      const c = m * x0 + b;
      const answer: AnswerSpec = { kind: "numeric", value: x0, exact: `${x0}` };
      return {
        prompt: `Let $f(x) = ${linearTex(m, b)}$. Find $f^{-1}(${c})$.`,
        answer,
        answerDisplay: `${x0}`,
        hints: [`Set $f(x) = ${c}$ and solve for $x$.`, `$${linearTex(m, b)} = ${c}$. Undo the ${b > 0 ? "addition" : "subtraction"} first, then divide by ${m}.`],
        solution: [
          { text: `$f^{-1}(${c})$ is the input that $f$ sends to ${c}.`, math: `${linearTex(m, b)} = ${c}` },
          { text: `Subtract ${b} from both sides, then divide by ${m}.`, math: `x = \\frac{${c} ${b < 0 ? "+" : "-"} ${Math.abs(b)}}{${m}} = ${x0}` },
        ],
        distractors: safe(answer, [
          D(`${m * c + b}`, "inverse-procedure", "That evaluates $f(" + c + ")$. The inverse asks which INPUT gives " + c + "."),
          D(`${frac(c + b, m).toString()}`, "sign-error", "Undo the constant by doing the OPPOSITE operation."),
          ...(m * c + b !== 0 ? [D(`${frac(1, m * c + b).toString()}`, "inverse-procedure" as const, "$f^{-1}$ is not the reciprocal $1/f$.")] : []),
        ]),
        misconceptions: ["inverse-procedure", "sign-error"],
        params: { kind: "lin", m, b, c, x0 },
      };
    }
    const sqrtKind = rng.chance(0.5);
    const s = rng.int(1, 6);
    const h = rng.nonZero(5);
    const k = rng.nonZero(6);
    if (sqrtKind) {
      const a = rng.pick([2, 3, -2, -3]);
      const c = a * s + k;
      const x0 = s * s + h;
      const answer: AnswerSpec = { kind: "numeric", value: x0, exact: `${x0}` };
      return {
        prompt: `Let $f(x) = ${a}\\sqrt{x ${h < 0 ? "+" : "-"} ${Math.abs(h)}} ${k < 0 ? "-" : "+"} ${Math.abs(k)}$. Find $f^{-1}(${c})$.`,
        answer,
        answerDisplay: `${x0}`,
        hints: [`Solve $f(x) = ${c}$ for $x$.`, `Isolate the square root: $\\sqrt{x ${h < 0 ? "+" : "-"} ${Math.abs(h)}} = ${s}$. Then square both sides.`],
        solution: [
          { text: "Set $f(x)$ equal to the given output.", math: `${a}\\sqrt{x ${h < 0 ? "+" : "-"} ${Math.abs(h)}} ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${c}` },
          { text: "Isolate the square root.", math: `\\sqrt{x ${h < 0 ? "+" : "-"} ${Math.abs(h)}} = ${s}` },
          { text: "Square both sides and solve.", math: `x ${h < 0 ? "+" : "-"} ${Math.abs(h)} = ${s * s} \\;\\Rightarrow\\; x = ${x0}` },
        ],
        distractors: safe(answer, [
          D(`${s + h}`, "inverse-procedure", "Undo a square root by SQUARING both sides, not by doing nothing."),
          D(`${s * s - h}`, "sign-error", "$x - h = s^2$ means $x = s^2 + h$."),
          D(`${c * c + h}`, "order-of-operations", "First isolate the radical (subtract the constant and divide by the coefficient), THEN square."),
        ]),
        misconceptions: ["inverse-procedure", "order-of-operations"],
        params: { kind: "sqrt", a, h, k, c, x0 },
      };
    }
    const a = rng.pick([1, 2, -1, -2]);
    const c = a * s * s + k;
    const x0 = s + h;
    const answer: AnswerSpec = { kind: "numeric", value: x0, exact: `${x0}` };
    return {
      prompt: `Let $f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2 ${k < 0 ? "-" : "+"} ${Math.abs(k)}$ for $x \\ge ${h}$. Find $f^{-1}(${c})$.`,
      answer,
      answerDisplay: `${x0}`,
      hints: [`Solve $f(x) = ${c}$, keeping only a solution with $x \\ge ${h}$.`, `You should get $(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2 = ${s * s}$.`],
      solution: [
        { text: "Set $f(x)$ equal to the output.", math: `${a === 1 ? "" : a === -1 ? "-" : a}(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2 ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${c}` },
        { text: "Isolate the squared factor.", math: `(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2 = ${s * s}` },
        { text: `Take the square root: $x ${h < 0 ? "+" : "-"} ${Math.abs(h)} = \\pm ${s}$. The domain says $x \\ge ${h}$, so use the positive root.`, math: `x = ${x0}` },
      ],
      distractors: safe(answer, [
        D(`${-s + h}`, "extraneous-solution", `That input is not allowed: the domain is restricted to $x \\ge ${h}$.`),
        D(`${s * s + h}`, "inverse-procedure", "Take the square root of both sides; don't forget this step."),
      ]),
      misconceptions: ["extraneous-solution", "inverse-procedure"],
      params: { kind: "quad", a, h, k, c, x0 },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; m?: number; b?: number; a?: number; h?: number; k?: number; c?: number; xs?: number[]; ys?: number[]; i?: number; x0?: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const x = q.answer.value;
    let fx: number;
    if (p.kind === "table") fx = p.ys![p.i!]!;
    else if (p.kind === "lin") fx = p.m! * x + p.b!;
    else if (p.kind === "sqrt") fx = p.a! * Math.sqrt(x - p.h!) + p.k!;
    else fx = p.a! * (x - p.h!) ** 2 + p.k!;
    const target = p.kind === "table" ? p.ys![p.i!]! : p.c!;
    const out: string[] = [];
    if (Math.abs(fx - target) > 1e-9) out.push(`f(${x}) = ${fx}, expected ${target}`);
    if (p.kind === "quad" && x < p.h!) out.push("answer outside restricted domain");
    return out;
  },
};

/* ------------------------------------------------------------------ */

type InvKind = "sqrt" | "square" | "cube" | "complete";

interface InvCase {
  fTex: string;
  invPlain: string;
  invTex: string;
  domainOfInverse: Iv | null;
  sample?: { min: number; max: number };
  /** x-values inside the domain of the inverse, for verification. */
  testXs: number[];
  f: (x: number) => number;
  inv: (x: number) => number;
  steps: { text: string; math?: string }[];
  ds: [string, "sign-error" | "distribution" | "inverse-procedure" | "order-of-operations", string][];
}

const aTex = (a: number) => (a === 1 ? "" : a === -1 ? "-" : `${a}`);

function buildInv(kind: InvKind, a: number, h: number, k: number): InvCase {
  if (kind === "sqrt") {
    const fTex = `f(x) = ${aTex(a)}\\sqrt{${shiftTex(h)}} ${signed(k)}`.replace(/\+ -/g, "- ");
    const invPlain = `((x-${P(k)})/${P(a)})^2+${P(h)}`;
    const invTex = `f^{-1}(x) = \\left(\\frac{${shiftTex(k)}}{${a}}\\right)^{2} ${signed(h)}`;
    return {
      fTex,
      invPlain,
      invTex,
      domainOfInverse: a > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true),
      testXs: [0.3, 1.7, 4.2, 7.9].map((t) => (a > 0 ? k + t : k - t)),
      f: (x) => a * Math.sqrt(x - h) + k,
      inv: (x) => ((x - k) / a) ** 2 + h,
      steps: [
        { text: "Write $y$ for $f(x)$ and swap $x$ and $y$.", math: `x = ${aTex(a)}\\sqrt{${shiftTex(h).replace("x", "y")}} ${signed(k)}` },
        { text: `Isolate the radical: ${k < 0 ? `add ${-k}` : `subtract ${k}`} and divide by ${a}.`, math: `\\frac{${shiftTex(k)}}{${a}} = \\sqrt{${shiftTex(h).replace("x", "y")}}` },
        { text: "Square both sides and solve for $y$.", math: invTex.replace("f^{-1}(x)", "y") },
        { text: `The outputs of $f$ are ${a > 0 ? "$y \\ge " + k + "$" : "$y \\le " + k + "$"}, so the domain of $f^{-1}$ is restricted to ${a > 0 ? "$x \\ge " + k + "$" : "$x \\le " + k + "$"}.` },
      ],
      ds: [
        [`((x-${P(k)})/${P(a)})^2-${P(h)}`, "sign-error", "Undo the shift by moving $h$ to the other side with the opposite sign."],
        [`(x-${P(k)})^2/${P(a)}+${P(h)}`, "distribution", `Divide by $${a}$ BEFORE squaring: $\\left(\\frac{x - k}{a}\\right)^2$, not $\\frac{(x-k)^2}{a}$.`],
        [`(x-${P(k)})^2+${P(h)}`, "inverse-procedure", "Don't forget to divide by the coefficient before squaring."],
      ],
    };
  }
  if (kind === "cube") {
    const fTex = `f(x) = ${aTex(a)}\\left(${shiftTex(h)}\\right)^{3} ${signed(k)}`;
    const invTex = `f^{-1}(x) = \\sqrt[3]{\\frac{${shiftTex(k)}}{${a}}} ${signed(h)}`;
    return {
      fTex,
      invPlain: `cbrt((x-${P(k)})/${P(a)})+${P(h)}`,
      invTex,
      domainOfInverse: null,
      testXs: [0.3, -1.7, 4.2, -7.9],
      f: (x) => a * (x - h) ** 3 + k,
      inv: (x) => Math.cbrt((x - k) / a) + h,
      steps: [
        { text: "Swap $x$ and $y$.", math: `x = ${aTex(a)}\\left(${shiftTex(h).replace("x", "y")}\\right)^{3} ${signed(k)}` },
        { text: `${k < 0 ? `Add ${-k}` : `Subtract ${k}`}, then divide by ${a}.`, math: `\\frac{${shiftTex(k)}}{${a}} = \\left(${shiftTex(h).replace("x", "y")}\\right)^{3}` },
        { text: "Take the cube root (only ONE real cube root, so no $\\pm$) and add back $h$.", math: invTex.replace("f^{-1}(x)", "y") },
      ],
      ds: [
        [`cbrt(x-${P(k)})/${P(a)}+${P(h)}`, "distribution", "The division by $a$ happens BEFORE the cube root, inside it."],
        [`cbrt((x-${P(k)})/${P(a)})-${P(h)}`, "sign-error", "Undo the shift by moving $h$ to the other side with the opposite sign."],
        [`cbrt((x+${P(k)})/${P(a)})+${P(h)}`, "sign-error", "Undo adding $k$ by SUBTRACTING $k$."],
      ],
    };
  }
  // "square" and "complete": a(x-h)^2 + k restricted to x >= h
  const dom = a > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true);
  const sample = a > 0 ? { min: k, max: k + 12 } : { min: k - 12, max: k };
  const invTex = a === 1 ? `f^{-1}(x) = \\sqrt{${shiftTex(k)}} ${signed(h)}` : `f^{-1}(x) = \\sqrt{\\frac{${shiftTex(k)}}{${a}}} ${signed(h)}`;
  const std = new Poly([a * h * h + k, -2 * a * h, a]);
  const fTex = kind === "complete" ? `f(x) = ${std.toTex()}` : `f(x) = ${aTex(a)}\\left(${shiftTex(h)}\\right)^{2} ${signed(k)}`;
  return {
    fTex: `${fTex},\\quad x \\ge ${h}`,
    invPlain: a === 1 ? `sqrt(x-${P(k)})+${P(h)}` : `sqrt((x-${P(k)})/${P(a)})+${P(h)}`,
    invTex,
    domainOfInverse: dom,
    sample,
    testXs: [0.3, 1.7, 4.2, 7.9].map((t) => (a > 0 ? k + t : k - t)),
    f: (x) => a * (x - h) ** 2 + k,
    inv: (x) => Math.sqrt((x - k) / a) + h,
    steps: [
      ...(kind === "complete"
        ? [{ text: "Complete the square to put $f$ in vertex form.", math: `f(x) = ${aTex(a)}\\left(${shiftTex(h)}\\right)^{2} ${signed(k)}` }]
        : []),
      { text: "Swap $x$ and $y$.", math: `x = ${aTex(a)}\\left(${shiftTex(h).replace("x", "y")}\\right)^{2} ${signed(k)}` },
      { text: `Isolate the square${a === 1 ? "" : ` (divide by ${a})`}.`, math: `${a === 1 ? shiftTex(k) : `\\frac{${shiftTex(k)}}{${a}}`} = \\left(${shiftTex(h).replace("x", "y")}\\right)^{2}` },
      { text: `Take the square root. Because the domain of $f$ is $x \\ge ${h}$, the output $y$ of the inverse must satisfy $y \\ge ${h}$, so use the POSITIVE root.`, math: invTex.replace("f^{-1}(x)", "y") },
      { text: `The domain of $f^{-1}$ is the range of $f$.`, math: ivTex([dom]) },
    ],
    ds: [
      [`sqrt((x-${P(k)})/${P(a)})-${P(h)}`, "sign-error", "Add $h$ back to undo the shift."],
      [a === 1 ? `-sqrt(x-${P(k)})+${P(h)}` : `sqrt(x-${P(k)})/${P(a)}+${P(h)}`, a === 1 ? "inverse-procedure" : "distribution", a === 1 ? "The domain restriction $x \\ge h$ means the inverse takes the POSITIVE square root." : "Divide by $a$ INSIDE the square root (before taking it)."],
      [`sqrt((x+${P(k)})/${P(a)})+${P(h)}`, "sign-error", "Undo adding $k$ by SUBTRACTING $k$."],
    ],
  };
}

export const iaRadicalPower: QuestionTemplate = {
  id: `${IA}.radical-power`,
  skillId: IA,
  title: "Inverse of a radical, power or restricted quadratic",
  difficulties: [3, 4, 5],
  formats: ["expression", "interval"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    let kind: InvKind;
    let a: number;
    let h = rng.nonZero(5);
    let k = rng.nonZero(6);
    if (difficulty === 3) {
      kind = rng.pick<InvKind>(["sqrt", "cube"]);
      a = rng.pick([2, 3, -2, -3]);
    } else if (difficulty === 4) {
      kind = rng.pick<InvKind>(["sqrt", "square"]);
      a = kind === "square" ? rng.pick([1, 2, -1, 3, -2]) : rng.pick([2, 3, -2, -3]);
    } else {
      kind = "complete";
      a = 1;
      h = rng.nonZero(5);
      k = rng.nonZero(8);
    }
    const c = buildInv(kind, a, h, k);
    const invAnswer: Extract<AnswerSpec, { kind: "expression" }> = { kind: "expression", expr: c.invPlain, variables: ["x"], labels: ["f^-1(x)", "y"], ...(c.sample ? { sample: c.sample } : {}) };
    const withRestriction = difficulty >= 4 && c.domainOfInverse !== null;
    const answer: AnswerSpec = withRestriction
      ? {
          kind: "composite",
          parts: [
            { id: "inv", label: "$f^{-1}(x) =$", answer: invAnswer, inputHint: "An expression in x" },
            { id: "dom", label: "Domain of $f^{-1}$", answer: intervalAnswer([c.domainOfInverse!]), inputHint: "Interval notation" },
          ],
        }
      : invAnswer;
    const stepsAll = c.steps;
    return {
      prompt: `Find the inverse of $${c.fTex}$.${withRestriction ? "\n\nGive the inverse function AND its domain, in interval notation." : "\n\nWrite $f^{-1}(x)$ in terms of $x$."}`,
      answer,
      answerDisplay: withRestriction ? `${c.invTex},\\quad x \\in ${ivTex([c.domainOfInverse!])}` : c.invTex,
      inputHint: "Type an expression in x, e.g. sqrt(x - 2) + 3",
      hints: [
        "Replace $f(x)$ with $y$, swap $x$ and $y$, then solve for $y$ by undoing the operations in REVERSE order.",
        kind === "cube" ? "To undo a cube, take a cube root (there is only one real cube root)." : kind === "sqrt" ? "To undo a square root, square both sides — after isolating the radical." : "To undo a square, take a square root; the domain restriction tells you which sign to use.",
        withRestriction ? "The domain of $f^{-1}$ equals the range of $f$." : "Check your answer by composing: $f(f^{-1}(x))$ should simplify to $x$.",
      ],
      solution: stepsAll,
      distractors: withRestriction ? undefined : safe(invAnswer, c.ds.map(([v, m, f]) => D(v, m, f))),
      misconceptions: ["inverse-procedure", "sign-error"],
      params: { kind, a, h, k },
    };
  },
  verify(q) {
    const p = q.params as { kind: InvKind; a: number; h: number; k: number };
    const c = buildInv(p.kind, p.a, p.h, p.k);
    const exprSpec = q.answer.kind === "composite" ? q.answer.parts[0]!.answer : q.answer;
    if (exprSpec.kind !== "expression") return ["no expression"];
    const out: string[] = [];
    for (const x of c.testXs) {
      const y = ev(exprSpec.expr, { x });
      if (!Number.isFinite(y)) out.push(`inverse undefined at ${x}`);
      else if (Math.abs(c.f(y) - x) > 1e-7) out.push(`f(f^-1(${x})) = ${c.f(y)}`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const iaRational: QuestionTemplate = {
  id: `${IA}.rational`,
  skillId: IA,
  title: "Inverse of a rational function",
  difficulties: [4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    let a = 1, b = 1, c = 1, d = 1;
    do {
      a = rng.nonZero(5);
      b = rng.nonZero(6);
      c = difficulty === 4 ? 1 : rng.pick([1, 2, 3]);
      d = rng.nonZero(6);
    } while (a * d - b * c === 0 || a === -d);
    const fTex = `f(x) = \\dfrac{${linearTex(a, b)}}{${linearTex(c, d)}}`;
    const invNum = polyTex([-d, b]);
    const invDen = polyTex([c, -a]);
    const invPlain = `(${polyPlain([-d, b])})/(${polyPlain([c, -a])})`;
    const answer: AnswerSpec = { kind: "expression", expr: invPlain, variables: ["x"], labels: ["f^-1(x)", "y"] };
    return {
      prompt: `Find the inverse of $${fTex}$.\n\nWrite $f^{-1}(x)$ as a single fraction.`,
      answer,
      answerDisplay: `f^{-1}(x) = \\dfrac{${invNum}}{${invDen}}`,
      inputHint: "Type a fraction like (3x + 1)/(x - 2)",
      hints: [
        "Swap $x$ and $y$, then multiply both sides by the denominator to clear the fraction.",
        "Collect every term containing $y$ on one side and the other terms on the other side. Factor $y$ out.",
        "Divide by the factor multiplying $y$.",
      ],
      solution: [
        { text: "Swap $x$ and $y$.", math: `x = \\frac{${linearTex(a, b, "y")}}{${linearTex(c, d, "y")}}` },
        { text: "Multiply both sides by the denominator.", math: `x\\left(${linearTex(c, d, "y")}\\right) = ${linearTex(a, b, "y")}` },
        { text: "Distribute, then gather every $y$-term on one side.", math: `${term(c, "xy", 1, true)}${term(d, "x", 1, false)} = ${linearTex(a, b, "y")} \\;\\Rightarrow\\; ${term(c, "xy", 1, true)}${term(-a, "y", 1, false)} = ${polyTex([-d, b])}` },
        { text: "Factor $y$ out of the left side.", math: `y\\left(${linearTex(c, -a)}\\right) = ${polyTex([-d, b])}` },
        { text: "Divide to solve for $y$.", math: `f^{-1}(x) = \\dfrac{${invNum}}{${invDen}}` },
      ],
      distractors: safe(answer, [
        D(`(${polyPlain([c, d])})/(${polyPlain([a, b])})`, "inverse-procedure", "Flipping the fraction gives the reciprocal $1/f$, not the inverse. Swap $x$ and $y$ and solve."),
        D(`(${polyPlain([d, b])})/(${polyPlain([c, -a])})`, "sign-error", "When you move the terms around, $dx$ becomes $-dx$ in the numerator."),
        D(`(${polyPlain([-d, b])})/(${polyPlain([c, a])})`, "sign-error", "In the denominator you get $cx - a$: $a$ changes sign when it crosses the equals sign."),
      ]),
      misconceptions: ["inverse-procedure", "sign-error", "distribution"],
      params: { a, b, c, d },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number; d: number };
    if (q.answer.kind !== "expression") return ["not expression"];
    const f = (x: number) => (p.a * x + p.b) / (p.c * x + p.d);
    const out: string[] = [];
    for (const x of [0.37, -1.9, 2.6, 5.1]) {
      const y = ev(q.answer.expr, { x });
      if (Number.isFinite(y) && Math.abs(f(y) - x) > 1e-6) out.push(`f(f^-1(${x})) = ${f(y)}`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */
/* Composition                                                         */
/* ------------------------------------------------------------------ */

export const cpEvaluate: QuestionTemplate = {
  id: `${CP}.evaluate`,
  skillId: CP,
  title: "Evaluate a composite function",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    if (difficulty === 3) {
      const xs = [1, 2, 3, 4, 5];
      const g = xs.map(() => rng.int(1, 5));
      const f = distinctInts(rng, 5, -4, 9);
      const a = rng.int(1, 5);
      const ga = g[a - 1]!;
      const ans = f[ga - 1]!;
      const rev = g[f[a - 1]! - 1];
      const answer: AnswerSpec = { kind: "numeric", value: ans, exact: `${ans}` };
      return {
        prompt: `Use the table to find $(f \\circ g)(${a})$.`,
        diagram: { type: "table", headers: ["$x$", "$f(x)$", "$g(x)$"], rows: xs.map((x, i) => [`$${x}$`, `$${f[i]}$`, `$${g[i]}$`]) },
        answer,
        answerDisplay: `${ans}`,
        hints: [`$(f \\circ g)(${a}) = f(g(${a}))$: do $g$ first, then $f$.`, `Find $g(${a})$ in the $g(x)$ column, then use THAT number as the input to $f$.`],
        solution: [
          { text: `Evaluate the inner function.`, math: `g(${a}) = ${ga}` },
          { text: "Use the result as the input of $f$.", math: `f(${ga}) = ${ans}` },
          { text: "So the composite value is:", math: `(f \\circ g)(${a}) = ${ans}` },
        ],
        distractors: safe(answer, [
          D(`${ga}`, "concept-misread", "That is only $g(a)$. Now apply $f$ to it."),
          ...(ans === 0 ? [] : [D(`${-ans}`, "sign-error", "Check the sign of your final answer.")]),
          D(`${f[a - 1]}`, "concept-misread", `That is $f(${a})$. The inner function $g$ is applied first.`),
          ...(rev !== undefined ? [D(`${rev}`, "order-of-operations", "That is $(g \\circ f)$: the order is reversed. $(f \\circ g)(x)$ means $g$ first.")] : []),
        ]),
        misconceptions: ["order-of-operations", "concept-misread"],
        params: { kind: "table", f, g, a, ans },
      };
    }
    if (difficulty === 4) {
      const s = rng.int(2, 6);
      const b = rng.int(1, 8);
      const a = rng.int(-3, 3);
      const p = rng.nonZero(4);
      // g(x) = x^2 + p x + q chosen so g(a) + b = s^2.
      const q = s * s - b - a * a - p * a;
      const outer = rng.pick([1, 2, -1, 3]);
      const c0 = rng.nonZero(5);
      const ans = outer * s + c0;
      const gTex = polyTex([1, p, q]);
      const answer: AnswerSpec = { kind: "numeric", value: ans, exact: `${ans}` };
      return {
        prompt: `Let $f(x) = ${outer === 1 ? "" : outer === -1 ? "-" : outer}\\sqrt{x + ${b}} ${c0 < 0 ? "-" : "+"} ${Math.abs(c0)}$ and $g(x) = ${gTex}$.\n\nFind $f(g(${a}))$.`,
        answer,
        answerDisplay: `${ans}`,
        hints: [`Work inside-out. First find $g(${a})$.`, `$g(${a}) = ${a * a + p * a + q}$. Substitute that into $f$ and simplify the radical.`],
        solution: [
          { text: "Evaluate the inner function first.", math: `g(${a}) = ${subTex([1, p, q], a)} = ${a * a + p * a + q}` },
          { text: "Substitute into $f$.", math: `f(${a * a + p * a + q}) = ${outer === 1 ? "" : outer === -1 ? "-" : outer}\\sqrt{${a * a + p * a + q} + ${b}} ${c0 < 0 ? "-" : "+"} ${Math.abs(c0)} = ${outer === 1 ? "" : outer === -1 ? "-" : outer}\\sqrt{${s * s}} ${c0 < 0 ? "-" : "+"} ${Math.abs(c0)}` },
          { text: "Simplify.", math: `= ${ans}` },
        ],
        distractors: safe(answer, [
          D(`${outer * s - c0}`, "sign-error", "Keep the sign of the constant outside the radical."),
          D(`${s + c0}`, "order-of-operations", `Don't forget to multiply the radical by $${outer}$.`),
        ]),
        misconceptions: ["order-of-operations", "sign-error"],
        params: { kind: "sqrt", b, a, p, q, outer, c0, ans },
      };
    }
    const names = rng.pick([
      ["f", "g"],
      ["g", "h"],
      ["h", "f"],
    ]) as [string, string];
    const [nf, ng] = names;
    const fm = rng.nonZero(5, 2);
    const fb = rng.nonZero(8);
    const a = rng.int(-4, 5);
    let gPoly: Poly;
    let gTexS: string;
    if (difficulty === 1) {
      gPoly = lin(rng.nonZero(4, 2), rng.nonZero(6));
      gTexS = gPoly.toTex();
    } else {
      gPoly = new Poly([rng.nonZero(6), rng.nonZero(3), rng.pick([1, 2, -1])]);
      gTexS = gPoly.toTex();
    }
    const fPoly = lin(fm, fb);
    const innerFirst = rng.chance(0.5);
    // innerFirst: (nf ∘ ng)(a) with ng the polynomial; otherwise (ng ∘ nf)(a).
    const gv = gPoly.evalFrac(a);
    const ans = innerFirst ? fPoly.evalFrac(gv).toNumber() : gPoly.evalFrac(fPoly.evalFrac(a)).toNumber();
    const alt = innerFirst ? gPoly.evalFrac(fPoly.evalFrac(a)).toNumber() : fPoly.evalFrac(gv).toNumber();
    const answer: AnswerSpec = { kind: "numeric", value: ans, exact: `${ans}` };
    const outerName = innerFirst ? nf : ng;
    const innerName = innerFirst ? ng : nf;
    const innerVal = innerFirst ? gv : fPoly.evalFrac(a);
    return {
      prompt: `Let $${nf}(x) = ${fPoly.toTex()}$ and $${ng}(x) = ${gTexS}$.\n\nFind $(${outerName} \\circ ${innerName})(${a})$.`,
      answer,
      answerDisplay: `${ans}`,
      hints: [`$(${outerName} \\circ ${innerName})(${a}) = ${outerName}(${innerName}(${a}))$. Evaluate the INNER function first.`, `$${innerName}(${a}) = ${innerVal.toString()}$. Now use that as the input of $${outerName}$.`],
      solution: [
        { text: `Evaluate the inner function $${innerName}(${a})$.`, math: `${innerName}(${a}) = ${innerVal.toString()}` },
        { text: `Use that number as the input of $${outerName}$.`, math: `${outerName}(${innerVal.toString()}) = ${ans}` },
        { text: "So the composite value is:", math: `(${outerName} \\circ ${innerName})(${a}) = ${ans}` },
      ],
      distractors: safe(answer, [
        D(`${alt}`, "order-of-operations", `The order is reversed: $(${outerName} \\circ ${innerName})(x)$ applies $${innerName}$ FIRST.`),
        ...(ans === 0 ? [] : [D(`${-ans}`, "sign-error", "Check the sign of your final answer.")]),
        D(`${innerVal.toString()}`, "concept-misread", "That is only the inner function's output. Apply the outer function too."),
      ]),
      misconceptions: ["order-of-operations", "concept-misread"],
      params: { kind: "poly", f: [fb, fm], g: gPoly.c.map((c) => c.toNumber()), a, innerFirst, ans },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; f?: number[]; g?: number[] | number[]; a: number; innerFirst?: boolean; ans: number; b?: number; p?: number; q?: number; outer?: number; c0?: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const ev1 = (c: number[], x: number) => c.reduce((acc, v, i) => acc + v * x ** i, 0);
    let expect: number;
    if (p.kind === "table") {
      const pp = q.params as { f: number[]; g: number[]; a: number };
      expect = pp.f[pp.g[pp.a - 1]! - 1]!;
    } else if (p.kind === "sqrt") {
      const gv = p.a * p.a + p.p! * p.a + p.q!;
      expect = p.outer! * Math.sqrt(gv + p.b!) + p.c0!;
    } else expect = p.innerFirst ? ev1(p.f!, ev1(p.g!, p.a)) : ev1(p.g!, ev1(p.f!, p.a));
    return close(expect, q.answer.value) ? [] : [`expected ${expect}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

export const cpExpression: QuestionTemplate = {
  id: `${CP}.expression`,
  skillId: CP,
  title: "Find a composite function",
  difficulties: [2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const lf = (): Poly => lin(rng.nonZero(4, 1), rng.nonZero(6));
    const qd = (): Poly => new Poly([rng.nonZero(6), rng.nonZero(4), rng.pick([1, 2, -1, 3])]);
    let f: Poly;
    let g: Poly;
    let target: "fg" | "gf" | "diff";
    if (difficulty === 2) {
      f = lf();
      g = lf();
      target = rng.pick(["fg", "gf"]);
    } else if (difficulty === 3) {
      f = qd();
      g = lf();
      target = "fg";
    } else if (difficulty === 4) {
      f = lf();
      g = qd();
      target = rng.pick(["gf", "fg"]);
    } else {
      f = lf();
      g = qd();
      target = "diff";
    }
    const fg = compose(f, g);
    const gf = compose(g, f);
    const result = target === "fg" ? fg : target === "gf" ? gf : fg.sub(gf);
    const label = target === "fg" ? "(f \\circ g)(x)" : target === "gf" ? "(g \\circ f)(x)" : "(f \\circ g)(x) - (g \\circ f)(x)";
    const answer: AnswerSpec = { kind: "expression", expr: polyPlain(result.high()), variables: ["x"], form: "expanded" };
    const other = target === "fg" ? gf : target === "gf" ? fg : fg.add(gf);
    const ds = [
      D(polyPlain(other.high()), target === "diff" ? "sign-error" : "order-of-operations", target === "diff" ? "The problem asks for the DIFFERENCE of the two composites." : "The order is reversed: $(f \\circ g)(x) = f(g(x))$ puts $g$ INSIDE $f$."),
      D(polyPlain(f.mul(g).high()), "concept-misread", "Composition means substituting one function into the other, not multiplying."),
      D(polyPlain(f.add(g).high()), "concept-misread", "Composition is not adding the two functions."),
    ];
    const outerIsF = target === "fg" || target === "diff";
    const inner = outerIsF ? g : f;
    const outer = outerIsF ? f : g;
    const on = outerIsF ? "f" : "g";
    const inn = outerIsF ? "g" : "f";
    return {
      prompt: `Let $f(x) = ${f.toTex()}$ and $g(x) = ${g.toTex()}$.\n\nFind $${label}$ and simplify. Write your answer in standard form.`,
      answer,
      answerDisplay: result.toTex(),
      inputHint: "Expand completely, e.g. 3x^2 - 2x + 1",
      hints: [
        target === "diff" ? "Compute each composite separately, then subtract (distribute the negative!)." : `$(${on} \\circ ${inn})(x) = ${on}(${inn}(x))$: substitute the whole expression for $${inn}(x)$ in place of $x$ in $${on}$.`,
        "Put parentheses around the substituted expression, then expand and combine like terms.",
      ],
      solution: [
        { text: `Write ${target === "diff" ? "each composite" : "the composite"} as a substitution.`, math: target === "diff" ? "f(g(x)) - g(f(x))" : `${on}(${inn}(x)) = ${on}\\left(${inner.toTex()}\\right)` },
        target === "diff"
          ? { text: "Substitute and expand each one.", math: `f(g(x)) = ${fg.toTex()},\\quad g(f(x)) = ${gf.toTex()}` }
          : { text: `Substitute $${inn}(x)$ for $x$ in $${on}$, keeping it in parentheses.`, math: `= ${subTex(outer.high(), 0, `\\left(${inner.toTex()}\\right)`)}` },
        { text: target === "diff" ? "Subtract and combine like terms." : "Expand and combine like terms.", math: result.toTex() },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["order-of-operations", "distribution"],
      params: { f: f.c.map((c) => c.toNumber()), g: g.c.map((c) => c.toNumber()), target },
    };
  },
  verify(q) {
    const p = q.params as { f: number[]; g: number[]; target: string };
    if (q.answer.kind !== "expression") return ["not expression"];
    const e = (c: number[], x: number) => c.reduce((acc, v, i) => acc + v * x ** i, 0);
    const out: string[] = [];
    for (const x of [-2, 0.5, 3]) {
      const fg = e(p.f, e(p.g, x));
      const gf = e(p.g, e(p.f, x));
      const want = p.target === "fg" ? fg : p.target === "gf" ? gf : fg - gf;
      if (!close(ev(q.answer.expr, { x }), want)) out.push(`mismatch at ${x}`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */
/* Verifying inverses                                                  */
/* ------------------------------------------------------------------ */

const gHdr = (rhs: string) => `$g(x) = ${rhs}$`;

export const ivChoose: QuestionTemplate = {
  id: `${IV}.choose-inverse`,
  skillId: IV,
  title: "Which function is the inverse?",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let fTex: string;
    let fPlain: string;
    let right: { tex: string; plain: string };
    let wrong: { tex: string; plain: string; m: "sign-error" | "inverse-procedure" | "distribution"; fb: string }[];
    if (difficulty <= 3) {
      let m = frac(2);
      do {
        m = difficulty === 2 ? frac(rng.nonZero(5, 2)) : frac(rng.nonZero(5, 1), rng.pick([2, 3, 4]));
      } while (m.abs().equals(1));
      const b = frac(rng.nonZero(8));
      const inv = (mm: Frac, bb: Frac) => ({ tex: linearTex(mm, bb), plain: polyPlain([mm, bb]) });
      fTex = linearTex(m, b);
      fPlain = polyPlain([m, b]);
      right = inv(frac(1).div(m), b.neg().div(m));
      wrong = [
        { ...inv(frac(1).div(m), b.div(m)), m: "sign-error", fb: "The constant should have the opposite sign: undo $+b$ by subtracting." },
        { ...inv(frac(1).div(m), b.neg()), m: "distribution", fb: "When you divide by the slope, you must divide the constant too: $x = \\frac{y - b}{m}$." },
        { ...inv(m.neg(), b.neg()), m: "inverse-procedure", fb: "The inverse is not $-f(x)$ or $f$ with signs flipped. Swap $x$ and $y$ and solve." },
      ];
    } else {
      const h = rng.nonZero(5);
      const k = rng.intExcept(-5, 5, [0, h]);
      fTex = `\\sqrt[3]{${shiftTex(h)}} ${signed(k)}`;
      fPlain = `cbrt(x-${P(h)})+${P(k)}`;
      const mk = (hh: number, kk: number, cube = true) => ({ tex: `\\left(${shiftTex(kk)}\\right)^{3} ${signed(hh)}`, plain: cube ? `(x-${P(kk)})^3+${P(hh)}` : "" });
      right = mk(h, k);
      wrong = [
        { ...mk(-h, k), m: "sign-error", fb: "To undo subtracting $h$ inside the cube root, ADD $h$ after cubing." },
        { ...mk(h, -k), m: "sign-error", fb: "To undo adding $k$, SUBTRACT $k$ before cubing." },
        { tex: `\\left(${shiftTex(h)}\\right)^{3} ${signed(k)}`, plain: `(x-${P(h)})^3+${P(k)}`, m: "inverse-procedure", fb: "Swapping $x$ and $y$ also swaps the roles of $h$ and $k$." },
      ];
    }
    const opts: Opt[] = [
      { label: gHdr(right.tex) },
      ...wrong.map((w) => ({ label: gHdr(w.tex), misconception: w.m, feedback: w.fb })),
    ];
    const correct = opts[0]!;
    const answer = choiceSpec(rng, correct, opts.slice(1));
    return {
      prompt: `Let $f(x) = ${fTex}$. Which function $g$ satisfies $f(g(x)) = x$ and $g(f(x)) = x$ — that is, which is the inverse of $f$?`,
      answer,
      answerDisplay: right.tex,
      hints: ["Test an option by computing $f(g(x))$: it must simplify to exactly $x$.", "Or find the inverse yourself first: swap $x$ and $y$, then solve for $y$."],
      solution: [
        { text: "Find the inverse by swapping $x$ and $y$ and solving for $y$.", math: `g(x) = ${right.tex}` },
        { text: "Verify with composition: $f(g(x))$ simplifies to $x$ (and so does $g(f(x))$)." },
      ],
      misconceptions: ["inverse-procedure", "sign-error"],
      params: { f: fPlain, right: right.plain, wrong: wrong.map((w) => w.plain) },
    };
  },
  verify(q) {
    const p = q.params as { f: string; right: string; wrong: string[] };
    const f = (x: number) => ev(p.f, { x });
    const g = (e: string, x: number) => ev(e, { x });
    const out: string[] = [];
    for (const x of [0.7, -1.3, 2.9]) {
      if (!close(f(g(p.right, x)), x)) out.push("correct option is not an inverse");
    }
    for (const w of p.wrong) if ([0.7, -1.3, 2.9].every((x) => close(f(g(w, x)), x))) out.push("a wrong option is also an inverse");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const ivComposeBoth: QuestionTemplate = {
  id: `${IV}.compose-both`,
  skillId: IV,
  title: "Verify inverses with composition",
  difficulties: [2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 140,
  generate({ rng, difficulty }) {
    let a = frac(2);
    do {
      a = difficulty === 2 ? frac(rng.nonZero(5, 2)) : frac(rng.nonZero(5, 1), rng.pick([2, 3]));
    } while (a.abs().equals(1));
    const b = frac(rng.nonZero(difficulty === 4 ? 9 : 7));
    const inverse = rng.chance(0.4);
    // g(x) = (x - b)/a + e;  e = 0 gives the true inverse.
    let e = frac(0);
    if (!inverse) e = rng.chance(0.5) ? b.mul(2).div(a) : frac(rng.nonZero(4));
    const gm = frac(1).div(a);
    const gb = b.neg().div(a).add(e);
    const fTex = linearTex(a, b);
    const gTex = linearTex(gm, gb);
    const fgC = a.mul(e); // f(g(x)) = x + a e
    const gfC = e; // g(f(x)) = x + e
    const fgPlain = polyPlain([1, fgC]);
    const gfPlain = polyPlain([1, gfC]);
    const sh = (c: Frac) => c.isZero() ? "x" : polyTex([1, c]);
    const parts: Extract<AnswerSpec, { kind: "composite" }>["parts"] = [
      { id: "fg", label: "$f(g(x))$, simplified", answer: { kind: "expression", expr: fgPlain, variables: ["x"] }, inputHint: "An expression in x" },
      { id: "gf", label: "$g(f(x))$, simplified", answer: { kind: "expression", expr: gfPlain, variables: ["x"] }, inputHint: "An expression in x" },
      { id: "inv", label: "Are $f$ and $g$ inverses? (yes or no)", answer: { kind: "text", accept: [inverse ? "yes" : "no", inverse ? "y" : "n"] }, inputHint: "yes or no" },
    ];
    return {
      prompt: `Let $f(x) = ${fTex}$ and $g(x) = ${gTex}$.\n\nSimplify both compositions, then decide whether $f$ and $g$ are inverse functions.`,
      answer: { kind: "composite", parts },
      answerDisplay: `f(g(x)) = ${sh(fgC)},\\quad g(f(x)) = ${sh(gfC)},\\quad \\text{${inverse ? "yes" : "no"}}`,
      hints: [
        "For $f(g(x))$, replace $x$ in $f$ with the whole expression for $g(x)$; for $g(f(x))$, do the reverse.",
        "Two functions are inverses only if BOTH compositions simplify to exactly $x$.",
      ],
      solution: [
        { text: "Substitute $g$ into $f$.", math: `f(g(x)) = ${linearTex(a, b, `\\left(${gTex}\\right)`)} = ${sh(fgC)}` },
        { text: "Substitute $f$ into $g$.", math: `g(f(x)) = ${gm.equals(1) ? "" : num(gm)}\\left(${fTex}\\right)${gb.isZero() ? "" : ` ${signed(gb)}`} = ${sh(gfC)}` },
        { text: inverse ? "Both compositions equal $x$, so $f$ and $g$ ARE inverses." : "At least one composition is not $x$, so $f$ and $g$ are NOT inverses. Both compositions must equal $x$.", math: inverse ? "f(g(x)) = g(f(x)) = x" : `f(g(x)) = ${sh(fgC)},\\; g(f(x)) = ${sh(gfC)}` },
      ],
      misconceptions: ["inverse-procedure", "sign-error"],
      params: { a: a.toNumber(), b: b.toNumber(), e: e.toNumber(), inverse },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; e: number; inverse: boolean };
    if (q.answer.kind !== "composite") return ["not composite"];
    const f = (x: number) => p.a * x + p.b;
    const g = (x: number) => (x - p.b) / p.a + p.e;
    const out: string[] = [];
    const [fgSpec, gfSpec, invSpec] = q.answer.parts.map((x) => x.answer);
    for (const x of [-2.5, 0.4, 3.3]) {
      if (fgSpec!.kind === "expression" && !close(ev(fgSpec!.expr, { x }), f(g(x)))) out.push("f(g(x)) wrong");
      if (gfSpec!.kind === "expression" && !close(ev(gfSpec!.expr, { x }), g(f(x)))) out.push("g(f(x)) wrong");
    }
    if (invSpec!.kind === "text" && (invSpec!.accept[0] === "yes") !== (close(g(f(1.5)), 1.5) && close(f(g(1.5)), 1.5))) out.push("verdict wrong");
    return out;
  },
};

export const INVERSE_ALGEBRAIC_EXTRA = [iaEvaluate, iaRadicalPower, iaRational];
export const COMPOSITION = [cpEvaluate, cpExpression];
export const INVERSE_VERIFY = [ivChoose, ivComposeBoth];
