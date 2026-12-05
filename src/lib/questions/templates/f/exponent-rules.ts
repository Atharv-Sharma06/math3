import { Frac, frac } from "@/lib/math/frac";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { Retry, choiceSpec, fracAnswer, withRetry } from "../u2/helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const SKILL = "f.exponent-rules";

/* ------------------------------------------------------------------ */
/* Monomials c * x^e with rational exponents                           */
/* ------------------------------------------------------------------ */

interface Mono {
  c: Frac;
  e: Frac;
}

const expTex = (e: Frac): string => (e.isInteger() ? `${e.n}` : `\\frac{${e.n}}{${e.d}}`);

/** x^e as LaTeX ("x", "x^{3}", "x^{\\frac{1}{2}}"). */
function powTex(e: Frac): string {
  if (e.isZero()) return "1";
  if (e.equals(1)) return "x";
  return `x^{${expTex(e)}}`;
}

/** LaTeX of c x^e with positive exponents only (fractions for negative exponents). */
function monoTex(m: Mono): string {
  const absE = m.e.abs();
  const neg = m.e.sign() < 0;
  const cAbs = m.c.abs();
  const sign = m.c.sign() < 0 ? "-" : "";
  if (m.e.isZero()) return m.c.toTex();
  if (!neg) return `${sign}${cAbs.equals(1) ? "" : cAbs.toTex()}${powTex(absE)}`;
  const numer = cAbs.isInteger() ? `${cAbs.n}` : cAbs.toTex();
  return `${sign}\\frac{${numer}}{${powTex(absE)}}`;
}

/** Positive-exponent LaTeX of a monomial coefficient/exponent that keeps the exponent as written. */
function rawTex(m: Mono): string {
  const cs = m.c.equals(1) ? "" : m.c.equals(-1) ? "-" : m.c.toTex();
  return `${cs}${powTex(m.e)}`;
}

function monoPlain(m: Mono): string {
  if (m.e.isZero()) return m.c.toString();
  const pw = m.e.equals(1) ? "x" : `x^(${m.e.toString()})`;
  return `(${m.c.toString()})*${pw}`;
}

const mul = (a: Mono, b: Mono): Mono => ({ c: a.c.mul(b.c), e: a.e.add(b.e) });
const div = (a: Mono, b: Mono): Mono => ({ c: a.c.div(b.c), e: a.e.sub(b.e) });
const pow = (a: Mono, n: Frac): Mono => ({ c: n.isInteger() ? a.c.pow(n.n) : (() => { throw new Retry(); })(), e: a.e.mul(n) });

/* ------------------------------------------------------------------ */

