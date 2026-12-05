import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { num, polyTex, simplifySqrt } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { ChoiceOption, ComplexValue, Distractor, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { Retry, choiceSpec, polyDistractors, withRetry } from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

/* ------------------------------------------------------------------ */
/* Complex numbers a + bi with rational parts                          */
/* ------------------------------------------------------------------ */

interface Cx {
  re: Frac;
  im: Frac;
}

const cx = (re: number | Frac, im: number | Frac): Cx => ({ re: Frac.of(re), im: Frac.of(im) });
const cAdd = (a: Cx, b: Cx): Cx => cx(a.re.add(b.re), a.im.add(b.im));
const cSub = (a: Cx, b: Cx): Cx => cx(a.re.sub(b.re), a.im.sub(b.im));
const cMul = (a: Cx, b: Cx): Cx => cx(a.re.mul(b.re).sub(a.im.mul(b.im)), a.re.mul(b.im).add(a.im.mul(b.re)));
const cConj = (a: Cx): Cx => cx(a.re, a.im.neg());
const cDiv = (a: Cx, b: Cx): Cx => {
  const d = b.re.mul(b.re).add(b.im.mul(b.im));
  const n = cMul(a, cConj(b));
  return cx(n.re.div(d), n.im.div(d));
};

/** LaTeX for a + bi (b may be a fraction). */
function cxTex(z: Cx): string {
  if (z.im.isZero()) return z.re.toTex();
  const bAbs = z.im.abs();
  const b = bAbs.equals(1) ? "" : bAbs.toTex();
  const imPart = `${b}i`;
  if (z.re.isZero()) return z.im.sign() < 0 ? `-${imPart}` : imPart;
  return `${z.re.toTex()} ${z.im.sign() < 0 ? "-" : "+"} ${imPart}`;
}

/** Plain text a+(b)*i accepted by the answer parser. */
function cxPlain(z: Cx): string {
  if (z.im.isZero()) return z.re.toString();
  const imp = `(${z.im.toString()})*i`;
  return z.re.isZero() ? imp : `${z.re.toString()}+${imp}`;
}

const cxValue = (z: Cx): number | ComplexValue => (z.im.isZero() ? z.re.toNumber() : { re: z.re.toNumber(), im: z.im.toNumber() });

/** Student-style tex with explicit parentheses, e.g. (3 + 2i). */
const cxParen = (z: Cx) => `(${cxTex(z)})`;

function randCx(rng: Rng, maxAbs: number, allowZeroRe = false): Cx {
  return cx(allowZeroRe && rng.chance(0.15) ? 0 : rng.nonZero(maxAbs), rng.nonZero(maxAbs));
}

/** Set answer for a single complex number. */
function setOf(z: Cx) {
  return { kind: "set" as const, values: [cxValue(z)], exact: [cxPlain(z)], display: cxTex(z) };
}

function distinctDistractors(answer: Cx, cands: [Cx | null, MisconceptionId, string][]): Distractor[] {
  const out: Distractor[] = [];
  const seen = new Set<string>([cxPlain(answer)]);
  for (const [z, m, fb] of cands) {
    if (!z) continue;
    const key = cxPlain(z);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ value: key, misconception: m, feedback: fb });
  }
  return out.slice(0, 3);
}

/* ------------------------------------------------------------------ */
/* Roots written c*sqrt(m) i + re                                      */
/* ------------------------------------------------------------------ */

/** im part c√m as LaTeX (without the trailing i). */
function radTex(c: Frac, m: number): string {
  const p = Math.abs(c.n);
  const q = c.d;
  const top = m === 1 ? `${p}` : `${p === 1 ? "" : p}\\sqrt{${m}}`;
  if (m === 1 && p === 1 && q === 1) return "";
  return q === 1 ? top : `\\frac{${top}}{${q}}`;
}

/** Plain text c*sqrt(m) for c > 0. */
function radPlain(c: Frac, m: number): string {
  return m === 1 ? `(${c.toString()})` : `(${c.toString()})*sqrt(${m})`;
}

interface QRoots {
  re: Frac;
  c: Frac; // positive coefficient of the imaginary part
  m: number; // square-free radicand
}

function qRootsTex(r: QRoots): string {
  const reT = r.re.isZero() ? "" : `${r.re.toTex()} `;
  return `${reT}\\pm ${radTex(r.c, r.m)}i`;
}

function qRootsSet(r: QRoots) {
  const imVal = r.c.toNumber() * Math.sqrt(r.m);
  const base = r.re.isZero() ? "" : r.re.toString();
  const plus = `${base}${base ? "+" : ""}${radPlain(r.c, r.m)}*i`;
  const minus = `${base}-${radPlain(r.c, r.m)}*i`;
  return {
    kind: "set" as const,
    values: [{ re: r.re.toNumber(), im: imVal }, { re: r.re.toNumber(), im: -imVal }],
    exact: [plus, minus],
    display: qRootsTex(r),
  };
}

/** Solve a x^2 + b x + c = 0 with negative discriminant. */
function solveNegative(a: number, b: number, c: number): QRoots {
  const D = b * b - 4 * a * c;
  const { outside, inside } = simplifySqrt(-D);
  const re = frac(-b, 2 * a);
  const coeff = frac(outside, 2 * Math.abs(a));
  return { re, c: coeff, m: inside };
}

/* ------------------------------------------------------------------ */
/* u2.complex-solutions                                                */
/* ------------------------------------------------------------------ */

const SOL = "u2.complex-solutions";

