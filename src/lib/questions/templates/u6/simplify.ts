/**
 * u6.simplify-rational — factor completely, cancel common FACTORS (never terms),
 * keep the restrictions from the original denominator.
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, QuestionTemplate } from "../../types";
import {
  type Fact,
  type Lin,
  checkEquivalent,
  fact,
  factPlain,
  factPoly,
  factTex,
  fracPlain,
  fracTex,
  linRoot,
  linTex,
  makeChoice,
  pickLins,
  ratAnswer,
  ratOf,
  safeDistractors,
  search,
  setSpec,
  uniqSorted,
  valsTex,
  lin,
  showRat,
  reduceRat,
} from "./_kit";

const flipX = (s: string): string => s.replace(/x/g, "(-x)");

interface SimplifyCase {
  nf: Fact;
  df: Fact;
  common: Lin;
  u: Lin[];
  v: Lin[];
  showFactored: boolean;
}

function makeSimplify(rng: Rng, level: number): SimplifyCase {
  const nonMonic = level >= 4 ? rng.int(1, 2) : level === 3 && rng.chance(0.3) ? 1 : 0;
  const [c, u, v] = pickLins(rng, 3, { hi: level <= 2 ? 6 : 8, nonMonic });
  let kN = 1;
  let kD = 1;
  if (level >= 3) {
    kN = rng.pick([2, 3, 4, 5, 6]);
    kD = rng.pick([1, 1, 2, 3, 4, 6, 8, 9]);
  }
  const nf = fact(kN, [c!, u!]);
  const df = fact(kD, [c!, v!]);
  return { nf, df, common: c!, u: [u!], v: [v!], showFactored: level === 1 };
}

export const simplifyCancel: QuestionTemplate = {
  id: "u6.simplify-rational.cancel",
  skillId: "u6.simplify-rational",
  title: "Simplify a rational expression",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const c = search(rng, () => {
      const k = makeSimplify(rng, difficulty);
      const ans = ratAnswer(ratOf(k.nf, k.df));
      // The common factor must be the only thing that cancels, and the result must be non-trivial.
      return ans.cancelled.length === 1 && ans.reduced.d.degree() >= 1 ? k : null;
    });
    const ans = ratAnswer(ratOf(c.nf, c.df));
    const nShow = c.showFactored ? c.nf : factPoly(c.nf);
    const dShow = c.showFactored ? c.df : factPoly(c.df);
    const exprTex = fracTex(nShow, dShow);
    const origPlain = fracPlain(c.nf, c.df);
    const excl = uniqSorted([linRoot(c.common), ...c.df.fs.map(linRoot)]);

    const distractors: Distractor[] = [];
    const [u] = c.u;
    const kRatio = frac(c.nf.k.n, c.df.k.n);
    // factoring-error: root signs flipped
    distractors.push({
      value: flipX(ans.plain),
      misconception: "factoring-error",
      feedback: "Check the signs when you factor: $(x + 3)$ has the zero $x = -3$. Multiply your factors back to verify.",
    });
    // reciprocal
    distractors.push({
      value: `1/(${ans.plain})`,
      misconception: "fraction-arithmetic",
      feedback: "You flipped the fraction. Factors cancel in place: numerator factors stay on top, denominator factors stay on the bottom.",
    });
    // cancel terms: numerator-only
    distractors.push({
      value: factPlain(fact(kRatio, [u!])),
      misconception: "fraction-arithmetic",
      feedback: "When the common factor cancels, the remaining denominator factor does NOT disappear — it stays in the denominator.",
    });
    if (difficulty >= 2) {
      // cancel the x^2 terms and compare the remainders
      const nn = factPoly(c.nf);
      const dd = factPoly(c.df);
      const lowN = new Poly(nn.c.slice(0, nn.c.length - 1));
      const lowD = new Poly(dd.c.slice(0, dd.c.length - 1));
      if (!lowD.isZero() && !lowN.isZero()) {
        distractors.push({
          value: `(${lowN.toPlain()})/(${lowD.toPlain()})`,
          misconception: "fraction-arithmetic",
          feedback: "Never cancel terms that are added or subtracted. Only whole FACTORS cancel, so factor first.",
        });
      }
    }
    const nT = factTex(c.nf);
    const dT = factTex(c.df);
    return {
      prompt: `Simplify the rational expression and write your answer in lowest terms.\n\n$$${exprTex}$$\n\nExcluded values do not need to be listed here.`,
      answer: ans.spec,
      answerDisplay: ans.tex,
      inputHint: "Type a fraction like (x+2)/(x-3)",
      hints: [
        c.showFactored ? "Look for a factor that appears in both the numerator and the denominator." : "Factor the numerator and the denominator completely (GCF first, then trinomials or special patterns).",
        `The common factor is $${linTex(c.common)}$. Cancel factors, not terms.`,
        `After cancelling $${linTex(c.common)}$ you are left with $${ans.tex}$.`,
      ],
      solution: [
        ...(c.showFactored
          ? []
          : [
              { text: "Factor the numerator completely.", math: `${factPoly(c.nf).toTex()} = ${nT}` },
              { text: "Factor the denominator completely.", math: `${factPoly(c.df).toTex()} = ${dT}` },
            ]),
        {
          text: `State the restrictions from the ORIGINAL denominator: $x \\ne ${valsTex(excl)}$.`,
          math: `\\frac{${nT}}{${dT}}`,
        },
        { text: `Cancel the common factor $${linTex(c.common)}$ and reduce any common number.`, math: `= ${ans.tex}` },
      ],
      distractors: safeDistractors(ans.spec, distractors),
      misconceptions: ["fraction-arithmetic", "factoring-error", "domain-restriction"],
      params: { orig: origPlain },
    };
  },
  verify: (q) => checkEquivalent(q, (q.params as { orig: string }).orig),
};

/* ------------------------------------------------------------------ */
/* Opposite factors and sum / difference of cubes                       */
/* ------------------------------------------------------------------ */

