import { Frac, frac, gcd } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { polyTex, simplifySqrt } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { ChoiceOption, ComplexValue, Distractor, Question, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { Retry, factoredPlain, root, withRetry } from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

/** (x - r) written without a double minus, e.g. x + 6 for r = -6. */
const linFacZ = (r: Frac) => (r.sign() < 0 ? `x + ${r.abs().toTex()}` : `x - ${r.toTex()}`);

/* ------------------------------------------------------------------ */
/* Exact roots of quadratics (rational, irrational, complex)           */
/* ------------------------------------------------------------------ */

type ZVal = number | ComplexValue;

interface QZeros {
  values: ZVal[];
  exact: string[];
  tex: string[];
  kind: "rational" | "irrational" | "complex";
}

function radTex(c: Frac, m: number): string {
  const p = Math.abs(c.n);
  const top = m === 1 ? `${p}` : `${p === 1 ? "" : p}\\sqrt{${m}}`;
  if (m === 1 && p === 1 && c.d === 1) return "";
  return c.d === 1 ? top : `\\frac{${top}}{${c.d}}`;
}

function radPlain(c: Frac, m: number): string {
  return m === 1 ? `(${c.abs().toString()})` : `(${c.abs().toString()})*sqrt(${m})`;
}

/** Zeros of a x^2 + b x + c. */
function quadZeros(a: number, b: number, c: number): QZeros {
  const D = b * b - 4 * a * c;
  const { outside, inside } = simplifySqrt(Math.abs(D));
  const p = frac(-b, 2 * a);
  const q = frac(outside, 2 * Math.abs(a));
  if (D >= 0 && inside === 1) {
    const r1 = frac(-b + outside, 2 * a);
    const r2 = frac(-b - outside, 2 * a);
    const rs = D === 0 ? [r1] : [r1, r2];
    return { values: rs.map((r) => r.toNumber()), exact: rs.map((r) => r.toString()), tex: rs.map((r) => r.toTex()), kind: "rational" };
  }
  const pT = p.isZero() ? "" : p.toTex();
  const pP = p.isZero() ? "" : p.toString();
  if (D > 0) {
    const im = q.toNumber() * Math.sqrt(inside);
    return {
      values: [p.toNumber() + im, p.toNumber() - im],
      exact: [`${pP}${pP ? "+" : ""}${radPlain(q, inside)}`, `${pP}-${radPlain(q, inside)}`],
      tex: [`${pT}${pT ? " + " : ""}${radTex(q, inside)}`, `${pT}${pT ? " - " : "-"}${radTex(q, inside)}`],
      kind: "irrational",
    };
  }
  const im = q.toNumber() * Math.sqrt(inside);
  return {
    values: [{ re: p.toNumber(), im }, { re: p.toNumber(), im: -im }],
    exact: [`${pP}${pP ? "+" : ""}${radPlain(q, inside)}*i`, `${pP}-${radPlain(q, inside)}*i`],
    tex: [`${pT}${pT ? " + " : ""}${radTex(q, inside)}i`, `${pT}${pT ? " - " : "-"}${radTex(q, inside)}i`],
    kind: "complex",
  };
}

const ratZero = (r: Frac) => ({ value: r.toNumber() as ZVal, exact: r.toString(), tex: r.toTex() });

/** Combine several groups of zeros into one set spec. */
function setSpec(parts: { values: ZVal[]; exact: string[]; tex: string[] }[]) {
  return {
    kind: "set" as const,
    values: parts.flatMap((p) => p.values),
    exact: parts.flatMap((p) => p.exact),
    display: parts.flatMap((p) => p.tex).join(",\\ "),
  };
}

/** Is a ZVal approximately a root of the polynomial (numerically, complex-aware)? */
function polyAt(co: number[], z: ZVal): { re: number; im: number } {
  const w = typeof z === "number" ? { re: z, im: 0 } : z;
  let re = 0;
  let im = 0;
  for (const c of co) {
    const nre = re * w.re - im * w.im + c;
    const nim = re * w.im + im * w.re;
    re = nre;
    im = nim;
  }
  return { re, im };
}

function verifyZeros(q: Question, expectCount?: number): string[] {
  const p = q.params as { f: number[] };
  const a = q.answer;
  if (a.kind !== "set") return ["expected set"];
  const problems: string[] = [];
  for (const z of a.values) {
    const v = polyAt(p.f, z);
    const scale = Math.max(1, ...p.f.map((c) => Math.abs(c)));
    if (Math.hypot(v.re, v.im) > 1e-7 * scale * 100) problems.push(`f(${JSON.stringify(z)}) = ${JSON.stringify(v)}`);
  }
  if (expectCount !== undefined && a.values.length !== expectCount) problems.push(`expected ${expectCount} zeros`);
  return problems;
}

/** Distractor strings for set answers: drop any that equal the real answer. */
function setDistractors(answer: string[], cands: [string[], MisconceptionId, string][]): Distractor[] {
  const key = (xs: string[]) => [...xs].sort().join("|");
  const out: Distractor[] = [];
  const seen = new Set<string>([key(answer)]);
  for (const [xs, m, fb] of cands) {
    if (xs.length === 0) continue;
    const k = key(xs);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push({ value: xs.join(", "), misconception: m, feedback: fb });
  }
  return out.slice(0, 3);
}

/* ------------------------------------------------------------------ */
/* u2.special-factoring                                                */
/* ------------------------------------------------------------------ */

const SF = "u2.special-factoring";

const cubeRoot = (n: number) => Math.round(Math.cbrt(n));

export const squaresAndCubes: QuestionTemplate = {
  id: `${SF}.squares-cubes`,
  skillId: SF,
  title: "Factor a difference of squares or a sum/difference of cubes",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 120,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      if (difficulty === 1) {
        const a = rng.pick([1, 1, 2, 3, 4, 5]);
        const b = rng.int(1, 9);
        if (a === 1 && b === 1) throw new Retry();
        if (gcd(a, b) !== 1) throw new Retry();
        const expr = new Poly([-b * b, 0, a * a]);
        const f1 = new Poly([-b, a]);
        const f2 = new Poly([b, a]);
        const ans = `(${f1.toPlain()})*(${f2.toPlain()})`;
        return {
          prompt: `Factor completely: $${polyTex(expr.high())}$`,
          answer: { kind: "expression", expr: ans, variables: ["x"], form: "factored", display: `(${polyTex(f1.high())})(${polyTex(f2.high())})` },
          answerDisplay: `(${polyTex(f1.high())})(${polyTex(f2.high())})`,
          inputHint: "Type the product of the factors, like (x-3)(x+3)",
          hints: [
            "Look for a difference of two perfect squares: $a^2 - b^2$.",
            "$a^2 - b^2 = (a - b)(a + b)$. Find $a$ and $b$ by taking the square root of each term.",
            `Here $a = ${a === 1 ? "x" : `${a}x`}$ and $b = ${b}$.`,
          ],
          solution: [
            { text: `Both terms are perfect squares: $${polyTex(expr.high())} = (${a === 1 ? "x" : `${a}x`})^{2} - ${b}^{2}$.` },
            { text: "Apply $a^2 - b^2 = (a - b)(a + b)$.", math: `(${polyTex(f1.high())})(${polyTex(f2.high())})` },
          ],
          distractors: [
            { value: `(${f1.toPlain()})^2`, misconception: "factoring-error", feedback: "A difference of squares factors into a minus factor AND a plus factor: $(a - b)(a + b)$." },
            { value: `(${f2.toPlain()})^2`, misconception: "factoring-error", feedback: "A difference of squares factors into a minus factor AND a plus factor: $(a - b)(a + b)$." },
          ],
          misconceptions: ["factoring-error"],
          params: { e: expr.toPlain() },
        };
      }
      // Cubes
      const sign = rng.pick([1, -1]); // +: a^3 + b^3, -: a^3 - b^3
      let a = 1;
      let b = rng.int(2, 6);
      if (difficulty >= 4) {
        a = rng.int(2, 4);
        b = rng.int(1, 5);
        if (gcd(a, b) !== 1) throw new Retry();
      }
      let g = 1;
      let withX = false;
      if (difficulty === 3) g = rng.pick([2, 3, 4, 5]);
      if (difficulty === 5) {
        g = rng.pick([1, 2, 3]);
        withX = true;
        a = rng.pick([1, 2]);
        b = a === 1 ? rng.int(2, 5) : rng.pick([1, 3, 5]);
      }
      // g * (a x)^3 +- b^3, optionally times x.
      const core = new Poly([sign * b ** 3, 0, 0, a ** 3]).scale(g);
      const expr = withX ? core.mul(Poly.x()) : core;
      const lin = new Poly([sign === 1 ? b : -b, a]); // a x + b  (sum)  or  a x - b (difference)
      const linPoly = sign === 1 ? new Poly([b, a]) : new Poly([-b, a]);
      void lin;
      const quad = new Poly([b * b, sign === 1 ? -a * b : a * b, a * a]);
      const gcfPoly = withX ? new Poly([0, g]) : new Poly([g]);
      const verifyOK = gcfPoly.mul(linPoly).mul(quad).equals(expr);
      if (!verifyOK) throw new Retry();
      const sumOrDiff = sign === 1 ? "sum" : "difference";
      const aT = a === 1 ? "x" : `${a}x`;
      const gcfTex = withX ? (g === 1 ? "x" : `${g}x`) : `${g}`;
      const gcfIsOne = !withX && g === 1;
      const display = `${g === 1 && !withX ? "" : gcfTex}(${polyTex(linPoly.high())})(${polyTex(quad.high())})`;
      const sumFeedback = sign === 1 ? "For a SUM of cubes the quadratic factor is $a^2 - ab + b^2$ (minus the middle)." : "For a DIFFERENCE of cubes the quadratic factor is $a^2 + ab + b^2$ (plus the middle).";
      const answerPlain = `(${gcfPoly.toPlain()})*(${linPoly.toPlain()})*(${quad.toPlain()})`;
      const swapQuad = new Poly([b * b, sign === 1 ? a * b : -a * b, a * a]);
      const distractors: Distractor[] = [
        { value: `(${gcfPoly.toPlain()})*(${linPoly.toPlain()})*(${swapQuad.toPlain()})`, misconception: "factoring-error", feedback: sumFeedback },
        { value: `(${gcfPoly.toPlain()})*(${linPoly.toPlain()})^3`, misconception: "factoring-error", feedback: "$a^3 \\pm b^3$ is not $(a \\pm b)^3$: the second factor is the quadratic $a^2 \\mp ab + b^2$." },
      ];
      const single = difficulty <= 2;
      if (single) {
        return {
          prompt: `Factor completely: $${polyTex(expr.high())}$`,
          answer: { kind: "expression", expr: answerPlain, variables: ["x"], form: "factored", display },
          answerDisplay: display,
          inputHint: "Type the product of the factors, like (x+2)(x^2-2x+4)",
          hints: [
            `This is a ${sumOrDiff} of cubes: $a^3 ${sign === 1 ? "+" : "-"} b^3$ with $a = ${aT}$, $b = ${b}$.`,
            "$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ and $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. (Square, square, with the signs: same, opposite, always positive.)",
            sumFeedback,
          ],
          solution: [
            { text: `Recognize a ${sumOrDiff} of cubes: $${polyTex(expr.high())} = (${aT})^{3} ${sign === 1 ? "+" : "-"} ${b}^{3}$.` },
            { text: `Use $a^3 ${sign === 1 ? "+" : "-"} b^3 = (a ${sign === 1 ? "+" : "-"} b)(a^2 ${sign === 1 ? "-" : "+"} ab + b^2)$ with $a = ${aT}$ and $b = ${b}$.`, math: display },
            { text: "The quadratic factor does not factor further over the real numbers, so we are done." },
          ],
          distractors,
          misconceptions: ["factoring-error"],
          params: { e: expr.toPlain() },
        };
      }
      // GCF cases: composite so that complete factoring is required.
      const parts = [
        { id: "gcf", label: "Greatest common factor (the number or monomial factored out front)", answer: { kind: "expression" as const, expr: gcfPoly.toPlain(), variables: ["x"], display: gcfTex } },
        { id: "lin", label: `The linear factor (${sumOrDiff} of cubes)`, answer: { kind: "expression" as const, expr: linPoly.toPlain(), variables: ["x"], form: "expanded" as const, display: polyTex(linPoly.high()) } },
        { id: "quad", label: "The quadratic factor", answer: { kind: "expression" as const, expr: quad.toPlain(), variables: ["x"], form: "expanded" as const, display: polyTex(quad.high()) } },
      ];
      return {
        prompt: gcfIsOne
          ? `Factor $${polyTex(expr.high())}$ completely. There is no common factor to pull out (enter $1$ for the greatest common factor), so factor the binomial as a ${sumOrDiff} of cubes.`
          : `Factor $${polyTex(expr.high())}$ completely. Pull out the greatest common factor first, then factor what remains as a ${sumOrDiff} of cubes.`,
        answer: { kind: "composite", parts, display },
        answerDisplay: display,
        hints: [
          withX || g > 1 ? "Always factor out the greatest common factor first." : "Look for a GCF, then a pattern.",
          `After the GCF, what is left is a ${sumOrDiff} of cubes: $a^3 ${sign === 1 ? "+" : "-"} b^3$.`,
          sumFeedback,
        ],
        solution: [
          gcfIsOne
            ? { text: "The terms have no common factor other than $1$, so the whole binomial is a pattern to factor." }
            : { text: `Factor out the GCF, $${gcfTex}$.`, math: `${polyTex(expr.high())} = ${gcfTex}\\left(${polyTex(core.scale(frac(1, g)).high())}\\right)` },
          { text: `The remaining binomial is a ${sumOrDiff} of cubes with $a = ${aT}$, $b = ${b}$.`, math: `(${aT})^{3} ${sign === 1 ? "+" : "-"} ${b}^{3}` },
          { text: "Factor it with the cubes pattern.", math: display },
        ],
        misconceptions: ["factoring-error"],
        params: { e: expr.toPlain(), cube: cubeRoot(1) },
      };
    }),
  verify(q) {
    const p = q.params as { e: string };
    const e = parseExpression(p.e, ["x"]);
    const ev = (x: number) => evaluate(e, { x }) as number;
    if (q.answer.kind === "expression") {
      const a = parseExpression(q.answer.expr, ["x"]);
      return [-3, -1.5, 0.5, 2, 4].filter((x) => Math.abs((evaluate(a, { x }) as number) - ev(x)) > 1e-6 * Math.max(1, Math.abs(ev(x)))).map((x) => `differs at ${x}`);
    }
    if (q.answer.kind === "composite") {
      const parts = q.answer.parts.map((pt) => (pt.answer.kind === "expression" ? parseExpression(pt.answer.expr, ["x"]) : null));
      return [-3, -1.5, 0.5, 2, 4].filter((x) => Math.abs(parts.reduce((s, pe) => s * (pe ? (evaluate(pe, { x }) as number) : 1), 1) - ev(x)) > 1e-6 * Math.max(1, Math.abs(ev(x)))).map((x) => `product differs at ${x}`);
    }
    return ["unexpected"];
  },
};

