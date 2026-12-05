import { Frac, frac, gcd, lcm } from "@/lib/math/frac";
import { Poly, divisors } from "@/lib/math/poly";
import { num, polyTex, term } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { ChoiceOption, Diagram, Distractor, QuestionTemplate, SolutionStep } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { Retry, choiceSpec, fracAnswer, intAnswer, polyDistractors, withRetry } from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const diviTex = (k: number) => (k < 0 ? `x + ${-k}` : `x - ${k}`);
/** (x - r) for a rational r, without a double minus. */
const linFac = (r: Frac) => (r.sign() < 0 ? `x + ${r.abs().toTex()}` : `x - ${r.toTex()}`);
const nz = (p: Poly) => p.c.filter((c) => !c.isZero()).length;

/** Random polynomial with coefficients HIGH first; `holes` interior coefficients forced to zero. */
function sparsePoly(rng: Rng, deg: number, maxAbs: number, holes: number, monic: boolean): Poly {
  const c: number[] = [];
  for (let i = 0; i <= deg; i++) c.push(rng.nonZero(maxAbs));
  if (monic) c[0] = 1;
  else if (Math.abs(c[0]!) === 1) c[0] = rng.pick([2, 3, -2, -3]);
  const idx = rng.sample(
    Array.from({ length: Math.max(0, deg - 1) }, (_, i) => i + 1),
    Math.min(holes, Math.max(0, deg - 1)),
  );
  for (const i of idx) c[i] = 0;
  return Poly.fromHigh(c);
}

/** Step-by-step long division text for the solution. */
function longDivisionSteps(N: Poly, D: Poly): SolutionStep[] {
  const steps: SolutionStep[] = [];
  let r = N;
  const padded = polyTex(N.high());
  steps.push({
    text: N.c.some((c, i) => c.isZero() && i < N.degree()) ? "Write the dividend in standard form, inserting $0$ placeholders for the missing powers." : "Set up the long division with the dividend in standard form.",
    math: `${polyTex(D.high())}\\ \\overline{\\big)\\ ${padded}}`,
  });
  while (!r.isZero() && r.degree() >= D.degree()) {
    const shift = r.degree() - D.degree();
    const f = r.leading().div(D.leading());
    const t = new Poly([...Array.from({ length: shift }, () => 0), f]);
    const prod = D.mul(t);
    const next = r.sub(prod);
    steps.push({
      text: `Divide the leading terms: $${term(r.leading(), "x", r.degree(), true)} \\div ${term(D.leading(), "x", D.degree(), true)} = ${term(f, "x", shift, true)}$. Multiply it by the divisor, subtract, and bring down the next term.`,
      math: `\\left(${polyTex(prod.high())}\\right)\\ \\Rightarrow\\ ${next.isZero() ? "0" : polyTex(next.high())}`,
    });
    r = next;
  }
  return steps;
}

function checkMag(p: Poly, max: number) {
  if (p.c.some((c) => Math.abs(c.n) > max || c.d > 12)) throw new Retry();
}

/** Composite answer for quotient (expression) and remainder (numeric or expression). */
function qrAnswer(q: Poly, r: Poly, remainderAsExpr: boolean) {
  const qDisp = q.toTex();
  const rDisp = r.isZero() ? "0" : r.toTex();
  return {
    kind: "composite" as const,
    parts: [
      { id: "q", label: "Quotient", inputHint: "an expression in x", answer: { kind: "expression" as const, expr: q.toPlain(), variables: ["x"], form: "expanded" as const, display: qDisp } },
      remainderAsExpr
        ? { id: "r", label: "Remainder", inputHint: "an expression in x (0 if none)", answer: { kind: "expression" as const, expr: r.toPlain(), variables: ["x"], form: "expanded" as const, display: rDisp } }
        : { id: "r", label: "Remainder", inputHint: "a number", answer: { kind: "numeric" as const, value: r.coeff(0).toNumber(), exact: r.coeff(0).toString(), display: rDisp, requireExact: true } },
    ],
    display: `${qDisp};\\ R = ${rDisp}`,
  };
}

/* ------------------------------------------------------------------ */
/* u2.long-division                                                    */
/* ------------------------------------------------------------------ */

const LD = "u2.long-division";

export const longByLinear: QuestionTemplate = {
  id: `${LD}.by-polynomial`,
  skillId: LD,
  title: "Polynomial long division",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression", "numeric"],
  calculator: "none",
  seconds: 180,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let N: Poly;
      let D: Poly;
      if (difficulty === 1) {
        const k = rng.nonZero(6);
        D = new Poly([-k, 1]);
        N = D.mul(new Poly([rng.nonZero(7), 1])).add(new Poly([rng.chance(0.5) ? 0 : rng.nonZero(5)]));
      } else if (difficulty === 2) {
        D = new Poly([-rng.nonZero(5), 1]);
        N = sparsePoly(rng, 3, 9, 0, rng.chance(0.5));
      } else if (difficulty === 3) {
        D = new Poly([-rng.nonZero(4), 1]);
        N = sparsePoly(rng, rng.pick([3, 4]), 9, 1, false);
      } else if (difficulty === 4) {
        D = new Poly([-rng.nonZero(4), 1]);
        N = sparsePoly(rng, rng.pick([4, 5]), 9, 2, rng.chance(0.4));
      } else {
        // Quadratic divisor with a linear remainder.
        D = new Poly([rng.nonZero(5), rng.nonZero(5), 1]);
        N = sparsePoly(rng, 4, 8, 1, false);
        if (D.c.some((c) => c.isZero())) throw new Retry();
      }
      const { q, r } = N.divmod(D);
      if (q.isZero()) throw new Retry();
      checkMag(q, 60);
      checkMag(r, 400);
      const quad = D.degree() === 2;
      if (quad && r.degree() < 1) throw new Retry();
      const holes = N.c.some((c, i) => c.isZero() && i < N.degree());
      const dvTex = polyTex(D.high());
      return {
        prompt: `Use long division to divide.\n\n$$\\frac{${polyTex(N.high())}}{${dvTex}}$$\n\nGive the quotient and the remainder.`,
        answer: qrAnswer(q, r, quad),
        answerDisplay: `q(x) = ${q.toTex()},\\quad R = ${r.isZero() ? "0" : r.toTex()}`,
        inputHint: "Type the quotient and the remainder separately",
        hints: [
          holes ? "Insert a $0$ placeholder for every missing power of $x$ before you start." : "Divide the leading term of the dividend by the leading term of the divisor.",
          "Repeat: multiply the new quotient term by the whole divisor, SUBTRACT (change every sign), bring down the next term.",
          `The quotient has degree $${q.degree()}$. ${r.isZero() ? "The remainder is $0$, so the divisor is a factor." : "Stop when the degree of what is left is less than the degree of the divisor."}`,
        ],
        solution: [
          ...longDivisionSteps(N, D),
          { text: r.isZero() ? "The remainder is $0$, so the divisor is a factor of the dividend." : `The remainder is $${r.toTex()}$, so the result is $q(x) + \\dfrac{R}{${dvTex}}$.`, math: `${polyTex(N.high())} = \\left(${dvTex}\\right)\\left(${q.toTex()}\\right) ${r.isZero() ? "" : `+ \\left(${r.toTex()}\\right)`}` },
        ],
        misconceptions: ["sign-error", "distribution"],
        params: { N: N.high().map((c) => c.toNumber()), D: D.high().map((c) => c.toNumber()) },
      };
    }),
  verify(q) {
    const p = q.params as { N: number[]; D: number[] };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const get = (id: string) => q.answer.kind === "composite" ? q.answer.parts.find((x) => x.id === id)!.answer : null;
    const qa = get("q");
    const ra = get("r");
    if (!qa || qa.kind !== "expression" || !ra) return ["parts"];
    const qe = parseExpression(qa.expr, ["x"]);
    const re = ra.kind === "expression" ? parseExpression(ra.expr, ["x"]) : null;
    const ev = (co: number[], x: number) => co.reduce((a, c) => a * x + c, 0);
    const problems: string[] = [];
    for (const x of [-2.5, -1, 0.5, 2, 3.5]) {
      const qv = evaluate(qe, { x }) as number;
      const rv = re ? (evaluate(re, { x }) as number) : ra.kind === "numeric" ? ra.value : NaN;
      if (Math.abs(qv * ev(p.D, x) + rv - ev(p.N, x)) > 1e-6 * Math.max(1, Math.abs(ev(p.N, x)))) problems.push(`N != D*q + r at ${x}`);
    }
    return problems;
  },
};

