/**
 * u6.add-subtract-rational — factor denominators, find the LCD, rewrite every
 * fraction over it, combine numerators (distributing negatives), simplify.
 */
import { frac, lcm } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, QuestionTemplate } from "../../types";
import {
  type Term,
  checkEquivalent,
  fact,
  factPlain,
  factPoly,
  factTex,
  lcdOf,
  linRoot,
  linTex,
  makeChoice,
  multiplier,
  pickLins,
  rat,
  ratAnswer,
  safeDistractors,
  search,
  termsOverLcd,
  lin,
  polyGcd,
} from "./_kit";

export interface Shown extends Term {
  /** How the denominator is displayed (defaults to its factored form). */
  dTex?: string;
}

const termTex = (t: Shown): string => {
  const dIsOne = t.d.fs.length === 0 && t.d.k.equals(1);
  return dIsOne ? t.n.toTex() : `\\frac{${t.n.toTex()}}{${t.dTex ?? factTex(t.d)}}`;
};

/** Fold a negative constant numerator into the term's sign so we never print "+ -5". */
const normTerm = (t: Shown): Shown => (t.n.degree() === 0 && t.n.c[0]!.sign() < 0 ? { ...t, sign: (t.sign * -1) as 1 | -1, n: t.n.scale(-1) } : t);

export function exprTex(terms: Shown[]): string {
  const ts = terms.map(normTerm);
  return ts
    .map((t, i) => {
      const body = termTex(t);
      const wrapped = t.sign < 0 && !body.startsWith("\\frac") && t.n.degree() > 0 ? `\\left(${body}\\right)` : body;
      return i === 0 ? (t.sign < 0 ? `-${wrapped}` : body) : `${t.sign < 0 ? "-" : "+"} ${wrapped}`;
    })
    .join(" ");
}

export function exprPlain(ts: Shown[]): string {
  return ts.map((t, i) => `${i === 0 ? (t.sign < 0 ? "-" : "") : t.sign < 0 ? " - " : " + "}((${t.n.toPlain()})/(${factPlain(t.d)}))`).join("");
}

/** True when a term is already in lowest terms (no shared polynomial factor or shared whole-number factor). */
function termReduced(t: Shown): boolean {
  if (t.d.fs.length === 0 && t.d.k.equals(1)) return true;
  if (polyGcd(t.n, factPoly(t.d)).degree() > 0) return false;
  let g = 0;
  for (const c of t.n.c) g = gcdInt(g, Math.abs(c.n));
  return gcdInt(g, Math.abs(t.d.k.n)) <= 1;
}
const gcdInt = (a: number, b: number): number => (b === 0 ? a : gcdInt(b, a % b));

const lin1 = (rng: Rng, hi = 6): Poly => new Poly([rng.nonZero(hi), rng.nonZero(4)]);
const constant = (rng: Rng, hi = 7): Poly => new Poly([rng.nonZero(hi)]);

