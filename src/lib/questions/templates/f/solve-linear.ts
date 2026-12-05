/** f.solve-linear — multi-step linear equations, literal equations and word problems. */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import { term } from "@/lib/math/tex";
import type { AnswerSpec, QuestionTemplate } from "../../types";
import { D, P, close, ev, lin, safe } from "../u1/util";
import { itemsPoly, itemsTex, wrongExpansions, type Item } from "./algebra-util";

const S = "f.solve-linear";

const mono = (c: number): Poly => new Poly([0, c]);
const cst = (c: number): Poly => new Poly([c]);

const numericAnswer = (v: Frac): Extract<AnswerSpec, { kind: "numeric" }> => ({ kind: "numeric", value: v.toNumber(), exact: v.toString(), display: v.toTex(), lowestTerms: true, requireExact: true });

const evalItems = (items: { k: number; p: number[] }[], x: number): number => items.reduce((acc, it) => acc + it.k * it.p.reduce((s, c, i) => s + c * x ** i, 0), 0);
const serialize = (items: Item[]) => items.map((it) => ({ k: it.k, p: it.p.c.map((c) => c.toNumber()) }));

/* ------------------------------------------------------------------ */

export const slOneVariable: QuestionTemplate = {
  id: `${S}.multi-step`,
  skillId: S,
  title: "Solve a multi-step linear equation",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    if (difficulty === 4) return fractionShape(rng);
    for (let attempt = 0; attempt < 500; attempt++) {
      let left: Item[];
      let right: Item[] = [];
      let x0: Frac | null = null;
      if (difficulty <= 3) {
        const x = rng.nonZero(9);
        x0 = frac(x);
        if (difficulty === 1) left = [{ k: 1, p: mono(rng.nonZero(7, 2)) }, { k: 1, p: cst(rng.nonZero(12)) }];
        else if (difficulty === 2) left = [{ k: 1, p: mono(rng.nonZero(7, 2)) }, { k: 1, p: cst(rng.nonZero(12)) }];
        else left = [{ k: rng.pick([2, 3, 4, -2, -3]), p: lin(1, rng.nonZero(6)) }, { k: 1, p: cst(rng.nonZero(9)) }];
        if (difficulty >= 2) right = [{ k: 1, p: mono(rng.nonZero(6, 1)) }];
        const diff = itemsPoly(left).evalFrac(x).sub(itemsPoly(right).evalFrac(x));
        if (!diff.isInteger() || Math.abs(diff.toNumber()) > 40) continue;
        if (!diff.isZero()) right = [...right, { k: 1, p: cst(diff.toNumber()) }];
        else continue;
      } else {
        // Level 5: distribution on both sides, fractional answers allowed.
        left = [{ k: rng.pick([2, 3, -2, -4]), p: lin(rng.nonZero(4, 1), rng.nonZero(7)) }, { k: 1, p: cst(rng.nonZero(9)) }];
        right = [{ k: rng.pick([-1, 3, 5, -3]), p: lin(rng.nonZero(3, 1), rng.nonZero(7)) }, { k: 1, p: mono(rng.nonZero(5, 1)) }];
      }
      const E = itemsPoly(left).sub(itemsPoly(right));
      const A = E.coeff(1);
      if (A.isZero()) continue;
      const sol = E.coeff(0).neg().div(A);
      if (!x0) x0 = sol;
      if (!sol.equals(x0)) continue;
      if (difficulty === 5 && (sol.isInteger() || Math.abs(sol.n) > 40 || sol.d > 12)) continue;
      if (sol.isZero()) continue;
      const answer = numericAnswer(sol);
      const lw = wrongExpansions(left);
      const rw = wrongExpansions(right);
      const solveWith = (L: Poly, R: Poly): Frac | null => {
        const e = L.sub(R);
        return e.coeff(1).isZero() ? null : e.coeff(0).neg().div(e.coeff(1));
      };
      const candidates: [Frac | null, "sign-error" | "distribution", string][] = [
        [sol.neg(), "sign-error", "When you move a term across the equals sign (or divide), its sign changes — check each step."],
        [solveWith(lw.signSlip, itemsPoly(right)), "sign-error", "When you distribute a negative, EVERY term inside the parentheses changes sign."],
        [solveWith(lw.firstOnly, rw.firstOnly), "distribution", "Distribute to every term inside the parentheses, not just the first."],
        [solveWith(itemsPoly(left), rw.signSlip), "sign-error", "Check how you distributed on the right side."],
      ];
      const hasParens = [...left, ...right].some((it) => it.p.c.filter((c) => !c.isZero()).length > 1);
      return {
        prompt: `Solve for $x$.\n\n$$${itemsTex(left)} = ${itemsTex(right)}$$${difficulty === 5 ? "\n\nGive your answer as a fraction in lowest terms if it is not a whole number." : ""}`,
        answer,
        answerDisplay: `x = ${sol.toTex()}`,
        inputHint: "A number or fraction, e.g. -3 or 7/2",
        hints: [
          hasParens ? "Distribute first, then combine like terms on each side." : "Get the variable terms on one side and the numbers on the other.",
          "Undo addition/subtraction first, then undo multiplication/division by dividing both sides.",
          "Check by substituting your answer into the original equation.",
        ],
        solution: [
          ...(hasParens ? [{ text: "Distribute and combine like terms on each side.", math: `${itemsPoly(left).toTex()} = ${itemsPoly(right).toTex()}` }] : []),
          { text: "Collect the $x$-terms on one side and the constants on the other.", math: `${term(E.coeff(1), "x", 1, true)} = ${E.coeff(0).neg().toTex()}` },
          { text: "Divide both sides by the coefficient of $x$.", math: `x = ${sol.toTex()}` },
          { text: "Check in the original equation.", math: `\\text{both sides equal } ${itemsPoly(left).evalFrac(sol).toTex()}` },
        ],
        distractors: safe(
          answer,
          candidates.flatMap(([v, m, f]) => (v ? [D(v.toString(), m, f)] : [])),
        ),
        misconceptions: ["sign-error", "distribution"],
        params: { shape: "items", left: serialize(left), right: serialize(right), sol: sol.toNumber() },
      };
    }
    throw new Error("slOneVariable: no parameters");
  },
  verify(q) {
    const p = q.params as { shape: string; left?: { k: number; p: number[] }[]; right?: { k: number; p: number[] }[]; a?: number; b?: number; r?: number; s?: number; c?: number; d?: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const x = q.answer.value;
    if (p.shape === "frac1") return close((p.a! * x + p.b!) / p.r!, p.s!) ? [] : ["fails frac equation"];
    if (p.shape === "frac2") return close(x / p.a! + x / p.b!, p.c!) ? [] : ["fails frac equation"];
    return close(evalItems(p.left!, x), evalItems(p.right!, x)) ? [] : ["both sides differ at the answer"];
  },
};

