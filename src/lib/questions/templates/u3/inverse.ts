/**
 * u3.exp-log-inverse: inverses of exponential and logarithmic functions
 * (swap x and y, isolate the exp/log piece first, then rewrite), their domains
 * and ranges, and the cancellation identities log_b(b^x) = x and b^(log_b x) = x.
 */
import { Frac, frac } from "@/lib/math/frac";
import { num, polyPlain } from "@/lib/math/tex";
import { evaluate, parseExpression } from "../../validate/parse";
import type { Distractor, IntervalPart, QuestionTemplate } from "../../types";
import { argPlain, argTex, cleanDistractors, expTermTex, intervalTex, logPlain, logTex, plusConst, quotTex, undoText, type Base } from "./util";

const bPlain = (b: Base) => (b === "e" ? "e" : `${b}`);
const bVal = (b: Base) => (b === "e" ? Math.E : b);

/** "str - d" / "str + |d|" in plain text (d = 0 gives str). */
function minusPlain(str: string, d: number): string {
  return d === 0 ? str : d > 0 ? `${str} - ${d}` : `${str} + ${-d}`;
}

/** "str - d" in LaTeX. */
function minusTex(str: string, d: number): string {
  return d === 0 ? str : d > 0 ? `${str} - ${d}` : `${str} + ${-d}`;
}

/* ------------------------------------------------------------------ */
/* inverse of an exponential                                           */
/* ------------------------------------------------------------------ */

