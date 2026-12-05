/**
 * u6.solve-rational and u6.extraneous-rational — multiply by the LCD, solve the
 * resulting polynomial equation, then check every candidate against the
 * restrictions of the ORIGINAL denominators.
 */
import { Frac, frac, gcd } from "@/lib/math/frac";
import { Poly, rationalRoots } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import type { Distractor, Question, QuestionTemplate, SolutionStep } from "../../types";
import { evaluate, parseExpression } from "../../validate/parse";
import { type Shown as ETerm, exprPlain, exprTex } from "./addsub";
import {
  type Fact,
  fact,
  factPoly,
  factTex,
  lcdOf,
  lin,
  linRoot,
  makeChoice,
  multiplier,
  safeDistractors,
  search,
  setSpec,
  uniqSorted,
  valsPlain,
  valsTex,
} from "./_kit";

/* ------------------------------------------------------------------ */
/* Equation engine                                                      */
/* ------------------------------------------------------------------ */

interface Eq {
  lhs: ETerm[];
  rhs: ETerm[];
}

const X: Fact = fact(1, [{ a: 1, b: 0 }]);
const ONE: Fact = fact(1, []);
/** The factor (x + a). */
const xp = (a: number): Fact => fact(1, [lin(-a)]);
const T = (sign: 1 | -1, n: number | Poly, d: Fact): ETerm => ({ sign, n: n instanceof Poly ? n : new Poly([n]), d });

function clearEq(eq: Eq, skipConst = false): { lcd: Fact; poly: Poly } {
  const all = [...eq.lhs, ...eq.rhs];
  const lcd = lcdOf(all.map((t) => t.d));
  const part = (ts: ETerm[]): Poly =>
    ts.reduce((acc, t) => {
      const m = skipConst && t.d.fs.length === 0 && t.d.k.equals(1) ? new Poly([1]) : factPoly(multiplier(lcd, t.d));
      return acc.add(t.n.mul(m).scale(t.sign));
    }, new Poly([0]));
  return { lcd, poly: part(eq.lhs).sub(part(eq.rhs)) };
}

interface Solved {
  lcd: Fact;
  poly: Poly;
  roots: Frac[];
  full: boolean;
  valid: Frac[];
  extraneous: Frac[];
  excluded: Frac[];
}

function solveEq(eq: Eq): Solved {
  const { lcd, poly } = clearEq(eq);
  const excluded = uniqSorted(lcd.fs.map(linRoot));
  if (poly.isZero() || poly.degree() < 1) return { lcd, poly, roots: [], full: false, valid: [], extraneous: [], excluded };
  const all = rationalRoots(poly);
  const roots = uniqSorted(all);
  const valid = roots.filter((r) => !excluded.some((e) => e.equals(r)));
  const extraneous = roots.filter((r) => excluded.some((e) => e.equals(r)));
  return { lcd, poly, roots, full: all.length === poly.degree(), valid, extraneous, excluded };
}

const eqTex = (eq: Eq): string => `${exprTex(eq.lhs)} = ${exprTex(eq.rhs)}`;
const eqPlain = (eq: Eq): { l: string; r: string } => ({ l: exprPlain(eq.lhs), r: exprPlain(eq.rhs) });

function solveSteps(eq: Eq, s: Solved, mode: "solve" | "check"): SolutionStep[] {
  const steps: SolutionStep[] = [];
  steps.push({
    text: "Find the excluded values: set every denominator equal to zero (use the original denominators).",
    math: `x \\ne ${valsTex(s.excluded)}`,
  });
  steps.push({
    text: `Multiply EVERY term on both sides by the LCD, $${factTex(s.lcd)}$. Each denominator cancels.`,
    math: `${s.poly.toTex()} = 0`,
  });
  const factored = s.full
    ? s.roots.map((r) => `x = ${r.toTex()}`).join(",\\quad ")
    : "";
  steps.push({ text: "Solve the resulting polynomial equation (factor, or use the quadratic formula).", math: factored || `${s.poly.toTex()} = 0` });
  if (s.extraneous.length) {
    steps.push({
      text: `Check each candidate against the excluded values: $x = ${valsTex(s.extraneous)}$ makes an original denominator zero, so it is EXTRANEOUS and must be rejected.`,
      math: s.valid.length ? `x = ${valsTex(s.valid)}` : "\\text{no solution}",
    });
  } else if (s.valid.length > 1) {
    steps.push({
      text: mode === "check" ? "Check the candidates against the excluded values; neither is excluded, so both are valid." : "Neither candidate is an excluded value, so both work.",
      math: `x = ${valsTex(s.valid)}`,
    });
  } else {
    steps.push({ text: "The candidate is not an excluded value, so it is a valid solution.", math: `x = ${valsTex(s.valid)}` });
  }
  void eq;
  return steps;
}