export const simplifyExpressions: QuestionTemplate = {
  id: `${SKILL}.simplify`,
  skillId: SKILL,
  title: "Simplify with exponent rules",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 70,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let promptTex: string;
      let plainExpr: string;
      let result: Mono;
      let steps: { text: string; math?: string }[];
      let wrong: [Mono, MisconceptionId, string][] = [];
      const M = (c: number, e: number | Frac): Mono => ({ c: frac(c), e: Frac.of(e) });
      const ps = (m: Mono) => `(${m.c.toString()})*x^(${m.e.toString()})`;
      const rawP = (m: Mono) => rawTex(m);
      if (difficulty === 1) {
        const a = M(rng.nonZero(7), rng.int(2, 8));
        const b = M(rng.nonZero(5), rng.int(2, 8));
        result = mul(a, b);
        promptTex = `\\left(${rawP(a)}\\right)\\left(${rawP(b)}\\right)`;
        plainExpr = `${ps(a)}*${ps(b)}`;
        steps = [
          { text: "Multiply the coefficients." , math: `${a.c.toTex()}\\cdot ${b.c.toTex().startsWith("-") ? `(${b.c.toTex()})` : b.c.toTex()} = ${result.c.toTex()}` },
          { text: "Same base, so ADD the exponents.", math: `x^{${a.e.n}}\\cdot x^{${b.e.n}} = x^{${a.e.n}+${b.e.n}} = x^{${result.e.n}}` },
        ];
        wrong = [
          [{ c: result.c, e: a.e.mul(b.e) }, "exponent-rules", "When you multiply powers with the same base, ADD the exponents; multiplying them is for a power of a power."],
          [{ c: a.c.add(b.c), e: result.e }, "arithmetic", "Multiply the coefficients (do not add them)."],
        ];
      } else if (difficulty === 2) {
        const kind = rng.pick(["quot", "pow", "mixed"]);
        if (kind === "quot") {
          const d = M(rng.nonZero(4, 2), rng.int(2, 5));
          const q = rng.nonZero(5);
          const n = M(d.c.n * q, d.e.n + rng.int(1, 6));
          result = div(n, d);
          promptTex = `\\dfrac{${rawP(n)}}{${rawP(d)}}`;
          plainExpr = `(${ps(n)})/(${ps(d)})`;
          steps = [
            { text: "Divide the coefficients.", math: `${n.c.toTex()} \\div ${d.c.toTex()} = ${result.c.toTex()}` },
            { text: "Same base, so SUBTRACT the exponents (top minus bottom).", math: `x^{${n.e.n} - ${d.e.n}} = ${result.e.n === 1 ? "x" : `x^{${result.e.n}}`}` },
          ];
          wrong = [
            [{ c: result.c, e: n.e.div(d.e) }, "exponent-rules", "Dividing powers with the same base SUBTRACTS the exponents."],
            [{ c: result.c, e: d.e.sub(n.e) }, "exponent-rules", "Subtract in the right order: (top exponent) minus (bottom exponent)."],
          ];
        } else if (kind === "pow") {
          const a = M(1, rng.int(2, 6));
          const n = rng.int(2, 5);
          result = pow(a, frac(n));
          promptTex = `\\left(x^{${a.e.n}}\\right)^{${n}}`;
          plainExpr = `(x^${a.e.n})^${n}`;
          steps = [{ text: "Power of a power: MULTIPLY the exponents.", math: `\\left(x^{${a.e.n}}\\right)^{${n}} = x^{${a.e.n}\\cdot ${n}} = x^{${result.e.n}}` }, { text: "Write the result.", math: monoTex(result) }];
          wrong = [
            [{ c: result.c, e: a.e.add(frac(n)) }, "exponent-rules", "A power of a power MULTIPLIES the exponents; adding is for products of like bases."],
            [{ c: result.c, e: a.e.pow(n) }, "exponent-rules", "Multiply the exponents; do not raise one to the other."],
          ];
        } else {
          const a = M(rng.nonZero(3, 2), rng.int(2, 4));
          const n = rng.int(2, 3);
          const b = M(rng.nonZero(4), rng.int(1, 5));
          result = mul(pow(a, frac(n)), b);
          promptTex = `\\left(${rawP(a)}\\right)^{${n}}\\left(${rawP(b)}\\right)`;
          plainExpr = `(${ps(a)})^${n}*${ps(b)}`;
          steps = [
            { text: "Raise EVERYTHING inside the parentheses to the power, including the coefficient.", math: `\\left(${rawP(a)}\\right)^{${n}} = ${monoTex(pow(a, frac(n)))}` },
            { text: "Multiply: multiply coefficients and add exponents.", math: monoTex(result) },
          ];
          wrong = [
            [mul({ c: a.c, e: a.e.mul(frac(n)) }, b), "exponent-rules", "The exponent applies to the coefficient too: $(3x^2)^2 = 9x^4$, not $3x^4$."],
            [mul({ c: a.c.pow(n), e: a.e.add(frac(n)) }, b), "exponent-rules", "For a power of a power, MULTIPLY the exponents."],
          ];
        }
      } else if (difficulty === 3) {
        const a = M(rng.pick([2, 3, -2]), rng.int(2, 4));
        const n = rng.int(2, 3);
        const den = M(rng.pick([2, 4, 3, 6]), rng.int(2, 6));
        const top = mul(pow(a, frac(n)), M(rng.nonZero(3), rng.int(1, 4)));
        const q = div(top, den);
        if (!q.c.isInteger() && q.c.d > 9) throw new Retry();
        result = q;
        promptTex = `\\dfrac{\\left(${rawP(a)}\\right)^{${n}}\\cdot \\left(${rawP({ c: top.c.div(a.c.pow(n)), e: top.e.sub(a.e.mul(frac(n))) })}\\right)}{${rawP(den)}}`;
        plainExpr = `((${ps(a)})^${n}*${ps({ c: top.c.div(a.c.pow(n)), e: top.e.sub(a.e.mul(frac(n))) })})/(${ps(den)})`;
        steps = [
          { text: "Simplify the numerator first: raise the parentheses to the power, then multiply.", math: monoTex(top) },
          { text: "Divide: divide the coefficients and subtract the exponents (top minus bottom).", math: monoTex(result) },
        ];
        wrong = [
          [div({ c: top.c, e: top.e }, { c: den.c, e: den.e.neg() }), "exponent-rules", "Subtract the exponents when dividing: $x^a \\div x^b = x^{a-b}$."],
          [{ c: result.c, e: top.e.mul(frac(1)).add(den.e) }, "exponent-rules", "Division subtracts exponents; it does not add them."],
        ];
      } else if (difficulty === 4) {
        // Negative exponents; answer written with positive exponents.
        const kind = rng.pick(["prod", "pow", "quot"]);
        if (kind === "prod") {
          const a = M(rng.nonZero(5), -rng.int(2, 7));
          const b = M(rng.nonZero(4), rng.int(1, 5));
          result = mul(a, b);
          promptTex = `\\left(${rawP(a)}\\right)\\left(${rawP(b)}\\right)`;
          plainExpr = `${ps(a)}*${ps(b)}`;
          steps = [{ text: "Multiply coefficients and add the exponents (a negative exponent is fine to add).", math: `${result.c.equals(1) ? "" : result.c.equals(-1) ? "-" : result.c.toTex()}x^{${a.e.n} + ${b.e.n}} = ${rawTex(result)}` }, { text: "Rewrite with positive exponents if needed: $x^{-n} = 1/x^{n}$.", math: monoTex(result) }];
          wrong = [[{ c: result.c, e: result.e.neg() }, "sign-error", "A negative exponent does NOT change the sign of the base; add the exponents first."], [{ c: result.c, e: a.e.mul(b.e) }, "exponent-rules", "Add the exponents when multiplying."]];
        } else if (kind === "pow") {
          const a = M(rng.nonZero(3, 2), -rng.int(1, 4));
          const n = rng.int(2, 3);
          result = pow(a, frac(n));
          promptTex = `\\left(${rawP(a)}\\right)^{${n}}`;
          plainExpr = `(${ps(a)})^${n}`;
          steps = [{ text: "Raise the coefficient to the power and multiply the exponents.", math: rawTex(result) }, { text: "Move $x$ to the denominator to make the exponent positive.", math: monoTex(result) }];
          wrong = [[{ c: a.c, e: result.e }, "exponent-rules", "The exponent applies to the coefficient too."], [{ c: result.c, e: result.e.neg() }, "sign-error", "$x^{-6}$ is $1/x^6$; do not flip the sign of the exponent as if it were a coefficient."]];
        } else {
          const n = M(rng.nonZero(6, 2) * 2, rng.int(1, 4));
          const d = M(rng.pick([2, 4, -2]), rng.int(5, 9));
          result = div(n, d);
          if (!result.c.isInteger()) throw new Retry();
          promptTex = `\\dfrac{${rawP(n)}}{${rawP(d)}}`;
          plainExpr = `(${ps(n)})/(${ps(d)})`;
          steps = [{ text: "Divide coefficients; subtract exponents (top minus bottom). The exponent becomes negative.", math: rawTex(result) }, { text: "A negative exponent means the power belongs in the denominator.", math: monoTex(result) }];
          wrong = [[{ c: result.c, e: result.e.neg() }, "exponent-rules", "Top minus bottom: the bigger exponent is in the denominator, so the result stays in the denominator."], [{ c: result.c, e: n.e.add(d.e).neg() }, "exponent-rules", "Subtract the exponents; do not add them."]];
        }
        if (result.e.sign() >= 0 && difficulty === 4 && false) throw new Retry();
      } else {
        // Rational exponents.
        const choices: [number, number][] = [[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [3, 2], [5, 2]];
        const [p1, q1] = rng.pick(choices);
        const [p2, q2] = rng.pick(choices);
        const kind = rng.pick(["prod", "pow", "quot"]);
        const a = M(1, frac(p1, q1));
        const b = M(1, frac(p2, q2));
        if (kind === "prod") {
          result = mul(a, b);
          promptTex = `x^{${expTex(a.e)}}\\cdot x^{${expTex(b.e)}}`;
          plainExpr = `x^(${a.e.toString()})*x^(${b.e.toString()})`;
          steps = [{ text: "Same base: ADD the exponents. Use a common denominator.", math: `${expTex(a.e)} + ${expTex(b.e)} = ${expTex(result.e)}` }, { text: "Write the result.", math: monoTex(result) }];
          wrong = [[{ c: frac(1), e: a.e.mul(b.e) }, "exponent-rules", "Multiplying powers of the same base ADDS the exponents."], [{ c: frac(1), e: frac(a.e.n + b.e.n, a.e.d + b.e.d) }, "fraction-arithmetic", "Add fractions with a common denominator; do not add numerators and denominators separately."]];
        } else if (kind === "pow") {
          result = { c: frac(1), e: a.e.mul(b.e) };
          promptTex = `\\left(x^{${expTex(a.e)}}\\right)^{${expTex(b.e)}}`;
          plainExpr = `(x^(${a.e.toString()}))^(${b.e.toString()})`;
          steps = [{ text: "Power of a power: MULTIPLY the exponents.", math: `${expTex(a.e)}\\cdot ${expTex(b.e)} = ${expTex(result.e)}` }, { text: "Write the result.", math: monoTex(result) }];
          wrong = [[{ c: frac(1), e: a.e.add(b.e) }, "exponent-rules", "A power of a power MULTIPLIES the exponents."], [{ c: frac(1), e: a.e.div(b.e) }, "fraction-arithmetic", "Multiply the two exponents; do not divide them."]];
        } else {
          result = { c: frac(1), e: a.e.sub(b.e) };
          promptTex = `\\dfrac{x^{${expTex(a.e)}}}{x^{${expTex(b.e)}}}`;
          plainExpr = `x^(${a.e.toString()})/x^(${b.e.toString()})`;
          steps = [{ text: "Same base: SUBTRACT the exponents (top minus bottom).", math: `${expTex(a.e)} - ${expTex(b.e)} = ${expTex(result.e)}` }, { text: "Write the result with a positive exponent.", math: monoTex(result) }];
          wrong = [[{ c: frac(1), e: a.e.add(b.e) }, "exponent-rules", "Dividing powers of the same base SUBTRACTS the exponents."], [{ c: frac(1), e: b.e.sub(a.e) }, "exponent-rules", "Top minus bottom, in that order."]];
        }
        if (result.e.isZero() || (kind !== "quot" && result.e.equals(1))) throw new Retry();
      }
      if (result.e.isZero()) throw new Retry();
      const sample = difficulty === 5 ? { min: 0.5, max: 4 } : { min: 0.6, max: 4 };
      const distractors: Distractor[] = [];
      const seen = new Set<string>([`${result.c.toString()}|${result.e.toString()}`]);
      for (const [w, m, fb] of wrong) {
        const key = `${w.c.toString()}|${w.e.toString()}`;
        if (seen.has(key) || w.e.isZero()) continue;
        seen.add(key);
        distractors.push({ value: monoPlain(w), misconception: m, feedback: fb });
      }
      return {
        prompt: `Simplify. Write your answer with positive exponents.\n\n$$${promptTex}$$`,
        answer: { kind: "expression", expr: monoPlain(result), variables: ["x"], display: monoTex(result), sample },
        answerDisplay: monoTex(result),
        inputHint: "Type like 6x^7 or 3/x^2",
        hints: [
          difficulty === 5 ? "The same rules work for fractional exponents: add when multiplying, subtract when dividing, multiply for a power of a power." : "Product rule: add exponents. Quotient rule: subtract exponents. Power rule: multiply exponents.",
          "Handle the coefficients (numbers) separately from the powers of $x$.",
          `The final exponent on $x$ is $${expTex(result.e.abs())}$${result.e.sign() < 0 ? " and it belongs in the denominator" : ""}.`,
        ],
        solution: steps,
        distractors,
        misconceptions: ["exponent-rules", "sign-error"],
        params: { expr: plainExpr },
      };
    }),
  verify(q) {
    const p = q.params as { expr: string };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const e = parseExpression(p.expr, ["x"]);
    const a = parseExpression(q.answer.expr, ["x"]);
    return [0.8, 1.7, 2.6, 3.4].filter((x) => Math.abs((evaluate(a, { x }) as number) - (evaluate(e, { x }) as number)) > 1e-6 * Math.max(1, Math.abs(evaluate(e, { x }) as number))).map((x) => `differs at ${x}`);
  },
};

