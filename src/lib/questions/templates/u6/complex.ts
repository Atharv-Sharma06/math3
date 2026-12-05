/**
 * u6.complex-fractions — rewrite top and bottom as single fractions (or clear
 * every small denominator with the LCD) and then divide.
 */
import { Poly } from "@/lib/math/poly";
import type { Distractor, QuestionTemplate } from "../../types";
import { type Shown, exprPlain, exprTex } from "./addsub";
import {
  checkEquivalent,
  fact,
  factPoly,
  factTex,
  lcdOf,
  pickLins,
  rat,
  ratAdd,
  ratAnswer,
  ratConst,
  ratDiv,
  ratInv,
  safeDistractors,
  search,
  termsOverLcd,
  linTex,
  lin,
  type Rat,
} from "./_kit";

const flipX = (s: string): string => s.replace(/x/g, "(-x)");

function combine(ts: Shown[]): Rat {
  const lcd = lcdOf(ts.map((t) => t.d));
  return rat(termsOverLcd(ts, lcd), factPoly(lcd));
}

export const complexSimplify: QuestionTemplate = {
  id: "u6.complex-fractions.simplify",
  skillId: "u6.complex-fractions",
  title: "Simplify a complex fraction",
  difficulties: [2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 200,
  generate({ rng, difficulty }) {
    const built = search(rng, () => {
      let top: Shown[];
      let bottom: Shown[];
      let kind: string;
      const c = () => rng.nonZero(5);
      const X = fact(1, [{ a: 1, b: 0 }]);
      if (difficulty === 2) {
        kind = "x-denominators";
        top = [
          { sign: 1, n: new Poly([c()]), d: X },
          { sign: rng.pick([1, -1] as const), n: new Poly([c()]), d: fact(1, []) },
        ];
        bottom = [
          { sign: 1, n: new Poly([c()]), d: X },
          { sign: rng.pick([1, -1] as const), n: new Poly([c()]), d: fact(1, []) },
        ];
      } else if (difficulty === 3) {
        kind = "two-binomials";
        const [p, q] = pickLins(rng, 2, { hi: 5 });
        const dp = fact(1, [p!]);
        const dq = fact(1, [q!]);
        top = [
          { sign: 1, n: new Poly([c()]), d: dp },
          { sign: rng.pick([1, -1] as const), n: new Poly([c()]), d: dq },
        ];
        bottom = [
          { sign: 1, n: new Poly([c()]), d: dp },
          { sign: rng.pick([1, -1] as const), n: new Poly([c()]), d: dq },
        ];
      } else if (difficulty === 4) {
        kind = "number-and-fraction";
        const [p] = pickLins(rng, 1, { hi: 6 });
        const dp = fact(1, [p!]);
        top = [
          { sign: 1, n: new Poly([c()]), d: fact(1, []) },
          { sign: rng.pick([1, -1] as const), n: new Poly([c()]), d: dp },
        ];
        bottom = [
          { sign: 1, n: new Poly([c()]), d: fact(1, []) },
          { sign: rng.pick([1, -1] as const), n: new Poly([c()]), d: dp },
        ];
      } else {
        // difference quotient: (1/(x+h) - 1/x) / h
        kind = "difference-quotient";
        const h = rng.pick([2, 3, 4, 5, -2, -3]);
        const cc = rng.pick([1, 2, 3, 4, -1, -2]);
        top = [
          { sign: 1, n: new Poly([cc]), d: fact(1, [lin(-h)]) },
          { sign: -1, n: new Poly([cc]), d: X },
        ];
        bottom = [{ sign: 1, n: new Poly([h]), d: fact(1, []) }];
      }
      const t = combine(top);
      const b = combine(bottom);
      if (b.n.isZero() || t.n.isZero()) return null;
      const result = ratDiv(t, b);
      if (result.n.c.some((q) => Math.abs(q.n) > 200)) return null;
      return { top, bottom, kind, t, b, result };
    });
    const { top, bottom, kind, t, b, result } = built;
    const ans = ratAnswer(result);
    const origPlain = `((${exprPlain(top)}))/((${exprPlain(bottom)}))`;
    const shownTop = exprTex(top);
    const shownBottom = exprTex(bottom);
    const distractors: Distractor[] = [
      {
        value: ratAnswer(ratInv(result)).plain,
        misconception: "fraction-arithmetic",
        feedback: "Your answer is upside down. Top over bottom: the numerator's simplified fraction is divided BY the denominator's.",
      },
      { value: flipX(ans.plain), misconception: "sign-error", feedback: "Check the signs when you combine the fractions." },
    ];
    if (kind === "x-denominators") {
      // forgot to multiply the whole-number terms by x
      const wrongTop = top.reduce((acc, tt) => acc + tt.sign * tt.n.c[0]!.toNumber(), 0);
      const wrongBot = bottom.reduce((acc, tt) => acc + tt.sign * tt.n.c[0]!.toNumber(), 0);
      if (wrongBot !== 0 && wrongTop !== 0) {
        distractors.push({
          value: `(${wrongTop})/(${wrongBot})`,
          misconception: "fraction-arithmetic",
          feedback: "When you multiply every term by $x$ (the LCD), the whole-number terms get multiplied by $x$ too.",
        });
      }
    }
    const intro =
      kind === "difference-quotient"
        ? "Simplify the complex fraction (this is the setup of a difference quotient). Write the answer as a single fraction in lowest terms."
        : "Simplify the complex fraction. Write the answer as a single fraction in lowest terms.";
    return {
      prompt: `${intro}\n\n$$\\dfrac{${shownTop}}{${shownBottom}}$$`,
      answer: ans.spec,
      answerDisplay: ans.tex,
      inputHint: "Type a fraction like (2x+1)/(x-3)",
      hints: [
        "A fraction bar means divide. Combine the top into ONE fraction and the bottom into ONE fraction first.",
        "Or multiply the numerator and denominator of the whole complex fraction by the LCD of all the small denominators.",
        `The top simplifies to $${ratAnswer(t).tex}$ and the bottom to $${ratAnswer(b).tex}$.`,
      ],
      solution: [
        { text: "Combine the numerator into a single fraction (common denominator).", math: `${shownTop} = ${ratAnswer(t).tex}` },
        ...(shownBottom.includes("\\frac")
          ? [{ text: "Combine the denominator into a single fraction.", math: `${shownBottom} = ${ratAnswer(b).tex}` }]
          : [{ text: "The denominator is already a single number." }]),
        { text: "Divide: multiply the top fraction by the reciprocal of the bottom fraction.", math: `${ratAnswer(t).tex} \\cdot \\left(${ratAnswer(ratInv(b)).tex}\\right)` },
        { text: "Cancel common factors and simplify.", math: `= ${ans.tex}` },
      ],
      distractors: safeDistractors(ans.spec, distractors),
      misconceptions: ["fraction-arithmetic", "sign-error"],
      params: { orig: origPlain },
    };
  },
  verify: (q) => checkEquivalent(q, (q.params as { orig: string }).orig),
};

/* ------------------------------------------------------------------ */

export const complexNested: QuestionTemplate = {
  id: "u6.complex-fractions.nested",
  skillId: "u6.complex-fractions",
  title: "Nested (continued) fractions",
  difficulties: [3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 200,
  generate({ rng, difficulty }) {
    const built = search(rng, () => {
      const [a] = pickLins(rng, 1, { hi: 4 });
      const aTex = linTex(a!, false);
      const p = rng.pick([1, 1, 2, 3]);
      const q = rng.nonZero(3);
      const c1 = rng.pick([1, 2, -1]);
      const c0 = difficulty >= 4 ? rng.pick([1, 2, -1, -2, 3]) : 0;
      // inner: c1 + q/(x + a)       (level 3);  level 5 uses x + q/(x+a) instead of c1
      const innerBase: Rat = difficulty === 5 ? rat(new Poly([0, 1]), new Poly([1])) : ratConst(c1);
      const inner = ratAdd(innerBase, rat(new Poly([q]), new Poly([a!.b, a!.a])));
      if (inner.n.isZero()) return null;
      const mid = ratDiv(ratConst(p), inner);
      const whole = c0 === 0 ? mid : ratAdd(ratConst(c0), mid);
      if (whole.n.isZero() || whole.n.c.some((v) => Math.abs(v.n) > 120)) return null;
      const baseTex = difficulty === 5 ? "x" : `${c1}`;
      const basePlain = difficulty === 5 ? "x" : `(${c1})`;
      const qTex = `${q}`;
      const tex = `${c0 === 0 ? "" : `${c0} + `}\\cfrac{${p}}{${baseTex} + \\cfrac{${qTex}}{${aTex}}}`;
      const plain = `${c0 === 0 ? "0" : `(${c0})`} + ${p}/(${basePlain} + (${q})/(${a!.a === 1 && a!.b === 0 ? "x" : `${a!.a}*x+(${a!.b})`}))`;
      return { whole, tex, plain, inner, mid, p, innerTex: `${baseTex} + \\frac{${qTex}}{${aTex}}` };
    });
    const ans = ratAnswer(built.whole);
    const distractors: Distractor[] = [
      { value: flipX(ans.plain), misconception: "sign-error", feedback: "Check your signs when combining the pieces." },
      {
        value: ratAnswer(ratInv(built.whole)).plain,
        misconception: "fraction-arithmetic",
        feedback: "Your answer is the reciprocal. Work from the innermost fraction outward and keep track of what stays on top.",
      },
    ];
    return {
      prompt: `Write the expression as a single fraction in lowest terms.\n\n$$${built.tex}$$`,
      answer: ans.spec,
      answerDisplay: ans.tex,
      inputHint: "Type a fraction like (3x+5)/(2x+1)",
      hints: [
        "Start with the innermost fraction and work outward.",
        `Combine the denominator of the big fraction into one fraction: it equals $${ratAnswer(built.inner).tex}$.`,
        `Then flip it: the big fraction becomes $${ratAnswer(built.mid).tex}$.`,
      ],
      solution: [
        { text: "Combine the innermost denominator into a single fraction.", math: `${built.innerTex} = ${ratAnswer(built.inner).tex}` },
        { text: "Dividing by a fraction means multiplying by its reciprocal.", math: `\\frac{${built.p}}{${ratAnswer(built.inner).tex}} = ${ratAnswer(built.mid).tex}` },
        ...(built.whole === built.mid ? [] : [{ text: "Add the outside number over the common denominator and simplify.", math: `= ${ans.tex}` }]),
        ...(built.whole === built.mid ? [{ text: "Simplify.", math: `= ${ans.tex}` }] : []),
      ],
      distractors: safeDistractors(ans.spec, distractors),
      misconceptions: ["fraction-arithmetic"],
      params: { orig: built.plain },
    };
  },
  verify: (q) => checkEquivalent(q, (q.params as { orig: string }).orig),
};

void factTex;
