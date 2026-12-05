/** u1.function-notation and u1.function-test. */
import { Poly } from "@/lib/math/poly";
import { linearTex, polyPlain, polyTex, term } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, ChoiceOption, Diagram, GraphCurve, QuestionTemplate } from "../../types";
import { D, P, par, choiceSpec, compose, distinctInts, ev, lin, safe, subTex, vertexPlain, type Opt } from "./util";

const FN = "u1.function-notation";
const FT = "u1.function-test";

/** Leading coefficient as written: 1 -> "", -1 -> "-", otherwise the number. */
const co = (n: number): string => (n === 1 ? "" : n === -1 ? "-" : String(n));
/** Magnitude of a middle coefficient as written in front of a bracket: |1| -> "". */
const mag = (n: number): string => (Math.abs(n) === 1 ? "" : String(Math.abs(n)));

const evalCoef = (c: number[], x: number): number => c.reduce((acc, v, i) => acc + v * x ** i, 0);

/* ------------------------------------------------------------------ */

export const fnEvaluate: QuestionTemplate = {
  id: `${FN}.evaluate`,
  skillId: FN,
  title: "Evaluate a function",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const name = difficulty === 5 ? "f" : rng.pick(["f", "g", "h"]);
    if (difficulty === 1) {
      const m = rng.nonZero(7, 2);
      const b = rng.nonZero(9);
      const n = rng.int(2, 6);
      const val = m * n + b;
      const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
      return {
        prompt: `Let $${name}(x) = ${linearTex(m, b)}$. Find $${name}(${n})$.`,
        answer,
        answerDisplay: `${val}`,
        hints: [`Replace every $x$ with $${n}$.`, `$${name}(${n}) = ${subTex([m, b], n)}$. Multiply before you add.`],
        solution: [
          { text: `Substitute $x = ${n}$ everywhere $x$ appears.`, math: `${name}(${n}) = ${subTex([m, b], n)}` },
          { text: "Multiply first, then add.", math: `= ${m * n} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${val}` },
        ],
        distractors: safe(answer, [
          D(`${m * n - b}`, "sign-error", "Keep the sign of the constant term: it is part of the function."),
          D(`${m * (n + b)}`, "order-of-operations", "Multiply the slope by $x$ only; the constant is added afterwards."),
          D(`${m + n + b}`, "order-of-operations", "$mx$ means $m$ TIMES $x$, not $m + x$."),
        ]),
        misconceptions: ["order-of-operations", "sign-error"],
        params: { kind: "poly", name, f: [b, m], args: [n], val },
      };
    }
    if (difficulty === 2) {
      const a = rng.pick([1, 2, 3, -1, -2]);
      const b = rng.nonZero(6);
      const c = rng.nonZero(9);
      const n = -rng.int(1, 5);
      const val = a * n * n + b * n + c;
      const trap = -a * n * n + b * n + c; // reading (-n)^2 as -(n^2) with the lead coefficient sign attached
      const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
      return {
        prompt: `Let $${name}(x) = ${polyTex([a, b, c])}$. Find $${name}(${n})$.`,
        answer,
        answerDisplay: `${val}`,
        hints: [`Substitute $x = ${n}$ using parentheses: $${name}(${n}) = ${subTex([a, b, c], n)}$.`, `Square first: $(${n})^2 = ${n * n}$ (a negative number squared is positive).`],
        solution: [
          { text: `Substitute $x = ${n}$ with parentheses around the negative number.`, math: `${name}(${n}) = ${subTex([a, b, c], n)}` },
          { text: "Evaluate the power first, then multiply, then add and subtract.", math: `= ${a * n * n} ${b * n < 0 ? "-" : "+"} ${Math.abs(b * n)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${val}` },
        ],
        distractors: safe(answer, [
          D(`${trap}`, "order-of-operations", `$(${n})^2 = ${n * n}$, not $-${n * n}$. The parentheses make the negative part of the base.`),
          D(`${a * n * n - b * n + c}`, "sign-error", "$b \\cdot x$ with a negative $x$ gives a negative product when $b > 0$."),
          D(`${a * 2 * n + b * n + c}`, "exponent-rules", "$x^2$ means $x \\cdot x$, not $2x$."),
        ]),
        misconceptions: ["order-of-operations", "sign-error"],
        params: { kind: "poly", name, f: [c, b, a], args: [n], val },
      };
    }
    if (difficulty === 3) {
      const a = rng.pick([1, 2, 3, -1, -2]);
      const b = rng.nonZero(5);
      const c = rng.nonZero(8);
      const [p, q] = distinctInts(rng, 2, -4, 4);
      const poly = new Poly([c, b, a]);
      const val = poly.evalFrac(p!).sub(poly.evalFrac(q!)).toNumber();
      const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
      return {
        prompt: `Let $${name}(x) = ${poly.toTex()}$. Find $${name}(${p}) - ${name}(${q})$.`,
        answer,
        answerDisplay: `${val}`,
        hints: [`Evaluate each value separately: $${name}(${p})$ and $${name}(${q})$.`, `$${name}(${p}) = ${poly.evalFrac(p!)}$ and $${name}(${q}) = ${poly.evalFrac(q!)}$. Then subtract.`],
        solution: [
          { text: `Evaluate $${name}(${p})$.`, math: `${name}(${p}) = ${subTex([a, b, c], p!)} = ${poly.evalFrac(p!)}` },
          { text: `Evaluate $${name}(${q})$.`, math: `${name}(${q}) = ${subTex([a, b, c], q!)} = ${poly.evalFrac(q!)}` },
          { text: "Subtract the outputs.", math: `${poly.evalFrac(p!)} - \\left(${poly.evalFrac(q!)}\\right) = ${val}` },
        ],
        distractors: safe(answer, [
          D(`${poly.evalFrac(p! - q!)}`, "concept-misread", `$${name}(a) - ${name}(b)$ is NOT $${name}(a - b)$. Evaluate each separately.`),
          D(`${poly.evalFrac(p!).add(poly.evalFrac(q!))}`, "sign-error", "The problem subtracts the two outputs."),
          D(`${poly.evalFrac(q!).sub(poly.evalFrac(p!))}`, "sign-error", "Subtract in the order written: $f(p) - f(q)$."),
        ]),
        misconceptions: ["concept-misread", "sign-error"],
        params: { kind: "diff", name, f: [c, b, a], args: [p, q], val },
      };
    }
    if (difficulty === 4) {
      const a = rng.pick([2, 3, 4, -2, -3]);
      const b = rng.nonZero(8);
      const c = rng.nonZero(9);
      const s = rng.int(2, 6);
      const x = s * s - b;
      const val = a * s + c;
      const radTex = `${a === -1 ? "-" : a}\\sqrt{x ${b < 0 ? "-" : "+"} ${Math.abs(b)}}`;
      const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
      return {
        prompt: `Let $${name}(x) = ${radTex} ${c < 0 ? "-" : "+"} ${Math.abs(c)}$. Find $${name}(${x})$.`,
        answer,
        answerDisplay: `${val}`,
        hints: [`Substitute $x = ${x}$ and simplify inside the radical first: $${x} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${s * s}$.`, `$\\sqrt{${s * s}} = ${s}$. Then multiply by $${a}$ and add $${c}$.`],
        solution: [
          { text: `Substitute $x = ${x}$.`, math: `${name}(${x}) = ${a}\\sqrt{${x} ${b < 0 ? "-" : "+"} ${Math.abs(b)}} ${c < 0 ? "-" : "+"} ${Math.abs(c)}` },
          { text: "Simplify under the radical, then take the square root.", math: `= ${a}\\sqrt{${s * s}} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${a}(${s}) ${c < 0 ? "-" : "+"} ${Math.abs(c)}` },
          { text: "Multiply, then add.", math: `= ${val}` },
        ],
        distractors: safe(answer, [
          D(`${s + c}`, "order-of-operations", `Don't forget to multiply the square root by $${a}$.`),
          D(`${a * s - c}`, "sign-error", "Keep the sign of the constant outside the radical."),
          D(`${a * (s + c)}`, "order-of-operations", "Only the radical is multiplied by the coefficient; the constant is added afterwards."),
        ]),
        misconceptions: ["order-of-operations", "sign-error"],
        params: { kind: "sqrt", name, a, b, c, x, val },
      };
    }
    // Level 5: two functions, nested.
    const fa = rng.pick([1, -1, 2]);
    const fb = rng.nonZero(4);
    const fc = rng.nonZero(5);
    const gm = rng.nonZero(3, 2);
    const gb = rng.nonZero(4);
    const f = new Poly([fc, fb, fa]);
    const g = lin(gm, gb);
    const [i1, i2] = distinctInts(rng, 2, -3, 3);
    const i3 = rng.int(-2, 2);
    const val = f.evalFrac(i1!).mul(g.evalFrac(i2!)).sub(f.evalFrac(g.evalFrac(i3).toNumber())).toNumber();
    const gi3 = g.evalFrac(i3).toNumber();
    const swapped = f.evalFrac(i1!).mul(g.evalFrac(i2!)).sub(g.evalFrac(f.evalFrac(i3).toNumber())).toNumber();
    const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
    return {
      prompt: `Let $f(x) = ${f.toTex()}$ and $g(x) = ${g.toTex()}$.\n\nFind $f(${i1}) \\cdot g(${i2}) - f(g(${i3}))$.`,
      answer,
      answerDisplay: `${val}`,
      hints: [
        `Compute the three pieces separately: $f(${i1})$, $g(${i2})$ and the nested value $f(g(${i3}))$.`,
        `For $f(g(${i3}))$ work from the inside out: first $g(${i3}) = ${gi3}$, then evaluate $f(${gi3})$.`,
        `Multiply the first two outputs, then subtract the nested value.`,
      ],
      solution: [
        { text: `Evaluate $f(${i1})$ and $g(${i2})$.`, math: `f(${i1}) = ${f.evalFrac(i1!)},\\quad g(${i2}) = ${g.evalFrac(i2!)}` },
        { text: `Work inside-out for $f(g(${i3}))$.`, math: `g(${i3}) = ${gi3},\\quad f(${gi3}) = ${f.evalFrac(gi3)}` },
        { text: "Combine: product minus nested value.", math: `${par(f.evalFrac(i1!))}\\cdot ${par(g.evalFrac(i2!))} - ${par(f.evalFrac(gi3))} = ${val}` },
      ],
      distractors: safe(answer, [
        D(`${swapped}`, "concept-misread", "$f(g(x))$ means apply $g$ FIRST, then $f$ — not the other way around."),
        D(`${f.evalFrac(i1!).mul(g.evalFrac(i2!)).add(f.evalFrac(gi3)).toNumber()}`, "sign-error", "The nested value is subtracted."),
      ]),
      misconceptions: ["concept-misread", "sign-error"],
      params: { kind: "combo", f: [fc, fb, fa], g: [gb, gm], args: [i1, i2, i3], val },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; f?: number[]; g?: number[]; args?: number[]; a?: number; b?: number; c?: number; x?: number; val: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    let expect = NaN;
    if (p.kind === "poly") expect = evalCoef(p.f!, p.args![0]!);
    else if (p.kind === "diff") expect = evalCoef(p.f!, p.args![0]!) - evalCoef(p.f!, p.args![1]!);
    else if (p.kind === "sqrt") expect = p.a! * Math.sqrt(p.x! + p.b!) + p.c!;
    else expect = evalCoef(p.f!, p.args![0]!) * evalCoef(p.g!, p.args![1]!) - evalCoef(p.f!, evalCoef(p.g!, p.args![2]!));
    return Math.abs(expect - q.answer.value) < 1e-9 ? [] : [`expected ${expect}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

export const fnExpression: QuestionTemplate = {
  id: `${FN}.expression`,
  skillId: FN,
  title: "Evaluate a function at an expression",
  difficulties: [3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    if (difficulty === 5) {
      // Difference quotient of a quadratic: [f(x+h) - f(x)]/h = 2ax + ah + b.
      const a = rng.pick([1, 2, 3, -1, -2]);
      const b = rng.nonZero(6);
      const c = rng.nonZero(8);
      const f = new Poly([c, b, a]);
      const exprPlain = `${P(2 * a)}*x+${P(a)}*h+${P(b)}`;
      const exprTex = `${term(2 * a, "x", 1, true)}${term(a, "h", 1, false)}${term(b, "", 0, false)}`;
      const answer: AnswerSpec = { kind: "expression", expr: exprPlain, variables: ["x", "h"], mustBeDefinedAt: [0] };
      return {
        prompt: `Let $f(x) = ${f.toTex()}$. Simplify the difference quotient\n\n$$\\frac{f(x + h) - f(x)}{h}, \\quad h \\neq 0.$$\n\nYour final answer should have no $h$ in the denominator.`,
        answer,
        answerDisplay: exprTex,
        inputHint: "An expression in x and h, e.g. 4x + 2h - 3",
        hints: [
          `First expand $f(x + h) = ${co(a)}(x + h)^2 ${b < 0 ? "-" : "+"} ${mag(b)}(x + h) ${c < 0 ? "-" : "+"} ${Math.abs(c)}$. Remember $(x + h)^2 = x^2 + 2xh + h^2$.`,
          "Subtract $f(x)$: the terms without $h$ cancel, leaving a multiple of $h$ in every term.",
          "Factor $h$ out of the numerator and cancel it with the denominator.",
        ],
        solution: [
          { text: "Expand $f(x + h)$.", math: `f(x+h) = ${expandTex(a, b, c)}` },
          { text: "Subtract $f(x)$; everything without an $h$ cancels.", math: `f(x+h) - f(x) = ${term(2 * a, "x", 1, true)}h${term(a, "h", 2, false)}${term(b, "h", 1, false)}` },
          { text: "Divide every term by $h$.", math: `\\frac{f(x+h) - f(x)}{h} = ${exprTex}` },
        ],
        distractors: safe(answer, [
          D(`${P(a)}*h+${P(b)}`, "distribution", "$(x + h)^2$ is NOT $x^2 + h^2$. There is a middle term $2xh$."),
          D(`${P(2 * a)}*x*h+${P(a)}*h^2+${P(b)}*h`, "fraction-arithmetic", "You still need to divide every term by $h$."),
          D(`${P(2 * a)}*x+${P(b)}`, "distribution", "Don't lose the $h$ term: $a(x+h)^2$ expands to $ax^2 + 2axh + ah^2$."),
        ]),
        misconceptions: ["distribution", "fraction-arithmetic"],
        params: { a, b, c, mode: "dq" },
      };
    }
    // Levels 3-4: f(g(x)) expanded.
    const a = difficulty === 3 ? 1 : rng.pick([2, 3, -1, -2]);
    const b = rng.nonZero(6);
    const c = rng.nonZero(8);
    const f = new Poly([c, b, a]);
    const k = difficulty === 3 ? 1 : rng.pick([2, 3, -1, -2]);
    const j = rng.nonZero(difficulty === 3 ? 4 : 5);
    const g = lin(k, j);
    const result = compose(f, g);
    const gTex = linearTex(k, j);
    const answer: AnswerSpec = { kind: "expression", expr: polyPlain(result.high()), variables: ["x"], form: "expanded" };
    const wrongDist = new Poly([j * j * a + b * j + c, b * k, a * k * k]); // (kx+j)^2 -> k^2x^2 + j^2
    const wrongAdd = f.add(new Poly([j]));
    return {
      prompt: `Let $f(x) = ${f.toTex()}$. Find $f(${gTex})$ and write it in standard form (expanded, like terms combined).`,
      answer,
      answerDisplay: `f(${gTex}) = ${result.toTex()}`,
      inputHint: "Expand completely, e.g. 2x^2 - 3x + 5",
      hints: [
        `Replace every $x$ in $f$ with the whole expression $(${gTex})$ — keep it in parentheses.`,
        `$f(${gTex}) = ${subTex([a, b, c], 0, `\\left(${gTex}\\right)`)}$. Square the binomial carefully: $(p + q)^2 = p^2 + 2pq + q^2$.`,
        "Distribute, then combine like terms.",
      ],
      solution: [
        { text: "Substitute the expression for $x$, using parentheses.", math: `f(${gTex}) = ${subTex([a, b, c], 0, `\\left(${gTex}\\right)`)}` },
        { text: "Expand the square and distribute.", math: `= ${co(a)}\\left(${new Poly([j * j, 2 * k * j, k * k]).toTex()}\\right) ${b < 0 ? "-" : "+"} ${mag(b)}\\left(${gTex}\\right) ${c < 0 ? "-" : "+"} ${Math.abs(c)}` },
        { text: "Combine like terms.", math: result.toTex() },
      ],
      distractors: safe(answer, [
        D(polyPlain(wrongDist.high()), "distribution", "$(kx + j)^2$ is not $k^2x^2 + j^2$ — there is a middle term $2kjx$."),
        D(polyPlain(wrongAdd.high()), "concept-misread", "$f(x + j)$ replaces $x$ INSIDE the function; it is not $f(x) + j$."),
        D(polyPlain(f.mul(g).high()), "concept-misread", "$f(g)$ means substitute, not multiply."),
      ]),
      misconceptions: ["distribution", "concept-misread"],
      params: { a, b, c, k, j, mode: "compose" },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number; k?: number; j?: number; mode: string };
    if (q.answer.kind !== "expression") return ["not expression"];
    const f = (x: number) => p.a * x * x + p.b * x + p.c;
    const out: string[] = [];
    for (const x of [-2, 0.5, 3]) {
      if (p.mode === "compose") {
        if (Math.abs(ev(q.answer.expr, { x }) - f(p.k! * x + p.j!)) > 1e-8) out.push(`f(g(${x})) mismatch`);
      } else {
        const h = 0.37;
        if (Math.abs(ev(q.answer.expr, { x, h }) - (f(x + h) - f(x)) / h) > 1e-8) out.push(`difference quotient mismatch at x=${x}`);
      }
    }
    return out;
  },
};

function expandTex(a: number, b: number, c: number): string {
  // a(x+h)^2 + b(x+h) + c expanded in x and h.
  const parts = [term(a, "x", 2, true), term(2 * a, "x", 1, false) ? `${term(2 * a, "x", 1, false)}h` : "", term(a, "h", 2, false), term(b, "x", 1, false), term(b, "h", 1, false), term(c, "", 0, false)];
  return parts.join("");
}

/* ------------------------------------------------------------------ */

/** Indefinite article for a number read aloud: "an 8-hour", "an 11-mile", "a 5-hour". */
const aN = (n: number): string => (/^(8|11|18)/.test(String(n)) ? "an" : "a");

interface LinCtx {
  fn: string;
  v: string;
  subj: (rate: number, fixed: number) => string;
  inLabel: string;
  outLabel: string;
  askVal: (t: number) => string;
  askIn: (v: number) => string;
  money: boolean;
}

const LIN_CTX: LinCtx[] = [
  {
    fn: "C",
    v: "t",
    subj: (r, f) => `The cost, in dollars, of renting a kayak for $t$ hours is $C(t) = ${r}t + ${f}$.`,
    inLabel: "hours",
    outLabel: "dollars",
    askVal: (t) => `Find $C(${t})$, the cost of ${aN(t)} ${t}-hour rental.`,
    askIn: (v) => `For how many hours can you rent a kayak if the cost is \\$${v}? (Solve $C(t) = ${v}$.)`,
    money: true,
  },
  {
    fn: "T",
    v: "m",
    subj: (r, f) => `A taxi ride of $m$ miles costs $T(m) = ${r}m + ${f}$ dollars.`,
    inLabel: "miles",
    outLabel: "dollars",
    askVal: (t) => `Find $T(${t})$, the cost of ${aN(t)} ${t}-mile ride.`,
    askIn: (v) => `How many miles can you ride for \\$${v}? (Solve $T(m) = ${v}$.)`,
    money: true,
  },
  {
    fn: "N",
    v: "m",
    subj: (r, f) => `A streaming service has $N(m) = ${r}m + ${f}$ thousand subscribers $m$ months after launch.`,
    inLabel: "months",
    outLabel: "thousand subscribers",
    askVal: (t) => `Find $N(${t})$, the number of thousands of subscribers after ${t} months.`,
    askIn: (v) => `After how many months are there ${v} thousand subscribers? (Solve $N(m) = ${v}$.)`,
    money: false,
  },
];

export const fnContext: QuestionTemplate = {
  id: `${FN}.in-context`,
  skillId: FN,
  title: "Function notation in context",
  difficulties: [2, 3, 4],
  formats: ["word-problem", "numeric"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    if (difficulty <= 3) {
      const ctx = rng.pick(LIN_CTX);
      const rate = rng.int(2, 9);
      const fixed = rng.int(2, 15);
      const t = rng.int(3, 12);
      const v = rate * t + fixed;
      const evaluate = difficulty === 2;
      const ans = evaluate ? v : t;
      const answer: AnswerSpec = { kind: "numeric", value: ans, exact: `${ans}` };
      return {
        prompt: `${ctx.subj(rate, fixed)}\n\n${evaluate ? ctx.askVal(t) : ctx.askIn(v)}`,
        answer,
        answerDisplay: `${ans}`,
        hints: evaluate
          ? [`Replace the input variable with $${t}$.`, `$${ctx.fn}(${t}) = ${rate}(${t}) + ${fixed}$.`]
          : [`Set the function equal to ${v} and solve for the input.`, `$${rate}${ctx.v} + ${fixed} = ${v}$. Subtract ${fixed} from both sides, then divide by ${rate}.`],
        solution: evaluate
          ? [
              { text: `Substitute ${t} for the input.`, math: `${ctx.fn}(${t}) = ${rate}(${t}) + ${fixed}` },
              { text: "Multiply, then add.", math: `= ${rate * t} + ${fixed} = ${v}` },
            ]
          : [
              { text: `Set the function equal to the given output: $${ctx.fn}(${ctx.v}) = ${v}$.`, math: `${rate}${ctx.v} + ${fixed} = ${v}` },
              { text: `Subtract ${fixed}.`, math: `${rate}${ctx.v} = ${v - fixed}` },
              { text: `Divide by ${rate}.`, math: `${ctx.v} = ${t}` },
            ],
        distractors: safe(answer, evaluate
          ? [D(`${rate + t + fixed}`, "order-of-operations", "The rate multiplies the input; it is not added."), D(`${t}`, "concept-misread", "That is the input. The question asks for the output of the function.")]
          : [D(`${v}`, "concept-misread", "That is the output you were given; the question asks for the input."), D(`${(v - fixed) * rate}`, "inverse-procedure", "To undo multiplying by the rate, DIVIDE by it.")]),
        misconceptions: ["concept-misread"],
        params: { kind: "lin", rate, fixed, t, v, evaluate },
      };
    }
    // Level 4: average rate of change of a quadratic model.
    let v0 = 32;
    let h0 = 4;
    // The ball must still be in the air (height >= 0) at both sampled times, so every height is physically meaningful.
    const h = (t: number) => -16 * t * t + v0 * t + h0;
    do {
      v0 = rng.pick([24, 32, 40, 48, 56, 64]);
      h0 = rng.int(2, 12) * 2;
    } while (h(2) < 0);
    let t1 = 0;
    let t2 = 2;
    for (let i = 0; i < 200; i++) {
      t1 = rng.int(0, 1);
      t2 = t1 + rng.int(2, 3);
      if (h(t1) >= 0 && h(t2) >= 0) break;
    }
    if (h(t1) < 0 || h(t2) < 0) {
      t1 = 0;
      t2 = 2;
    }
    const rate = (h(t2) - h(t1)) / (t2 - t1);
    const answer: AnswerSpec = { kind: "numeric", value: rate, exact: `${rate}` };
    return {
      prompt: `A ball is thrown upward. Its height in feet after $t$ seconds is $h(t) = -16t^2 + ${v0}t + ${h0}$.\n\nFind the average rate of change of the height from $t = ${t1}$ to $t = ${t2}$, in feet per second.`,
      answer,
      answerDisplay: `${rate}`,
      hints: ["Average rate of change is $\\dfrac{h(t_2) - h(t_1)}{t_2 - t_1}$.", `Find $h(${t1})$ and $h(${t2})$ first.`],
      solution: [
        { text: `Evaluate the height at each time.`, math: `h(${t1}) = ${h(t1)},\\quad h(${t2}) = ${h(t2)}` },
        { text: "Divide the change in height by the change in time.", math: `\\frac{${h(t2)} - ${h(t1) < 0 ? `(${h(t1)})` : h(t1)}}{${t2} - ${t1}} = ${rate}` },
      ],
      distractors: safe(answer, [
        D(`${h(t2) - h(t1)}`, "concept-misread", "That is the total change in height. A RATE divides by the change in time."),
        D(`${(h(t2) + h(t1)) / 2}`, "concept-misread", "Average rate of change is not the average of the heights."),
      ]),
      misconceptions: ["concept-misread"],
      params: { kind: "arc", v0, h0, t1, t2, rate },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; rate: number; fixed: number; t: number; v: number; evaluate: boolean; v0?: number; h0?: number; t1?: number; t2?: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    if (p.kind === "lin") {
      const f = (t: number) => p.rate * t + p.fixed;
      return p.evaluate ? (f(p.t) === q.answer.value ? [] : ["value mismatch"]) : f(q.answer.value) === p.v ? [] : ["input does not give output"];
    }
    const h = (t: number) => -16 * t * t + p.v0! * t + p.h0!;
    const out: string[] = [];
    if (Math.abs((h(p.t2!) - h(p.t1!)) / (p.t2! - p.t1!) - q.answer.value) > 1e-9) out.push("rate mismatch");
    if (h(p.t1!) < 0 || h(p.t2!) < 0) out.push("ball is below ground at a sampled time");
    return out;
  },
};

/* ------------------------------------------------------------------ */
/* Is it a function?                                                   */
/* ------------------------------------------------------------------ */

const yn = (isFn: boolean): string => (isFn ? "\\text{Yes, it is a function}" : "\\text{No, it is not a function}");

export const ftRelation: QuestionTemplate = {
  id: `${FT}.relation`,
  skillId: FT,
  title: "Function or not? Pairs, tables, mappings and equations",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "graph-interpretation"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    if (difficulty === 3) {
      const c = rng.int(1, 6);
      const items: { tex: string; fn: boolean; why: string; wrongs: Opt[] }[] = [
        {
          tex: `y = x^2 - ${c}`,
          fn: true,
          why: "each $x$ gives exactly one $y$ (squaring and subtracting give one result)",
          wrongs: [{ label: "No, because $x = 2$ and $x = -2$ give the same $y$.", misconception: "concept-misread", feedback: "Two inputs may share an output. A function only forbids one input having TWO outputs." }, { label: "No, because the graph is not a straight line.", misconception: "concept-misread", feedback: "Functions can be curved. Linear functions are just one type." }],
        },
        {
          tex: `x = y^2 + ${c}`,
          fn: false,
          why: `the input $x = ${c + 4}$ gives both $y = 2$ and $y = -2$`,
          wrongs: [{ label: "Yes, because each $y$-value gives exactly one $x$-value.", misconception: "concept-misread", feedback: "A function needs each INPUT ($x$) to have one output. Test $x = " + (c + 4) + "$: $y^2 = 4$ gives $y = \\pm 2$." }, { label: "Yes, because it contains a squared term.", misconception: "concept-misread", feedback: "Squares do not guarantee a function; here $y$ is squared, so one $x$ has two $y$ values." }],
        },
        {
          tex: `x^2 + y^2 = ${25}`,
          fn: false,
          why: "the input $x = 3$ gives both $y = 4$ and $y = -4$",
          wrongs: [{ label: "Yes, because it is a circle and circles are smooth.", misconception: "concept-misread", feedback: "Use the vertical line test: $x = 3$ hits the circle twice." }, { label: "Yes, because every $x$ between $-5$ and $5$ has a $y$-value.", misconception: "concept-misread", feedback: "Having a $y$-value is not enough — each $x$ must have exactly ONE." }],
        },
        {
          tex: `y = |x - ${c}|`,
          fn: true,
          why: "each $x$ gives exactly one absolute value",
          wrongs: [{ label: `No, because $x = ${c + 1}$ and $x = ${c - 1}$ give the same $y$.`, misconception: "concept-misread", feedback: "Different inputs may share an output. That does not break the function rule." }, { label: "No, because absolute value changes the sign.", misconception: "concept-misread", feedback: "Absolute value returns ONE non-negative output for each input." }],
        },
        {
          tex: `x = ${c}`,
          fn: false,
          why: `the single input $x = ${c}$ is paired with every $y$-value`,
          wrongs: [{ label: "Yes, because it is a straight line.", misconception: "concept-misread", feedback: "A vertical line fails the vertical line test: one $x$ with infinitely many $y$-values." }, { label: "Yes, because it has a slope.", misconception: "concept-misread", feedback: "A vertical line has an undefined slope, and it is not a function." }],
        },
        {
          tex: `y = ${c}`,
          fn: true,
          why: `every input $x$ has the same single output ${c}`,
          wrongs: [{ label: "No, because every input gives the same output.", misconception: "concept-misread", feedback: "That is allowed — it is a constant function. Each $x$ still has exactly one $y$." }, { label: "No, because there is no $x$ in the equation.", misconception: "concept-misread", feedback: "A constant function ignores $x$ but is still a function." }],
        },
        {
          tex: `|y| = x`,
          fn: false,
          why: "the input $x = 3$ gives both $y = 3$ and $y = -3$",
          wrongs: [{ label: "Yes, because absolute value always gives one answer.", misconception: "concept-misread", feedback: "$|y| = 3$ means $y = 3$ OR $y = -3$ — two outputs for $x = 3$." }, { label: "Yes, because $y$ is never negative.", misconception: "concept-misread", feedback: "$|y| = x$ allows $y$ to be negative or positive." }],
        },
      ];
      const it = rng.pick(items);
      const correct: Opt = { label: it.fn ? `Yes: ${it.why}.` : `No: ${it.why}.` };
      const answer = choiceSpec(rng, correct, it.wrongs);
      return {
        prompt: `Is the relation $${it.tex}$ a function of $x$?`,
        answer,
        answerDisplay: yn(it.fn),
        hints: ["A function gives exactly ONE output for each input $x$.", "Pick a value of $x$ and check how many $y$-values it produces."],
        solution: [
          { text: "Test whether one input can produce more than one output.", math: it.tex },
          { text: it.fn ? `It is a function: ${it.why}.` : `It is NOT a function: ${it.why}.`, math: yn(it.fn) },
        ],
        misconceptions: ["concept-misread"],
        params: { kind: "equation", tex: it.tex, fn: it.fn },
      };
    }
    const isFn = rng.chance(0.5);
    const xs = distinctInts(rng, 4, -6, 8);
    let ys = distinctInts(rng, 4, -5, 9);
    let repeatedY: number | null = null;
    if (isFn && difficulty >= 2) {
      ys = [...ys];
      ys[1] = ys[0]!;
      repeatedY = ys[0]!;
    }
    let pairs: [number, number][] = xs.map((x, i) => [x, ys[i]!]);
    let dupX = 0;
    let y1 = 0;
    let y2 = 0;
    if (!isFn) {
      const d = rng.int(0, 3);
      dupX = xs[d]!;
      y1 = ys[d]!;
      y2 = rng.intExcept(-6, 10, ys);
      y2 = y2 === y1 ? y1 + 11 : y2;
      pairs = [...pairs, [dupX, y2]];
    }
    pairs = rng.shuffle(pairs);
    const rep = difficulty === 1 ? rng.pick(["pairs", "table"]) : rng.pick(["pairs", "table", "mapping"]);
    let diagram: Diagram | undefined;
    let prompt: string;
    if (rep === "pairs") {
      prompt = `Is the relation $\\{${pairs.map(([x, y]) => `(${x}, ${y})`).join(", ")}\\}$ a function?`;
    } else if (rep === "table") {
      prompt = "Does the table represent $y$ as a function of $x$?";
      diagram = { type: "table", headers: ["$x$", "$y$"], rows: pairs.map(([x, y]) => [`$${x}$`, `$${y}$`]) };
    } else {
      prompt = "Does the mapping diagram represent a function from the inputs (left) to the outputs (right)?";
      const dom = [...new Set(pairs.map((p) => p[0]))].sort((a, b) => a - b);
      const ran = [...new Set(pairs.map((p) => p[1]))].sort((a, b) => a - b);
      diagram = { type: "mapping", domain: dom.map(String), range: ran.map(String), arrows: pairs.map(([x, y]) => [dom.indexOf(x), ran.indexOf(y)] as [number, number]) };
    }
    const correct: Opt = isFn
      ? { label: "Yes: every input has exactly one output." }
      : { label: `No: the input $${dupX}$ is paired with both $${y1}$ and $${y2}$.` };
    const wrongs: Opt[] = isFn
      ? [
          ...(repeatedY !== null ? [{ label: `No: the output $${repeatedY}$ is used more than once.`, misconception: "concept-misread" as const, feedback: "Two different inputs may share an output. A function only requires each INPUT to have one output." }] : []),
          { label: "No: the $x$-values are not in order.", misconception: "concept-misread" as const, feedback: "The order of the pairs does not matter." },
          { label: "No: the points do not lie on a line.", misconception: "concept-misread" as const, feedback: "A function does not have to be linear." },
        ]
      : [
          { label: "Yes: every input has an output.", misconception: "concept-misread" as const, feedback: `Not quite: the input $${dupX}$ has TWO different outputs.` },
          { label: "Yes: no output is repeated.", misconception: "concept-misread" as const, feedback: "Repeated OUTPUTS are fine. What matters is whether an INPUT repeats with different outputs." },
        ];
    return {
      prompt,
      diagram,
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: yn(isFn),
      hints: ["A function assigns exactly one output to each input.", "Look for an $x$-value (input) that appears more than once with different $y$-values."],
      solution: [
        { text: "Check each input ($x$-value) for repeats.", math: `x\\text{-values: } ${[...pairs.map((p) => p[0])].sort((a, b) => a - b).join(",\\; ")}` },
        { text: isFn ? "No input has two different outputs, so it is a function." : `The input ${dupX} appears with outputs ${y1} and ${y2}, so it is not a function.`, math: yn(isFn) },
      ],
      misconceptions: ["concept-misread"],
      params: { kind: "pairs", pairs, fn: isFn },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; pairs?: [number, number][]; fn: boolean };
    if (p.kind !== "pairs") return [];
    const map = new Map<number, number>();
    let fn = true;
    for (const [x, y] of p.pairs!) {
      if (map.has(x) && map.get(x) !== y) fn = false;
      map.set(x, y);
    }
    return fn === p.fn ? [] : ["function flag inconsistent with the pairs"];
  },
};

/* ------------------------------------------------------------------ */

interface GraphItem {
  name: string;
  curves: GraphCurve[];
  fn: boolean;
  why: string;
}

function graphItem(rng: Rng, hard: boolean): GraphItem {
  const h = rng.int(-3, 3);
  const k = rng.int(-3, 3);
  const kinds = hard ? ["jump", "overlap", "circle", "parabola", "sideways", "abs"] : ["parabola", "abs", "sqrt", "line", "circle", "sideways", "vertical", "ellipse"];
  const kind = rng.pick(kinds);
  switch (kind) {
    case "parabola": {
      const a = rng.pick([1, -1, 2, -1]);
      return { name: "parabola", curves: [{ kind: "fn", expr: vertexPlain(a, h, k) }], fn: true, why: "every vertical line crosses the parabola at most once" };
    }
    case "abs":
      return { name: "abs", curves: [{ kind: "fn", expr: `${rng.pick([1, -1, 2])}*abs(x-${P(h)})+${P(k)}` }], fn: true, why: "every vertical line crosses the V-shape at most once" };
    case "sqrt":
      return { name: "sqrt", curves: [{ kind: "fn", expr: `sqrt(x-${P(h)})+${P(k)}`, domain: [h, 8] }], fn: true, why: "every vertical line crosses the curve at most once" };
    case "line": {
      const m = rng.pick([-2, -1, 1, 2]);
      return { name: "line", curves: [{ kind: "fn", expr: `${m}*x+${P(k)}` }], fn: true, why: "every vertical line crosses a non-vertical line once" };
    }
    case "circle": {
      const r = rng.int(2, 3);
      return {
        name: "circle",
        curves: [{ kind: "parametric", x: `${h}+${r}*cos(t)`, y: `${k}+${r}*sin(t)`, t: [0, 6.2832] }],
        fn: false,
        why: `the vertical line $x = ${h}$ crosses the circle at $(${h}, ${k + r})$ and $(${h}, ${k - r})$`,
      };
    }
    case "ellipse":
      return {
        name: "ellipse",
        curves: [{ kind: "parametric", x: `${h}+4*cos(t)`, y: `${k}+2*sin(t)`, t: [0, 6.2832] }],
        fn: false,
        why: `the vertical line $x = ${h}$ crosses the ellipse at $(${h}, ${k + 2})$ and $(${h}, ${k - 2})$`,
      };
    case "sideways": {
      const s = rng.pick([1, -1]);
      return {
        name: "sideways",
        curves: [{ kind: "parametric", x: `${h}+${s}*t^2`, y: "t", t: [-3, 3] }],
        fn: false,
        why: `the vertical line $x = ${h + 4 * s}$ crosses the curve at $(${h + 4 * s}, 2)$ and $(${h + 4 * s}, -2)$`,
      };
    }
    case "vertical":
      return { name: "vertical", curves: [{ kind: "segment", from: [h, -6], to: [h, 6] }], fn: false, why: `the vertical line $x = ${h}$ lies right on the graph, so one input has many outputs` };
    case "jump": {
      const c = rng.int(-2, 2);
      const l = rng.int(-4, 4);
      const r = l + rng.nonZero(3);
      return {
        name: "jump",
        curves: [{ kind: "piecewise", pieces: [{ expr: `${l}`, domain: [-6, c], rightClosed: false }, { expr: `${r}`, domain: [c, 6], leftClosed: true }] }],
        fn: true,
        why: `at $x = ${c}$ only the filled point counts, so each $x$ still has one $y$ (the open circle is not on the graph)`,
      };
    }
    default: {
      // overlap: both endpoints filled at the same x
      const c = rng.int(-2, 2);
      const l = rng.int(-4, 4);
      const r = l + rng.nonZero(3);
      return {
        name: "overlap",
        curves: [{ kind: "piecewise", pieces: [{ expr: `${l}`, domain: [-6, c], rightClosed: true }, { expr: `${r}`, domain: [c, 6], leftClosed: true }] }],
        fn: false,
        why: `at $x = ${c}$ both endpoints are filled in, at $y = ${l}$ and $y = ${r}$`,
      };
    }
  }
}

export const ftGraph: QuestionTemplate = {
  id: `${FT}.graph`,
  skillId: FT,
  title: "Vertical line test on a graph",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice", "graph-interpretation"],
  calculator: "none",
  seconds: 50,
  generate({ rng, difficulty }) {
    const g = graphItem(rng, difficulty === 4);
    const correct: Opt = g.fn ? { label: `Yes: it passes the vertical line test, since ${g.why}.` } : { label: `No: it fails the vertical line test, since ${g.why}.` };
    const wrongs: Opt[] = g.fn
      ? [
          { label: "No: some $y$-values are used by more than one $x$-value.", misconception: "concept-misread", feedback: "That describes a repeated OUTPUT, which is allowed. The vertical line test checks repeated INPUTS." },
          { label: "No: the graph is not a straight line.", misconception: "concept-misread", feedback: "A function can curve. Use the vertical line test." },
          { label: "No: the graph does not pass through the origin.", misconception: "concept-misread", feedback: "Passing through the origin has nothing to do with being a function." },
        ]
      : [
          { label: "Yes: the graph is a smooth connected shape.", misconception: "concept-misread", feedback: "Smoothness is irrelevant. Some vertical line touches the graph more than once." },
          { label: "Yes: every $x$-value in the domain has a $y$-value.", misconception: "concept-misread", feedback: "It must have exactly ONE $y$-value for each $x$." },
          { label: "Yes: it passes the horizontal line test.", misconception: "concept-misread", feedback: "The horizontal line test is about inverses. Functions are tested with VERTICAL lines." },
        ];
    return {
      prompt: "Does this graph represent $y$ as a function of $x$?",
      diagram: { type: "graph", x: [-8, 8], y: [-8, 8], curves: g.curves, caption: "Use the vertical line test." },
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: yn(g.fn),
      hints: ["Imagine sliding a vertical line across the graph from left to right.", "If any vertical line touches the graph in more than one point, it is NOT a function."],
      solution: [
        { text: "Apply the vertical line test.", math: "\\text{each vertical line must hit the graph at most once}" },
        { text: g.fn ? `The test passes: ${g.why}.` : `The test fails: ${g.why}.`, math: yn(g.fn) },
      ],
      misconceptions: ["concept-misread"],
      params: { kind: g.name, fn: g.fn },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; fn: boolean };
    const nonFn = ["circle", "ellipse", "sideways", "vertical", "overlap"];
    return nonFn.includes(p.kind) === !p.fn ? [] : ["function flag inconsistent with graph kind"];
  },
};

/* ------------------------------------------------------------------ */

export const ftSelectAll: QuestionTemplate = {
  id: `${FT}.select-all`,
  skillId: FT,
  title: "Which relations are functions?",
  difficulties: [3, 4, 5],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 90,
  generate({ rng }) {
    const c = rng.int(1, 6);
    const h = rng.int(1, 5);
    const r = rng.pick([5, 10, 13]);
    const [x1, x2, x3, y1, y2] = [...distinctInts(rng, 3, -5, 6), ...distinctInts(rng, 2, -4, 8)] as [number, number, number, number, number];
    const fnPool = [
      { label: `$y = x^2 + ${c}$`, why: "" },
      { label: `$y = |x - ${h}|$`, why: "" },
      { label: `$y = \\sqrt{x + ${h}}$`, why: "" },
      { label: `$y = ${c}$`, why: "" },
      { label: `$y = (x - ${h})^3$`, why: "" },
      { label: `$\\{(${x1}, ${y1}), (${x2}, ${y1}), (${x3}, ${y2})\\}$`, why: "" },
    ];
    const nonPool = [
      { label: `$x = y^2 + ${c}$`, why: `$x = ${c + 4}$ gives $y = 2$ and $y = -2$.` },
      { label: `$x^2 + y^2 = ${r * r}$`, why: `$x = 0$ gives $y = ${r}$ and $y = -${r}$.` },
      { label: `$x = ${h}$`, why: `The one input $x = ${h}$ is paired with every $y$.` },
      { label: `$|y| = x + ${c}$`, why: `$x = ${3 - c}$ gives $y = 3$ and $y = -3$.` },
      { label: `$\\{(${x1}, ${y1}), (${x1}, ${y2}), (${x2}, ${y1})\\}$`, why: `The input $${x1}$ is paired with both $${y1}$ and $${y2}$.` },
      { label: `$y = \\pm\\sqrt{x}$`, why: "$x = 4$ gives $y = 2$ and $y = -2$." },
    ];
    const nFn = rng.pick([2, 3]);
    const chosenFn = rng.sample(fnPool, nFn);
    const chosenNon = rng.sample(nonPool, 5 - nFn);
    const all = rng.shuffle([...chosenFn.map((x) => ({ ...x, fn: true })), ...chosenNon.map((x) => ({ ...x, fn: false }))]);
    const options: ChoiceOption[] = all.map((o, i) => ({
      id: String.fromCharCode(97 + i),
      label: `Relation ${String.fromCharCode(65 + i)}`,
      ...(o.fn ? {} : { misconception: "concept-misread" as const, feedback: `Not a function: ${o.why}` }),
    }));
    const correct = all.flatMap((o, i) => (o.fn ? [String.fromCharCode(97 + i)] : []));
    return {
      prompt: `Five relations are listed below. Select ALL of the relations that are functions of $x$.\n\n${all.map((o, i) => `- **${String.fromCharCode(65 + i)}.** ${o.label}`).join("\n")}`,
      answer: { kind: "multi", options, correct },
      answerDisplay: `\\text{${correct.map((c) => c.toUpperCase()).join(", ")}}`,
      hints: ["For each relation, ask: can one $x$-value produce two different $y$-values?", "Rewrite each equation to see what $y$ is when $x$ is a specific number. Squared or absolute-value $y$ is a warning sign."],
      solution: all.map((o, i) => ({ text: o.fn ? `${String.fromCharCode(65 + i)}. ${o.label} is a function.` : `${String.fromCharCode(65 + i)}. ${o.label} is NOT a function. ${o.why}` })),
      misconceptions: ["concept-misread"],
      params: { n: all.length, fns: all.filter((o) => o.fn).length },
    };
  },
  verify(q) {
    if (q.answer.kind !== "multi") return ["not multi"];
    const p = q.params as { fns: number };
    return q.answer.correct.length === p.fns && p.fns >= 2 ? [] : ["correct count mismatch"];
  },
};

export const FUNCTION_NOTATION = [fnEvaluate, fnExpression, fnContext];
export const FUNCTION_TEST = [ftRelation, ftGraph, ftSelectAll];
