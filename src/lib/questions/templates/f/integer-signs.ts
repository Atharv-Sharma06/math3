/** f.integer-signs — signed arithmetic and order of operations. */
import type { AnswerSpec, QuestionTemplate } from "../../types";
import { D, choiceSpec, close, safe, type Opt } from "../u1/util";

const S = "f.integer-signs";

/** (-3) when negative, 3 otherwise. */
const wrap = (n: number): string => (n < 0 ? `(${n})` : `${n}`);

export const isArithmetic: QuestionTemplate = {
  id: `${S}.arithmetic`,
  skillId: S,
  title: "Signed number arithmetic",
  difficulties: [1, 2, 3],
  formats: ["numeric"],
  calculator: "none",
  seconds: 45,
  generate({ rng, difficulty }) {
    if (difficulty === 1) {
      let a = 0, b = 0, c = 0, op1 = "+", op2 = "+", v1 = 0, val = 0;
      do {
        a = rng.nonZero(12);
        b = rng.nonZero(12);
        c = rng.nonZero(12);
        op1 = rng.pick(["+", "-"]);
        op2 = rng.pick(["+", "-"]);
        v1 = op1 === "+" ? a + b : a - b;
        val = op2 === "+" ? v1 + c : v1 - c;
      } while (val === 0 || (b > 0 && c > 0));
      // Classic slip: "minus a negative" treated as plain subtraction (sign ignored).
      const slip1 = op1 === "+" ? a + b : a - Math.abs(b);
      const slip = op2 === "+" ? slip1 + c : slip1 - Math.abs(c);
      const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
      return {
        prompt: `Evaluate: $${a} ${op1} ${wrap(b)} ${op2} ${wrap(c)}$`,
        answer,
        answerDisplay: `${val}`,
        hints: ["Subtracting a negative number is the same as adding its opposite: $a - (-b) = a + b$.", "Work from left to right, one operation at a time."],
        solution: [
          { text: "Rewrite each subtraction as adding the opposite.", math: `${a} ${op1 === "+" ? "+" : "+"} ${op1 === "+" ? wrap(b) : wrap(-b)} ${op2 === "+" ? "+" : "+"} ${op2 === "+" ? wrap(c) : wrap(-c)}` },
          { text: "Add from left to right.", math: `${v1} ${op2 === "+" ? "+" : "-"} ${wrap(c)} = ${val}` },
        ],
        distractors: safe(answer, [
          D(`${slip}`, "sign-error", "Subtracting a NEGATIVE number moves you up: $a - (-b) = a + b$."),
          D(`${-val}`, "sign-error", "Check the sign of your final answer."),
        ]),
        misconceptions: ["sign-error"],
        params: { kind: "chain", a, b, c, op1, op2, val },
      };
    }
    if (difficulty === 2) {
      const c = rng.nonZero(9, 2);
      const k = rng.nonZero(9, 2);
      const b = rng.nonZero(9, 2);
      const a = c * k;
      const val = k * b;
      const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
      return {
        prompt: `Evaluate: $${wrap(a)} \\cdot ${wrap(b)} \\div ${wrap(c)}$`,
        answer,
        answerDisplay: `${val}`,
        hints: ["Same signs give a positive result; different signs give a negative result.", "Multiply and divide from left to right. Decide the sign first, then compute the size."],
        solution: [
          { text: "Multiply first.", math: `${wrap(a)} \\cdot ${wrap(b)} = ${a * b}` },
          { text: "Then divide, keeping track of the sign.", math: `${a * b} \\div ${wrap(c)} = ${val}` },
        ],
        distractors: safe(answer, [D(`${-val}`, "sign-error", "Count the negative factors: an even number of negatives gives a positive result."), D(`${a * b * c}`, "order-of-operations", "The last operation is DIVISION by $" + c + "$, not another multiplication.")]),
        misconceptions: ["sign-error"],
        params: { kind: "muldiv", a, b, c, val },
      };
    }
    // Level 3: powers and parentheses.
    const shape = rng.pick(["A", "B"]);
    if (shape === "A") {
      const n = rng.int(2, 7);
      const m = rng.nonZero(5, 2);
      const q = rng.nonZero(5, 2);
      const val = -(n * n) + m * q * q;
      const trap = n * n + m * q * q;
      const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
      return {
        prompt: `Evaluate: $-${n}^{2} + ${wrap(m)}\\cdot(${q})^{2}$`,
        answer,
        answerDisplay: `${val}`,
        hints: ["Exponents come first, but only apply to what is directly beneath them: $-3^2$ means $-(3^2)$, while $(-3)^2 = 9$.", "Then multiply, then add."],
        solution: [
          { text: `The exponent in $-${n}^2$ applies to ${n} only, so this is $-(${n * n})$.`, math: `-${n}^{2} = ${-(n * n)}` },
          { text: `Square $${wrap(q)}$ inside the parentheses (a negative squared is positive), then multiply by ${wrap(m)}.`, math: `${wrap(m)}\\cdot(${q})^{2} = ${wrap(m)}\\cdot ${q * q} = ${m * q * q}` },
          { text: "Add.", math: `${-(n * n)} + ${wrap(m * q * q)} = ${val}` },
        ],
        distractors: safe(answer, [
          D(`${trap}`, "order-of-operations", `$-${n}^2$ is $-(${n}^2) = ${-(n * n)}$, not $(${-n})^2$.`),
          ...(val === 0 ? [] : [D(`${-val}`, "sign-error", "Check the sign of your final answer.")]),
          D(`${-(n * n) - m * q * q}`, "sign-error", "A negative squared is positive, and the multiplier keeps its own sign."),
        ]),
        misconceptions: ["order-of-operations", "sign-error"],
        params: { kind: "powA", n, m, q, val },
      };
    }
    const a = rng.int(-8, 8);
    const b = rng.nonZero(5, 2);
    const c = rng.int(-6, 6);
    let d = rng.int(-6, 6);
    while (d === c) d = rng.int(-6, 6);
    const val = a - b * (c - d) ** 2;
    const leftToRight = (a - b) * (c - d) ** 2;
    const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
    return {
      prompt: `Evaluate: $${a} - ${wrap(b)}(${c} - ${wrap(d)})^{2}$`,
      answer,
      answerDisplay: `${val}`,
      hints: ["Order of operations: parentheses, then exponent, then multiplication, then subtraction.", "Simplify inside the parentheses first."],
      solution: [
        { text: "Parentheses first.", math: `${c} - ${wrap(d)} = ${c - d}` },
        { text: "Then the exponent.", math: `(${c - d})^{2} = ${(c - d) ** 2}` },
        { text: "Multiply, then subtract.", math: `${a} - ${wrap(b)}\\cdot ${(c - d) ** 2} = ${a} - ${wrap(b * (c - d) ** 2)} = ${val}` },
      ],
      distractors: safe(answer, [
        D(`${leftToRight}`, "order-of-operations", "Multiplication comes BEFORE subtraction, even though the subtraction is written first."),
        D(`${a - b * (c + d) ** 2}`, "sign-error", "Subtracting a negative number: $c - (-d) = c + d$ — check the inside of the parentheses."),
        ...(val === 0 ? [] : [D(`${-val}`, "sign-error", "Check the sign of your final answer.")]),
      ]),
      misconceptions: ["order-of-operations", "sign-error"],
      params: { kind: "powB", a, b, c, d, val },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; a?: number; b?: number; c?: number; d?: number; n?: number; m?: number; q?: number; op1?: string; op2?: string };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    let v: number;
    if (p.kind === "chain") {
      const s1 = p.op1 === "+" ? p.a! + p.b! : p.a! - p.b!;
      v = p.op2 === "+" ? s1 + p.c! : s1 - p.c!;
    } else if (p.kind === "muldiv") v = (p.a! * p.b!) / p.c!;
    else if (p.kind === "powA") v = -(p.n! ** 2) + p.m! * p.q! ** 2;
    else v = p.a! - p.b! * (p.c! - p.d!) ** 2;
    return close(v, q.answer.value) ? [] : [`expected ${v}`];
  },
};

