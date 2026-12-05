import { Frac, frac } from "@/lib/math/frac";
import { Poly, divisors } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import {
  Retry,
  aTex,
  degreeName,
  distinctInts,
  factoredPlain,
  factoredTex,
  fracAnswer,
  intAnswer,
  polyDistractors,
  polyFromRoots,
  polyGraph,
  root,
  verifyExprAnswer,
  withRetry,
  type Root,
} from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const A_CHOICES: [number, number][] = [
  [1, 2],
  [-1, 2],
  [1, 3],
  [-1, 3],
  [2, 3],
  [-2, 3],
  [1, 4],
  [-1, 4],
  [3, 4],
  [-3, 4],
  [2, 1],
  [-2, 1],
  [3, 1],
  [-3, 1],
  [1, 5],
  [-1, 5],
  [1, 6],
  [-1, 6],
  [1, 8],
  [-1, 8],
  [3, 2],
  [-3, 2],
  [5, 2],
  [1, 9],
  [-2, 9],
];

function behaviorPhrase(r: Frac, m: number): string {
  const v = `$x = ${r.toTex()}$`;
  return m === 1 ? `passes through the $x$-axis at ${v}` : m === 2 ? `bounces off the $x$-axis at ${v}` : `curves (flattens out) as it crosses the $x$-axis at ${v}`;
}

function joinAnd(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

const sortRoots = (rs: Root[]) => [...rs].sort((p, q) => p.r.compare(q.r));

/** P(x0) = prod (x0 - r)^m as an exact Frac. */
function prodAt(roots: readonly Root[], x0: number | Frac): Frac {
  return roots.reduce((acc, { r, m }) => acc.mul(Frac.of(x0).sub(r).pow(m)), frac(1));
}

function evalPlain(plain: string, x: number): number {
  const v = evaluate(parseExpression(plain, ["x"]), { x });
  return typeof v === "number" ? v : NaN;
}

/** Wrong-answer polynomials common to "write from roots" items. */
function rootDistractors(a: Frac, roots: Root[], answer: Poly, expanded: boolean): Distractor[] {
  const wrongSign = polyFromRoots(a, roots.map((x) => root(x.r.neg(), x.m)));
  const noA = polyFromRoots(frac(1), roots);
  const lowered = polyFromRoots(a, roots.map((x) => root(x.r, 1)));
  const raised = polyFromRoots(a, roots.map((x, i) => root(x.r, i === 0 ? x.m + 1 : x.m)));
  const plainOf = (aa: Frac, rr: Root[]) => factoredPlain(aa, rr);
  const out: Distractor[] = [];
  const seen = new Set<string>([answer.toPlain()]);
  const add = (p: Poly, plain: string, misconception: MisconceptionId, feedback: string) => {
    const key = p.toPlain();
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ value: expanded ? key : plain, misconception, feedback });
  };
  add(wrongSign, plainOf(a, roots.map((x) => root(x.r.neg(), x.m))), "sign-error", "Check the signs: a zero at $x = 3$ gives the factor $(x - 3)$, and a zero at $x = -3$ gives $(x + 3)$.");
  if (!a.equals(1)) add(noA, plainOf(frac(1), roots), "concept-misread", "Don't forget the leading coefficient $a$ in front of the factors.");
  if (roots.some((x) => x.m > 1)) add(lowered, plainOf(a, roots.map((x) => root(x.r, 1))), "multiplicity-behavior", "Use the multiplicity that matches the behavior: bounce = squared factor, curve = cubed factor.");
  else add(raised, plainOf(a, roots.map((x, i) => root(x.r, i === 0 ? x.m + 1 : x.m))), "multiplicity-behavior", "A graph that passes straight through has a factor to the first power only.");
  return out.slice(0, 3);
}

/* ------------------------------------------------------------------ */
/* u2.write-from-roots                                                 */
/* ------------------------------------------------------------------ */