export const groupingQuadForm: QuestionTemplate = {
  id: `${SF}.grouping-quadratic-form`,
  skillId: SF,
  title: "Factor by grouping and quadratic form",
  difficulties: [3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 150,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let expr: Poly;
      let ans: string;
      let display: string;
      let steps: { text: string; math?: string }[];
      let hints: string[];
      let wrongAns: string[] = [];
      if (difficulty === 3) {
        // x^3 + a x^2 + b x + ab = (x + a)(x^2 + b), b > 0 not a perfect square negative
        const a = rng.nonZero(6);
        const b = rng.int(1, 9);
        expr = new Poly([a * b, b, a, 1]);
        const f1 = new Poly([a, 1]);
        const f2 = new Poly([b, 0, 1]);
        ans = `(${f1.toPlain()})*(${f2.toPlain()})`;
        display = `(${polyTex(f1.high())})(${polyTex(f2.high())})`;
        hints = [
          "Four terms: try grouping the first two and the last two.",
          "Factor the GCF from each pair. The two leftover binomials should match.",
          "Then factor out the common binomial.",
        ];
        steps = [
          { text: "Group the terms in pairs.", math: `\\left(x^{3} ${a < 0 ? "-" : "+"} ${Math.abs(a) === 1 ? "" : Math.abs(a)}x^{2}\\right) + \\left(${b === 1 ? "" : b}x ${a * b < 0 ? "-" : "+"} ${Math.abs(a * b)}\\right)` },
          { text: "Factor the GCF out of each pair; the binomials match.", math: `x^{2}(${polyTex(f1.high())}) + ${b === 1 ? "" : `${b}`}(${polyTex(f1.high())})` },
          { text: "Factor out the common binomial.", math: display },
        ];
        wrongAns = [`(${f1.toPlain()})*(${new Poly([-b, 0, 1]).toPlain()})`, `(${new Poly([-a, 1]).toPlain()})*(${f2.toPlain()})`];
      } else if (difficulty === 4) {
        // quadratic form: x^4 + (p+q) x^2 + pq = (x^2 + p)(x^2 + q) with p,q positive and not both squares issue-free
        const p = rng.int(1, 9);
        const q = rng.intExcept(1, 9, [p]);
        expr = new Poly([p * q, 0, p + q, 0, 1]);
        const f1 = new Poly([p, 0, 1]);
        const f2 = new Poly([q, 0, 1]);
        ans = `(${f1.toPlain()})*(${f2.toPlain()})`;
        display = `(${polyTex(f1.high())})(${polyTex(f2.high())})`;
        hints = [
          "This looks like a quadratic in $x^2$: let $u = x^2$.",
          "Factor $u^2 + (p+q)u + pq$, then replace $u$ with $x^2$.",
          `You need two numbers with sum $${p + q}$ and product $${p * q}$.`,
        ];
        steps = [
          { text: "Substitute $u = x^2$ to see a quadratic.", math: `u^{2} + ${p + q}u + ${p * q}` },
          { text: `Factor: find two numbers with product $${p * q}$ and sum $${p + q}$.`, math: `(u + ${p})(u + ${q})` },
          { text: "Replace $u$ with $x^2$.", math: display },
        ];
        wrongAns = [`(x+${Math.round(Math.sqrt(p))})*(x-${Math.round(Math.sqrt(p))})*(${f2.toPlain()})`];
        wrongAns = [`(${new Poly([-p, 0, 1]).toPlain()})*(${f2.toPlain()})`, `(x+${p})*(x+${q})`];
      } else {
        // Non-monic grouping:  (a x^2 + b)(c x + d)
        const a = rng.int(2, 4);
        const b = rng.int(1, 7);
        const c = rng.int(1, 3);
        const d = rng.nonZero(5);
        if (gcd(Math.abs(d), c) !== 1) throw new Retry();
        if (a === 1) throw new Retry();
        expr = new Poly([b, a, 0, 0]).scale(0).add(new Poly([a * d, 0, 0, 0]));
        const f1 = new Poly([b, 0, a]);
        const f2 = new Poly([d, c]);
        expr = f1.mul(f2);
        ans = `(${f1.toPlain()})*(${f2.toPlain()})`;
        display = `(${polyTex(f1.high())})(${polyTex(f2.high())})`;
        hints = [
          "Group the first two terms and the last two terms.",
          "Factor the GCF out of each group, keeping the binomial that matches.",
          "Pull out the common binomial; what remains is the other factor.",
        ];
        const g1 = new Poly([0, 0, a * d, a * c]);
        steps = [
          { text: "Group in pairs.", math: `\\left(${polyTex(g1.high())}\\right) + \\left(${polyTex(new Poly([b * d, b * c]).high())}\\right)` },
          { text: "Factor the GCF out of each group.", math: `${a === 1 ? "" : a}x^{2}(${polyTex(f2.high())}) ${b < 0 ? "-" : "+"} ${Math.abs(b)}(${polyTex(f2.high())})` },
          { text: "Factor out the common binomial.", math: display },
        ];
        wrongAns = [`(${new Poly([-b, 0, a]).toPlain()})*(${f2.toPlain()})`, `(${f1.toPlain()})*(${new Poly([-d, c]).toPlain()})`];
      }
      const distractors: Distractor[] = wrongAns
        .filter((w) => {
          const diff = parseExpression(w, ["x"]);
          const target = parseExpression(expr.toPlain(), ["x"]);
          return [-2.3, 0.7, 1.9].some((x) => Math.abs((evaluate(diff, { x }) as number) - (evaluate(target, { x }) as number)) > 1e-6);
        })
        .map((w) => ({ value: w, misconception: "factoring-error" as const, feedback: "Multiply your factors back out: they must give the original polynomial exactly (watch the signs)." }));
      return {
        prompt: `Factor completely: $${polyTex(expr.high())}$`,
        answer: { kind: "expression", expr: ans, variables: ["x"], form: "factored", display },
        answerDisplay: display,
        inputHint: "Type the product of the factors, like (x+2)(x^2+3)",
        hints,
        solution: steps,
        distractors,
        misconceptions: ["factoring-error"],
        params: { e: expr.toPlain() },
      };
    }),
  verify(q) {
    const p = q.params as { e: string };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const e = parseExpression(p.e, ["x"]);
    const a = parseExpression(q.answer.expr, ["x"]);
    return [-3, -1.5, 0.5, 2, 4].filter((x) => Math.abs((evaluate(a, { x }) as number) - (evaluate(e, { x }) as number)) > 1e-6 * Math.max(1, Math.abs(evaluate(e, { x }) as number))).map((x) => `differs at ${x}`);
  },
};

