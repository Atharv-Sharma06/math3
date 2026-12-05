/**
 * u6.horizontal-asymptotes (compare degrees) and u6.slant-asymptote
 * (degree of N is exactly one more than the degree of D → divide).
 */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import type { AnswerSpec, ChoiceOption, Distractor, QuestionTemplate } from "../../types";
import { evaluate, parseExpression } from "../../validate/parse";
import { type Fact, fact, factPlain, factPoly, factTex, features, fracPlain, fracTex, makeChoice, pickLins, polyGcd, safeDistractors, search } from "./_kit";

type Kind = "less" | "equal" | "more";

function degreesFor(rng: Rng, kind: Kind, maxDeg: number): [number, number] {
  if (kind === "less") {
    const dD = rng.int(2, maxDeg);
    return [rng.int(1, dD - 1), dD];
  }
  if (kind === "equal") {
    const d = rng.int(1, maxDeg);
    return [d, d];
  }
  const dN = rng.int(2, maxDeg);
  return [dN, rng.int(1, dN - 1)];
}

interface HaFunc {
  nf: Fact;
  df: Fact;
  ha: Frac | null;
  tex: string;
}

function haFunc(rng: Rng, kind: Kind, level: number, opts: { maxDeg: number; sharedHole?: boolean; nonMonic?: boolean; constants?: boolean }): HaFunc {
  const [dN, dD] = degreesFor(rng, kind, opts.maxDeg);
  const shared = opts.sharedHole && dN >= 2 && dD >= 2 ? 1 : 0;
  const lins = pickLins(rng, dN + dD - shared, { hi: 6, nonMonic: opts.nonMonic ? 2 : 0 });
  const nL = lins.slice(0, dN);
  const dL = lins.slice(dN);
  if (shared) dL.push(nL[0]!);
  const kN = opts.constants ? rng.pick([2, 3, 4, 5, -2, -3]) : level === 1 ? rng.pick([1, 2, 3, -1, 4]) : rng.pick([1, 2, 3, -2, 5]);
  const kD = opts.constants ? rng.pick([1, 2, 3, 4, 5]) : level === 1 ? rng.pick([1, 2, 3, 5]) : rng.pick([1, 2, 3, 4]);
  const nf = fact(kN, nL);
  const df = fact(kD, dL);
  const expanded = level <= 2;
  const tex = expanded ? fracTex(factPoly(nf), factPoly(df)) : fracTex(nf, df);
  return { nf, df, ha: features(nf, df).ha, tex };
}

const yTex = (v: Frac) => `$y = ${v.toTex()}$`;

/* ------------------------------------------------------------------ */