/** Pick roots + multiplicities for a "write from roots" task. */
function pickRootSpec(rng: Rng, difficulty: number): { roots: Root[]; a: Frac } {
  let mults: number[];
  if (difficulty === 1) mults = [1, 1];
  else if (difficulty === 2) mults = [1, 1, 1];
  else if (difficulty === 3) mults = rng.pick([[1, 3], [3, 1], [2, 1], [1, 2, 1], [3], [2, 2]]);
  else if (difficulty === 4) mults = rng.pick([[2, 1], [1, 2], [3, 1], [1, 2, 1], [2, 2], [1, 1, 2]]);
  else mults = rng.pick([[1, 3, 2], [3, 2, 1], [2, 3, 1], [1, 2, 2, 1], [3, 2], [1, 3, 1, 1]]);
  const rs = distinctInts(rng, mults.length, difficulty <= 2 ? 8 : 7, true);
  const roots = rs.map((r, i) => root(r, mults[i]!));
  let a = frac(1);
  if (difficulty >= 4) {
    const [n, d] = rng.pick(difficulty === 4 ? A_CHOICES.filter(([, dd]) => dd <= 2) : A_CHOICES);
    a = frac(n, d);
  }
  return { roots, a };
}

export const interceptForm: QuestionTemplate = {
  id: "u2.write-from-roots.intercept-form",
  skillId: "u2.write-from-roots",
  title: "Write a polynomial in intercept form",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const { roots, a } = pickRootSpec(rng, difficulty);
      if (difficulty >= 3 && new Set(roots.map((x) => x.m)).size === 1 && roots.length > 1 && roots[0]!.m === 1) throw new Retry();
      const deg = roots.reduce((s, x) => s + x.m, 0);
      const poly = polyFromRoots(a, roots);
      const sorted = sortRoots(roots);
      const lead = a.equals(1) ? "" : `, with leading coefficient $a = ${a.toTex()}$`;
      let prompt: string;
      if (difficulty <= 2) {
        prompt = `Write a ${degreeName(deg)} function in intercept form with zeros at ${joinAnd(sorted.map((x) => `$x = ${x.r.toTex()}$`))}. Use $a = 1$.`;
      } else {
        prompt = `Write, in intercept form, the equation of a ${degreeName(deg)} polynomial function whose graph ${joinAnd(sorted.map((x) => behaviorPhrase(x.r, x.m)))}${lead}.\n\nUse the smallest multiplicity that fits: pass = 1, bounce = 2, curve = 3.`;
      }
      const stepFactors = sorted.map((x) => ({
        text: x.m === 1 ? `Zero at $x = ${x.r.toTex()}$ gives the factor $${factoredTex(frac(1), [x])}$ (passes through).` : x.m === 2 ? `Zero at $x = ${x.r.toTex()}$ with a bounce means multiplicity 2: $${factoredTex(frac(1), [x])}$.` : `Zero at $x = ${x.r.toTex()}$ that curves means multiplicity 3: $${factoredTex(frac(1), [x])}$.`,
      }));
      return {
        prompt,
        answer: { kind: "expression", expr: factoredPlain(a, roots), variables: ["x"], form: "factored", labels: ["f(x)", "y", "p(x)"], display: `f(x) = ${factoredTex(a, roots)}` },
        answerDisplay: `f(x) = ${factoredTex(a, roots)}`,
        inputHint: "Type in factored form, like 2(x-1)^2(x+3)",
        hints: [
          "Intercept form is $f(x) = a(x - r_1)^{m_1}(x - r_2)^{m_2}\\cdots$. Each zero $r$ becomes a factor $(x - r)$ — note the opposite sign.",
          difficulty >= 3 ? "Pass = exponent 1, bounce = exponent 2, curve = exponent 3. Check that the exponents add up to the degree." : "Write one factor for each zero and multiply them together.",
          `The exponents should add to $${deg}$${a.equals(1) ? "" : ` and the leading coefficient $a = ${a.toTex()}$ goes in front`}.`,
        ],
        solution: [
          ...stepFactors,
          { text: `The exponents add to $${deg}$, so the degree is $${deg}$ as required.` },
          { text: a.equals(1) ? "With $a = 1$ the equation is just the product of the factors." : `Put the leading coefficient $a = ${a.toTex()}$ in front.`, math: `f(x) = ${factoredTex(a, roots)}` },
        ],
        distractors: rootDistractors(a, roots, poly, false),
        misconceptions: ["sign-error", "multiplicity-behavior"],
        params: { roots: roots.map((x) => [x.r.toNumber(), x.m]), a: a.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { roots: [number, number][]; a: number };
    return verifyExprAnswer(q, (x) => p.a * p.roots.reduce((s, [r, m]) => s * (x - r) ** m, 1));
  },
};

export const standardForm: QuestionTemplate = {
  id: "u2.write-from-roots.standard-form",
  skillId: "u2.write-from-roots",
  title: "Write a polynomial in standard form",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 150,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const { roots, a } = pickRootSpec(rng, difficulty);
      const deg = roots.reduce((s, x) => s + x.m, 0);
      if (deg > 5) throw new Retry();
      if (difficulty >= 3 && roots.length === 1) throw new Retry();
      const poly = polyFromRoots(a, roots);
      const sorted = sortRoots(roots);
      const maxCoeff = Math.max(...poly.c.map((c) => Math.abs(c.n)));
      if (maxCoeff > 400) throw new Retry();
      const lead = a.equals(1) ? "" : ` with leading coefficient $${a.toTex()}$`;
      const prompt =
        difficulty <= 2
          ? `Write the ${degreeName(deg)} polynomial with zeros at ${joinAnd(sorted.map((x) => `$${x.r.toTex()}$`))} in standard form. Use $a = 1$.`
          : `Write, in standard form, the ${degreeName(deg)} polynomial${lead} whose graph ${joinAnd(sorted.map((x) => behaviorPhrase(x.r, x.m)))}.\n\nUse pass = 1, bounce = 2, curve = 3.`;
      // Multiply two factors at a time (the teacher's method).
      const factorPolys = sorted.flatMap((x) => Array.from({ length: x.m }, () => new Poly([x.r.neg(), 1])));
      const stepsMath: string[] = [];
      let acc = new Poly([1]);
      factorPolys.forEach((f, i) => {
        acc = acc.mul(f);
        if (i >= 1 && i < factorPolys.length - 1) stepsMath.push(acc.toTex());
      });
      return {
        prompt,
        answer: { kind: "expression", expr: poly.toPlain(), variables: ["x"], form: "expanded", labels: ["f(x)", "y", "p(x)"], display: poly.toTex() },
        answerDisplay: `f(x) = ${poly.toTex()}`,
        inputHint: "Type the expanded polynomial, like x^3 - 2x^2 + 5",
        hints: [
          "First write the intercept form: one factor $(x - r)$ per zero, raised to its multiplicity, times $a$.",
          "Multiply the factors two at a time and combine like terms. Multiply by $a$ last.",
          `The leading term is $${a.equals(1) ? "" : a.equals(-1) ? "-" : a.toTex()}x^{${deg}}$ and the constant term is $${poly.coeff(0).toTex()}$.`,
        ],
        solution: [
          { text: "Write the intercept form from the zeros and multiplicities.", math: `f(x) = ${factoredTex(a, roots)}` },
          { text: "Multiply the factors, two at a time.", math: stepsMath.length ? stepsMath.join(" \\;\\to\\; ") : factorPolys.length === 2 ? new Poly([1]).mul(factorPolys[0]!).mul(factorPolys[1]!).toTex() : "" },
          ...(a.equals(1) ? [] : [{ text: `Multiply every term by $a = ${a.toTex()}$.` }]),
          { text: "Write the polynomial in standard form.", math: `f(x) = ${poly.toTex()}` },
        ].filter((s) => s.text),
        distractors: rootDistractors(a, roots, poly, true).concat(
          a.equals(1)
            ? []
            : polyDistractors(poly, [[new Poly([poly.coeff(0).div(a), ...poly.c.slice(1).map((c, i) => (i === poly.c.length - 2 ? c : c.div(a)))]), "distribution", "Multiply EVERY term by $a$, not just the first term."]]),
        ).slice(0, 3),
        misconceptions: ["sign-error", "distribution"],
        params: { roots: roots.map((x) => [x.r.toNumber(), x.m]), a: a.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { roots: [number, number][]; a: number };
    return verifyExprAnswer(q, (x) => p.a * p.roots.reduce((s, [r, m]) => s * (x - r) ** m, 1));
  },
};

/* ------------------------------------------------------------------ */
/* u2.solve-for-a                                                      */
/* ------------------------------------------------------------------ */

/** Pick (a, x0) so that y0 = a * P(x0) is a modest integer. */
function pickAAndPoint(rng: Rng, roots: Root[], xRange: number, allowZeroX: boolean, maxDen = 9): { a: Frac; x0: number; y0: number; P: Frac } {
  const xs: number[] = [];
  for (let x = -xRange; x <= xRange; x++) if ((allowZeroX || x !== 0) && !roots.some((r) => r.r.equals(x))) xs.push(x);
  for (let t = 0; t < 60; t++) {
    const [n, d] = rng.pick(A_CHOICES.filter(([, dd]) => dd <= maxDen));
    const a = frac(n, d);
    const x0 = rng.pick(xs);
    const P = prodAt(roots, x0);
    const y = a.mul(P);
    if (y.isInteger() && Math.abs(y.toNumber()) <= 36 && y.toNumber() !== 0 && !a.equals(1) && !a.equals(-1)) return { a, x0, y0: y.toNumber(), P };
  }
  throw new Retry();
}

export const aFromPoint: QuestionTemplate = {
  id: "u2.solve-for-a.from-point",
  skillId: "u2.solve-for-a",
  title: "Find a from a point",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["fraction", "numeric"],
  calculator: "none",
  seconds: 100,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const mults = difficulty === 1 ? [1, 1] : difficulty === 2 ? [1, 1, 1] : difficulty === 3 ? rng.pick([[1, 2], [2, 1], [1, 1, 2], [1, 3]]) : difficulty === 4 ? rng.pick([[2, 1, 1], [1, 2], [2, 2], [3, 1]]) : rng.pick([[2, 2, 1], [3, 2], [2, 1, 3], [2, 2]]);
      const rs = distinctInts(rng, mults.length, 7, true);
      const roots = sortRoots(rs.map((r, i) => root(r, mults[i]!)));
      const { a, x0, y0, P } = pickAAndPoint(rng, roots, difficulty >= 4 ? 4 : 5, difficulty >= 4);
      const fac = factoredTex(frac(1), roots);
      const word =
        difficulty === 5
          ? `The path of a model rocket's fin is modeled by $f(x) = a${fac}$, and the point $(${x0}, ${y0})$ lies on its graph.`
          : `The graph of $f(x) = a${fac}$ passes through the point $(${x0}, ${y0})$.`;
      const wrongSignP = prodAt(roots.map((x) => root(x.r.neg(), x.m)), x0);
      const cands: [Frac | null, MisconceptionId, string][] = [
        [wrongSignP.isZero() ? null : frac(y0).div(wrongSignP), "sign-error", "Check the signs when you substitute: with a zero at $x = -3$ the factor is $(x + 3)$, so at $x = 2$ it equals $2 + 3 = 5$."],
        [frac(1).div(a), "fraction-arithmetic", "You solved $y = aP$ for $a$ by multiplying; instead DIVIDE both sides by the product $P$: $a = y \\div P$."],
        [a.neg(), "sign-error", "Check the sign: evaluate each factor at $x = " + x0 + "$ carefully, including any negative results."],
        [frac(y0), "concept-misread", "That is just $y$. The value $a$ is $y$ divided by the product of the factors at $x$."],
      ];
      const distractors: Distractor[] = [];
      const seen = new Set<string>([a.toString()]);
      for (const [v, m, fb] of cands) {
        if (!v || seen.has(v.toString())) continue;
        seen.add(v.toString());
        distractors.push({ value: v.toString(), misconception: m, feedback: fb });
      }
      const factorsAt = roots.map((x) => `(${x0}${x.r.sign() < 0 ? " + " + x.r.abs().toTex() : x.r.isZero() ? "" : " - " + x.r.toTex()})${x.m > 1 ? `^{${x.m}}` : ""}`);
      return {
        prompt: `${word}\n\nFind $a$.`,
        answer: fracAnswer(a),
        answerDisplay: `a = ${a.toTex()}`,
        inputHint: "Enter a fraction or integer in lowest terms, like -3/4",
        hints: [
          "Substitute the $x$- and $y$-values of the point into the equation and solve for $a$.",
          `Evaluate each factor at $x = ${x0}$ first — be careful with signs — then multiply them together.`,
          `The product of the factors at $x = ${x0}$ is $${P.toTex()}$, so $${y0} = a\\cdot(${P.toTex()})$.`,
        ],
        solution: [
          { text: `Substitute $x = ${x0}$ and $y = ${y0}$.`, math: `${y0} = a${factorsAt.join("")}` },
          { text: "Evaluate the factors and multiply.", math: `${y0} = a\\cdot(${P.toTex()})` },
          { text: "Divide both sides by the product.", math: P.equals(1) ? `a = ${a.toTex()}` : `a = \\dfrac{${y0}}{${P.toTex()}} = ${a.toTex()}` },
          { text: "Check: put $a$ back in and confirm the point works.", math: `f(${x0}) = ${a.toTex()}\\cdot(${P.toTex()}) = ${y0}` },
        ],
        distractors,
        misconceptions: ["sign-error", "fraction-arithmetic"],
        params: { roots: roots.map((x) => [x.r.toNumber(), x.m]), x0, y0 },
      };
    }),
  verify(q) {
    const p = q.params as { roots: [number, number][]; x0: number; y0: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const prod = p.roots.reduce((s, [r, m]) => s * (p.x0 - r) ** m, 1);
    return Math.abs(q.answer.value * prod - p.y0) < 1e-9 ? [] : [`a*P = ${q.answer.value * prod} != ${p.y0}`];
  },
};

export const thenEvaluate: QuestionTemplate = {
  id: "u2.solve-for-a.then-evaluate",
  skillId: "u2.solve-for-a",
  title: "Find a, then evaluate",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 130,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const mults = difficulty === 3 ? [1, 1, 1] : difficulty === 4 ? rng.pick([[1, 2], [2, 1, 1], [1, 1, 2]]) : rng.pick([[1, 2, 2], [3, 2], [2, 1, 3]]);
      const rs = distinctInts(rng, mults.length, 6, true);
      const roots = sortRoots(rs.map((r, i) => root(r, mults[i]!)));
      const [n, d] = rng.pick(A_CHOICES);
      const a = frac(n, d);
      if (a.abs().equals(1)) throw new Retry();
      const cand: number[] = [];
      for (let x = -6; x <= 6; x++) {
        if (roots.some((r) => r.r.equals(x))) continue;
        const y = a.mul(prodAt(roots, x));
        if (y.isInteger() && Math.abs(y.toNumber()) <= 80 && !y.isZero()) cand.push(x);
      }
      if (cand.length < 2) throw new Retry();
      const [x0, k] = rng.sample(cand, 2) as [number, number];
      const y0 = a.mul(prodAt(roots, x0)).toNumber();
      const yk = a.mul(prodAt(roots, k)).toNumber();
      const fac = factoredTex(frac(1), roots);
      const P0 = prodAt(roots, x0);
      const Pk = prodAt(roots, k);
      const prompt =
        difficulty === 5
          ? `A polynomial function $f$ has the form $f(x) = a${fac}$ and satisfies $f(${x0}) = ${y0}$.\n\nFind $f(${k})$.`
          : `The function $f(x) = a${fac}$ has $f(${x0}) = ${y0}$.\n\nWhat is $f(${k})$?`;
      const cands: [number, MisconceptionId, string][] = [
        [a.neg().toNumber() * Pk.toNumber(), "sign-error", "Check the sign of $a$: it must satisfy $f(" + x0 + ") = " + y0 + "$."],
        [y0 * Pk.toNumber(), "concept-misread", "Find $a$ first (divide $" + y0 + "$ by the product at $x = " + x0 + "$), then use it at $x = " + k + "$."],
        [Pk.toNumber(), "concept-misread", "Don't forget to multiply by $a$ after evaluating the factors at $x = " + k + "$."],
      ];
      const distractors: Distractor[] = [];
      const seen = new Set<number>([yk]);
      for (const [v, m, fb] of cands) {
        if (!Number.isFinite(v) || seen.has(v)) continue;
        seen.add(v);
        distractors.push({ value: String(v), misconception: m, feedback: fb });
      }
      return {
        prompt,
        answer: intAnswer(yk),
        answerDisplay: `f(${k}) = ${yk}`,
        inputHint: "Enter a number",
        hints: [
          "Use the known point to find $a$ first.",
          `Substitute $x = ${x0}$: $${y0} = a\\cdot P(${x0})$ where $P$ is the product of the factors. Solve for $a$.`,
          `With $a = ${a.toTex()}$, evaluate the factors at $x = ${k}$ and multiply by $a$.`,
        ],
        solution: [
          { text: `Evaluate the product of the factors at $x = ${x0}$.`, math: `P(${x0}) = ${P0.toTex()}` },
          { text: "Solve for $a$.", math: P0.equals(1) ? `a = ${a.toTex()}` : `a = \\dfrac{${y0}}{${P0.toTex()}} = ${a.toTex()}` },
          { text: `Evaluate the factors at $x = ${k}$.`, math: `P(${k}) = ${Pk.toTex()}` },
          { text: `Multiply by $a$.`, math: `f(${k}) = ${a.toTex()}\\cdot(${Pk.toTex()}) = ${yk}` },
        ],
        distractors,
        misconceptions: ["sign-error", "concept-misread"],
        params: { roots: roots.map((x) => [x.r.toNumber(), x.m]), x0, y0, k },
      };
    }),
  verify(q) {
    const p = q.params as { roots: [number, number][]; x0: number; y0: number; k: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const P = (x: number) => p.roots.reduce((s, [r, m]) => s * (x - r) ** m, 1);
    const want = (p.y0 / P(p.x0)) * P(p.k);
    return Math.abs(want - q.answer.value) < 1e-9 ? [] : [`expected ${want}`];
  },
};

