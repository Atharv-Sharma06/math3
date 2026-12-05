/**
 * u3.like-bases: rewrite both sides with a common base and set exponents
 * equal (one-to-one property); same for logs with equal bases ("cancel the
 * logs", then CHECK that every argument is positive).
 */
import { Frac, frac, gcd } from "@/lib/math/frac";
import type { Rng } from "@/lib/math/rng";
import { polyTex } from "@/lib/math/tex";
import type { Distractor, QuestionTemplate } from "../../types";
import { argTex, cleanDistractors, fromFracString, logTex, mcq, type Base } from "./util";

/** Linear form m·x + k with exact coefficients. */
interface Lin {
  m: Frac;
  k: Frac;
}
const lin = (m: number | Frac, k: number | Frac): Lin => ({ m: frac(0).add(m), k: frac(0).add(k) });
const addLin = (a: Lin, b: Lin): Lin => ({ m: a.m.add(b.m), k: a.k.add(b.k) });
const scaleLin = (a: Lin, s: number | Frac): Lin => ({ m: a.m.mul(s), k: a.k.mul(s) });

function solveLin(left: Lin, right: Lin): Frac | null {
  const dm = left.m.sub(right.m);
  if (dm.isZero()) return null;
  return right.k.sub(left.k).div(dm);
}

/* ---------------------------------------------------------------- same base */

