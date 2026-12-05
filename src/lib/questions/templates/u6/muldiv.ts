/**
 * u6.multiply-divide-rational — factor everything, multiply (by the reciprocal
 * when dividing), cancel across, and keep every restriction.
 */
import type { Rng } from "@/lib/math/rng";
import type { Distractor, QuestionTemplate } from "../../types";
import {
  type Fact,
  checkEquivalent,
  fact,
  factPlain,
  factPoly,
  factTexP,
  fracPlain,
  fracTex,
  linRoot,
  pickLins,
  ratAnswerFacts,
  factMul,
  safeDistractors,
  search,
  setSpec,
  uniqSorted,
  valsTex,
} from "./_kit";

/** (a/b)·(c/d)-style answer from lists of numerator and denominator facts. */
const prod = (nums: Fact[], dens: Fact[]) => ratAnswerFacts(factMul(...nums), factMul(...dens));

const flipX = (s: string): string => s.replace(/x/g, "(-x)");

interface Four {
  n1: Fact;
  d1: Fact;
  n2: Fact;
  d2: Fact;
}

function constants(rng: Rng, level: number): [number, number, number, number] {
  if (level <= 2) return [1, 1, 1, 1];
  if (level === 3) return [rng.pick([1, 2, 3]), 1, rng.pick([1, 2, 4]), rng.pick([1, 3])];
  return [rng.pick([2, 3, 4, 6]), rng.pick([1, 2, 3, 5]), rng.pick([1, 2, 5, 6]), rng.pick([2, 3, 4, 9])];
}

function mulFour(rng: Rng, level: number): Four {
  const [p, q, r, s, t] = pickLins(rng, 5, { hi: 7, nonMonic: level >= 4 ? 2 : 0 });
  const [k1, k2, k3, k4] = constants(rng, level);
  if (level === 1) return { n1: fact(1, [p!]), d1: fact(1, [q!]), n2: fact(1, [q!]), d2: fact(1, [r!]) };
  const shape = rng.int(1, 3);
  if (shape === 1) return { n1: fact(k1, [p!, q!]), d1: fact(k2, [r!, s!]), n2: fact(k3, [r!]), d2: fact(k4, [q!, t!]) };
  if (shape === 2) return { n1: fact(k1, [p!]), d1: fact(k2, [q!]), n2: fact(k3, [q!, r!]), d2: fact(k4, [p!, s!]) };
  return { n1: fact(k1, [p!, q!]), d1: fact(k2, [r!]), n2: fact(k3, [r!, s!]), d2: fact(k4, [q!, t!]) };
}

const show = (f: Fact, expanded: boolean) => (expanded ? factPoly(f) : f);

export const multiply: QuestionTemplate = {
  id: "u6.multiply-divide-rational.multiply",
  skillId: "u6.multiply-divide-rational",
  title: "Multiply rational expressions",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const f = search(rng, () => {
      const c = mulFour(rng, difficulty);
      const a = prod([c.n1, c.n2], [c.d1, c.d2]);
      // keep the answer from collapsing to a constant
      return a.reduced.n.degree() + a.reduced.d.degree() >= 1 ? c : null;
    });
    const expanded = difficulty >= 3;
    const ans = prod([f.n1, f.n2], [f.d1, f.d2]);
    const distractors: Distractor[] = [
      {
        value: `1/(${ans.plain})`,
        misconception: "fraction-arithmetic",
        feedback: "Your answer is upside down. Factors in the numerators stay on top; factors in the denominators stay on the bottom.",
      },
      {
        value: flipX(ans.plain),
        misconception: "factoring-error",
        feedback: "Check the signs of your factors: $x - 3$ has the zero $x = 3$.",
      },
    ];
    const noFlip = prod([f.n1, f.d2], [f.d1, f.n2]);
    distractors.push({
      value: noFlip.plain,
      misconception: "fraction-arithmetic",
      feedback: "This is a MULTIPLICATION problem — do not flip the second fraction.",
    });
    return {
      prompt: `Multiply and simplify. Write your answer in lowest terms.\n\n$$${fracTex(show(f.n1, expanded), show(f.d1, expanded))} \\cdot ${fracTex(show(f.n2, expanded), show(f.d2, expanded))}$$`,
      answer: ans.spec,
      answerDisplay: ans.tex,
      inputHint: "Type a fraction like (x+1)/(x-4)",
      hints: [
        expanded ? "Factor every numerator and denominator completely (GCF first)." : "Look for a factor in a numerator that also appears in a denominator — it may be in the OTHER fraction.",
        "You can cancel a numerator factor against a denominator factor across the multiplication sign.",
        `After cancelling, what is left is $${ans.tex}$.`,
      ],
      solution: [
        ...(expanded
          ? [
              {
                text: "Factor every polynomial completely.",
                math: `${fracTex(f.n1, f.d1)} \\cdot ${fracTex(f.n2, f.d2)}`,
              },
            ]
          : []),
        {
          text: "Write one fraction (numerators together, denominators together) and cancel matching factors top and bottom.",
          math: `\\frac{${factTexP(f.n1)}\\cdot ${factTexP(f.n2)}}{${factTexP(f.d1)}\\cdot ${factTexP(f.d2)}}`,
        },
        { text: "What remains is the simplified product.", math: `= ${ans.tex}` },
      ],
      distractors: safeDistractors(ans.spec, distractors),
      misconceptions: ["fraction-arithmetic", "factoring-error"],
      params: { orig: `${fracPlain(f.n1, f.d1)}*${fracPlain(f.n2, f.d2)}` },
    };
  },
  verify: (q) => checkEquivalent(q, (q.params as { orig: string }).orig),
};