/* ------------------------------------------------------------------ */

export const evaluatePowers: QuestionTemplate = {
  id: `${SKILL}.evaluate`,
  skillId: SKILL,
  title: "Evaluate zero, negative and rational exponents",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 60,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let baseTex: string;
      let value: Frac;
      let exponent: Frac;
      let base: Frac;
      let steps: { text: string; math?: string }[];
      let wrong: [Frac, MisconceptionId, string][];
      const perfect = (n: number, k: number) => Math.pow(n, k);
      if (difficulty === 1) {
        const zero = rng.chance(0.4);
        base = frac(rng.pick([2, 3, 4, 5, 10, -2, -3]));
        exponent = zero ? frac(0) : frac(-rng.int(1, 3));
        value = base.pow(exponent.n);
        baseTex = base.n < 0 ? `(${base.n})` : `${base.n}`;
        steps = zero
          ? [{ text: "A number to the power 0 means 'no factors left', which is 1 by the quotient rule: $b^n \\div b^n = b^0 = 1$." }, { text: "Any non-zero base to the power 0 is 1.", math: `${baseTex}^{0} = 1` }]
          : [{ text: "A negative exponent means reciprocal: $b^{-n} = 1/b^{n}$.", math: `${baseTex}^{${exponent.n}} = \\dfrac{1}{${baseTex}^{${-exponent.n}}} = ${value.toTex()}` }, { text: "Evaluate the power.", math: value.toTex() }];
        wrong = zero
          ? [[frac(0), "exponent-rules", "A zero exponent gives 1, not 0."], [base, "exponent-rules", "A zero exponent gives 1 for any non-zero base."]]
          : [[base.pow(-exponent.n).neg(), "sign-error", "A negative exponent does not make the answer negative; it means take the reciprocal."], [frac(base.n * exponent.n), "exponent-rules", "$b^{-n}$ is NOT $b\\cdot(-n)$: it is $1/b^n$."]];
      } else if (difficulty === 2) {
        const a = rng.int(1, 4);
        const b = rng.int(2, 5);
        if (a === b) throw new Retry();
        base = frac(a, b);
        if (base.d === 1) throw new Retry(); // e.g. 4/2: show a genuine fraction
        exponent = frac(-rng.int(1, 3));
        value = base.pow(exponent.n);
        baseTex = `\\left(${base.toTex()}\\right)`;
        steps = [{ text: "A negative exponent flips the fraction.", math: `${baseTex}^{${exponent.n}} = \\left(${base.pow(-1).toTex()}\\right)^{${-exponent.n}}` }, { text: "Raise numerator and denominator to the power.", math: value.toTex() }];
        wrong = [[base.pow(-exponent.n), "exponent-rules", "A negative exponent flips the fraction first (take the reciprocal)."], [value.neg(), "sign-error", "A negative exponent does not make the value negative."]];
      } else if (difficulty === 3) {
        const r = rng.int(2, 4);
        const n = rng.pick([2, 3]);
        const m = rng.int(1, 3);
        if (m === n) throw new Retry(); // m/n = 1 would display as the trivial exponent 1
        base = frac(perfect(r, n));
        exponent = frac(m, n);
        value = frac(r).pow(m);
        baseTex = `${base.n}`;
        steps = [{ text: `The denominator of the exponent is the root, the numerator is the power: $b^{m/n} = (\\sqrt[n]{b})^{m}$.`, math: `${baseTex}^{${exponent.toTex().replace(/\\frac\{(\d+)\}\{(\d+)\}/, "\\frac{$1}{$2}")}} = \\left(\\sqrt${n === 2 ? "" : `[${n}]`}{${baseTex}}\\right)^{${m}}` }, { text: "Take the root first, then the power.", math: `${r}^{${m}} = ${value.toTex()}` }];
        wrong = [[frac(base.n * m, n), "exponent-rules", "A fractional exponent means a ROOT and a power, not multiplication."], [frac(r).pow(m * n), "exponent-rules", "The denominator is the root index: take that root, not the power."]];
      } else if (difficulty === 4) {
        const r = rng.int(2, 4);
        const n = rng.pick([2, 3]);
        const m = rng.int(1, 3);
        if (m === n) throw new Retry(); // -m/n = -1 would display as a plain negative integer exponent
        base = frac(perfect(r, n));
        exponent = frac(-m, n);
        value = frac(1).div(frac(r).pow(m));
        baseTex = `${base.n}`;
        steps = [{ text: "Negative exponent: take the reciprocal.", math: `${baseTex}^{-\\frac{${m}}{${n}}} = \\dfrac{1}{${baseTex}^{\\frac{${m}}{${n}}}}` }, { text: `Evaluate the fractional power: the ${n === 2 ? "square" : "cube"} root, then the power.`, math: `\\dfrac{1}{${r}^{${m}}} = ${value.toTex()}` }];
        wrong = [[frac(r).pow(m), "exponent-rules", "The negative exponent means reciprocal: the answer is a fraction."], [value.neg(), "sign-error", "A negative exponent does not make the answer negative."]];
      } else {
        const r = frac(rng.int(2, 3), rng.int(2, 4));
        if (r.isInteger() || r.d === 1) throw new Retry();
        const n = rng.pick([2, 3]);
        const m = rng.int(1, 3);
        if (m === n) throw new Retry();
        base = r.pow(n);
        exponent = frac(-m, n);
        value = r.pow(-m);
        baseTex = `\\left(${base.toTex()}\\right)`;
        steps = [{ text: "A negative exponent flips the fraction.", math: `${baseTex}^{-\\frac{${m}}{${n}}} = \\left(${base.pow(-1).toTex()}\\right)^{\\frac{${m}}{${n}}}` }, { text: `Take the ${n === 2 ? "square" : "cube"} root of numerator and denominator${m === 1 ? "" : `, then raise to the power ${m}`}.`, math: `\\left(${r.pow(-1).toTex()}\\right)^{${m}} = ${value.toTex()}` }];
        wrong = [[r.pow(m), "exponent-rules", "The negative exponent flips the fraction."], [value.pow(-1).neg(), "sign-error", "The value is positive: a negative exponent means reciprocal, not negative."]];
      }
      const text = exponent.isInteger() ? `${exponent.n}` : `${exponent.n < 0 ? "-" : ""}\\frac{${Math.abs(exponent.n)}}{${exponent.d}}`;
      if (!Number.isFinite(value.toNumber()) || Math.abs(value.n) > 5000 || value.d > 5000) throw new Retry();
      const distractors: Distractor[] = [];
      const seen = new Set<string>([value.toString()]);
      for (const [v, m, fb] of wrong) {
        if (seen.has(v.toString())) continue;
        seen.add(v.toString());
        distractors.push({ value: v.toString(), misconception: m, feedback: fb });
      }
      return {
        prompt: `Evaluate: $${baseTex}^{${text}}$`,
        answer: fracAnswer(value),
        answerDisplay: value.toTex(),
        inputHint: "Enter an integer or a fraction like 1/8",
        hints: [
          difficulty <= 2 ? "Zero exponent: the value is 1. Negative exponent: take the reciprocal and make the exponent positive." : "$b^{m/n}$ means the $n$th root of $b$, raised to the power $m$.",
          difficulty >= 4 ? "Handle the negative sign first (reciprocal), then the fractional exponent." : "Do the reciprocal or the root first, then the whole-number power.",
          `The answer is $${value.toTex()}$.`.replace(/The answer is .*/, `The final value has ${value.isInteger() ? "no" : "a"} denominator ${value.isInteger() ? "(it is a whole number)" : `of $${value.d}$`}.`),
        ],
        solution: steps,
        distractors,
        misconceptions: ["exponent-rules", "sign-error"],
        params: { base: base.toNumber(), exp: exponent.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { base: number; exp: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = Math.pow(p.base, p.exp);
    return Math.abs(v - q.answer.value) < 1e-9 * Math.max(1, Math.abs(v)) ? [] : [`Math.pow gives ${v}`];
  },
};

/* ------------------------------------------------------------------ */

export const equivalentForms: QuestionTemplate = {
  id: `${SKILL}.equivalent-form`,
  skillId: SKILL,
  title: "Choose the equivalent expression",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 70,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const M = (c: number, e: number): Mono => ({ c: frac(c), e: frac(e) });
      const a = M(rng.pick([2, 3, -2, 4]), rng.int(2, 4));
      const n = rng.int(2, 3);
      const b = M(rng.nonZero(3), rng.int(1, 5) * (difficulty >= 4 ? -1 : 1));
      const dn = difficulty >= 3 ? M(rng.pick([2, 4, 3]), rng.int(1, 4)) : null;
      const res = mul(pow(a, frac(n)), b);
      let promptTex = `\\left(${rawTex(a)}\\right)^{${n}}\\left(${rawTex(b)}\\right)`;
      let correctMono = res;
      const wrongs: Mono[] = [
        mul({ c: a.c, e: a.e.mul(frac(n)) }, b),
        mul({ c: a.c.pow(n), e: a.e.add(frac(n)) }, b),
        mul({ c: a.c.mul(n), e: a.e.mul(frac(n)) }, b),
        { c: res.c, e: res.e.neg() },
        mul({ c: a.c.pow(n), e: a.e.mul(frac(n)) }, { c: b.c, e: b.e.neg() }),
      ];
      if (dn) {
        if (!res.c.div(dn.c).isInteger() && difficulty < 5) throw new Retry();
        correctMono = div(res, dn);
        promptTex = `\\dfrac{${promptTex}}{${rawTex(dn)}}`;
        wrongs.push(div({ c: res.c, e: res.e }, { c: dn.c, e: dn.e.neg() }), { c: res.c.div(dn.c), e: res.e.add(dn.e) });
        for (let i = 0; i < wrongs.length; i++) if (i < 5) wrongs[i] = div(wrongs[i]!, dn);
      }
      if (correctMono.e.isZero() || !correctMono.c.isInteger()) throw new Retry();
      const label = (m: Mono) => `$${m.e.isZero() ? m.c.toTex() : monoTex(m)}$`;
      const fbs: [string, MisconceptionId][] = [
        ["The exponent applies to the coefficient as well: raise it to the power too.", "exponent-rules"],
        ["For a power of a power, MULTIPLY the exponents.", "exponent-rules"],
        ["The coefficient is raised to the power, not multiplied by it.", "exponent-rules"],
        ["A negative exponent is determined by adding exponents; do not flip the sign of the result.", "sign-error"],
        ["Check the sign of the exponent on the second factor.", "sign-error"],
        ["Division subtracts exponents.", "exponent-rules"],
        ["Divide the coefficients and subtract exponents.", "exponent-rules"],
      ];
      const spec = choiceSpec(
        rng,
        label(correctMono),
        wrongs.map((w, i) => ({ label: label(w), misconception: fbs[i]![1], feedback: fbs[i]![0] })),
      );
      return {
        prompt: `Which expression is equivalent to the following, written with positive exponents?\n\n$$${promptTex}$$`,
        answer: spec,
        answerDisplay: monoTex(correctMono),
        hints: [
          "Apply the power rule to the parentheses first, including the coefficient.",
          "Multiply coefficients and add the exponents of $x$; if dividing, divide coefficients and subtract exponents.",
          `The exponent on $x$ in the answer is $${expTex(correctMono.e)}$.`,
        ],
        solution: [
          { text: "Raise the parentheses to the power: coefficient to the power, exponents multiplied.", math: monoTex(pow(a, frac(n))) },
          { text: `Combine with the other factor${dn ? " and divide" : ""}.`, math: monoTex(correctMono) },
        ],
        misconceptions: ["exponent-rules", "sign-error"],
        params: { a: [a.c.toNumber(), a.e.toNumber()], n, b: [b.c.toNumber(), b.e.toNumber()], dn: dn ? [dn.c.toNumber(), dn.e.toNumber()] : null },
      };
    }),
  verify(q) {
    const p = q.params as { a: [number, number]; n: number; b: [number, number]; dn: [number, number] | null };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const x = 1.7;
    const orig = (p.a[0] * x ** p.a[1]) ** p.n * (p.b[0] * x ** p.b[1]) / (p.dn ? p.dn[0] * x ** p.dn[1] : 1);
    const c = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!.label;
    const m = /^\$(-?)(\\frac\{(\d+)\}\{x(?:\^\{(\d+)\})?\}|(\d*)x(?:\^\{(\d+)\})?|(\d+))\$$/.exec(c);
    if (!m) return [`cannot parse correct label ${c}`];
    const sign = m[1] ? -1 : 1;
    let val: number;
    if (m[3] !== undefined) val = sign * (Number(m[3]) / x ** Number(m[4] ?? 1));
    else if (m[7] !== undefined) val = sign * Number(m[7]);
    else val = sign * (m[5] === "" ? 1 : Number(m[5])) * x ** Number(m[6] ?? 1);
    return Math.abs(val - orig) < 1e-6 * Math.max(1, Math.abs(orig)) ? [] : [`value ${val} vs original ${orig}`];
  },
};

export const EXPONENT_RULES: QuestionTemplate[] = [simplifyExpressions, evaluatePowers, equivalentForms];
export type { Rng };