export const likeSameBase: QuestionTemplate = {
  id: "u3.like-bases.same-base",
  skillId: "u3.like-bases",
  title: "Exponential equations with the same base",
  difficulties: [1, 2, 3],
  formats: ["fraction", "numeric"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const b = rng.pick(difficulty === 1 ? [2, 5, 6] : [2, 3, 5, 6, 7]);
    type Kind = "simple" | "two-sided" | "product" | "quotient" | "power";
    const kind: Kind = difficulty === 1 ? "simple" : difficulty === 2 ? "two-sided" : rng.pick(["product", "quotient", "power"] as const);
    let eqTex = "";
    let left: Lin;
    let right: Lin;
    let wrongLeft: Lin | null = null;
    const nz = (maxAbs: number) => rng.nonZero(maxAbs);
    for (let attempt = 0; attempt < 100; attempt++) {
      if (kind === "simple") {
        const k = nz(7);
        const l = rng.int(-6, 9);
        left = lin(1, k);
        right = lin(0, l);
        eqTex = `${b}^{${argTex(1, k)}} = ${b}^{${l}}`;
      } else if (kind === "two-sided") {
        const m = nz(4);
        let n = nz(3);
        if (n === m) n = m + 1 || 1;
        const k = nz(8);
        const l = nz(8);
        left = lin(m, k);
        right = lin(n, l);
        eqTex = `${b}^{${argTex(m, k)}} = ${b}^{${argTex(n, l)}}`;
      } else if (kind === "product") {
        const m = nz(3);
        const n = nz(3);
        const k = nz(5);
        const l = nz(5);
        const r = rng.int(-4, 12);
        left = addLin(lin(m, k), lin(n, l));
        right = lin(0, r);
        wrongLeft = addLin(lin(m, k), scaleLin(lin(n, l), -1));
        eqTex = `${b}^{${argTex(m, k)}}\\cdot ${b}^{${argTex(n, l)}} = ${b}^{${r}}`;
      } else if (kind === "quotient") {
        const m = nz(4);
        const n = nz(3);
        const k = nz(5);
        const l = nz(5);
        const r = rng.int(-4, 10);
        left = addLin(lin(m, k), scaleLin(lin(n, l), -1));
        right = lin(0, r);
        wrongLeft = addLin(lin(m, k), lin(n, l));
        eqTex = `\\frac{${b}^{${argTex(m, k)}}}{${b}^{${argTex(n, l)}}} = ${b}^{${r}}`;
      } else {
        const m = nz(3);
        const k = nz(4);
        const n = rng.pick([2, 3]);
        const r = nz(5);
        const s = nz(9);
        left = scaleLin(lin(m, k), n);
        right = lin(r, s);
        wrongLeft = addLin(lin(m, k), lin(n, 0));
        eqTex = `\\left(${b}^{${argTex(m, k)}}\\right)^{${n}} = ${b}^{${argTex(r, s)}}`;
      }
      const x = solveLin(left, right);
      if (x && Math.abs(x.n) <= 40 && x.d <= 12) break;
    }
    const x = solveLin(left!, right!)!;
    const spec = { kind: "numeric" as const, value: x.toNumber(), exact: x.toString(), display: x.toTex(), lowestTerms: true };
    const dist: Distractor[] = [];
    const wl = wrongLeft ?? lin(left!.m.toNumber() + 0, left!.k.toNumber());
    const wx = solveLin(wl, right!);
    if (wrongLeft && wx) {
      dist.push({
        value: wx.toString(),
        misconception: "exponent-rules",
        feedback: kind === "power" ? "A power of a power MULTIPLIES the exponents; don't add them." : kind === "product" ? "Multiplying powers with the same base ADDS the exponents." : "Dividing powers with the same base SUBTRACTS the exponents.",
      });
    }
    const swapped = solveLin(left!, right!);
    if (swapped) {
      dist.push({ value: swapped.neg().toString(), misconception: "sign-error", feedback: "Check the signs when you move terms across the equals sign." });
      const wrongK = solveLin(lin(left!.m, left!.k.neg()), right!);
      if (wrongK) dist.push({ value: wrongK.toString(), misconception: "sign-error", feedback: "Careful with the constants: add or subtract the SAME amount on both sides." });
    }
    const stepEq = `${argTex(left!.m, left!.k)} = ${argTex(right!.m, right!.k)}`;
    const steps: { text: string; math?: string }[] = [
      { text: "Check the bases: they are already the same.", math: eqTex },
    ];
    if (kind === "product") steps.push({ text: "Same base multiplied: add the exponents.", math: `${b}^{${argTex(left!.m, left!.k)}} = ${b}^{${argTex(right!.m, right!.k)}}` });
    if (kind === "quotient") steps.push({ text: "Same base divided: subtract the exponents (distribute the minus sign).", math: `${b}^{${argTex(left!.m, left!.k)}} = ${b}^{${argTex(right!.m, right!.k)}}` });
    if (kind === "power") steps.push({ text: "Power of a power: multiply the exponents.", math: `${b}^{${argTex(left!.m, left!.k)}} = ${b}^{${argTex(right!.m, right!.k)}}` });
    steps.push({ text: "With equal bases, the exponents must be equal.", math: stepEq });
    steps.push({ text: "Solve the linear equation.", math: `x = ${x.toTex()}` });
    return {
      prompt: `Solve for $x$. Give an integer or a fraction in lowest terms.\n\n$$${eqTex}$$`,
      answer: spec,
      answerDisplay: `x = ${x.toTex()}`,
      inputHint: "A whole number or a fraction like -3/4",
      hints: [
        "Are the bases the same? If so, a one-to-one argument lets you set the exponents equal.",
        kind === "simple" || kind === "two-sided" ? "Write the equation that says the two exponents are equal." : "First use an exponent rule so there is ONE power on each side.",
        `The exponent equation is $${stepEq}$.`,
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["exponent-rules", "sign-error"],
      params: { b, kind, lm: left!.m.toString(), lk: left!.k.toString(), rm: right!.m.toString(), rk: right!.k.toString(), x: x.toString() },
    };
  },
  verify(q) {
    const p = q.params as { lm: string; lk: string; rm: string; rk: string; x: string };
    const x = fromFracString(p.x);
    const l = fromFracString(p.lm) * x + fromFracString(p.lk);
    const r = fromFracString(p.rm) * x + fromFracString(p.rk);
    return Math.abs(l - r) < 1e-9 ? [] : [`exponents ${l} vs ${r}`];
  },
};

/* ---------------------------------------------------------------- rewrite base */

function powVal(c: number, j: number): { tex: string; value: number } {
  if (j === 0) return { tex: "1", value: 1 };
  if (j > 0) return { tex: `${c ** j}`, value: c ** j };
  return { tex: frac(1, c ** -j).toTex(), value: 1 / c ** -j };
}

export const likeRewriteBase: QuestionTemplate = {
  id: "u3.like-bases.rewrite-base",
  skillId: "u3.like-bases",
  title: "Rewrite to a common base",
  difficulties: [2, 3, 4, 5],
  formats: ["fraction", "numeric"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const c = difficulty === 2 ? rng.pick([2, 3, 5]) : rng.pick([2, 2, 3, 3, 5, 10]);
    const maxAlpha = c === 2 ? 5 : c === 3 ? 4 : c === 5 ? 3 : 3;
    const pickAlpha = (excl: number[] = []) => {
      const opts = [];
      for (let a = 1; a <= maxAlpha; a++) if (!excl.includes(a)) opts.push(a);
      return rng.pick(opts);
    };
    type V = "v1" | "v2" | "v3";
    const variant: V = difficulty <= 3 ? "v1" : difficulty === 4 ? rng.pick(["v1", "v2", "v2"] as const) : rng.pick(["v2", "v3", "v3"] as const);
    let alpha = 2;
    let beta = 1;
    let L: Lin;
    let R: Lin;
    let eqTex = "";
    let eqStepTex = "";
    let j = 0;
    const m = () => rng.nonZero(difficulty >= 4 ? 3 : 2);
    const k = () => rng.nonZero(difficulty >= 4 ? 7 : 5);
    let tries = 0;
    do {
      tries++;
      const m1 = m();
      const k1 = k();
      const m2 = m();
      const k2 = k();
      if (variant === "v1") {
        if (difficulty === 2) {
          alpha = rng.int(2, maxAlpha);
          beta = 1;
        } else {
          alpha = pickAlpha([1]);
          beta = pickAlpha([alpha]);
          if (rng.chance(0.3)) beta = 1;
        }
        const A = c ** alpha;
        const B = c ** beta;
        const sw = rng.chance(0.5);
        const [a1, a2] = sw ? [beta, alpha] : [alpha, beta];
        const [A1, A2] = sw ? [B, A] : [A, B];
        L = scaleLin(lin(m1, k1), a1);
        R = scaleLin(lin(m2, k2), a2);
        eqTex = `${A1}^{${argTex(m1, k1)}} = ${A2}^{${argTex(m2, k2)}}`;
        eqStepTex = `${a1 === 1 ? "" : a1}\\left(${argTex(m1, k1)}\\right) = ${a2 === 1 ? "" : a2}\\left(${argTex(m2, k2)}\\right)`;
      } else if (variant === "v2") {
        alpha = pickAlpha();
        j = rng.int(difficulty === 5 ? -4 : -1, 5);
        const A = c ** alpha;
        const rhs = powVal(c, j);
        L = scaleLin(lin(m1, k1), alpha);
        R = lin(0, j);
        eqTex = `${A}^{${argTex(m1, k1)}} = ${rhs.tex}`;
        eqStepTex = `${alpha === 1 ? "" : alpha}\\left(${argTex(m1, k1)}\\right) = ${j}`;
      } else {
        alpha = pickAlpha([1]);
        beta = pickAlpha([alpha]);
        j = rng.int(0, 7);
        const A = c ** alpha;
        const B = c ** beta;
        L = addLin(scaleLin(lin(m1, k1), alpha), scaleLin(lin(m2, k2), beta));
        R = lin(0, j);
        eqTex = `${A}^{${argTex(m1, k1)}}\\cdot ${B}^{${argTex(m2, k2)}} = ${powVal(c, j).tex}`;
        eqStepTex = `${alpha}\\left(${argTex(m1, k1)}\\right) + ${beta}\\left(${argTex(m2, k2)}\\right) = ${j}`;
      }
      const sol = solveLin(L, R);
      if (sol && sol.d <= 12 && Math.abs(sol.n) / sol.d <= 30) break;
    } while (tries < 200);
    const x = solveLin(L!, R!)!;
    const spec = { kind: "numeric" as const, value: x.toNumber(), exact: x.toString(), display: x.toTex(), lowestTerms: true };
    const dist: Distractor[] = [];
    const neg = x.neg();
    dist.push({ value: neg.toString(), misconception: "sign-error", feedback: "Check the signs when you collect terms and divide." });
    if (variant === "v2") {
      dist.push({ value: solveLin(scaleLin(lin(L!.m.div(alpha), L!.k.div(alpha)), 1), R!)?.toString() ?? "0", misconception: "exponent-rules", feedback: `You must rewrite ${c ** alpha} as ${c}^${alpha} AND multiply the whole exponent by ${alpha}.` });
    } else if (variant === "v1") {
      dist.push({ value: solveLin(lin(L!.m, L!.k.div(alpha)), R!)?.toString() ?? "0", misconception: "distribution", feedback: "When you rewrite a base as a power, the new exponent multiplies the ENTIRE exponent, constant included." });
    } else {
      dist.push({ value: solveLin(lin(L!.m.neg(), L!.k), R!)?.toString() ?? "0", misconception: "exponent-rules", feedback: "Multiply each exponent by the new exponent of its base, then ADD the results (product of powers with the same base)." });
    }
    dist.push({ value: x.add(1).toString(), misconception: "arithmetic", feedback: "Substitute your answer back into both sides to check." });
    const cs = c;
    const steps: { text: string; math?: string }[] = [
      { text: `Choose the common base: every number here is a power of ${cs}.`, math: variant === "v1" ? `${cs ** alpha} = ${cs}^{${alpha}},\\quad ${cs ** beta} = ${cs}^{${beta}}` : variant === "v2" ? `${cs ** alpha} = ${cs}^{${alpha}}${j < 0 ? `,\\quad ${powVal(cs, j).tex} = ${cs}^{${j}}` : j === 0 ? `,\\quad 1 = ${cs}^{0}` : `,\\quad ${cs ** j} = ${cs}^{${j}}`}` : `${cs ** alpha} = ${cs}^{${alpha}},\\quad ${cs ** beta} = ${cs}^{${beta}}` },
      { text: "Rewrite each side as a single power of the common base, multiplying the whole exponent by the new exponent.", math: `${cs}^{${argTex(L!.m, L!.k)}} = ${cs}^{${argTex(R!.m, R!.k)}}` },
      { text: "Same base, so set the exponents equal.", math: eqStepTex },
      { text: "Distribute and solve for $x$.", math: `${argTex(L!.m, L!.k)} = ${argTex(R!.m, R!.k)}\\ \\Rightarrow\\ x = ${x.toTex()}` },
    ];
    return {
      prompt: `Solve for $x$ by rewriting both sides with a common base. Give an integer or a fraction in lowest terms.\n\n$$${eqTex}$$`,
      answer: spec,
      answerDisplay: `x = ${x.toTex()}`,
      inputHint: "A whole number or a fraction like -17/3",
      hints: [
        `Can every number be written as a power of the same base? Try ${c}.`,
        `Rewrite each number as a power of ${c}, then use $(b^{m})^{n}=b^{mn}$ (distribute the new exponent to EVERY term).`,
        `Once there is one power of ${c} on each side, the exponents are equal: $${eqStepTex}$.`,
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["exponent-rules", "distribution"],
      params: { c, variant, lm: L!.m.toString(), lk: L!.k.toString(), rm: R!.m.toString(), rk: R!.k.toString(), x: x.toString(), eq: eqTex },
    };
  },
  verify(q) {
    const p = q.params as { lm: string; lk: string; rm: string; rk: string; x: string };
    const x = fromFracString(p.x);
    const l = fromFracString(p.lm) * x + fromFracString(p.lk);
    const r = fromFracString(p.rm) * x + fromFracString(p.rk);
    return Math.abs(l - r) < 1e-9 ? [] : [`common-base exponents ${l} vs ${r}`];
  },
};

/* ---------------------------------------------------------------- identify base */

export const likeIdentifyBase: QuestionTemplate = {
  id: "u3.like-bases.identify-base",
  skillId: "u3.like-bases",
  title: "Identify the common base",
  difficulties: [1, 2],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 30,
  generate({ rng, difficulty }) {
    const c = rng.pick([2, 3, 5, 7]);
    const maxAlpha = c === 2 ? 6 : c === 3 ? 5 : 3;
    let alphas: number[] = [];
    for (let i = 0; i < 100; i++) {
      const count = difficulty === 1 ? 2 : 3;
      alphas = rng.sample(
        Array.from({ length: maxAlpha - 1 }, (_, t) => t + 2),
        Math.min(count, maxAlpha - 1),
      );
      // The smallest base must be c itself: gcd of exponents is 1 and no exponent divides all others.
      const g = alphas.reduce((acc, a) => gcd(acc, a), 0);
      if (g === 1) break;
    }
    const bases = alphas.map((a) => c ** a);
    const eq =
      bases.length === 2
        ? `${bases[0]}^{x+${rng.int(1, 5)}} = ${bases[1]}^{x-${rng.int(1, 5)}}`
        : `${bases[0]}^{x}\\cdot ${bases[1]}^{x+${rng.int(1, 4)}} = ${bases[2]}`;
    const { options, correct } = mcq(
      rng,
      `$${c}$`,
      [
        ...bases.map((b) => ({
          label: `$${b}$`,
          misconception: "concept-misread" as const,
          feedback: `${b} is a power of ${c}, but the other numbers are not powers of ${b}. Use the BASE they all share: ${c}.`,
        })),
        { label: `$${c * c}$`, misconception: "concept-misread" as const, feedback: `Some of the numbers would need a fractional exponent of ${c * c}. The smallest shared base is ${c}.` },
      ],
    );
    return {
      prompt: `Which number is the best common base for rewriting $${eq}$?`,
      answer: { kind: "choice", options, correct, display: `${c}` },
      answerDisplay: `${c}\\quad\\left(${bases.map((b, i) => `${b}=${c}^{${alphas[i]}}`).join(",\\ ")}\\right)`,
      hints: [
        "Look for a number that every base (and any plain number) is a power of.",
        "Break each number into prime factors.",
        `Try ${c}: what power of ${c} gives each of ${bases.join(", ")}?`,
      ],
      solution: [
        { text: `Write each number as a power of the smallest prime base they share.`, math: bases.map((b, i) => `${b}=${c}^{${alphas[i]}}`).join(",\\quad ") },
        { text: `Every number is a power of ${c}, so ${c} is the common base.` },
      ],
      misconceptions: ["concept-misread"],
      params: { c, alphas },
    };
  },
  verify(q) {
    const p = q.params as { c: number; alphas: number[] };
    return p.alphas.reduce((acc, a) => gcd(acc, a), 0) === 1 ? [] : ["bases share a larger common base"];
  },
};

/* ---------------------------------------------------------------- log equality */

interface LogEqSpec {
  tex: string;
  roots: number[];
  valid: number[];
  argL: (x: number) => number;
  argR: (x: number) => number;
}

function genLogEq(rng: Rng, difficulty: number, base: Base): LogEqSpec {
  const bt = base;
  const tex = (l: string, r: string) => `${logTex(bt, l)} = ${logTex(bt, r)}`;
  if (difficulty <= 3) {
    for (let i = 0; i < 200; i++) {
      const x0 = difficulty === 2 ? rng.int(1, 9) : rng.nonZero(7);
      let A = rng.int(1, 5);
      let C = rng.int(1, 5);
      if (difficulty === 3) {
        A = rng.nonZero(5);
        C = rng.nonZero(5);
      }
      if (A === C) continue;
      const V = rng.int(2, 30);
      const B = V - A * x0;
      const D = V - C * x0;
      if (Math.abs(B) > 40 || Math.abs(D) > 40 || B === 0 || D === 0) continue;
      return {
        tex: tex(polyTex([A, B]), polyTex([C, D])),
        roots: [x0],
        valid: [x0],
        argL: (x) => A * x + B,
        argR: (x) => C * x + D,
      };
    }
  }
  if (difficulty === 4 && rng.chance(0.4)) {
    for (let i = 0; i < 200; i++) {
      const x0 = rng.int(1, 8);
      const A = rng.int(1, 4);
      const K = rng.int(2, 5);
      const Dp = rng.int(1 - x0, 6);
      const B = K * (x0 + Dp) - A * x0;
      if (Math.abs(B) > 30 || x0 + Dp <= 0) continue;
      return {
        tex: `${logTex(bt, `\\frac{${polyTex([A, B])}}{${polyTex([1, Dp])}}`)} = ${logTex(bt, `${K}`)}`,
        roots: [x0],
        valid: [x0],
        argL: (x) => (A * x + B) / (x + Dp),
        argR: () => K,
      };
    }
  }
  // quadratic: P(x) = L(x) + (x - r1)(x - r2)
  for (let i = 0; i < 2000; i++) {
    const r1 = rng.int(-8, 8);
    const r2 = rng.int(-8, 8);
    if (r1 === r2) continue;
    const A = rng.nonZero(5);
    const B = rng.nonZero(12);
    const L = (x: number) => A * x + B;
    const valid = [r1, r2].filter((r) => L(r) > 0);
    const want = difficulty === 5 ? 1 : 2;
    if (valid.length !== want) continue;
    const p = A - r1 - r2;
    const q = B + r1 * r2;
    if (Math.abs(p) > 20 || Math.abs(q) > 60) continue;
    if (difficulty >= 4 && L(r1) === L(r2)) continue;
    return {
      tex: tex(polyTex([1, p, q]), polyTex([A, B])),
      roots: [r1, r2],
      valid,
      argL: (x) => x * x + p * x + q,
      argR: L,
    };
  }
  throw new Error("genLogEq: no equation found");
}

export const likeLogSame: QuestionTemplate = {
  id: "u3.like-bases.log-same",
  skillId: "u3.like-bases",
  title: "Logarithms with the same base on both sides",
  difficulties: [2, 3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(["e", 10, 3, 7, 2, 5]);
    const eq = genLogEq(rng, difficulty, base);
    const spec = {
      kind: "set" as const,
      values: eq.valid,
      display: eq.valid.length === 0 ? "\\text{no solution}" : eq.valid.map((v) => `x=${v}`).join(",\\ "),
    };
    const dist: Distractor[] = [];
    if (eq.roots.length === 2 && eq.valid.length === 1) {
      const bad = eq.roots.find((r) => !eq.valid.includes(r))!;
      dist.push({ value: `${eq.roots[0]}, ${eq.roots[1]}`, misconception: "extraneous-solution", feedback: `Check BOTH answers in the original equation. $x=${bad}$ makes the arguments negative: ${eq.argL(bad)}.` });
      dist.push({ value: String(bad), misconception: "extraneous-solution", feedback: `$x=${bad}$ makes both arguments negative (${eq.argL(bad)}), and you cannot take the log of a negative number.` });
    } else if (eq.roots.length === 2) {
      dist.push({ value: String(eq.roots[0]), misconception: "missed-solution", feedback: "The quadratic has two roots. Both make the arguments positive, so both are solutions." });
      dist.push({ value: String(eq.roots[1]), misconception: "missed-solution", feedback: "The quadratic has two roots. Both make the arguments positive, so both are solutions." });
      dist.push({ value: "no solution", misconception: "concept-misread", feedback: "Check each root: both give positive arguments." });
    } else {
      dist.push({ value: String(-eq.valid[0]!), misconception: "sign-error", feedback: "Check your signs by substituting back into both arguments." });
      dist.push({ value: "no solution", misconception: "concept-misread", feedback: "Substitute your solution: both arguments come out positive, so it works." });
    }
    const stepEq = eq.tex
      .replace(/\\log_\{[^}]+\}\\left\(/g, "")
      .replace(/\\log\\left\(/g, "")
      .replace(/\\ln\\left\(/g, "")
      .replace(/\\right\)/g, "");
    const argAt = (x: number) => `${eq.argL(x)}`;
    const steps: { text: string; math?: string }[] = [
      { text: "The logs have the same base on both sides, so the arguments must be equal (the log function is one-to-one).", math: stepEq },
      { text: eq.roots.length === 2 ? "Move everything to one side and factor." : "Solve the resulting linear equation.", math: eq.roots.length === 2 ? eq.roots.map((r) => `x=${r}`).join("\\ \\text{ or }\\ ") : `x=${eq.roots[0]}` },
      ...eq.roots.map((r) => ({
        text: `CHECK $x=${r}$ in the original equation: ${eq.valid.includes(r) ? `both arguments equal ${argAt(r)}, which is positive, so it is a solution.` : `the arguments equal ${argAt(r)}, which is negative, so it is extraneous.`}`,
      })),
      { text: "State only the valid solutions.", math: spec.display },
    ];
    return {
      prompt: `Solve for $x$. Check every answer in the original equation, and list all valid solutions.\n\n$$${eq.tex}$$`,
      answer: spec,
      answerDisplay: spec.display,
      inputHint: "List every valid solution, like 4 or -2, 5",
      hints: [
        "When both sides are a log with the same base, set the arguments equal.",
        eq.roots.length === 2 ? "Solve the quadratic by moving all terms to one side and factoring." : "Solve the linear equation for $x$.",
        "The argument of a log must be POSITIVE. Substitute each answer and check.",
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["extraneous-solution", "missed-solution"],
      params: { roots: eq.roots, valid: eq.valid, sampleL: eq.roots.map((r) => eq.argL(r)), sampleR: eq.roots.map((r) => eq.argR(r)) },
    };
  },
  verify(q) {
    const p = q.params as { roots: number[]; valid: number[]; sampleL: number[]; sampleR: number[] };
    const probs: string[] = [];
    p.roots.forEach((r, i) => {
      if (Math.abs(p.sampleL[i]! - p.sampleR[i]!) > 1e-9) probs.push(`arguments differ at ${r}`);
      const ok = p.sampleL[i]! > 0;
      if (ok !== p.valid.includes(r)) probs.push(`validity mismatch at ${r}`);
    });
    if (q.answer.kind !== "set" || JSON.stringify(q.answer.values) !== JSON.stringify(p.valid)) probs.push("answer set != valid roots");
    return probs;
  },
};