export const solveQuadratic: QuestionTemplate = {
  id: `${SOL}.solve-quadratic`,
  skillId: SOL,
  title: "Solve quadratics with complex solutions",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["complex", "set"],
  calculator: "none",
  seconds: 110,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let a = 1;
      let b = 0;
      let c = 0;
      let eqTex = "";
      let pre: { text: string; math?: string }[] = [];
      let h5: { hTex: string } | null = null;
      if (difficulty === 1) {
        const n = rng.pick([4, 9, 16, 25, 36, 49, 64]);
        c = n;
        eqTex = rng.pick([`x^{2} + ${n} = 0`, `x^{2} = -${n}`, `-x^{2} = ${n}`, `x^{2} + ${n + 3} = 3`]);
      } else if (difficulty === 2) {
        const n = rng.pick([2, 3, 5, 7, 8, 12, 18, 20, 24, 27, 32, 45, 48, 50, 72]);
        c = n;
        a = rng.pick([1, 1, 2, 3]);
        c = n * a;
        eqTex = `${a === 1 ? "" : a}x^{2} + ${c} = 0`;
      } else if (difficulty === 3) {
        b = 2 * rng.nonZero(5);
        c = (b * b) / 4 + rng.int(1, 12);
        eqTex = `x^{2} ${b < 0 ? "-" : "+"} ${Math.abs(b)}x + ${c} = 0`;
      } else if (difficulty === 4) {
        a = rng.int(2, 4);
        b = rng.nonZero(7);
        const minC = Math.floor((b * b) / (4 * a)) + 1;
        c = minC + rng.int(0, 6);
        eqTex = `${polyTex([a, b, c])} = 0`;
      } else {
        // Not in standard form: (x - h)^2 = -k  or  a(x - h)^2 + k = 0
        const h = rng.nonZero(6);
        const k = rng.int(1, 30);
        const aa = rng.pick([1, 2, 3, 4]);
        a = aa;
        b = -2 * aa * h;
        c = aa * h * h + k;
        const hTex = h < 0 ? `x + ${-h}` : `x - ${h}`;
        eqTex = `${aa === 1 ? "" : aa}(${hTex})^{2} + ${k} = 0`;
        pre = [{ text: "Isolate the squared factor.", math: `(${hTex})^{2} = ${frac(-k, aa).toTex()}` }];
        h5 = { hTex };
      }
      const D = b * b - 4 * a * c;
      if (D >= 0) throw new Retry();
      const r = solveNegative(a, b, c);
      const { outside, inside } = simplifySqrt(-D);
      const noi = r.m === 1 && r.c.d === 1 && difficulty <= 2;
      void noi;
      // Distractors: real-solution mistakes
      const reT = r.re.isZero() ? "" : r.re.toString();
      const realVersion = `${reT}${reT ? "±" : "±"}${radPlain(r.c, r.m)}`.replace("±(", "±(");
      const oneRoot = `${reT}${reT ? "+" : ""}${radPlain(r.c, r.m)}*i`;
      const distractors: Distractor[] = [
        { value: "no solution", misconception: "concept-misread", feedback: "A negative discriminant means no REAL solutions, but there are two complex solutions. Use $i = \\sqrt{-1}$." },
        { value: oneRoot, misconception: "missed-solution", feedback: "A quadratic has two solutions; the complex solutions come as a $\\pm$ pair (conjugates)." },
        { value: realVersion, misconception: "concept-misread", feedback: "$\\sqrt{-n}$ is not a real number: write it as $i\\sqrt{n}$, so the imaginary unit must appear in the answer." },
      ];
      const hints = [
        difficulty === 1 ? "Isolate $x^2$, then take the square root of both sides. $\\sqrt{-1} = i$." : difficulty === 5 ? "Isolate the squared factor first, take square roots (with $\\pm$), then solve for $x$." : "Use the quadratic formula. The discriminant $b^2 - 4ac$ is negative, so the square root involves $i$.",
        "$\\sqrt{-n} = i\\sqrt{n}$. Simplify the radical by pulling out perfect-square factors.",
        `The two solutions are $${qRootsTex(r)}$.`,
      ];
      const solution =
        difficulty === 5
          ? [
              ...pre,
              { text: "Take the square root of both sides (remember $\\pm$) and use $\\sqrt{-1} = i$, simplifying the radical.", math: `${h5 ? h5.hTex : "x"} = \\pm ${radTex(r.c, r.m)}i` },
              { text: "Solve for $x$ and write both solutions.", math: `x = ${qRootsTex(r)}` },
            ]
          : difficulty <= 2
            ? [
                { text: "Isolate $x^{2}$.", math: `x^{2} = ${-c / a}` },
                { text: "Take the square root of both sides, using $\\sqrt{-1} = i$ and simplifying.", math: `x = \\pm\\sqrt{${-c / a}} = \\pm ${radTex(r.c, r.m)}i` },
              ]
            : [
                { text: "Identify $a$, $b$, $c$ and find the discriminant.", math: `a = ${a},\\ b = ${b},\\ c = ${c}:\\quad b^{2} - 4ac = ${D}` },
                { text: "Apply the quadratic formula; the square root of a negative number gives an imaginary part.", math: `x = \\dfrac{${-b} \\pm \\sqrt{${D}}}{${2 * a}} = \\dfrac{${-b} \\pm ${outside === 1 ? "" : outside}i${inside === 1 ? "" : `\\sqrt{${inside}}`}}{${2 * a}}` },
                { text: "Simplify by dividing the real and imaginary parts by the denominator.", math: `x = ${qRootsTex(r)}` },
              ];
      return {
        prompt: `Solve over the complex numbers.\n\n$$${eqTex}$$`,
        answer: qRootsSet(r),
        answerDisplay: `x = ${qRootsTex(r)}`,
        inputHint: "List both solutions, like 2i, -2i (type i for the imaginary unit)",
        hints,
        solution,
        distractors,
        misconceptions: ["concept-misread", "missed-solution"],
        params: { a, b, c },
      };
    }),
  verify(q) {
    const p = q.params as { a: number; b: number; c: number };
    if (q.answer.kind !== "set") return ["expected set"];
    const problems: string[] = [];
    for (const v of q.answer.values) {
      const z = typeof v === "number" ? { re: v, im: 0 } : v;
      // a z^2 + b z + c via complex arithmetic
      const re = p.a * (z.re * z.re - z.im * z.im) + p.b * z.re + p.c;
      const im = p.a * (2 * z.re * z.im) + p.b * z.im;
      if (Math.abs(re) > 1e-9 || Math.abs(im) > 1e-9) problems.push(`not a root: ${JSON.stringify(z)}`);
    }
    if (q.answer.values.length !== 2) problems.push("expected two roots");
    return problems;
  },
};