export const longNonMonic: QuestionTemplate = {
  id: `${LD}.non-monic`,
  skillId: LD,
  title: "Long division by a non-monic divisor",
  difficulties: [3, 4, 5],
  formats: ["expression", "numeric"],
  calculator: "none",
  seconds: 200,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let D: Poly;
      let Q: Poly;
      let R: Poly;
      if (difficulty <= 4) {
        const p = rng.pick([2, 3, 4]);
        const qc = rng.nonZero(5);
        if (gcd(p, Math.abs(qc)) !== 1) throw new Retry();
        D = new Poly([qc, p]);
        Q = sparsePoly(rng, rng.pick([2, 3]), 6, 0, false);
        R = difficulty === 3 ? new Poly([0]) : new Poly([rng.nonZero(9)]);
      } else {
        D = new Poly([rng.nonZero(3), rng.nonZero(3), rng.pick([2, 3])]);
        Q = sparsePoly(rng, 2, 5, 0, false);
        R = new Poly([rng.nonZero(8), rng.nonZero(8)]);
      }
      const N = D.mul(Q).add(R);
      const { q, r } = N.divmod(D);
      if (!q.equals(Q) || !r.equals(R)) throw new Retry();
      checkMag(N, 300);
      const quad = D.degree() === 2;
      const dvTex = polyTex(D.high());
      return {
        prompt: `Use long division to divide.\n\n$$\\frac{${polyTex(N.high())}}{${dvTex}}$$\n\nGive the quotient and the remainder.`,
        answer: qrAnswer(q, r, quad),
        answerDisplay: `q(x) = ${q.toTex()},\\quad R = ${r.isZero() ? "0" : r.toTex()}`,
        hints: [
          "Synthetic division only works for divisors $x - c$, so use long division.",
          "At each step divide the leading term of what's left by the leading term of the divisor (for example $6x^3 \\div 2x = 3x^2$).",
          r.isZero() ? "This one divides evenly: the final remainder is $0$." : "Subtract carefully: change every sign of the product before adding.",
        ],
        solution: [
          ...longDivisionSteps(N, D),
          { text: r.isZero() ? `The remainder is $0$, so $${dvTex}$ is a factor${D.degree() === 1 ? ` and $x = ${frac(-D.coeff(0).n, D.coeff(1).n).toTex()}$ is a zero` : ""}.` : "Write the result as the quotient plus remainder over divisor.", math: `${q.toTex()}${r.isZero() ? "" : ` + \\dfrac{${r.toTex()}}{${dvTex}}`}` },
        ],
        misconceptions: ["sign-error", "fraction-arithmetic"],
        params: { N: N.high().map((c) => c.toNumber()), D: D.high().map((c) => c.toNumber()) },
      };
    }),
  verify: longByLinear.verify,
};