/* ------------------------------------------------------------------ */

export const isExponentSigns: QuestionTemplate = {
  id: `${S}.exponent-signs`,
  skillId: S,
  title: "Negatives and exponents",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 40,
  generate({ rng, difficulty }) {
    const b = rng.int(2, difficulty === 1 ? 5 : 9);
    const e = difficulty === 1 ? 2 : rng.pick([2, 3, 4]);
    const form = difficulty === 3 ? rng.pick(["neg", "paren", "negparen"]) : rng.pick(["neg", "paren"]);
    const pow = b ** e;
    const tex = form === "neg" ? `-${b}^{${e}}` : form === "paren" ? `(-${b})^{${e}}` : `-(-${b})^{${e}}`;
    const value = form === "neg" ? -pow : form === "paren" ? (-b) ** e : -((-b) ** e);
    const otherForm = form === "neg" ? (-b) ** e : -pow;
    const correct: Opt = { label: `$${value}$` };
    const wrongs: Opt[] = [
      { label: `$${otherForm}$`, misconception: "order-of-operations", feedback: form === "neg" ? `$-${b}^{${e}}$ means $-(${b}^{${e}})$: the exponent acts on ${b} only, before the negative sign.` : `The parentheses make $-${b}$ the base, so the whole $-${b}$ is raised to the power.` },
      { label: `$${-b * e}$`, misconception: "exponent-rules", feedback: `An exponent means REPEATED multiplication, not $${b} \\times ${e}$.` },
      { label: `$${-value}$`, misconception: "sign-error", feedback: "Count the negative signs and decide whether the final result is positive or negative." },
      { label: `$${b * e}$`, misconception: "exponent-rules", feedback: `An exponent means REPEATED multiplication, not $${b} \\times ${e}$.` },
    ];
    return {
      prompt: `What is the value of $${tex}$?`,
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: `${value}`,
      hints: ["Ask what the exponent is applied to: only the number directly beneath it, unless there are parentheses.", "An even power of a negative base is positive; an odd power is negative."],
      solution: [
        { text: form === "neg" ? `The exponent applies to ${b} only; the negative sign is applied last.` : form === "paren" ? `The parentheses include the negative sign, so $-${b}$ is multiplied by itself ${e} times.` : "Evaluate the power of the parenthesized base first, then apply the leading negative." },
        { text: "Compute.", math: `${tex} = ${value}` },
      ],
      misconceptions: ["order-of-operations"],
      params: { b, e, form, value },
    };
  },
  verify(q) {
    const p = q.params as { b: number; e: number; form: string; value: number };
    const v = p.form === "neg" ? -(p.b ** p.e) : p.form === "paren" ? (-p.b) ** p.e : -((-p.b) ** p.e);
    return v === p.value ? [] : ["value mismatch"];
  },
};