const PATTERNS: ChoiceOption[] = [
  { id: "dos", label: "Difference of squares" },
  { id: "soc", label: "Sum of cubes" },
  { id: "doc", label: "Difference of cubes" },
  { id: "pst", label: "Perfect square trinomial" },
  { id: "gcf", label: "Greatest common factor (no special pattern)" },
];

export const identifyPattern: QuestionTemplate = {
  id: `${SF}.identify-pattern`,
  skillId: SF,
  title: "Identify the factoring pattern",
  difficulties: [1, 2, 3, 4],
  formats: ["matching"],
  calculator: "none",
  seconds: 80,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const L = ["A", "B", "C", "D", "E"];
      const kinds = rng.shuffle(difficulty <= 2 ? ["dos", "soc", "doc", "pst"] : ["dos", "soc", "doc", "pst", "gcf"]).slice(0, difficulty <= 2 ? 4 : 5);
      const mk = (kind: string): { tex: string } => {
        const a = rng.int(1, difficulty >= 3 ? 4 : 2);
        const b = rng.int(2, 7);
        const aT = a === 1 ? "x" : `${a}x`;
        if (kind === "dos") return { tex: polyTex(new Poly([-b * b, 0, a * a]).high()) };
        if (kind === "soc") return { tex: polyTex(new Poly([b ** 3, 0, 0, a ** 3]).high()) };
        if (kind === "doc") return { tex: polyTex(new Poly([-(b ** 3), 0, 0, a ** 3]).high()) };
        if (kind === "pst") return { tex: polyTex(new Poly([b * b, 2 * a * b, a * a]).high()) };
        void aT;
        const g = rng.int(2, 6);
        const pp = rng.int(1, 4);
        const qq = rng.nonZero(5);
        if (gcd(pp, Math.abs(qq)) !== 1) throw new Retry();
        return { tex: polyTex(new Poly([0, g * qq, g * pp]).high()) };
      };
      const items = kinds.map((k) => ({ k, ...mk(k) }));
      if (new Set(items.map((x) => x.tex)).size < items.length) throw new Retry();
      const left: ChoiceOption[] = items.map((_, i) => ({ id: `e${i + 1}`, label: `Expression ${L[i]}` }));
      const pairs: Record<string, string> = {};
      items.forEach((x, i) => (pairs[`e${i + 1}`] = x.k));
      const right = rng.shuffle(PATTERNS);
      return {
        prompt: "Match each expression in the table with the pattern that you would use to factor it.",
        diagram: { type: "table", headers: ["", "Expression"], rows: items.map((x, i) => [L[i]!, `$${x.tex}$`]) },
        answer: { kind: "match", left, right, pairs },
        answerDisplay: items.map((x, i) => `\\text{${L[i]}: ${PATTERNS.find((p) => p.id === x.k)!.label}}`).join(",\\ "),
        hints: [
          "Count the terms and check whether the first and last are perfect squares or perfect cubes.",
          "Difference of squares: $a^2 - b^2$. Sum/difference of cubes: $a^3 \\pm b^3$. Perfect square trinomial: $a^2 \\pm 2ab + b^2$.",
          "If the middle term of a trinomial is exactly $\\pm 2ab$, it is a perfect square trinomial.",
        ],
        solution: items.map((x, i) => ({ text: `${L[i]}: $${x.tex}$ is a ${PATTERNS.find((p) => p.id === x.k)!.label.toLowerCase()}.` })),
        misconceptions: ["factoring-error"],
        params: { items: items.map((x) => [x.k, x.tex]) },
      };
    }),
  verify(q) {
    const p = q.params as { items: [string, string][] };
    if (q.answer.kind !== "match") return ["expected match"];
    const ans = q.answer;
    return p.items.flatMap(([k], i) => (ans.pairs[`e${i + 1}`] === k ? [] : [`pair ${i + 1}`]));
  },
};