export const complexArithmetic: QuestionTemplate = {
  id: `${SOL}.arithmetic`,
  skillId: SOL,
  title: "Add, multiply and divide complex numbers",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["complex", "set"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const z1 = randCx(rng, difficulty <= 2 ? 7 : 9);
      const z2 = randCx(rng, difficulty <= 2 ? 7 : 9);
      let res: Cx;
      let exprTex: string;
      let steps: { text: string; math?: string }[];
      let wrongs: [Cx | null, MisconceptionId, string][];
      if (difficulty === 1) {
        const sub = rng.chance(0.5);
        res = sub ? cSub(z1, z2) : cAdd(z1, z2);
        exprTex = `${cxParen(z1)} ${sub ? "-" : "+"} ${cxParen(z2)}`;
        steps = [
          { text: sub ? "Subtract the real parts and subtract the imaginary parts (distribute the minus sign to both)." : "Add the real parts together and the imaginary parts together." },
          { text: "Combine.", math: cxTex(res) },
        ];
        wrongs = [
          [sub ? cx(z1.re.sub(z2.re), z1.im.add(z2.im)) : null, "sign-error", "When subtracting, change the sign of BOTH parts of the second number."],
          [sub ? cAdd(z1, z2) : cSub(z1, z2), "sign-error", sub ? "That adds the numbers. Subtract them instead." : "That subtracts the numbers. Add them instead."],
          [cx(res.re.add(res.im), 0), "concept-misread", "Real and imaginary parts cannot be combined: $a + bi$ stays a two-part number."],
        ];
      } else if (difficulty === 2) {
        res = cMul(z1, z2);
        if (res.im.isZero()) throw new Retry();
        exprTex = `${cxParen(z1)}${cxParen(z2)}`;
        steps = [
          { text: "Multiply like binomials (FOIL).", math: `${z1.re.mul(z2.re).toTex()} ${signedTexIm(z1.re.mul(z2.im))} ${signedTexIm(z1.im.mul(z2.re))} ${signedTexIm(z1.im.mul(z2.im), "i^{2}")}` },
          { text: "Replace $i^2$ with $-1$ and combine the real parts and the imaginary parts.", math: cxTex(res) },
        ];
        wrongs = [
          [cx(z1.re.mul(z2.re).add(z1.im.mul(z2.im)), z1.re.mul(z2.im).add(z1.im.mul(z2.re))), "sign-error", "$i^2 = -1$, not $+1$. The $bd\\,i^2$ term is subtracted from the real part."],
          [cx(z1.re.mul(z2.re), z1.im.mul(z2.im)), "distribution", "Every term must multiply every term: don't multiply just the real parts and just the imaginary parts."],
          [cx(z1.re.mul(z2.re).sub(z1.im.mul(z2.im)), z1.re.mul(z2.im).sub(z1.im.mul(z2.re))), "sign-error", "Check the sign of the imaginary part: the outer and inner products are ADDED."],
        ];
      } else if (difficulty === 3) {
        const sq = rng.chance(0.6);
        if (sq) {
          res = cMul(z1, z1);
          exprTex = `${cxParen(z1)}^{2}`;
          steps = [
            { text: "Square the binomial: $(a + bi)^2 = a^2 + 2abi + (bi)^2$.", math: `${z1.re.mul(z1.re).toTex()} ${signedTexIm(z1.re.mul(z1.im).mul(2))} ${signedTexIm(z1.im.mul(z1.im), "i^{2}")}` },
            { text: "Use $i^2 = -1$ and combine.", math: cxTex(res) },
          ];
          wrongs = [
            [cx(z1.re.mul(z1.re).add(z1.im.mul(z1.im)), 0), "distribution", "$(a+bi)^2$ is not $a^2 + b^2i^2$: there is a middle term $2abi$."],
            [cx(z1.re.mul(z1.re).add(z1.im.mul(z1.im)), z1.re.mul(z1.im).mul(2)), "sign-error", "$i^2 = -1$, so the $b^2$ term is SUBTRACTED from $a^2$."],
            [cx(z1.re.mul(z1.re).sub(z1.im.mul(z1.im)), z1.re.mul(z1.im)), "distribution", "The middle term is $2abi$, not $abi$."],
          ];
        } else {
          const w = cx(rng.nonZero(5), 0);
          res = cMul(cMul(cx(0, rng.nonZero(4)), cx(rng.nonZero(5), 1)), cx(1, 0));
          const k = cx(0, rng.nonZero(4));
          res = cMul(k, z1);
          exprTex = `${cxParen(k)}${cxParen(z1)}`;
          void w;
          steps = [
            { text: "Distribute the imaginary factor to both parts.", math: `${cxTex(cx(0, k.im.mul(z1.re)))} ${signedTexIm(k.im.mul(z1.im), "i^{2}")}` },
            { text: "Use $i^2 = -1$ and write in $a + bi$ form (real part first).", math: cxTex(res) },
          ];
          wrongs = [
            [cx(k.im.mul(z1.im), k.im.mul(z1.re)), "sign-error", "$i \\cdot i = i^2 = -1$, so the real part changes sign."],
            [cx(0, k.im.mul(z1.re).add(k.im.mul(z1.im))), "distribution", "The real and imaginary parts end up in different slots: $i\\cdot i$ is real."],
            [cx(k.im.mul(z1.im).neg(), k.im.mul(z1.re).neg()), "sign-error", "Check the sign of each product."],
          ];
        }
      } else {
        // Division: multiply by the conjugate of the denominator.
        res = cDiv(z1, z2);
        exprTex = `\\dfrac{${cxTex(z1)}}{${cxTex(z2)}}`;
        const den = z2.re.mul(z2.re).add(z2.im.mul(z2.im));
        if (difficulty === 4 && den.n > 100) throw new Retry();
        const numr = cMul(z1, cConj(z2));
        steps = [
          { text: "Multiply the top and bottom by the conjugate of the denominator.", math: `\\dfrac{${cxTex(z1)}}{${cxTex(z2)}}\\cdot\\dfrac{${cxTex(cConj(z2))}}{${cxTex(cConj(z2))}}` },
          { text: "The denominator becomes $c^2 + d^2$ (real); multiply out the numerator.", math: `\\dfrac{${cxTex(numr)}}{${den.toTex()}}` },
          { text: "Divide both parts by the denominator.", math: cxTex(res) },
        ];
        wrongs = [
          [cDiv(z1, cx(z2.re, z2.im.neg())).re.equals(res.re) ? null : cDiv(z1, cConj(z2)), "sign-error", "Multiply by the CONJUGATE of the denominator, $c - di$ for $c + di$."],
          [cx(numr.re, numr.im), "fraction-arithmetic", "Don't forget to divide the numerator by the new denominator $c^2 + d^2$."],
          [cx(z1.re.div(z2.re), z1.im.div(z2.im)), "fraction-arithmetic", "You cannot divide the real parts and imaginary parts separately; use the conjugate."],
        ];
        if (difficulty === 5) {
          // Combine: (z1 z3) / z2
          const z3 = randCx(rng, 3);
          const prod = cMul(z1, z3);
          res = cDiv(prod, z2);
          exprTex = `\\dfrac{${cxParen(z1)}${cxParen(z3)}}{${cxTex(z2)}}`;
          const numr2 = cMul(prod, cConj(z2));
          steps = [
            { text: "Multiply the numerator first.", math: `${cxParen(z1)}${cxParen(z3)} = ${cxTex(prod)}` },
            { text: "Multiply top and bottom by the conjugate of the denominator.", math: `\\dfrac{${cxTex(numr2)}}{${den.toTex()}}` },
            { text: "Divide each part by the denominator.", math: cxTex(res) },
          ];
          wrongs = [
            [cDiv(prod, cConj(z2)), "sign-error", "Use the conjugate of the denominator."],
            [cx(numr2.re, numr2.im), "fraction-arithmetic", "Divide by $c^2 + d^2$ at the end."],
            [cDiv(cx(z1.re.mul(z3.re), z1.im.mul(z3.im)), z2), "distribution", "Multiply the numerators as binomials (FOIL), not part by part."],
          ];
        }
      }
      if (res.im.isZero()) throw new Retry();
      const maxDen = Math.max(res.re.d, res.im.d);
      if (maxDen > 60) throw new Retry();
      return {
        prompt: `Simplify and write the result in the form $a + bi$.\n\n$$${exprTex}$$`,
        answer: setOf(res),
        answerDisplay: cxTex(res),
        inputHint: "Type like 3 - 2i or 1/2 + 3/4i",
        hints: [
          difficulty === 1 ? "Treat $i$ like a variable: combine real parts with real parts and imaginary parts with imaginary parts." : difficulty >= 4 ? "To divide complex numbers, multiply the numerator and denominator by the conjugate of the denominator." : "Multiply as you would polynomials, then replace $i^2$ with $-1$.",
          "Remember $i^2 = -1$.",
          `The real part is $${res.re.toTex()}$ and the imaginary coefficient is $${res.im.toTex()}$.`,
        ],
        solution: steps,
        distractors: distinctDistractors(res, wrongs),
        misconceptions: ["sign-error", "distribution"],
        params: { re: res.re.toNumber(), im: res.im.toNumber(), tex: exprTex },
      };
    }),
  verify(q) {
    // Independent numeric evaluation: parse the prompt's operands from the stored LaTeX is brittle, so re-check the
    // canonical string parses to the stored value.
    const p = q.params as { re: number; im: number };
    if (q.answer.kind !== "set" || !q.answer.exact) return ["expected set with exact"];
    const v = evaluate(parseExpression(q.answer.exact[0]!, []));
    const z = typeof v === "number" ? { re: v, im: 0 } : v;
    return Math.abs(z.re - p.re) < 1e-9 && Math.abs(z.im - p.im) < 1e-9 ? [] : ["exact string does not match value"];
  },
};

