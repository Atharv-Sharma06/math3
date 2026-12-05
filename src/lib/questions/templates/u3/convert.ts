/**
 * u3.exp-log-convert: rewriting b^y = x as log_b(x) = y and back.
 * Teacher convention: "the base stays the base"; the log answer is the exponent.
 */
import { Frac, frac } from "@/lib/math/frac";
import type { MisconceptionId } from "../../misconceptions";
import type { QuestionTemplate } from "../../types";
import { cleanDistractors, fromFracString, mcq } from "./util";

interface Triple {
  b: number;
  y: Frac;
  x: Frac;
  xTex: string;
}

function drawTriple(rng: import("@/lib/math/rng").Rng, d: number): Triple {
  if (d === 1) {
    const b = rng.pick([2, 3, 4, 5, 6, 7, 10]);
    const maxY = b >= 6 ? 3 : 4;
    const yy = rng.int(2, maxY);
    return { b, y: frac(yy), x: frac(b ** yy), xTex: `${b ** yy}` };
  }
  if (d === 2) {
    const b = rng.pick([2, 3, 4, 5, 10]);
    const yy = rng.int(1, b === 10 ? 3 : 3);
    const x = frac(1, b ** yy);
    const xTex = b === 10 ? String(10 ** -yy) : x.toTex();
    return { b, y: frac(-yy), x, xTex };
  }
  // d3: unit-fraction exponents (roots) and zero exponents
  if (rng.chance(0.65)) {
    const root = rng.pick([2, 3, 4, 5]);
    const n = rng.pick([2, 3]);
    return { b: root ** n, y: frac(1, n), x: frac(root), xTex: `${root}` };
  }
  const b = rng.int(2, 9);
  return { b, y: frac(0), x: frac(1), xTex: "1" };
}

export const convertChooseForm: QuestionTemplate = {
  id: "u3.exp-log-convert.choose-form",
  skillId: "u3.exp-log-convert",
  title: "Rewrite between exponential and log form",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 40,
  generate({ rng, difficulty }) {
    const t = drawTriple(rng, difficulty);
    const B = `${t.b}`;
    const Y = t.y.toTex();
    const X = t.xTex;
    const toLog = rng.chance(0.55);
    const expEq = `${B}^{${Y}} = ${X}`;
    const logEq = `\\log_{${B}}\\left(${X}\\right) = ${Y}`;
    const fbBase = "The base of the exponential is also the base of the log, and the log equals the exponent.";

    let prompt: string;
    let right: string;
    let wrongs: string[];
    if (toLog) {
      prompt = `Which logarithmic equation is equivalent to $${expEq}$?`;
      right = logEq;
      wrongs = [
        `\\log_{${Y}}\\left(${X}\\right) = ${B}`,
        `\\log_{${X}}\\left(${B}\\right) = ${Y}`,
        `\\log_{${B}}\\left(${Y}\\right) = ${X}`,
        `\\log_{${X}}\\left(${Y}\\right) = ${B}`,
      ];
    } else {
      prompt = `Which exponential equation is equivalent to $${logEq}$?`;
      right = expEq;
      const bx = (v: string) => (/^[0-9]+$/.test(v) ? v : `\\left(${v}\\right)`);
      wrongs = [
        `${B}^{${X}} = ${Y}`,
        `${bx(Y)}^{${B}} = ${X}`,
        `${bx(X)}^{${Y}} = ${B}`,
        `${bx(X)}^{${B}} = ${Y}`,
      ];
    }
    const { options, correct } = mcq(
      rng,
      `$${right}$`,
      wrongs.map((w) => ({
        label: `$${w}$`,
        misconception: "concept-misread" as const,
        feedback: fbBase,
      })),
    );
    const solution = toLog
      ? [
          { text: "Identify the base, the exponent and the result in the exponential equation.", math: `\\text{base}=${B},\\ \\text{exponent}=${Y},\\ \\text{result}=${X}` },
          { text: "A logarithm answers 'what exponent?': the base stays the base, the result goes inside the log, and the log equals the exponent.", math: logEq },
        ]
      : [
          { text: "Identify the base, the argument and the value of the log.", math: `\\text{base}=${B},\\ \\text{argument}=${X},\\ \\text{log}=${Y}` },
          { text: "The log value is the exponent on the base, and the argument is the result.", math: expEq },
        ];
    return {
      prompt,
      answer: { kind: "choice", options, correct, display: right },
      answerDisplay: right,
      hints: [
        toLog ? "In $b^y = x$, which number is the base and which is the exponent?" : "In $\\log_b(x) = y$, which number is the base and which is the exponent?",
        "A logarithm is an exponent: the base of the log is the base of the power.",
        toLog ? `Start with $\\log_{${B}}$ and ask: ${B} to what power gives ${X}?` : `The base is ${B} and the exponent is the value of the log, ${Y}.`,
      ],
      solution,
      misconceptions: ["concept-misread"],
      params: { b: t.b, y: t.y.toString(), x: t.x.toString(), toLog },
    };
  },
  verify(q) {
    const p = q.params as { b: number; y: string; x: string };
    const lhs = p.b ** fromFracString(p.y);
    return Math.abs(lhs - fromFracString(p.x)) < 1e-9 ? [] : [`b^y = ${lhs} but x = ${p.x}`];
  },
};