function fractionShape(rng: Rng): ReturnType<NonNullable<QuestionTemplate["generate"]>> {
  if (rng.chance(0.5)) {
    const a = rng.pick([2, 3, 4, 5, -2, -3]);
    const b = rng.nonZero(9);
    const r = rng.int(2, 6);
    const s = rng.nonZero(8);
    const x = frac(s * r - b, a);
    const answer = numericAnswer(x);
    const wrongNoMult = frac(s - b, a);
    return {
      prompt: `Solve for $x$.\n\n$$\\frac{${a === 1 ? "" : a}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}}{${r}} = ${s}$$\n\nGive your answer as a fraction in lowest terms if it is not a whole number.`,
      answer,
      answerDisplay: `x = ${x.toTex()}`,
      inputHint: "A number or fraction, e.g. -3 or 7/2",
      hints: ["Clear the fraction first: multiply BOTH sides by the denominator.", `Multiplying both sides by ${r} gives $${a}x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${s * r}$.`],
      solution: [
        { text: `Multiply both sides by ${r} to clear the denominator.`, math: `${a}x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${s * r}` },
        { text: `Undo the ${b < 0 ? "subtraction" : "addition"}.`, math: `${a}x = ${s * r - b}` },
        { text: `Divide by ${a}.`, math: `x = ${x.toTex()}` },
      ],
      distractors: safe(answer, [
        D(wrongNoMult.toString(), "fraction-arithmetic", "Multiply EVERY term on both sides by the denominator, including the right-hand side."),
        D(x.neg().toString(), "sign-error", "Check the sign of the constant when you move it across the equals sign."),
        D(frac(s * r + b, a).toString(), "sign-error", "Undo adding $b$ by SUBTRACTING $b$ from both sides."),
      ]),
      misconceptions: ["fraction-arithmetic", "sign-error"],
      params: { shape: "frac1", a, b, r, s },
    };
  }
  const a = rng.int(2, 6);
  let b = rng.int(2, 6);
  while (b === a) b = rng.int(2, 6);
  const c = rng.int(2, 9);
  const x = frac(c * a * b, a + b);
  const answer = numericAnswer(x);
  return {
    prompt: `Solve for $x$.\n\n$$\\frac{x}{${a}} + \\frac{x}{${b}} = ${c}$$\n\nGive your answer as a fraction in lowest terms if it is not a whole number.`,
    answer,
    answerDisplay: `x = ${x.toTex()}`,
    inputHint: "A number or fraction, e.g. 12 or 7/2",
    hints: [`Multiply both sides by the common denominator, ${a * b}.`, `That gives $${b}x + ${a}x = ${c * a * b}$.`],
    solution: [
      { text: `Multiply every term by ${a * b} to clear the fractions.`, math: `${b}x + ${a}x = ${c * a * b}` },
      { text: "Combine like terms.", math: `${a + b}x = ${c * a * b}` },
      { text: `Divide by ${a + b}.`, math: `x = ${x.toTex()}` },
    ],
    distractors: safe(answer, [
      D(frac(c, 2).toString(), "fraction-arithmetic", "You cannot add the denominators: clear the fractions with the common denominator first."),
      D(frac(c * a * b, a * b + 1).toString(), "fraction-arithmetic", "Combine $\\frac{x}{a} + \\frac{x}{b}$ using a common denominator: it equals $\\frac{(a+b)x}{ab}$."),
      D(frac(c * (a + b), a * b).toString(), "inverse-procedure", "Undo the division by MULTIPLYING, not dividing."),
    ]),
    misconceptions: ["fraction-arithmetic"],
    params: { shape: "frac2", a, b, c },
  };
}

