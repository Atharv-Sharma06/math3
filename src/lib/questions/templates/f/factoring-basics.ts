import { Frac, frac, gcd } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { polyTex } from "@/lib/math/tex";
import type { Distractor, QuestionTemplate } from "../../types";
import { Retry, withRetry } from "../u2/helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const SKILL = "f.factoring-basics";

const coeffGcd = (p: Poly) => p.c.reduce((g, c) => gcd(g, Math.abs(c.n)), 0);
const lowestPower = (p: Poly) => p.c.findIndex((c) => !c.isZero());
const monoPoly = (c: number, e: number) => new Poly([...Array.from({ length: e }, () => 0), c]);
const monoTex = (c: number, e: number): string => {
  const a = Math.abs(c);
  const body = e === 0 ? `${a}` : `${a === 1 ? "" : a}${e === 1 ? "x" : `x^{${e}}`}`;
  return c < 0 ? `-${body}` : body;
};

/* ------------------------------------------------------------------ */

export const gcfTemplate: QuestionTemplate = {
  id: `${SKILL}.gcf`,
  skillId: SKILL,
  title: "Factor out the greatest common factor",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 80,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let gc: number;
      let ge: number;
      let rest: Poly;
      let exprTex: string;
      let poly: Poly;
      let gcfPoly: Poly;
      let gcfLabel: string;
      if (difficulty === 5) {
        // Common binomial factor.
        const b = rng.nonZero(6);
        const p = rng.nonZero(5);
        const q = rng.nonZero(7);
        const binom = new Poly([b, 1]);
        const t1 = new Poly([0, p]);
        rest = new Poly([q, p]);
        void t1;
        gcfPoly = binom;
        poly = gcfPoly.mul(rest);
        const first = `${p === 1 ? "" : p === -1 ? "-" : p}x`;
        exprTex = `${first}(${polyTex(binom.high())}) ${q < 0 ? "-" : "+"} ${Math.abs(q)}(${polyTex(binom.high())})`;
        // rest = p x + q
        rest = new Poly([q, p]);
        poly = binom.mul(rest);
        if (gcd(Math.abs(p), Math.abs(q)) !== 1) throw new Retry(); // otherwise the leftover factor still has a common number
        gcfLabel = `(${polyTex(binom.high())})`;
      } else {
        gc = rng.pick(difficulty === 1 ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 8, 9]);
        ge = difficulty === 1 ? 0 : rng.int(1, 2);
        const nTerms = difficulty <= 2 ? 2 : 3;
        const topDeg = difficulty === 1 ? 1 : difficulty === 2 ? rng.int(2, 3) : rng.int(2, 3);
        const coeffs: number[] = [];
        for (let i = 0; i < nTerms; i++) coeffs.push(rng.nonZero(difficulty === 1 ? 5 : 6));
        if (difficulty !== 4) coeffs[0] = Math.abs(coeffs[0]!);
        if (gcdAll(coeffs) !== 1) throw new Retry();
        const exps = difficulty === 1 ? [1, 0].slice(0, nTerms) : nTerms === 2 ? [topDeg, 0] : [topDeg, topDeg - 1, 0].slice(0, 3);
        const restCoeffs = Array.from({ length: topDeg + 1 }, () => 0);
        exps.forEach((e, i) => (restCoeffs[e] = coeffs[i]!));
        if (difficulty === 4) {
          // Factor out a NEGATIVE GCF when the leading coefficient is negative.
          gc = -gc;
          restCoeffs[restCoeffs.length - 1] = Math.abs(restCoeffs[restCoeffs.length - 1]!);
        }
        rest = new Poly(restCoeffs);
        gcfPoly = monoPoly(gc, ge);
        poly = gcfPoly.mul(rest);
        exprTex = polyTex(poly.high());
        gcfLabel = monoTex(gc, ge);
        if (rest.degree() < 1 || nonZeroCount(rest) < 2) throw new Retry();
        if (difficulty === 4 && poly.leading().sign() > 0) throw new Retry();
      }
      if (difficulty < 5 && (coeffGcd(rest) !== 1 || lowestPower(rest) !== 0)) throw new Retry();
      const parts = [
        { id: "gcf", label: "Greatest common factor", inputHint: "a number or monomial", answer: { kind: "expression" as const, expr: gcfPoly.toPlain(), variables: ["x"], display: gcfLabel } },
        { id: "rest", label: "What remains in the parentheses", inputHint: "a polynomial in x", answer: { kind: "expression" as const, expr: rest.toPlain(), variables: ["x"], form: "expanded" as const, display: polyTex(rest.high()) } },
      ];
      const answerTex = `${gcfLabel}\\left(${polyTex(rest.high())}\\right)`;
      return {
        prompt:
          difficulty === 5
            ? `Factor out the common binomial factor:\n\n$$${exprTex}$$`
            : `Factor out the greatest common factor${difficulty === 4 ? " (include the negative sign, so the first term inside is positive)" : ""}:\n\n$$${exprTex}$$`,
        answer: { kind: "composite", parts, display: answerTex },
        answerDisplay: answerTex,
        hints: [
          difficulty === 5 ? "Both terms contain the same binomial. Treat it as one unit." : "Find the largest number that divides every coefficient, and the lowest power of $x$ that every term contains.",
          "Divide each term by the GCF to get what stays inside the parentheses.",
          `Check by multiplying: $${answerTex}$ should give back the original expression.`,
        ],
        solution: [
          { text: difficulty === 5 ? `The common factor is $${gcfLabel}$.` : `The GCF of the coefficients and of the variable parts is $${gcfLabel}$.` },
          { text: "Divide every term by it.", math: `${polyTex(rest.high())}` },
          { text: "Write the factored form and check it by distributing.", math: `${exprTex.includes("\\left") ? "" : ""}${answerTex} = ${polyTex(poly.high())}` },
        ],
        misconceptions: ["factoring-error", "sign-error"],
        params: { p: poly.toPlain(), g: gcfPoly.toPlain(), r: rest.toPlain() },
      };
    }),
  verify(q) {
    const p = q.params as { p: string; g: string; r: string };
    const ev = (s: string, x: number) => evaluate(parseExpression(s, ["x"]), { x }) as number;
    return [-2.5, -1, 0.5, 2, 3.5].filter((x) => Math.abs(ev(p.g, x) * ev(p.r, x) - ev(p.p, x)) > 1e-6 * Math.max(1, Math.abs(ev(p.p, x)))).map((x) => `product differs at ${x}`);
  },
};

