/**
 * u1.quadratic-solve.inequality — quadratic inequalities solved with a sign
 * chart: find the zeros, test one value in each region, keep the regions that
 * satisfy the inequality (include the zeros only for ≤ / ≥).
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { linearTex, num, polyTex } from "@/lib/math/tex";
import type { IntervalPart, QuestionTemplate } from "../../types";
import { D, flipBrackets, intervalAnswer, iv, ivPlain, ivTex, mirrorIvs, safe, ivNormalize, type Iv } from "./util";

const S = "u1.quadratic-solve";

type Op = "<" | "<=" | ">" | ">=";
const OP_TEX: Record<Op, string> = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
const nonStrict = (op: Op) => op === "<=" || op === ">=";
const wantsPositive = (op: Op) => op === ">" || op === ">=";

function holds(v: number, op: Op): boolean {
  return op === "<" ? v < 0 : op === "<=" ? v <= 0 : op === ">" ? v > 0 : v >= 0;
}

function inParts(parts: IntervalPart[], x: number): boolean {
  return parts.some((p) => (x > p.lo || (x === p.lo && p.loClosed)) && (x < p.hi || (x === p.hi && p.hiClosed)));
}

/** Solution set of f(x) op 0 where f = k(d1 x - n1)(d2 x - n2) has real zeros r1 <= r2 and sign(k) = kSign. */
function solve(r1: Frac, r2: Frac, kSign: number, op: Op): Iv[] {
  const ns = nonStrict(op);
  // "outside" regions have the sign of k, "between" the opposite.
  const outsideOk = holds(kSign, op);
  if (r1.equals(r2)) {
    // f = k (x - r)^2: zero at r, sign(k) elsewhere.
    const res: Iv[] = [];
    if (outsideOk) res.push(iv(-Infinity, r1), iv(r1, Infinity));
    if (ns) res.push(iv(r1, r1, true, true));
    return res;
  }
  const res: Iv[] = [];
  if (outsideOk) res.push(iv(-Infinity, r1, false, ns), iv(r2, Infinity, ns, false));
  else res.push(iv(r1, r2, ns, ns));
  return res;
}

const rootTex = (r: Frac) => num(r);