/* ------------------------------------------------------------------ */
/* Literal equations                                                   */
/* ------------------------------------------------------------------ */

interface Literal {
  roles: string[];
  /** The letters a textbook would use, in the order of `roles`. */
  letters: string[];
  target: string;
  eq: (n: Record<string, string>) => string;
  ans: (n: Record<string, string>) => { plain: string; tex: string };
  steps: (n: Record<string, string>) => { text: string; math: string }[];
  resid: (v: Record<string, number>) => number;
  /** Typical wrong answers (plain text) with the misconception they reveal. */
  wrongs: (n: Record<string, string>) => { plain: string; m: "sign-error" | "order-of-operations" | "inverse-procedure" | "fraction-arithmetic"; fb: string }[];
}

const LITERALS: Record<string, Literal> = {
  slope: {
    roles: ["y", "m", "x", "b"],
    letters: ["y", "m", "x", "b"],
    target: "x",
    eq: (n) => `${n.y} = ${n.m}${n.x} + ${n.b}`,
    ans: (n) => ({ plain: `(${n.y}-${n.b})/${n.m}`, tex: `\\dfrac{${n.y} - ${n.b}}{${n.m}}` }),
    steps: (n) => [
      { text: `Subtract $${n.b}$ from both sides.`, math: `${n.y} - ${n.b} = ${n.m}${n.x}` },
      { text: `Divide both sides by $${n.m}$.`, math: `${n.x} = \\dfrac{${n.y} - ${n.b}}{${n.m}}` },
    ],
    resid: (v) => v.y - (v.m * v.x + v.b),
    wrongs: (n) => [
      { plain: `(${n.y}+${n.b})/${n.m}`, m: "sign-error", fb: "Undo adding $b$ by SUBTRACTING it from both sides." },
      { plain: `${n.y}-${n.b}/${n.m}`, m: "order-of-operations", fb: "Divide the WHOLE right side by the coefficient, not just the last term." },
    ],
  },
  standard: {
    roles: ["a", "x", "b", "y", "c"],
    letters: ["a", "x", "b", "y", "c"],
    target: "y",
    eq: (n) => `${n.a}${n.x} + ${n.b}${n.y} = ${n.c}`,
    ans: (n) => ({ plain: `(${n.c}-${n.a}*${n.x})/${n.b}`, tex: `\\dfrac{${n.c} - ${n.a}${n.x}}{${n.b}}` }),
    steps: (n) => [
      { text: `Subtract $${n.a}${n.x}$ from both sides.`, math: `${n.b}${n.y} = ${n.c} - ${n.a}${n.x}` },
      { text: `Divide both sides by $${n.b}$.`, math: `${n.y} = \\dfrac{${n.c} - ${n.a}${n.x}}{${n.b}}` },
    ],
    resid: (v) => v.a * v.x + v.b * v.y - v.c,
    wrongs: (n) => [
      { plain: `${n.c}-${n.a}*${n.x}/${n.b}`, m: "order-of-operations", fb: "Divide EVERY term on the right side by the coefficient of the variable." },
      { plain: `(${n.c}+${n.a}*${n.x})/${n.b}`, m: "sign-error", fb: "Moving a term across the equals sign changes its sign." },
    ],
  },
  perimeter: {
    roles: ["p", "l", "w"],
    letters: ["p", "l", "w"],
    target: "w",
    eq: (n) => `${n.p} = 2${n.l} + 2${n.w}`,
    ans: (n) => ({ plain: `${n.p}/2-${n.l}`, tex: `\\dfrac{${n.p}}{2} - ${n.l}` }),
    steps: (n) => [
      { text: `Subtract $2${n.l}$ from both sides.`, math: `${n.p} - 2${n.l} = 2${n.w}` },
      { text: "Divide EVERY term on the left by 2.", math: `${n.w} = \\dfrac{${n.p} - 2${n.l}}{2} = \\dfrac{${n.p}}{2} - ${n.l}` },
    ],
    resid: (v) => v.p - (2 * v.l + 2 * v.w),
    wrongs: (n) => [
      { plain: `${n.p}/2+${n.l}`, m: "sign-error", fb: "Subtract $2l$ (or $l$ after halving) — don't add it." },
      { plain: `(${n.p}-${n.l})/2`, m: "order-of-operations", fb: "First subtract the whole term $2l$, then divide by 2." },
    ],
  },
  volume: {
    roles: ["v", "l", "w", "h"],
    letters: ["v", "l", "w", "h"],
    target: "h",
    eq: (n) => `${n.v} = ${n.l}${n.w}${n.h}`,
    ans: (n) => ({ plain: `${n.v}/(${n.l}*${n.w})`, tex: `\\dfrac{${n.v}}{${n.l}${n.w}}` }),
    steps: (n) => [
      { text: `$${n.h}$ is multiplied by $${n.l}${n.w}$, so divide both sides by $${n.l}${n.w}$.`, math: `\\dfrac{${n.v}}{${n.l}${n.w}} = ${n.h}` },
      { text: "Write the variable you solved for on the left.", math: `${n.h} = \\dfrac{${n.v}}{${n.l}${n.w}}` },
    ],
    resid: (v) => v.v - v.l * v.w * v.h,
    wrongs: (n) => [
      { plain: `${n.v}/${n.l}*${n.w}`, m: "order-of-operations", fb: "Divide by the PRODUCT $lw$: use parentheses around both letters in the denominator." },
      { plain: `${n.v}-${n.l}*${n.w}`, m: "inverse-procedure", fb: "To undo multiplication, DIVIDE; subtraction does not undo a product." },
    ],
  },
  distance: {
    roles: ["d", "r", "t"],
    letters: ["d", "r", "t"],
    target: "r",
    eq: (n) => `${n.d} = ${n.r}${n.t}`,
    ans: (n) => ({ plain: `${n.d}/${n.t}`, tex: `\\dfrac{${n.d}}{${n.t}}` }),
    steps: (n) => [
      { text: `Divide both sides by $${n.t}$.`, math: `\\dfrac{${n.d}}{${n.t}} = ${n.r}` },
      { text: "Write the variable you solved for on the left.", math: `${n.r} = \\dfrac{${n.d}}{${n.t}}` },
    ],
    resid: (v) => v.d - v.r * v.t,
    wrongs: (n) => [
      { plain: `${n.d}*${n.t}`, m: "inverse-procedure", fb: "To undo multiplication by the other letter, DIVIDE both sides by it." },
      { plain: `${n.t}/${n.d}`, m: "inverse-procedure", fb: "The variable you solve for is on top: dividing both sides gives (the product) / (the other letter)." },
    ],
  },
  trapezoid: {
    roles: ["a", "b", "c", "h"],
    letters: ["a", "b", "c", "h"],
    target: "b",
    eq: (n) => `${n.a} = \\dfrac{1}{2}(${n.b} + ${n.c})${n.h}`,
    ans: (n) => ({ plain: `2*${n.a}/${n.h}-${n.c}`, tex: `\\dfrac{2${n.a}}{${n.h}} - ${n.c}` }),
    steps: (n) => [
      { text: "Multiply both sides by 2 to clear the fraction.", math: `2${n.a} = (${n.b} + ${n.c})${n.h}` },
      { text: `Divide both sides by $${n.h}$.`, math: `\\dfrac{2${n.a}}{${n.h}} = ${n.b} + ${n.c}` },
      { text: `Subtract $${n.c}$ from both sides.`, math: `${n.b} = \\dfrac{2${n.a}}{${n.h}} - ${n.c}` },
    ],
    resid: (v) => v.a - 0.5 * (v.b + v.c) * v.h,
    wrongs: (n) => [
      { plain: `2*${n.a}/${n.h}+${n.c}`, m: "sign-error", fb: "Undo adding $c$ by SUBTRACTING it." },
      { plain: `${n.a}/${n.h}-${n.c}`, m: "fraction-arithmetic", fb: "Multiply both sides by 2 to clear the $\\frac12$ — don't skip it." },
    ],
  },
  fahrenheit: {
    roles: ["f", "c"],
    letters: ["f", "c"],
    target: "c",
    eq: (n) => `${n.f} = \\dfrac{9}{5}${n.c} + 32`,
    ans: (n) => ({ plain: `5*(${n.f}-32)/9`, tex: `\\dfrac{5}{9}\\left(${n.f} - 32\\right)` }),
    steps: (n) => [
      { text: "Subtract 32 from both sides.", math: `${n.f} - 32 = \\dfrac{9}{5}${n.c}` },
      { text: "Multiply both sides by the reciprocal, $\\frac{5}{9}$.", math: `${n.c} = \\dfrac{5}{9}\\left(${n.f} - 32\\right)` },
    ],
    resid: (v) => v.f - (1.8 * v.c + 32),
    wrongs: (n) => [
      { plain: `5*${n.f}/9-32`, m: "order-of-operations", fb: "Subtract 32 FIRST, then multiply by $\\frac59$ — the 32 is not multiplied by anything yet." },
      { plain: `9*(${n.f}-32)/5`, m: "inverse-procedure", fb: "To undo multiplying by $\\frac95$, multiply by the reciprocal $\\frac59$." },
    ],
  },
  sum: {
    roles: ["s", "a", "r"],
    letters: ["s", "a", "r"],
    target: "r",
    eq: (n) => `${n.s} = \\dfrac{${n.a}}{1 - ${n.r}}`,
    ans: (n) => ({ plain: `1-${n.a}/${n.s}`, tex: `1 - \\dfrac{${n.a}}{${n.s}}` }),
    steps: (n) => [
      { text: `Multiply both sides by $(1 - ${n.r})$.`, math: `${n.s}(1 - ${n.r}) = ${n.a}` },
      { text: `Divide by $${n.s}$.`, math: `1 - ${n.r} = \\dfrac{${n.a}}{${n.s}}` },
      { text: `Subtract 1 and multiply by $-1$ (or move $${n.r}$ across).`, math: `${n.r} = 1 - \\dfrac{${n.a}}{${n.s}}` },
    ],
    resid: (v) => v.s - v.a / (1 - v.r),
    wrongs: (n) => [
      { plain: `${n.a}/${n.s}-1`, m: "sign-error", fb: "$1 - r = \\frac{a}{s}$, so $r = 1 - \\frac{a}{s}$; careful with the sign of $r$." },
      { plain: `1-${n.s}/${n.a}`, m: "inverse-procedure", fb: "Multiply by $(1 - r)$ and divide by $s$ — the fraction is $\\frac{a}{s}$, not $\\frac{s}{a}$." },
    ],
  },
};