/** Independent check: scan rational x, evaluate both sides numerically, compare with the answer. */
function scanSolutions(l: string, r: string): number[] {
  const lp = parseExpression(l, ["x"]);
  const rp = parseExpression(r, ["x"]);
  const out = new Set<number>();
  for (const d of [1, 2, 3, 4, 6]) {
    for (let n = -20 * d; n <= 20 * d; n++) {
      const x = n / d;
      const a = evaluate(lp, { x });
      const b = evaluate(rp, { x });
      if (typeof a !== "number" || typeof b !== "number" || !Number.isFinite(a) || !Number.isFinite(b)) continue;
      if (Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a))) out.add(Math.round(x * 1e9) / 1e9);
    }
  }
  return [...out].sort((p, q) => p - q);
}

function verifyEq(q: Question, expectedValid: number[], extraneous: number[]): string[] {
  const p = q.params as { l: string; r: string };
  const problems: string[] = [];
  const found = scanSolutions(p.l, p.r);
  const want = [...expectedValid].sort((a, b) => a - b).map((v) => Math.round(v * 1e9) / 1e9);
  if (found.length !== want.length || found.some((v, i) => Math.abs(v - want[i]!) > 1e-6)) {
    problems.push(`numeric scan found ${found.join(",")} but the answer says ${want.join(",")}`);
  }
  const lp = parseExpression(p.l, ["x"]);
  for (const e of extraneous) {
    const v = evaluate(lp, { x: e });
    const rr = evaluate(parseExpression(p.r, ["x"]), { x: e });
    if (typeof v === "number" && typeof rr === "number" && Number.isFinite(v) && Number.isFinite(rr)) {
      problems.push(`x=${e} should be undefined in the original equation`);
    }
  }
  return problems;
}

function eqParams(eq: Eq, extra: Record<string, unknown> = {}): Record<string, unknown> {
  const { l, r } = eqPlain(eq);
  return { l, r, ...extra };
}

/* ------------------------------------------------------------------ */
/* Linear equations                                                     */
/* ------------------------------------------------------------------ */

type LinearForm = (rng: Rng, level: number) => Eq | null;
const nz = (rng: Rng, m: number) => rng.nonZero(m);

const formA: LinearForm = (rng) => {
  const c1 = nz(rng, 6);
  const k = nz(rng, 4);
  const x0 = nz(rng, 8);
  const c2 = c1 + k * x0;
  if (c2 === 0 || c2 === c1) return null;
  return { lhs: [T(1, c1, X), T(1, k, ONE)], rhs: [T(1, c2, X)] };
};
const formB: LinearForm = (rng, level) => {
  const a = nz(rng, 7);
  const b = nz(rng, 7);
  if (a === b) return null;
  const nonMonic = level >= 4 ? rng.pick([2, 3]) : 1;
  const dA = nonMonic === 1 ? xp(a) : fact(1, [{ a: nonMonic, b: a }]);
  return { lhs: [T(1, nz(rng, 7), dA)], rhs: [T(1, nz(rng, 7), xp(b))] };
};
const formC: LinearForm = (rng) => {
  const a = nz(rng, 7);
  const m = rng.pick([2, 3, 4, 5, 6]);
  const q = rng.nonZero(7);
  if (gcd(Math.abs(q), m) !== 1) return null;
  return { lhs: [T(1, nz(rng, 7), xp(a)), T(1, q, fact(m, []))], rhs: [T(1, nz(rng, 7), xp(a))] };
};
const formD: LinearForm = (rng) => {
  const a = nz(rng, 6);
  const b = nz(rng, 6);
  if (a === b) return null;
  return {
    lhs: [T(1, nz(rng, 5), xp(a)), T(rng.sign(), nz(rng, 5), xp(b))],
    rhs: [T(1, nz(rng, 9), fact(1, [lin(-a), lin(-b)]))],
  };
};
const formE: LinearForm = (rng) => {
  const a = nz(rng, 6);
  const b = nz(rng, 6);
  if (a === b) return null;
  return {
    lhs: [T(1, new Poly([0, 1]), fact(1, [lin(a)])), T(-1, nz(rng, 5), xp(b))],
    rhs: [T(1, 1, ONE)],
  };
};