/* ------------------------------------------------------------------ */
/* u2.find-all-zeros                                                   */
/* ------------------------------------------------------------------ */

const FZ = "u2.find-all-zeros";

export const cubesZeros: QuestionTemplate = {
  id: `${FZ}.cubes`,
  skillId: FZ,
  title: "All zeros of a sum or difference of cubes",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["complex", "set"],
  calculator: "none",
  seconds: 180,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const sign = rng.pick([1, -1]); // f = A (x^3 + sign k^3)
      let k = frac(rng.int(2, 5));
      let A = 1;
      let withX = false;
      if (difficulty === 2) k = frac(rng.int(2, 6));
      if (difficulty === 3) A = rng.pick([2, 3, 4, 5, 8]);
      if (difficulty === 4) {
        const d = rng.pick([2, 3]);
        k = frac(rng.pick([1, 2, 4, 5].filter((n) => gcd(n, d) === 1)), d);
        A = d ** 3;
      }
      if (difficulty === 5) {
        withX = true;
        const d = rng.pick([1, 2]);
        k = frac(rng.pick([1, 3]), d);
        A = d ** 3;
      }
      // f = A x^3 + B   with B = sign * A * k^3 (integer)
      const B = frac(A).mul(k.pow(3)).mul(sign);
      if (!B.isInteger()) throw new Retry();
      let f = new Poly([B, 0, 0, A]);
      if (withX) f = f.mul(Poly.x());
      // x^3 = -sign k^3  =>  real root r = -sign*k ; others: -r/2 +- (|k| sqrt3 /2) i
      const r = k.mul(-sign);
      const re = r.neg().div(2);
      const c = k.abs().div(2);
      const real = ratZero(r);
      const pTex = re.isZero() ? "" : re.toTex();
      const pPlain = re.isZero() ? "" : re.toString();
      const cx = {
        values: [{ re: re.toNumber(), im: c.toNumber() * Math.sqrt(3) }, { re: re.toNumber(), im: -c.toNumber() * Math.sqrt(3) }] as ZVal[],
        exact: [`${pPlain}${pPlain ? "+" : ""}(${c.toString()})*sqrt(3)*i`, `${pPlain}-(${c.toString()})*sqrt(3)*i`],
        tex: [`${pTex}${pTex ? " + " : ""}${radTex(c, 3)}i`, `${pTex}${pTex ? " - " : "-"}${radTex(c, 3)}i`],
      };
      const parts = [{ values: [real.value], exact: [real.exact], tex: [real.tex] }, cx, ...(withX ? [{ values: [0 as ZVal], exact: ["0"], tex: ["0"] }] : [])];
      const spec = setSpec(parts);
      const sumDiff = sign === 1 ? "sum" : "difference";
      const bigA = A === 1 ? "" : `${A}`;
      const aStr = A > 1 ? `${A}x^{3}` : "x^{3}";
      void aStr;
      const cubeBase = `${k.d === 1 ? "" : ""}`;
      void cubeBase;
      const fTex = polyTex(f.high());
      const lin = new Poly([k.mul(sign).n, k.d]); // (d x + sign n), zero at -sign*k
      const gcfPoly = difficulty === 3 ? new Poly([A]) : withX ? Poly.x() : null;
      const inner = gcfPoly ? f.divmod(gcfPoly).q : f;
      const gcfLabel = difficulty === 3 ? `${A}` : "x";
      const quadFac = new Poly([k.n * k.n, -sign * k.n * k.d, k.d * k.d]);
      const distractors = setDistractors(spec.exact, [
        [[real.exact, ...(withX ? ["0"] : [])], "missed-solution", "A cubic has three zeros. The quadratic factor gives two more, and they are complex: solve it with the quadratic formula."],
        [[ratZero(r.neg()).exact, ...cx.exact, ...(withX ? ["0"] : [])], "sign-error", "Check the sign of the real zero: set the linear factor equal to zero."],
        [[real.exact, ...cx.exact.map((s) => s.replace("*i", "")), ...(withX ? ["0"] : [])], "concept-misread", "The zeros from the quadratic factor are non-real: they contain $i$ because the discriminant is negative."],
      ]);
      return {
        prompt: `Find ALL of the zeros (real and complex) of $f(x) = ${fTex}$.`,
        answer: spec,
        answerDisplay: parts.flatMap((pp) => pp.tex).map((t) => `x = ${t}`).join(",\\ "),
        inputHint: "List every zero, like 2, -1 + sqrt(3)i, -1 - sqrt(3)i (type i for the imaginary unit)",
        hints: [
          "Factor out the GCF first (including any common factor of $x$). Then recognize the sum or difference of cubes.",
          "$a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$. Set each factor to zero; use the quadratic formula for the quadratic factor.",
          `The real zero is $x = ${real.tex}$. The other two zeros are complex conjugates.`,
        ],
        solution: [
          ...(gcfPoly ? [{ text: "Factor out the greatest common factor first.", math: `f(x) = ${gcfLabel}\\left(${polyTex(inner.high())}\\right)` }] : []),
          { text: `${gcfPoly ? "What is left" : "The polynomial"} is a ${sumDiff} of cubes, $(${k.d === 1 ? "x" : `${k.d}x`})^{3} ${sign === 1 ? "+" : "-"} ${k.n}^{3}$; use the pattern.`, math: `(${polyTex(lin.high())})(${polyTex(quadFac.high())}) = 0` },
          { text: `Linear factor: $x = ${real.tex}$. Quadratic factor: quadratic formula, with discriminant $${quadFac.coeff(1).n ** 2 - 4 * quadFac.coeff(2).n * quadFac.coeff(0).n}$ (negative).` },
          { text: "Write the square root of the negative discriminant as $\\sqrt{-n} = i\\sqrt{n}$, simplify the radical, and divide both parts by the denominator.", math: cx.tex.map((t) => `x = ${t}`).join(",\\quad ") },
          ...(withX ? [{ text: "The common factor $x$ also gives the zero $x = 0$." }] : []),
        ],
        distractors,
        misconceptions: ["missed-solution", "sign-error", "factoring-error"],
        params: { f: f.high().map((cc) => cc.toNumber()), bigA },
      };
    }),
  verify: (q) => verifyZeros(q, q.difficulty === 5 ? 4 : 3),
};

