import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { num, polyTex, term, type Num } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, QuestionTemplate, SolutionStep } from "../../types";
import { Retry, choiceSpec, degreeName, ordinal, withRetry } from "./helpers";

const SKILL = "u2.poly-classify";

/* ------------------------------------------------------------------ */
/* Tiny two-variable polynomial (x, y) for naming problems             */
/* ------------------------------------------------------------------ */

interface Mono {
  c: Frac;
  i: number;
  j: number;
}

function combine(terms: Mono[]): Mono[] {
  const map = new Map<string, Mono>();
  for (const t of terms) {
    const k = `${t.i},${t.j}`;
    const prev = map.get(k);
    map.set(k, { c: (prev?.c ?? frac(0)).add(t.c), i: t.i, j: t.j });
  }
  return [...map.values()].filter((t) => !t.c.isZero());
}

function mvMul(a: Mono[], b: Mono[]): Mono[] {
  const out: Mono[] = [];
  for (const p of a) for (const q of b) out.push({ c: p.c.mul(q.c), i: p.i + q.i, j: p.j + q.j });
  return combine(out);
}

function monoTex(t: Mono, leading: boolean): string {
  const vars = `${t.i === 0 ? "" : t.i === 1 ? "x" : `x^{${t.i}}`}${t.j === 0 ? "" : t.j === 1 ? "y" : `y^{${t.j}}`}`;
  const neg = t.c.sign() < 0;
  const mag = t.c.abs();
  const body = vars === "" ? mag.toTex() : mag.equals(1) ? vars : `${mag.toTex()}${vars}`;
  if (leading) return neg ? `-${body}` : body;
  return neg ? ` - ${body}` : ` + ${body}`;
}

const mvTex = (terms: Mono[]) => terms.map((t, k) => monoTex(t, k === 0)).join("");
const totalDeg = (t: Mono) => t.i + t.j;

function termsWord(n: number): string {
  return n === 1 ? "monomial" : n === 2 ? "binomial" : n === 3 ? "trinomial" : `polynomial of ${n} terms`;
}

export function polyName(deg: number, terms: number): string {
  if (deg === 0) return terms === 1 ? "constant monomial" : `constant ${termsWord(terms)}`;
  const d = deg <= 5 ? degreeName(deg) : `${ordinal(deg)} degree`;
  return `${d} ${termsWord(terms)}`;
}

const DEG_WORDS = ["constant", "linear", "quadratic", "cubic", "quartic", "quintic"];
const TERM_WORDS: Record<string, number> = { monomial: 1, binomial: 2, trinomial: 3 };

/** Can a polynomial in ONE variable have this name? (degree d allows at most d + 1 terms.) */
function feasibleOneVariable(name: string): boolean {
  const deg = DEG_WORDS.findIndex((w) => name.startsWith(`${w} `));
  const d = deg >= 0 ? deg : Number(/^(\d+)(st|nd|rd|th) degree/.exec(name)?.[1] ?? NaN);
  const tm = /polynomial of (\d+) terms$/.exec(name);
  const t = tm ? Number(tm[1]) : (TERM_WORDS[name.split(" ").pop() ?? ""] ?? NaN);
  return Number.isFinite(d) && Number.isFinite(t) && t >= 1 && t <= d + 1;
}

const nonZeroCount = (p: Poly) => p.c.filter((v) => !v.isZero()).length;

/** Poly from sparse (exponent, coefficient) pairs. */
function sparse(pairs: [number, number][]): Poly {
  const hi = Math.max(...pairs.map(([e]) => e));
  const c = Array.from({ length: hi + 1 }, () => 0);
  for (const [e, v] of pairs) c[e] = v;
  return new Poly(c);
}

/* ------------------------------------------------------------------ */