function makeTerms(rng: Rng, level: number): Shown[] {
  const sgn = (): 1 | -1 => (rng.chance(0.5) ? 1 : -1);
  if (level === 1) {
    const [c] = pickLins(rng, 1, { hi: 8 });
    const d = fact(1, [rng.chance(0.25) ? { a: 1, b: 0 } : c!]);
    return [
      { sign: 1, n: lin1(rng), d },
      { sign: sgn(), n: rng.chance(0.5) ? lin1(rng) : constant(rng), d },
    ];
  }
  if (level === 2) {
    const [p, q] = pickLins(rng, 2, { hi: 7 });
    return [
      { sign: 1, n: constant(rng, 6), d: fact(1, [p!]) },
      { sign: sgn(), n: rng.chance(0.4) ? lin1(rng, 5) : constant(rng, 6), d: fact(1, [q!]) },
    ];
  }
  if (level === 3) {
    const [p, q] = pickLins(rng, 2, { hi: 7 });
    if (rng.chance(0.5)) {
      // linear denominator vs quadratic that contains it
      return [
        { sign: 1, n: constant(rng, 6), d: fact(1, [p!]) },
        { sign: sgn(), n: rng.chance(0.5) ? lin1(rng, 5) : constant(rng, 6), d: fact(1, [p!, q!]) },
      ];
    }
    // numeric multiples of the same factor
    const [k1, k2] = rng.sample([2, 3, 4, 5, 6], 2);
    return [
      { sign: 1, n: lin1(rng, 6), d: fact(k1!, [p!]) },
      { sign: sgn(), n: lin1(rng, 6), d: fact(k2!, [p!]) },
    ];
  }
  if (level === 4) {
    const [p, q] = pickLins(rng, 2, { hi: 7 });
    if (rng.chance(0.5)) {
      // opposite denominators: (x - p) and (p - x)
      const pr = linRoot(p!).toNumber();
      return [
        { sign: 1, n: lin1(rng, 6), d: fact(1, [p!]) },
        { sign: sgn(), n: lin1(rng, 6), d: fact(-1, [p!]), dTex: `${pr} - x` },
      ];
    }
    // three terms, one a whole number
    return [
      { sign: 1, n: constant(rng, 5), d: fact(1, [p!]) },
      { sign: sgn(), n: constant(rng, 5), d: fact(1, [q!]) },
      { sign: sgn(), n: new Poly([rng.nonZero(4)]), d: fact(1, []) },
    ];
  }
  // Level 5: difference-of-squares denominator shown expanded, plus two linear ones.
  const s = rng.int(2, 6);
  const dsq = fact(1, [lin(s), lin(-s)]);
  return [
    { sign: 1, n: lin1(rng, 6), d: dsq, dTex: factPoly(dsq).toTex() },
    { sign: rng.pick([1, -1] as const), n: constant(rng, 5), d: fact(1, [lin(-s)]) },
    { sign: rng.pick([1, -1] as const), n: constant(rng, 5), d: fact(1, [lin(s)]) },
  ];
}