/* ------------------------------------------------------------------ */

export const isChain: QuestionTemplate = {
  id: `${S}.order-of-operations`,
  skillId: S,
  title: "Order of operations with signs",
  difficulties: [3, 4, 5],
  formats: ["numeric"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    // p + q(r - s)^2 ÷ t [- u(-v)^2 ...]
    const r = rng.int(-5, 6);
    let s = rng.int(-5, 6);
    while (s === r || s === 0) s = rng.int(-5, 6);
    const k = r - s;
    const q = rng.nonZero(5, 2);
    const p = rng.int(-9, 9);
    // t must divide q*k^2 exactly (levels 4-5).
    const prod = Math.abs(q * k * k);
    const divs = [2, 3, 4, 5, 6, 9, 12].filter((d) => prod % d === 0);
    const t = difficulty >= 4 && divs.length ? rng.pick(divs) : 1;
    let val = p - (q * k * k) / t;
    let extra = "";
    let u = 0;
    let v = 0;
    if (difficulty === 5) {
      u = rng.nonZero(4, 2);
      v = rng.nonZero(4, 2);
      val -= u * v * v;
      extra = ` - ${wrap(u)}\\left(${-v}\\right)^{2}`;
    }
    const core = `${p === 0 ? "-" : `${p} - `}${wrap(q)}(${r} - ${wrap(s)})^{2}${t > 1 ? ` \\div ${t}` : ""}`;
    const answer: AnswerSpec = { kind: "numeric", value: val, exact: `${val}` };
    const wrongOrder = t > 1 ? (p - q) * k * k / t : (p - q) * k * k;
    return {
      prompt: `Evaluate: $${core}${extra}$`,
      answer,
      answerDisplay: `${val}`,
      hints: ["PEMDAS: parentheses, exponents, then multiplication and division from left to right, then addition and subtraction.", `Start with $(${r} - ${wrap(s)}) = ${k}$.`],
      solution: [
        { text: "Parentheses.", math: `${r} - ${wrap(s)} = ${k}` },
        { text: "Exponent.", math: `${k < 0 ? `\\left(${k}\\right)` : k}^{2} = ${k * k}` },
        { text: t > 1 ? "Multiply, then divide (left to right)." : "Multiply.", math: `${wrap(q)}\\cdot ${k * k}${t > 1 ? ` \\div ${t}` : ""} = ${(q * k * k) / t}` },
        { text: "Finish with addition and subtraction.", math: `${val}` },
      ],
      distractors: safe(
        answer,
        [
          D(`${difficulty === 5 ? wrongOrder - u * v * v : wrongOrder}`, "order-of-operations", "Multiplication and division come BEFORE the subtraction, even if the subtraction is written first."),
          D(`${difficulty === 5 ? p + (q * k * k) / t - u * v * v : p + (q * k * k) / t}`, "sign-error", "The term $" + `${wrap(q)}` + "(\\ldots)^2$ is SUBTRACTED."),
          ...(difficulty === 5 ? [D(`${val + 2 * u * v * v}`, "order-of-operations", "$(-v)^2$ is positive, so $-u(-v)^2$ subtracts $u v^2$.")] : []),
        ].filter((d) => Number.isInteger(Number(d.value))),
      ),
      misconceptions: ["order-of-operations", "sign-error"],
      params: { p, q, r, s, t, u, v, difficulty, val },
    };
  },
  verify(q) {
    const pp = q.params as { p: number; q: number; r: number; s: number; t: number; u: number; v: number; difficulty: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    let v = pp.p - (pp.q * (pp.r - pp.s) ** 2) / pp.t;
    if (pp.difficulty === 5) v -= pp.u * pp.v ** 2;
    return close(v, q.answer.value) ? [] : [`expected ${v}`];
  },
};

export const INTEGER_SIGNS = [isArithmetic, isExponentSigns, isChain];
