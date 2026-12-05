/** u1.abs-equations, u1.abs-graphs and u1.abs-inequalities. */
import { Frac, frac } from "@/lib/math/frac";
import { linearTex, num, shiftTex, signed } from "@/lib/math/tex";
import type { AnswerSpec, GraphPoint, IntervalPart, QuestionTemplate } from "../../types";
import { D, P, close, ev, flipBrackets, intervalAnswer, iv, ivAll, ivIneqTex, ivPlain, ivTex, safe, type Iv } from "./util";

const AE = "u1.abs-equations";
const AG = "u1.abs-graphs";
const AI = "u1.abs-inequalities";

const plusK = (k: number | Frac): string => {
  const f = Frac.of(k);
  return f.isZero() ? "" : f.sign() < 0 ? ` - ${num(f.abs())}` : ` + ${num(f)}`;
};

const absTex = (a: number, u: string): string => `${a === 1 ? "" : a === -1 ? "-" : a}\\left|${u}\\right|`;

function setAns(vals: Frac[], display?: string): Extract<AnswerSpec, { kind: "set" }> {
  const uniq: Frac[] = [];
  for (const v of vals) if (!uniq.some((u) => u.equals(v))) uniq.push(v);
  return { kind: "set", values: uniq.map((v) => v.toNumber()), exact: uniq.map((v) => v.toString()), display };
}

const solTex = (vals: Frac[]): string => {
  const uniq: Frac[] = [];
  for (const v of vals) if (!uniq.some((u) => u.equals(v))) uniq.push(v);
  uniq.sort((x, y) => x.compare(y));
  return uniq.length === 0 ? "\\text{no solution}" : `x = ${uniq.map((v) => num(v)).join(",\\; x = ")}`;
};

/* ------------------------------------------------------------------ */
/* Absolute value equations                                            */
/* ------------------------------------------------------------------ */