export const inverseOfExp: QuestionTemplate = {
  id: "u3.exp-log-inverse.inverse-exp",
  skillId: "u3.exp-log-inverse",
  title: "Inverse of an exponential function",
  difficulties: [2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(difficulty === 2 ? [2, 3, 4, 5, 10, "e"] : [2, 3, 4, 5, 6, 10, "e"]);
    let a: Frac = frac(1);
    let c = 1;
    let d = 0;
    const k = rng.nonZero(difficulty === 2 ? 6 : 9);
    if (difficulty >= 3) {
      a = rng.pick([frac(2), frac(3), frac(4), frac(5), frac(-1), frac(-2), frac(-3), frac(1, 2)]);
      if (difficulty === 3) c = 1;
      if (difficulty === 3) d = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
    }
    if (difficulty === 4) {
      c = rng.pick([2, 3, 4]);
      d = rng.nonZero(5);
      if (a.toNumber() === 1) a = frac(rng.pick([2, 3, 5]));
    }
    const aN = a.toNumber();
    const fTex = plusConst(expTermTex(a, base, argTex(c, d)), k);
    const logArg = (aN === 1 ? polyPlain([1, -k]) : `(${polyPlain([1, -k])})/(${a.toString()})`);
    const L = logPlain(base, logArg);
    const numer = minusPlain(L, d);
    const expr = c === 1 ? numer : `(${numer})/${c}`;
    const invArgTex = quotTex(argTex(1, -k), a);
    const invNumer = minusTex(logTex(base, invArgTex), d);
    const invTex = c === 1 ? invNumer : `\\frac{${invNumer}}{${c}}`;
    const fPlain = `${aN === 1 ? "" : `(${a.toString()})*`}${bPlain(base)}^(${argPlain(c, d)})${k > 0 ? "+" : "-"}${Math.abs(k)}`;
    const win = aN > 0 ? { min: k + 0.5, max: k + 8 } : { min: k - 8, max: k - 0.5 };

    const spec = {
      kind: "expression" as const,
      expr,
      variables: ["x"],
      sample: win,
      labels: ["f^-1(x)", "y"],
      display: `f^{-1}(x) = ${invTex}`,
    };
    const wrongNoA = minusPlain(logPlain(base, polyPlain([1, -k])), d);
    const dist: Distractor[] = [
      {
        value: c === 1 ? wrongNoA : `(${wrongNoA})/${c}`,
        misconception: "inverse-procedure",
        feedback: aN === 1 ? "Check the order: isolate the exponential first." : `After subtracting $${num(k)}$ you must also divide by the coefficient $${a.toTex()}$ BEFORE rewriting in log form.`,
      },
      {
        value: (() => {
          const arg2 = aN === 1 ? polyPlain([1, k]) : `(${polyPlain([1, k])})/(${a.toString()})`;
          const n2 = minusPlain(logPlain(base, arg2), d);
          return c === 1 ? n2 : `(${n2})/${c}`;
        })(),
        misconception: "sign-error",
        feedback: `To undo ${k > 0 ? "adding" : "subtracting"} $${Math.abs(k)}$, do the opposite: subtract $${k}$ from both sides, giving $x ${k > 0 ? "-" : "+"} ${Math.abs(k)}$.`,
      },
      {
        value: d !== 0 ? (c === 1 ? `${logPlain(base, logArg)} ${d > 0 ? "+" : "-"} ${Math.abs(d)}` : `(${logPlain(base, logArg)} ${d > 0 ? "+" : "-"} ${Math.abs(d)})/${c}`) : c !== 1 ? logPlain(base, logArg) : `${logPlain(base, "x")} - ${k}`,
        misconception: d !== 0 || c !== 1 ? "sign-error" : "inverse-procedure",
        feedback: d !== 0 ? "The exponent is $" + argTex(c, d) + "$: SUBTRACT the constant $" + d + "$ from the log result, then divide by $" + c + "$." : c !== 1 ? "The exponent is $" + c + "x$, so divide the log by $" + c + "$." : "Subtract the constant from $x$ BEFORE taking the log, not after.",
      },
      {
        value: `1/(${fPlain})`,
        misconception: "inverse-procedure",
        feedback: "$f^{-1}(x)$ is the inverse FUNCTION, not the reciprocal $\\frac{1}{f(x)}$. Swap $x$ and $y$ and solve for $y$.",
      },
    ];

    const stepsAfterSwap: { text: string; math?: string }[] = [
      { text: "Replace $f(x)$ with $y$, then swap $x$ and $y$.", math: `x = ${plusConst(expTermTex(a, base, argTex(c, d, "y")), k)}` },
      { text: `Isolate the exponential: ${undoText(k)}${aN !== 1 ? ` and divide by $${a.toTex()}$` : ""} on both sides first.`, math: `${invArgTex} = ${baseTex2(base)}^{${argTex(c, d, "y")}}` },
      { text: "Rewrite in logarithmic form (the base stays the base).", math: `${argTex(c, d, "y")} = ${logTex(base, invArgTex)}` },
      ...(c !== 1 || d !== 0 ? [{ text: `Solve for $y$: ${d !== 0 ? `${d > 0 ? "subtract" : "add"} $${Math.abs(d)}$` : ""}${d !== 0 && c !== 1 ? ", then " : ""}${c !== 1 ? `divide by $${c}$` : ""}.`, math: `y = ${invTex}` }] : []),
      { text: "Name the result $f^{-1}(x)$.", math: `f^{-1}(x) = ${invTex}` },
    ];

    return {
      prompt: `Find the inverse of $f(x) = ${fTex}$.\n\nWrite $f^{-1}(x)$ using log notation (for example $\\log_2$ is typed log_2(...), natural log is ln(...)).`,
      answer: spec,
      answerDisplay: `f^{-1}(x) = ${invTex}`,
      inputHint: "Type like log_2((x-3)/4)+1 or ln(x)/2",
      hints: [
        "Replace $f(x)$ with $y$ and swap $x$ and $y$.",
        "Isolate the exponential part first: undo the added constant, then the multiplier. Only then rewrite in log form.",
        `After isolating you have ${baseTex2(base)} raised to $${argTex(c, d, "y")}$. Rewrite that as a log, then finish solving for $y$.`,
      ],
      solution: stepsAfterSwap,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["inverse-procedure", "sign-error"],
      params: { base, a: a.toString(), c, d, k },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; a: string; c: number; d: number; k: number };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const [an, ad] = p.a.split("/").map(Number);
    const a = (an ?? 1) / (ad ?? 1);
    const inv = parseExpression(q.answer.expr, ["x"]);
    const problems: string[] = [];
    const lo = q.answer.sample!.min;
    for (const t of [0.7, 1.9, 3.3, 5.5, 7.5]) {
      const x = lo + t;
      const y = evaluate(inv, { x });
      if (typeof y !== "number") return ["inverse not real"];
      const back = a * bVal(p.base) ** (p.c * y + p.d) + p.k;
      if (Math.abs(back - x) > 1e-7 * Math.max(1, Math.abs(x))) problems.push(`f(f^-1(${x})) = ${back}`);
    }
    return problems;
  },
};