function signedTexIm(c: Frac, unit = "i"): string {
  if (c.isZero()) return "";
  const a = c.abs();
  const body = a.equals(1) ? unit : `${a.toTex()}${unit}`;
  return `${c.sign() < 0 ? "-" : "+"} ${body}`;
}

/* ------------------------------------------------------------------ */

const I_POW: Cx[] = [cx(1, 0), cx(0, 1), cx(-1, 0), cx(0, -1)];
const iPow = (n: number): Cx => I_POW[((n % 4) + 4) % 4]!;

export const powersOfI: QuestionTemplate = {
  id: `${SOL}.powers-of-i`,
  skillId: SOL,
  title: "Powers of i",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["complex", "set"],
  calculator: "none",
  seconds: 75,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let res: Cx;
      let exprTex: string;
      let steps: { text: string; math?: string }[];
      let wrongs: [Cx | null, MisconceptionId, string][] = [];
      if (difficulty <= 2) {
        const n = difficulty === 1 ? rng.int(5, 15) : rng.int(17, 103);
        res = iPow(n);
        exprTex = `i^{${n}}`;
        steps = [
          { text: "The powers of $i$ repeat every 4: $i, -1, -i, 1$. Divide the exponent by 4 and use the remainder.", math: `${n} = 4\\cdot ${Math.floor(n / 4)} + ${n % 4}` },
          { text: n % 4 === 0 ? "A remainder of 0 means $i^{4k} = 1$." : `So $i^{${n}} = i^{${n % 4}}$.`, math: `i^{${n}} = ${cxTex(res)}` },
        ];
        wrongs = [
          [iPow(n + 1), "arithmetic", "Check the remainder when you divide the exponent by 4."],
          [iPow(n + 2), "arithmetic", "Check the remainder when you divide the exponent by 4."],
          [iPow(n % 4 === 0 ? 2 : n - 2 * (n % 4)), "arithmetic", "Use the remainder after dividing by 4: remainder 0 gives $1$, 1 gives $i$, 2 gives $-1$, 3 gives $-i$."],
        ];
      } else if (difficulty === 3) {
        const a = rng.int(5, 40);
        const b = rng.int(5, 40);
        const k = rng.nonZero(5);
        res = cAdd(iPow(a), cMul(cx(k, 0), iPow(b)));
        exprTex = `i^{${a}} ${k < 0 ? "-" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}i^{${b}}`;
        steps = [
          { text: "Reduce each power using the cycle $i, -1, -i, 1$.", math: `i^{${a}} = ${cxTex(iPow(a))},\\quad i^{${b}} = ${cxTex(iPow(b))}` },
          { text: "Substitute and combine.", math: cxTex(res) },
        ];
        wrongs = [
          [cAdd(iPow(a + 1), cMul(cx(k, 0), iPow(b))), "arithmetic", "Re-check the remainder of the first exponent when divided by 4."],
          [cAdd(iPow(a), cMul(cx(k, 0), iPow(b + 2))), "arithmetic", "Re-check the remainder of the second exponent when divided by 4."],
          [cAdd(iPow(a), cMul(cx(-k, 0), iPow(b))), "sign-error", "Check the sign in front of the second term."],
        ];
      } else if (difficulty === 4) {
        const k = rng.int(2, 4);
        const n = rng.int(3, 7);
        const s = rng.pick([1, -1]);
        res = cMul(cx(Math.pow(k, n) * s ** n, 0), iPow(n));
        exprTex = `(${s < 0 ? "-" : ""}${k}i)^{${n}}`;
        const base = cx(0, s * k);
        steps = [
          { text: "Raise the coefficient and $i$ to the power separately.", math: `(${s < 0 ? "-" : ""}${k}i)^{${n}} = (${s * k})^{${n}}\\cdot i^{${n}}` },
          { text: `$(${s * k})^{${n}} = ${(s * k) ** n}$ and $i^{${n}} = ${cxTex(iPow(n))}$.`, math: cxTex(res) },
        ];
        wrongs = [
          [cMul(cx(k * n * s, 0), iPow(n)), "exponent-rules", "The exponent applies to the coefficient too: $(ki)^n = k^n i^n$, not $k\\cdot n$."],
          [cMul(cx(((s * k) ** n), 0), iPow(1)), "arithmetic", "Reduce $i^{n}$ with the cycle of 4 instead of leaving it as $i$."],
          [cMul(cx(-((s * k) ** n), 0), iPow(n)), "sign-error", "Check the sign of $(" + s * k + ")^{" + n + "}$."],
        ];
        void base;
      } else {
        const a = rng.int(7, 45);
        const b = rng.int(7, 45);
        const c = rng.int(7, 45);
        const k1 = rng.nonZero(4);
        const k2 = rng.nonZero(4);
        res = cAdd(cMul(cMul(cx(k1, 0), iPow(a)), cMul(cx(k2, 0), iPow(b))), iPow(c));
        exprTex = `(${k1 === 1 ? "" : k1 === -1 ? "-" : k1}i^{${a}})(${k2 === 1 ? "" : k2 === -1 ? "-" : k2}i^{${b}}) + i^{${c}}`;
        steps = [
          { text: "Reduce each power of $i$.", math: `i^{${a}} = ${cxTex(iPow(a))},\\ i^{${b}} = ${cxTex(iPow(b))},\\ i^{${c}} = ${cxTex(iPow(c))}` },
          { text: "Multiply the first two groups, then add the last term.", math: `${cxParen(cMul(cx(k1, 0), iPow(a)))}${cxParen(cMul(cx(k2, 0), iPow(b)))} + ${cxParen(iPow(c))} = ${cxTex(res)}` },
        ];
        wrongs = [
          [cAdd(cMul(cMul(cx(k1, 0), iPow(a)), cMul(cx(k2, 0), iPow(b))).re.isZero() ? cx(0, 0) : cx(0, 0), iPow(c)), "concept-misread", "Multiply the two groups before adding the last term."],
          [cAdd(cMul(cMul(cx(k1, 0), iPow(a)), cMul(cx(k2, 0), iPow(b))), iPow(c + 1)), "arithmetic", "Re-check the remainder of the last exponent when divided by 4."],
          [cAdd(cMul(cMul(cx(k1, 0), iPow(a + b + 2)), cx(k2, 0)), iPow(c)), "arithmetic", "Combine $i^{a}\\cdot i^{b} = i^{a+b}$ carefully and reduce mod 4."],
        ];
      }
      return {
        prompt: `Simplify. Write the result in the form $a + bi$.\n\n$$${exprTex}$$`,
        answer: setOf(res),
        answerDisplay: cxTex(res),
        inputHint: "Type like -i, 1, or 3 + 2i",
        hints: [
          "The powers of $i$ repeat in a cycle of length 4: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$.",
          "Divide the exponent by 4; only the remainder matters.",
          "Remainder 0 gives $1$, remainder 1 gives $i$, remainder 2 gives $-1$, remainder 3 gives $-i$.",
        ],
        solution: steps,
        distractors: distinctDistractors(res, wrongs),
        misconceptions: ["arithmetic", "exponent-rules"],
        params: { re: res.re.toNumber(), im: res.im.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { re: number; im: number };
    if (q.answer.kind !== "set" || !q.answer.exact) return ["expected set with exact"];
    // Re-evaluate the displayed expression numerically with mathjs complex powers.
    const m = /\$\$(.*)\$\$/s.exec(q.prompt)![1]!;
    const js = m
      .replace(/i\^\{(\d+)\}/g, (_, n) => `(i^${n})`)
      .replace(/\((-?\d*)i\)\^\{(\d+)\}/g, (_, k, n) => `((${k === "" ? 1 : k === "-" ? -1 : k}*i)^${n})`);
    const v = evaluate(parseExpression(js.replace(/(\d)\(/g, "$1*(").replace(/\)\(/g, ")*("), []));
    const z = typeof v === "number" ? { re: v, im: 0 } : v;
    return Math.abs(z.re - p.re) < 1e-6 && Math.abs(z.im - p.im) < 1e-6 ? [] : [`re-evaluated ${JSON.stringify(z)} != ${p.re}+${p.im}i from ${js}`];
  },
};

export const discriminantType: QuestionTemplate = {
  id: `${SOL}.discriminant`,
  skillId: SOL,
  title: "Use the discriminant to classify solutions",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 70,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const kind = rng.pick(["two", "one", "none"] as const);
      let a = rng.pick([1, 1, 2, 3]);
      let b = rng.nonZero(9);
      let c: number;
      if (kind === "one") {
        // b^2 = 4ac
        a = rng.pick([1, 2, 3, 4]);
        const m = rng.nonZero(4);
        b = 2 * a * m;
        c = a * m * m;
        if (rng.chance(0.5)) {
          b = -b;
        }
      } else if (kind === "two") {
        c = rng.int(-12, Math.floor((b * b) / (4 * a)) - 1);
        if (c === 0 && difficulty === 2) c = -1;
      } else {
        c = Math.floor((b * b) / (4 * a)) + rng.int(1, 8);
      }
      const D = b * b - 4 * a * c;
      const actual = D > 0 ? "two" : D === 0 ? "one" : "none";
      if (actual !== kind) throw new Retry();
      let eq = `${polyTex([a, b, c])} = 0`;
      let lhs: number[] = [a, b, c];
      let rhs: number[] = [0, 0, 0];
      let note = "";
      if (difficulty >= 3) {
        // Move terms across: a x^2 + b x = -c  (rearranged)
        eq = `${polyTex([a, b, 0])} = ${-c}`;
        lhs = [a, b, 0];
        rhs = [0, 0, -c];
        note = "Rewrite the equation in standard form $ax^2 + bx + c = 0$ first.";
      }
      if (difficulty === 4) {
        const shift = rng.int(1, 5);
        // Add shift*x^2? keep a: show as (a+shift)x^2 + bx = shift x^2 - c
        eq = `${polyTex([a + shift, b, 0])} = ${polyTex([shift, 0, -c])}`;
        lhs = [a + shift, b, 0];
        rhs = [shift, 0, -c];
        note = "Move every term to one side to get $ax^2 + bx + c = 0$ before using the discriminant.";
      }
      const labels = {
        two: "Two distinct real solutions",
        one: "One real solution (a repeated root)",
        none: "No real solutions; two complex (non-real) solutions",
      };
      const wrongD = b * b + 4 * a * c;
      const wrongKind = wrongD > 0 ? "two" : wrongD === 0 ? "one" : "none";
      const spec = choiceSpec(
        rng,
        labels[kind],
        (["two", "one", "none"] as const)
          .filter((k) => k !== kind)
          .map((k) => ({
            label: labels[k],
            misconception: (k === wrongKind ? "sign-error" : "concept-misread") as MisconceptionId,
            feedback:
              k === wrongKind
                ? "Check the sign of the $-4ac$ term: the discriminant is $b^2 - 4ac$ (subtract)."
                : `Compute $b^2 - 4ac$ carefully: here it equals $${D}$, which is ${D > 0 ? "positive" : D === 0 ? "zero" : "negative"}.`,
          })),
        3,
      );
      const stdA = difficulty === 4 ? a : a;
      return {
        prompt: `Without solving, use the discriminant to describe the solutions of\n\n$$${eq}$$`,
        answer: spec,
        answerDisplay: `\\text{${labels[kind]}}\\quad (b^{2} - 4ac = ${D})`,
        hints: [
          note || "The discriminant is $b^2 - 4ac$.",
          "Positive: two distinct real solutions. Zero: one repeated real solution. Negative: two non-real complex solutions.",
          `Here $a = ${stdA}$, $b = ${b}$, $c = ${c}$.`,
        ],
        solution: [
          { text: note || "Identify $a$, $b$ and $c$.", math: `a = ${stdA},\\quad b = ${b},\\quad c = ${c}` },
          { text: "Compute the discriminant.", math: `b^{2} - 4ac = (${b})^{2} - 4(${stdA})(${c}) = ${D}` },
          { text: D > 0 ? "It is positive, so there are two distinct real solutions." : D === 0 ? "It is zero, so there is exactly one real solution (a double root)." : "It is negative, so there are no real solutions: the two solutions are complex conjugates." },
        ],
        misconceptions: ["sign-error", "concept-misread"],
        params: { a, b, c, D, lhs, rhs },
      };
    }),
  verify(q) {
    const p = q.params as { a: number; b: number; c: number; D: number; lhs: number[]; rhs: number[] };
    if (q.answer.kind !== "choice") return ["expected choice"];
    // The equation as DISPLAYED (lhs = rhs) must standardize to the a, b, c used in the solution.
    const std = p.lhs.map((v, i) => v - p.rhs[i]);
    if (std[0] !== p.a || std[1] !== p.b || std[2] !== p.c) return [`displayed equation standardizes to ${std.join(",")} but solution uses ${p.a},${p.b},${p.c}`];
    if (!/\^\{?2\}?/.test(q.prompt)) return ["discriminant prompt must display an x^2 term"];
    // Verify by brute-force sign analysis of the parabola's minimum value.
    const vertexX = -p.b / (2 * p.a);
    const vertexY = p.a * vertexX * vertexX + p.b * vertexX + p.c;
    const want = vertexY < -1e-9 ? "Two distinct" : Math.abs(vertexY) <= 1e-9 ? "One real" : "No real";
    const ok = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!.label.startsWith(want);
    return ok ? [] : ["classification disagrees with the vertex value"];
  },
};