export const dimensionWord: QuestionTemplate = {
  id: `${LD}.dimension-word`,
  skillId: LD,
  title: "Missing dimension from a volume polynomial",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "expression", "geometry"],
  calculator: "none",
  seconds: 150,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const mk = (lead: number) => new Poly([rng.nonZero(6), lead]);
      const len = new Poly([rng.int(1, 8), 1]);
      const hgt = new Poly([rng.nonZero(7), 1]);
      const wid = difficulty === 3 ? new Poly([rng.nonZero(6), 1]) : mk(rng.pick([2, 3]));
      if (gcd(Math.abs(wid.coeff(0).n), wid.coeff(1).n) !== 1) throw new Retry();
      if (difficulty === 5 && hgt.coeff(0).abs().equals(len.coeff(0).abs())) throw new Retry();
      const V = len.mul(wid).mul(hgt);
      let given: string[];
      let ask: Poly;
      let prompt: string;
      let labels: Record<string, string>;
      let known: { text: string; poly: Poly }[];
      if (difficulty <= 4) {
        known = [{ text: "length", poly: len }, { text: "height", poly: hgt }];
        ask = wid;
        given = [`length is $${polyTex(len.high())}$`, `height is $${polyTex(hgt.high())}$`];
        labels = { l: polyTex(len.high()).replace(/\\/g, ""), h: polyTex(hgt.high()).replace(/\\/g, ""), w: "?" };
        prompt = `The volume of a rectangular box is $V(x) = ${polyTex(V.high())}$ cubic inches. Its ${given[0]} inches and its ${given[1]} inches.\n\nFind an expression for the width (in inches).`;
      } else {
        known = [{ text: "length", poly: len }];
        ask = wid.mul(hgt);
        given = [`length is $${polyTex(len.high())}$`];
        labels = { l: polyTex(len.high()).replace(/\\/g, ""), w: "?", h: "?" };
        prompt = `A rectangular box has volume $V(x) = ${polyTex(V.high())}$ cubic inches and its ${given[0]} inches. The face of the box perpendicular to the length is a rectangle (width times height).\n\nFind a polynomial for the area of this cross-section in square inches.`;
      }
      const knownProd = known.reduce((acc, k) => acc.mul(k.poly), new Poly([1]));
      const { q, r } = V.divmod(knownProd);
      if (!r.isZero() || !q.equals(ask)) throw new Retry();
      checkMag(V, 400);
      const diagram: Diagram = { type: "solid", solid: "rect-prism", labels };
      return {
        prompt,
        diagram,
        answer: { kind: "expression", expr: ask.toPlain(), variables: ["x"], form: "expanded", labels: ["w(x)", "w", "A(x)", "A"], display: ask.toTex() },
        answerDisplay: ask.degree() === 1 ? `w(x) = ${ask.toTex()}` : `A(x) = ${ask.toTex()}`,
        inputHint: "Type the expression in x (expanded form)",
        hints: [
          "Volume = length × width × height, so the unknown dimension is the volume divided by the known dimensions.",
          difficulty <= 4 ? "Divide $V(x)$ by one known dimension with long division, then divide the result by the other." : "Divide $V(x)$ by the length with long division; the quotient is the area of the cross-section.",
          `Check at the end: multiplying your answer by the known dimension${difficulty <= 4 ? "s" : ""} should give back $V(x)$ with no remainder.`,
        ],
        solution: [
          { text: "Write $V$ as the product of its dimensions and solve for the unknown by dividing.", math: `${ask.degree() === 1 ? "w" : "A"} = \\dfrac{${polyTex(V.high())}}{${known.map((k) => `\\left(${polyTex(k.poly.high())}\\right)`).join("")}}` },
          ...longDivisionSteps(V, known[0]!.poly),
          ...(known.length > 1 ? [{ text: `Divide the quotient by the second known dimension, $${polyTex(known[1]!.poly.high())}$.`, math: `\\left(${polyTex(V.divmod(known[0]!.poly).q.high())}\\right) \\div \\left(${polyTex(known[1]!.poly.high())}\\right) = ${polyTex(ask.high())}` }] : []),
          { text: "The division comes out even (remainder $0$), as it must for a true dimension.", math: ask.toTex() },
        ],
        distractors: polyDistractors(ask, [
          [V.sub(knownProd).isZero() ? null : V.divmod(known[0]!.poly).q, "concept-misread", "Divide by every known dimension, not just one of them."],
          [ask.add(new Poly([1])), "arithmetic", "Re-check the subtraction steps in your long division."],
        ]),
        misconceptions: ["concept-misread", "sign-error"],
        params: { V: V.high().map((c) => c.toNumber()), known: known.map((k) => k.poly.high().map((c) => c.toNumber())) },
      };
    }),
  verify(q) {
    const p = q.params as { V: number[]; known: number[][] };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const e = parseExpression(q.answer.expr, ["x"]);
    const ev = (co: number[], x: number) => co.reduce((a, c) => a * x + c, 0);
    const problems: string[] = [];
    for (const x of [-2.2, -0.4, 1.3, 3.1]) {
      const a = evaluate(e, { x }) as number;
      const prod = p.known.reduce((s, k) => s * ev(k, x), 1) * a;
      if (Math.abs(prod - ev(p.V, x)) > 1e-6 * Math.max(1, Math.abs(prod))) problems.push(`product != V at ${x}`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* u2.synthetic-division                                               */
/* ------------------------------------------------------------------ */

const SD = "u2.synthetic-division";
const fmt = (f: Frac) => f.toString();

function syntheticProblem(rng: Rng, difficulty: number): { N: Poly; k: number } {
  let k = rng.nonZero(difficulty <= 2 ? 4 : 5);
  if (difficulty >= 2 && k > 0 && rng.chance(0.5)) k = -k;
  let N: Poly;
  if (difficulty === 1) N = sparsePoly(rng, rng.pick([2, 3]), 6, 0, true);
  else if (difficulty === 2) N = sparsePoly(rng, 3, 8, 0, rng.chance(0.5));
  else if (difficulty === 3) N = sparsePoly(rng, rng.pick([3, 4]), 9, 1, rng.chance(0.5));
  else if (difficulty === 4) N = sparsePoly(rng, rng.pick([4, 5]), 8, 2, rng.chance(0.5));
  else N = sparsePoly(rng, rng.pick([5, 6]), 7, 3, rng.chance(0.5));
  return { N, k };
}

export const syntheticDivide: QuestionTemplate = {
  id: `${SD}.divide`,
  skillId: SD,
  title: "Divide with synthetic division",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression", "numeric"],
  calculator: "none",
  seconds: 120,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const { N, k } = syntheticProblem(rng, difficulty);
      const s = N.synthetic(k);
      if (s.quotient.isZero()) throw new Retry();
      checkMag(s.quotient, 900);
      if (Math.abs(s.remainder.n) > 3000) throw new Retry();
      const holes = N.c.some((c, i) => c.isZero() && i < N.degree());
      const top = N.high();
      let diagram: Diagram | undefined;
      if (difficulty <= 2) {
        diagram = {
          type: "synthetic",
          divisor: String(k),
          top: top.map(fmt),
          middle: ["", ...top.slice(1).map(() => "?")],
          bottom: top.map(() => "?"),
          hidden: [
            ...top.slice(1).map((_, i) => ({ row: "middle" as const, index: i + 1 })),
            ...top.map((_, i) => ({ row: "bottom" as const, index: i })),
          ],
          caption: "Set-up: the number in the box is the zero of the divisor.",
        };
      }
      const rowsMath = `\\begin{array}{r|rrrr}${k}\\end{array}`;
      void rowsMath;
      const midSteps = s.bottom.slice(0, -1).map((b) => `${b.toTex()}\\cdot ${k < 0 ? `(${k})` : k} = ${b.mul(k).toTex()}`);
      const dvTex = diviTex(k);
      const quad = (c: Frac) => c.toTex();
      void quad;
      return {
        prompt: `Use synthetic division to divide.\n\n$$\\frac{${polyTex(N.high())}}{${dvTex}}$$\n\nGive the quotient and the remainder.`,
        diagram,
        answer: qrAnswer(s.quotient, new Poly([s.remainder]), false),
        answerDisplay: `q(x) = ${s.quotient.toTex()},\\quad R = ${s.remainder.toTex()}`,
        inputHint: "Type the quotient and the remainder separately",
        hints: [
          `Put the ZERO of the divisor in the box: $${dvTex}$ means use $${k}$.${holes ? " Include a $0$ for every missing power of $x$." : ""}`,
          "Bring down the first coefficient. Then repeat: multiply by the box number, add down the column.",
          "The last number in the bottom row is the remainder. The others are the coefficients of the quotient, which has degree one less than the dividend.",
        ],
        solution: [
          { text: `The divisor $${dvTex}$ has zero $x = ${k}$, so $${k}$ goes in the box.${holes ? " The dividend is missing powers, so list its coefficients with $0$ placeholders." : ""}`, math: `\\text{coefficients: } ${N.high().map((c) => c.toTex()).join(",\\ ")}` },
          { text: "Bring down the first coefficient, then multiply by the box number and add, column by column.", math: midSteps.slice(0, 3).join(",\\quad ") },
          { text: "The bottom row gives the quotient's coefficients followed by the remainder.", math: `${s.bottom.map((b) => b.toTex()).join(",\\ ")}` },
          { text: `So the quotient is $${s.quotient.toTex()}$ with remainder $${s.remainder.toTex()}$.`, math: `\\dfrac{f(x)}{${dvTex}} = ${s.quotient.toTex()} ${s.remainder.isZero() ? "" : `+ \\dfrac{${s.remainder.toTex()}}{${dvTex}}`}` },
        ],
        misconceptions: ["sign-error", "arithmetic"],
        params: { N: N.high().map((c) => c.toNumber()), k },
      };
    }),
  verify(q) {
    const p = q.params as { N: number[]; k: number };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const qa = q.answer.parts.find((x) => x.id === "q")!.answer;
    const ra = q.answer.parts.find((x) => x.id === "r")!.answer;
    if (qa.kind !== "expression" || ra.kind !== "numeric") return ["parts"];
    const qe = parseExpression(qa.expr, ["x"]);
    const ev = (co: number[], x: number) => co.reduce((a, c) => a * x + c, 0);
    const problems: string[] = [];
    for (const x of [-2.5, 0.5, 2, 3.5]) {
      const qv = evaluate(qe, { x }) as number;
      if (Math.abs(qv * (x - p.k) + ra.value - ev(p.N, x)) > 1e-6 * Math.max(1, Math.abs(ev(p.N, x)))) problems.push(`N != (x-k)q + r at ${x}`);
    }
    // Remainder theorem cross-check.
    if (Math.abs(ev(p.N, p.k) - ra.value) > 1e-9) problems.push("remainder != f(k)");
    return problems;
  },
};

export const syntheticFillCell: QuestionTemplate = {
  id: `${SD}.fill-cell`,
  skillId: SD,
  title: "Complete a synthetic division table",
  difficulties: [2, 3, 4, 5],
  formats: ["graph-interpretation", "numeric"],
  calculator: "none",
  seconds: 80,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const { N, k } = syntheticProblem(rng, difficulty);
      const s = N.synthetic(k);
      checkMag(s.quotient, 900);
      const n = s.top.length;
      // Choose which cell to hide: middle (index 1..n-1) or bottom (index 1..n-1).
      const row = rng.pick(["middle", "bottom"] as const);
      const index = rng.int(1, n - 1);
      const hideRemainder = difficulty >= 4 && rng.chance(0.4);
      const idx = hideRemainder ? n - 1 : index;
      const r2 = hideRemainder ? ("bottom" as const) : row;
      const value = r2 === "middle" ? s.middle[idx]! : s.bottom[idx]!;
      if (value.isZero() && difficulty < 4) throw new Retry();
      const diagram: Diagram = {
        type: "synthetic",
        divisor: String(k),
        top: s.top.map(fmt),
        middle: s.middle.map((m, i) => (i === 0 ? "" : fmt(m))),
        bottom: s.bottom.map(fmt),
        hidden: [{ row: r2, index: idx }],
        caption: `Synthetic division of $f(x)$ by $${diviTex(k)}$.`,
      };
      const prevBottom = s.bottom[idx - 1]!;
      const cands: [Frac, MisconceptionId, string][] = [
        [r2 === "middle" ? prevBottom.mul(-k) : s.top[idx]!.add(prevBottom.mul(-k)), "sign-error", `The number in the box is $${k}$, the zero of $${diviTex(k)}$. Don't change its sign.`],
        [r2 === "middle" ? prevBottom : s.top[idx]!.sub(s.middle[idx]!), "arithmetic", r2 === "middle" ? "Each middle entry is (bottom entry to its left) × (box number)." : "Each bottom entry is the SUM of the entry above it (top) and the product (middle)."],
        [r2 === "middle" ? s.top[idx]!.mul(k) : s.middle[idx]!, "concept-misread", r2 === "middle" ? "Multiply the number just BELOW the line (previous column) by the box number, not the number above it." : "Add the top entry to the middle entry to get the bottom entry."],
      ];
      const distractors: Distractor[] = [];
      const seen = new Set<string>([value.toString()]);
      for (const [v, m, fb] of cands) {
        if (seen.has(v.toString())) continue;
        seen.add(v.toString());
        distractors.push({ value: v.toString(), misconception: m, feedback: fb });
      }
      return {
        prompt: `A synthetic division table is shown with one entry replaced by a "?".\n\nWhat number belongs in the "?" cell?`,
        diagram,
        answer: intAnswer(value.toNumber()),
        answerDisplay: String(value.toNumber()),
        inputHint: "Enter a whole number",
        hints: [
          `The box holds the zero of the divisor, $${k}$. In each column: top + middle = bottom, and each middle entry is the previous bottom entry times $${k}$.`,
          r2 === "middle" ? `Multiply the bottom entry from the column to the LEFT ($${prevBottom.toTex()}$) by $${k}$.` : `Add the top entry ($${s.top[idx]!.toTex()}$) and the middle entry ($${s.middle[idx]!.toTex()}$).`,
          `The unknown is in the ${r2} row, column ${idx + 1}.`,
        ],
        solution: [
          { text: `In synthetic division by $${diviTex(k)}$, the box number is $${k}$. Each middle entry is (previous bottom entry) × $${k}$, and each bottom entry is top + middle.` },
          r2 === "middle"
            ? { text: "The missing entry is in the middle row.", math: `${prevBottom.toTex()}\\cdot ${k < 0 ? `(${k})` : k} = ${value.toTex()}` }
            : { text: "The missing entry is in the bottom row.", math: `${s.top[idx]!.toTex()} + ${s.middle[idx]!.toTex() === "0" ? "0" : `(${s.middle[idx]!.toTex()})`} = ${value.toTex()}` },
        ],
        distractors,
        misconceptions: ["sign-error", "arithmetic"],
        params: { N: N.high().map((c) => c.toNumber()), k, row: r2, idx, value: value.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { N: number[]; k: number; row: "middle" | "bottom"; idx: number; value: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // Independent: Horner's rule builds the bottom row.
    const bottom: number[] = [];
    let acc = 0;
    p.N.forEach((c, i) => {
      acc = i === 0 ? c : c + acc * p.k;
      bottom.push(acc);
    });
    const want = p.row === "bottom" ? bottom[p.idx]! : bottom[p.idx - 1]! * p.k;
    return want === q.answer.value ? [] : [`Horner gives ${want}`];
  },
};

export const syntheticReadResult: QuestionTemplate = {
  id: `${SD}.read-result`,
  skillId: SD,
  title: "Interpret a synthetic division result",
  difficulties: [2, 3, 4],
  formats: ["graph-interpretation", "multiple-choice"],
  calculator: "none",
  seconds: 80,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const sp = syntheticProblem(rng, difficulty + 1);
      let N = sp.N;
      const k = sp.k;
      if (difficulty === 4) {
        // exact division: build from a root
        const q0 = sparsePoly(rng, 3, 5, 0, false);
        N = q0.mul(new Poly([-k, 1]));
      }
      const s = N.synthetic(k);
      checkMag(s.quotient, 300);
      const top = s.top;
      const diagram: Diagram = {
        type: "synthetic",
        divisor: String(k),
        top: top.map(fmt),
        middle: s.middle.map((m, i) => (i === 0 ? "" : fmt(m))),
        bottom: s.bottom.map(fmt),
      };
      const dv = diviTex(k);
      const stmt = (qq: Poly, r: Frac, d: string) => `$\\dfrac{f(x)}{${d}} = ${qq.toTex()}${r.isZero() ? "" : ` ${r.sign() < 0 ? "-" : "+"} \\dfrac{${r.abs().toTex()}}{${d}}`}$`;
      const correct = stmt(s.quotient, s.remainder, dv);
      const other = diviTex(-k);
      const shifted = Poly.fromHigh(s.bottom.slice(1).map((c) => c));
      const allInQ = Poly.fromHigh(s.bottom);
      const wrongs = [
        { label: stmt(s.quotient, s.remainder, other), misconception: "sign-error" as const, feedback: `The box number $${k}$ is the zero of $${dv}$, so the divisor is $${dv}$, not $${other}$.` },
        { label: stmt(allInQ, frac(0), dv), misconception: "concept-misread" as const, feedback: "The last number in the bottom row is the REMAINDER, not part of the quotient." },
        { label: stmt(shifted, s.bottom[0]!, dv), misconception: "concept-misread" as const, feedback: "Read the quotient from the FIRST bottom number onward; the last number is the remainder." },
        { label: stmt(s.quotient, s.remainder.isZero() ? frac(1) : frac(0), dv), misconception: "concept-misread" as const, feedback: s.remainder.isZero() ? "The last bottom number is 0, so there is no remainder term." : "The last bottom number is the remainder: it goes over the divisor." },
      ];
      const spec = choiceSpec(rng, correct, wrongs);
      return {
        prompt: "The synthetic division below was used to divide a polynomial $f(x)$ by a linear divisor. Which statement is correct?",
        diagram,
        answer: spec,
        answerDisplay: correct.slice(1, -1),
        hints: [
          "The number in the box is the ZERO of the divisor: a box value of $-3$ means the divisor is $x + 3$.",
          "The last number in the bottom row is the remainder. The numbers before it are the quotient's coefficients, starting one degree lower than the dividend.",
          s.remainder.isZero() ? "A remainder of 0 means the divisor is a factor of $f(x)$." : "A non-zero remainder $R$ is written as $\\dfrac{R}{\\text{divisor}}$.",
        ],
        solution: [
          { text: `The box number is $${k}$, so the divisor is $${dv}$.` },
          { text: `The bottom row is ${s.bottom.map((b) => `$${b.toTex()}$`).join(", ")}. The last entry, $${s.remainder.toTex()}$, is the remainder; the rest are the quotient's coefficients.`, math: `q(x) = ${s.quotient.toTex()}` },
          { text: s.remainder.isZero() ? "Because the remainder is 0, $f(x) = (" + dv + ")\\,q(x)$ exactly." : "Write quotient + remainder over the divisor.", math: correct.slice(1, -1) },
        ],
        misconceptions: ["sign-error", "concept-misread"],
        params: { N: N.high().map((c) => c.toNumber()), k },
      };
    }),
  verify(q) {
    const p = q.params as { N: number[]; k: number };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const bottom: number[] = [];
    let acc = 0;
    p.N.forEach((c, i) => {
      acc = i === 0 ? c : c + acc * p.k;
      bottom.push(acc);
    });
    const right = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!.label;
    const rem = bottom[bottom.length - 1]!;
    const coeffText = Poly.fromHigh(bottom.slice(0, -1)).toTex();
    return right.includes(coeffText) && (rem === 0 ? !right.includes("\\dfrac{") || right.indexOf("\\dfrac{f") === right.lastIndexOf("\\dfrac{") : right.includes(`\\dfrac{${Math.abs(rem)}}`)) ? [] : ["correct label disagrees with Horner"];
  },
};

/* ------------------------------------------------------------------ */
/* u2.remainder-factor-theorem                                         */
/* ------------------------------------------------------------------ */

const RF = "u2.remainder-factor-theorem";

export const remainderThm: QuestionTemplate = {
  id: `${RF}.remainder`,
  skillId: RF,
  title: "Find a remainder with the Remainder Theorem",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 70,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let N: Poly;
      let kF: Frac;
      let divisor: string;
      let fTex: string;
      if (difficulty === 1) {
        N = sparsePoly(rng, 3, 6, 0, true);
        kF = frac(rng.int(1, 3));
      } else if (difficulty === 2) {
        N = sparsePoly(rng, 3, 8, 0, false);
        kF = frac(-rng.int(1, 4));
      } else if (difficulty === 3) {
        N = sparsePoly(rng, 4, 8, 1, rng.chance(0.5));
        kF = frac(rng.nonZero(4));
      } else if (difficulty === 4) {
        N = sparsePoly(rng, 3, 7, 0, false);
        kF = frac(rng.nonZero(3), rng.pick([2, 3]));
      } else {
        const A = sparsePoly(rng, 2, 5, 0, false);
        const B = new Poly([rng.nonZero(5), 1]);
        const C = rng.nonZero(9);
        N = A.mul(B).add(new Poly([C]));
        kF = frac(rng.nonZero(4));
        fTex = `\\left(${polyTex(A.high())}\\right)\\left(${polyTex(B.high())}\\right) ${C < 0 ? "-" : "+"} ${Math.abs(C)}`;
      }
      fTex ??= polyTex(N.high());
      const k = kF;
      const nonInt = !k.isInteger();
      if (nonInt) {
        // divisor (dx - n) with root n/d
        divisor = polyTex([k.d, -k.n]);
      } else {
        divisor = diviTex(k.n);
      }
      const rem = N.evalFrac(k);
      if (Math.abs(rem.n) > 5000 || rem.d > 100) throw new Retry();
      // verify with actual division
      const dPoly = nonInt ? new Poly([-k.n, k.d]) : new Poly([-k.n, 1]);
      const dv = N.divmod(dPoly);
      if (!dv.r.coeff(0).equals(rem)) throw new Retry();
      const prompt = `Use the Remainder Theorem to find the remainder when $f(x) = ${fTex}$ is divided by $${divisor}$.`;
      const kBase = k.isInteger() ? (k.n < 0 ? `(${k.n})` : `${k.n}`) : `\\left(${k.toTex()}\\right)`;
      const evalTerms = N.high()
        .map((c, i) => ({ c, p: N.degree() - i }))
        .filter((t) => !t.c.isZero())
        .map((t, idx) => {
          const abs = t.c.abs();
          const coef = abs.equals(1) && t.p > 0 ? "" : `${abs.toTex()}${t.p > 0 ? "\\cdot " : ""}`;
          const body = t.p === 0 ? "" : t.p === 1 ? kBase : `${kBase}^{${t.p}}`;
          const neg = t.c.sign() < 0;
          return `${idx === 0 ? (neg ? "-" : "") : neg ? " - " : " + "}${coef}${body}`;
        })
        .join("");
      const evalLine = `f(${k.toTex()}) = ${evalTerms} = ${rem.toTex()}`;
      const cands: [Frac, MisconceptionId, string][] = [
        [N.evalFrac(k.neg()), "sign-error", `The divisor $${divisor}$ has zero $x = ${k.toTex()}$. Evaluate $f$ at that value, not at its opposite.`],
        [N.coeff(0), "concept-misread", "The remainder is $f(k)$, not the constant term of $f$ (that is only $f(0)$)."],
        [rem.add(1), "arithmetic", "Recheck the arithmetic when you evaluate each power."],
      ];
      const distractors: Distractor[] = [];
      const seen = new Set<string>([rem.toString()]);
      for (const [v, m, fb] of cands) {
        if (seen.has(v.toString())) continue;
        seen.add(v.toString());
        distractors.push({ value: v.toString(), misconception: m, feedback: fb });
      }
      return {
        prompt,
        answer: fracAnswer(rem),
        answerDisplay: rem.toTex(),
        inputHint: nonInt ? "Enter an integer or a fraction in lowest terms" : "Enter a number",
        hints: [
          "The Remainder Theorem: when $f(x)$ is divided by $(x - c)$, the remainder is $f(c)$. No division needed.",
          `Find the zero of the divisor: set $${divisor} = 0$, so $c = ${k.toTex()}$.`,
          `Substitute $x = ${k.toTex()}$ into $f$ and simplify, keeping track of negative signs.`,
        ],
        solution: [
          { text: `The divisor $${divisor}$ equals zero at $x = ${k.toTex()}$, so the remainder is $f(${k.toTex()})$.` },
          { text: "Substitute and evaluate.", math: difficulty === 5 ? `f(${k.toTex()}) = ${rem.toTex()}` : evalLine },
          { text: `The remainder is $${rem.toTex()}$.` },
        ],
        distractors,
        misconceptions: ["sign-error", "concept-misread"],
        params: { N: N.high().map((c) => c.toNumber()), k: k.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { N: number[]; k: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = p.N.reduce((a, c) => a * p.k + c, 0);
    return Math.abs(v - q.answer.value) < 1e-9 ? [] : [`Horner gives ${v}`];
  },
};

export const findK: QuestionTemplate = {
  id: `${RF}.find-unknown`,
  skillId: RF,
  title: "Find an unknown coefficient",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 100,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const c = rng.nonZero(4);
      const base = sparsePoly(rng, 3, 6, 0, true);
      const pos = rng.int(1, 2); // power of the coefficient with unknown k
      let hiddenCoeff = base.coeff(pos);
      if (difficulty >= 3) hiddenCoeff = frac(rng.nonZero(4));
      const wantRem = difficulty === 2 ? 0 : difficulty === 3 ? rng.nonZero(15) : difficulty === 4 ? 0 : rng.nonZero(20);
      // f(x) = base with coefficient at `pos` replaced by k: f(c) = baseWithoutPos(c) + k*c^pos = wantRem
      const withoutPos = new Poly(base.c.map((v, i) => (i === pos ? frac(0) : v)));
      const rest = withoutPos.evalFrac(c);
      const cp = frac(c).pow(pos);
      const k = frac(wantRem).sub(rest).div(cp);
      if (!k.isInteger() || Math.abs(k.n) > 20 || k.isZero()) throw new Retry();
      const fk = new Poly(base.c.map((v, i) => (i === pos ? k : v)));
      void hiddenCoeff;
      const poly = new Poly(base.c.map((v, i) => (i === pos ? frac(0) : v)));
      void poly;
      // display f with symbolic k at power `pos`
      const parts: string[] = [];
      for (let i = base.degree(); i >= 0; i--) {
        if (i === pos) parts.push(`${parts.length ? "+ " : ""}${i === 1 ? "kx" : "kx^{" + i + "}"}`);
        else parts.push(term(base.coeff(i), "x", i, parts.length === 0).trim());
      }
      const fSym = parts.filter(Boolean).join(" ").replace(/\+ -/g, "- ").replace(/ {2,}/g, " ");
      const div = diviTex(c);
      const isFactor = wantRem === 0;
      const prompt = isFactor
        ? `For what value of $k$ is $${div}$ a factor of $f(x) = ${fSym}$?`
        : `When $f(x) = ${fSym}$ is divided by $${div}$, the remainder is $${wantRem}$. Find $k$.`;
      const kWrong = frac(wantRem).sub(withoutPos.evalFrac(-c)).div(frac(-c).pow(pos));
      const cands: [Frac, MisconceptionId, string][] = [
        [kWrong, "sign-error", `Evaluate $f$ at the zero of the divisor, $x = ${c}$, not at $x = ${-c}$.`],
        [k.neg(), "sign-error", "Check the signs when you isolate $k$."],
        [frac(wantRem).sub(rest), "arithmetic", "Don't forget that $k$ is multiplied by a power of the zero: divide by it."],
      ];
      const distractors: Distractor[] = [];
      const seen = new Set<string>([k.toString()]);
      for (const [v, m, fb] of cands) {
        if (!v.isInteger() && v.d > 50) continue;
        if (seen.has(v.toString())) continue;
        seen.add(v.toString());
        distractors.push({ value: v.toString(), misconception: m, feedback: fb });
      }
      return {
        prompt,
        answer: fracAnswer(k),
        answerDisplay: `k = ${k.toTex()}`,
        inputHint: "Enter a number",
        hints: [
          isFactor ? "By the Factor Theorem, $(x - c)$ is a factor exactly when $f(c) = 0$." : "By the Remainder Theorem, the remainder when dividing by $(x - c)$ is $f(c)$.",
          `Substitute $x = ${c}$ into $f$ and set the result equal to ${isFactor ? "$0$" : `$${wantRem}$`}.`,
          "You get a linear equation in $k$. Solve it.",
        ],
        solution: [
          { text: `The divisor $${div}$ has zero $x = ${c}$, so we need $f(${c}) = ${wantRem}$.` },
          { text: `Substitute $x = ${c}$ into $f$ and collect the terms.`, math: `f(${c}) = ${rest.toTex()} ${cp.sign() < 0 ? "-" : "+"} ${cp.abs().equals(1) ? "" : cp.abs().toTex()}k = ${wantRem}` },
          { text: "Solve for $k$.", math: cp.equals(1) ? `k = ${wantRem} - (${rest.toTex()}) = ${k.toTex()}` : `k = \\dfrac{${wantRem} - (${rest.toTex()})}{${cp.toTex()}} = ${k.toTex()}` },
          { text: "Check: with this $k$ the polynomial is $" + fk.toTex() + `$, and $f(${c}) = ${fk.evalFrac(c).toTex()}$.` },
        ],
        distractors,
        misconceptions: ["sign-error", "arithmetic"],
        params: { base: base.high().map((v) => v.toNumber()), pos, c, wantRem, k: k.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { base: number[]; pos: number; c: number; wantRem: number; k: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const co = [...p.base].reverse();
    co[p.pos] = q.answer.value;
    const v = co.reduceRight((a, c2) => a * p.c + c2, 0);
    return Math.abs(v - p.wantRem) < 1e-9 ? [] : [`f(c) = ${v} != ${p.wantRem}`];
  },
};

export const factorMulti: QuestionTemplate = {
  id: `${RF}.which-factors`,
  skillId: RF,
  title: "Which binomials are factors?",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 110,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const nr = difficulty === 2 ? 2 : difficulty === 3 ? 3 : 3;
      const rs = rng.sample([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], nr);
      let lead = 1;
      let factors: Poly[] = rs.map((r) => new Poly([-r, 1]));
      let halfRoot: Frac | null = null;
      if (difficulty >= 4) {
        const d = rng.pick([2, 3]);
        const nn = rng.pick([1, -1, 2, -2].filter((v) => gcd(Math.abs(v), d) === 1));
        halfRoot = frac(nn, d);
        factors = [...factors, new Poly([-nn, d])];
        lead = d;
      }
      const f = factors.reduce((acc, p) => acc.mul(p), new Poly([1]));
      const roots: Frac[] = [...rs.map((r) => frac(r)), ...(halfRoot ? [halfRoot] : [])];
      const binom = (r: Frac) => (r.isInteger() ? new Poly([-r.n, 1]) : new Poly([-r.n, r.d]));
      const tex = (r: Frac) => `$${polyTex(binom(r).high())}$`;
      const optRoots: Frac[] = [];
      const wrongs: { r: Frac; why: "mirror" | "other" }[] = [];
      // mirror images of true roots (sign error) and unrelated values
      for (const r of roots) if (!roots.some((x) => x.equals(r.neg())) && wrongs.filter((w) => w.why === "mirror").length < 2) wrongs.push({ r: r.neg(), why: "mirror" });
      const pool = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7].filter((v) => !roots.some((x) => x.equals(v)) && !wrongs.some((w) => w.r.equals(v)));
      while (wrongs.length < 3) wrongs.push({ r: frac(rng.pick(pool.filter((v) => !wrongs.some((w) => w.r.equals(v))))), why: "other" });
      // Show 2-3 correct among 5-6 options
      const correct = rng.sample(roots, Math.min(roots.length, difficulty === 2 ? 1 : 2));
      for (const c of correct) optRoots.push(c);
      for (const w of wrongs.slice(0, 5 - correct.length)) optRoots.push(w.r);
      const items = rng.shuffle(optRoots);
      // Make sure each wrong option really is not a factor.
      for (const r of items) {
        const isRoot = f.evalFrac(r).isZero();
        if (isRoot !== correct.some((c) => c.equals(r))) throw new Retry();
      }
      const options: ChoiceOption[] = items.map((r, i) => {
        const isFactor = correct.some((c) => c.equals(r));
        const mirror = roots.some((x) => x.equals(r.neg()));
        return {
          id: `o${i + 1}`,
          label: tex(r),
          ...(isFactor ? {} : { misconception: (mirror ? "sign-error" : "concept-misread") as MisconceptionId, feedback: mirror ? `$f(${r.toTex()}) \\neq 0$; it is the OPPOSITE sign that works. The factor $(x - c)$ goes with the zero $x = c$.` : `$f(${r.toTex()}) = ${f.evalFrac(r).toTex()} \\neq 0$, so this is not a factor.` }),
        };
      });
      const correctIds = options.filter((_, i) => correct.some((c) => c.equals(items[i]!))).map((o) => o.id);
      if (correctIds.length === 0) throw new Retry();
      checkMag(f, 500);
      return {
        prompt: `Let $f(x) = ${polyTex(f.high())}$.\n\nSelect ALL of the binomials that are factors of $f(x)$.`,
        answer: { kind: "multi", options, correct: correctIds },
        answerDisplay: correct.map((c) => polyTex(binom(c).high())).map((s) => `(${s})`).join(",\\ "),
        hints: [
          "Factor Theorem: $(x - c)$ is a factor of $f$ exactly when $f(c) = 0$. Test each candidate.",
          "For $(x + 3)$, test $c = -3$: the zero is the OPPOSITE of the number in the binomial.",
          "You can use synthetic division or direct substitution. A zero remainder means it is a factor.",
        ],
        solution: [
          { text: "A binomial $(ax - b)$ is a factor exactly when $f(b/a) = 0$. Evaluate $f$ at the zero of each binomial." },
          ...items.map((r) => ({ text: `$${polyTex(binom(r).high())}$: test $x = ${r.toTex()}$.`, math: `f(${r.toTex()}) = ${f.evalFrac(r).toTex()}${f.evalFrac(r).isZero() ? "\\ \\Rightarrow\\ \\text{factor}" : "\\ \\Rightarrow\\ \\text{not a factor}"}` })),
        ],
        misconceptions: ["sign-error", "concept-misread"],
        params: { f: f.high().map((c) => c.toNumber()), items: items.map((r) => r.toNumber()), correct: correct.map((c) => c.toNumber()), lead },
      };
    }),
  verify(q) {
    const p = q.params as { f: number[]; items: number[]; correct: number[] };
    if (q.answer.kind !== "multi") return ["expected multi"];
    const ans = q.answer;
    const ev = (x: number) => p.f.reduce((a, c) => a * x + c, 0);
    const problems: string[] = [];
    p.items.forEach((x, i) => {
      const isRoot = Math.abs(ev(x)) < 1e-9;
      if (isRoot !== ans.correct.includes(ans.options[i]!.id)) problems.push(`option ${i + 1}`);
    });
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* u2.rational-root-theorem                                            */
/* ------------------------------------------------------------------ */

const RR = "u2.rational-root-theorem";

/** All distinct +-p/q candidates for integer coefficients. */
function rrtCandidates(a0: number, an: number): Frac[] {
  const out: Frac[] = [];
  const seen = new Set<string>();
  for (const p of divisors(Math.abs(a0))) {
    for (const q of divisors(Math.abs(an))) {
      for (const s of [1, -1]) {
        const f = frac(s * p, q);
        if (!seen.has(f.toString())) {
          seen.add(f.toString());
          out.push(f);
        }
      }
    }
  }
  return out;
}

export const possibleZeros: QuestionTemplate = {
  id: `${RR}.possible-zeros`,
  skillId: RR,
  title: "List the possible rational zeros",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "multiple-select"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const deg = difficulty <= 2 ? 3 : rng.pick([3, 4]);
      const an = difficulty === 1 ? 1 : rng.pick([1, 2, 3, 4, 6]);
      const a0 = rng.pick(difficulty === 1 ? [6, 8, 9, 10, 12, 15] : [4, 6, 8, 9, 10, 12, 14, 15, 18, 20]) * rng.sign();
      const mid = Array.from({ length: deg - 1 }, () => rng.nonZero(8));
      const f = Poly.fromHigh([an, ...mid, a0]);
      const cands = rrtCandidates(a0, an);
      const pTex = divisors(Math.abs(a0));
      const qTex = divisors(Math.abs(an));
      const fTex = polyTex(f.high());
      const common = {
        hints: [
          "The Rational Root Theorem: any rational zero has the form $\\pm\\dfrac{p}{q}$ where $p$ divides the constant term and $q$ divides the leading coefficient.",
          `List the factors of the constant term ($${a0}$): ${pTex.join(", ")}. List the factors of the leading coefficient ($${an}$): ${qTex.join(", ")}.`,
          "Form every fraction $p/q$, reduce, and remove repeats. Don't forget both signs.",
        ],
        solution: [
          { text: `Constant term $${a0}$: $p \\in \\{${pTex.join(", ")}\\}$. Leading coefficient $${an}$: $q \\in \\{${qTex.join(", ")}\\}$.` },
          { text: "Form all $\\pm p/q$ and remove duplicates.", math: cands.map((c) => c.toTex()).join(",\\ ") },
        ],
      };
      if (difficulty <= 2) {
        const count = cands.length;
        const dupCount = pTex.length * qTex.length * 2;
        if (count > 40) throw new Retry();
        const distractors: Distractor[] = [
          ...(dupCount !== count ? [{ value: String(dupCount), misconception: "arithmetic" as const, feedback: "Some fractions repeat (for example $2/2 = 1/1$). Count each distinct value once." }] : []),
          { value: String(count / 2), misconception: "sign-error" as const, feedback: "Each fraction can be positive OR negative, so double the count." },
        ];
        return {
          prompt: `How many different rational numbers does the Rational Root Theorem list as possible zeros of $f(x) = ${fTex}$?`,
          answer: intAnswer(count),
          answerDisplay: String(count),
          ...common,
          distractors: distractors.filter((d) => Number(d.value) !== count),
          misconceptions: ["sign-error", "arithmetic"],
          params: { a0, an, count },
        };
      }
      // Select-all version
      const inList = (x: Frac) => cands.some((c) => c.equals(x));
      const pool: Frac[] = [];
      const wrongCands: Frac[] = [];
      for (const p of [1, 2, 3, 4, 5, 6, 7, 9, 10, 12]) for (const q of [1, 2, 3, 4, 5, 6]) {
        const v = frac(p, q);
        if (!inList(v) && !wrongCands.some((w) => w.equals(v))) wrongCands.push(v);
      }
      const rightPool = cands.filter((c) => !c.isInteger() || rng.chance(0.6));
      const wrongPool = wrongCands.filter((w) => w.d > 1 || rng.chance(0.5));
      if (rightPool.length < 2 || wrongPool.length < 3) throw new Retry();
      const rightOnes = rng.sample(rightPool, Math.min(3, rightPool.length));
      const wrongOnes = rng.sample(wrongPool, 3);
      void pool;
      const chosen = rng.shuffle([...rightOnes, ...wrongOnes]).slice(0, 6);
      const options: ChoiceOption[] = chosen.map((v, i) => ({
        id: `o${i + 1}`,
        label: `$${v.toTex()}$`,
        ...(inList(v) ? {} : { misconception: "concept-misread" as const, feedback: `$${v.toTex()}$ is not $\\pm p/q$ with $p \\mid ${Math.abs(a0)}$ and $q \\mid ${an}$.` }),
      }));
      const correct = options.filter((_, i) => inList(chosen[i]!)).map((o) => o.id);
      if (correct.length === 0 || correct.length === options.length) throw new Retry();
      return {
        prompt: `By the Rational Root Theorem, which of the following are possible rational zeros of $f(x) = ${fTex}$?\n\nSelect all that apply.`,
        answer: { kind: "multi", options, correct },
        answerDisplay: chosen.filter(inList).map((v) => v.toTex()).join(",\\ "),
        ...common,
        misconceptions: ["concept-misread"],
        params: { a0, an, chosen: chosen.map((c) => c.toString()), correct },
      };
    }),
  verify(q) {
    const p = q.params as { a0: number; an: number; count?: number; chosen?: string[]; correct?: string[] };
    if (q.answer.kind === "numeric") {
      // Count by brute force over all p/q.
      const seen = new Set<number>();
      for (let a = 1; a <= Math.abs(p.a0); a++) if (p.a0 % a === 0) for (let b = 1; b <= Math.abs(p.an); b++) if (p.an % b === 0) { seen.add(a / b); seen.add(-a / b); }
      return seen.size === q.answer.value ? [] : [`brute force counts ${seen.size}`];
    }
    if (q.answer.kind === "multi") {
      const ans = q.answer;
      const problems: string[] = [];
      (p.chosen ?? []).forEach((s, i) => {
        const [n, d] = s.split("/").map(Number);
        const num2 = n!;
        const den = d ?? 1;
        // p/q in lowest terms: p | a0 and q | an
        const ok = p.a0 % num2 === 0 && p.an % den === 0;
        if (ok !== ans.correct.includes(`o${i + 1}`)) problems.push(`option ${i + 1}`);
      });
      return problems;
    }
    return ["unexpected kind"];
  },
};

export const findRationalZeros: QuestionTemplate = {
  id: `${RR}.find-zeros`,
  skillId: RR,
  title: "Find the rational zeros",
  difficulties: [3, 4, 5],
  formats: ["set"],
  calculator: "optional",
  seconds: 200,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let roots: Frac[];
      if (difficulty === 3) roots = rng.sample([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6], 3).map((v) => frac(v));
      else if (difficulty === 4) roots = [...rng.sample([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], 2).map((v) => frac(v)), frac(rng.pick([1, -1, 3, -3, 1, -1]), rng.pick([2, 2, 3]))];
      else {
        const half = frac(rng.pick([1, -1]), 2);
        const third = frac(rng.pick([1, -1, 2, -2]), 3);
        roots = [half, third, frac(rng.nonZero(5))];
      }
      if (new Set(roots.map((r) => r.toString())).size !== roots.length) throw new Retry();
      // integer coefficients: a * prod (x - r)  with a = lcm of denominators
      const L = roots.reduce((l, r) => lcm(l, r.d), 1);
      const f = new Poly([L]).mul(roots.reduce((acc, r) => acc.mul(new Poly([r.neg(), 1])), new Poly([1])));
      if (!f.c.every((c) => c.isInteger())) throw new Retry();
      checkMag(f, 400);
      const a0 = f.coeff(0).n;
      const an = f.leading().n;
      const zeros = [...roots].sort((p, q) => p.compare(q));
      const cands = rrtCandidates(a0, an);
      const cTex = cands.length <= 24 ? cands.map((c) => c.toTex()).join(",\\ ") : `${cands.length} candidates`;
      const rootsIn = roots.every((r) => cands.some((c) => c.equals(r)));
      if (!rootsIn) throw new Retry();
      const first = zeros.find((z) => z.isInteger()) ?? zeros[0]!;
      const synth = f.synthetic(first);
      const rest = synth.quotient;
      const restRoots = zeros.filter((z) => !z.equals(first));
      const restTex = restRoots.map((z) => z.toTex()).join(",\\ ");
      return {
        prompt: `Use the Rational Root Theorem to find all of the zeros of $f(x) = ${polyTex(f.high())}$.`,
        answer: { kind: "set", values: zeros.map((z) => z.toNumber()), exact: zeros.map((z) => z.toString()), display: zeros.map((z) => z.toTex()).join(",\\ ") },
        answerDisplay: zeros.map((z) => `x = ${z.toTex()}`).join(",\\ "),
        inputHint: "List the zeros separated by commas, like -2, 1/2, 5",
        hints: [
          `Possible rational zeros are $\\pm p/q$ with $p \\mid ${Math.abs(a0)}$ and $q \\mid ${an}$. Test them with the Remainder Theorem or synthetic division.`,
          "Once one zero works, divide it out with synthetic division; the quotient is a quadratic you can factor.",
          `One zero is $x = ${first.toTex()}$.`,
        ],
        solution: [
          { text: `List the possible rational zeros: $${cTex}$.` },
          { text: `Test candidates until one gives remainder 0: $f(${first.toTex()}) = 0$. Divide by $(${linFac(first)})$ using synthetic division.`, math: `f(x) = (${linFac(first)})\\left(${rest.toTex()}\\right)` },
          { text: "Solve the quadratic (factor it or use the quadratic formula) for the remaining zeros.", math: `x = ${restTex}` },
          { text: "All three zeros:", math: zeros.map((z) => z.toTex()).join(",\\ ") },
        ],
        distractors: ([
          { value: zeros.map((z) => z.neg().toString()).join(", "), misconception: "sign-error", feedback: "Check the signs: a zero is the value that makes $f(x) = 0$. Substitute to confirm." },
          { value: zeros.slice(0, 2).map((z) => z.toString()).join(", "), misconception: "missed-solution", feedback: "A cubic has three zeros. Divide out the zero you found and solve the quadratic that remains." },
        ] as Distractor[]).filter((d) => d.value !== zeros.map((z) => z.toString()).join(", ")),
        misconceptions: ["sign-error", "missed-solution"],
        params: { f: f.high().map((c) => c.toNumber()), zeros: zeros.map((z) => z.toNumber()) },
      };
    }),
  verify(q) {
    const p = q.params as { f: number[]; zeros: number[] };
    const ev = (x: number) => p.f.reduce((a, c) => a * x + c, 0);
    return p.zeros.filter((z) => Math.abs(ev(z)) > 1e-6).map((z) => `f(${z}) != 0`);
  },
};

export const SYNTHETIC: QuestionTemplate[] = [syntheticDivide, syntheticFillCell, syntheticReadResult];
export const LONG_DIVISION: QuestionTemplate[] = [longByLinear, longNonMonic, dimensionWord];
export const REMAINDER_FACTOR: QuestionTemplate[] = [remainderThm, findK, factorMulti];
export const RATIONAL_ROOT: QuestionTemplate[] = [possibleZeros, findRationalZeros];
void num;
void nz;
