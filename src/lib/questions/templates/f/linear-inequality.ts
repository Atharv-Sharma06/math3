/**
 * f.solve-linear.inequality — solve a linear inequality and answer in interval
 * notation. The key idea from the study guide: flip the sign when you multiply
 * or divide both sides by a NEGATIVE number.
 */
import { Frac, frac } from "@/lib/math/frac";
import { linearTex, num, term } from "@/lib/math/tex";
import type { IntervalPart, QuestionTemplate } from "../../types";
import { D, flipBrackets, intervalAnswer, iv, ivPlain, ivTex, mirrorIvs, safe } from "../u1/util";

const S = "f.solve-linear";

type Op = "<" | "<=" | ">" | ">=";
const OP_TEX: Record<Op, string> = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
const FLIP: Record<Op, Op> = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };

/** Solution set of x op bound as a single interval. */
function solutionIv(op: Op, bound: Frac) {
  return op === "<" || op === "<=" ? iv(-Infinity, bound, false, op === "<=") : iv(bound, Infinity, op === ">=", false);
}

function inParts(parts: IntervalPart[], x: number): boolean {
  return parts.some((p) => (x > p.lo || (x === p.lo && p.loClosed)) && (x < p.hi || (x === p.hi && p.hiClosed)));
}

function holds(a: number, op: Op, b: number): boolean {
  return op === "<" ? a < b : op === "<=" ? a <= b : op === ">" ? a > b : a >= b;
}

/** Side of the inequality as a (Frac) line m·x + b. */
interface Line {
  m: Frac;
  b: Frac;
}