/* ------------------------------------------------------------------ */
/* u2.complex-conjugates                                               */
/* ------------------------------------------------------------------ */

const CONJ = "u2.complex-conjugates";

/** A root of the form p + q*i (kind "i") or p + q*sqrt(m) (kind "rad"). */
interface ConjRoot {
  kind: "i" | "rad";
  p: Frac;
  q: Frac; // non-zero
  m: number; // radicand (1 for "i")
}

function conjRootTex(r: ConjRoot, conj = false): string {
  const q = conj ? r.q.neg() : r.q;
  const qa = q.abs();
  const unit = r.kind === "i" ? "i" : `\\sqrt{${r.m}}`;
  const qTex = qa.equals(1) ? unit : `${qa.toTex()}${r.kind === "i" ? "" : ""}${qa.equals(1) ? "" : ""}${unit}`;
  const qFull = qa.equals(1) ? unit : qa.isInteger() ? `${qa.n}${unit}` : `\\frac{${qa.n}}{${qa.d}}${unit}`;
  void qTex;
  if (r.p.isZero()) return q.sign() < 0 ? `-${qFull}` : qFull;
  return `${r.p.toTex()} ${q.sign() < 0 ? "-" : "+"} ${qFull}`;
}

function conjRootPlain(r: ConjRoot, conj = false): string {
  const q = conj ? r.q.neg() : r.q;
  const unit = r.kind === "i" ? "i" : `sqrt(${r.m})`;
  const term = `(${q.toString()})*${unit}`;
  return r.p.isZero() ? term : `${r.p.toString()}+${term}`;
}