export const haCompare: QuestionTemplate = {
  id: "u6.horizontal-asymptotes.compare-degrees",
  skillId: "u6.horizontal-asymptotes",
  title: "Horizontal asymptote by degree",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const kind = rng.pick(["less", "equal", "more"] as const);
    const f = search(rng, () => {
      const g = haFunc(rng, kind, difficulty, { maxDeg: difficulty === 1 ? 2 : 3, sharedHole: difficulty === 3, nonMonic: difficulty === 3, constants: difficulty === 3 });
      return g.ha === null || !g.ha.isZero() || kind === "less" ? g : kind === "more" ? g : null;
    });
    const feat = features(f.nf, f.df);
    const nLead = factPoly(f.nf).leading();
    const dLead = factPoly(f.df).leading();
    const ratio = nLead.div(dLead);
    const NONE = "There is no horizontal asymptote";
    let correct: string;
    const wrongs: { label: string; misconception: "end-behavior" | "asymptote-hole" | "sign-error"; feedback: string }[] = [];
    if (kind === "less") {
      correct = yTex(frac(0));
      wrongs.push(
        { label: yTex(ratio), misconception: "end-behavior", feedback: "The ratio of leading coefficients is only the asymptote when the degrees are EQUAL. Here the denominator has the larger degree." },
        { label: NONE, misconception: "end-behavior", feedback: "When the denominator has the larger degree, the function shrinks toward 0, so $y = 0$ IS a horizontal asymptote." },
        { label: yTex(frac(1)), misconception: "end-behavior", feedback: "$y = 1$ would need equal degrees and equal leading coefficients." },
        { label: yTex(frac(0).sub(1)), misconception: "end-behavior", feedback: "Compare the degrees: the denominator's is larger, so the graph flattens to $y = 0$." },
      );
    } else if (kind === "equal") {
      correct = yTex(ratio);
      wrongs.push(
        { label: yTex(frac(0)), misconception: "end-behavior", feedback: "With EQUAL degrees the graph levels off at the ratio of the leading coefficients, not 0." },
        { label: yTex(dLead.div(nLead)), misconception: "end-behavior", feedback: "You inverted the ratio. It is (numerator's leading coefficient) ÷ (denominator's leading coefficient)." },
        { label: NONE, misconception: "end-behavior", feedback: "Equal degrees always give a horizontal asymptote: the ratio of the leading coefficients." },
        { label: yTex(ratio.neg()), misconception: "sign-error", feedback: "Check the signs of the leading coefficients." },
        { label: yTex(frac(1)), misconception: "end-behavior", feedback: "$y = 1$ only when the leading coefficients are equal." },
      );
    } else {
      correct = NONE;
      wrongs.push(
        { label: yTex(frac(0)), misconception: "end-behavior", feedback: "The numerator has the larger degree, so the values grow without bound — there is no horizontal asymptote." },
        { label: yTex(ratio), misconception: "end-behavior", feedback: "Ratio of leading coefficients only applies when the degrees are equal." },
        { label: yTex(nLead), misconception: "end-behavior", feedback: "A top-heavy function does not level off at all." },
        { label: yTex(dLead.neg()), misconception: "end-behavior", feedback: "A top-heavy function does not level off at all." },
      );
    }
    const opts = makeChoice(rng, { label: correct }, wrongs);
    const rule = kind === "less" ? "degree of numerator < degree of denominator" : kind === "equal" ? "the degrees are equal" : "degree of numerator > degree of denominator";
    return {
      prompt: `What is the horizontal asymptote of\n\n$$f(x) = ${f.tex}$$`,
      answer: { kind: "choice", options: opts.options, correct: opts.correct, display: correct },
      answerDisplay: kind === "more" ? "\\text{no horizontal asymptote}" : `y = ${(feat.ha ?? frac(0)).toTex()}`,
      hints: [
        "Compare the degree of the numerator with the degree of the denominator (multiply out the factors to find each degree).",
        "Bottom-heavy: $y = 0$. Equal degrees: ratio of leading coefficients. Top-heavy: no horizontal asymptote.",
        `Here ${rule}.`,
      ],
      solution: [
        { text: `Find each degree: the numerator has degree ${feat.degN} and the denominator has degree ${feat.degD}.` },
        {
          text: `So ${rule}.${kind === "equal" ? ` The leading coefficients are $${nLead.toTex()}$ and $${dLead.toTex()}$.` : ""}`,
          math: kind === "more" ? "\\text{no horizontal asymptote}" : `y = ${(feat.ha ?? frac(0)).toTex()}`,
        },
      ],
      misconceptions: ["end-behavior"],
      params: { orig: fracPlain(f.nf, f.df), kind, ha: feat.ha?.toNumber() ?? null },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; kind: Kind; ha: number | null };
    const f = parseExpression(p.orig, ["x"]);
    const big = [1e7, -1e7].map((x) => evaluate(f, { x }) as number);
    if (p.ha === null) return big.every((v) => Math.abs(v) > 1e3) ? [] : [`expected unbounded, got ${big}`];
    return big.every((v) => Math.abs(v - p.ha!) < 1e-3) ? [] : [`end values ${big} differ from ${p.ha}`];
  },
};

/* ------------------------------------------------------------------ */