export const givenZero: QuestionTemplate = {
  id: `${FZ}.given-zero`,
  skillId: FZ,
  title: "All zeros when one zero is given",
  difficulties: [2, 3, 4, 5],
  formats: ["set", "complex"],
  calculator: "none",
  seconds: 200,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const r1 = frac(rng.nonZero(6));
      let qa = 1;
      let qb: number;
      let qc: number;
      let kind: "rational" | "irrational" | "complex";
      if (difficulty === 2) {
        const s = rng.nonZero(5);
        const t = rng.intExcept(-6, 6, [0, s]);
        qb = -(s + t);
        qc = s * t;
        kind = "rational";
      } else if (difficulty === 3) {
        qb = rng.nonZero(6);
        qc = rng.int(Math.floor((qb * qb) / 4) + 1, Math.floor((qb * qb) / 4) + 12);
        kind = "complex";
      } else {
        qa = difficulty === 4 ? rng.pick([1, 2, 3]) : rng.pick([1, 2]);
        qb = rng.nonZero(7);
        const wantIrr = difficulty === 4 && rng.chance(0.6);
        qc = wantIrr ? rng.int(-9, Math.floor((qb * qb) / (4 * qa)) - 1) : rng.int(Math.floor((qb * qb) / (4 * qa)) + 1, Math.floor((qb * qb) / (4 * qa)) + 10);
        kind = wantIrr ? "irrational" : "complex";
      }
      const qz = quadZeros(qa, qb, qc);
      if (qz.kind !== kind) throw new Retry();
      if (qz.values.length !== 2) throw new Retry();
      if (qz.values.some((v) => typeof v === "number" && Math.abs(v - r1.toNumber()) < 1e-9)) throw new Retry();
      let f = new Poly([r1.neg(), 1]).mul(new Poly([qc, qb, qa]));
      let quartic = false;
      let extra: Frac | null = null;
      if (difficulty === 5) {
        quartic = true;
        extra = frac(rng.intExcept(-5, 5, [0, r1.n]), 1);
        if (rng.chance(0.5)) extra = frac(rng.pick([1, -1, 3, -3]), 2);
        if (extra.equals(r1)) throw new Retry();
        f = f.mul(new Poly([extra.neg().mul(extra.d), extra.d]));
      }
      if (!f.c.every((c) => c.isInteger())) throw new Retry();
      if (Math.max(...f.c.map((c) => Math.abs(c.n))) > 300) throw new Retry();
      const parts: { values: ZVal[]; exact: string[]; tex: string[] }[] = [
        { values: [r1.toNumber()], exact: [r1.toString()], tex: [r1.toTex()] },
        qz,
        ...(extra ? [{ values: [extra.toNumber()], exact: [extra.toString()], tex: [extra.toTex()] }] : []),
      ];
      const spec = setSpec(parts);
      const synth = f.synthetic(r1);
      const quo = synth.quotient;
      const deg = f.degree();
      const kindWord = kind === "rational" ? "rational" : kind === "irrational" ? "irrational" : "complex";
      const distractors = setDistractors(spec.exact, [
        [[r1.toString(), ...(kind === "complex" ? [] : qz.exact.slice(0, 1)), ...(extra ? [extra.toString()] : [])], "missed-solution", "You are missing a zero. Count: the degree tells you how many zeros to find."],
        [[r1.neg().toString(), ...qz.exact, ...(extra ? [extra.toString()] : [])], "sign-error", "The given zero is as stated; do not change its sign when you list it."],
      ]);
      return {
        prompt: quartic
          ? `Given that $x = ${r1.toTex()}$ is a zero of $f(x) = ${polyTex(f.high())}$, find ALL of its zeros. (One more zero is rational.)`
          : `Given that $x = ${r1.toTex()}$ is a zero of $f(x) = ${polyTex(f.high())}$, find ALL of its zeros (real and complex).`,
        answer: spec,
        answerDisplay: parts.flatMap((pp) => pp.tex).map((t) => `x = ${t}`).join(",\\ "),
        inputHint: "List every zero, separated by commas (type i for the imaginary unit)",
        hints: [
          `Divide $f(x)$ by $(${linFacZ(r1)})$ with synthetic division, using $${r1.toTex()}$ in the box.`,
          quartic ? "The quotient is a cubic. Use the Rational Root Theorem to find another zero, divide again, then solve the quadratic." : "The quotient is a quadratic. Factor it or use the quadratic formula.",
          `The remaining quadratic factor has ${kindWord} zeros.`,
        ],
        solution: [
          { text: `Synthetic division by $x = ${r1.toTex()}$ (remainder $0$, confirming it is a zero).`, math: `f(x) = (${linFacZ(r1)})\\left(${quo.toTex()}\\right)` },
          ...(quartic && extra
            ? [{ text: `Test the possible rational zeros of the cubic. $x = ${extra.toTex()}$ works; divide again.`, math: `${quo.toTex()} = \\left(${polyTex([extra.d, -extra.n])}\\right)\\left(${polyTex([qa, qb, qc])}\\right)` }]
            : []),
          { text: `Solve the quadratic $${polyTex([qa, qb, qc])} = 0$ with the quadratic formula.`, math: `x = \\dfrac{${-qb} \\pm \\sqrt{${qb * qb - 4 * qa * qc}}}{${2 * qa}} = ${qz.tex.join(",\\ ")}` },
          { text: `Collect all ${deg} zeros.`, math: parts.flatMap((pp) => pp.tex).join(",\\ ") },
        ],
        distractors,
        misconceptions: ["missed-solution", "sign-error"],
        params: { f: f.high().map((c) => c.toNumber()) },
      };
    }),
  verify: (q) => verifyZeros(q, q.difficulty === 5 ? 4 : 3),
};