export const solveLinearInequality: QuestionTemplate = {
  id: `${S}.inequality`,
  skillId: S,
  title: "Solve a linear inequality",
  difficulties: [1, 2, 3, 4],
  formats: ["interval"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 500; attempt++) {
      const op: Op = rng.pick<Op>(["<", "<=", ">", ">="]);
      let L: Line;
      let R: Line;
      let lhsTex: string;
      let rhsTex: string;
      let distributed: { k: number; p: number; q: number } | null = null;

      if (difficulty === 1) {
        if (rng.chance(0.5)) {
          // x + b op c
          const b = rng.nonZero(9);
          const c = rng.nonZero(15);
          L = { m: frac(1), b: frac(b) };
          R = { m: frac(0), b: frac(c) };
        } else {
          // a x + b op c with a > 0 and an integer answer
          const a = rng.int(2, 6);
          const b = rng.int(-9, 9);
          const t = rng.nonZero(8);
          L = { m: frac(a), b: frac(b) };
          R = { m: frac(0), b: frac(a * t + b) };
        }
        lhsTex = linearTex(L.m, L.b);
        rhsTex = num(R.b);
      } else if (difficulty === 2) {
        // a x + b op c with a < 0 (the sign must flip)
        const a = -rng.int(1, 7);
        const b = rng.int(-9, 9);
        const t = rng.nonZero(8);
        L = { m: frac(a), b: frac(b) };
        R = { m: frac(0), b: frac(a * t + b) };
        lhsTex = linearTex(L.m, L.b);
        rhsTex = num(R.b);
      } else if (difficulty === 3) {
        // variables on both sides
        const l1 = rng.nonZero(7);
        const r1 = rng.nonZero(7);
        L = { m: frac(l1), b: frac(rng.nonZero(12)) };
        R = { m: frac(r1), b: frac(rng.nonZero(12)) };
        lhsTex = linearTex(L.m, L.b);
        rhsTex = linearTex(R.m, R.b);
      } else if (rng.chance(0.5)) {
        // k(x + p) + q op r x + s
        const k = rng.pick([2, 3, 4, -2, -3, -4, 5]);
        const p = rng.nonZero(6);
        const q = rng.nonZero(9);
        const r1 = rng.int(-3, 3);
        const s = rng.nonZero(12);
        L = { m: frac(k), b: frac(k * p + q) };
        R = { m: frac(r1), b: frac(s) };
        distributed = { k, p, q };
        lhsTex = `${k === -1 ? "-" : k}\\left(${linearTex(1, p)}\\right)${q < 0 ? ` - ${-q}` : ` + ${q}`}`;
        rhsTex = r1 === 0 ? num(s) : linearTex(r1, s);
      } else {
        // fractional coefficient: (n/d) x + b op c
        const d = rng.pick([2, 3, 4, 5]);
        const n = rng.nonZero(5) * (rng.chance(0.5) ? 1 : -1);
        if (n % d === 0) continue;
        const coef = frac(n, d);
        const b = rng.nonZero(9);
        const c = rng.int(-9, 12);
        L = { m: coef, b: frac(b) };
        R = { m: frac(0), b: frac(c) };
        lhsTex = linearTex(L.m, L.b);
        rhsTex = num(R.b);
      }

      const A = L.m.sub(R.m);
      const B = R.b.sub(L.b);
      if (A.isZero()) continue;
      if (difficulty === 3 && A.sign() > 0 && rng.chance(0.55)) continue; // most level-3 items need the flip
      const bound = B.div(A);
      if (Math.abs(bound.toNumber()) > 30 || bound.d > 12) continue;
      const flips = A.sign() < 0;
      const finalOp = flips ? FLIP[op] : op;
      const sol = solutionIv(finalOp, bound);
      const answer = intervalAnswer([sol], { notation: "interval" });
      const sTex = ivTex([sol]);

      // Wrong answers.
      const wrongDir = solutionIv(flips ? op : FLIP[op], bound);
      const ds = [
        D(
          ivPlain([wrongDir]),
          "inequality-direction",
          flips
            ? `You divided by the NEGATIVE number $${num(A)}$ without flipping the inequality sign. Reverse the sign whenever you multiply or divide by a negative.`
            : `You flipped the sign, but you only divide by a POSITIVE number here ($${num(A)}$), so the inequality direction stays the same.`,
        ),
        D(ivPlain(flipBrackets([sol])), "interval-notation", `The boundary ${num(bound)} is right. Use a bracket for $\\le$ or $\\ge$ and a parenthesis for $<$ or $>$.`),
        D(ivPlain(mirrorIvs([sol])), "sign-error", "Check the sign of the boundary value when you move terms across the inequality."),
        ...(A.abs().equals(1) ? [] : [D(ivPlain([solutionIv(finalOp, B)]), "arithmetic", `Don't forget the last step: divide both sides by $${num(A)}$.`)]),
      ];

      const combine = !(difficulty <= 2 || (difficulty === 4 && !distributed && R.m.isZero()));
      const eqAfter = `${term(A, "x", 1, true)} ${OP_TEX[op]} ${num(B)}`;
      const solution = [
        ...(distributed
          ? [
              { text: "Distribute, then combine like terms on each side.", math: `${linearTex(L.m, L.b)} ${OP_TEX[op]} ${R.m.isZero() ? num(R.b) : linearTex(R.m, R.b)}` },
            ]
          : []),
        ...(combine || distributed
          ? [{ text: "Get the variable terms on one side and the numbers on the other (add or subtract the same amount on both sides).", math: eqAfter }]
          : difficulty === 4 || difficulty === 3
            ? []
            : L.b.isZero() || A.equals(1)
              ? []
              : [{ text: `Undo the ${L.b.sign() > 0 ? "addition" : "subtraction"} of $${num(L.b.abs())}$ first.`, math: eqAfter }]),
        flips
          ? { text: `Divide both sides by $${num(A)}$. Dividing by a NEGATIVE number FLIPS the inequality sign.`, math: `x ${OP_TEX[finalOp]} ${num(bound)}` }
          : A.equals(1)
            ? { text: L.b.isZero() || combine ? "The coefficient of $x$ is 1, so the inequality is solved." : `Undo the ${L.b.sign() > 0 ? "addition" : "subtraction"} of $${num(L.b.abs())}$ on both sides.`, math: `x ${OP_TEX[finalOp]} ${num(bound)}` }
            : { text: `Divide both sides by $${num(A)}$. It is positive, so the sign stays the same.`, math: `x ${OP_TEX[finalOp]} ${num(bound)}` },
        { text: "Write the solution in interval notation (bracket for $\\le$ / $\\ge$, parenthesis for $<$ / $>$, always a parenthesis at $\\infty$).", math: sTex },
      ];

      return {
        prompt: `Solve the inequality. Write your answer in interval notation.\n\n$$${lhsTex} ${OP_TEX[op]} ${rhsTex}$$`,
        answer,
        answerDisplay: sTex,
        inputHint: "Interval notation, e.g. (-inf, 4] or [-2, inf)",
        hints: [
          "Solve it like an equation: get the $x$-terms on one side and the numbers on the other.",
          flips
            ? "When you multiply or divide both sides by a NEGATIVE number, the inequality sign flips."
            : "Treat it like an equation. (Only a negative multiplier or divisor flips the sign.)",
          `After isolating $x$ you should have a boundary value of $${num(bound)}$. Decide which side of it the solutions are on, and whether the boundary itself is included.`,
        ],
        solution,
        distractors: safe(answer, ds),
        misconceptions: ["inequality-direction", "interval-notation", "sign-error"],
        params: { op, l1: L.m.toNumber(), l0: L.b.toNumber(), r1: R.m.toNumber(), r0: R.b.toNumber(), A: A.toNumber(), B: B.toNumber() },
      };
    }
    throw new Error("linear inequality: could not generate");
  },
  verify(q) {
    const p = q.params as { op: Op; l1: number; l0: number; r1: number; r0: number };
    if (q.answer.kind !== "interval") return ["expected an interval answer"];
    const parts = q.answer.parts;
    const problems: string[] = [];
    if (parts.length !== 1) problems.push("expected exactly one interval");
    const A = p.l1 - p.r1;
    const edge = parts[0]!;
    const bound = Number.isFinite(edge.lo) ? edge.lo : edge.hi;
    for (let i = -400; i <= 400; i++) {
      const x = i / 8 + 0.013;
      if (Math.abs(x - bound) < 1e-6) continue;
      const truth = holds(p.l1 * x + p.l0, p.op, p.r1 * x + p.r0);
      if (truth !== inParts(parts, x)) {
        problems.push(`x=${x}: inequality ${truth} vs answer ${inParts(parts, x)}`);
        break;
      }
    }
    // The boundary is included exactly when the original sign is non-strict.
    const closed = Number.isFinite(edge.lo) ? edge.loClosed : edge.hiClosed;
    if (closed !== (p.op === "<=" || p.op === ">=")) problems.push("boundary inclusion is wrong");
    // The ray points up iff A > 0 and op is >, or A < 0 and op is <.
    const up = Number.isFinite(edge.lo);
    if (up !== ((A > 0) === (p.op === ">" || p.op === ">="))) problems.push("direction of the ray is wrong");
    return problems;
  },
};
