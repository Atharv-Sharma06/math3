/**
 * u3.solve-log: logarithmic equations. Teacher steps: (1) isolate the log,
 * (2) rewrite in exponential form, (3) solve, (4) CHECK YOUR ANSWERS
 * (argument > 0, and for log_x the base must be positive and not 1).
 */
import { Frac, frac } from "@/lib/math/frac";
import { factorTex, polyTex } from "@/lib/math/tex";
import type { Distractor, QuestionTemplate } from "../../types";
import { argTex, cleanDistractors, fromFracString, logTex, roundTo, fixed } from "./util";

/* ---------------------------------------------------------------- single log */

export const solveLogSingle: QuestionTemplate = {
  id: "u3.solve-log.single-log",
  skillId: "u3.solve-log",
  title: "Isolate the log, then rewrite as a power",
  difficulties: [1, 2, 3],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const b = rng.pick(difficulty === 1 ? [2, 3, 5, 10] : [2, 3, 4, 5, 10]);
    const kmax = Math.max(1, Math.min(3, Math.floor(Math.log(130) / Math.log(b))));
    const kChoices = difficulty === 1 ? [1, 2, 3] : difficulty === 2 ? [1, 2, 3, 2] : [-1, -2, 1, 2, 3];
    const k = rng.pick(kChoices.filter((v) => Math.abs(v) <= kmax));
    const A = difficulty === 1 ? 1 : rng.pick([2, 3, 4, 5, -1, -2]);
    const bk = k >= 0 ? frac(b ** k) : frac(1, b ** -k);
    // choose x first so that the answer is clean, then build B
    let x: Frac;
    let B: number;
    if (k >= 0) {
      for (let tries = 0; ; tries++) {
        const x0 = frac(rng.int(-6, 25));
        const bTrial = bk.sub(x0.mul(A));
        if (bTrial.isInteger() && bTrial.n !== 0 && Math.abs(bTrial.n) <= 260) {
          x = x0;
          B = bTrial.n;
          break;
        }
        if (tries > 500) throw new Error("solve-log.single-log: no integer solution found");
      }
    } else {
      B = rng.nonZero(12);
      x = bk.sub(B).div(A);
    }
    // outside multiplier and shift (difficulty 3): c·log_b(Ax+B) + d = e
    let c = 1;
    let d = 0;
    if (difficulty === 3) {
      c = rng.pick([2, 3, 4, 5, -2, -3]);
      d = rng.nonZero(9);
    }
    const e = c * k + d;
    const arg = argTex(A, B);
    const lhs = difficulty === 3 ? `${c === -1 ? "-" : c}${logTex(b, arg, true)} ${d < 0 ? "-" : "+"} ${Math.abs(d)}` : logTex(b, arg, true);
    const eq = `${lhs} = ${difficulty === 3 ? e : k}`;
    const spec = { kind: "numeric" as const, value: x.toNumber(), exact: x.toString(), display: x.toTex(), lowestTerms: true };
    const dist: Distractor[] = [];
    const wrongArgs = [
      { v: b * k, fb: `$\\log_{${b}}(u) = ${k}$ means $u = ${b}^{${k}}$, not $${b}\\cdot ${k}$.` },
      { v: Math.abs(k ** b) <= 1e6 ? k ** b : 1, fb: "The BASE of the log is the base of the power: $b^{k}$, not $k^{b}$." },
    ];
    for (const w of wrongArgs) {
      const wx = new Frac(Math.round(w.v), 1).sub(B).div(A);
      dist.push({ value: wx.toString(), misconception: "concept-misread", feedback: w.fb });
    }
    if (difficulty === 3 && Math.abs(e) <= 8) {
      const wArg = e >= 0 ? frac(b ** e) : frac(1, b ** -e);
      dist.push({ value: wArg.sub(B).div(A).toString(), misconception: "order-of-operations", feedback: `Isolate the log first: ${d > 0 ? "subtract" : "add"} ${Math.abs(d)}, then divide by ${c}, before rewriting as a power.` });
    }
    dist.push({ value: x.neg().toString(), misconception: "sign-error", feedback: "Check your signs when you solve the linear equation." });
    const steps: { text: string; math?: string }[] = [];
    if (difficulty === 3) {
      steps.push({ text: `Isolate the log: ${d > 0 ? "subtract" : "add"} $${Math.abs(d)}$, then divide by $${c}$.`, math: `${logTex(b, arg, true)} = ${k}` });
    }
    steps.push({ text: "Rewrite in exponential form (the base stays the base).", math: `${argTex(A, B)} = ${b}^{${k}} = ${bk.toTex()}` });
    steps.push({ text: "Solve the linear equation.", math: A === 1 ? `x = ${x.toTex()}` : `${A === -1 ? "-x" : `${A}x`} = ${bk.sub(B).toTex()}\\ \\Rightarrow\\ x = ${x.toTex()}` });
    steps.push({ text: `CHECK: the argument is $${A === 1 ? x.toTex() : `${A === -1 ? "-" : A}\\left(${x.toTex()}\\right)`} ${B < 0 ? "-" : "+"} ${Math.abs(B)} = ${bk.toTex()}$, which is positive, so the answer is valid.` });
    return {
      prompt: `Solve for $x$. Give an integer or a fraction in lowest terms.\n\n$$${eq}$$`,
      answer: spec,
      answerDisplay: `x = ${x.toTex()}`,
      inputHint: "A whole number or a fraction like 5/2",
      hints: [
        difficulty === 3 ? "Isolate the logarithm first: undo the added constant, then the multiplier." : "Rewrite the log equation in exponential form.",
        `$\\log_{${b}}(u) = k$ means $${b}^{k} = u$. The base stays the base.`,
        `Your argument must equal $${b}^{${k}} = ${bk.toTex()}$. Solve $${argTex(A, B)} = ${bk.toTex()}$.`,
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["order-of-operations", "concept-misread"],
      params: { b, k, A, B, c, d, e, x: x.toString() },
    };
  },
  verify(q) {
    const p = q.params as { b: number; k: number; A: number; B: number; c: number; d: number; e: number; x: string };
    const x = fromFracString(p.x);
    const arg = p.A * x + p.B;
    if (!(arg > 0)) return ["argument not positive"];
    const lhs = p.c * (Math.log(arg) / Math.log(p.b)) + p.d;
    return Math.abs(lhs - p.e) < 1e-9 ? [] : [`LHS ${lhs} != ${p.e}`];
  },
};