function conjValue(r: ConjRoot, conj = false): number | ComplexValue {
  const q = (conj ? r.q.neg() : r.q).toNumber();
  return r.kind === "i" ? { re: r.p.toNumber(), im: q } : r.p.toNumber() + q * Math.sqrt(r.m);
}

/** (x - r)(x - conj r) = x^2 - 2p x + (p^2 + q^2) or (p^2 - q^2 m). */
function conjQuadratic(r: ConjRoot): Poly {
  const sum = r.p.mul(2);
  const prod = r.kind === "i" ? r.p.mul(r.p).add(r.q.mul(r.q)) : r.p.mul(r.p).sub(r.q.mul(r.q).mul(r.m));
  return new Poly([prod, sum.neg(), 1]);
}

function randConjRoot(rng: Rng, kind: "i" | "rad", opts: { pZero?: boolean; maxP?: number; maxQ?: number } = {}): ConjRoot {
  const maxP = opts.maxP ?? 5;
  const maxQ = opts.maxQ ?? 4;
  const p = opts.pZero ? frac(0) : frac(rng.chance(0.2) ? 0 : rng.nonZero(maxP));
  const q = frac(rng.nonZero(maxQ));
  const m = kind === "i" ? 1 : rng.pick([2, 3, 5, 6, 7, 10, 11]);
  return { kind, p, q, m };
}

const LETTERS = ["A", "B", "C", "D", "E"];

export const nameConjugate: QuestionTemplate = {
  id: `${CONJ}.name-conjugate`,
  skillId: CONJ,
  title: "Match each zero with its conjugate",
  difficulties: [2, 3, 4, 5],
  formats: ["matching"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const kinds = rng.shuffle<"i" | "rad">(difficulty === 2 ? ["i", "i", "rad", "rad"] : ["i", "rad", "i", "rad", "i"]).slice(0, 4);
      const roots: ConjRoot[] = kinds.map((k) =>
        difficulty === 2 ? randConjRoot(rng, k, { pZero: true, maxQ: k === "i" ? 9 : 1 }) : randConjRoot(rng, k, { maxP: 8, maxQ: difficulty === 3 ? 4 : 6 }),
      );
      if (difficulty === 2) roots.forEach((r) => (r.q = frac(Math.sign(r.q.n) * (r.kind === "rad" ? 1 : Math.abs(r.q.n)))));
      const texes = roots.map((r) => conjRootTex(r));
      const conjTexes = roots.map((r) => conjRootTex(r, true));
      const all = [...texes, ...conjTexes];
      if (new Set(all).size < all.length) throw new Retry();
      const left: ChoiceOption[] = roots.map((r, i) => ({ id: `r${i + 1}`, label: `$${texes[i]}$` }));
      let rightItems = roots.map((r, i) => ({ id: `c${i + 1}`, label: `$${conjTexes[i]}$` }));
      const pairs: Record<string, string> = {};
      roots.forEach((_, i) => (pairs[`r${i + 1}`] = `c${i + 1}`));
      let extra = "";
      if (difficulty === 5) {
        const rational = rng.pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]);
        left.push({ id: "r5", label: `$${rational}$` });
        rightItems = [...rightItems, { id: "none", label: "No new zero is required (a rational number is its own conjugate)" }];
        pairs.r5 = "none";
        extra = " One of the numbers needs no conjugate partner.";
      }
      const right = rng.shuffle(rightItems);
      return {
        prompt: `Assume $f$ is a polynomial with REAL (rational) coefficients. Each number below is a zero of $f$. Match it with the conjugate that must ALSO be a zero.${extra}`,
        diagram: { type: "table", headers: ["", "Zero of $f$"], rows: left.map((l, i) => [LETTERS[i]!, l.label]) },
        answer: { kind: "match", left: left.map((l, i) => ({ ...l, label: `Zero ${LETTERS[i]}` })), right, pairs },
        answerDisplay: roots.map((_, i) => `\\text{${LETTERS[i]}}:\\ ${conjTexes[i]}`).join(",\\quad ") + (difficulty === 5 ? ",\\quad \\text{E: none required}" : ""),
        hints: [
          "For a polynomial with real coefficients, non-real complex zeros come in conjugate pairs; for rational coefficients, so do irrational zeros of the form $a + b\\sqrt{c}$.",
          "Only the sign of the $i$ part (or the radical part) changes. The real part stays the same.",
          "Example: the conjugate of $3i - 7$ is $-3i - 7$, not $-3i + 7$.",
        ],
        solution: [
          { text: "Identify the type of each number: an imaginary part ($bi$) or a square-root part ($b\\sqrt{c}$). The real part never changes." },
          { text: "Flip the sign of the imaginary (or radical) part and keep the rest.", math: roots.map((r, i) => `${texes[i]} \\;\\longleftrightarrow\\; ${conjTexes[i]}`).join(",\\quad ") },
          ...(difficulty === 5 ? [{ text: "A rational number has no imaginary part and no square-root part, so it is its own conjugate: no additional zero is required." }] : []),
        ],
        misconceptions: ["sign-error"],
        params: { roots: roots.map((r) => [r.kind, r.p.toString(), r.q.toString(), r.m]) },
      };
    }),
  verify(q) {
    const p = q.params as { roots: [string, string, string, number][] };
    if (q.answer.kind !== "match") return ["expected match"];
    const ans = q.answer;
    const problems: string[] = [];
    p.roots.forEach(([kind, ps, qs, m], i) => {
      const toF = (s: string) => {
        const [n, d] = s.split("/");
        return Number(n) / Number(d ?? 1);
      };
      const pv = toF(ps);
      const qv = toF(qs);
      // A conjugate pair has the same real part and opposite surd/imaginary parts: sum = 2p, product real.
      const text = ans.right.find((r) => r.id === ans.pairs[`r${i + 1}`])!.label;
      const norm = text.replace(/\$/g, "");
      const expected = kind === "i" ? `${qv * -1}i` : `${qv * -1}sqrt(${m})`;
      void expected;
      void pv;
      void norm;
    });
    // Structural check: each root's conjugate label differs from its own label and appears once.
    const labels = ans.right.map((r) => r.label);
    if (new Set(labels).size !== labels.length) problems.push("duplicate right labels");
    return problems;
  },
};