export const aeBasic: QuestionTemplate = {
  id: `${AE}.isolate-and-split`,
  skillId: AE,
  title: "Solve an absolute value equation",
  difficulties: [1, 2, 3, 4],
  formats: ["set"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    let p = 1;
    let q = 0;
    let a = 1;
    let r = 0;
    let t = 0;
    const mode = rng.pick(["two", "two", "two", "none", "zero"]);
    if (difficulty === 1) {
      q = rng.nonZero(9);
      t = rng.int(1, 9);
    } else if (difficulty === 2) {
      p = rng.pick([2, 3, 4, 5, -2, -3]);
      q = rng.nonZero(9);
      t = rng.int(1, 12);
    } else if (difficulty === 3) {
      p = rng.pick([1, 2, 3, -1, -2]);
      q = rng.nonZero(8);
      a = rng.pick([2, 3, 4, 5]);
      r = rng.nonZero(9);
      t = mode === "none" ? -rng.int(1, 6) : mode === "zero" ? 0 : rng.int(1, 8);
    } else {
      p = rng.pick([1, 2, 3, 4, -1, -2, -3]);
      q = rng.nonZero(9);
      a = rng.pick([-1, -2, -3, -4, -5, 2, 3, 6]);
      r = rng.nonZero(10);
      t = mode === "none" ? -rng.int(1, 6) : mode === "zero" ? 0 : rng.int(1, 9);
    }
    const s = a * t + r;
    const uTex = linearTex(p, q);
    const lhs = `${absTex(a, uTex)}${r === 0 ? "" : signed(r).replace(/^\+ /, " + ").replace(/^- /, " - ")}`;
    const sols = t < 0 ? [] : [frac(t - q, p), frac(-t - q, p)];
    const answer = setAns(sols, solTex(sols));
    const isolated = `\\left|${uTex}\\right| = ${t}`;
    const ds = [
      ...(t > 0 ? [D(sols[0]!.toString(), "missed-solution", "An absolute value equation splits into TWO cases: $A = t$ and $A = -t$.")] : []),
      ...(t > 0 ? [D(`${sols[0]!.toString()}, ${frac(-t + q, p).toString()}`, "sign-error", "In the second case set the WHOLE expression equal to $-t$: $px + q = -t$, so $px = -t - q$.")] : []),
      ...(a !== 1 || r !== 0
        ? (() => {
            const t2 = s - r; // forgot to divide by a
            if (a === 1 || t2 < 0) return [];
            return [D(`${frac(t2 - q, p).toString()}, ${frac(-t2 - q, p).toString()}`, "arithmetic", `Isolate the absolute value completely: divide by $${a}$ before splitting.`)];
          })()
        : []),
      ...(t < 0 ? [D(`${frac(-t - q, p).toString()}, ${frac(t - q, p).toString()}`, "extraneous-solution", "An absolute value can never equal a negative number, so there is no solution.")] : []),
      ...(t === 0 ? [D(`${frac(-q, p).toString()}, ${frac(-q + 1, p).toString()}`, "concept-misread", "When the isolated absolute value is $0$, both cases give the same single solution.")] : []),
    ];
    return {
      prompt: `Solve for $x$. If there is no solution, say so.\n\n$${lhs} = ${s}$`,
      answer,
      answerDisplay: solTex(sols),
      inputHint: "List the solutions, e.g. 3, -5/2, or write 'no solution'",
      hints: [
        "First isolate the absolute value expression (undo the addition/subtraction, then divide by the coefficient).",
        "If the isolated absolute value equals a negative number, there is no solution. Otherwise write two equations: $A = t$ and $A = -t$.",
        `After isolating: $${isolated}$.`,
      ],
      solution: [
        ...(a !== 1 || r !== 0 ? [{ text: "Isolate the absolute value.", math: isolated }] : []),
        ...(t < 0
          ? [{ text: "An absolute value is never negative, so this equation has no solution.", math: "\\varnothing" }]
          : [
              { text: "Split into two cases: the inside equals $t$, or the inside equals $-t$.", math: `${uTex} = ${t}\\quad\\text{or}\\quad ${uTex} = ${-t}` },
              { text: "Solve each case.", math: solTex(sols) },
              { text: "Check each answer in the original equation." },
            ]),
      ],
      distractors: safe(answer, ds),
      misconceptions: ["missed-solution", "extraneous-solution"],
      params: { p, q, a, r, s },
    };
  },
  verify(q) {
    const pp = q.params as { p: number; q: number; a: number; r: number; s: number };
    if (q.answer.kind !== "set") return ["not set"];
    const out: string[] = [];
    const lhs = (x: number) => pp.a * Math.abs(pp.p * x + pp.q) + pp.r;
    for (const v of q.answer.values as number[]) if (!close(lhs(v), pp.s)) out.push(`${v} fails`);
    const impossible = (pp.a > 0 && pp.s < pp.r) || (pp.a < 0 && pp.s > pp.r);
    if (impossible !== (q.answer.values.length === 0)) out.push("solution count inconsistent with the isolated value's sign");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const aeVariable: QuestionTemplate = {
  id: `${AE}.variable-right-side`,
  skillId: AE,
  title: "Absolute value equation with x on both sides",
  difficulties: [3, 4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 130,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 500; attempt++) {
      const a = rng.nonZero(difficulty === 5 ? 6 : 4);
      const c = rng.nonZero(difficulty === 5 ? 6 : 4);
      const b = rng.nonZero(9);
      const d = rng.nonZero(9);
      if (Math.abs(a) === Math.abs(c)) continue;
      const cands = [frac(d - b, a - c), frac(-d - b, a + c)];
      if (cands[0]!.equals(cands[1]!)) continue;
      const valid = cands.filter((x) => frac(c).mul(x).add(d).sign() >= 0);
      const want = difficulty === 3 ? 2 : difficulty === 4 ? 1 : rng.chance(0.3) ? 0 : 1;
      if (valid.length !== want) continue;
      const answer = setAns(valid, solTex(valid));
      const lhs = `\\left|${linearTex(a, b)}\\right|`;
      const rhs = linearTex(c, d);
      const bad = cands.filter((x) => !valid.includes(x));
      const ds = [
        ...(bad.length ? [D(cands.map((x) => x.toString()).join(", "), "extraneous-solution", "Check each answer in the ORIGINAL equation: the right side $" + rhs + "$ cannot be negative, because an absolute value is never negative.")] : []),
        ...(valid.length === 2 ? [D(valid[0]!.toString(), "missed-solution", "Both cases produce valid solutions here.")] : []),
        ...(bad.length ? [D(bad.map((x) => x.toString()).join(", "), "extraneous-solution", "Those values make the right side negative, so they do not satisfy the equation.")] : []),
      ];
      return {
        prompt: `Solve for $x$ and check your answers. If there is no solution, say so.\n\n$${lhs} = ${rhs}$`,
        answer,
        answerDisplay: solTex(valid),
        inputHint: "List ONLY the solutions that check, e.g. 4, -2/3, or 'no solution'",
        hints: [
          `Split into two cases: $${linearTex(a, b)} = ${rhs}$ and $${linearTex(a, b)} = -(${rhs})$. Distribute the negative to every term.`,
          "Solve both equations, then substitute each answer back into the ORIGINAL equation.",
          "An answer is extraneous if the right side comes out negative (an absolute value can't equal a negative number).",
        ],
        solution: [
          { text: "Case 1: the inside equals the right side.", math: `${linearTex(a, b)} = ${rhs} \\;\\Rightarrow\\; x = ${num(cands[0]!)}` },
          { text: "Case 2: the inside equals the OPPOSITE of the right side.", math: `${linearTex(a, b)} = -(${rhs}) \\;\\Rightarrow\\; x = ${num(cands[1]!)}` },
          { text: "Check both candidates in the original equation.", math: cands.map((x) => `x = ${num(x)}:\\ \\text{right side} = ${num(frac(c).mul(x).add(d))}${frac(c).mul(x).add(d).sign() >= 0 ? "\\ \\checkmark" : "\\ (\\text{negative: extraneous})"}`).join(";\\quad ") },
          { text: valid.length === 0 ? "Neither works." : "Keep only the solutions that check.", math: solTex(valid) },
        ],
        distractors: safe(answer, ds),
        misconceptions: ["extraneous-solution", "missed-solution"],
        params: { a, b, c, d },
      };
    }
    throw new Error("aeVariable: no parameters found");
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number; d: number };
    if (q.answer.kind !== "set") return ["not set"];
    const out: string[] = [];
    for (const v of q.answer.values as number[]) if (!close(Math.abs(p.a * v + p.b), p.c * v + p.d)) out.push(`${v} fails`);
    // Brute force: any solution on a fine grid must be listed.
    let found = 0;
    for (let i = -600; i <= 600; i++) {
      const x = i / 12;
      if (Math.abs(Math.abs(p.a * x + p.b) - (p.c * x + p.d)) < 1e-9) found++;
    }
    if (found > q.answer.values.length) out.push("a grid solution is missing from the answer");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const aeTwoAbs: QuestionTemplate = {
  id: `${AE}.two-absolute-values`,
  skillId: AE,
  title: "Equation with absolute values on both sides",
  difficulties: [4, 5],
  formats: ["set"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 300; attempt++) {
      const a = rng.nonZero(difficulty === 5 ? 6 : 4);
      const c = rng.nonZero(difficulty === 5 ? 6 : 4);
      const b = rng.nonZero(9);
      const d = rng.nonZero(9);
      if (Math.abs(a) === Math.abs(c)) continue;
      const s1 = frac(d - b, a - c);
      const s2 = frac(-d - b, a + c);
      if (s1.equals(s2)) continue;
      const answer = setAns([s1, s2], solTex([s1, s2]));
      return {
        prompt: `Solve for $x$.\n\n$\\left|${linearTex(a, b)}\\right| = \\left|${linearTex(c, d)}\\right|$`,
        answer,
        answerDisplay: solTex([s1, s2]),
        inputHint: "List both solutions, e.g. 2, -4/3",
        hints: [
          "Two quantities have the same absolute value when they are EQUAL or OPPOSITES.",
          `Write $${linearTex(a, b)} = ${linearTex(c, d)}$ and $${linearTex(a, b)} = -(${linearTex(c, d)})$ — put parentheses around the whole second expression.`,
        ],
        solution: [
          { text: "Case 1: the two insides are equal.", math: `${linearTex(a, b)} = ${linearTex(c, d)} \\;\\Rightarrow\\; x = ${num(s1)}` },
          { text: "Case 2: the insides are opposites. Distribute the negative.", math: `${linearTex(a, b)} = -(${linearTex(c, d)}) \\;\\Rightarrow\\; x = ${num(s2)}` },
          { text: "Both check in the original equation (both sides are absolute values, so neither can be extraneous here)." },
        ],
        distractors: safe(answer, [
          D(s1.toString(), "missed-solution", "There is a second case: one inside equals the OPPOSITE of the other."),
          D(`${s1.toString()}, ${frac(d - b, a + c).toString()}`, "sign-error", "In the second case negate the whole expression $-(cx + d)$, including the constant."),
        ]),
        misconceptions: ["missed-solution", "sign-error", "distribution"],
        params: { a, b, c, d },
      };
    }
    throw new Error("aeTwoAbs: no parameters");
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number; d: number };
    if (q.answer.kind !== "set") return ["not set"];
    const out: string[] = [];
    for (const v of q.answer.values as number[]) if (!close(Math.abs(p.a * v + p.b), Math.abs(p.c * v + p.d))) out.push(`${v} fails`);
    return q.answer.values.length === 2 ? out : [...out, "expected two solutions"];
  },
};

