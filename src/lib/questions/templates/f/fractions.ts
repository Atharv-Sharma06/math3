/** f.fractions — adding, subtracting, multiplying and dividing fractions. */
import { Frac, frac, gcd, lcm } from "@/lib/math/frac";
import type { AnswerSpec, QuestionTemplate } from "../../types";
import { D, close, distinctInts, safe } from "../u1/util";

const S = "f.fractions";

const ft = (a: number, b: number): string => `\\frac{${a}}{${b}}`;

const inv = (f: Frac): Frac => frac(f.d, f.n);

function fracAnswer(v: Frac): Extract<AnswerSpec, { kind: "numeric" }> {
  return { kind: "numeric", value: v.toNumber(), exact: v.toString(), display: v.toTex(), lowestTerms: true, requireExact: true };
}

/** "n/d" string, or null when the denominator is zero. */
const asFrac = (n: number, d: number): string | null => (d === 0 || !Number.isInteger(n) || !Number.isInteger(d) ? null : frac(n, d).toString());

/* ------------------------------------------------------------------ */

export const fAddSub: QuestionTemplate = {
  id: `${S}.add-subtract`,
  skillId: S,
  title: "Add and subtract fractions",
  difficulties: [1, 2, 3, 4],
  formats: ["fraction"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 300; attempt++) {
      let dens: number[];
      if (difficulty === 1) {
        const q = rng.int(3, 12);
        dens = [q, q];
      } else if (difficulty === 2) {
        const d1 = rng.pick([2, 3, 4, 5, 6]);
        dens = rng.chance(0.5) ? [d1, d1 * rng.int(2, 4)] : [d1 * rng.int(2, 4), d1];
      } else if (difficulty === 3) {
        const [d1, d2] = distinctInts(rng, 2, 2, 9);
        dens = [d1!, d2!];
      } else {
        dens = rng.sample([2, 3, 4, 6, 8, 9, 12], 3);
      }
      const nums = dens.map((d) => rng.int(1, Math.max(1, d - 1)));
      const ops = dens.slice(1).map(() => rng.pick(["+", "-"]));
      let value = frac(nums[0]!, dens[0]!);
      ops.forEach((o, i) => {
        const t = frac(nums[i + 1]!, dens[i + 1]!);
        value = o === "+" ? value.add(t) : value.sub(t);
      });
      if (value.isZero() || Math.abs(value.n) > 40) continue;
      const L = dens.reduce((a, d) => lcm(a, d), 1);
      const exprTex = dens.map((d, i) => `${i === 0 ? "" : ` ${ops[i - 1]} `}${ft(nums[i]!, d)}`).join("");
      const converted = dens.map((d, i) => `${i === 0 ? "" : ` ${ops[i - 1]} `}${ft(nums[i]! * (L / d), L)}`).join("");
      const numerSum = nums.reduce((a, n, i) => (i === 0 ? n * (L / dens[i]!) : ops[i - 1] === "+" ? a + n * (L / dens[i]!) : a - n * (L / dens[i]!)), 0);
      const answer = fracAnswer(value);
      // Wrong answers: operate on numerators and denominators separately; add over the product / over the old denominator.
      const sepNum = nums.reduce((a, n, i) => (i === 0 ? n : ops[i - 1] === "+" ? a + n : a - n), 0);
      const sepDen = dens.reduce((a, d) => a + d, 0);
      const ds = [
        asFrac(sepNum, sepDen) && D(asFrac(sepNum, sepDen)!, "fraction-arithmetic", "Never add the denominators. First rewrite with a common denominator, then combine only the numerators."),
        asFrac(sepNum, dens[0]!) && dens[0] !== L && D(asFrac(sepNum, dens[0]!)!, "fraction-arithmetic", "You changed the denominators to match but forgot to scale the numerators too."),
        D(value.neg().toString(), "sign-error", "Check which fractions are added and which are subtracted."),
      ].filter((x): x is ReturnType<typeof D> => typeof x === "object" && x !== null);
      return {
        prompt: `Simplify. Write your answer as a fraction or integer in lowest terms.\n\n$$${exprTex}$$`,
        answer,
        answerDisplay: value.toTex(),
        inputHint: "A fraction like 5/6, or an integer",
        hints: [
          dens.every((d) => d === dens[0]) ? "The denominators already match: combine the numerators and keep the denominator." : `Find a common denominator: the least common multiple of ${dens.join(", ")} is ${L}.`,
          `Rewrite each fraction with denominator ${L}, then add or subtract the numerators.`,
          "Reduce your answer to lowest terms.",
        ],
        solution: [
          ...(dens.every((d) => d === dens[0]) ? [] : [{ text: `Rewrite with the common denominator ${L}.`, math: `${exprTex} = ${converted}` }]),
          { text: "Combine the numerators over the common denominator.", math: `\\frac{${numerSum}}{${L}}` },
          { text: "Reduce to lowest terms.", math: value.toTex() },
        ],
        distractors: safe(answer, ds),
        misconceptions: ["fraction-arithmetic"],
        params: { dens, nums, ops },
      };
    }
    throw new Error("fAddSub: no parameters");
  },
  verify(q) {
    const p = q.params as { dens: number[]; nums: number[]; ops: string[] };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    let v = p.nums[0]! / p.dens[0]!;
    p.ops.forEach((o, i) => {
      const t = p.nums[i + 1]! / p.dens[i + 1]!;
      v = o === "+" ? v + t : v - t;
    });
    return close(v, q.answer.value) ? [] : [`expected ${v}`];
  },
};