/** Wrap a negative number in parentheses so "a + -b" and "a\\cdot -b" never appear. */
function paren(s: string): string {
  return s.startsWith("-") ? `(${s})` : s;
}

function gcdAll(xs: number[]): number {
  return xs.reduce((g, c) => gcd(g, Math.abs(c)), 0);
}
function nonZeroCount(p: Poly) {
  return p.c.filter((c) => !c.isZero()).length;
}

/* ------------------------------------------------------------------ */

function binomialPair(rng: import("@/lib/math/rng").Rng, difficulty: number): [Poly, Poly] {
  for (let t = 0; t < 200; t++) {
    let p = 1;
    let r = 1;
    if (difficulty >= 3) {
      p = rng.pick([2, 3]);
      r = difficulty === 3 ? 1 : rng.pick([1, 2, 3, 4]);
      if (difficulty === 5) {
        p = rng.pick([2, 3, 4, 5]);
        r = rng.pick([2, 3, 4]);
      }
    }
    const q = difficulty === 1 ? rng.int(1, 9) : rng.nonZero(9);
    const s = difficulty === 1 ? rng.int(1, 9) : rng.nonZero(9);
    if (gcd(p, Math.abs(q)) !== 1 || gcd(r, Math.abs(s)) !== 1) continue;
    const f1 = new Poly([q, p]);
    const f2 = new Poly([s, r]);
    if (f1.equals(f2)) continue;
    const prod = f1.mul(f2);
    if (coeffGcd(prod) !== 1) continue;
    if (prod.c.some((c) => c.isZero())) continue;
    if (difficulty >= 4 && prod.leading().sign() < 0) continue;
    return [f1, f2];
  }
  throw new Retry();
}