export const quadraticInequality: QuestionTemplate = {
  id: `${S}.inequality`,
  skillId: S,
  title: "Solve a quadratic inequality (sign chart)",
  difficulties: [3, 4, 5],
  formats: ["interval"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 600; attempt++) {
      // Factors (d1 x - n1)(d2 x - n2), times k.
      let d1 = 1;
      let d2 = 1;
      let k = 1;
      let n1 = rng.int(-7, 7);
      let n2 = rng.int(-7, 7);
      const op: Op = rng.pick<Op>(["<", "<=", ">", ">="]);
      let rearranged = false;
      let perfectSquare = false;
      if (difficulty === 3) {
        if (n1 === n2) continue;
      } else if (difficulty === 4) {
        k = rng.pick([1, 2, 3, -1, -2]);
        d1 = rng.pick([1, 1, 2, 3]);
        n1 = rng.int(-6, 6);
        n2 = rng.int(-6, 6);
        if (d1 === 1 && k === 1) continue; // want something beyond difficulty 3
      } else {
        k = rng.pick([1, 2, -1, -2, 3, -3]);
        d1 = rng.pick([1, 2, 3]);
        d2 = rng.pick([1, 1, 2]);
        rearranged = rng.chance(0.55);
        perfectSquare = rng.chance(0.2);
        if (perfectSquare) {
          n2 = n1;
          d2 = d1;
        }
      }
      const r1f = frac(n1, d1);
      const r2f = frac(n2, d2);
      // Use lowest terms so every factor (d x - n) is fully factored (no hidden common factor).
      n1 = r1f.n;
      d1 = r1f.d;
      n2 = r2f.n;
      d2 = r2f.d;
      if (!perfectSquare && r1f.equals(r2f)) continue;
      const lo = r1f.compare(r2f) <= 0 ? r1f : r2f;
      const hi = r1f.compare(r2f) <= 0 ? r2f : r1f;
      if (Math.abs(lo.toNumber()) > 8 || Math.abs(hi.toNumber()) > 8) continue;

      const f = new Poly([-n1, d1]).mul(new Poly([-n2, d2])).scale(k);
      const lead = f.coeff(2);
      if (lead.abs().toNumber() > 9 || f.c.some((c) => !c.isInteger() || Math.abs(c.toNumber()) > 40)) continue;
      // Move terms: f(x) = LHS - RHS with RHS linear (or a constant).
      let lhs = f;
      let rhs = new Poly([0]);
      if (rearranged) {
        const u = rng.int(-3, 3);
        const v = rng.nonZero(10);
        rhs = new Poly([v, u]);
        lhs = f.add(rhs);
        if (lhs.coeff(2).isZero()) continue;
      }
      const lhsTex = polyTex(lhs.high());
      const rhsTex = rhs.isZero() ? "0" : polyTex(rhs.high());

      const kSign = k < 0 ? -1 : 1;
      const parts = solve(lo, hi, kSign, op);
      const answer = intervalAnswer(parts, { notation: "interval" });
      const ansTex = ivTex(parts);

      // Sign chart regions.
      const double = lo.equals(hi);
      const tests: { test: Frac; label: string; sign: number }[] = double
        ? [
            { test: lo.sub(1), label: `x < ${rootTex(lo)}`, sign: kSign },
            { test: lo.add(1), label: `x > ${rootTex(lo)}`, sign: kSign },
          ]
        : [
            { test: lo.sub(1), label: `x < ${rootTex(lo)}`, sign: 0 },
            { test: lo.add(hi).div(2), label: `${rootTex(lo)} < x < ${rootTex(hi)}`, sign: 0 },
            { test: hi.add(1), label: `x > ${rootTex(hi)}`, sign: 0 },
          ];
      for (const t of tests) {
        const val = f.evalFrac(t.test);
        if (val.isZero()) throw new Error("test point on a zero");
        t.sign = val.sign();
      }
      const fTex = polyTex(f.high());
      const fac = (nn: number, dd: number) => (nn === 0 && dd === 1 ? "x" : `\\left(${linearTex(dd, -nn)}\\right)`);
      const kTex = k === 1 ? "" : k === -1 ? "-" : `${k}`;
      const factored = double ? (n1 === 0 ? `${kTex}x^{2}` : `${kTex}${fac(n1, d1)}^{2}`) : `${kTex}${fac(n1, d1)}${fac(n2, d2)}`;
      const signText = (s: number) => (s > 0 ? "positive $(+)$" : "negative $(-)$");

      // Wrong answers.
      const complementParts = solve(lo, hi, -kSign, op);
      const ds = [
        D(ivPlain(complementParts), "inequality-direction", k < 0 ? "Check the sign of the leading coefficient: a negative $a$ makes the parabola open DOWN, so the regions where $f$ is positive and negative swap." : "Re-test a value in each region: $>$ asks where the expression is positive, $<$ where it is negative."),
        D(ivPlain(flipBrackets(parts)), "interval-notation", "The zeros are right. Include them (bracket) only for $\\le$ or $\\ge$; use parentheses for $<$ or $>$."),
        D(ivPlain(mirrorIvs(parts)), "sign-error", "Check the sign of each zero: a factor $(x + 2)$ has zero $x = -2$, not $2$."),
        ...(double || parts.length === 0 ? [] : [D(ivPlain([iv(lo, hi, nonStrict(op), nonStrict(op))]), "inequality-direction", "Between the zeros is only one possible region. Test a value in each region to see which regions satisfy the inequality.")]),
        ...(answer.parts.length === 2 && !double && outsideTwo(answer.parts) ? [D(ivPlain([iv(-Infinity, Infinity)]), "inequality-direction", "An answer of 'outside the zeros' is TWO separate rays joined by a union, not all real numbers.")] : []),
      ];

      const opText = `$${OP_TEX[op]}$`;
      const solution = [
        ...(rearranged
          ? [{ text: "Move everything to one side so the other side is $0$ (the sign chart needs a comparison with zero).", math: `${polyTex(f.high())} ${OP_TEX[op]} 0` }]
          : []),
        { text: double ? "Factor. This is a perfect square, so there is only one zero." : "Factor the quadratic.", math: `${fTex} = ${factored}` },
        { text: double ? "Set the factor to zero to find the one boundary point." : "Set each factor to zero. The zeros split the number line into regions.", math: double ? `x = ${rootTex(lo)}` : `x = ${rootTex(lo)}\\quad\\text{or}\\quad x = ${rootTex(hi)}` },
        {
          text: `Sign chart: test one value from each region in $f(x) = ${fTex}$.\n\n${tests.map((t) => `- ${t.label}: test $x = ${num(t.test)}$, $f(${num(t.test)}) = ${num(f.evalFrac(t.test))}$, so $f$ is ${signText(t.sign)}`).join("\n")}`,
        },
        {
          text: `We want $f(x)$ ${opText} $0$, so keep the ${wantsPositive(op) ? "positive" : "negative"} regions${nonStrict(op) ? " and include the zeros (the inequality allows equality)" : " and leave the zeros out (strict inequality)"}.`,
          math: parts.length === 0 ? "\\text{no solution}" : ivNormalize(parts).map((p) => ivIneqPart(p)).join("\\ \\text{or}\\ "),
        },
        { text: "Write the answer in interval notation.", math: ansTex },
      ];

      return {
        prompt: `Solve the inequality. Write your answer in interval notation (use $\\cup$, typed as U, for two pieces).\n\n$$${lhsTex} ${OP_TEX[op]} ${rhsTex}$$`,
        answer,
        answerDisplay: ansTex,
        inputHint: "e.g. (-inf, -2] U [3, inf)   or   [-1, 4]",
        hints: [
          rearranged ? "First get $0$ on one side, then factor." : "Factor the quadratic and find where each factor equals zero.",
          "The zeros split the number line into regions. Pick one test value in each region and check whether the expression is positive or negative there (a sign chart).",
          `You want ${wantsPositive(op) ? "the regions where the expression is positive" : "the regions where the expression is negative"}. The zeros ${nonStrict(op) ? "are" : "are NOT"} included.`,
        ],
        solution,
        distractors: safe(answer, ds),
        misconceptions: ["inequality-direction", "interval-notation", "sign-error"],
        params: { lhs: lhs.c.map((c) => c.toNumber()), rhs: rhs.c.map((c) => c.toNumber()), op },
      };
    }
    throw new Error("quadratic inequality: could not generate");
  },
  verify(q) {
    const p = q.params as { lhs: number[]; rhs: number[]; op: Op };
    if (q.answer.kind !== "interval") return ["expected an interval answer"];
    const parts = q.answer.parts;
    const ev = (c: number[], x: number) => c.reduce((acc, ci, i) => acc + ci * x ** i, 0);
    const out: string[] = [];
    // Brute-force every test point on a fine grid, including all multiples of 1/6 (hits rational zeros exactly).
    for (let i = -900; i <= 900; i++) {
      const x = i / 60;
      const diff = ev(p.lhs, x) - ev(p.rhs, x);
      // Treat values within rounding noise of zero as zero.
      const d = Math.abs(diff) < 1e-9 ? 0 : diff;
      if (holds(d, p.op) !== inParts(parts, x)) {
        out.push(`x=${x}: f=${diff} op ${p.op} 0 is ${holds(d, p.op)} but answer says ${inParts(parts, x)}`);
        break;
      }
    }
    return out;
  },
};

function outsideTwo(parts: IntervalPart[]): boolean {
  return parts.length === 2 && parts[0]!.lo === -Infinity && parts[1]!.hi === Infinity;
}

function ivIneqPart(p: Iv): string {
  const lo = typeof p.lo === "number" ? p.lo : p.lo.toNumber();
  const hi = typeof p.hi === "number" ? p.hi : p.hi.toNumber();
  const e = (v: Frac | number) => num(v);
  if (lo === hi) return `x = ${e(p.lo)}`;
  if (lo === -Infinity && hi === Infinity) return "x\\ \\text{is any real number}";
  if (lo === -Infinity) return `x ${p.hc ? "\\le" : "<"} ${e(p.hi)}`;
  if (hi === Infinity) return `x ${p.lc ? "\\ge" : ">"} ${e(p.lo)}`;
  return `${e(p.lo)} ${p.lc ? "\\le" : "<"} x ${p.hc ? "\\le" : "<"} ${e(p.hi)}`;
}

export const QUADRATIC_INEQUALITY = [quadraticInequality];