/* ------------------------------------------------------------------ */

export const fMulDiv: QuestionTemplate = {
  id: `${S}.multiply-divide`,
  skillId: S,
  title: "Multiply and divide fractions",
  difficulties: [1, 2, 3, 4],
  formats: ["fraction"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 300; attempt++) {
      const mk = (neg: boolean): [number, number] => [neg ? rng.nonZero(9) : rng.int(1, 9), rng.int(2, 9)];
      const neg = difficulty >= 3;
      const [a, b] = mk(neg);
      const [c, d] = mk(neg);
      const dividing = difficulty === 2 || difficulty === 4 || (difficulty === 3 && rng.chance(0.5));
      const x = frac(a, b);
      const y = frac(c, d);
      if (x.equals(y) || (a === c && b === d)) continue;
      const value = dividing ? x.div(y) : x.mul(y);
      if (Math.abs(value.n) > 80 || value.d > 80) continue;
      if (difficulty >= 3 && gcd(Math.abs(a), d) === 1 && gcd(Math.abs(c), b) === 1) continue; // want cross-cancelling
      const sym = dividing ? "\\div" : "\\times";
      const complex = difficulty === 4;
      const exprTex = complex && dividing ? `\\dfrac{${x.toTex()}}{${y.toTex()}}` : `${x.toTex()} ${sym} ${y.sign() < 0 ? `\\left(${y.toTex()}\\right)` : y.toTex()}`;
      const answer = fracAnswer(value);
      const noFlip = x.mul(y);
      const ds = [
        ...(dividing ? [D(noFlip.toString(), "fraction-arithmetic", "To divide by a fraction, multiply by its RECIPROCAL (flip the second fraction).")] : [D(x.add(y).toString(), "fraction-arithmetic", "To multiply fractions, multiply the numerators and multiply the denominators — there is no common denominator step.")]),
        ...(dividing ? [D(frac(b, a).mul(y).toString(), "fraction-arithmetic", "Flip the SECOND fraction (the divisor), not the first.")] : [D(frac(a * c, b + d).toString(), "fraction-arithmetic", "Multiply the denominators, don't add them.")]),
        D(value.neg().toString(), "sign-error", "Count the negative signs: an even number of negatives gives a positive answer."),
      ];
      return {
        prompt: `Simplify. Write your answer in lowest terms.\n\n$$${exprTex}$$`,
        answer,
        answerDisplay: value.toTex(),
        inputHint: "A fraction like -5/6, or an integer",
        hints: [dividing ? "Dividing by a fraction is the same as multiplying by its reciprocal." : "Multiply numerators together and denominators together.", "Cancel common factors between a numerator and a denominator before multiplying to keep the numbers small.", "Decide the sign first: same signs give a positive result."],
        solution: [
          ...(dividing ? [{ text: "Multiply by the reciprocal of the second fraction.", math: `${x.toTex()} \\times ${inv(y).sign() < 0 ? `\\left(${inv(y).toTex()}\\right)` : inv(y).toTex()}` }] : []),
          {
            text: "Multiply the numerators and multiply the denominators (you may cancel common factors first).",
            math: (() => {
              const pn = dividing ? x.n * y.d : x.n * y.n;
              const pd = dividing ? x.d * y.n : x.d * y.d;
              return Math.abs(pd) === 1 ? `${pd < 0 ? -pn : pn}` : `\\frac{${pd < 0 ? -pn : pn}}{${Math.abs(pd)}}`;
            })(),
          },
          { text: "Reduce to lowest terms.", math: value.toTex() },
        ],
        distractors: safe(answer, ds),
        misconceptions: ["fraction-arithmetic", "sign-error"],
        params: { a, b, c, d, dividing },
      };
    }
    throw new Error("fMulDiv: no parameters");
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number; d: number; dividing: boolean };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const v = p.dividing ? (p.a / p.b) / (p.c / p.d) : (p.a / p.b) * (p.c / p.d);
    return close(v, q.answer.value) ? [] : [`expected ${v}`];
  },
};