/* ------------------------------------------------------------------ */
/* u2.build-from-graph                                                 */
/* ------------------------------------------------------------------ */

function graphBuilder(expanded: boolean): QuestionTemplate["generate"] {
  return ({ rng, difficulty }) =>
    withRetry(() => {
      const mults = difficulty === 1 ? [1, 1] : difficulty === 2 ? rng.pick([[1, 2], [2, 1], [1, 1, 1]]) : difficulty === 3 ? rng.pick([[1, 2, 1], [2, 1, 1], [1, 3], [3, 1]]) : difficulty === 4 ? rng.pick([[2, 2], [1, 3, 1], [2, 1, 2], [3, 2]]) : rng.pick([[2, 3, 1], [3, 2, 1], [2, 2, 2], [1, 3, 2]]);
      const rs = distinctInts(rng, mults.length, difficulty <= 2 ? 5 : 4, difficulty < 4);
      if (rs.some((r, i) => i > 0 && r - rs[i - 1]! < 2)) throw new Retry();
      const roots = rs.map((r, i) => root(r, mults[i]!));
      const deg = mults.reduce((s, m) => s + m, 0);
      if (expanded && deg > 5) throw new Retry();
      // Labeled point: the y-intercept when possible, otherwise another lattice point.
      const hasZeroRoot = rs.includes(0);
      const maxDen = difficulty <= 2 ? 2 : difficulty === 3 ? 4 : 9;
      const pick = pickAAndPoint(rng, roots, 6, true, maxDen);
      let { a, x0, y0 } = pick;
      if (!hasZeroRoot && rng.chance(0.7)) {
        // Try to use the y-intercept.
        for (let t = 0; t < 40; t++) {
          const [n, d] = rng.pick(A_CHOICES.filter(([, dd]) => dd <= maxDen));
          const aa = frac(n, d);
          const yy = aa.mul(prodAt(roots, 0));
          if (yy.isInteger() && Math.abs(yy.toNumber()) <= 36 && !aa.abs().equals(1)) {
            a = aa;
            x0 = 0;
            y0 = yy.toNumber();
            break;
          }
        }
      }
      if (difficulty <= 2 && a.sign() < 0 && rng.chance(0.5)) throw new Retry();
      const poly = polyFromRoots(a, roots);
      const fn = (x: number) => poly.eval(x);
      const plain = factoredPlain(a, roots);
      // The window must contain every intercept AND the labeled point, wherever it lies.
      const lo = Math.min(rs[0]! - 2, x0 - 1);
      const hi = Math.max(rs[rs.length - 1]! + 2, x0 + 1);
      const diagram = polyGraph(
        fn,
        plain,
        lo,
        hi,
        { points: [...roots.map((x) => ({ x: x.r.toNumber(), y: 0 })), { x: x0, y: y0, label: `(${x0}, ${y0})`, tone: "accent" as const }] },
        [rs[0]! - 1, rs[rs.length - 1]! + 1],
        [y0],
      );
      const P = prodAt(roots, x0);
      const sorted = sortRoots(roots);
      const answerPoly = poly;
      const mk = (aa: Frac, rr: Root[]) => (expanded ? polyFromRoots(aa, rr).toPlain() : factoredPlain(aa, rr));
      const cands: [Frac, Root[], MisconceptionId, string][] = [
        [frac(1), roots, "concept-misread", "Use the labeled point to find $a$; it is not always 1."],
        [a, roots.map((x) => root(x.r.neg(), x.m)), "sign-error", "Read the zeros from the graph and use $(x - r)$: a zero at $x = 3$ is the factor $(x - 3)$."],
        [a, roots.map((x) => root(x.r, x.m === 1 ? 2 : 1)), "multiplicity-behavior", "Check each zero: crosses = exponent 1, bounces = exponent 2, flattens = exponent 3."],
        [a.neg(), roots, "sign-error", "Check the sign of $a$ using the point or the end behavior."],
      ];
      const distractors: Distractor[] = [];
      const seen = new Set<string>([answerPoly.toPlain()]);
      for (const [aa, rr, m, fb] of cands) {
        const key = polyFromRoots(aa, rr).toPlain();
        if (seen.has(key)) continue;
        seen.add(key);
        distractors.push({ value: mk(aa, rr), misconception: m, feedback: fb });
      }
      const rootInfo = sorted.map((x) => `$x = ${x.r.toTex()}$ ${x.m === 1 ? "(crosses)" : x.m === 2 ? "(bounces)" : "(flattens as it crosses)"}`);
      const lead = [
        { text: `Read the zeros and the behavior at each: ${rootInfo.join("; ")}. Multiplicities: ${sorted.map((x) => x.m).join(", ")}.` },
        { text: "Write the factors and a leading coefficient $a$.", math: `f(x) = a${factoredTex(frac(1), sorted)}` },
        { text: `Substitute the labeled point $(${x0}, ${y0})$ and solve for $a$.`, math: `${y0} = a(${P.toTex()}) \\;\\Rightarrow\\; a = ${a.toTex()}` },
      ];
      return {
        prompt: expanded
          ? "The graph of a polynomial function is shown. Write its equation in standard form."
          : "The graph of a polynomial function is shown. Write its equation in intercept form.",
        diagram,
        answer: expanded
          ? { kind: "expression", expr: poly.toPlain(), variables: ["x"], form: "expanded", labels: ["f(x)", "y", "p(x)"], display: poly.toTex() }
          : { kind: "expression", expr: plain, variables: ["x"], form: "factored", labels: ["f(x)", "y", "p(x)"], display: factoredTex(a, roots) },
        answerDisplay: expanded ? `f(x) = ${poly.toTex()}` : `f(x) = ${factoredTex(a, roots)}`,
        inputHint: expanded ? "Type the expanded polynomial in x" : "Type in factored form, like (1/2)(x-1)^2(x+3)",
        hints: [
          "List each $x$-intercept and decide how the graph behaves there: passes through (1), bounces (2), flattens (3).",
          "Write $f(x) = a(x - r_1)^{m_1}\\cdots$, then use the labeled point to find $a$.",
          `The product of the factors at $x = ${x0}$ is $${P.toTex()}$, so $a = ${y0} \\div (${P.toTex()})$.`,
        ],
        solution: expanded ? [...lead, { text: "Multiply out and write in standard form.", math: `f(x) = ${poly.toTex()}` }] : [...lead, { text: "Write the final equation.", math: `f(x) = ${factoredTex(a, roots)}` }],
        distractors,
        misconceptions: ["multiplicity-behavior", "sign-error"],
        params: { plain, x0, y0 },
      };
    });
}