export const simplifySpecial: QuestionTemplate = {
  id: "u6.simplify-rational.special",
  skillId: "u6.simplify-rational",
  title: "Opposite factors and cubes",
  difficulties: [3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const useCubes = difficulty >= 4 && rng.chance(difficulty === 5 ? 0.85 : 0.5);
    if (!useCubes) {
      // (x - a)(x + b) over (a - x)(x + c): (a - x) = -(x - a)
      const [a, b, c] = pickLins(rng, 3, { hi: 8 });
      const ra = linRoot(a!).toNumber();
      const xa = ra < 0 ? `x + ${-ra}` : `x - ${ra}`; // the binomial (x − ra) shown without a double minus
      const k = difficulty >= 4 ? rng.pick([2, 3, 4]) : 1;
      const nf = fact(k, [a!, b!]);
      const dfTrue = fact(-1, [a!, c!]);
      const oppTex = `(${ra} - x)`;
      const nTexShown = difficulty >= 4 ? factPoly(nf).toTex() : factTex(nf);
      const dTexShown = difficulty >= 4 ? factPoly(dfTrue).toTex() : `${oppTex}${linTex(c!)}`;
      const ans = ratAnswer(ratOf(nf, dfTrue));
      const distractors: Distractor[] = [
        {
          value: ans.plain.startsWith("-") ? ans.plain.slice(1) : `-(${ans.plain})`,
          misconception: "sign-error",
          feedback: `$(${ra} - x)$ and $(${xa})$ are OPPOSITES: $(${ra} - x) = -(${xa})$, so the cancelled pair leaves a $-1$.`,
        },
      ];
      return {
        prompt: `Simplify, writing the answer in lowest terms.\n\n$$\\frac{${nTexShown}}{${dTexShown}}$$`,
        answer: ans.spec,
        answerDisplay: ans.tex,
        inputHint: "Type a fraction like -(x+2)/(x-3)",
        hints: [
          `Compare $(${xa})$ with $(${ra} - x)$. They look alike but are not equal.`,
          `Rewrite $(${ra} - x) = -(${xa})$ so the common factor matches exactly.`,
          `Cancel $(${xa})$; the factor $-1$ stays behind.`,
        ],
        solution: [
          { text: "Factor everything, and notice the opposite binomials.", math: `\\frac{${factTex(nf)}}{${oppTex}${linTex(c!)}}` },
          { text: `Rewrite $(${ra} - x)$ as $-(${xa})$.`, math: `\\frac{${factTex(nf)}}{-(${xa})${linTex(c!)}}` },
          { text: "Cancel the common factor.", math: `= ${ans.tex}` },
        ],
        distractors: safeDistractors(ans.spec, distractors),
        misconceptions: ["sign-error"],
        params: { orig: fracPlain(nf, dfTrue) },
      };
    }
    // Cubes
    const kind = rng.pick(["diff-over-squares", "sum-over-square", "diff-over-quad"] as const);
    const a = rng.int(2, 4);
    const sign = kind === "sum-over-square" ? 1 : -1;
    const g = difficulty === 5 ? rng.pick([2, 3]) : 1;
    // x^3 ± a^3
    const nPoly = new Poly([sign * a ** 3, 0, 0, 1]).scale(g);
    let dPoly: Poly;
    if (kind === "diff-over-squares") {
      dPoly = new Poly([-(a * a), 0, 1]);
    } else if (kind === "sum-over-square") {
      dPoly = new Poly([a * a, 2 * a, 1]);
    } else {
      const c = rng.pick([1, 2, 3, 5].filter((v) => v !== a));
      dPoly = new Poly([a, -1]).mul(new Poly([c, 1])).scale(-1); // (x - a)(x + c)
    }
    const dScale = difficulty === 5 ? rng.pick([1, 2, 3]) : 1;
    dPoly = dPoly.scale(dScale);
    const dTex = dPoly.toTex();
    const nTex = nPoly.toTex();
    const ans = ratAnswer({ n: nPoly, d: dPoly });
    const cubeRule = sign < 0 ? "a^3 - b^3 = (a - b)(a^2 + ab + b^2)" : "a^3 + b^3 = (a + b)(a^2 - ab + b^2)";
    const wrongTrinomial = sign < 0 ? new Poly([a * a, -a, 1]) : new Poly([a * a, a, 1]);
    const wrongAns = ratAnswer({
      n: wrongTrinomial.scale(g),
      d: dPoly.divmod(new Poly([sign * a, 1])).q,
    });
    const distractors: Distractor[] = [
      {
        value: wrongAns.plain,
        misconception: "factoring-error",
        feedback: `Check the cube pattern: $${cubeRule}$. The middle term of the trinomial has the OPPOSITE sign pattern from the binomial.`,
      },
      {
        value: ans.plain.replace(/x\^2/g, "x"),
        misconception: "fraction-arithmetic",
        feedback: "The trinomial factor $x^2 \\pm ax + a^2$ does not factor further and cannot be cancelled with anything — keep it whole.",
      },
    ];
    return {
      prompt: `Simplify, writing the answer in lowest terms.\n\n$$\\frac{${nTex}}{${dTex}}$$`,
      answer: ans.spec,
      answerDisplay: ans.tex,
      inputHint: "Type a fraction like (x^2+2x+4)/(x+2)",
      hints: [
        `The numerator is a ${sign < 0 ? "difference" : "sum"} of cubes${g > 1 ? " after you factor out the GCF" : ""}.`,
        `Use $${cubeRule}$ with $a = x$, $b = ${a}$, then factor the denominator.`,
        `The trinomial $${ans.shown.num.irr?.[0]?.toTex() ?? ""}$ does not factor, so only the binomial factors can cancel.`,
      ],
      solution: [
        { text: `Factor the numerator with the cube pattern${g > 1 ? " (GCF first)" : ""}.`, math: `${nTex} = ${factTex(partialNum(nPoly))}` },
        { text: "Factor the denominator.", math: `${dTex} = ${factTex(partialNum(dPoly))}` },
        { text: "Cancel the common binomial factor (and any common number).", math: `= ${ans.tex}` },
      ],
      distractors: safeDistractors(ans.spec, distractors),
      misconceptions: ["factoring-error", "fraction-arithmetic"],
      params: { orig: `(${nPoly.toPlain()})/(${dPoly.toPlain()})` },
    };
  },
  verify: (q) => checkEquivalent(q, (q.params as { orig: string }).orig),
};