/* ------------------------------------------------------------------ */

export const fWord: QuestionTemplate = {
  id: `${S}.mixed-numbers-in-context`,
  skillId: S,
  title: "Fractions and mixed numbers in context",
  difficulties: [2, 3, 4],
  formats: ["fraction", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const mixedTex = (w: number, n: number, d: number): string => `${w}\\tfrac{${n}}{${d}}`;
    const mixed = (): { w: number; n: number; d: number; v: Frac } => {
      const d = rng.pick([2, 3, 4, 5]);
      const n = rng.int(1, d - 1);
      const w = rng.int(1, 4);
      return { w, n, d, v: frac(w * d + n, d) };
    };
    const kind = difficulty === 2 ? rng.pick(["times", "add"]) : difficulty === 3 ? rng.pick(["times", "pieces", "add"]) : rng.pick(["left", "pieces"]);
    if (kind === "times") {
      const per = frac(rng.int(1, 3), rng.pick([2, 3, 4, 5]));
      const m = mixed();
      const value = per.mul(m.v);
      const answer = fracAnswer(value);
      return {
        prompt: `A recipe uses $${per.toTex()}$ cup of flour for one batch. How many cups of flour are needed for $${mixedTex(m.w, m.n, m.d)}$ batches?\n\nGive your answer as a fraction or integer in lowest terms.`,
        answer,
        answerDisplay: value.toTex(),
        inputHint: "A fraction like 15/8",
        hints: ["Convert the mixed number to an improper fraction first.", "'How many cups for this many batches' is multiplication."],
        solution: [
          { text: "Write the mixed number as an improper fraction.", math: `${mixedTex(m.w, m.n, m.d)} = ${m.v.toTex()}` },
          { text: "Multiply.", math: `${per.toTex()} \\times ${m.v.toTex()} = ${value.toTex()}` },
        ],
        distractors: safe(answer, [D(per.add(m.v).toString(), "fraction-arithmetic", "Batches multiply the amount per batch; you do not add them."), D(per.mul(frac(m.w)).toString(), "concept-misread", "Include the fractional part of the number of batches too.")]),
        misconceptions: ["fraction-arithmetic"],
        params: { kind, v: value.toNumber(), a: per.toNumber(), b: m.v.toNumber() },
      };
    }
    if (kind === "add") {
      const m1 = mixed();
      const m2 = mixed();
      const value = m1.v.add(m2.v);
      const answer = fracAnswer(value);
      return {
        prompt: `One board is $${mixedTex(m1.w, m1.n, m1.d)}$ feet long and another is $${mixedTex(m2.w, m2.n, m2.d)}$ feet long. What is their total length in feet?\n\nGive your answer as an improper fraction or integer in lowest terms.`,
        answer,
        answerDisplay: value.toTex(),
        inputHint: "A fraction like 47/12",
        hints: ["Convert each mixed number to an improper fraction.", "Use a common denominator to add."],
        solution: [
          { text: "Convert to improper fractions.", math: `${m1.v.toTex()} + ${m2.v.toTex()}` },
          { text: "Add with a common denominator and reduce.", math: value.toTex() },
        ],
        distractors: safe(answer, [D(frac(m1.w + m2.w).add(frac(m1.n + m2.n, m1.d + m2.d)).toString(), "fraction-arithmetic", "Never add the denominators: use a common denominator."), D(m1.v.sub(m2.v).toString(), "concept-misread", "'Total length' means ADD the lengths.")]),
        misconceptions: ["fraction-arithmetic"],
        params: { kind, v: value.toNumber(), a: m1.v.toNumber(), b: m2.v.toNumber() },
      };
    }
    if (kind === "pieces") {
      const piece = frac(1, rng.pick([2, 3, 4, 8]));
      const count = rng.int(3, 9);
      const total = piece.mul(count);
      const answer: AnswerSpec = { kind: "numeric", value: count, exact: `${count}` };
      const t = total;
      const tm = { w: Math.floor(t.toNumber()), n: t.n - Math.floor(t.toNumber()) * t.d, d: t.d };
      const totalTex = tm.n === 0 ? `${tm.w}` : tm.w === 0 ? t.toTex() : mixedTex(tm.w, tm.n, tm.d);
      return {
        prompt: `A ribbon is $${totalTex}$ yards long. It is cut into pieces that are each $${piece.toTex()}$ yard long. How many pieces are there?`,
        answer,
        answerDisplay: `${count}`,
        hints: ["'How many pieces of this size fit' is division.", "Dividing by a fraction means multiplying by its reciprocal."],
        solution: [
          { text: "Write the total as an improper fraction and divide.", math: `${t.toTex()} \\div ${piece.toTex()}` },
          { text: "Multiply by the reciprocal.", math: `${t.toTex()} \\times ${inv(piece).toTex()} = ${count}` },
        ],
        distractors: safe(answer, [D(t.mul(piece).toString(), "fraction-arithmetic", "To divide by a fraction, multiply by its RECIPROCAL."), D(t.sub(piece).toString(), "concept-misread", "Count how many pieces fit: that is division, not subtraction.")]),
        misconceptions: ["fraction-arithmetic"],
        params: { kind, v: count, a: t.toNumber(), b: piece.toNumber() },
      };
    }
    // left: use a fraction of a mixed amount, find what remains
    const m = mixed();
    const used = frac(rng.int(1, 3), rng.pick([4, 5, 8]));
    const value = m.v.mul(frac(1).sub(used));
    const answer = fracAnswer(value);
    return {
      prompt: `A tank holds $${mixedTex(m.w, m.n, m.d)}$ gallons. After $${used.toTex()}$ of the water is used, how many gallons are left?\n\nGive your answer as an improper fraction or integer in lowest terms.`,
      answer,
      answerDisplay: value.toTex(),
      inputHint: "A fraction like 25/16",
      hints: [`If $${used.toTex()}$ is used, what fraction is left?`, "Multiply the fraction that remains by the total amount."],
      solution: [
        { text: "Find the fraction that remains.", math: `1 - ${used.toTex()} = ${frac(1).sub(used).toTex()}` },
        { text: "Multiply by the original amount.", math: `${frac(1).sub(used).toTex()} \\times ${m.v.toTex()} = ${value.toTex()}` },
      ],
      distractors: safe(answer, [D(m.v.mul(used).toString(), "concept-misread", "That is the amount USED. The question asks how much is LEFT."), D(m.v.sub(used).toString(), "fraction-arithmetic", `$${used.toTex()}$ is a fraction OF the tank, not an amount in gallons.`)]),
      misconceptions: ["concept-misread", "fraction-arithmetic"],
      params: { kind, v: value.toNumber(), a: m.v.toNumber(), b: used.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; v: number; a: number; b: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const expect = p.kind === "times" ? p.a * p.b : p.kind === "add" ? p.a + p.b : p.kind === "pieces" ? p.a / p.b : p.a * (1 - p.b);
    return close(expect, q.answer.value) ? [] : [`expected ${expect}`];
  },
};

export const FRACTIONS = [fAddSub, fMulDiv, fWord];