// Letters avoid "e" and "i" (reserved constants in the parser).
const NAME_SETS = [
  ["y", "m", "x", "b", "c"],
  ["d", "r", "t", "k", "n"],
  ["h", "p", "q", "s", "w"],
];

export const slLiteral: QuestionTemplate = {
  id: `${S}.literal-equations`,
  skillId: S,
  title: "Solve a literal equation for a variable",
  difficulties: [3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const pool = difficulty === 3 ? ["slope", "standard", "perimeter", "volume", "distance"] : ["trapezoid", "fahrenheit", "sum", "standard", "perimeter"];
    const key = rng.pick(pool);
    const lit = LITERALS[key]!;
    const letters = rng.chance(0.5) ? lit.letters : rng.pick(NAME_SETS);
    const used = new Set<string>();
    const names: Record<string, string> = {};
    lit.roles.forEach((role, i) => {
      let l = letters[i % letters.length]!;
      if (used.has(l)) l = "zqjuvgo"[i]!;
      used.add(l);
      names[role] = l;
    });
    // Numeric variant for the standard-form template at the lower level.
    if (key === "standard" && rng.chance(0.6)) {
      const A = rng.nonZero(7, 2);
      const B = rng.nonZero(6, 2);
      const C = rng.nonZero(15);
      const aTex = A === 1 ? "" : A === -1 ? "-" : A;
      const answer: AnswerSpec = { kind: "expression", expr: `(${C}-${P(A)}*x)/${P(B)}`, variables: ["x"], labels: ["y"], sample: { min: 1, max: 6 } };
      return {
        prompt: `Solve $${term(A, "x", 1, true)}${term(B, "y", 1, false)} = ${C}$ for $y$.`,
        answer,
        answerDisplay: `y = \\dfrac{${C} ${A < 0 ? "+" : "-"} ${Math.abs(A) === 1 ? "" : Math.abs(A)}x}{${B}}`,
        inputHint: "An expression in x, like (12 - 3x)/2",
        hints: ["Get the $y$-term alone: subtract the $x$-term from both sides.", "Then divide EVERY term on the other side by the coefficient of $y$."],
        solution: [
          { text: `Subtract $${aTex}x$ from both sides.`, math: `${B}y = ${C} ${A < 0 ? "+" : "-"} ${Math.abs(A) === 1 ? "" : Math.abs(A)}x` },
          { text: `Divide both sides by ${B}.`, math: `y = \\dfrac{${C} ${A < 0 ? "+" : "-"} ${Math.abs(A) === 1 ? "" : Math.abs(A)}x}{${B}}` },
        ],
        distractors: safe(answer, [
          D(`${C}-${P(A)}*x/${P(B)}`, "order-of-operations", "Divide the WHOLE right side by the coefficient, not just the last term."),
          D(`(${C}+${P(A)}*x)/${P(B)}`, "sign-error", "Moving the $x$-term across the equals sign changes its sign."),
        ]),
        misconceptions: ["order-of-operations", "sign-error"],
        params: { key: "numeric", A, B, C },
      };
    }
    const ans = lit.ans(names);
    const targetName = names[lit.target]!;
    const others = lit.roles.filter((r) => r !== lit.target).map((r) => names[r]!);
    const answer: AnswerSpec = { kind: "expression", expr: ans.plain, variables: others, sample: { min: 1, max: 6 } };
    return {
      prompt: `Solve $${lit.eq(names)}$ for $${targetName}$.`,
      answer,
      answerDisplay: `${targetName} = ${ans.tex}`,
      inputHint: `An expression in ${others.join(", ")}`,
      hints: [`Treat the other letters like numbers. Your goal is to get $${targetName}$ alone on one side.`, "Undo operations in reverse order, doing the same thing to BOTH sides — and to every term."],
      solution: [...lit.steps(names), { text: "Final answer.", math: `${targetName} = ${ans.tex}` }],
      distractors: safe(answer, lit.wrongs(names).map((w) => D(w.plain, w.m, w.fb))),
      misconceptions: ["order-of-operations", "sign-error"],
      params: { key, names, target: lit.target },
    };
  },
  verify(q) {
    const p = q.params as { key: string; names?: Record<string, string>; target?: string; A?: number; B?: number; C?: number };
    if (q.answer.kind !== "expression") return ["not expression"];
    if (p.key === "numeric") {
      const out: string[] = [];
      for (const x of [1.5, 3, 5.25]) {
        const y = ev(q.answer.expr, { x });
        if (!close(p.A! * x + p.B! * y, p.C!)) out.push("equation fails");
      }
      return out;
    }
    const lit = LITERALS[p.key]!;
    const names = p.names!;
    const out: string[] = [];
    for (const seed of [1, 2, 3]) {
      const v: Record<string, number> = {};
      const letterVals: Record<string, number> = {};
      lit.roles.filter((r) => r !== lit.target).forEach((r, i) => {
        v[r] = 1.5 + seed + i * 0.75;
        letterVals[names[r]!] = v[r]!;
      });
      const t = ev(q.answer.expr, letterVals);
      v[lit.target] = t;
      if (!close(lit.resid(v), 0, 1e-8)) out.push("original equation fails");
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const slWord: QuestionTemplate = {
  id: `${S}.word-equations`,
  skillId: S,
  title: "Write and solve a linear equation",
  difficulties: [2, 3, 4],
  formats: ["word-problem", "numeric"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const kind = difficulty === 2 ? "number" : difficulty === 3 ? rng.pick(["consecutive", "number"]) : rng.pick(["rectangle", "consecutive-even"]);
    if (kind === "number") {
      const x0 = rng.nonZero(9);
      const a = rng.int(4, 6);
      const c = rng.int(2, a - 1);
      let b = rng.nonZero(9);
      let d = a * x0 + b - c * x0;
      if (d === 0) {
        b = b === -1 ? 2 : b + 1;
        d = a * x0 + b - c * x0;
      }
      const ordinal = (n: number) => ["", "one", "two", "three", "four", "five", "six"][n]!;
      const phrase = (k: number, v: number) => `${ordinal(k)} times the number, ${v < 0 ? `decreased by ${-v}` : `increased by ${v}`}`;
      const answer: AnswerSpec = { kind: "numeric", value: x0, exact: `${x0}` };
      return {
        prompt: `${cap(phrase(a, b))}, is equal to ${phrase(c, d)}. Find the number.`,
        answer,
        answerDisplay: `${x0}`,
        hints: ["Let $x$ be the number and translate each phrase into algebra.", `The equation is $${a}x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${c}x ${d < 0 ? "-" : "+"} ${Math.abs(d)}$.`],
        solution: [
          { text: "Translate the sentence into an equation.", math: `${a}x ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${c}x ${d < 0 ? "-" : "+"} ${Math.abs(d)}` },
          { text: "Collect the $x$-terms on one side and the constants on the other.", math: `${term(a - c, "x", 1, true)} = ${d - b}` },
          { text: "Divide.", math: `x = ${x0}` },
        ],
        distractors: safe(answer, [
          D(`${-x0}`, "sign-error", "Check the signs when you move terms across the equals sign."),
          D(`${frac(d - b, a + c).toString()}`, "sign-error", "Subtract the $x$-term from both sides (change its sign), don't add it."),
        ]),
        misconceptions: ["sign-error"],
        params: { kind, a, b, c, d, x0 },
      };
    }
    if (kind === "consecutive" || kind === "consecutive-even") {
      const step = kind === "consecutive" ? 1 : 2;
      const n0 = kind === "consecutive" ? rng.int(5, 40) : rng.int(3, 20) * 2;
      const cnt = rng.pick([3, 4]);
      const sum = Array.from({ length: cnt }, (_, i) => n0 + i * step).reduce((a, b) => a + b, 0);
      const askLargest = rng.chance(0.5);
      const ans = askLargest ? n0 + (cnt - 1) * step : n0;
      const answer: AnswerSpec = { kind: "numeric", value: ans, exact: `${ans}` };
      const word = kind === "consecutive" ? "consecutive integers" : "consecutive even integers";
      return {
        prompt: `The sum of ${cnt === 3 ? "three" : "four"} ${word} is ${sum}. Find the ${askLargest ? "largest" : "smallest"} of them.`,
        answer,
        answerDisplay: `${ans}`,
        hints: [`Let $n$ be the smallest. The others are $${Array.from({ length: cnt - 1 }, (_, i) => `n + ${(i + 1) * step}`).join("$, $")}$.`, "Add them, set the sum equal to the total, and solve for $n$."],
        solution: [
          { text: "Write each number in terms of the smallest, $n$, and add.", math: `n + ${Array.from({ length: cnt - 1 }, (_, i) => `(n + ${(i + 1) * step})`).join(" + ")} = ${sum}` },
          { text: "Combine like terms and solve.", math: `${cnt}n + ${Array.from({ length: cnt }, (_, i) => i * step).reduce((a, b) => a + b, 0)} = ${sum} \\;\\Rightarrow\\; n = ${n0}` },
          { text: askLargest ? `The largest is $n + ${(cnt - 1) * step}$.` : "The smallest is $n$.", math: `${ans}` },
        ],
        distractors: safe(answer, [D(`${askLargest ? n0 : n0 + (cnt - 1) * step}`, "concept-misread", `You found the ${askLargest ? "smallest" : "largest"}. Re-read which one is asked for.`), D(`${Math.round(sum / cnt)}`, "concept-misread", "That is the average (the middle value), not the one asked for.")]),
        misconceptions: ["concept-misread"],
        params: { kind, n0, cnt, step, sum, ans, askLargest },
      };
    }
    // rectangle
    const w = rng.int(3, 14);
    const k = rng.int(1, 8);
    const l = 2 * w + k;
    const per = 2 * (w + l);
    const askL = rng.chance(0.4);
    const ans = askL ? l : w;
    const answer: AnswerSpec = { kind: "numeric", value: ans, exact: `${ans}` };
    return {
      prompt: `The length of a rectangle is ${k} meters more than twice its width. The perimeter is ${per} meters. Find the ${askL ? "length" : "width"} of the rectangle, in meters.`,
      answer,
      answerDisplay: `${ans}`,
      hints: ["Let $w$ be the width. Then the length is $2w + " + k + "$.", `Perimeter $= 2(\\text{length} + \\text{width})$, so $2\\bigl((2w + ${k}) + w\\bigr) = ${per}$.`],
      solution: [
        { text: "Write the length in terms of the width and use the perimeter formula.", math: `2\\bigl((2w + ${k}) + w\\bigr) = ${per}` },
        { text: "Distribute and combine like terms.", math: `6w + ${2 * k} = ${per}` },
        { text: "Solve for $w$.", math: `w = ${w}` },
        { text: askL ? `The length is $2(${w}) + ${k}$.` : "The width is the value of $w$.", math: `${ans}` },
      ],
      distractors: safe(answer, [D(`${askL ? w : l}`, "concept-misread", `You found the ${askL ? "width" : "length"}. Re-read which dimension is asked for.`), D(`${(per - k) / 4}`, "distribution", "Perimeter counts BOTH lengths and BOTH widths: $P = 2(l + w)$, then distribute the 2.")]),
      misconceptions: ["concept-misread", "distribution"],
      params: { kind, w, k, l, per, ans },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; a?: number; b?: number; c?: number; d?: number; x0?: number; n0?: number; cnt?: number; step?: number; sum?: number; w?: number; k?: number; per?: number; ans: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    if (p.kind === "number") return p.a! * q.answer.value + p.b! === p.c! * q.answer.value + p.d! ? [] : ["equation fails"];
    if (p.kind === "consecutive" || p.kind === "consecutive-even") {
      const q2 = q.params as { n0: number; cnt: number; step: number; sum: number; askLargest: boolean };
      const smallest = q2.askLargest ? q.answer.value - (q2.cnt - 1) * q2.step : q.answer.value;
      const total = Array.from({ length: q2.cnt }, (_, i) => smallest + i * q2.step).reduce((a, b) => a + b, 0);
      return total === q2.sum ? [] : ["consecutive numbers do not add to the sum"];
    }
    if (p.kind === "rectangle") {
      const w = p.ans === p.w ? p.w! : (p.ans - p.k!) / 2;
      return 2 * (w + 2 * w + p.k!) === p.per! ? [] : ["perimeter fails"];
    }
    return [];
  },
};

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export const SOLVE_LINEAR = [slOneVariable, slLiteral, slWord];