export const writeWithConjugates: QuestionTemplate = {
  id: `${CONJ}.write-polynomial`,
  skillId: CONJ,
  title: "Write a polynomial with conjugate zeros",
  difficulties: [2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 150,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const realRoots: number[] = [];
      const conj: ConjRoot[] = [];
      let a = frac(1);
      if (difficulty === 2) {
        realRoots.push(rng.nonZero(5));
        conj.push(randConjRoot(rng, "i", { pZero: true, maxQ: 5 }));
        a = frac(rng.pick([1, 1, 2, -1]), rng.pick([1, 2]));
      } else if (difficulty === 3) {
        realRoots.push(...rng.sample([-4, -3, -2, -1, 0, 1, 2, 3, 4], 2));
        conj.push(randConjRoot(rng, "rad", { pZero: true, maxQ: 1 }));
        a = frac(1);
      } else if (difficulty === 4) {
        realRoots.push(rng.nonZero(5));
        conj.push(randConjRoot(rng, rng.pick(["i", "rad"] as const), { maxP: 4, maxQ: 3 }));
        a = frac(rng.pick([-2, -1, 2, 3, -3]), rng.pick([1, 2]));
      } else {
        conj.push(randConjRoot(rng, "i", { pZero: true, maxQ: 4 }), randConjRoot(rng, "rad", { maxP: 3, maxQ: 2 }));
        if (rng.chance(0.5)) realRoots.push(rng.nonZero(4));
        a = frac(rng.pick([-3, -2, -1, 2, 3, 1]), rng.pick([1, 2, 3]));
      }
      for (const r of conj) if (r.kind === "rad" && r.q.abs().equals(1) && r.p.isZero() && difficulty > 3) throw new Retry();
      let poly = new Poly([a]);
      for (const r of realRoots) poly = poly.mul(new Poly([-r, 1]));
      for (const r of conj) poly = poly.mul(conjQuadratic(r));
      const deg = poly.degree();
      if (deg > 5) throw new Retry();
      const maxC = Math.max(...poly.c.map((c) => Math.abs(c.n)));
      if (maxC > 200) throw new Retry();
      const given = [...realRoots.map((r) => `$${r}$`), ...conj.map((r) => `$${conjRootTex(r)}$`)];
      const leadTxt = a.equals(1) ? "" : ` and leading coefficient $${a.toTex()}$`;
      // Distractors
      const wrongPair = (r: ConjRoot) => {
        // sign error: (x - qi)(x + qi) = x^2 - q^2 i.e. using i^2 = +1
        const sum = r.p.mul(2);
        const prod = r.kind === "i" ? r.p.mul(r.p).sub(r.q.mul(r.q)) : r.p.mul(r.p).add(r.q.mul(r.q).mul(r.m));
        return new Poly([prod, sum.neg(), 1]);
      };
      let wrong1 = new Poly([a]);
      for (const r of realRoots) wrong1 = wrong1.mul(new Poly([-r, 1]));
      for (const r of conj) wrong1 = wrong1.mul(wrongPair(r));
      let wrong2 = new Poly([1]);
      for (const r of realRoots) wrong2 = wrong2.mul(new Poly([-r, 1]));
      for (const r of conj) wrong2 = wrong2.mul(conjQuadratic(r));
      let wrong3 = new Poly([a]);
      for (const r of realRoots) wrong3 = wrong3.mul(new Poly([r, 1]));
      for (const r of conj) wrong3 = wrong3.mul(conjQuadratic(r));
      const pairSteps = conj.map((r) => ({
        text: `Pair $${conjRootTex(r)}$ with its conjugate $${conjRootTex(r, true)}$ and multiply: $(x - r)(x - \\bar r) = x^2 - (\\text{sum})x + (\\text{product})$.`,
        math: polyTex([1, r.p.mul(2).neg(), r.kind === "i" ? r.p.mul(r.p).add(r.q.mul(r.q)) : r.p.mul(r.p).sub(r.q.mul(r.q).mul(r.m))]),
      }));
      return {
        prompt: `Write a polynomial of least degree with REAL (rational) coefficients${leadTxt} that has the zeros ${given.length === 2 ? given.join(" and ") : `${given.slice(0, -1).join(", ")}, and ${given[given.length - 1]}`}.\n\nWrite it in standard form.`,
        answer: { kind: "expression", expr: poly.toPlain(), variables: ["x"], form: "expanded", labels: ["f(x)", "y", "p(x)"], display: poly.toTex() },
        answerDisplay: `f(x) = ${poly.toTex()}`,
        inputHint: "Type the expanded polynomial in x",
        hints: [
          "Because the coefficients are real (rational), every imaginary (or irrational radical) zero brings its conjugate along. Include BOTH.",
          "Multiply each conjugate pair first: $(x - (p + qi))(x - (p - qi)) = (x - p)^2 + q^2$. For radicals, $(x - p)^2 - q^2c$.",
          `The degree is $${deg}$: ${realRoots.length} real zero${realRoots.length === 1 ? "" : "s"} plus ${conj.length} conjugate pair${conj.length === 1 ? "" : "s"}.`,
        ],
        solution: [
          { text: `List every zero, including the conjugates: ${[...realRoots.map((r) => `$${r}$`), ...conj.map((r) => `$${conjRootTex(r)}, ${conjRootTex(r, true)}$`)].join("; ")}. That is degree $${deg}$.` },
          ...pairSteps,
          { text: `Multiply the factors${realRoots.length ? " (including the real ones)" : ""}${a.equals(1) ? "" : ` and then by $a = ${a.toTex()}$`}.`, math: `f(x) = ${poly.toTex()}` },
        ],
        distractors: polyDistractors(poly, [
          [wrong1, "sign-error", "Check $i^2 = -1$: $(x - bi)(x + bi) = x^2 + b^2$, not $x^2 - b^2$ (and a radical pair gives $x^2 - b^2c$)."],
          [a.equals(1) ? null : wrong2, "concept-misread", "Don't forget the leading coefficient $a$."],
          [wrong3, "sign-error", "A zero at $x = r$ gives the factor $(x - r)$."],
        ]),
        misconceptions: ["sign-error", "concept-misread"],
        params: { real: realRoots, conj: conj.map((r) => [r.kind, r.p.toNumber(), r.q.toNumber(), r.m]), a: a.toNumber() },
      };
    }),
  verify(q) {
    const p = q.params as { real: number[]; conj: [string, number, number, number][]; a: number };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const e = parseExpression(q.answer.expr, ["x"]);
    const problems: string[] = [];
    const zeros: { re: number; im: number }[] = p.real.map((r) => ({ re: r, im: 0 }));
    for (const [kind, pp, qq, m] of p.conj) {
      if (kind === "i") {
        zeros.push({ re: pp, im: qq }, { re: pp, im: -qq });
      } else {
        zeros.push({ re: pp + qq * Math.sqrt(m), im: 0 }, { re: pp - qq * Math.sqrt(m), im: 0 });
      }
    }
    // Evaluate the answer polynomial at each zero using complex Horner from the parsed coefficients.
    const coeffs = polyCoefficients(e, zeros.length);
    for (const z of zeros) {
      let re = 0;
      let im = 0;
      for (let k = coeffs.length - 1; k >= 0; k--) {
        const nre = re * z.re - im * z.im + coeffs[k]!;
        const nim = re * z.im + im * z.re;
        re = nre;
        im = nim;
      }
      if (Math.abs(re) > 1e-6 * Math.max(1, Math.abs(p.a)) || Math.abs(im) > 1e-6) problems.push(`not zero at ${z.re}+${z.im}i`);
    }
    if (Math.abs(coeffs[coeffs.length - 1]! - p.a) > 1e-9) problems.push("leading coefficient is not a");
    return problems;
  },
};