const LINEAR_FORMS: Record<number, LinearForm[]> = { 1: [formA, formB], 2: [formB, formC], 3: [formD, formE], 4: [formB, formD, formE] };

export const solveLinear: QuestionTemplate = {
  id: "u6.solve-rational.linear",
  skillId: "u6.solve-rational",
  title: "Solve a rational equation",
  difficulties: [1, 2, 3, 4],
  formats: ["set"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const built = search(
      rng,
      () => {
        const eq = rng.pick(LINEAR_FORMS[difficulty]!)(rng, difficulty);
        if (!eq) return null;
        const s = solveEq(eq);
        if (s.poly.degree() !== 1 || s.valid.length !== 1 || s.extraneous.length) return null;
        const root = s.valid[0]!;
        if (Math.abs(root.toNumber()) > 20) return null;
        if (difficulty <= 2 ? !root.isInteger() : root.d > 4) return null;
        if (difficulty >= 3 && difficulty === 3 && rng.chance(0.0)) return null;
        return { eq, s };
      },
      4000,
    );
    const { eq, s } = built;
    const ans = setSpec(s.valid, `x = ${valsTex(s.valid)}`);
    const wrongClear = clearEq(eq, true).poly;
    const distractors: Distractor[] = [
      { value: valsPlain(s.valid.map((v) => v.neg())), misconception: "sign-error", feedback: "Check the signs as you move terms across the equals sign." },
    ];
    if (wrongClear.degree() === 1) {
      const w = rationalRoots(wrongClear);
      if (w.length === 1) {
        distractors.push({
          value: w[0]!.toString(),
          misconception: "fraction-arithmetic",
          feedback: "You multiplied only the fractions by the LCD. Multiply EVERY term, including the ones without a denominator.",
        });
      }
    }
    return {
      prompt: `Solve for $x$. Check your answer against the excluded values.\n\n$$${eqTex(eq)}$$\n\nGive the solution as $x = \\ldots$ (a fraction if needed).`,
      answer: ans,
      answerDisplay: `x = ${valsTex(s.valid)}`,
      inputHint: "Type x = a number or fraction, like x = 3/2",
      hints: [
        "First write the excluded values: what makes a denominator zero?",
        `Multiply every term by the LCD, $${factTex(s.lcd)}$, to clear all the fractions.`,
        `The cleared equation is $${s.poly.toTex()} = 0$. Solve it, then check.`,
      ],
      solution: solveSteps(eq, s, "solve"),
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["fraction-arithmetic", "extraneous-solution"],
      params: eqParams(eq, { valid: s.valid.map((v) => v.toNumber()) }),
    };
  },
  verify(q) {
    const p = q.params as { valid: number[] };
    return verifyEq(q, p.valid, []);
  },
};

/* ------------------------------------------------------------------ */
/* Quadratic equations with two valid roots                              */
/* ------------------------------------------------------------------ */

type QuadForm = (rng: Rng) => Eq | null;

const quadReciprocal: QuadForm = (rng) => {
  const r1 = nz(rng, 8);
  const r2 = nz(rng, 8);
  if (r1 === r2) return null;
  const p = r1 * r2;
  const q = r1 + r2;
  if (q === 0) return null;
  return { lhs: [T(1, new Poly([0, 1]), ONE), T(p < 0 ? -1 : 1, Math.abs(p), X)], rhs: [T(1, q, ONE)] };
};
const quadSum: QuadForm = (rng) => {
  const a = nz(rng, 5);
  const b = nz(rng, 5);
  if (a === b) return null;
  return { lhs: [T(1, nz(rng, 6), xp(a)), T(rng.sign(), nz(rng, 6), xp(b))], rhs: [T(1, rng.pick([1, 2, 3]), ONE)] };
};
const quadProportion: QuadForm = (rng) => {
  const a = nz(rng, 6);
  const c = nz(rng, 6);
  if (a === -c) return null;
  return { lhs: [T(1, new Poly([0, 1]), xp(a))], rhs: [T(1, nz(rng, 9), fact(1, [lin(c)]))] };
};
const quadThree: QuadForm = (rng) => {
  const a = nz(rng, 6);
  const b = nz(rng, 6);
  if (a === -b) return null;
  return {
    lhs: [T(1, new Poly([0, 1]), fact(1, [lin(a)])), T(1, nz(rng, 6), xp(b))],
    rhs: [T(1, nz(rng, 12), fact(1, [lin(a), lin(-b)]))],
  };
};
const quadX: QuadForm = (rng) => {
  const a = nz(rng, 5);
  return { lhs: [T(1, nz(rng, 6), X), T(1, nz(rng, 6), xp(a))], rhs: [T(1, nz(rng, 3), ONE)] };
};