export const haValue: QuestionTemplate = {
  id: "u6.horizontal-asymptotes.value",
  skillId: "u6.horizontal-asymptotes",
  title: "Find the horizontal asymptote",
  difficulties: [2, 3, 4, 5],
  formats: ["equation"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const f = search(rng, () => {
      const kind = rng.pick<Kind>(difficulty <= 2 ? ["equal", "equal", "less"] : ["equal", "equal", "equal", "less"]);
      return haFunc(rng, kind, difficulty, {
        maxDeg: difficulty === 2 ? 2 : 3,
        sharedHole: difficulty === 5,
        nonMonic: difficulty >= 4,
        constants: difficulty >= 3,
      });
    });
    const ha = f.ha!;
    const feat = features(f.nf, f.df);
    const ans: AnswerSpec = { kind: "equation", lhs: "y", rhs: ha.toString(), variables: ["y"], display: `y = ${ha.toTex()}` };
    const nLead = factPoly(f.nf).leading();
    const dLead = factPoly(f.df).leading();
    const distractors: Distractor[] = [];
    if (!ha.isZero()) {
      distractors.push({ value: `y = ${dLead.div(nLead).toString()}`, misconception: "end-behavior", feedback: "You inverted the ratio: it is numerator leading coefficient ÷ denominator leading coefficient." });
      distractors.push({ value: "y = 0", misconception: "end-behavior", feedback: "The degrees are equal, so the graph levels off at the ratio of the leading coefficients — not at 0." });
      if (!f.nf.k.div(f.df.k).equals(ha)) {
        distractors.push({
          value: `y = ${f.nf.k.div(f.df.k).toString()}`,
          misconception: "end-behavior",
          feedback: "Use the LEADING COEFFICIENT of each product: multiply the numbers in front of $x$ in every factor, not just the constant out front.",
        });
      }
      distractors.push({ value: `y = ${ha.neg().toString()}`, misconception: "sign-error", feedback: "Check the signs of the leading coefficients." });
    } else {
      distractors.push({ value: `y = ${nLead.div(dLead).toString()}`, misconception: "end-behavior", feedback: "When the denominator's degree is larger, the asymptote is $y = 0$, not the ratio of leading coefficients." });
      distractors.push({ value: "y = 1", misconception: "end-behavior", feedback: "Compare degrees first: the denominator's degree is larger, so $y = 0$." });
    }
    const rawRatio = `\\frac{${nLead.toTex()}}{${dLead.toTex()}}`;
    const leadRatioTex = rawRatio === ha.toTex() ? rawRatio : `${rawRatio} = ${ha.toTex()}`;
    return {
      prompt: `Find the horizontal asymptote of\n\n$$f(x) = ${f.tex}$$\n\nWrite your answer as $y = \\ldots$`,
      answer: ans,
      answerDisplay: `y = ${ha.toTex()}`,
      inputHint: "Type y = a number, like y = 3/2",
      hints: [
        "Compare the degree of the numerator and denominator. If you are given factors, add up the number of $x$'s.",
        ha.isZero() ? "The denominator has the larger degree, so the graph flattens to the $x$-axis." : "Equal degrees: divide the leading coefficient of the numerator by that of the denominator.",
        ha.isZero() ? "The horizontal asymptote is $y = 0$." : `Leading coefficients: top $${nLead.toTex()}$ (product of every leading number), bottom $${dLead.toTex()}$.`,
      ],
      solution: [
        { text: `The numerator has degree ${feat.degN} and the denominator has degree ${feat.degD}.` },
        ha.isZero()
          ? { text: "The denominator's degree is larger, so the horizontal asymptote is the $x$-axis.", math: "y = 0" }
          : { text: "The degrees are equal, so the asymptote is the ratio of the leading coefficients. Multiply out only the leading terms.", math: `y = ${leadRatioTex}` },
        ...(feat.holes.length ? [{ text: "A common factor that cancels (a hole) does not change the end behavior, so it does not change the asymptote." }] : []),
      ],
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["end-behavior"],
      params: { orig: fracPlain(f.nf, f.df), ha: ha.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; ha: number };
    const f = parseExpression(p.orig, ["x"]);
    const big = [1e7, -1e7].map((x) => evaluate(f, { x }) as number);
    return big.every((v) => Math.abs(v - p.ha) < 1e-3) ? [] : [`end values ${big} differ from ${p.ha}`];
  },
};

/* ------------------------------------------------------------------ */

export const haMatch: QuestionTemplate = {
  id: "u6.horizontal-asymptotes.match",
  skillId: "u6.horizontal-asymptotes",
  title: "Match functions to horizontal asymptotes",
  difficulties: [2, 3, 4],
  formats: ["matching"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const mk = (kind: Kind) =>
      search(rng, () => {
        const g = haFunc(rng, kind, difficulty, { maxDeg: 3, nonMonic: difficulty >= 4, constants: difficulty >= 3 });
        return g.ha === null || !g.ha.isZero() || kind !== "equal" ? g : null;
      });
    const eq = search(rng, () => {
      const g = mk("equal");
      return g.ha && !g.ha.isZero() ? g : null;
    });
    const fs = rng.shuffle([
      { id: "f1", f: mk("less"), target: "zero" },
      { id: "f2", f: eq, target: "ratio" },
      { id: "f3", f: mk("more"), target: "none" },
    ]);
    const left: ChoiceOption[] = fs.map((x, i) => ({ id: x.id, label: `$f_{${i + 1}}$` }));
    const ratio = eq.ha!;
    const right: ChoiceOption[] = [
      { id: "zero", label: "$y = 0$" },
      { id: "ratio", label: `$y = ${ratio.toTex()}$` },
      { id: "none", label: "No horizontal asymptote" },
    ];
    const pairs = Object.fromEntries(fs.map((x) => [x.id, x.target]));
    return {
      prompt: `Match each function to its horizontal asymptote.\n\n${fs.map((x, i) => `$$f_{${i + 1}}(x) = ${x.f.tex}$$`).join("\n\n")}`,
      answer: { kind: "match", left, right, pairs, display: fs.map((x, i) => `f_{${i + 1}}: ${x.target === "zero" ? "y = 0" : x.target === "ratio" ? `y = ${ratio.toTex()}` : "\\text{none}"}`).join(",\\ ") },
      answerDisplay: fs.map((x, i) => `f_{${i + 1}} \\to ${x.target === "zero" ? "y = 0" : x.target === "ratio" ? `y = ${ratio.toTex()}` : "\\text{none}"}`).join(",\\ "),
      hints: [
        "For each function, compare the degree of the numerator to the degree of the denominator.",
        "Smaller on top: $y = 0$. Equal: ratio of leading coefficients. Bigger on top: none.",
        "Exactly one function falls into each case.",
      ],
      solution: fs.map((x, i) => {
        const ft = features(x.f.nf, x.f.df);
        return {
          text: `$f_{${i + 1}}$: numerator degree ${ft.degN}, denominator degree ${ft.degD}, so ${x.target === "zero" ? "the asymptote is $y = 0$" : x.target === "ratio" ? `the asymptote is the ratio of leading coefficients, $y = ${ratio.toTex()}$` : "there is no horizontal asymptote"}.`,
        };
      }),
      misconceptions: ["end-behavior"],
      params: { fns: fs.map((x) => ({ orig: fracPlain(x.f.nf, x.f.df), target: x.target })), ratio: ratio.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { fns: { orig: string; target: string }[]; ratio: number };
    const problems: string[] = [];
    for (const fn of p.fns) {
      const f = parseExpression(fn.orig, ["x"]);
      const big = [1e7, -1e7].map((x) => evaluate(f, { x }) as number);
      const want = fn.target === "zero" ? 0 : fn.target === "ratio" ? p.ratio : null;
      const ok = want === null ? big.every((v) => Math.abs(v) > 1e3) : big.every((v) => Math.abs(v - want) < 1e-3);
      if (!ok) problems.push(`${fn.orig} end values ${big} vs ${want}`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* Slant asymptotes                                                     */
/* ------------------------------------------------------------------ */

interface SlantCase {
  N: Poly;
  D: Poly;
  q: Poly;
  R: Poly;
  x0?: number;
}

function slantCase(rng: Rng, level: number): SlantCase {
  const m = rng.nonZero(level >= 3 ? 4 : 3);
  const k = rng.nonZero(6);
  const q = new Poly([k, m]);
  let D: Poly;
  let R: Poly;
  let x0: number | undefined;
  if (level === 2) {
    D = new Poly([-rng.nonZero(6), 1]);
    R = new Poly([rng.nonZero(8)]);
  } else if (level === 3) {
    D = new Poly([rng.nonZero(5), rng.pick([2, 3])]);
    R = new Poly([rng.nonZero(8)]);
  } else if (level === 4) {
    D = new Poly([rng.int(-6, 6) || 2, rng.nonZero(4), 1]);
    R = new Poly([rng.nonZero(6), rng.nonZero(5)]);
  } else {
    x0 = rng.nonZero(5);
    D = new Poly([rng.pick([-9, -4, -1, 1, 2, 5]), rng.nonZero(3), 1]);
    R = new Poly([-x0, 1]).scale(rng.nonZero(4));
  }
  return { N: q.mul(D).add(R), D, q, R, x0 };
}

export const slantEquation: QuestionTemplate = {
  id: "u6.slant-asymptote.equation",
  skillId: "u6.slant-asymptote",
  title: "Find the slant asymptote",
  difficulties: [2, 3, 4, 5],
  formats: ["expression", "numeric"],
  calculator: "none",
  seconds: 200,
  generate({ rng, difficulty }) {
    const c = search(rng, () => {
      const s = slantCase(rng, difficulty);
      if (polyGcd(s.N, s.D).degree() > 0) return null;
      if (s.N.c.some((v) => Math.abs(v.n) > 150 || v.d !== 1)) return null;
      if (s.x0 !== undefined && s.D.evalFrac(s.x0).isZero()) return null;
      return s;
    });
    const { N, D, q, R } = c;
    const ans: AnswerSpec = { kind: "expression", expr: q.toPlain(), variables: ["x"], labels: ["y"], display: `y = ${q.toTex()}` };
    const m = q.coeff(1);
    const k = q.coeff(0);
    const distractors: Distractor[] = [
      { value: new Poly([0, m]).toPlain(), misconception: "end-behavior", feedback: "Division is not finished: after the $x$ term, bring down the next term and keep dividing until the remainder has smaller degree than the divisor." },
      { value: new Poly([k.neg(), m]).toPlain(), misconception: "sign-error", feedback: "Check the sign when you subtract during long division." },
      { value: `${q.toPlain()} + (${R.toPlain()})/(${D.toPlain()})`, misconception: "concept-misread", feedback: "That is the whole function again. The slant asymptote is only the QUOTIENT — the remainder term shrinks to 0 and is dropped." },
    ];
    const nTex = N.toTex();
    const dTex = D.toTex();
    const stepsBase = [
      { text: `The numerator has degree ${N.degree()} and the denominator degree ${D.degree()}: exactly one more, so there is a slant asymptote. Divide.`, math: `\\frac{${nTex}}{${dTex}}` },
      { text: "Polynomial long division gives a quotient and a remainder.", math: `${nTex} = (${q.toTex()})(${dTex}) + ${R.degree() === 0 ? `(${R.toTex()})` : `(${R.toTex()})`}` },
      { text: "Rewrite the function. The remainder term goes to 0 as $x \\to \\pm\\infty$, so the graph approaches the quotient.", math: `f(x) = ${q.toTex()} + \\frac{${R.toTex()}}{${dTex}}` },
    ];
    if (difficulty < 5) {
      return {
        prompt: `Find the slant (oblique) asymptote of\n\n$$f(x) = \\frac{${nTex}}{${dTex}}$$\n\nWrite your answer as $y = mx + b$.`,
        answer: ans,
        answerDisplay: `y = ${q.toTex()}`,
        inputHint: "Type y = mx + b, like y = 2x - 3",
        hints: [
          "The degree of the numerator is one more than the degree of the denominator, so divide the numerator by the denominator.",
          D.degree() === 1 && D.leading().equals(1) ? "Use synthetic division or long division. Only the quotient matters." : "Use polynomial long division (synthetic division only works for $x - a$). Only the quotient matters.",
          `The quotient is $${q.toTex()}$; the remainder is thrown away.`,
        ],
        solution: [...stepsBase, { text: "The slant asymptote is the quotient.", math: `y = ${q.toTex()}` }],
        distractors: safeDistractors(ans, distractors),
        misconceptions: ["end-behavior", "sign-error"],
        params: { n: N.toPlain(), d: D.toPlain(), q: q.toPlain() },
      };
    }
    const x0 = c.x0!;
    const crossAns: AnswerSpec = { kind: "numeric", value: x0, exact: String(x0), display: String(x0), requireExact: true };
    return {
      prompt: `Let\n\n$$f(x) = \\frac{${nTex}}{${dTex}}$$\n\n(a) Find the slant asymptote.\n\n(b) A graph CAN cross its slant asymptote. At what $x$-value does the graph of $f$ cross it?`,
      answer: {
        kind: "composite",
        parts: [
          { id: "slant", label: "(a) Slant asymptote $y = \\ldots$", answer: ans as Exclude<AnswerSpec, { kind: "composite" }>, inputHint: "like y = 2x - 3" },
          { id: "cross", label: "(b) $x$-value where the graph crosses the asymptote", answer: crossAns as Exclude<AnswerSpec, { kind: "composite" }>, inputHint: "a number" },
        ],
        display: `y = ${q.toTex()};\\ x = ${x0}`,
      },
      answerDisplay: `y = ${q.toTex()};\\quad x = ${x0}`,
      hints: [
        "For (a): divide the numerator by the denominator and keep only the quotient.",
        "For (b): the graph meets the asymptote when $f(x) = $ (quotient), that is, when the remainder term $\\frac{R(x)}{D(x)}$ equals 0.",
        `A fraction is 0 when its numerator is 0: solve $${R.toTex()} = 0$.`,
      ],
      solution: [
        ...stepsBase,
        { text: "(a) The slant asymptote is the quotient.", math: `y = ${q.toTex()}` },
        { text: "(b) The graph meets the asymptote when the leftover fraction is 0, i.e. when its numerator is 0.", math: `${R.toTex()} = 0 \\Rightarrow x = ${x0}` },
        { text: "The denominator is not 0 there, so the point exists: the graph really does cross its slant asymptote." },
      ],
      misconceptions: ["end-behavior"],
      params: { n: N.toPlain(), d: D.toPlain(), q: q.toPlain(), x0 },
    };
  },
  verify(q) {
    const p = q.params as { n: string; d: string; q: string; x0?: number };
    const f = parseExpression(`(${p.n})/(${p.d})`, ["x"]);
    const g = parseExpression(p.q, ["x"]);
    const problems: string[] = [];
    for (const x of [1e6, -1e6]) {
      const diff = (evaluate(f, { x }) as number) - (evaluate(g, { x }) as number);
      if (Math.abs(diff) > 1e-3) problems.push(`f - quotient = ${diff} at ${x}`);
    }
    if (p.x0 !== undefined) {
      const diff = (evaluate(f, { x: p.x0 }) as number) - (evaluate(g, { x: p.x0 }) as number);
      if (Math.abs(diff) > 1e-9) problems.push(`graph does not meet the asymptote at x=${p.x0}`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

type FnKind = "slant" | "equal" | "gap2" | "less";

export const slantDecide: QuestionTemplate = {
  id: "u6.slant-asymptote.which-have",
  skillId: "u6.slant-asymptote",
  title: "Which functions have a slant asymptote?",
  difficulties: [1, 2, 3],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const nSlant = rng.int(1, 2);
    const extra: FnKind[] = rng.sample<FnKind>(["equal", "less", "gap2"], 3);
    const kinds = [...Array<FnKind>(nSlant).fill("slant"), "gap2" as FnKind, ...extra].slice(0, 5);
    while (kinds.length < 5) kinds.push("equal");
    const degs: Record<FnKind, [number, number][]> = {
      slant: [[2, 1], [3, 2]],
      equal: [[2, 2], [1, 1], [3, 3]],
      gap2: difficulty === 1 ? [[3, 1]] : [[3, 1], [4, 2]],
      less: [[1, 2], [2, 3]],
    };
    const used = new Set<string>();
    const items = rng.shuffle(kinds).map((kind) => {
      let g: { nf: Fact; df: Fact; tex: string };
      let key = "";
      let guard = 0;
      do {
        const [dN, dD] = rng.pick(degs[kind]);
        const lins = pickLins(rng, dN + dD, { hi: 6 });
        const kN = rng.pick([1, 2, 3, -1]);
        const kD = rng.pick([1, 1, 2]);
        const nf = fact(kN, lins.slice(0, dN));
        const df = fact(kD, lins.slice(dN));
        g = { nf, df, tex: difficulty >= 3 ? fracTex(nf, df) : fracTex(factPoly(nf), factPoly(df)) };
        key = g.tex;
      } while (used.has(key) && guard++ < 50);
      used.add(key);
      return { kind, ...g };
    });
    const ids = "abcde";
    const why: Record<FnKind, { misconception: "end-behavior"; feedback: string }> = {
      slant: { misconception: "end-behavior", feedback: "" },
      equal: { misconception: "end-behavior", feedback: "The degrees are equal, so this function has a HORIZONTAL asymptote, not a slant one." },
      less: { misconception: "end-behavior", feedback: "The denominator has the larger degree, so the asymptote is $y = 0$ (horizontal), not slant." },
      gap2: { misconception: "end-behavior", feedback: "The numerator's degree is TWO more than the denominator's. A slant asymptote needs exactly one more; here the graph grows like a curve, with no line asymptote." },
    };
    const options: ChoiceOption[] = items.map((it, i) => ({
      id: ids[i]!,
      label: `Function ${ids[i]!.toUpperCase()}`,
      ...(it.kind === "slant" ? {} : why[it.kind]),
    }));
    const correct = items.flatMap((it, i) => (it.kind === "slant" ? [ids[i]!] : []));
    return {
      prompt: `Select **all** of the functions whose graphs have a slant (oblique) asymptote.\n\n${items.map((it, i) => `**${ids[i]!.toUpperCase()}.** $f(x) = ${it.tex}$`).join("\n\n")}`,
      answer: { kind: "multi", options, correct, display: `${correct.length}\\text{ function${correct.length > 1 ? "s" : ""}}` },
      answerDisplay: (() => {
        const letters = correct.map((c) => c.toUpperCase());
        const list = letters.length <= 1 ? letters.join("") : `${letters.slice(0, -1).join(", ")} and ${letters[letters.length - 1]}`;
        return `\\text{Option${letters.length > 1 ? "s" : ""} ${list}}`;
      })(),
      hints: [
        "A slant asymptote needs the degree of the numerator to be EXACTLY one more than the degree of the denominator.",
        "Count the degree of each polynomial (the number of $x$ factors when factored, or the highest power when expanded).",
        "Equal degrees → horizontal asymptote. Smaller numerator → $y = 0$. Two or more extra degrees → no line asymptote.",
      ],
      solution: items.map((it, i) => ({
        text: `Option ${ids[i]!.toUpperCase()}: numerator degree ${factPoly(it.nf).degree()}, denominator degree ${factPoly(it.df).degree()} — ${it.kind === "slant" ? "one more, so it HAS a slant asymptote." : it.kind === "gap2" ? "two more, so no slant asymptote." : it.kind === "equal" ? "equal, so a horizontal asymptote." : "smaller, so the asymptote is $y = 0$."}`,
      })),
      misconceptions: ["end-behavior"],
      params: { kinds: items.map((i) => i.kind), degs: items.map((i) => [factPoly(i.nf).degree(), factPoly(i.df).degree()]) },
    };
  },
  verify(q) {
    const p = q.params as { kinds: FnKind[]; degs: [number, number][] };
    if (q.answer.kind !== "multi") return ["expected multi"];
    const want = p.degs.flatMap(([n, d], i) => (n === d + 1 ? ["abcde"[i]!] : []));
    const got = [...q.answer.correct].sort().join("");
    return got === want.sort().join("") ? [] : [`correct ${got} != ${want.join("")}`];
  },
};

void factPlain;
void factTex;