export const convertMatch: QuestionTemplate = {
  id: "u3.exp-log-convert.match",
  skillId: "u3.exp-log-convert",
  title: "Match exponential and log forms",
  difficulties: [2, 3],
  formats: ["matching"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const pos = (b: number): Triple => {
      const yy = rng.int(2, b >= 6 ? 3 : 4);
      return { b, y: frac(yy), x: frac(b ** yy), xTex: `${b ** yy}` };
    };
    const neg = (b: number): Triple => {
      const yy = rng.int(1, 2);
      const x = frac(1, b ** yy);
      return { b, y: frac(-yy), x, xTex: x.toTex() };
    };
    let items: Triple[];
    if (difficulty === 2) {
      const bs = rng.sample([2, 3, 4, 5, 6, 7], 4);
      items = bs.map((b, i) => (i === 0 ? neg(b) : pos(b)));
    } else {
      const root = rng.pick([2, 3]);
      const rb = root ** 2;
      const bs = rng.sample([2, 3, 4, 5, 6, 7, 10].filter((b) => b !== rb), 3);
      items = [
        { b: rb, y: frac(1, 2), x: frac(root), xTex: `${root}` },
        neg(bs[0]!),
        { b: bs[1]!, y: frac(0), x: frac(1), xTex: "1" },
        pos(bs[2]!),
      ];
      items = rng.shuffle(items);
    }
    const left = items.map((it, i) => ({ id: `e${i}`, label: `$${it.b}^{${it.y.toTex()}} = ${it.xTex}$` }));
    const rightOrder = rng.shuffle(items.map((_, i) => i));
    const right = rightOrder.map((src, j) => ({
      id: `l${j}`,
      label: `$\\log_{${items[src]!.b}}\\left(${items[src]!.xTex}\\right) = ${items[src]!.y.toTex()}$`,
    }));
    const pairs: Record<string, string> = {};
    rightOrder.forEach((src, j) => (pairs[`e${src}`] = `l${j}`));
    const disp = items.map((it) => `${it.b}^{${it.y.toTex()}}=${it.xTex}\\leftrightarrow \\log_{${it.b}}\\left(${it.xTex}\\right)=${it.y.toTex()}`).join(",\\ ");
    return {
      prompt: `Match each exponential equation with the equivalent logarithmic equation. The bases involved are ${items
        .map((it) => it.b)
        .sort((a, b) => a - b)
        .map((b) => `$${b}$`)
        .join(", ")}.`,
      answer: { kind: "match", left, right, pairs, display: disp },
      answerDisplay: disp,
      hints: [
        "In each pair the base is the same number, and the exponent becomes the value of the log.",
        "Find the base in the exponential equation first; only one log equation uses that base.",
        "Check the pair: the log's argument is the result of the power, and the log equals the exponent.",
      ],
      solution: [
        { text: "Rewrite with the pattern $b^{y}=x \\iff \\log_b(x)=y$: the base stays the base, the exponent is the log's value.", math: "b^{y}=x\\iff \\log_b(x)=y" },
        ...items.map((it) => ({
          text: `Base ${it.b}: the exponent ${it.y.toTex() === "0" ? "0" : "$" + it.y.toTex() + "$"} is the value of the log and $${it.xTex}$ is the argument.`,
          math: `${it.b}^{${it.y.toTex()}}=${it.xTex}\\iff \\log_{${it.b}}\\left(${it.xTex}\\right)=${it.y.toTex()}`,
        })),
      ],
      misconceptions: ["concept-misread"],
      params: { items: items.map((it) => ({ b: it.b, y: it.y.toString(), x: it.x.toString() })) },
    };
  },
  verify(q) {
    const p = q.params as { items: { b: number; y: string; x: string }[] };
    const bases = new Set(p.items.map((i) => i.b));
    const probs: string[] = [];
    if (bases.size !== p.items.length) probs.push("bases not distinct");
    for (const it of p.items) if (Math.abs(it.b ** fromFracString(it.y) - fromFracString(it.x)) > 1e-9) probs.push(`bad item ${it.b}^${it.y}`);
    return probs;
  },
};