import { partialFactor } from "./_kit";
const partialNum = (p: Poly): Fact => partialFactor(p);

/* ------------------------------------------------------------------ */
/* Which simplification is valid? (multiple choice)                     */
/* ------------------------------------------------------------------ */

export const simplifyValid: QuestionTemplate = {
  id: "u6.simplify-rational.valid-step",
  skillId: "u6.simplify-rational",
  title: "Choose the correct simplification",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const c = search(rng, () => {
      const k = makeSimplify(rng, Math.min(difficulty + 1, 3));
      return k;
    });
    const nf = difficulty === 3 ? c.nf : fact(1, c.nf.fs);
    const df = difficulty === 3 ? c.df : fact(1, c.df.fs);
    const ans = ratAnswer(ratOf(nf, df));
    const u = c.u[0]!;
    const v = c.v[0]!;
    const shown = difficulty === 1 ? fracTex(nf, df) : fracTex(factPoly(nf), factPoly(df));
    const flipped = reduceRat(ratOf(fact(1, [{ a: u.a, b: -u.b }]), fact(1, [{ a: v.a, b: -v.b }]))).r;
    const opts = makeChoice(
      rng,
      { label: `$${ans.tex}$` },
      [
        {
          label: `$${showRat(flipped).tex}$`,
          misconception: "factoring-error",
          feedback: "The signs in your factors are reversed. Multiply the factors back out to check them against the original polynomial.",
        },
        {
          label: `$${frac(u.b, v.b).toTex()}$`,
          misconception: "fraction-arithmetic",
          feedback: "You cancelled the $x$ terms, which are only PART of each factor. Cancel whole factors, never terms.",
        },
        {
          label: `$${factTex(fact(1, [u]))}$`,
          misconception: "fraction-arithmetic",
          feedback: "Cancelling a factor leaves a 1 in its place, but the other denominator factor is still there.",
        },
        {
          label: "It is already in lowest terms.",
          misconception: "factoring-error",
          feedback: "Factor the numerator and denominator — they share a factor, so it can be simplified.",
        },
      ],
    );
    return {
      prompt: `Which expression is equal to the following in lowest terms (for all allowed values of $x$)?\n\n$$${shown}$$`,
      answer: { kind: "choice", options: opts.options, correct: opts.correct, display: ans.tex },
      answerDisplay: ans.tex,
      hints: [
        "Factor first. Only common FACTORS can cancel.",
        `Look for the factor shared by the top and bottom: $${linTex(c.common)}$.`,
        `Cancelling $${linTex(c.common)}$ gives $${ans.tex}$.`,
      ],
      solution: [
        { text: "Factor the numerator and the denominator.", math: `\\frac{${factTex(nf)}}{${factTex(df)}}` },
        { text: `Cancel the common factor $${linTex(c.common)}$.`, math: `= ${ans.tex}` },
      ],
      misconceptions: ["fraction-arithmetic", "factoring-error"],
      params: { orig: fracPlain(nf, df) },
    };
  },
  verify(q) {
    if (q.answer.kind !== "choice") return ["expected choice"];
    return [];
  },
};
// setSpec / Frac / lin are imported for shared typing only.
void setSpec;
void Frac;
void lin;