/* ---------------------------------------------------------------- extraneous */

interface ExtCase {
  tex: string;
  roots: number[];
  valid: number[];
  steps: { text: string; math?: string }[];
  /** True arguments at each root (for CHECK text). */
  check: (r: number) => string;
  /** Plain numbers for verify. */
  p: number;
  q: number;
  b: number;
  k: number;
  form: "product" | "quotient" | "log-rhs";
  r?: number;
}

function lab(p: number): string {
  return p === 0 ? "x" : p > 0 ? `x+${p}` : `x-${-p}`;
}

function isSquare(n: number): boolean {
  const s = Math.round(Math.sqrt(n));
  return s * s === n;
}

export const solveLogExtraneous: QuestionTemplate = {
  id: "u3.solve-log.extraneous",
  skillId: "u3.solve-log",
  title: "Combine logs and reject extraneous solutions",
  difficulties: [3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const cases: ExtCase[] = [];
    const form: ExtCase["form"] = difficulty === 3 ? "product" : difficulty === 4 ? rng.pick(["product", "quotient"] as const) : rng.pick(["log-rhs", "quotient", "product"] as const);
    const bases = [2, 3, 5, 10];
    for (const b of bases) {
      for (const k of [1, 2]) {
        const bk = b ** k;
        if (bk > 100) continue;
        for (let p = -8; p <= 8; p++) {
          for (let q = -8; q <= 8; q++) {
            if (form === "product" && p <= q) continue; // symmetric; keep p > q
            if (form === "product") {
              const disc = (p - q) ** 2 + 4 * bk;
              if (!isSquare(disc)) continue;
              const s = Math.sqrt(disc);
              const r1 = (-(p + q) + s) / 2;
              const r2 = (-(p + q) - s) / 2;
              if (!Number.isInteger(r1) || !Number.isInteger(r2)) continue;
              const roots = [r2, r1];
              const valid = roots.filter((r) => r + p > 0 && r + q > 0);
              cases.push({
                tex: `${logTex(b, polyTex([1, p]), true)} + ${logTex(b, polyTex([1, q]), true)} = ${k}`,
                roots,
                valid,
                steps: [],
                check: (r) => `$${lab(p)}=${r + p}$ and $${lab(q)}=${r + q}$`,
                p,
                q,
                b,
                k,
                form: "product",
              });
            } else if (form === "quotient") {
              if (p === q) continue;
              if ((p - bk * q) % (bk - 1) !== 0) continue;
              const r = (p - bk * q) / (bk - 1);
              const valid = r + p > 0 && r + q > 0 ? [r] : [];
              cases.push({
                tex: `${logTex(b, polyTex([1, p]), true)} - ${logTex(b, polyTex([1, q]), true)} = ${k}`,
                roots: [r],
                valid,
                steps: [],
                check: (rr) => `$${lab(p)}=${rr + p}$ and $${lab(q)}=${rr + q}$`,
                p,
                q,
                b,
                k,
                form: "quotient",
              });
            }
          }
        }
      }
    }
    if (form === "log-rhs") {
      for (const b of bases) {
        for (let p = -8; p <= 8; p++) {
          for (let q = -8; q < p; q++) {
            for (let rr = 2; rr <= 40; rr++) {
              const disc = (p - q) ** 2 + 4 * rr;
              if (!isSquare(disc)) continue;
              const s = Math.sqrt(disc);
              const r1 = (-(p + q) + s) / 2;
              const r2 = (-(p + q) - s) / 2;
              if (!Number.isInteger(r1)) continue;
              const roots = [r2, r1];
              const valid = roots.filter((r) => r + p > 0 && r + q > 0);
              cases.push({
                tex: `${logTex(b, polyTex([1, p]), true)} + ${logTex(b, polyTex([1, q]), true)} = ${logTex(b, `${rr}`, true)}`,
                roots,
                valid,
                steps: [],
                check: (r) => `$${lab(p)}=${r + p}$ and $${lab(q)}=${r + q}$`,
                p,
                q,
                b,
                k: 0,
                form: "log-rhs",
                r: rr,
              });
            }
          }
        }
      }
    }
    // d5 prefers equations with no solution at all (quotient) sometimes, d4 mostly one-valid-one-extraneous
    let pool = cases;
    if (form === "quotient") {
      const wantNone = rng.chance(difficulty === 5 ? 0.5 : 0.3);
      const filtered = cases.filter((c) => (c.valid.length === 0) === wantNone);
      if (filtered.length) pool = filtered;
    }
    const c = rng.pick(pool);
    const spec = {
      kind: "set" as const,
      values: c.valid,
      display: c.valid.length === 0 ? "\\text{no solution}" : c.valid.map((v) => `x=${v}`).join(",\\ "),
    };
    const dist: Distractor[] = [];
    if (c.roots.length === 2) {
      dist.push({ value: `${c.roots[0]}, ${c.roots[1]}`, misconception: "extraneous-solution", feedback: "Check BOTH roots in the original equation: a root that makes an argument negative is extraneous." });
      const bad = c.roots.find((r) => !c.valid.includes(r))!;
      dist.push({ value: String(bad), misconception: "extraneous-solution", feedback: `$x=${bad}$ makes the arguments negative (${c.check(bad).replace(/\$/g, "")}); you cannot take the log of a negative number.` });
    } else if (c.valid.length === 0) {
      dist.push({ value: String(c.roots[0]), misconception: "extraneous-solution", feedback: "Substitute into the original equation: at least one argument is negative, so this is extraneous and there is NO solution." });
    } else {
      dist.push({ value: "no solution", misconception: "concept-misread", feedback: "Check the argument values at your solution; they are positive, so it works." });
    }
    const b = c.b;
    const condensed =
      c.form === "product"
        ? `${logTex(b, `(${polyTex([1, c.p])})(${polyTex([1, c.q])})`, true)} = ${c.k}`
        : c.form === "quotient"
          ? `${logTex(b, `\\frac{${polyTex([1, c.p])}}{${polyTex([1, c.q])}}`, true)} = ${c.k}`
          : `${logTex(b, `(${polyTex([1, c.p])})(${polyTex([1, c.q])})`, true)} = ${logTex(b, `${c.r}`, true)}`;
    const exponential =
      c.form === "product"
        ? `(${polyTex([1, c.p])})(${polyTex([1, c.q])}) = ${b ** c.k}`
        : c.form === "quotient"
          ? `${polyTex([1, c.p])} = ${b ** c.k}(${polyTex([1, c.q])})`
          : `(${polyTex([1, c.p])})(${polyTex([1, c.q])}) = ${c.r}`;
    const steps: { text: string; math?: string }[] = [
      { text: c.form === "quotient" ? "Quotient rule: combine the two logs into one." : "Product rule: combine the two logs into one.", math: condensed },
      { text: c.form === "log-rhs" ? "Same base and one log on each side: set the arguments equal." : "Rewrite in exponential form.", math: exponential },
      { text: c.form === "quotient" ? "Solve the linear equation." : "Expand, move everything to one side and factor.", math: c.roots.map((r) => `x=${r}`).join("\\ \\text{ or }\\ ") },
      ...c.roots.map((r) => ({
        text: `CHECK $x=${r}$ in the ORIGINAL equation: ${c.check(r)} ${c.valid.includes(r) ? "are both positive, so it is a solution." : "are not both positive, so it is extraneous."}`,
      })),
      { text: "Keep only the valid solution(s).", math: spec.display },
    ];
    return {
      prompt: `Solve for $x$. Check your answers in the original equation and list every valid solution (write no solution if none work).\n\n$$${c.tex}$$`,
      answer: spec,
      answerDisplay: spec.display,
      inputHint: "List valid solutions, like 5, or write no solution",
      hints: [
        "Use the product or quotient rule to write the left side as a single logarithm.",
        "Rewrite in exponential form (or, with one log on each side, set the arguments equal) and solve.",
        "CHECK: substitute each answer into the original arguments. Every argument must be positive.",
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["extraneous-solution", "log-rules"],
      params: { p: c.p, q: c.q, b: c.b, k: c.k, form: c.form, r: c.r ?? null, roots: c.roots, valid: c.valid },
    };
  },
  verify(q) {
    const p = q.params as { p: number; q: number; b: number; k: number; form: string; r: number | null; roots: number[]; valid: number[] };
    const probs: string[] = [];
    const L = (v: number) => Math.log(v) / Math.log(p.b);
    const truth: number[] = [];
    for (const r of p.roots) {
      const a1 = r + p.p;
      const a2 = r + p.q;
      if (!(a1 > 0 && a2 > 0)) continue;
      const lhs = p.form === "quotient" ? L(a1) - L(a2) : L(a1) + L(a2);
      const rhs = p.form === "log-rhs" ? L(p.r!) : p.k;
      if (Math.abs(lhs - rhs) < 1e-9) truth.push(r);
    }
    if (JSON.stringify(truth) !== JSON.stringify(p.valid)) probs.push(`truth ${truth} vs ${p.valid}`);
    return probs;
  },
};

/* ---------------------------------------------------------------- variable base */

export const solveLogVariableBase: QuestionTemplate = {
  id: "u3.solve-log.variable-base",
  skillId: "u3.solve-log",
  title: "Log equation with a variable base",
  difficulties: [4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 140,
  generate({ rng, difficulty }) {
    let r1 = 3;
    let r2 = -1;
    do {
      r1 = rng.int(3, 10);
      r2 = -rng.int(1, 9);
    } while (r1 + r2 === 0);
    const A = r1 + r2;
    const B = -r1 * r2;
    const arg = argTex(A, B);
    const mult = difficulty === 5 ? rng.pick([2, 3, 4]) : 1;
    const eq = mult === 1 ? `\\log_{x}\\left(${arg}\\right) = 2` : `${mult}\\log_{x}\\left(${arg}\\right) = ${2 * mult}`;
    const spec = { kind: "set" as const, values: [r1], display: `x=${r1}` };
    const dist: Distractor[] = [
      { value: `${r1}, ${r2}`, misconception: "extraneous-solution", feedback: `$x=${r2}$ would be a NEGATIVE base. A log base must be positive (and not 1).` },
      { value: String(r2), misconception: "extraneous-solution", feedback: "A base cannot be negative, so this root is extraneous. Check the other root." },
      { value: "no solution", misconception: "concept-misread", feedback: `$x=${r1}$ works: the base is positive and the argument is ${r1 * r1}.` },
    ];
    const steps: { text: string; math?: string }[] = [];
    if (mult !== 1) steps.push({ text: `Isolate the log: divide both sides by ${mult}.`, math: `\\log_{x}\\left(${arg}\\right) = 2` });
    steps.push({ text: "Rewrite in exponential form: the BASE $x$ is raised to the log value 2.", math: `x^{2} = ${arg}` });
    steps.push({ text: "Move everything to one side and factor.", math: `x^{2} ${A > 0 ? "-" : "+"} ${Math.abs(A) === 1 ? "" : Math.abs(A)}x ${B > 0 ? "-" : "+"} ${Math.abs(B)} = 0\\ \\Rightarrow\\ ${factorTex(r1)}${factorTex(r2)} = 0` });
    steps.push({ text: `CHECK: a log base must be positive and not 1. $x=${r2}$ gives a negative base, so reject it. $x=${r1}$ gives argument ${r1 * r1} and a valid base.` });
    return {
      prompt: `Solve for $x$. List every valid solution.\n\n$$${eq}$$`,
      answer: spec,
      answerDisplay: `x = ${r1}`,
      inputHint: "List valid solutions only, like 7",
      hints: [
        "Rewrite in exponential form. Which number is the base?",
        `The base is $x$, so $\\log_x(u)=2$ means $x^{2}=u$. Solve the quadratic.`,
        "A logarithm's base must be positive and not equal to 1. Reject any root that breaks that rule.",
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["extraneous-solution", "domain-restriction"],
      params: { r1, r2, A, B, mult },
    };
  },
  verify(q) {
    const p = q.params as { r1: number; r2: number; A: number; B: number };
    const probs: string[] = [];
    // x^2 = A x + B at both roots; only the positive root has a legal base.
    for (const r of [p.r1, p.r2]) if (r * r !== p.A * r + p.B) probs.push(`x=${r} is not a root`);
    if (!(p.r1 > 0 && p.r1 !== 1 && p.r2 < 0)) probs.push("root classification wrong");
    if (Math.abs(Math.log(p.A * p.r1 + p.B) / Math.log(p.r1) - 2) > 1e-9) probs.push("log_x(arg) != 2 at r1");
    return probs;
  },
};

/* ---------------------------------------------------------------- quadratic argument */

export const solveLogQuadratic: QuestionTemplate = {
  id: "u3.solve-log.quadratic-argument",
  skillId: "u3.solve-log",
  title: "Log equation with a quadratic argument",
  difficulties: [3, 4],
  formats: ["set"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    let r1 = 0;
    let r2 = 0;
    do {
      r1 = rng.int(-8, 8);
      r2 = rng.int(-8, 8);
    } while (r1 >= r2);
    const b = rng.pick(difficulty === 3 ? [2, 3, 5, 10] : [2, 3, 4, 5]);
    const k = rng.pick([1, 2]);
    const bk = b ** k;
    const p = -(r1 + r2);
    const qc = r1 * r2 + bk;
    const c = difficulty === 4 ? rng.pick([2, 3, -2, 4]) : 1;
    const d = difficulty === 4 ? rng.nonZero(6) : 0;
    const e = c * k + d;
    const arg = polyTex([1, p, qc]);
    const lhs = difficulty === 4 ? `${c}${logTex(b, arg, true)} ${d < 0 ? "-" : "+"} ${Math.abs(d)}` : logTex(b, arg, true);
    const spec = { kind: "set" as const, values: [r1, r2], display: `x=${r1}\\ \\text{or}\\ x=${r2}` };
    const dist: Distractor[] = [
      { value: String(r1), misconception: "missed-solution", feedback: "The quadratic has two roots, and BOTH keep the argument positive (it equals " + bk + " at each)." },
      { value: String(r2), misconception: "missed-solution", feedback: "The quadratic has two roots, and BOTH keep the argument positive (it equals " + bk + " at each)." },
      { value: `${-r1}, ${-r2}`, misconception: "sign-error", feedback: "Check the signs when you factor: the roots are the numbers that make each factor zero." },
    ];
    const quadTex = `${polyTex([1, p, qc - bk])} = 0`;
    const steps: { text: string; math?: string }[] = [];
    if (difficulty === 4) steps.push({ text: `Isolate the log: ${d > 0 ? "subtract" : "add"} $${Math.abs(d)}$ and divide by $${c}$.`, math: `${logTex(b, arg, true)} = ${k}` });
    steps.push({ text: "Rewrite in exponential form.", math: `${arg} = ${b}^{${k}} = ${bk}` });
    steps.push({ text: "Set the quadratic equal to zero and factor.", math: `${quadTex}\\ \\Rightarrow\\ ${factorTex(r1)}${factorTex(r2)} = 0` });
    steps.push({ text: `CHECK: at either root the argument equals ${bk} > 0, so both solutions are valid.`, math: `x=${r1}\\ \\text{or}\\ x=${r2}` });
    return {
      prompt: `Solve for $x$. List all solutions.\n\n$$${lhs} = ${e}$$`,
      answer: spec,
      answerDisplay: spec.display,
      inputHint: "List both solutions, like -3, 5",
      hints: [
        difficulty === 4 ? "Isolate the log first." : "Rewrite in exponential form.",
        "The argument must equal a power of the base. Set the quadratic expression equal to that number.",
        "Move everything to one side, factor, and use the zero-product property. Then check both roots.",
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["missed-solution", "factoring-error"],
      params: { r1, r2, b, k, p, qc, c, d, e },
    };
  },
  verify(q) {
    const p = q.params as { r1: number; r2: number; b: number; k: number; p: number; qc: number; c: number; d: number; e: number };
    const probs: string[] = [];
    for (const r of [p.r1, p.r2]) {
      const arg = r * r + p.p * r + p.qc;
      if (!(arg > 0)) probs.push(`argument ${arg} at ${r}`);
      const lhs = p.c * (Math.log(arg) / Math.log(p.b)) + p.d;
      if (Math.abs(lhs - p.e) > 1e-9) probs.push(`LHS ${lhs} != ${p.e} at ${r}`);
    }
    return probs;
  },
};

/* ---------------------------------------------------------------- natural log */

export const solveLogNatural: QuestionTemplate = {
  id: "u3.solve-log.natural",
  skillId: "u3.solve-log",
  title: "Natural log equations",
  difficulties: [3, 4, 5],
  formats: ["numeric"],
  calculator: "required",
  seconds: 120,
  generate({ rng, difficulty }) {
    if (difficulty <= 4) {
      const a = difficulty === 3 ? 1 : rng.pick([2, 3, 5, -2, -3, 4]);
      const cc = rng.pick([1, 2, 3, 4, 5, -1, -2]);
      const dd = rng.nonZero(9);
      const f = difficulty === 3 ? 0 : rng.nonZero(8);
      let g = rng.int(-2, 5);
      for (let guard = 0; Math.abs((g - f) / a) > 4 && guard < 100; guard++) g = rng.int(-2, 12);
      const t = (g - f) / a;
      const x = (Math.exp(t) - dd) / cc;
      const arg = argTex(cc, dd);
      const lhs = difficulty === 3 ? `\\ln\\left(${arg}\\right)` : `${a === 1 ? "" : a}\\ln\\left(${arg}\\right) ${f < 0 ? "-" : "+"} ${Math.abs(f)}`;
      const rounded = fixed(x, 3);
      const spec = { kind: "numeric" as const, value: x, places: 3, display: `${rounded}` };
      const dist: Distractor[] = [
        { value: String(roundTo((10 ** t - dd) / cc, 3)), misconception: "concept-misread", feedback: "$\\ln$ is base $e$: undo it with $e^{(\\cdot)}$, not $10^{(\\cdot)}$." },
        { value: String(roundTo((Math.exp(t) + dd) / cc, 3)), misconception: "sign-error", feedback: `Subtract ${dd} (undo the addition) after rewriting; watch the sign.` },
        { value: String(roundTo(Math.exp(t) - dd / cc, 3)), misconception: "order-of-operations", feedback: `Divide the WHOLE side $e^{${roundTo(t, 3)}} - ${dd}$ by ${cc}.` },
      ];
      if (difficulty >= 4) dist.push({ value: String(roundTo((Math.exp(g) - dd) / cc, 3)), misconception: "order-of-operations", feedback: "Isolate the $\\ln$ term first: subtract the constant and divide by the coefficient before rewriting." });
      const steps: { text: string; math?: string }[] = [];
      if (difficulty >= 4) steps.push({ text: `Isolate the log: ${f > 0 ? "subtract" : "add"} $${Math.abs(f)}$, then divide by $${a}$.`, math: `\\ln\\left(${arg}\\right) = ${new Frac(g - f, a).toTex()}` });
      steps.push({ text: "Rewrite in exponential form with base $e$.", math: `${arg} = e^{${new Frac(g - f, a).toTex()}}` });
      steps.push({ text: "Solve for $x$ using a calculator, keeping full precision.", math: `x = \\frac{e^{${new Frac(g - f, a).toTex()}} ${dd < 0 ? "+" : "-"} ${Math.abs(dd)}}{${cc}} \\approx ${rounded}` });
      steps.push({ text: `CHECK: the argument ${arg.replace("x", `(${rounded})`)} equals $e^{${new Frac(g - f, a).toTex()}} > 0$, so the answer is valid.` });
      return {
        prompt: `Solve for $x$. Round to three decimal places.\n\n$$${lhs} = ${g}$$`,
        answer: spec,
        answerDisplay: `x \\approx ${rounded}`,
        calculator: "required",
        inputHint: "A decimal rounded to 3 places",
        hints: [
          difficulty >= 4 ? "Isolate the $\\ln$ term first." : "Rewrite in exponential form. What is the base of $\\ln$?",
          "$\\ln(u) = t$ means $u = e^{t}$.",
          `Set $${arg} = e^{t}$ and solve the linear equation; enter $e^{t}$ with the e^x key.`,
        ],
        solution: steps,
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["order-of-operations", "rounding"],
        params: { kind: "single", a, cc, dd, f, g, x },
      };
    }
    // d5: ln(x) + ln(x + p) = q  → x^2 + p x - e^q = 0, positive root only
    const p = rng.pick([2, 3, 4, 5, 6, 8]);
    const qv = rng.pick([1, 2, 3, 4]);
    const E = Math.exp(qv);
    const x = (-p + Math.sqrt(p * p + 4 * E)) / 2;
    const xNeg = (-p - Math.sqrt(p * p + 4 * E)) / 2;
    const rounded = fixed(x, 3);
    const spec = { kind: "numeric" as const, value: x, places: 3, display: `${rounded}` };
    const dist: Distractor[] = [
      { value: String(roundTo(xNeg, 3)), misconception: "extraneous-solution", feedback: "That root makes $\\ln(x)$ meaningless (negative argument). Keep only the positive root." },
      { value: String(roundTo(E - p, 3)), misconception: "log-rules", feedback: "$\\ln x + \\ln(x+p) = \\ln\\big(x(x+p)\\big)$: multiply the arguments, which gives a quadratic." },
      { value: String(roundTo((-p + Math.sqrt(p * p + 4 * qv)) / 2, 3)), misconception: "concept-misread", feedback: `The product equals $e^{${qv}}$, not ${qv}.` },
    ];
    return {
      prompt: `Solve for $x$ and reject any extraneous solution. Round to three decimal places.\n\n$$\\ln(x) + \\ln(x ${p >= 0 ? "+" : "-"} ${Math.abs(p)}) = ${qv}$$`,
      answer: spec,
      answerDisplay: `x \\approx ${rounded}`,
      calculator: "required",
      inputHint: "A decimal rounded to 3 places",
      hints: [
        "Combine the two logs with the product rule.",
        `Rewrite $\\ln\\big(x(x+${p})\\big)=${qv}$ as $x(x+${p}) = e^{${qv}}$, which is a quadratic.`,
        "Use the quadratic formula, then check that x makes both arguments positive.",
      ],
      solution: [
        { text: "Product rule: combine into one log.", math: `\\ln\\big(x(x+${p})\\big) = ${qv}` },
        { text: "Rewrite in exponential form and move everything to one side.", math: `x^{2} + ${p}x - e^{${qv}} = 0` },
        { text: "Quadratic formula with $a=1$, $b=" + p + "$, $c=-e^{" + qv + "}$.", math: `x = \\frac{-${p} \\pm \\sqrt{${p * p} + 4e^{${qv}}}}{2}\\approx ${rounded}\\ \\text{or}\\ ${roundTo(xNeg, 3)}` },
        { text: `CHECK: the negative root makes $\\ln(x)$ meaningless (negative argument), so reject it. Keep $x \\approx ${rounded}$.` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["extraneous-solution", "log-rules"],
      params: { kind: "product", p, qv, x },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; a?: number; cc?: number; dd?: number; f?: number; g?: number; p?: number; qv?: number; x: number };
    if (p.kind === "single") {
      const arg = p.cc! * p.x + p.dd!;
      if (!(arg > 0)) return ["argument not positive"];
      const lhs = p.a! * Math.log(arg) + p.f!;
      return Math.abs(lhs - p.g!) < 1e-9 ? [] : [`LHS ${lhs} != ${p.g}`];
    }
    if (!(p.x > 0)) return ["x not positive"];
    const lhs = Math.log(p.x) + Math.log(p.x + p.p!);
    return Math.abs(lhs - p.qv!) < 1e-9 ? [] : [`LHS ${lhs} != ${p.qv}`];
  },
};

