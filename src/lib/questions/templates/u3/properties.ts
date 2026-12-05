/**
 * u3.log-properties: product, quotient and power rules — expanding,
 * condensing, and recognising which "rules" are actually valid.
 */
import { Frac, frac } from "@/lib/math/frac";
import type { Rng } from "@/lib/math/rng";
import { evaluate, parseExpression } from "../../validate/parse";
import type { Distractor, QuestionTemplate } from "../../types";
import { cleanDistractors, logPlain, logTex, type Base } from "./util";

const bVal = (b: Base) => (b === "e" ? Math.E : b);
const lg = (b: Base, v: number) => Math.log(v) / Math.log(bVal(b));
const pwTex = (b: string, m: number) => (m === 1 ? b : `${b}^{${m}}`);
const bTex = (b: Base) => (b === "e" ? "e" : `${b}`);

interface Entry {
  coef: Frac;
  v: string;
}

function coefPlain(c: Frac): string {
  const a = c.abs();
  if (a.equals(1)) return "";
  return a.isInteger() ? `${a.n}*` : `(${a.toString()})*`;
}

function coefTexStr(c: Frac): string {
  const a = c.abs();
  return a.equals(1) ? "" : a.toTex();
}

/** Sum of c_i·log_b(v_i) plus a constant m, as typed plain text. */
function sumPlain(base: Base, entries: Entry[], m: number): string {
  let out = m > 0 ? `${m}` : "";
  for (const e of entries) {
    const piece = `${coefPlain(e.coef)}${logPlain(base, e.v)}`;
    out += out === "" ? (e.coef.sign() < 0 ? `-${piece}` : piece) : `${e.coef.sign() < 0 ? "-" : "+"}${piece}`;
  }
  return out;
}

function sumTex(base: Base, entries: Entry[], m: number): string {
  const logOf = (v: string) => (base === "e" ? `\\ln ${v}` : base === 10 ? `\\log ${v}` : `\\log_{${base}} ${v}`);
  let out = m > 0 ? `${m}` : "";
  for (const e of entries) {
    const piece = `${coefTexStr(e.coef)}${logOf(e.v)}`;
    out += out === "" ? (e.coef.sign() < 0 ? `-${piece}` : piece) : ` ${e.coef.sign() < 0 ? "-" : "+"} ${piece}`;
  }
  return out;
}

function powTexV(v: string, e: Frac): string {
  if (e.equals(1)) return v;
  if (e.equals(frac(1, 2))) return `\\sqrt{${v}}`;
  return `${v}^{${e.toTex()}}`;
}

function powPlainV(v: string, e: Frac): string {
  return e.equals(1) ? v : `${v}^${e.isInteger() ? e.n : `(${e.toString()})`}`;
}

/* ------------------------------------------------------------------ */
/* expand                                                              */
/* ------------------------------------------------------------------ */

interface ExpandSpec {
  num: Entry[];
  den: Entry[];
  m: number;
}

function drawExpand(rng: Rng, d: number, base: Base): ExpandSpec {
  const p = () => frac(rng.int(2, 4));
  if (d === 1) {
    const quotient = rng.chance(0.5);
    return { num: [{ coef: frac(1), v: "x" }, ...(quotient ? [] : [{ coef: frac(1), v: "y" }])], den: quotient ? [{ coef: frac(1), v: "y" }] : [], m: 0 };
  }
  if (d === 2) {
    const shape = rng.pick(["pp", "pq", "single"] as const);
    if (shape === "single") return { num: [{ coef: p(), v: "x" }], den: [], m: 0 };
    if (shape === "pp") return { num: [{ coef: p(), v: "x" }, { coef: frac(rng.int(1, 3)), v: "y" }], den: [], m: 0 };
    return { num: [{ coef: p(), v: "x" }], den: [{ coef: frac(rng.int(1, 3)), v: "y" }], m: 0 };
  }
  const sq = rng.chance(0.4);
  const num: Entry[] = [{ coef: sq ? frac(1, 2) : p(), v: "x" }];
  if (rng.chance(0.7)) num.push({ coef: frac(rng.int(1, 3)), v: "y" });
  const den: Entry[] = [{ coef: frac(rng.int(1, 4)), v: "z" }];
  const m = d >= 4 ? rng.int(1, 3) : 0;
  void base;
  return { num, den, m };
}