export const trinomialTemplate: QuestionTemplate = {
  id: `${SKILL}.trinomial`,
  skillId: SKILL,
  title: "Factor trinomials",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 100,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const [f1, f2] = binomialPair(rng, difficulty);
      const prod = f1.mul(f2);
      const a = prod.coeff(2).n;
      const b = prod.coeff(1).n;
      const c = prod.coeff(0).n;
      const ans = `(${f1.toPlain()})*(${f2.toPlain()})`;
      const display = `(${polyTex(f1.high())})(${polyTex(f2.high())})`;
      const flipSigns = (p: Poly) => new Poly([-p.coeff(0).n, p.coeff(1).n]);
      const cands: Poly[] = [flipSigns(f1).mul(flipSigns(f2)), f1.mul(flipSigns(f2)), flipSigns(f1).mul(f2)];
      const dists: Distractor[] = [];
      const seen = new Set<string>([prod.toPlain()]);
      const feedbacks = ["Check the signs: the constants must multiply to $c$ AND combine to give $b$.", "The signs of the constants are not right: the product of the constants must equal $c$ and their cross-products must add to $b$.", "Multiply your factors back out (FOIL) to check the middle term."];
      [flipSigns(f1).mul(flipSigns(f2)), f1.mul(flipSigns(f2)), flipSigns(f1).mul(f2)].forEach((p, i) => {
        const key = p.toPlain();
        if (seen.has(key)) return;
        seen.add(key);
        const fa = [flipSigns(f1), f1, flipSigns(f1)][i]!;
        const fb = [flipSigns(f2), flipSigns(f2), f2][i]!;
        dists.push({ value: `(${fa.toPlain()})*(${fb.toPlain()})`, misconception: "factoring-error", feedback: feedbacks[i]! });
      });
      void cands;
      void a;
      const kind = a === 1 ? "monic" : "non-monic";
      return {
        prompt: `Factor completely: $${polyTex(prod.high())}$`,
        answer: { kind: "expression", expr: ans, variables: ["x"], form: "factored", display },
        answerDisplay: display,
        inputHint: "Type the product of two binomials, like (x+3)(x-5)",
        hints: [
          kind === "monic" ? `Find two numbers that multiply to $${c}$ and add to $${b}$.` : `Use the AC method: multiply $a\\cdot c = ${a * c}$ and find two numbers that multiply to $${a * c}$ and add to $${b}$.`,
          kind === "monic" ? "Those two numbers are the constants in the two binomials." : "Split the middle term using those two numbers, then factor by grouping.",
          "Always check by multiplying the binomials back out with FOIL.",
        ],
        solution:
          kind === "monic"
            ? [
                { text: `Look for two numbers with product $${c}$ and sum $${b}$.`, math: `${f1.coeff(0).toTex()}\\cdot ${paren(f2.coeff(0).toTex())} = ${c},\\quad ${f1.coeff(0).toTex()} + ${paren(f2.coeff(0).toTex())} = ${b}` },
                { text: "Write the binomials.", math: display },
              ]
            : [
                { text: `Multiply $a\\cdot c = ${a}\\cdot ${paren(String(c))} = ${a * c}$ and find two numbers that multiply to $${a * c}$ and add to $${b}$.`, math: `${f1.coeff(1).n * f2.coeff(0).n} + ${paren(String(f1.coeff(0).n * f2.coeff(1).n))} = ${b}` },
                { text: "Split the middle term into those two pieces, group in pairs, and factor out the common binomial.", math: display },
              ],
        distractors: dists,
        misconceptions: ["factoring-error", "sign-error"],
        params: { p: prod.toPlain() },
      };
    }),
  verify(q) {
    const p = q.params as { p: string };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const a = parseExpression(q.answer.expr, ["x"]);
    const e = parseExpression(p.p, ["x"]);
    return [-2.5, -1, 0.5, 2, 3.5].filter((x) => Math.abs((evaluate(a, { x }) as number) - (evaluate(e, { x }) as number)) > 1e-6 * Math.max(1, Math.abs(evaluate(e, { x }) as number))).map((x) => `differs at ${x}`);
  },
};

/* ------------------------------------------------------------------ */