export const quarticQuadraticForm: QuestionTemplate = {
  id: `${FZ}.quartic-quadratic-form`,
  skillId: FZ,
  title: "Zeros of a quartic in quadratic form",
  difficulties: [3, 4, 5],
  formats: ["set", "complex"],
  calculator: "none",
  seconds: 180,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let u1: number;
      let u2: number;
      if (difficulty === 3) {
        u1 = rng.pick([1, 4, 9, 16]);
        u2 = rng.pick([1, 4, 9, 16, 25].filter((v) => v !== u1));
      } else if (difficulty === 4) {
        u1 = rng.pick([1, 4, 9, 16]);
        u2 = -rng.pick([1, 4, 9, 16, 25]);
      } else {
        u1 = rng.pick([-2, -3, -5, -6, -7, -4, -9, 2, 3, 5]);
        u2 = rng.intExcept(-9, -1, [u1, 0]);
        if (u1 === u2) throw new Retry();
      }
      const a = difficulty === 5 ? rng.pick([1, 2]) : 1;
      // a (x^2 - u1)(x^2 - u2)
      const f = new Poly([u1 * u2, 0, -(u1 + u2), 0, 1]).scale(a);
      const zerosFor = (u: number) => {
        const { outside, inside } = simplifySqrt(Math.abs(u));
        const q = frac(outside);
        const isImag = u < 0;
        if (!isImag && inside === 1) {
          return { values: [outside, -outside] as ZVal[], exact: [String(outside), String(-outside)], tex: [String(outside), String(-outside)] };
        }
        const unit = isImag ? "*i" : "";
        const base = inside === 1 ? `${outside}` : `${outside === 1 ? "" : `${outside}*`}sqrt(${inside})`;
        const val = outside * Math.sqrt(inside);
        return {
          values: (isImag ? [{ re: 0, im: val }, { re: 0, im: -val }] : [val, -val]) as ZVal[],
          exact: [`${base}${unit}`, `-${base}${unit}`],
          tex: [`${radTex(q, inside)}${isImag ? "i" : ""}`, `-${radTex(q, inside)}${isImag ? "i" : ""}`],
        };
      };
      const z1 = zerosFor(u1);
      const z2 = zerosFor(u2);
      const spec = setSpec([z1, z2]);
      const fTex = polyTex(f.high());
      const distractors = setDistractors(spec.exact, [
        [[...z1.exact.filter((_, i) => i === 0), ...z2.exact.filter((_, i) => i === 0)], "missed-solution", "Each $x^2 = u$ gives TWO solutions, $\\pm\\sqrt{u}$."],
        [[...z1.exact.map((s) => s.replace("*i", "")), ...z2.exact.map((s) => s.replace("*i", ""))], "concept-misread", "When $x^2$ equals a negative number, the solutions are imaginary: $x = \\pm i\\sqrt{|u|}$."],
      ]);
      return {
        prompt: `Find ALL of the zeros (real and complex) of $f(x) = ${fTex}$.`,
        answer: spec,
        answerDisplay: [...z1.tex, ...z2.tex].map((t) => `x = ${t}`).join(",\\ "),
        inputHint: "List every zero (type i for the imaginary unit, sqrt(2) for a radical)",
        hints: [
          a === 1 ? "There are no odd powers: treat it as a quadratic in $u = x^2$." : "Factor out nothing; but treat it as a quadratic in $u = x^2$ (the leading coefficient does not change the zeros).",
          "Factor (or use the quadratic formula) to get the two values of $u = x^2$. Then solve $x^2 = u$ for each; remember $\\pm$ and that a negative $u$ gives imaginary $x$.",
          `The two values of $u$ are $${u1}$ and $${u2}$.`,
        ],
        solution: [
          { text: "Let $u = x^2$ and factor the quadratic in $u$.", math: `${a === 1 ? "" : a}(u ${-u1 < 0 ? "-" : "+"} ${Math.abs(u1)})(u ${-u2 < 0 ? "-" : "+"} ${Math.abs(u2)}) = 0` },
          { text: "So $x^2 = " + u1 + "$ or $x^2 = " + u2 + "$." },
          { text: `Take square roots of each (with $\\pm$; a negative number gives $i$).`, math: [...z1.tex, ...z2.tex].map((t) => `x = ${t}`).join(",\\quad ") },
          { text: "A quartic has four zeros in all, counting complex ones: all four are listed." },
        ],
        distractors,
        misconceptions: ["missed-solution", "concept-misread"],
        params: { f: f.high().map((c) => c.toNumber()) },
      };
    }),
  verify: (q) => verifyZeros(q, 4),
};

export const SPECIAL_FACTORING: QuestionTemplate[] = [squaresAndCubes, groupingQuadForm, identifyPattern];
export const FIND_ALL_ZEROS: QuestionTemplate[] = [cubesZeros, givenZero, quarticQuadraticForm];
void root;
void factoredPlain;
export type { Rng };