export const addUnlike: QuestionTemplate = {
  id: "u6.add-subtract-rational.combine",
  skillId: "u6.add-subtract-rational",
  title: "Add or subtract rational expressions",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 180,
  generate({ rng, difficulty }) {
    const built = search(rng, () => {
      const ts = makeTerms(rng, difficulty);
      if (!ts.every(termReduced)) return null;
      const lcd = lcdOf(ts.map((t) => t.d));
      const nume = termsOverLcd(ts, lcd);
      if (nume.isZero() || nume.degree() > 3) return null;
      if (nume.c.some((c) => Math.abs(c.n) > 400)) return null;
      return { ts, lcd, nume };
    });
    const { ts, lcd, nume } = built;
    const ans = ratAnswer(rat(nume, factPoly(lcd)));
    const hasMinus = ts.some((t, i) => i > 0 && t.sign < 0);

    const distractors: Distractor[] = [];
    // forgot to multiply the numerators by the missing factors
    const lazy = ts.reduce((acc, t) => acc.add(t.n.scale(t.sign)), new Poly([0]));
    distractors.push({
      value: `(${lazy.toPlain()})/(${factPlain(lcd)})`,
      misconception: "fraction-arithmetic",
      feedback: "After building the LCD you must multiply each NUMERATOR by the same factor you multiplied its denominator by.",
    });
    // subtraction not distributed: only the first term of the subtracted numerator changes sign
    if (hasMinus) {
      let wrong = new Poly([0]);
      for (const t of ts) {
        const m = factPoly(multiplier(lcd, t.d));
        if (t.sign > 0 || t.n.degree() < 1) {
          wrong = wrong.add(t.n.mul(m).scale(t.sign));
        } else {
          const lead = t.n.c.length - 1;
          const bad = new Poly(t.n.c.map((c, i) => (i === lead ? c.neg() : c)));
          wrong = wrong.add(bad.mul(m));
        }
      }
      distractors.push({
        value: `(${wrong.toPlain()})/(${factPlain(lcd)})`,
        misconception: "sign-error",
        feedback: "A minus sign in front of a fraction applies to the WHOLE numerator: $-(x - 3) = -x + 3$.",
      });
    }
    // adding denominators
    if (ts.length >= 2 && ts.slice(0, 2).every((t) => t.d.fs.length > 0)) {
      const n2 = ts[0]!.n.scale(ts[0]!.sign).add(ts[1]!.n.scale(ts[1]!.sign));
      const d2 = factPoly(ts[0]!.d).add(factPoly(ts[1]!.d));
      if (!d2.isZero()) {
        distractors.push({
          value: `(${n2.toPlain()})/(${d2.toPlain()})`,
          misconception: "fraction-arithmetic",
          feedback: "Do not add numerators and denominators straight across. Fractions need a COMMON denominator first.",
        });
      }
    }
    const mults = ts.map((t) => factPoly(multiplier(lcd, t.d)));
    const rewritten = ts
      .map(normTerm)
      .map((t, i) => {
        const m = mults[i]!;
        const mTex = m.degree() === 0 && m.c[0]!.equals(1) ? "" : `\\cdot (${m.toTex()})`;
        const body = `(${t.n.toTex()})${mTex}`;
        return `${i === 0 ? (t.sign < 0 ? "-" : "") : t.sign < 0 ? "- " : "+ "}${body}`;
      })
      .join(" ");
    return {
      prompt: `${difficulty === 1 ? "Combine into a single fraction and simplify." : "Add or subtract, then simplify."} Write your answer in lowest terms.\n\n$$${exprTex(ts)}$$`,
      answer: ans.spec,
      answerDisplay: ans.tex,
      inputHint: "Type a single fraction like (3x+1)/((x-2)*(x+4))",
      hints: [
        difficulty === 1 ? "The denominators already match, so you only combine the numerators — carefully with the minus sign." : "You need a common denominator. Factor each denominator first.",
        `The LCD is $${factTex(lcd)}$. Multiply each numerator by whatever its denominator is missing.`,
        `The combined numerator is $${nume.toTex()}$ over $${factTex(lcd)}$ — then cancel any common factor.`,
      ],
      solution: [
        { text: "Factor the denominators and find the LCD.", math: `\\text{LCD} = ${factTex(lcd)}` },
        { text: "Rewrite every term over the LCD (multiply each numerator by the missing factor).", math: `\\frac{${rewritten}}{${factTex(lcd)}}` },
        { text: `Combine the numerators${hasMinus ? ", distributing the minus sign over the whole numerator" : ""}, and expand.`, math: `\\frac{${nume.toTex()}}{${factTex(lcd)}}` },
        { text: "Factor the numerator and cancel any common factor with the denominator.", math: `= ${ans.tex}` },
      ],
      distractors: safeDistractors(ans.spec, distractors),
      misconceptions: ["fraction-arithmetic", "sign-error"],
      params: { orig: exprPlain(ts) },
    };
  },
  verify: (q) => checkEquivalent(q, (q.params as { orig: string }).orig),
};

/* ------------------------------------------------------------------ */