const QUAD_FORMS: Record<number, QuadForm[]> = { 3: [quadReciprocal], 4: [quadProportion, quadSum, quadX], 5: [quadThree, quadSum, quadProportion] };

function quadCase(rng: Rng, level: number, wantBothValid: boolean): { eq: Eq; s: Solved } {
  return search(
    rng,
    () => {
      const eq = rng.pick(QUAD_FORMS[level]!)(rng);
      if (!eq) return null;
      const s = solveEq(eq);
      if (s.poly.degree() !== 2 || !s.full || s.roots.length !== 2) return null;
      if (s.roots.some((r) => Math.abs(r.toNumber()) > 12 || r.d > 2)) return null;
      if (wantBothValid ? s.valid.length !== 2 : s.valid.length !== 2) return null;
      return { eq, s };
    },
    8000,
  );
}

export const solveQuadratic: QuestionTemplate = {
  id: "u6.solve-rational.quadratic",
  skillId: "u6.solve-rational",
  title: "Rational equations that lead to quadratics",
  difficulties: [3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 220,
  generate({ rng, difficulty }) {
    const { eq, s } = quadCase(rng, difficulty, true);
    const ans = setSpec(s.valid, `x = ${valsTex(s.valid)}`);
    const distractors: Distractor[] = [
      { value: valsPlain([s.valid[0]!]), misconception: "missed-solution", feedback: "A quadratic can have two solutions. Find both, then check each against the excluded values." },
      { value: valsPlain(s.valid.map((v) => v.neg())), misconception: "sign-error", feedback: "Check the signs when you factor: $(x - 3)(x + 4) = 0$ gives $x = 3$ and $x = -4$." },
    ];
    return {
      prompt: `Solve for $x$. List every solution, separated by commas, after checking for extraneous solutions.\n\n$$${eqTex(eq)}$$`,
      answer: ans,
      answerDisplay: `x = ${valsTex(s.valid)}`,
      inputHint: "Type the solutions separated by commas, like 3, -4",
      hints: [
        "Find the excluded values first, then multiply every term by the LCD.",
        `Clearing the fractions gives the quadratic $${s.poly.toTex()} = 0$.`,
        `It factors with roots $${valsTex(s.roots)}$. Check each against the excluded values $${valsTex(s.excluded)}$.`,
      ],
      solution: solveSteps(eq, s, "check"),
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["missed-solution", "extraneous-solution"],
      params: eqParams(eq, { valid: s.valid.map((v) => v.toNumber()) }),
    };
  },
  verify(q) {
    return verifyEq(q, (q.params as { valid: number[] }).valid, []);
  },
};

/* ------------------------------------------------------------------ */
/* Extraneous solutions                                                 */
/* ------------------------------------------------------------------ */

function noSolutionEq(rng: Rng, level: number): Eq | null {
  if (level === 1) {
    const a = nz(rng, 9);
    return { lhs: [T(1, new Poly([0, 1]), fact(1, [lin(a)]))], rhs: [T(1, a, fact(1, [lin(a)]))] };
  }
  if (level === 2) {
    const p = nz(rng, 6);
    const q = nz(rng, 6);
    if (p === q) return null;
    const A = nz(rng, 4);
    const B = nz(rng, 4);
    if (A + B === 0) return null;
    const toP = rng.chance(0.5);
    const C = toP ? A * (p - q) : B * (q - p);
    if (C === 0) return null;
    return {
      lhs: [T(1, A, fact(1, [lin(p)])), T(1, B, fact(1, [lin(q)]))],
      rhs: [T(1, C, fact(1, [lin(p), lin(q)]))],
    };
  }
  const a = nz(rng, 7);
  const c = rng.pick([2, 3, 4, -2, -3, 5]);
  return { lhs: [T(1, new Poly([0, 1]), fact(1, [lin(a)])), T(1, c, ONE)], rhs: [T(1, a, fact(1, [lin(a)]))] };
}

export const extNoSolution: QuestionTemplate = {
  id: "u6.extraneous-rational.no-solution",
  skillId: "u6.extraneous-rational",
  title: "Equations with no solution",
  difficulties: [1, 2, 3],
  formats: ["set"],
  calculator: "none",
  seconds: 140,
  generate({ rng, difficulty }) {
    const { eq, s } = search(rng, () => {
      const e = noSolutionEq(rng, difficulty);
      if (!e) return null;
      const sol = solveEq(e);
      return sol.poly.degree() === 1 && sol.valid.length === 0 && sol.extraneous.length === 1 ? { eq: e, s: sol } : null;
    });
    const ans = setSpec([], "\\text{no solution}");
    const bad = s.extraneous[0]!;
    return {
      prompt: `Solve for $x$. If there is no solution, enter "no solution".\n\n$$${eqTex(eq)}$$`,
      answer: ans,
      answerDisplay: "\\text{no solution}",
      inputHint: 'Type x = a number, or "no solution"',
      hints: [
        "Write the excluded values, multiply by the LCD, and solve — but do not stop there.",
        `Solving gives the candidate $x = ${bad.toTex()}$. Compare it to the excluded values $x \\ne ${valsTex(s.excluded)}$.`,
        "A candidate that makes an original denominator zero is extraneous. If it is the only candidate, there is no solution.",
      ],
      solution: solveSteps(eq, s, "solve"),
      distractors: safeDistractors(ans, [
        {
          value: bad.toString(),
          misconception: "extraneous-solution",
          feedback: `$x = ${bad.toTex()}$ makes a denominator in the ORIGINAL equation zero, so it cannot be a solution.`,
        },
      ]),
      misconceptions: ["extraneous-solution"],
      params: eqParams(eq, { extraneous: s.extraneous.map((v) => v.toNumber()) }),
    };
  },
  verify(q) {
    return verifyEq(q, [], (q.params as { extraneous: number[] }).extraneous);
  },
};

/** One valid + one extraneous root. */
function rejectEq(rng: Rng, level: number): Eq | null {
  if (level <= 3) {
    // a·x/(x-p) + b·x/(x-q) = c/((x-p)(x-q)) with c = a·p·(p-q): x = p is extraneous
    const p = nz(rng, 5);
    const q = nz(rng, 5);
    const a = nz(rng, 3);
    const b = nz(rng, 3);
    if (p === q || a + b === 0) return null;
    const c = a * p * (p - q);
    if (c === 0) return null;
    return {
      lhs: [T(1, new Poly([0, a]), fact(1, [lin(p)])), T(1, new Poly([0, b]), fact(1, [lin(q)]))],
      rhs: [T(1, c, fact(1, [lin(p), lin(q)]))],
    };
  }
  // A/(x-p) + (x+u)/(x-q) = A(p-q)/((x-p)(x-q)): roots p (extraneous) and -(A+u)
  const p = nz(rng, 6);
  const q = nz(rng, 6);
  const A = nz(rng, 5);
  const u = nz(rng, 5);
  if (p === q) return null;
  const C = A * (p - q);
  if (C === 0) return null;
  return {
    lhs: [T(1, A, fact(1, [lin(p)])), T(1, new Poly([u, 1]), fact(1, [lin(q)]))],
    rhs: [T(1, C, fact(1, [lin(p), lin(q)]))],
  };
}

function rejectCase(rng: Rng, level: number) {
  return search(
    rng,
    () => {
      const eq = rejectEq(rng, level);
      if (!eq) return null;
      const s = solveEq(eq);
      if (s.poly.degree() !== 2 || !s.full || s.valid.length !== 1 || s.extraneous.length !== 1) return null;
      if (s.roots.some((r) => Math.abs(r.toNumber()) > 12 || r.d > 2)) return null;
      return { eq, s };
    },
    8000,
  );
}

export const extReject: QuestionTemplate = {
  id: "u6.extraneous-rational.reject",
  skillId: "u6.extraneous-rational",
  title: "Solve and reject the extraneous root",
  difficulties: [3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 240,
  generate({ rng, difficulty }) {
    const { eq, s } = rejectCase(rng, difficulty);
    const ans = setSpec(s.valid, `x = ${valsTex(s.valid)}`);
    const bad = s.extraneous[0]!;
    return {
      prompt: `Solve for $x$. Check for extraneous solutions and list only the valid solution(s).\n\n$$${eqTex(eq)}$$`,
      answer: ans,
      answerDisplay: `x = ${valsTex(s.valid)}`,
      inputHint: "Type the valid solution(s), like x = 4",
      hints: [
        "Write the excluded values before you start.",
        `Clearing denominators gives the quadratic $${s.poly.toTex()} = 0$ with roots $${valsTex(s.roots)}$.`,
        `One root equals an excluded value ($x \\ne ${valsTex(s.excluded)}$), so it must be rejected.`,
      ],
      solution: solveSteps(eq, s, "solve"),
      distractors: safeDistractors(ans, [
        {
          value: valsPlain(s.roots),
          misconception: "extraneous-solution",
          feedback: `$x = ${bad.toTex()}$ is excluded by an original denominator. A quadratic does not always give two valid answers.`,
        },
        {
          value: bad.toString(),
          misconception: "extraneous-solution",
          feedback: `You kept the extraneous root $x = ${bad.toTex()}$ and dropped the valid one.`,
        },
      ]),
      misconceptions: ["extraneous-solution"],
      params: eqParams(eq, { valid: s.valid.map((v) => v.toNumber()), extraneous: s.extraneous.map((v) => v.toNumber()) }),
    };
  },
  verify(q) {
    const p = q.params as { valid: number[]; extraneous: number[] };
    return verifyEq(q, p.valid, p.extraneous);
  },
};

export const extIdentify: QuestionTemplate = {
  id: "u6.extraneous-rational.identify",
  skillId: "u6.extraneous-rational",
  title: "Which candidate is extraneous?",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const bothValid = rng.chance(0.3);
    const { eq, s } = bothValid ? quadCase(rng, 4, true) : rejectCase(rng, difficulty + 1);
    const [r1, r2] = s.roots as [Frac, Frac];
    const label = (v: Frac) => `$x = ${v.toTex()}$`;
    let correctLabel: string;
    if (bothValid) correctLabel = "Neither: both candidates are solutions";
    else correctLabel = `Only ${label(s.extraneous[0]!)} is extraneous`;
    const other = bothValid ? r1 : s.valid[0]!;
    const opts = makeChoice(
      rng,
      { label: correctLabel },
      [
        ...(bothValid
          ? [
              { label: `Only ${label(r1)} is extraneous`, misconception: "extraneous-solution" as const, feedback: "Substitute it back: it does not make any original denominator zero." },
              { label: `Only ${label(r2)} is extraneous`, misconception: "extraneous-solution" as const, feedback: "Substitute it back: it does not make any original denominator zero." },
              { label: "Both candidates are extraneous", misconception: "extraneous-solution" as const, feedback: "Compare each with the excluded values — neither equals one." },
            ]
          : [
              { label: `Only ${label(other)} is extraneous`, misconception: "extraneous-solution" as const, feedback: `The excluded values are $x \\ne ${valsTex(s.excluded)}$. Check which candidate equals one of them.` },
              { label: "Neither: both candidates are solutions", misconception: "extraneous-solution" as const, feedback: `One candidate equals an excluded value ($x \\ne ${valsTex(s.excluded)}$), so it fails in the original equation.` },
              { label: "Both candidates are extraneous", misconception: "extraneous-solution" as const, feedback: "Only a candidate that makes an original denominator zero is extraneous. Check each one." },
            ]),
      ],
    );
    return {
      prompt: `Solving the equation below by clearing denominators leads to the candidates $x = ${r1.toTex()}$ and $x = ${r2.toTex()}$.\n\n$$${eqTex(eq)}$$\n\nWhich statement is correct?`,
      answer: { kind: "choice", options: opts.options, correct: opts.correct, display: correctLabel },
      answerDisplay: bothValid ? "\\text{Neither: both are solutions}" : `x = ${s.extraneous[0]!.toTex()} \\text{ is extraneous}`,
      hints: [
        "Write the excluded values: set each ORIGINAL denominator equal to zero.",
        `The excluded values are $x \\ne ${valsTex(s.excluded)}$.`,
        "A candidate is extraneous exactly when it equals an excluded value.",
      ],
      solution: solveSteps(eq, s, bothValid ? "check" : "solve"),
      misconceptions: ["extraneous-solution"],
      params: eqParams(eq, { valid: s.valid.map((v) => v.toNumber()), extraneous: s.extraneous.map((v) => v.toNumber()) }),
    };
  },
  verify(q) {
    const p = q.params as { valid: number[]; extraneous: number[] };
    return verifyEq(q, p.valid, p.extraneous);
  },
};

void frac;