function baseTex2(b: Base): string {
  return b === "e" ? "e" : `${b}`;
}

/* ------------------------------------------------------------------ */
/* inverse of a logarithm                                              */
/* ------------------------------------------------------------------ */

export const inverseOfLog: QuestionTemplate = {
  id: "u3.exp-log-inverse.inverse-log",
  skillId: "u3.exp-log-inverse",
  title: "Inverse of a logarithmic function",
  difficulties: [2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(difficulty === 2 ? [2, 3, 5, 10, "e"] : [2, 3, 4, 5, 6, 10, "e"]);
    let a: Frac = frac(1);
    let c = 1;
    let d = 0;
    const k = rng.nonZero(difficulty === 2 ? 6 : 8);
    if (difficulty === 2) d = rng.pick([0, -1, -2, -3, 1, 2, 3]);
    if (difficulty >= 3) {
      a = rng.pick([frac(2), frac(3), frac(4), frac(-1), frac(-2), frac(1, 2), frac(5)]);
      d = rng.pick([-4, -3, -2, -1, 1, 2, 3]);
    }
    if (difficulty === 4) {
      c = rng.pick([2, 3, 4, 5]);
      d = rng.nonZero(7);
    }
    const aN = a.toNumber();
    const fTex = plusConst(`${aN === 1 ? "" : aN === -1 ? "-" : a.toTex()}${logTex(base, argTex(c, d))}`, k);
    const expo = aN === 1 ? polyPlain([1, -k]) : `(${polyPlain([1, -k])})/(${a.toString()})`;
    const B = `${bPlain(base)}^(${expo})`;
    const numer = minusPlain(B, d);
    const expr = c === 1 ? numer : `(${numer})/${c}`;
    const expoTex = quotTex(argTex(1, -k), a);
    const invNumer = minusTex(`${baseTex2(base)}^{${expoTex}}`, d);
    const invTex = c === 1 ? invNumer : `\\frac{${invNumer}}{${c}}`;
    const spec = {
      kind: "expression" as const,
      expr,
      variables: ["x"],
      sample: { min: k - 3, max: k + 3 },
      labels: ["f^-1(x)", "y"],
      display: `f^{-1}(x) = ${invTex}`,
    };
    const wrapC = (s: string) => (c === 1 ? s : `(${s})/${c}`);
    const dist: Distractor[] = [
      {
        value: wrapC(minusPlain(`${bPlain(base)}^(${polyPlain([1, -k])})`, d)),
        misconception: "inverse-procedure",
        feedback: aN === 1 ? "Check the order: isolate the log, then rewrite as a power." : `You must divide by $${a.toTex()}$ before rewriting. The WHOLE side $\\frac{${argTex(1, -k)}}{${a.toTex()}}$ is the exponent.`,
      },
      {
        value: wrapC(minusPlain(`${bPlain(base)}^(${aN === 1 ? polyPlain([1, k]) : `(${polyPlain([1, k])})/(${a.toString()})`})`, d)),
        misconception: "sign-error",
        feedback: `To undo ${k > 0 ? "adding" : "subtracting"} $${Math.abs(k)}$ outside the log, do the opposite operation on $x$.`,
      },
      {
        value: d !== 0 ? wrapC(`${B} ${d > 0 ? "+" : "-"} ${Math.abs(d)}`) : c !== 1 ? B : `${bPlain(base)}^x - ${k}`,
        misconception: "sign-error",
        feedback: d !== 0 ? `The log's argument is $${argTex(c, d)}$. After rewriting you must UNDO the ${d > 0 ? "addition" : "subtraction"} of $${Math.abs(d)}$.` : c !== 1 ? `The argument is $${c}x$, so divide by $${c}$ at the end.` : "Subtract the outside constant BEFORE rewriting as a power.",
      },
    ];
    const steps: { text: string; math?: string }[] = [
      { text: "Replace $f(x)$ with $y$ and swap $x$ and $y$.", math: `x = ${plusConst(`${aN === 1 ? "" : aN === -1 ? "-" : a.toTex()}${logTex(base, argTex(c, d, "y"))}`, k)}` },
      { text: `Isolate the log: ${undoText(k)}${aN !== 1 ? ` and divide by $${a.toTex()}$` : ""}.`, math: `${expoTex} = ${logTex(base, argTex(c, d, "y"))}` },
      { text: "Rewrite in exponential form (the base stays the base).", math: `${baseTex2(base)}^{${expoTex}} = ${argTex(c, d, "y")}` },
      ...(c !== 1 || d !== 0 ? [{ text: `Solve for $y$: ${d !== 0 ? `${d > 0 ? "subtract" : "add"} $${Math.abs(d)}$` : ""}${d !== 0 && c !== 1 ? ", then " : ""}${c !== 1 ? `divide by $${c}$` : ""}.`, math: `y = ${invTex}` }] : []),
      { text: "Name the result $f^{-1}(x)$.", math: `f^{-1}(x) = ${invTex}` },
    ];
    return {
      prompt: `Find the inverse of $f(x) = ${fTex}$.\n\nWrite $f^{-1}(x)$ in terms of $x$ (type e^(...) for powers of $e$).`,
      answer: spec,
      answerDisplay: `f^{-1}(x) = ${invTex}`,
      inputHint: "Type like 2^(x-3)+1 or (e^(x/2)-1)/3",
      hints: [
        "Replace $f(x)$ with $y$ and swap $x$ and $y$.",
        "Isolate the log first (undo the constant, then the multiplier), THEN rewrite in exponential form.",
        `After isolating, the log equals $${expoTex}$. Rewrite it as a power of ${baseTex2(base)}, then solve for $y$.`,
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["inverse-procedure", "sign-error"],
      params: { base, a: a.toString(), c, d, k },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; a: string; c: number; d: number; k: number };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const [an, ad] = p.a.split("/").map(Number);
    const a = (an ?? 1) / (ad ?? 1);
    const inv = parseExpression(q.answer.expr, ["x"]);
    const problems: string[] = [];
    const lo = q.answer.sample!.min;
    for (const t of [0.4, 1.3, 2.9, 4.2, 5.8]) {
      const x = lo + t;
      const y = evaluate(inv, { x });
      if (typeof y !== "number") return ["inverse not real"];
      const arg = p.c * y + p.d;
      const back = a * (Math.log(arg) / Math.log(bVal(p.base))) + p.k;
      if (!(arg > 0) || Math.abs(back - x) > 1e-7 * Math.max(1, Math.abs(x))) problems.push(`f(f^-1(${x})) = ${back}`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* domain & range of f and f^-1                                        */
/* ------------------------------------------------------------------ */

const R_LINE: IntervalPart = { lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false };
const above = (v: number): IntervalPart => ({ lo: v, hi: Infinity, loClosed: false, hiClosed: false });
const below = (v: number): IntervalPart => ({ lo: -Infinity, hi: v, loClosed: false, hiClosed: false });

export const inverseDomainRange: QuestionTemplate = {
  id: "u3.exp-log-inverse.domain-range",
  skillId: "u3.exp-log-inverse",
  title: "Domain and range of a function and its inverse",
  difficulties: [2, 3, 4],
  formats: ["interval"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const isExp = rng.chance(0.5);
    const base: Base = rng.pick<Base>([2, 3, 5, 10, "e"]);
    let fTex: string;
    let domF: IntervalPart;
    let ranF: IntervalPart;
    let params: Record<string, unknown>;
    let why: string;
    if (isExp) {
      const a = difficulty === 2 ? 1 : rng.pick([2, 3, -1, -2, 4, -3]);
      const h = difficulty === 2 ? rng.pick([0, 0, 1, -1, 2]) : rng.nonZero(4);
      const k = rng.nonZero(7);
      fTex = plusConst(expTermTex(a, base, argTex(1, -h)), k);
      domF = R_LINE;
      ranF = a > 0 ? above(k) : below(k);
      why = `The exponential part is always positive, so with ${a > 0 ? "a positive" : "a negative"} coefficient $f(x)$ stays ${a > 0 ? "above" : "below"} the horizontal asymptote $y=${k}$.`;
      params = { type: "exp", base, a, h, k };
    } else {
      const sgn = difficulty === 4 && rng.chance(0.5) ? -1 : 1;
      const cc = difficulty === 2 ? 1 : rng.pick([1, 2, 3]);
      const a = difficulty === 2 ? 1 : rng.pick([2, -1, 3, -2]);
      const p = rng.nonZero(6);
      const k = difficulty === 2 ? rng.nonZero(6) : rng.nonZero(7);
      const c = sgn * cc;
      const d = -c * p;
      fTex = plusConst(`${a === 1 ? "" : a === -1 ? "-" : a}${logTex(base, argTex(c, d))}`, k);
      domF = c > 0 ? above(p) : below(p);
      ranF = R_LINE;
      why = `The argument $${argTex(c, d)}$ must be positive, which gives $x ${c > 0 ? ">" : "<"} ${p}$. A log can output any real number.`;
      params = { type: "log", base, a, c, d, k, p };
    }
    const domI = ranF;
    const ranI = domF;
    const all = difficulty >= 3;
    const parts = [
      ...(all ? [{ id: "df", label: "Domain of $f$", answer: { kind: "interval" as const, parts: [domF], notation: "interval" as const, display: intervalTex([domF]) }, inputHint: "e.g. (3, inf)" }] : []),
      ...(all ? [{ id: "rf", label: "Range of $f$", answer: { kind: "interval" as const, parts: [ranF], notation: "interval" as const, display: intervalTex([ranF]) }, inputHint: "e.g. (-inf, 2)" }] : []),
      { id: "di", label: "Domain of $f^{-1}$", answer: { kind: "interval" as const, parts: [domI], notation: "interval" as const, display: intervalTex([domI]) }, inputHint: "e.g. (3, inf)" },
      { id: "ri", label: "Range of $f^{-1}$", answer: { kind: "interval" as const, parts: [ranI], notation: "interval" as const, display: intervalTex([ranI]) }, inputHint: "e.g. (-inf, inf)" },
    ];
    const disp = `${all ? `D_f=${intervalTex([domF])},\\ R_f=${intervalTex([ranF])},\\ ` : ""}D_{f^{-1}}=${intervalTex([domI])},\\ R_{f^{-1}}=${intervalTex([ranI])}`;
    return {
      prompt: `Let $f(x) = ${fTex}$.\n\n${all ? "Give the domain and range of $f$ and of $f^{-1}$" : "Without finding the inverse, give the domain and range of $f^{-1}$"} in interval notation (type inf for $\\infty$).`,
      answer: { kind: "composite", parts, display: disp },
      answerDisplay: disp,
      hints: [
        "Domain and range of an inverse are the range and domain of the original: they swap.",
        isExp ? "An exponential has an asymptote, which tells you the range." : "The argument of a log must be positive; solve that inequality for the domain.",
        why,
      ],
      solution: [
        { text: why },
        { text: "For a function and its inverse, domain and range swap.", math: `D_{f^{-1}} = R_f,\\qquad R_{f^{-1}} = D_f` },
        { text: "Write each in interval notation (parentheses at asymptote values and at infinity).", math: disp },
      ],
      misconceptions: ["domain-restriction", "interval-notation"],
      params: { ...params, domF, ranF },
    };
  },
  verify(q) {
    const p = q.params as { type: string; base: Base; a: number; h?: number; k: number; c?: number; d?: number; p?: number; domF: IntervalPart; ranF: IntervalPart };
    const probs: string[] = [];
    if (p.type === "exp") {
      const f = (x: number) => p.a * bVal(p.base) ** (x - p.h!) + p.k;
      const far = f(-60);
      if (Math.abs(far - p.k) > 1e-6) probs.push("asymptote at -inf is not k");
      const mid = f(1.5);
      const inside = p.a > 0 ? mid > p.k : mid < p.k;
      if (!inside) probs.push("sample value lies outside claimed range");
      const claimedLow = p.a > 0 ? p.ranF.lo : p.ranF.hi;
      if (claimedLow !== p.k) probs.push("range boundary != k");
    } else {
      const edge = p.c! > 0 ? p.p! + 1e-9 : p.p! - 1e-9;
      if (!(p.c! * edge + p.d! > -1e-8) || Math.abs(p.c! * p.p! + p.d!) > 1e-9) probs.push("argument is not zero at the boundary");
      const bound = p.c! > 0 ? p.domF.lo : p.domF.hi;
      if (bound !== p.p) probs.push("domain boundary != p");
    }
    if (q.answer.kind === "composite") {
      const di = q.answer.parts.find((x) => x.id === "di")!.answer;
      const ri = q.answer.parts.find((x) => x.id === "ri")!.answer;
      if (di.kind !== "interval" || ri.kind !== "interval") probs.push("parts must be intervals");
      else if (JSON.stringify(di.parts) !== JSON.stringify([p.ranF]) || JSON.stringify(ri.parts) !== JSON.stringify([p.domF])) probs.push("inverse domain/range not swapped");
    }
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* cancellation identities                                             */
/* ------------------------------------------------------------------ */

interface CancelParams {
  kind: "logpow" | "powlog" | "logpow-m" | "pow-mlog" | "pow-m-log" | "log-m-pow";
  base: Base;
  m: number;
  p: number;
  q: number;
}

function origValue(p: CancelParams, x: number): number {
  const lg = (b: Base, v: number) => Math.log(v) / Math.log(bVal(b));
  const E = p.p * x + p.q;
  switch (p.kind) {
    case "logpow":
      return lg(p.base, bVal(p.base) ** E);
    case "powlog":
      return bVal(p.base) ** lg(p.base, E);
    case "logpow-m": // log_c((c^m)^E)
      return lg(p.base, (bVal(p.base) ** p.m) ** E);
    case "pow-mlog": // c^(m log_c x)
      return bVal(p.base) ** (p.m * lg(p.base, x));
    case "pow-m-log": // (c^m)^(log_c x)
      return (bVal(p.base) ** p.m) ** lg(p.base, x);
    case "log-m-pow": // log_{c^m}(c^E)
      return lg(bVal(p.base) ** p.m, bVal(p.base) ** E);
  }
}

export const inverseCancel: QuestionTemplate = {
  id: "u3.exp-log-inverse.cancel",
  skillId: "u3.exp-log-inverse",
  title: "Simplify with inverse properties",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    let kind: CancelParams["kind"];
    let base: Base;
    let m = 1;
    let p = 1;
    let q = 0;
    if (difficulty === 1) {
      kind = rng.pick(["logpow", "powlog"] as const);
      base = rng.pick<Base>([2, 3, 5, 10]);
      q = rng.int(1, 6) * (kind === "logpow" ? rng.sign() : 1);
    } else if (difficulty === 2) {
      kind = rng.pick(["logpow", "powlog"] as const);
      base = rng.pick<Base>([2, 3, 5, 10, "e", "e"]);
      p = rng.pick([2, 3, 4, 5]);
      q = rng.int(0, 6) * (kind === "logpow" ? rng.sign() : 1);
      if (kind === "powlog" && q === 0) q = 1;
    } else if (difficulty === 3) {
      kind = rng.pick(["logpow-m", "pow-mlog"] as const);
      if (kind === "logpow-m") {
        base = rng.pick<Base>([2, 3]);
        m = rng.pick([2, 3]);
        p = rng.pick([1, 2]);
        q = rng.nonZero(4);
      } else {
        base = rng.pick<Base>([2, 3, 10, "e"]);
        m = rng.pick([2, 3, 4]);
      }
    } else {
      kind = rng.pick(["pow-m-log", "log-m-pow"] as const);
      base = rng.pick<Base>([2, 3]);
      m = rng.pick([2, 3]);
      p = kind === "log-m-pow" ? rng.pick([1, 2, 3]) : 1;
      q = kind === "log-m-pow" ? rng.nonZero(5) : 0;
    }
    const b = bPlain(base);
    const bT = baseTex2(base);
    const Etex = argTex(p, q);
    const Eplain = argPlain(p, q);
    const inside = kind === "powlog" ? Etex : "x";
    let tex: string;
    let ans: string;
    let ansTex: string;
    let hint: string;
    let steps: { text: string; math?: string }[];
    let dist: Distractor[];
    const isPos = kind === "powlog" || kind === "pow-mlog" || kind === "pow-m-log";
    void inside;
    switch (kind) {
      case "logpow":
        tex = `${logTex(base, `${bT}^{${Etex}}`)}`;
        ans = Eplain;
        ansTex = Etex;
        hint = "The log and the power have the same base, so they undo each other.";
        steps = [
          { text: `Check the bases: the log and the power both use base ${bT}, so they are inverse operations.` },
          { text: "Use $\\log_b\\left(b^{u}\\right) = u$: the log undoes the power of the same base.", math: `${tex} = ${Etex}` },
        ];
        dist = [
          { value: `${b}*(${Eplain})`, misconception: "exponent-rules", feedback: "The base does not multiply the exponent; the log simply returns the exponent." },
          { value: `${logPlain(base, Eplain)}`, misconception: "log-rules", feedback: "Do not take another log: $\\log_b(b^u)$ equals the exponent $u$ exactly." },
        ];
        break;
      case "powlog":
        tex = `${bT}^{${logTex(base, Etex)}}`;
        ans = Eplain;
        ansTex = Etex;
        hint = "A power and a log of the same base undo each other.";
        steps = [
          { text: `Check the bases: the power and the log both use base ${bT}, so they are inverse operations.` },
          { text: "Use $b^{\\log_b(u)} = u$ (valid when $u>0$).", math: `${tex} = ${Etex}` },
        ];
        dist = [
          { value: `${b}*(${Eplain})`, misconception: "exponent-rules", feedback: "The power and the log cancel; nothing multiplies." },
          { value: `${logPlain(base, Eplain)}`, misconception: "log-rules", feedback: "Here the power of the base outside undoes the log inside, leaving just the argument." },
        ];
        break;
      case "logpow-m": {
        const big = (bPlain(base) === "e" ? Math.E : (base as number)) ** m;
        const ex = argTex(p, q);
        tex = `${logTex(base, `${big}^{${ex}}`)}`;
        const a2 = polyPlain([p * m, q * m]);
        ans = a2;
        ansTex = argTex(p * m, q * m);
        hint = `Write ${big} as a power of ${bT} first: $${big} = ${bT}^{${m}}$.`;
        steps = [
          { text: `Rewrite ${big} as a power of ${bT}.`, math: `${big} = ${bT}^{${m}}` },
          { text: "Multiply the exponents (power of a power).", math: `\\left(${bT}^{${m}}\\right)^{${ex}} = ${bT}^{${m}\\left(${ex}\\right)} = ${bT}^{${ansTex}}` },
          { text: "The log undoes the power of its own base.", math: `${tex} = ${ansTex}` },
        ];
        dist = [
          { value: Eplain.length ? argPlain(p, q) : "x", misconception: "exponent-rules", feedback: `The exponent must be multiplied by ${m}, because $${big} = ${bT}^{${m}}$.` },
          { value: polyPlain([p, q * m]), misconception: "distribution", feedback: `Multiply ${m} by the WHOLE exponent, not just one term.` },
        ];
        break;
      }
      case "pow-mlog":
        tex = `${bT}^{${m}\\,${logTex(base, "x")}}`;
        ans = `x^${m}`;
        ansTex = `x^{${m}}`;
        hint = "Use the power rule for logs to move the coefficient inside first.";
        steps = [
          { text: "Power rule: move the coefficient into the log as an exponent.", math: `${m}\\,${logTex(base, "x")} = ${logTex(base, `x^{${m}}`)}` },
          { text: "The power and log of the same base cancel.", math: `${tex} = x^{${m}}` },
        ];
        dist = [
          { value: `${m}*x`, misconception: "log-rules", feedback: "The coefficient becomes an EXPONENT on $x$, not a multiplier." },
          { value: `x/${m}`, misconception: "log-rules", feedback: "Use $m\\log_b x = \\log_b\\left(x^{m}\\right)$." },
        ];
        break;
      case "pow-m-log": {
        const big = (base as number) ** m;
        tex = `${big}^{${logTex(base, "x")}}`;
        ans = `x^${m}`;
        ansTex = `x^{${m}}`;
        hint = `Write ${big} as a power of ${bT}.`;
        steps = [
          { text: `Rewrite ${big} as a power of ${bT}.`, math: `${big} = ${bT}^{${m}}` },
          { text: "Multiply the exponents.", math: `\\left(${bT}^{${m}}\\right)^{\\log_{${bT}}(x)} = ${bT}^{${m}\\log_{${bT}}(x)}` },
          { text: "Move the coefficient inside the log, then cancel.", math: `= ${bT}^{\\log_{${bT}}\\left(x^{${m}}\\right)} = x^{${m}}` },
        ];
        dist = [
          { value: "x", misconception: "exponent-rules", feedback: `Only a matching base cancels. $${big}$ is $${bT}^{${m}}$, which leaves a power on $x$.` },
          { value: `${m}*x`, misconception: "log-rules", feedback: "The factor $m$ ends up as an exponent on $x$." },
        ];
        break;
      }
      default: {
        // log_{c^m}(c^E)
        const big = (base as number) ** m;
        tex = `\\log_{${big}}\\left(${bT}^{${Etex}}\\right)`;
        ans = `(${Eplain})/${m}`;
        ansTex = `\\frac{${Etex}}{${m}}`;
        hint = `Let the log equal $y$: ${big}^y = ${bT}^{${Etex}}. Write ${big} as a power of ${bT}.`;
        steps = [
          { text: `Set the log equal to $y$ and rewrite in exponential form.`, math: `${big}^{y} = ${bT}^{${Etex}}` },
          { text: `Write ${big} as a power of ${bT}.`, math: `\\left(${bT}^{${m}}\\right)^{y} = ${bT}^{${Etex}}\\ \\Rightarrow\\ ${bT}^{${m}y} = ${bT}^{${Etex}}` },
          { text: "Set the exponents equal and solve.", math: `${m}y = ${Etex}\\ \\Rightarrow\\ y = ${ansTex}` },
        ];
        dist = [
          { value: `${m}*(${Eplain})`, misconception: "exponent-rules", feedback: `Since $${big}=${bT}^{${m}}$, the exponent is DIVIDED by ${m}, not multiplied.` },
          { value: Eplain, misconception: "exponent-rules", feedback: `The bases differ (${big} versus ${bT}); account for $${big}=${bT}^{${m}}$.` },
        ];
      }
    }
    void isPos;
    const sample = { min: 0.6, max: 6 };
    const spec = { kind: "expression" as const, expr: ans, variables: ["x"], sample, display: ansTex };
    const params: CancelParams = { kind, base, m, p, q };
    return {
      prompt: `Simplify $${tex}$ (assume $x$ is positive wherever a log or a power of $x$ appears).\n\nWrite your answer as an expression in $x$.`,
      answer: spec,
      answerDisplay: `${tex} = ${ansTex}`,
      inputHint: "An expression in x, like 3x+1 or x^2",
      hints: ["Exponentials and logs with the SAME base are inverses: each one undoes the other.", hint, "If the bases look different, rewrite one as a power of the other first."],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["exponent-rules", "log-rules"],
      params: params as unknown as Record<string, unknown>,
    };
  },
  verify(q) {
    const p = q.params as unknown as CancelParams;
    if (q.answer.kind !== "expression") return ["expected expression"];
    const ans = parseExpression(q.answer.expr, ["x"]);
    const probs: string[] = [];
    for (const x of [0.8, 1.7, 3.1, 5.2]) {
      const want = origValue(p, x);
      const got = evaluate(ans, { x });
      if (typeof got !== "number" || Math.abs(got - want) > 1e-7 * Math.max(1, Math.abs(want))) probs.push(`x=${x}: original ${want}, answer ${String(got)}`);
    }
    return probs;
  },
};