function verifyGraphBuild(q: Parameters<NonNullable<QuestionTemplate["verify"]>>[0]): string[] {
  const p = q.params as { plain: string; x0: number; y0: number };
  if (q.answer.kind !== "expression") return ["expected expression"];
  const ans = parseExpression(q.answer.expr, ["x"]);
  const problems: string[] = [];
  const at = (x: number) => {
    const v = evaluate(ans, { x });
    return typeof v === "number" ? v : NaN;
  };
  if (Math.abs(at(p.x0) - p.y0) > 1e-6) problems.push("answer misses the labeled point");
  if (q.diagram?.type === "graph") {
    const { x, y } = q.diagram;
    if (p.x0 < x[0] || p.x0 > x[1] || p.y0 < y[0] || p.y0 > y[1]) problems.push(`labeled point (${p.x0}, ${p.y0}) lies outside the drawn window x ${x} y ${y}`);
  }
  const curve = q.diagram?.type === "graph" ? q.diagram.curves?.[0] : undefined;
  const expr = curve && curve.kind === "fn" ? curve.expr : p.plain;
  for (const x of [-3.3, -1.2, 0.8, 2.7, 4.1]) if (Math.abs(at(x) - evalPlain(expr, x)) > 1e-6 * Math.max(1, Math.abs(at(x)))) problems.push(`differs from drawn curve at ${x}`);
  return problems;
}

export const graphIntercept: QuestionTemplate = {
  id: "u2.build-from-graph.intercept-form",
  skillId: "u2.build-from-graph",
  title: "Write the equation from a graph (intercept form)",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["graph-interpretation", "expression"],
  calculator: "none",
  seconds: 120,
  generate: graphBuilder(false),
  verify: verifyGraphBuild,
};

export const graphStandard: QuestionTemplate = {
  id: "u2.build-from-graph.standard-form",
  skillId: "u2.build-from-graph",
  title: "Write the equation from a graph (standard form)",
  difficulties: [2, 3, 4],
  formats: ["graph-interpretation", "expression"],
  calculator: "none",
  seconds: 180,
  generate: graphBuilder(true),
  verify: verifyGraphBuild,
};

export const WRITE_FROM_ROOTS: QuestionTemplate[] = [interceptForm, standardForm];
export const SOLVE_FOR_A: QuestionTemplate[] = [aFromPoint, thenEvaluate];
export const BUILD_FROM_GRAPH: QuestionTemplate[] = [graphIntercept, graphStandard];
void aTex;
void divisors;