export const nameIt: QuestionTemplate = {
  id: `${SKILL}.name-it`,
  skillId: SKILL,
  title: "Name a polynomial by degree and terms",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 60,
  generate: ({ rng, difficulty }) => withRetry(() => {
    let shownTex = "";
    let deg = 0;
    let count = 0;
    let wrongs: { name: string; fb: string }[] = [];
    let steps: SolutionStep[] = [];

    if (difficulty <= 2) {
      const d = difficulty === 1 ? rng.int(1, 4) : rng.int(2, 7);
      const exps = new Set<number>([d]);
      const want = rng.int(1, Math.min(d + 1, 4));
      while (exps.size < want) exps.add(rng.int(0, d - 1));
      const list = [...exps].sort((a, b) => b - a);
      const ordered = list.map((e) => ({ e, c: rng.nonZero(difficulty === 1 ? 9 : 12) }));
      const shown = difficulty === 1 ? ordered : rng.shuffle(ordered);
      shownTex = shown.map((t, k) => term(t.c, "x", t.e, k === 0)).join("");
      deg = d;
      count = list.length;
      const first = shown[0]!.e;
      wrongs = [
        { name: polyName(count, count), fb: "The degree is the highest exponent on $x$, not the number of terms." },
        { name: polyName(deg, Math.max(1, count - 1)), fb: "Count every term, including the constant term, to name it by the number of terms." },
        { name: polyName(deg, count + 1), fb: "Count only the terms that are actually there." },
        ...(first !== deg ? [{ name: polyName(first, count), fb: "The degree is the LARGEST exponent, not the exponent of the first term written. Put it in standard form first." }] : []),
        { name: polyName(Math.max(0, deg - 1), count), fb: "Check the highest exponent again." },
        { name: polyName(deg + 1, count), fb: "The degree is the largest exponent on $x$, not one more than it." },
        { name: polyName(deg, count + 2), fb: "Count only the terms that are actually there." },
      ];
      steps = [
        { text: `The highest exponent on $x$ is $${deg}$, so the polynomial is ${degreeName(deg)} (degree $${deg}$).` },
        { text: `It has ${count} term${count === 1 ? "" : "s"}, so it is a ${termsWord(count)}.`, math: `\\text{${polyName(deg, count)}}` },
      ];
    } else if (difficulty === 3) {
      const n = rng.int(2, 4);
      const used = new Set<string>();
      const terms: Mono[] = [];
      while (terms.length < n) {
        const i = rng.int(0, 4);
        const j = rng.int(0, 4);
        if (i + j === 0 || used.has(`${i},${j}`)) continue;
        used.add(`${i},${j}`);
        terms.push({ c: frac(rng.nonZero(9)), i, j });
      }
      terms.sort((a, b) => totalDeg(b) - totalDeg(a) || b.i - a.i);
      shownTex = mvTex(terms);
      deg = Math.max(...terms.map(totalDeg));
      count = n;
      const maxSingle = Math.max(...terms.flatMap((t) => [t.i, t.j]));
      const sumAll = terms.reduce((s, t) => s + totalDeg(t), 0);
      wrongs = [
        { name: polyName(maxSingle, count), fb: "With more than one variable, the degree of a term is the SUM of the exponents on its variables." },
        { name: polyName(sumAll, count), fb: "The degree of the polynomial is the largest term degree, not the sum of all of them." },
        { name: polyName(deg, count === 1 ? 2 : count - 1), fb: "Count the terms carefully." },
        { name: polyName(deg + 1, count), fb: "Add the exponents within each term, then take the largest." },
      ];
      steps = [
        { text: `Find each term's degree by adding its exponents: ${terms.map((t) => `$${monoTex(t, true)}$ has degree ${totalDeg(t)}`).join("; ")}.` },
        { text: `The polynomial's degree is the largest term degree, $${deg}$, and it has ${count} terms.`, math: `\\text{${polyName(deg, count)}}` },
      ];
    } else if (difficulty === 4) {
      // Simplify first: the x^5 terms always cancel.
      const sB = rng.pick([1, -1]);
      const sC = rng.pick([1, -1]);
      const a5 = rng.nonZero(6);
      const A = sparse([[5, a5], ...(rng.chance(0.5) ? [[3, rng.nonZero(6)] as [number, number]] : []), [0, rng.nonZero(9)]]);
      const B = sparse([[3, rng.nonZero(6)], ...(rng.chance(0.5) ? [[2, rng.nonZero(6)] as [number, number]] : []), [0, rng.nonZero(9)]]);
      const C = sparse([
        [5, -sC * a5],
        ...(rng.chance(0.5) ? [[3, rng.nonZero(6)] as [number, number]] : []),
        ...(rng.chance(0.5) ? [[1, rng.nonZero(6)] as [number, number]] : []),
        [0, rng.nonZero(9)],
      ]);
      const result = A.sub(B.scale(sB)).add(C.scale(sC));
      if (result.isZero()) throw new Retry();
      const sg = (s: number) => (s > 0 ? "+" : "-");
      shownTex = `\\left(${polyTex(A.high())}\\right) ${sg(sB)} \\left(${polyTex(B.high())}\\right) ${sg(sC)} \\left(${polyTex(C.high())}\\right)`;
      deg = result.degree();
      count = nonZeroCount(result);
      const given = nonZeroCount(A) + nonZeroCount(B) + nonZeroCount(C);
      wrongs = [
        { name: polyName(5, count), fb: "Combine the polynomials first: the highest-degree terms cancel, so the degree drops." },
        { name: polyName(deg, given), fb: "Name the polynomial AFTER combining like terms, not by the number of terms written." },
        { name: polyName(5, given), fb: "Simplify before naming: combine like terms to find the true degree and number of terms." },
        { name: polyName(deg + 1, count), fb: "Check the highest remaining exponent after combining." },
        { name: polyName(deg, count + 1), fb: "Check how many terms remain after combining." },
      ];
      steps = [
        { text: "Distribute each sign and combine like terms. The $x^{5}$ terms cancel.", math: polyTex(result.high()) },
        { text: `${deg === 0 ? "Only a constant is left" : `The highest remaining power is $${deg === 1 ? "x" : `x^{${deg}}`}$`} (degree $${deg}$) and there ${count === 1 ? "is 1 term" : `are ${count} terms`}.`, math: `\\text{${polyName(deg, count)}}` },
      ];
    } else {
      const A: Mono[] = combine([
        { c: frac(rng.nonZero(4)), i: rng.int(1, 2), j: rng.int(0, 2) },
        { c: frac(rng.nonZero(4)), i: rng.int(0, 1), j: rng.int(1, 2) },
      ]);
      const B: Mono[] = combine([
        { c: frac(rng.nonZero(3)), i: rng.int(0, 1), j: 0 },
        { c: frac(rng.nonZero(3)), i: 0, j: rng.int(0, 1) },
      ]);
      if (A.length < 2 || B.length < 2) throw new Retry();
      const prod = mvMul(A, B).sort((p, q) => totalDeg(q) - totalDeg(p) || q.i - p.i);
      if (prod.length === 0) throw new Retry();
      shownTex = `\\left(${mvTex(A)}\\right)\\left(${mvTex(B)}\\right)`;
      deg = Math.max(...prod.map(totalDeg));
      count = prod.length;
      const degA = Math.max(...A.map(totalDeg));
      const degB = Math.max(...B.map(totalDeg));
      wrongs = [
        { name: polyName(degA + degB + 1, count), fb: "The degree of a product is the sum of the factor degrees, so check your total." },
        { name: polyName(deg, A.length * B.length), fb: "After multiplying, combine like terms before counting the terms." },
        { name: polyName(Math.max(degA, degB), count), fb: "Multiplying adds degrees: $\\deg(PQ) = \\deg P + \\deg Q$." },
        { name: polyName(deg, count + 1), fb: "Count the terms after combining like terms." },
        { name: polyName(deg + 1, count), fb: "Add the exponents within each term, then take the largest." },
      ];
      steps = [
        { text: "Multiply out (distribute) and combine like terms.", math: mvTex(prod) },
        { text: `The largest term degree is $${deg}$ and there are ${count} terms.`, math: `\\text{${polyName(deg, count)}}` },
      ];
    }

    const correct = polyName(deg, count);
    if (difficulty === 1 || difficulty === 2 || difficulty === 4) {
      // One variable: a name such as "quadratic polynomial of 5 terms" is impossible, so it is not a plausible distractor.
      const fallbacks = [
        { name: polyName(deg + 1, count), fb: "Check the highest exponent again: it is the degree." },
        { name: polyName(Math.max(1, deg - 1), count), fb: "Check the highest exponent again: it is the degree." },
        { name: polyName(deg, count + 1), fb: "Count only the terms that are actually there." },
        { name: polyName(deg, Math.max(1, count - 1)), fb: "Count every term, including the constant term." },
        { name: polyName(deg + 2, count), fb: "Check the highest exponent again: it is the degree." },
      ];
      wrongs = [...wrongs, ...fallbacks].filter((w) => w.name !== correct && feasibleOneVariable(w.name));
      const seenNames = new Set<string>();
      wrongs = wrongs.filter((w) => (seenNames.has(w.name) ? false : (seenNames.add(w.name), true)));
    }
    const spec = choiceSpec(
      rng,
      correct,
      wrongs.map((w) => ({ label: w.name, misconception: "concept-misread" as const, feedback: w.fb })),
    );
    return {
      prompt:
        difficulty >= 4
          ? `Simplify, then name the result by its degree and number of terms.\n\n$$${shownTex}$$`
          : `Name the polynomial by its degree and its number of terms.\n\n$$${shownTex}$$`,
      answer: spec,
      answerDisplay: `\\text{${correct}}`,
      hints: [
        difficulty >= 4 ? "Simplify first: combine like terms before you name it." : "Name = (degree name) + (number of terms name).",
        difficulty === 3 || difficulty === 5 ? "The degree of a term with several variables is the SUM of its exponents; the polynomial's degree is the largest term degree." : "The degree is the largest exponent of $x$.",
        `The degree is $${deg}$ and there ${count === 1 ? "is 1 term" : `are ${count} terms`}.`,
      ],
      solution: steps,
      misconceptions: ["concept-misread"],
      params: { deg, count },
    };
  }),
  verify(q) {
    const p = q.params as { deg: number; count: number };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const right = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    const problems = right.label === polyName(p.deg, p.count) ? [] : ["correct label mismatch"];
    if (q.difficulty === 1 || q.difficulty === 2 || q.difficulty === 4) {
      for (const o of q.answer.options) if (!feasibleOneVariable(o.label)) problems.push(`impossible option for one variable: ${o.label}`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

function decimalOrFrac(rng: Rng): { v: Frac; shown: Num } {
  const opts: [number, number, Num][] = [
    [-1, 2, frac(-1, 2)],
    [2, 3, frac(2, 3)],
    [-3, 4, -0.75],
    [7, 10, 0.7],
    [3, 4, frac(3, 4)],
    [-5, 2, frac(-5, 2)],
    [1, 8, frac(1, 8)],
    [-9, 10, -0.9],
    [1, 4, 0.25],
    [-2, 5, -0.4],
  ];
  const [n, d, shown] = rng.pick(opts);
  return { v: frac(n, d), shown };
}

const numAns = (n: number) => ({ kind: "numeric" as const, value: n, exact: String(n), display: String(n) });

export const leadingCoefficient: QuestionTemplate = {
  id: `${SKILL}.leading-coefficient`,
  skillId: SKILL,
  title: "Leading coefficient, degree and constant term",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 70,
  generate: ({ rng, difficulty }) => withRetry(() => {
    if (difficulty <= 3) {
      const d = rng.int(2, difficulty === 1 ? 4 : 6);
      const exps = new Set<number>([d, 0]);
      const want = rng.int(3, Math.min(d + 1, 5));
      while (exps.size < want) exps.add(rng.int(1, d - 1));
      const list = [...exps].sort((a, b) => b - a);
      const items = list.map((e) => {
        if (difficulty === 3) {
          const c = decimalOrFrac(rng);
          return { e, v: c.v, shown: c.shown };
        }
        const v = rng.nonZero(difficulty === 1 ? 9 : 14);
        return { e, v: frac(v), shown: v as Num };
      });
      const shuffled = difficulty === 1 ? items : rng.shuffle(items);
      const tex = shuffled.map((t, k) => term(t.shown, "x", t.e, k === 0)).join("");
      const lead = items[0]!;
      const askConst = difficulty === 3 && rng.chance(0.4);
      const target = askConst ? items[items.length - 1]! : lead;
      const ans = target.v;
      const firstShown = shuffled[0]!;
      const other = items.find((t) => t.e !== target.e && !t.v.equals(ans))?.v ?? ans.add(1);
      const wrongs: { v: Frac; m: "concept-misread" | "sign-error"; fb: string }[] = [
        { v: firstShown.v, m: "concept-misread", fb: "That is the coefficient of the first term as written. Put the polynomial in standard form (highest degree first) before reading the leading coefficient." },
        { v: other, m: "concept-misread", fb: askConst ? "The constant term is the term with no $x$ at all." : "The leading coefficient belongs to the term with the HIGHEST power of $x$." },
        { v: ans.neg(), m: "sign-error", fb: "Keep the sign with the coefficient: it is part of the term." },
      ];
      const distractors: Distractor[] = [];
      const seen = new Set<string>([ans.toString()]);
      for (const w of wrongs) {
        if (seen.has(w.v.toString())) continue;
        seen.add(w.v.toString());
        distractors.push({ value: w.v.toString(), misconception: w.m, feedback: w.fb });
      }
      const std: Num[] = [];
      items.forEach((t, i) => {
        if (i > 0) for (let g = 0; g < items[i - 1]!.e - t.e - 1; g++) std.push(0);
        std.push(t.shown);
      });
      return {
        prompt: askConst ? `What is the constant term of $f(x) = ${tex}$?` : `What is the leading coefficient of $f(x) = ${tex}$?`,
        answer: { kind: "numeric", value: ans.toNumber(), exact: ans.toString(), display: ans.toTex() },
        answerDisplay: difficulty === 3 ? num(target.shown) : ans.toTex(),
        inputHint: "Enter a number (a fraction like -1/2 or a decimal is fine)",
        hints: [
          askConst ? "The constant term is the term without any variable." : "Rewrite the polynomial in standard form: highest power of $x$ first.",
          askConst ? "Include its sign." : "The leading coefficient is the coefficient of the term with the highest power. Keep its sign.",
          `The highest power is $x^{${d}}$` + (askConst ? "; the constant is the term with no $x$." : `, and its coefficient is $${num(lead.v)}$.`),
        ],
        solution: [
          { text: "Write the polynomial in standard form (highest degree first).", math: polyTex(std) },
          { text: askConst ? `The constant term is the term with no $x$: $${num(ans)}$.` : `The leading term is the one with the highest power, $x^{${d}}$, so the leading coefficient is $${num(ans)}$.` },
        ],
        distractors,
        misconceptions: ["concept-misread", "sign-error"],
        params: { items: items.map((t) => [t.e, t.v.toNumber()]), askConst },
      };
    }
    // d4-5: factored form — read degree / leading coefficient without expanding.
    const k = difficulty === 4 ? 3 : 4;
    const factors = Array.from({ length: k }, () => ({ p: rng.nonZero(3), q: rng.nonZero(7) }));
    const lead = factors.reduce((s, f) => s * f.p, 1);
    const tex = factors.map((f) => `\\left(${polyTex([f.p, f.q])}\\right)`).join("");
    const constant = factors.reduce((s, f) => s * f.q, 1);
    const parts = [
      { id: "deg", label: "Degree", answer: numAns(k) },
      { id: "lead", label: "Leading coefficient", answer: numAns(lead) },
      ...(difficulty === 5 ? [{ id: "const", label: "Constant term", answer: numAns(constant) }] : []),
    ];
    return {
      prompt: `Without multiplying everything out, find the degree and the leading coefficient${difficulty === 5 ? " and the constant term" : ""} of $f(x) = ${tex}$.`,
      answer: { kind: "composite", parts, display: parts.map((p) => `${p.label}: ${p.answer.exact}`).join("; ") },
      answerDisplay: `\\text{degree } ${k},\\ \\text{leading coefficient } ${lead}${difficulty === 5 ? `,\\ \\text{constant term } ${constant}` : ""}`,
      hints: [
        "Each linear factor contributes one to the degree.",
        "The leading term of a product is the product of the leading terms of the factors: multiply the coefficients of $x$ in every factor.",
        `The coefficients of $x$ are ${factors.map((f) => f.p).join(", ")}.${difficulty === 5 ? " The constant term is the product of the constants." : ""}`,
      ],
      solution: [
        { text: `There are ${k} linear factors, so the degree is $${k}$.` },
        { text: "Multiply the coefficients of $x$ from every factor to get the leading coefficient.", math: `${factors.map((f) => `(${f.p})`).join("\\cdot")} = ${lead}` },
        ...(difficulty === 5 ? [{ text: "Multiply the constants of the factors to get the constant term (the $y$-intercept).", math: `${factors.map((f) => `(${f.q})`).join("\\cdot")} = ${constant}` }] : []),
      ],
      misconceptions: ["concept-misread", "sign-error"],
      params: { factors: factors.map((f) => [f.p, f.q]) },
    };
  }),
  verify(q) {
    if (q.answer.kind === "composite") {
      const f = (q.params as { factors: number[][] }).factors;
      const poly = f.reduce((acc, [p, c]) => acc.mul(new Poly([c!, p!])), new Poly([1]));
      const got = Object.fromEntries(q.answer.parts.map((p) => [p.id, p.answer.kind === "numeric" ? p.answer.value : NaN]));
      const problems: string[] = [];
      if (got.deg !== poly.degree()) problems.push("degree");
      if (got.lead !== poly.leading().toNumber()) problems.push("lead");
      if ("const" in got && got.const !== poly.coeff(0).toNumber()) problems.push("const");
      return problems;
    }
    const p = q.params as { items: [number, number][]; askConst: boolean };
    const target = p.askConst ? p.items.find(([e]) => e === 0)![1] : p.items.reduce((best, cur) => (cur[0] > best[0] ? cur : best))[1];
    return q.answer.kind === "numeric" && Math.abs(q.answer.value - target) < 1e-9 ? [] : ["value mismatch"];
  },
};

export const CLASSIFY: QuestionTemplate[] = [nameIt, leadingCoefficient];