/* ------------------------------------------------------------------ */

function divFour(rng: Rng, level: number): Four {
  const [p, q, r, s, t] = pickLins(rng, 5, { hi: 7, nonMonic: level >= 4 ? 2 : 0 });
  const [k1, k2, k3, k4] = constants(rng, level);
  if (level <= 2) return { n1: fact(1, [p!, q!]), d1: fact(1, [r!]), n2: fact(1, [q!]), d2: fact(1, [s!]) };
  return { n1: fact(k1, [p!, q!]), d1: fact(k2, [r!, s!]), n2: fact(k3, [p!, t!]), d2: fact(k4, [r!]) };
}

export const divide: QuestionTemplate = {
  id: "u6.multiply-divide-rational.divide",
  skillId: "u6.multiply-divide-rational",
  title: "Divide rational expressions",
  difficulties: [2, 3, 4, 5],
  formats: ["expression", "set"],
  calculator: "none",
  seconds: 170,
  generate({ rng, difficulty }) {
    const f = search(rng, () => {
      const c = divFour(rng, difficulty);
      const a = prod([c.n1, c.d2], [c.d1, c.n2]);
      return a.reduced.n.degree() + a.reduced.d.degree() >= 1 ? c : null;
    });
    const expanded = difficulty >= 3;
    const ans = prod([f.n1, f.d2], [f.d1, f.n2]);
    const excluded = uniqSorted([...f.d1.fs, ...f.d2.fs, ...f.n2.fs].map(linRoot));
    const expr = `${fracTex(show(f.n1, expanded), show(f.d1, expanded))} \\div ${fracTex(show(f.n2, expanded), show(f.d2, expanded))}`;
    const distractors: Distractor[] = [
      {
        value: prod([f.n1, f.n2], [f.d1, f.d2]).plain,
        misconception: "fraction-arithmetic",
        feedback: "You multiplied without flipping. Division means multiply by the RECIPROCAL of the second fraction.",
      },
      {
        value: prod([f.d1, f.n2], [f.n1, f.d2]).plain,
        misconception: "fraction-arithmetic",
        feedback: "You flipped the first fraction. Keep the first fraction and flip the one you are dividing BY.",
      },
      { value: flipX(ans.plain), misconception: "factoring-error", feedback: "Check the signs of your factors." },
    ];
    const steps = [
      ...(expanded ? [{ text: "Factor every polynomial completely before flipping and cancelling.", math: `${fracTex(f.n1, f.d1)} \\div ${fracTex(f.n2, f.d2)}` }] : []),
      { text: "Keep the first fraction, change $\\div$ to $\\times$, and flip the second fraction.", math: `${fracTex(f.n1, f.d1)} \\cdot ${fracTex(f.d2, f.n2)}` },
      { text: "Cancel common factors between a numerator and a denominator.", math: `= ${ans.tex}` },
    ];
    const origPlain = `${fracPlain(f.n1, f.d1)}/(${fracPlain(f.n2, f.d2)})`;
    if (difficulty < 5) {
      return {
        prompt: `Divide and simplify. Write your answer in lowest terms.\n\n$$${expr}$$`,
        answer: ans.spec,
        answerDisplay: ans.tex,
        inputHint: "Type a fraction like (x+1)/(x-4)",
        hints: [
          "Dividing by a fraction is the same as multiplying by its reciprocal.",
          "Flip only the SECOND fraction, then factor and cancel.",
          `The result in lowest terms is $${ans.tex}$.`,
        ],
        solution: steps,
        distractors: safeDistractors(ans.spec, distractors),
        misconceptions: ["fraction-arithmetic"],
        params: { orig: origPlain },
      };
    }
    const setPart = setSpec(excluded, `x \\ne ${valsTex(excluded)}`);
    return {
      prompt: `Divide and simplify, then list every excluded value of $x$ for the ORIGINAL expression.\n\n$$${expr}$$`,
      answer: {
        kind: "composite",
        parts: [
          { id: "simplified", label: "Simplified expression (lowest terms)", answer: ans.spec, inputHint: "like (x+1)/(x-4)" },
          { id: "excluded", label: "All excluded values of $x$", answer: setPart, inputHint: "separated by commas" },
        ],
        display: `${ans.tex},\\quad x \\ne ${valsTex(excluded)}`,
      },
      answerDisplay: `${ans.tex},\\quad x \\ne ${valsTex(excluded)}`,
      hints: [
        "Flip the second fraction and multiply. Then factor and cancel.",
        "Excluded values: zeros of the first denominator, the second denominator, AND the second numerator (it becomes a denominator after flipping).",
        `The simplified form is $${ans.tex}$.`,
      ],
      solution: [
        ...steps,
        {
          text: "List restrictions from the original expression: both denominators and the divisor's numerator.",
          math: `x \\ne ${valsTex(excluded)}`,
        },
      ],
      misconceptions: ["fraction-arithmetic", "domain-restriction"],
      params: { orig: origPlain, excluded: excluded.map((v) => v.toNumber()), zeroExprs: [factPlain(f.d1), factPlain(f.d2), factPlain(f.n2)] },
    };
  },
  verify(q) {
    const p = q.params as { orig: string };
    if (q.answer.kind === "composite") {
      const part = q.answer.parts[0]!;
      return checkEquivalent({ ...q, answer: part.answer } as typeof q, p.orig);
    }
    return checkEquivalent(q, p.orig);
  },
};