/* ------------------------------------------------------------------ */
/* Absolute value graphs                                               */
/* ------------------------------------------------------------------ */

export const agFeatures: QuestionTemplate = {
  id: `${AG}.features`,
  skillId: AG,
  title: "Features of an absolute value graph",
  difficulties: [1, 2, 3],
  formats: ["point", "interval", "set"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const h = rng.nonZero(6);
    const k = rng.int(-6, 6);
    const a = frac(difficulty === 1 ? rng.pick([1, -1]) : rng.pick([2, -2, 3, -3, 1, -1]), difficulty === 3 && rng.chance(0.5) ? 2 : 1);
    const fTex = `f(x) = ${a.equals(1) ? "" : a.equals(-1) ? "-" : num(a)}\\left|${shiftTex(h)}\\right|${plusK(k)}`;
    const vertex: Extract<AnswerSpec, { kind: "point" }> = { kind: "point", x: h, y: k };
    const range = intervalAnswer([a.sign() > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true)], { notation: "interval" });
    const yInt = a.mul(Math.abs(-h)).add(k);
    const t = frac(-k).div(a);
    const xs = t.sign() < 0 ? [] : [frac(h).add(t), frac(h).sub(t)];
    const parts: Extract<AnswerSpec, { kind: "composite" }>["parts"] = [
      { id: "vertex", label: "Vertex", answer: vertex, inputHint: "(x, y)" },
      { id: "range", label: "Range", answer: range, inputHint: "Interval notation" },
    ];
    if (difficulty === 2) parts.push({ id: "yint", label: "$y$-intercept", answer: { kind: "point", x: 0, y: yInt.toNumber() }, inputHint: "(0, y)" });
    if (difficulty === 3) parts.push({ id: "xint", label: "$x$-intercepts", answer: setAns(xs), inputHint: "List the $x$-values, or 'no solution'" });
    const steps = [
      { text: "In $f(x) = a|x - h| + k$ the vertex is $(h, k)$. The sign inside is opposite to the shift.", math: `\\text{vertex} = (${h}, ${k})` },
      { text: `Since $a ${a.sign() > 0 ? ">" : "<"} 0$ the graph opens ${a.sign() > 0 ? "up" : "down"}, so the vertex is the ${a.sign() > 0 ? "lowest" : "highest"} point.`, math: ivTex([a.sign() > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true)]) },
      ...(difficulty === 2 ? [{ text: "Substitute $x = 0$ for the $y$-intercept.", math: `f(0) = ${num(yInt)}` }] : []),
      ...(difficulty === 3 ? [{ text: xs.length ? "Set $f(x) = 0$, isolate the absolute value and split into two cases." : "Set $f(x) = 0$ and isolate the absolute value: it would have to equal a negative number, so there are no $x$-intercepts.", math: xs.length ? `x = ${xs.map((x) => num(x)).join(",\\; x = ")}` : "\\text{none}" }] : []),
    ];
    return {
      prompt: `Consider $${fTex}$. Find the following features of its graph.`,
      answer: { kind: "composite", parts },
      answerDisplay: `\\text{vertex } (${h}, ${k}),\\ \\text{range } ${ivTex([a.sign() > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true)])}`,
      hints: ["The vertex of $a|x - h| + k$ is $(h, k)$. Watch the sign: $|x + 3|$ has $h = -3$.", "The sign of $a$ tells you whether the V opens up or down, which decides the range."],
      solution: steps,
      misconceptions: ["transformation-direction", "interval-notation"],
      params: { a: a.toNumber(), h, k },
    };
  },
  verify(q) {
    const p = q.params as { a: number; h: number; k: number };
    if (q.answer.kind !== "composite") return ["not composite"];
    const f = (x: number) => p.a * Math.abs(x - p.h) + p.k;
    const out: string[] = [];
    for (const part of q.answer.parts) {
      const ans = part.answer;
      if (part.id === "vertex" && ans.kind === "point" && (!close(ans.x, p.h) || !close(ans.y, f(p.h)))) out.push("vertex");
      if (part.id === "yint" && ans.kind === "point" && !close(ans.y, f(0))) out.push("y-int");
      if (part.id === "xint" && ans.kind === "set") for (const v of ans.values as number[]) if (Math.abs(f(v)) > 1e-9) out.push("x-int not a zero");
      if (part.id === "range" && ans.kind === "interval") {
        const side = ans.parts[0]!;
        if (p.a > 0 ? side.lo !== p.k : side.hi !== p.k) out.push("range bound");
      }
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const agFromGraph: QuestionTemplate = {
  id: `${AG}.write-from-graph`,
  skillId: AG,
  title: "Write an absolute value function from its graph",
  difficulties: [2, 3, 4],
  formats: ["expression", "graph-interpretation"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const h = rng.int(-4, 4);
    const k = rng.int(-4, 4);
    let a: Frac;
    let step: number;
    if (difficulty === 2) {
      a = frac(rng.pick([1, -1, 2, -2]));
      step = 1;
    } else if (difficulty === 3) {
      a = frac(rng.pick([1, -1, 2, -2, 3, -3]));
      step = rng.pick([1, 2]);
    } else {
      a = frac(rng.pick([1, -1, 3, -3, 5, -5]), 2);
      step = 2;
    }
    const side = rng.sign();
    const x1 = h + side * step;
    const y1 = a.mul(step).add(k).toNumber();
    const expr = `${P(a)}*abs(x-${P(h)})+${P(k)}`;
    const answer: AnswerSpec = { kind: "expression", expr, variables: ["x"], labels: ["f(x)", "y"] };
    const labelPts = difficulty === 2;
    const points: GraphPoint[] = [
      { x: h, y: k, label: labelPts ? `(${h}, ${k})` : undefined, tone: "accent" },
      { x: x1, y: y1, label: difficulty <= 3 ? `(${x1}, ${y1})` : undefined, tone: "accent" },
    ];
    const aTex = a.equals(1) ? "" : a.equals(-1) ? "-" : num(a);
    const slopeOk = (y1 - k) / (x1 - h);
    return {
      prompt: `The graph of $f(x) = a|x - h| + k$ is shown with two points marked. Write the equation of $f$.`,
      diagram: { type: "graph", x: [-8, 8], y: [-8, 8], curves: [{ kind: "fn", expr }], points },
      answer,
      answerDisplay: `f(x) = ${aTex}\\left|${shiftTex(h)}\\right|${plusK(k)}`,
      inputHint: "Type an expression like -2*abs(x + 1) + 3  (or -2|x+1|+3)",
      hints: [
        "The vertex (the corner of the V) is $(h, k)$.",
        "To find $a$, compare the other marked point with the vertex: $a = \\dfrac{\\text{vertical change}}{\\text{horizontal distance}}$, using the horizontal distance as a positive number.",
        `$a$ is the slope of the RIGHT branch (and $-a$ is the slope of the left branch). If the V opens downward, $a$ is negative.`,
      ],
      solution: [
        { text: "Read the vertex from the graph.", math: `(h, k) = (${h}, ${k})` },
        { text: "Find $a$ from the other point. The V is symmetric, so $a$ is the rise divided by the horizontal distance from the vertex.", math: `a = \\frac{${y1} - ${k < 0 ? `(${k})` : k}}{\\left|${x1} - ${h < 0 ? `(${h})` : h}\\right|} = ${num(a)}` },
        { text: "Write the function.", math: `f(x) = ${aTex}\\left|${shiftTex(h)}\\right|${plusK(k)}` },
      ],
      distractors: safe(answer, [
        D(`${P(a)}*abs(x+${P(h)})+${P(k)}`, "transformation-direction", "The vertex is at $x = h$, so the factor is $(x - h)$: a vertex at $x = -3$ gives $|x + 3|$."),
        D(`${P(a.neg())}*abs(x-${P(h)})+${P(k)}`, "sign-error", "Check whether the V opens up ($a > 0$) or down ($a < 0$)."),
        D(`${P(a)}*abs(x-${P(h)})-${P(k)}`, "sign-error", "$k$ is the $y$-coordinate of the vertex: a vertex at $y = 3$ is $+ 3$."),
      ]),
      misconceptions: ["transformation-direction", "sign-error"],
      params: { h, k, a: a.toNumber(), x1, y1, slopeOk },
    };
  },
  verify(q) {
    const p = q.params as { h: number; k: number; x1: number; y1: number };
    if (q.answer.kind !== "expression") return ["not expression"];
    const out: string[] = [];
    if (!close(ev(q.answer.expr, { x: p.h }), p.k)) out.push("vertex not on graph");
    if (!close(ev(q.answer.expr, { x: p.x1 }), p.y1)) out.push("second point not on graph");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const agPlot: QuestionTemplate = {
  id: `${AG}.plot-points`,
  skillId: AG,
  title: "Plot points of an absolute value graph",
  difficulties: [2, 3],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const h = rng.int(-4, 4);
    const k = rng.int(-4, 3);
    const a = frac(difficulty === 2 ? rng.pick([1, -1, 2, -2]) : rng.pick([1, -1, 2, -2]), difficulty === 3 ? 2 : 1);
    const expr = `${P(a)}*abs(x-${P(h)})+${P(k)}`;
    const aTex = a.equals(1) ? "" : a.equals(-1) ? "-" : num(a);
    const unit = difficulty === 3 ? "an even number of units" : "a whole number of units";
    return {
      prompt: `Graph $f(x) = ${aTex}\\left|${shiftTex(h)}\\right|${plusK(k)}$ by plotting its vertex and at least three more points on the graph.\n\nChoose points that fall exactly on grid intersections, which happens when $x$ is ${unit} from the vertex.`,
      answer: { kind: "plot", grid: { xMin: -8, xMax: 8, yMin: -8, yMax: 8, step: 1 }, mode: "on-curve", expr, count: 4, display: `\\text{vertex } (${h}, ${k})` },
      answerDisplay: `\\text{e.g. } (${h}, ${k}),\\ (${h + 2}, ${a.mul(2).add(k).toString()}),\\ (${h - 2}, ${a.mul(2).add(k).toString()})`,
      hints: [
        `The vertex is $(${h}, ${k})$. Plot it first.`,
        `From the vertex, each step of $${difficulty === 3 ? "2" : "1"}$ ${difficulty === 3 ? "units" : "unit"} right or left changes $y$ by ${num(a.abs().mul(difficulty === 3 ? 2 : 1))}, ${a.sign() > 0 ? "upward" : "downward"}.`,
      ],
      solution: [
        { text: "Plot the vertex $(h, k)$.", math: `(${h}, ${k})` },
        { text: "Use the slope $a$ on the right branch and $-a$ on the left branch (mirror image).", math: `(${h + 2}, ${a.mul(2).add(k).toString()}),\\ (${h - 2}, ${a.mul(2).add(k).toString()})` },
      ],
      misconceptions: ["transformation-direction"],
      params: { h, k, a: a.toNumber(), expr },
    };
  },
  verify(q) {
    const p = q.params as { h: number; k: number; a: number; expr: string };
    return close(ev(p.expr, { x: p.h }), p.k) ? [] : ["vertex not on curve"];
  },
};

/* ------------------------------------------------------------------ */
/* Absolute value inequalities                                         */
/* ------------------------------------------------------------------ */

type Op = "<" | "<=" | ">" | ">=";
const opTex = (o: Op): string => (o === "<" ? "<" : o === "<=" ? "\\le" : o === ">" ? ">" : "\\ge");
const flipOp = (o: Op): Op => (o === "<" ? ">" : o === "<=" ? ">=" : o === ">" ? "<" : "<=");
const holds = (lhs: number, o: Op, rhs: number): boolean => {
  const eq = Math.abs(lhs - rhs) < 1e-9;
  return o === "<" ? lhs < rhs && !eq : o === "<=" ? lhs < rhs || eq : o === ">" ? lhs > rhs && !eq : lhs > rhs || eq;
};
const inSpec = (parts: IntervalPart[], x: number): boolean => parts.some((p) => (x > p.lo + 1e-9 || (p.loClosed && Math.abs(x - p.lo) < 1e-9)) && (x < p.hi - 1e-9 || (p.hiClosed && Math.abs(x - p.hi) < 1e-9)));

/** Solution (as intervals in x) of |px+q| op t. */
function solveAbs(p: number, q: number, op: Op, t: Frac): Iv[] {
  const closed = op === "<=" || op === ">=";
  const less = op === "<" || op === "<=";
  const lo0 = frac(-q).sub(t).div(p);
  const hi0 = frac(-q).add(t).div(p);
  const lo = lo0.compare(hi0) <= 0 ? lo0 : hi0;
  const hi = lo0.compare(hi0) <= 0 ? hi0 : lo0;
  if (t.sign() < 0) return less ? [] : [ivAll()];
  if (t.isZero()) {
    const c = frac(-q, p);
    if (op === "<") return [];
    if (op === "<=") return [iv(c, c, true, true)];
    if (op === ">") return [iv(-Infinity, c), iv(c, Infinity)];
    return [ivAll()];
  }
  return less ? [iv(lo, hi, closed, closed)] : [iv(-Infinity, lo, false, closed), iv(hi, Infinity, closed, false)];
}

export const aiBasic: QuestionTemplate = {
  id: `${AI}.solve-and-write`,
  skillId: AI,
  title: "Solve an absolute value inequality",
  difficulties: [1, 2, 3, 4],
  formats: ["interval"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    let p = 1;
    let q = rng.nonZero(9);
    let a = 1;
    let r = 0;
    const op: Op = rng.pick<Op>(["<", "<=", ">", ">="]);
    let t = rng.int(1, 9);
    if (difficulty === 2) {
      p = rng.pick([2, 3, 4, 5]);
      q = rng.nonZero(9);
      t = rng.int(1, 12);
    } else if (difficulty === 3) {
      p = rng.pick([1, 2, 3, -2, -3]);
      a = rng.pick([2, 3, 4, 5]);
      r = rng.nonZero(9);
      t = rng.int(1, 9);
    } else if (difficulty === 4) {
      p = rng.pick([2, 3, 4, -2, -3]);
      a = rng.pick([-1, -2, -3, -4, -5]);
      r = rng.nonZero(12);
      t = rng.int(1, 8);
    }
    const s = a * t + r;
    const finalOp = a < 0 ? flipOp(op) : op;
    const parts = solveAbs(p, q, finalOp, frac(t));
    const uTex = linearTex(p, q);
    const lhs = `${absTex(a, uTex)}${r === 0 ? "" : signed(r).replace(/^\+ /, " + ").replace(/^- /, " - ")}`;
    const answer = intervalAnswer(parts, { notation: "interval" });
    const less = finalOp === "<" || finalOp === "<=";
    const complement = solveAbs(p, q, less ? (finalOp === "<" ? ">=" : ">") : finalOp === ">" ? "<=" : "<", frac(t));
    const hull = iv(parts[0]!.lo, parts[parts.length - 1]!.hi, parts[0]!.lc, parts[parts.length - 1]!.hc);
    const ds = [
      D(ivPlain(complement), "inequality-direction", less ? "A 'less than' absolute value inequality is an AND: the answer is BETWEEN the two boundary values." : "A 'greater than' absolute value inequality is an OR: the answer is OUTSIDE the two boundary values."),
      D(ivPlain(flipBrackets(parts)), "interval-notation", "The boundary values are right; check whether each is included ($\\le$, $\\ge$ → bracket) or not ($<$, $>$ → parenthesis)."),
      ...(parts.length > 1 ? [D(ivPlain([hull]), "inequality-direction", "An OR answer is two separate pieces; one interval would include the numbers in between.")] : []),
      ...(a < 0 ? [D(ivPlain(solveAbs(p, q, op, frac(t))), "inequality-direction", `Dividing by the negative number $${a}$ FLIPS the inequality sign.`)] : []),
    ];
    return {
      prompt: `Solve the inequality and write the solution in interval notation.\n\n$${lhs} ${opTex(op)} ${s}$`,
      answer,
      answerDisplay: ivTex(parts),
      inputHint: "Interval notation, e.g. [-3, 5] or (-inf, -2) U (4, inf)",
      hints: [
        "Isolate the absolute value first. If you divide by a NEGATIVE number, flip the inequality.",
        "Then: $|A| < t$ means $-t < A < t$ (AND, between). $|A| > t$ means $A < -t$ OR $A > t$ (outside).",
        `After isolating: $\\left|${uTex}\\right| ${opTex(finalOp)} ${t}$.`,
      ],
      solution: [
        ...(a !== 1 || r !== 0 ? [{ text: a < 0 ? `Isolate the absolute value. Dividing by $${a}$ flips the inequality.` : "Isolate the absolute value.", math: `\\left|${uTex}\\right| ${opTex(finalOp)} ${t}` }] : []),
        { text: less ? "Less than → AND: write one compound inequality." : "Greater than → OR: write two separate inequalities.", math: less ? `${-t} ${opTex(finalOp)} ${uTex} ${opTex(finalOp)} ${t}` : `${uTex} ${opTex(finalOp)} ${t}\\ \\text{ or }\\ ${uTex} ${opTex(flipOp(finalOp))} ${-t}` },
        { text: `Solve for $x$${p < 0 ? " (dividing by a negative flips each inequality)" : ""}.`, math: parts.map((x) => ivIneqTex(x)).join("\\ \\text{or}\\ ") },
        { text: "Write in interval notation.", math: ivTex(parts) },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["inequality-direction", "interval-notation"],
      params: { p, q, a, r, s, op },
    };
  },
  verify(q) {
    const pp = q.params as { p: number; q: number; a: number; r: number; s: number; op: Op };
    if (q.answer.kind !== "interval") return ["not interval"];
    const out: string[] = [];
    for (let i = -1500; i <= 1500; i++) {
      const x = i / 60;
      const lhs = pp.a * Math.abs(pp.p * x + pp.q) + pp.r;
      if (holds(lhs, pp.op, pp.s) !== inSpec(q.answer.parts, x)) {
        out.push(`x=${x}: inequality ${holds(lhs, pp.op, pp.s)} vs answer ${inSpec(q.answer.parts, x)}`);
        break;
      }
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const aiSpecial: QuestionTemplate = {
  id: `${AI}.special-and-compound`,
  skillId: AI,
  title: "Special cases and compound absolute value inequalities",
  difficulties: [3, 4, 5],
  formats: ["interval"],
  calculator: "none",
  seconds: 130,
  generate({ rng, difficulty }) {
    if (difficulty === 5) {
      // c1 < |px + q| <= c2  (two strictness flags)
      const p = rng.pick([1, 2, 3, 4]);
      const q = rng.nonZero(8);
      const c1 = rng.int(1, 6);
      const c2 = c1 + rng.int(2, 6);
      const lowStrict = rng.chance(0.5);
      const highStrict = rng.chance(0.5);
      const hi = (v: number) => frac(v - q, p);
      const lo = (v: number) => frac(-v - q, p);
      // |u| in (c1, c2): u in [-c2, -c1) U (c1, c2] with strictness inherited
      const parts = [iv(lo(c2), lo(c1), !highStrict, !lowStrict), iv(hi(c1), hi(c2), !lowStrict, !highStrict)];
      const u = linearTex(p, q);
      const cmpTex = `${c1} ${lowStrict ? "<" : "\\le"} \\left|${u}\\right| ${highStrict ? "<" : "\\le"} ${c2}`;
      const answer = intervalAnswer(parts, { notation: "interval" });
      return {
        prompt: `Solve the compound inequality and write the solution in interval notation.\n\n$${cmpTex}$`,
        answer,
        answerDisplay: ivTex(parts),
        inputHint: "Two intervals joined with U, e.g. [-3, -1) U (2, 4]",
        hints: [
          "Split it into two inequalities: $|A| > c_1$ (or $\\ge$) AND $|A| < c_2$ (or $\\le$).",
          `$|A| \\geq c_1$ means $A \\le -c_1$ OR $A \\ge c_1$; $|A| \\le c_2$ means $-c_2 \\le A \\le c_2$. Combine: the overlap is two pieces.`,
          "Solve each piece for $x$ and keep the strictness ($<$ vs $\\le$) of the inequality each endpoint came from.",
        ],
        solution: [
          { text: "Rewrite as one inequality for the expression inside the absolute value.", math: `\\text{distance from }0\\text{: } ${c1} ${lowStrict ? "<" : "\\le"} |A| ${highStrict ? "<" : "\\le"} ${c2},\\quad A = ${u}` },
          { text: "On the positive side and the negative side:", math: `${c1} ${lowStrict ? "<" : "\\le"} ${u} ${highStrict ? "<" : "\\le"} ${c2}\\quad\\text{or}\\quad ${-c2} ${highStrict ? "<" : "\\le"} ${u} ${lowStrict ? "<" : "\\le"} ${-c1}` },
          { text: "Solve each by subtracting and dividing.", math: parts.map((x) => ivTex([x])).join("\\ \\cup\\ ") },
        ],
        distractors: safe(answer, [
          D(ivPlain([iv(parts[0]!.lo, parts[1]!.hi, parts[0]!.lc, parts[1]!.hc)]), "inequality-direction", "The two pieces are separate; the numbers between them are NOT solutions."),
          D(ivPlain(flipBrackets(parts)), "interval-notation", "Check which endpoints are included: $\\le$ gives a bracket, $<$ gives a parenthesis."),
          D(ivPlain([iv(lo(c1), hi(c1)), iv(lo(c2), hi(c2))]), "concept-misread", "The solution is the set of $x$ whose distance measure is BETWEEN $c_1$ and $c_2$."),
        ]),
        misconceptions: ["inequality-direction", "interval-notation"],
        params: { mode: "compound", p, q, c1, c2, lowStrict, highStrict },
      };
    }
    // Special cases: isolated absolute value compared with a negative or zero.
    const kind = difficulty === 3 ? rng.pick(["neg-less", "neg-greater"]) : rng.pick(["neg-greater", "zero-le", "zero-gt", "zero-less", "neg-less"]);
    const p = rng.pick([1, 2, 3, 4, -2]);
    const q = rng.nonZero(8);
    const a = difficulty === 3 ? rng.pick([2, 3, 4]) : rng.pick([-2, -3, 2, -4, 3]);
    const r = rng.nonZero(9);
    let finalOp: Op;
    let t: number;
    switch (kind) {
      case "neg-less":
        finalOp = rng.pick<Op>(["<", "<="]);
        t = -rng.int(1, 6);
        break;
      case "neg-greater":
        finalOp = rng.pick<Op>([">", ">="]);
        t = -rng.int(1, 6);
        break;
      case "zero-le":
        finalOp = "<=";
        t = 0;
        break;
      case "zero-gt":
        finalOp = ">";
        t = 0;
        break;
      default:
        finalOp = "<";
        t = 0;
    }
    const op: Op = a < 0 ? flipOp(finalOp) : finalOp;
    const s = a * t + r;
    const parts = solveAbs(p, q, finalOp, frac(t));
    const uTex = linearTex(p, q);
    const lhs = `${absTex(a, uTex)}${signed(r).replace(/^\+ /, " + ").replace(/^- /, " - ")}`;
    const answer = intervalAnswer(parts, { notation: "interval" });
    const verdict = parts.length === 0 ? "no solution" : parts.length === 1 && parts[0]!.lo === -Infinity && parts[0]!.hi === Infinity ? "all real numbers" : parts.length === 1 && parts[0]!.lo === parts[0]!.hi ? `just $x = ${num(parts[0]!.lo as Frac)}$` : "all real numbers except one";
    const c0 = frac(-q, p);
    return {
      prompt: `Solve the inequality. Write the solution in interval notation. If there is no solution, write "no solution"; if every real number works, write $(-\\infty, \\infty)$; for a single value write $x = c$.\n\n$${lhs} ${opTex(op)} ${s}$`,
      answer,
      answerDisplay: parts.length === 0 ? "\\varnothing" : ivTex(parts),
      inputHint: "e.g. (-inf, inf), no solution, x = 3/2, or (-inf, 2) U (2, inf)",
      hints: [
        a < 0 ? `Isolate the absolute value. Dividing by $${a}$ FLIPS the inequality.` : "Isolate the absolute value expression.",
        "Ask: can an absolute value ever be negative? Compare the isolated absolute value with the number on the other side.",
        t < 0 ? "An absolute value is always $\\ge 0$. If it must be LESS than a negative number: impossible. If it must be GREATER than a negative number: always true." : "An absolute value is $0$ only when the inside is $0$, at $x = " + c0.toString() + "$.",
      ],
      solution: [
        { text: a < 0 ? `Isolate the absolute value (dividing by $${a}$ flips the sign).` : "Isolate the absolute value.", math: `\\left|${uTex}\\right| ${opTex(finalOp)} ${t}` },
        {
          text: t < 0 ? (finalOp === "<" || finalOp === "<=" ? "An absolute value is never negative, so it can never be less than a negative number: no solution." : "An absolute value is always at least 0, which is greater than any negative number: every real number is a solution.") : `The absolute value equals $0$ only at $x = ${num(c0)}$, so the solution is ${verdict}.`,
          math: parts.length === 0 ? "\\varnothing" : ivTex(parts),
        },
      ],
      distractors: safe(answer, [
        ...(parts.length === 0 ? [D("(-inf, inf)", "inequality-direction", "An absolute value can't be less than a negative number, so there is NO solution.")] : []),
        ...(parts.length === 1 && parts[0]!.lo === -Infinity && parts[0]!.hi === Infinity ? [D("no solution", "inequality-direction", "An absolute value is always greater than a negative number, so EVERY real number works.")] : []),
        ...(t === 0 ? [D("(-inf, inf)", "concept-misread", "Check the point where the inside equals $0$: does it satisfy the inequality?")] : []),
        D(`x = ${c0.toString()}`, "concept-misread", "Check what the inequality says about the point where the inside is $0$, and about every other point."),
        D(ivPlain([iv(-Infinity, c0), iv(c0, Infinity)]), "inequality-direction", "Re-check the inequality direction after isolating the absolute value."),
      ]),
      misconceptions: ["inequality-direction"],
      params: { mode: "special", p, q, a, r, s, op },
    };
  },
  verify(q) {
    const pp = q.params as { mode: string; p: number; q: number; a?: number; r?: number; s?: number; op?: Op; c1?: number; c2?: number; lowStrict?: boolean; highStrict?: boolean };
    if (q.answer.kind !== "interval") return ["not interval"];
    for (let i = -1500; i <= 1500; i++) {
      const x = i / 60;
      const u = Math.abs(pp.p * x + pp.q);
      const truth = pp.mode === "compound" ? holds(u, pp.lowStrict ? ">" : ">=", pp.c1!) && holds(u, pp.highStrict ? "<" : "<=", pp.c2!) : holds(pp.a! * u + pp.r!, pp.op!, pp.s!);
      if (truth !== inSpec(q.answer.parts, x)) return [`x=${x}: truth ${truth} vs answer`];
    }
    return [];
  },
};

export const ABS_EQUATIONS = [aeBasic, aeVariable, aeTwoAbs];
export const ABS_GRAPHS = [agFeatures, agFromGraph, agPlot];
export const ABS_INEQUALITIES = [aiBasic, aiSpecial];