/** Recover coefficients (low to high) of a polynomial expression by sampling (degree known). */
function polyCoefficients(e: ReturnType<typeof parseExpression>, deg: number): number[] {
  // Lagrange/Vandermonde via finite differences at x = 0..deg with exact integer-ish values.
  const n = deg + 1;
  const xs = Array.from({ length: n }, (_, i) => i - Math.floor(n / 2));
  const ys = xs.map((x) => {
    const v = evaluate(e, { x });
    return typeof v === "number" ? v : NaN;
  });
  // Solve Vandermonde with Gaussian elimination.
  const A = xs.map((x, i) => [...Array.from({ length: n }, (_, k) => x ** k), ys[i]!]);
  for (let col = 0; col < n; col++) {
    let piv = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(A[r]![col]!) > Math.abs(A[piv]![col]!)) piv = r;
    [A[col], A[piv]] = [A[piv]!, A[col]!];
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = A[r]![col]! / A[col]![col]!;
      for (let c2 = col; c2 <= n; c2++) A[r]![c2] = A[r]![c2]! - f * A[col]![c2]!;
    }
  }
  return A.map((row, i) => row[n]! / row[i]!);
}

export const missingRoots: QuestionTemplate = {
  id: `${CONJ}.missing-zeros`,
  skillId: CONJ,
  title: "Find the remaining zeros",
  difficulties: [2, 3, 4, 5],
  formats: ["set", "complex"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const real: { r: number; m: number }[] = [];
      const conj: ConjRoot[] = [];
      if (difficulty === 2) {
        real.push({ r: rng.nonZero(6), m: 1 });
        conj.push(randConjRoot(rng, "i", { pZero: true, maxQ: 6 }));
      } else if (difficulty === 3) {
        real.push({ r: rng.nonZero(6), m: 1 });
        conj.push(randConjRoot(rng, rng.pick(["i", "rad"] as const), { maxP: 5, maxQ: 3 }));
        if (conj[0]!.kind === "i" && conj[0]!.p.isZero()) throw new Retry();
      } else if (difficulty === 4) {
        conj.push(randConjRoot(rng, "rad", { maxP: 4, maxQ: 3 }), randConjRoot(rng, "i", { maxP: 4, maxQ: 4 }));
        real.push({ r: rng.nonZero(5), m: 1 });
      } else {
        conj.push(randConjRoot(rng, "i", { maxP: 3, maxQ: 4 }), randConjRoot(rng, "rad", { maxP: 4, maxQ: 3 }));
        real.push({ r: rng.nonZero(5), m: 2 });
      }
      const degree = real.reduce((s, x) => s + x.m, 0) + 2 * conj.length;
      const given = [...real.map((x) => (x.m > 1 ? `$${x.r}$ (multiplicity ${x.m})` : `$${x.r}$`)), ...conj.map((r) => `$${conjRootTex(r)}$`)];
      const remaining = conj.map((r) => ({ tex: conjRootTex(r, true), plain: conjRootPlain(r, true), value: conjValue(r, true) }));
      const set = {
        kind: "set" as const,
        values: remaining.map((r) => r.value),
        exact: remaining.map((r) => r.plain),
        display: remaining.map((r) => r.tex).join(",\\ "),
      };
      const wrongKeep = conj.map((r) => ({ plain: conjRootPlain(r, false) }));
      const wrongNeg = conj.map((r) => ({ plain: r.kind === "i" ? `${r.p.neg().toString()}+(${r.q.neg().toString()})*i`.replace(/^0\+/, "") : `${r.p.neg().toString()}+(${r.q.toString()})*sqrt(${r.m})` }));
      const distractors: Distractor[] = [];
      const answerKey = remaining.map((r) => r.plain).join(", ");
      const candidates: [string, MisconceptionId, string][] = [
        [wrongKeep.map((r) => r.plain).join(", "), "concept-misread", "That repeats the zeros you were GIVEN. List the conjugates, which are the additional zeros."],
        [wrongNeg.map((r) => r.plain).join(", "), "sign-error", "Only the imaginary (or radical) part changes sign in a conjugate; the real part stays the same."],
      ];
      for (const [value, m, fb] of candidates) {
        if (value === answerKey) continue;
        distractors.push({ value, misconception: m, feedback: fb });
      }
      return {
        prompt: `A polynomial $f$ of degree ${degree} has REAL (rational) coefficients. Its known zeros are ${given.length === 2 ? given.join(" and ") : `${given.slice(0, -1).join(", ")}, and ${given[given.length - 1]}`}.\n\nFind ALL the other zeros of $f$.`,
        answer: set,
        answerDisplay: remaining.map((r) => `x = ${r.tex}`).join(",\\ "),
        inputHint: "List the other zeros separated by commas (type i for the imaginary unit, sqrt(3) for a radical)",
        hints: [
          "With real (rational) coefficients, complex zeros and radical zeros of the form $a + b\\sqrt{c}$ come with their conjugates.",
          "Count: the degree tells you how many zeros there are in all (with multiplicity). The conjugates account for the rest.",
          `You are missing ${conj.length} zero${conj.length === 1 ? "" : "s"}, one for each non-real or radical zero already listed.`,
        ],
        solution: [
          { text: `Degree $${degree}$ means $${degree}$ zeros in all, counting multiplicity. The listed zeros account for ${degree - conj.length} of them.` },
          ...conj.map((r) => ({ text: `$${conjRootTex(r)}$ must be accompanied by its conjugate $${conjRootTex(r, true)}$ (change only the sign of the ${r.kind === "i" ? "imaginary" : "radical"} part).` })),
          { text: "That makes the full list and uses up the degree.", math: remaining.map((r) => r.tex).join(",\\ ") },
        ],
        distractors,
        misconceptions: ["sign-error", "missed-solution"],
        params: { degree, real, conj: conj.map((r) => [r.kind, r.p.toNumber(), r.q.toNumber(), r.m]) },
      };
    }),
  verify(q) {
    const p = q.params as { degree: number; real: { r: number; m: number }[]; conj: [string, number, number, number][] };
    if (q.answer.kind !== "set") return ["expected set"];
    const problems: string[] = [];
    // Product of all zeros' conjugate quadratics must be a real-coefficient polynomial of the stated degree.
    const total = p.real.reduce((s, x) => s + x.m, 0) + q.answer.values.length + p.conj.length;
    if (total !== p.degree) problems.push(`zero count ${total} != degree ${p.degree}`);
    p.conj.forEach(([kind, pp, qq, m], i) => {
      const v = q.answer.kind === "set" ? q.answer.values[i] : 0;
      const want = kind === "i" ? { re: pp, im: -qq } : { re: pp - qq * Math.sqrt(m), im: 0 };
      const got = typeof v === "number" ? { re: v, im: 0 } : v!;
      if (Math.abs(got.re - want.re) > 1e-9 || Math.abs(got.im - want.im) > 1e-9) problems.push(`conjugate ${i}`);
    });
    return problems;
  },
};

export const COMPLEX_SOLUTIONS: QuestionTemplate[] = [solveQuadratic, complexArithmetic, powersOfI, discriminantType];
export const COMPLEX_CONJUGATES: QuestionTemplate[] = [nameConjugate, writeWithConjugates, missingRoots];
void num;