export const propertiesExpand: QuestionTemplate = {
  id: "u3.log-properties.expand",
  skillId: "u3.log-properties",
  title: "Expand a logarithm",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(difficulty === 1 ? [2, 3, 5, 10] : [2, 3, 5, 10, "e"]);
    const sp = drawExpand(rng, difficulty, base);
    const bt = bTex(base);
    const constFactor = sp.m > 0 ? pwTex(bt, sp.m) : "";
    const numTexStr = (sp.m > 0 ? constFactor : "") + sp.num.map((t) => powTexV(t.v, t.coef)).join("");
    const denTexStr = sp.den.map((t) => powTexV(t.v, t.coef)).join("");
    const argTexStr = sp.den.length ? `\\frac{${numTexStr}}{${denTexStr}}` : numTexStr;
    const entries: Entry[] = [...sp.num.map((t) => ({ coef: t.coef, v: t.v })), ...sp.den.map((t) => ({ coef: t.coef.neg(), v: t.v }))];
    const expr = sumPlain(base, entries, sp.m);
    const ansTex = sumTex(base, entries, sp.m);

    const dist: Distractor[] = [];
    const noPow = entries.map((e) => ({ coef: e.coef.sign() < 0 ? frac(-1) : frac(1), v: e.v }));
    dist.push({
      value: sumPlain(base, noPow, sp.m),
      misconception: "log-rules",
      feedback: "The power rule moves each exponent in FRONT of its log as a multiplier: $\\log_b(x^{p}) = p\\log_b(x)$.",
    });
    const allPlus = entries.map((e) => ({ coef: e.coef.abs(), v: e.v }));
    dist.push({
      value: sumPlain(base, allPlus, sp.m),
      misconception: "log-rules",
      feedback: "Factors in the DENOMINATOR are subtracted: $\\log_b\\left(\\frac{M}{N}\\right) = \\log_b M - \\log_b N$.",
    });
    if (sp.den.length) {
      const numPart = sumPlain(base, entries.filter((e) => e.coef.sign() > 0), sp.m);
      const denPart = sumPlain(base, entries.filter((e) => e.coef.sign() < 0).map((e) => ({ coef: e.coef.neg(), v: e.v })), 0);
      dist.push({
        value: `(${numPart})/(${denPart})`,
        misconception: "log-rules",
        feedback: "A quotient inside the log becomes a DIFFERENCE of logs, not a quotient of logs.",
      });
    }
    const spec = {
      kind: "expression" as const,
      expr,
      variables: ["x", "y", "z"],
      form: "expanded-log" as const,
      sample: { min: 0.5, max: 6 },
      display: ansTex,
    };
    const logText = logTex(base, argTexStr);
    const steps: { text: string; math?: string }[] = [];
    if (sp.den.length) steps.push({ text: "Quotient rule: the log of a quotient is the log of the numerator minus the log of the denominator.", math: `\\log_b\\left(\\frac{M}{N}\\right)=\\log_b M-\\log_b N` });
    if (sp.num.length + sp.den.length > 1 || sp.m > 0) steps.push({ text: "Product rule: split every product into a sum of logs.", math: `\\log_b(MN)=\\log_b M+\\log_b N` });
    if (entries.some((e) => !e.coef.abs().equals(1))) steps.push({ text: "Power rule: bring each exponent (a radical is an exponent of $\\tfrac12$) to the front as a coefficient.", math: `\\log_b\\left(M^{p}\\right)=p\\log_b M` });
    if (sp.m > 0) steps.push({ text: `Simplify $\\log_{${bt}}\\left(${pwTex(bt, sp.m)}\\right)=${sp.m}$.` });
    steps.push({ text: "Combine the pieces.", math: `${logText} = ${ansTex}` });
    while (steps.length < 2) steps.unshift({ text: "Identify the rule that applies to the argument." });
    return {
      prompt: `Expand $${logText}$ completely, so that every logarithm has a single variable as its argument. Assume all variables are positive.`,
      answer: spec,
      answerDisplay: `${logText} = ${ansTex}`,
      inputHint: `Type like 2*${logPlain(base, "x")}+${logPlain(base, "y")}`,
      hints: [
        "Which rules apply: product, quotient, power? Handle the top-level structure first.",
        "Multiplication inside becomes addition outside; division becomes subtraction; an exponent becomes a coefficient.",
        sp.m > 0 ? `Don't forget $\\log_{${bt}}\\left(${pwTex(bt, sp.m)}\\right)$ evaluates to a plain number.` : `Each separate variable gets its own $\\log_{${bt}}$.`,
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["log-rules"],
      params: { base, num: sp.num.map((t) => [t.v, t.coef.toString()]), den: sp.den.map((t) => [t.v, t.coef.toString()]), m: sp.m },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; num: [string, string][]; den: [string, string][]; m: number };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const ans = parseExpression(q.answer.expr, ["x", "y", "z"]);
    const f = (s: string) => {
      const [n, d] = s.split("/").map(Number);
      return (n ?? 1) / (d ?? 1);
    };
    const probs: string[] = [];
    for (const vars of [{ x: 1.7, y: 2.3, z: 4.1 }, { x: 5.2, y: 0.8, z: 1.4 }, { x: 0.6, y: 3.9, z: 2.2 }]) {
      let arg = p.m > 0 ? bVal(p.base) ** p.m : 1;
      for (const [v, c] of p.num) arg *= vars[v as "x"] ** f(c);
      for (const [v, c] of p.den) arg /= vars[v as "x"] ** f(c);
      const want = lg(p.base, arg);
      const got = evaluate(ans, vars);
      if (typeof got !== "number" || Math.abs(got - want) > 1e-9) probs.push(`value mismatch ${String(got)} vs ${want}`);
    }
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* condense                                                            */
/* ------------------------------------------------------------------ */

export const propertiesCondense: QuestionTemplate = {
  id: "u3.log-properties.condense",
  skillId: "u3.log-properties",
  title: "Condense into a single logarithm",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(difficulty === 1 ? [2, 3, 5, 10] : [2, 3, 5, 10, "e"]);
    const bt = bTex(base);
    let entries: Entry[];
    let m = 0;
    if (difficulty === 1) {
      entries = [
        { coef: frac(1), v: "x" },
        { coef: frac(rng.chance(0.5) ? 1 : -1), v: "y" },
      ];
    } else if (difficulty === 2) {
      entries = [
        { coef: frac(rng.int(2, 5)), v: "x" },
        { coef: frac(rng.chance(0.5) ? rng.int(1, 3) : -rng.int(1, 3)), v: "y" },
      ];
    } else {
      entries = [
        { coef: frac(rng.int(2, 4)), v: "x" },
        { coef: frac(rng.chance(0.5) ? rng.int(1, 3) : -rng.int(1, 3)), v: "y" },
        { coef: frac(-rng.int(1, 4)), v: "z" },
      ];
      if (rng.chance(0.4)) entries[1] = { coef: frac(1, 2), v: "y" };
      if (difficulty === 4) {
        m = rng.int(1, 3);
        entries = entries.map((e, i) => (i === 0 && rng.chance(0.5) ? { ...e, coef: frac(1, 2) } : e));
      }
    }
    // Build argument pieces.
    const pos = entries.filter((e) => e.coef.sign() > 0);
    const neg = entries.filter((e) => e.coef.sign() < 0);
    const numPlain = [...(m > 0 ? [`${base === "e" ? "e" : base}^${m}`] : []), ...pos.map((e) => powPlainV(e.v, e.coef))].join("*");
    const denPlain = neg.map((e) => powPlainV(e.v, e.coef.abs())).join("*");
    const argPlainStr = neg.length ? `(${numPlain})/(${denPlain})` : numPlain;
    const expr = logPlain(base, argPlainStr);
    const numTex = [...(m > 0 ? [`${pwTex(bt, m)}`] : []), ...pos.map((e) => powTexV(e.v, e.coef))].join("");
    const denTex = neg.map((e) => powTexV(e.v, e.coef.abs())).join("");
    const ansTex = logTex(base, neg.length ? `\\frac{${numTex}}{${denTex}}` : numTex);
    const givenTex = sumTex(base, entries, m);
    // distractors
    const dist: Distractor[] = [];
    const multArg = [...pos.map((e) => `${e.coef.abs().equals(1) ? "" : `${e.coef.abs().isInteger() ? e.coef.abs().n : `(${e.coef.abs().toString()})`}*`}${e.v}`)].join("*");
    const multDen = neg.map((e) => `${e.coef.abs().equals(1) ? "" : `${e.coef.abs().n}*`}${e.v}`).join("*");
    dist.push({
      value: logPlain(base, neg.length ? `(${multArg}${m > 0 ? `*${bVal(base) === Math.E ? "e" : base}^${m}` : ""})/(${multDen})` : multArg),
      misconception: "log-rules",
      feedback: "Coefficients become EXPONENTS inside the log (power rule), not multipliers.",
    });
    const allUp = [...entries.map((e) => powPlainV(e.v, e.coef.abs()))].join("*");
    dist.push({
      value: logPlain(base, m > 0 ? `${base === "e" ? "e" : base}^${m}*${allUp}` : allUp),
      misconception: "log-rules",
      feedback: "A log with a NEGATIVE coefficient (a subtracted log) belongs in the DENOMINATOR.",
    });
    dist.push({
      value: logPlain(base, entries.map((e) => powPlainV(e.v, e.coef.abs())).join("+")),
      misconception: "log-rules",
      feedback: "Added logs combine by MULTIPLYING arguments, not adding them: $\\log M + \\log N = \\log(MN)$.",
    });
    const spec = { kind: "expression" as const, expr, variables: ["x", "y", "z"], form: "single-log" as const, sample: { min: 0.5, max: 6 }, display: ansTex };
    const steps: { text: string; math?: string }[] = [];
    if (entries.some((e) => !e.coef.abs().equals(1))) {
      steps.push({
        text: "Power rule first: move every coefficient up as an exponent.",
        math: sumTex(base, entries.map((e) => ({ coef: e.coef.sign() < 0 ? frac(-1) : frac(1), v: powTexV(e.v, e.coef.abs()) })), 0),
      });
    }
    if (m > 0) steps.push({ text: `Write the constant ${m} as a log: $${m} = \\log_{${bt}}\\left(${pwTex(bt, m)}\\right)$.` });
    steps.push({ text: neg.length ? "Product rule for the added logs and quotient rule for the subtracted ones: multiply the positive arguments, divide by the negative ones." : "Product rule: added logs become one log of a product." });
    steps.push({ text: "Write the single logarithm.", math: `${givenTex} = ${ansTex}` });
    return {
      prompt: `Write as a single logarithm with coefficient 1: $${givenTex}$. Assume all variables are positive.`,
      answer: spec,
      answerDisplay: `${givenTex} = ${ansTex}`,
      inputHint: `Type like ${logPlain(base, "x^2*y/z")}`,
      hints: [
        "Move every coefficient inside the log as an exponent (power rule).",
        "Added logs multiply their arguments; subtracted logs divide.",
        m > 0 ? `Rewrite ${m} as $\\log_{${bt}}\\left(${pwTex(bt, m)}\\right)$ so it can be combined.` : "Your answer should contain exactly one log.",
      ],
      solution: steps,
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["log-rules"],
      params: { base, entries: entries.map((e) => [e.v, e.coef.toString()]), m },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; entries: [string, string][]; m: number };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const ans = parseExpression(q.answer.expr, ["x", "y", "z"]);
    const f = (s: string) => {
      const [n, d] = s.split("/").map(Number);
      return (n ?? 1) / (d ?? 1);
    };
    const probs: string[] = [];
    for (const vars of [{ x: 1.7, y: 2.3, z: 4.1 }, { x: 5.2, y: 0.8, z: 1.4 }]) {
      let sum = p.m;
      for (const [v, c] of p.entries) sum += f(c) * lg(p.base, vars[v as "x"]);
      const got = evaluate(ans, vars);
      if (typeof got !== "number" || Math.abs(got - sum) > 1e-9) probs.push(`value mismatch ${String(got)} vs ${sum}`);
    }
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* true / false statements                                             */
/* ------------------------------------------------------------------ */

interface Statement {
  id: string;
  tex: string;
  /** lhs and rhs evaluated at positive x, y, exponent p, base b. */
  eval: (x: number, y: number, p: number, b: number) => [number, number];
  feedback: string;
}

const L = (b: number, v: number) => Math.log(v) / Math.log(b);

const STATEMENTS: Statement[] = [
  { id: "prod", tex: "\\log_b(xy) = \\log_b x + \\log_b y", eval: (x, y, _p, b) => [L(b, x * y), L(b, x) + L(b, y)], feedback: "" },
  { id: "quot", tex: "\\log_b\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y", eval: (x, y, _p, b) => [L(b, x / y), L(b, x) - L(b, y)], feedback: "" },
  { id: "pow", tex: "\\log_b\\left(x^{p}\\right) = p\\,\\log_b x", eval: (x, _y, p, b) => [L(b, x ** p), p * L(b, x)], feedback: "" },
  { id: "recip", tex: "\\log_b\\left(\\frac{1}{x}\\right) = -\\log_b x", eval: (x, _y, _p, b) => [L(b, 1 / x), -L(b, x)], feedback: "" },
  { id: "sqrt", tex: "\\log_b\\left(\\sqrt{x}\\right) = \\frac{1}{2}\\log_b x", eval: (x, _y, _p, b) => [L(b, Math.sqrt(x)), 0.5 * L(b, x)], feedback: "" },
  { id: "sum-bad", tex: "\\log_b(x+y) = \\log_b x + \\log_b y", eval: (x, y, _p, b) => [L(b, x + y), L(b, x) + L(b, y)], feedback: "There is no rule for the log of a SUM. The product rule is for $\\log_b(xy)$." },
  { id: "quot-bad", tex: "\\log_b\\left(\\frac{x}{y}\\right) = \\frac{\\log_b x}{\\log_b y}", eval: (x, y, _p, b) => [L(b, x / y), L(b, x) / L(b, y)], feedback: "A quotient inside the log becomes a DIFFERENCE of logs, not a quotient of logs." },
  { id: "pow-bad", tex: "\\log_b\\left(x^{p}\\right) = \\left(\\log_b x\\right)^{p}", eval: (x, _y, p, b) => [L(b, x ** p), L(b, x) ** p], feedback: "The exponent comes out as a MULTIPLIER in front: $p\\log_b x$, not a power of the log." },
  { id: "prod-bad", tex: "\\log_b(xy) = \\left(\\log_b x\\right)\\left(\\log_b y\\right)", eval: (x, y, _p, b) => [L(b, x * y), L(b, x) * L(b, y)], feedback: "The log of a product is a SUM of logs, not a product of logs." },
  { id: "diff-bad", tex: "\\log_b(x-y) = \\log_b x - \\log_b y", eval: (x, y, _p, b) => [L(b, x - y), L(b, x) - L(b, y)], feedback: "There is no rule for the log of a difference. The quotient rule is for $\\log_b\\left(\\frac{x}{y}\\right)$." },
  { id: "ratio-bad", tex: "\\frac{\\log_b x}{\\log_b y} = \\log_b x - \\log_b y", eval: (x, y, _p, b) => [L(b, x) / L(b, y), L(b, x) - L(b, y)], feedback: "A QUOTIENT of logs does not simplify to a difference. The difference of logs is the log of a quotient." },
  { id: "sumpow-bad", tex: "\\log_b x + \\log_b y = \\log_b(x+y)", eval: (x, y, _p, b) => [L(b, x) + L(b, y), L(b, x + y)], feedback: "Added logs combine by MULTIPLYING the arguments: $\\log_b(xy)$." },
];

function holds(s: Statement): boolean {
  return [
    [2.5, 3.5, 3, 2],
    [7, 1.5, 2, 3],
    [0.8, 4.2, 4, 10],
  ].every(([x, y, p, b]) => {
    const [l, r] = s.eval(x!, y!, p!, b!);
    return Math.abs(l - r) < 1e-9;
  });
}

export const propertiesTrueFalse: QuestionTemplate = {
  id: "u3.log-properties.true-statements",
  skillId: "u3.log-properties",
  title: "Which log rules are true?",
  difficulties: [2, 3],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const trues = STATEMENTS.filter(holds);
    const falses = STATEMENTS.filter((s) => !holds(s));
    const nTrue = difficulty === 2 ? rng.pick([1, 2]) : rng.pick([2, 3]);
    const nFalse = (difficulty === 2 ? 4 : 5) - nTrue;
    const chosen = [...rng.sample(trues, nTrue), ...rng.sample(falses, nFalse)];
    const ordered = rng.shuffle(chosen);
    const ids = ["a", "b", "c", "d", "e"];
    const [vx, vy] = rng.pick([["x", "y"], ["m", "n"], ["u", "v"], ["r", "s"]] as const);
    const vp = rng.pick(["p", "k", "t"]);
    const vb = rng.pick(["b", "a", "c"]);
    const map: Record<string, string> = { x: vx, y: vy, p: vp, b: vb };
    const sub = (t: string) => t.replace(/\\[a-zA-Z]+|[xypb]/g, (m) => map[m] ?? m);
    const options = ordered.map((s, i) => ({
      id: ids[i]!,
      label: `$${sub(s.tex)}$`,
      ...(holds(s) ? {} : { misconception: "log-rules" as const, feedback: s.feedback.replace(/\$([^$]+)\$/g, (_m, g: string) => `$${sub(g)}$`) }),
    }));
    const correct = ordered.flatMap((s, i) => (holds(s) ? [ids[i]!] : []));
    return {
      prompt: `Assume $${vb}>0$, $${vb}\\ne1$, and $${vx}$, $${vy}$ are positive. Select ALL of the statements that are true for every such $${vx}$ and $${vy}$ (here $${vp}$ is any real number).`,
      answer: { kind: "multi", options, correct, display: correct.map((c) => options.find((o) => o.id === c)!.label.replace(/\$/g, "")).join(",\\ \\ ") },
      answerDisplay: ordered.filter(holds).map((s) => sub(s.tex)).join(",\\quad "),
      hints: [
        `Test a statement with easy numbers, for example $${vb}=10$, $${vx}=100$, $${vy}=10$.`,
        "The three real rules: product becomes a sum, quotient becomes a difference, an exponent becomes a multiplier.",
        "There is no rule for the log of a sum or a difference, and no rule that turns a quotient of logs into anything simpler.",
      ],
      solution: [
        { text: "Recall the three log properties.", math: sub("\\log_b(xy)=\\log_b x+\\log_b y,\\quad \\log_b\\left(\\tfrac{x}{y}\\right)=\\log_b x-\\log_b y,\\quad \\log_b\\left(x^{p}\\right)=p\\log_b x") },
        { text: `Check each statement against these rules (or test it with simple numbers such as $${vb}=10$, $${vx}=100$, $${vy}=10$).` },
        { text: "The true statements are the ones that match a rule exactly.", math: ordered.filter(holds).map((s) => sub(s.tex)).join(",\\quad ") },
      ],
      misconceptions: ["log-rules"],
      params: { ids: ordered.map((s) => s.id), correct },
    };
  },
  verify(q) {
    const p = q.params as { ids: string[]; correct: string[] };
    const letters = ["a", "b", "c", "d", "e"];
    const want = p.ids.flatMap((id, i) => {
      const s = STATEMENTS.find((x) => x.id === id)!;
      let ok = true;
      for (const [x, y, pp, b] of [[1.3, 6.1, 5, 7], [9.2, 0.45, 3, 2]] as const) {
        const [l, r] = s.eval(x, y, pp, b);
        if (Math.abs(l - r) > 1e-9) ok = false;
      }
      return ok ? [letters[i]!] : [];
    });
    return JSON.stringify(want) === JSON.stringify(p.correct) ? [] : [`truth mismatch ${want} vs ${p.correct}`];
  },
};