export const solveByFactoring: QuestionTemplate = {
  id: `${SKILL}.solve-by-factoring`,
  skillId: SKILL,
  title: "Solve by factoring",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 100,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let eqTex: string;
      let zeros: Frac[];
      let steps: { text: string; math?: string }[];
      let wrong: Frac[][] = [];
      let poly: Poly;
      if (difficulty === 1) {
        const s = rng.nonZero(8);
        const t = rng.intExcept(-8, 8, [0, s]);
        poly = new Poly([s * t, -(s + t), 1]);
        zeros = [frac(s), frac(t)];
        eqTex = `${polyTex(poly.high())} = 0`;
        steps = [
          { text: `Factor: find two numbers with product $${s * t}$ and sum $${-(s + t)}$.`, math: `(x ${-s < 0 ? "-" : "+"} ${Math.abs(s)})(x ${-t < 0 ? "-" : "+"} ${Math.abs(t)}) = 0` },
          { text: "Set each factor equal to zero and solve.", math: `x = ${s},\\quad x = ${t}` },
        ];
        wrong = [[frac(-s), frac(-t)], [frac(s)]];
      } else if (difficulty === 2) {
        const k = rng.nonZero(9, 2);
        const m = rng.pick([1, 2, 3]);
        poly = new Poly([0, -k * m, m]);
        zeros = [frac(0), frac(k)];
        eqTex = `${polyTex(poly.high())} = 0`;
        steps = [
          { text: "Factor out the GCF.", math: `${m === 1 ? "" : m}x(x ${-k < 0 ? "-" : "+"} ${Math.abs(k)}) = 0` },
          { text: "Set each factor to zero. The factor $x$ gives the solution $x = 0$ (don't divide it away).", math: `x = 0,\\quad x = ${k}` },
        ];
        wrong = [[frac(k)], [frac(0), frac(-k)]];
      } else if (difficulty === 3) {
        const [f1, f2] = binomialPair(rng, 3);
        poly = f1.mul(f2);
        zeros = [frac(-f1.coeff(0).n, f1.coeff(1).n), frac(-f2.coeff(0).n, f2.coeff(1).n)];
        if (zeros[0]!.equals(zeros[1]!)) throw new Retry();
        eqTex = `${polyTex(poly.high())} = 0`;
        steps = [
          { text: "Factor the trinomial (use the AC method if the leading coefficient is not 1).", math: `(${polyTex(f1.high())})(${polyTex(f2.high())}) = 0` },
          { text: "Set each factor equal to zero and solve for $x$.", math: zeros.map((z) => `x = ${z.toTex()}`).join(",\\quad ") },
        ];
        wrong = [zeros.map((z) => z.neg()), [zeros[0]!]];
      } else if (difficulty === 4) {
        const s = rng.nonZero(6);
        const t = rng.intExcept(-6, 6, [0, s]);
        const rhs = rng.int(1, 12);
        // x^2 + b x = c form  (moved terms)
        const full = new Poly([s * t, -(s + t), 1]);
        // full = (x^2 - (s+t)x) + s t = 0  -> write as x^2 - (s+t) x = -s t
        poly = full;
        zeros = [frac(s), frac(t)];
        void rhs;
        eqTex = `${polyTex([1, -(s + t), 0])} = ${-s * t}`;
        steps = [
          { text: "Move everything to one side so the other side is $0$.", math: `${polyTex(full.high())} = 0` },
          { text: "Factor, then set each factor to zero.", math: `(x ${-s < 0 ? "-" : "+"} ${Math.abs(s)})(x ${-t < 0 ? "-" : "+"} ${Math.abs(t)}) = 0 \\;\\Rightarrow\\; x = ${s},\\ ${t}` },
        ];
        wrong = [[frac(-s), frac(-t)], [frac(s + t)]];
      } else {
        const s = rng.nonZero(6);
        const t = rng.intExcept(-6, 6, [0, s]);
        const m = rng.pick([1, 2]);
        poly = new Poly([0, s * t * m, -(s + t) * m, m]);
        zeros = [frac(0), frac(s), frac(t)];
        eqTex = `${polyTex(poly.high())} = 0`;
        steps = [
          { text: "Factor out the GCF, $x$ (and any common number).", math: `${m === 1 ? "" : m}x\\left(${polyTex([1, -(s + t), s * t])}\\right) = 0` },
          { text: "Factor the quadratic, then set every factor equal to zero.", math: `x = 0,\\quad x = ${s},\\quad x = ${t}` },
        ];
        wrong = [[frac(s), frac(t)], [frac(0), frac(-s), frac(-t)]];
      }
      const key = (zs: Frac[]) => [...new Set(zs.map((z) => z.toString()))].sort().join("|");
      const answerKey = key(zeros);
      const distractors: Distractor[] = [];
      const seen = new Set<string>([answerKey]);
      const fbs = ["Check the signs of your solutions: the factor $(x - 3)$ is zero at $x = 3$.", "A product is zero when ANY factor is zero. Make sure every factor gives a solution."];
      wrong.forEach((w, i) => {
        const k = key(w);
        if (seen.has(k)) return;
        seen.add(k);
        distractors.push({ value: w.map((z) => z.toString()).join(", "), misconception: i === 0 ? "sign-error" : "missed-solution", feedback: fbs[i === 0 ? 0 : 1]! });
      });
      const vals = [...new Map(zeros.map((z) => [z.toString(), z])).values()];
      return {
        prompt: `Solve by factoring:\n\n$$${eqTex}$$`,
        answer: { kind: "set", values: vals.map((z) => z.toNumber()), exact: vals.map((z) => z.toString()), display: vals.map((z) => z.toTex()).join(",\\ ") },
        answerDisplay: vals.map((z) => `x = ${z.toTex()}`).join(",\\ "),
        inputHint: "List all solutions separated by commas, like -2, 5",
        hints: [
          "Get $0$ on one side, factor the other side completely, then use the Zero Product Property.",
          "Set each factor equal to $0$ and solve. Check that you have a solution for every factor.",
          `There are ${vals.length} solutions.`,
        ],
        solution: steps,
        distractors,
        misconceptions: ["sign-error", "missed-solution", "factoring-error"],
        params: { p: poly.toPlain(), zeros: vals.map((z) => z.toNumber()) },
      };
    }),
  verify(q) {
    const p = q.params as { p: string; zeros: number[] };
    const e = parseExpression(p.p, ["x"]);
    return p.zeros.filter((z) => Math.abs(evaluate(e, { x: z }) as number) > 1e-6).map((z) => `f(${z}) != 0`);
  },
};

export const FACTORING_BASICS: QuestionTemplate[] = [gcfTemplate, trinomialTemplate, solveByFactoring];