export const addLcd: QuestionTemplate = {
  id: "u6.add-subtract-rational.lcd",
  skillId: "u6.add-subtract-rational",
  title: "Find the least common denominator",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const n1 = rng.nonZero(7);
    const n2 = rng.nonZero(7);
    const built = search(rng, () => {
      const [p, q, r] = pickLins(rng, 3, { hi: 6 });
      const mulP1 = difficulty >= 3 ? rng.int(1, 2) : 1;
      const mulP2 = difficulty >= 3 ? rng.int(1, 2) : 1;
      const k1 = difficulty >= 2 ? rng.pick([1, 2, 3, 4, 6]) : 1;
      const k2 = difficulty >= 2 ? rng.pick([1, 2, 3, 4, 6, 9]) : 1;
      const d1 = fact(k1, [...Array(mulP1).fill(p!), q!]);
      const d2 = fact(k2, [...Array(mulP2).fill(p!), r!]);
      const lcd = lcdOf([d1, d2]);
      if (gcdInt(Math.abs(n1), k1) > 1 || gcdInt(Math.abs(n2), k2) > 1) return null;
      const product = fact(k1 * k2, [...d1.fs, ...d2.fs]);
      if (factTex(product) === factTex(lcd)) return null;
      return { d1, d2, lcd, product };
    });
    const { d1, d2, lcd, product } = built;
    // distractors: product, just one of the denominators, union with minimum multiplicities
    const minFs = d1.fs.filter((l) => d2.fs.some((o) => o.a === l.a && o.b === l.b));
    const missing = fact(lcd.k, [...lcd.fs.slice(0, Math.max(1, lcd.fs.length - 1))]);
    const opts = makeChoice(
      rng,
      { label: `$${factTex(lcd)}$` },
      [
        {
          label: `$${factTex(product)}$`,
          misconception: "fraction-arithmetic",
          feedback: "That is the product of the denominators, which works but is not the LEAST common denominator — the shared factor only needs to appear as many times as it does in one denominator.",
        },
        {
          label: `$${factTex(fact(lcd.k, [...d1.fs]))}$`,
          misconception: "fraction-arithmetic",
          feedback: "The LCD must be divisible by BOTH denominators, so it needs the factors of the second one too.",
        },
        {
          label: `$${factTex(fact(lcd.k, [...d2.fs]))}$`,
          misconception: "fraction-arithmetic",
          feedback: "The LCD must be divisible by BOTH denominators, so it needs the factors of the first one too.",
        },
        {
          label: `$${factTex(missing)}$`,
          misconception: "fraction-arithmetic",
          feedback: "Every different factor from either denominator (with its highest power) must be in the LCD.",
        },
        {
          label: `$${factTex(fact(1, [...minFs]))}$`,
          misconception: "fraction-arithmetic",
          feedback: "That is the greatest common FACTOR. The LCD is built from ALL the factors.",
        },
      ],
    );
    return {
      prompt: `What is the least common denominator (LCD) of\n\n$$\\frac{${n1}}{${factTex(d1)}} \\quad\\text{and}\\quad \\frac{${n2}}{${factTex(d2)}}\\,?$$`,
      answer: { kind: "choice", options: opts.options, correct: opts.correct, display: factTex(lcd) },
      answerDisplay: factTex(lcd),
      hints: [
        "The LCD uses every different factor that appears in either denominator.",
        "A repeated factor appears as many times as the MOST it appears in any single denominator. For the numbers, use their least common multiple.",
        `Numeric part: LCM of ${d1.k.toString()} and ${d2.k.toString()} is ${lcd.k.toString()}.`,
      ],
      solution: [
        { text: "Write each denominator in factored form.", math: `${factTex(d1)} \\quad\\text{and}\\quad ${factTex(d2)}` },
        { text: "Take the LCM of the numbers and the highest power of each different factor.", math: `\\text{LCD} = ${factTex(lcd)}` },
      ],
      misconceptions: ["fraction-arithmetic"],
      params: {
        lcd: factPoly(lcd).c.map((c) => c.toString()),
        d1: factPoly(d1).c.map((c) => c.toString()),
        d2: factPoly(d2).c.map((c) => c.toString()),
      },
    };
  },
  verify(q) {
    const p = q.params as { lcd: string[]; d1: string[]; d2: string[] };
    const toPoly = (cs: string[]) => new Poly(cs.map((c) => (c.includes("/") ? frac(Number(c.split("/")[0]), Number(c.split("/")[1])) : frac(Number(c)))));
    const lcd = toPoly(p.lcd);
    const d1 = toPoly(p.d1);
    const d2 = toPoly(p.d2);
    const problems: string[] = [];
    if (!lcd.divmod(d1).r.isZero()) problems.push("LCD not divisible by first denominator");
    if (!lcd.divmod(d2).r.isZero()) problems.push("LCD not divisible by second denominator");
    // minimal degree: deg(d1) + deg(d2) - deg(gcd)
    const g = polyGcd(d1, d2);
    if (lcd.degree() !== d1.degree() + d2.degree() - g.degree()) problems.push("LCD is not of minimal degree");
    // numeric part: the leading coefficient must be the LEAST common multiple of the two leading coefficients
    const l1 = d1.leading();
    const l2 = d2.leading();
    if (l1.d === 1 && l2.d === 1 && lcd.leading().toNumber() !== lcm(Math.abs(l1.n), Math.abs(l2.n))) problems.push("LCD numeric factor is not the LCM");
    return problems;
  },
};

void linTex;
