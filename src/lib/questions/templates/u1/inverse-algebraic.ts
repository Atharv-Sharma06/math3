/**
 * EXEMPLAR TEMPLATE — the pattern every template follows:
 *  1. Choose parameters from the rng (difficulty controls ranges / structure).
 *  2. COMPUTE the answer from those same parameters (exact arithmetic).
 *  3. Build prompt, hints and a solution that quote the generated values.
 *  4. List distractors = the answers produced by specific misconceptions.
 *  5. verify(): re-derive the answer independently (here: f(f⁻¹(x)) = x).
 */
import { frac, Frac } from "@/lib/math/frac";
import { linearTex, num, polyPlain, term } from "@/lib/math/tex";
import { evaluate, parseExpression } from "../../validate/parse";
import type { QuestionTemplate } from "../../types";

/** f(x) = m·x + b  →  f⁻¹(x) = (x − b)/m */
export const inverseLinear: QuestionTemplate = {
  id: "u1.inverse-algebraic.linear",
  skillId: "u1.inverse-algebraic",
  title: "Inverse of a linear function",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 75,
  generate({ rng, difficulty }) {
    // Slope: an integer at levels 1–2, a proper fraction at levels 3–4.
    // |m| ≠ 1 keeps every distractor genuinely different from the answer.
    let m: Frac = frac(rng.nonZero(difficulty === 1 ? 5 : 9, 2));
    if (difficulty >= 3) {
      do {
        m = frac(rng.nonZero(7, 1), rng.pick([2, 3, 4, 5]));
      } while (m.isInteger());
    }
    const b = frac(rng.nonZero(difficulty === 1 ? 9 : 15));
    const invM = frac(1).div(m);
    const invB = b.neg().div(m);

    const fTex = linearTex(m, b);
    const invTex = linearTex(invM, invB);
    const undo = b.sign() > 0 ? "Subtract" : "Add";

    return {
      prompt: `Find the inverse of $f(x) = ${fTex}$.\n\nWrite $f^{-1}(x)$ in terms of $x$.`,
      answer: { kind: "expression", expr: polyPlain([invM, invB]), variables: ["x"], labels: ["f^-1(x)", "y"] },
      answerDisplay: `f^{-1}(x) = ${invTex}`,
      inputHint: "Type an expression in x, like (x - 3)/2",
      hints: [
        "Replace $f(x)$ with $y$, then swap $x$ and $y$.",
        `After swapping you have $x = ${linearTex(m, b, "y")}$. Undo the operations on $y$ in reverse order.`,
        `${undo} $${num(b.abs())}$ on both sides first, then divide by $${num(m)}$.`,
      ],
      solution: [
        { text: "Write the function with $y$ in place of $f(x)$.", math: `y = ${fTex}` },
        { text: "Swap $x$ and $y$ — this is the step that makes it an inverse.", math: `x = ${linearTex(m, b, "y")}` },
        { text: `${undo} $${num(b.abs())}$ on both sides.`, math: `${linearTex(frac(1), b.neg())} = ${term(m, "y", 1, true)}` },
        { text: `Divide both sides by $${num(m)}$ and simplify.`, math: `y = ${invTex}` },
        { text: "Replace $y$ with $f^{-1}(x)$.", math: `f^{-1}(x) = ${invTex}` },
      ],
      distractors: [
        {
          value: polyPlain([invM, b.div(m)]),
          misconception: "sign-error",
          feedback: `To undo ${b.sign() > 0 ? "adding" : "subtracting"} $${num(b.abs())}$, do the opposite operation — watch the sign.`,
        },
        {
          value: `1/(${polyPlain([m, b])})`,
          misconception: "inverse-procedure",
          feedback: "$f^{-1}(x)$ is the inverse FUNCTION, not the reciprocal $\\frac{1}{f(x)}$.",
        },
        {
          value: polyPlain([invM, b.neg()]),
          misconception: "inverse-procedure",
          feedback: "Undo the operations in reverse order: move the constant before dividing by the slope.",
        },
      ],
      misconceptions: ["inverse-procedure", "sign-error"],
      params: { m: m.toString(), b: b.toString() },
    };
  },
  verify(q) {
    const p = q.params as { m: string; b: string };
    const [mn, md] = p.m.split("/").map(Number);
    const slope = (mn ?? 0) / (md ?? 1);
    const b = Number(p.b);
    if (q.answer.kind !== "expression") return ["expected an expression answer"];
    const inv = parseExpression(q.answer.expr, ["x"]);
    const problems: string[] = [];
    for (const x of [-3.7, -1, 0.5, 2, 6.25]) {
      const y = evaluate(inv, { x });
      // f(f⁻¹(x)) must equal x — an independent check of the generated answer.
      if (typeof y !== "number" || Math.abs(slope * y + b - x) > 1e-9) problems.push(`f(f^-1(${x})) != ${x}`);
    }
    return problems;
  },
};