export const convertMissingValue: QuestionTemplate = {
  id: "u3.exp-log-convert.missing-value",
  skillId: "u3.exp-log-convert",
  title: "Find the missing value by rewriting",
  difficulties: [2, 3, 4],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    type Mode = "value" | "exponent" | "base";
    const mode: Mode = difficulty === 2 ? rng.pick<Mode>(["value", "exponent"]) : difficulty === 3 ? rng.pick<Mode>(["value", "base", "exponent"]) : "base";
    let prompt = "";
    let answer: Frac;
    let b = 0;
    let y = frac(0);
    let x = frac(1);
    let fracBase = false;
    let given = "";
    let rewrite = "";
    let distract: { v: string; m: MisconceptionId; f: string }[] = [];
    if (mode === "value") {
      b = rng.int(2, 6);
      const k = rng.int(2, 4);
      const neg = difficulty >= 3 && rng.chance(0.6);
      y = frac(neg ? -k : k);
      x = neg ? frac(1, b ** k) : frac(b ** k);
      answer = x;
      given = `\\log_{${b}}(x) = ${y.toTex()}`;
      prompt = `Solve $${given}$ for $x$. Give an exact answer (a whole number or a fraction).`;
      rewrite = `${b}^{${y.toTex()}} = x`;
      distract = [
        { v: String(b * y.n), m: "exponent-rules", f: `$\\log_{${b}}(x)=${y.toTex()}$ means $${b}^{${y.toTex()}}=x$, not $${b}\\cdot ${y.toTex()}$.` },
        { v: neg ? String(-(b ** k)) : String(k ** b), m: neg ? "sign-error" : "concept-misread", f: neg ? "A negative exponent gives a reciprocal, not a negative number." : `The base is ${b} and the exponent is ${k}: compute $${b}^{${k}}$, not $${k}^{${b}}$.` },
        { v: neg ? String(-b * k) : String(b + k), m: "concept-misread", f: "Rewrite in exponential form: base to the power of the log value." },
      ];
    } else if (mode === "exponent") {
      b = rng.pick([2, 3, 4, 5]);
      const k = rng.int(2, 4);
      const inv = rng.chance(0.5);
      if (difficulty === 3 && rng.chance(0.5)) {
        // fractional base: (1/b)^y = b^k  -> y = -k
        y = frac(-k);
        x = frac(b ** k);
        fracBase = true;
        answer = y;
        given = `\\left(\\frac{1}{${b}}\\right)^{y} = ${b ** k}`;
        rewrite = `\\log_{1/${b}}\\left(${b ** k}\\right) = y`;
      } else {
        y = frac(inv ? -k : k);
        x = inv ? frac(1, b ** k) : frac(b ** k);
        answer = y;
        given = `${b}^{y} = ${x.toTex()}`;
        rewrite = `\\log_{${b}}\\left(${x.toTex()}\\right) = y`;
      }
      prompt = `Solve $${given}$ for $y$.`;
      distract = [
        { v: String(-answer.n), m: "sign-error", f: "Check the sign of the exponent: a fraction less than 1 needs a negative exponent." },
        { v: String(b), m: "concept-misread", f: "You are solving for the EXPONENT: ask what power of the base gives the result." },
        { v: String(Math.abs(answer.n) + 1), m: "arithmetic", f: `Check by substituting: does $${b}^{${answer.toTex()}}$ really equal the right side?` },
      ];
    } else {
      // find the base
      const c = rng.pick([2, 3, 4, 5]);
      if (difficulty === 3) {
        const yy = rng.int(2, 4);
        b = c;
        y = frac(yy);
        x = frac(c ** yy);
        given = `\\log_{b}\\left(${x.n}\\right) = ${yy}`;
        rewrite = `b^{${yy}} = ${x.n}`;
      } else {
        const [p2, q2] = rng.pick([[1, 2], [3, 2], [5, 2], [2, 3], [4, 3], [5, 3]] as const);
        const reduced = new Frac(p2, q2);
        y = reduced;
        b = c ** reduced.d;
        x = frac(c ** reduced.n);
        given = `\\log_{b}\\left(${x.n}\\right) = ${y.toTex()}`;
        rewrite = `b^{${y.toTex()}} = ${x.n}`;
      }
      answer = frac(b);
      prompt = `Find the base $b$ in $${given}$.`;
      distract = [
        { v: String(x.n * Math.max(1, Math.round(y.toNumber()))), m: "concept-misread", f: "Rewrite in exponential form first, then ask what number raised to that power gives the result." },
        { v: String(x.n), m: "concept-misread", f: "The argument is the RESULT of the power, not the base." },
        { v: String(y.d > 1 ? c ** y.n : c ** 2), m: "exponent-rules", f: "Raise both sides to the reciprocal of the exponent to isolate $b$." },
      ];
    }
    const spec = {
      kind: "numeric" as const,
      value: answer.toNumber(),
      exact: answer.toString(),
      display: answer.toTex(),
      lowestTerms: true,
    };
    const variable = mode === "value" ? "x" : mode === "exponent" ? "y" : "b";
    const steps =
      mode === "value"
        ? [
            { text: "Rewrite the log equation in exponential form (base stays the base, the log value is the exponent).", math: rewrite },
            { text: "Evaluate the power.", math: `x = ${answer.toTex()}` },
          ]
        : mode === "exponent"
          ? [
              { text: "Ask: what power of the base gives the result? Rewrite in log form.", math: rewrite },
              { text: "Evaluate the log by matching exponents.", math: `y = ${answer.toTex()}` },
              { text: "Check by substituting back into the original equation.", math: given.replace("y", answer.toTex().startsWith("-") ? `(${answer.toTex()})` : answer.toTex()) },
            ]
          : [
              { text: "Rewrite the log equation in exponential form.", math: rewrite },
              { text: y.isInteger() ? `Take the ${y.n}-th root of both sides.` : `Raise both sides to the reciprocal power $${frac(y.d, y.n).toTex()}$.`, math: y.isInteger() ? `b = \\sqrt[${y.n}]{${x.n}}` : `b = ${x.n}^{${frac(y.d, y.n).toTex()}}` },
              { text: "Simplify.", math: `b = ${answer.toTex()}` },
            ];
    return {
      prompt,
      answer: spec,
      answerDisplay: `${variable} = ${answer.toTex()}`,
      inputHint: "Enter a whole number or a fraction like 1/16",
      hints: [
        "Rewrite the equation in the other form (exponential ↔ logarithmic).",
        mode === "base" ? "In exponential form the unknown base is raised to the log's value. Undo that power with a root." : "A log is an exponent: base to the power of the log value equals the argument.",
        `The rewritten equation is $${rewrite}$.`,
      ],
      solution: steps,
      distractors: cleanDistractors(spec, distract.map((d) => ({ value: d.v, misconception: d.m, feedback: d.f }))),
      misconceptions: ["concept-misread"],
      params: { mode, b, y: y.toString(), x: x.toString(), answer: answer.toString(), fracBase },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; b: number; y: string; x: string; answer: string; fracBase: boolean };
    const ans = fromFracString(p.answer);
    const y = fromFracString(p.y);
    const x = fromFracString(p.x);
    if (p.mode === "value") return Math.abs(p.b ** y - ans) < 1e-9 ? [] : ["b^y != x"];
    if (p.mode === "exponent") {
      const base = p.fracBase ? 1 / p.b : p.b;
      return Math.abs(base ** ans - x) < 1e-9 ? [] : [`${base}^${ans} != ${x}`];
    }
    return Math.abs(ans ** y - x) < 1e-9 ? [] : [`${ans}^${y} != ${x}`];
  },
};
