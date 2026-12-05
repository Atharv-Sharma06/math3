/** u1.systems-substitution, u1.systems-graphing and u1.systems-elimination. */
import { Frac, frac, gcd, lcm } from "@/lib/math/frac";
import { linearTex, num, polyPlain, polyTex, term } from "@/lib/math/tex";
import type { AnswerSpec, QuestionTemplate } from "../../types";
import { D, choiceSpec, close, distinctInts, eqTex, lineTex, ptPlain, ptTex, safe, stdForm, stdTex, systemTex, type Opt } from "./util";

const SS = "u1.systems-substitution";
const SG = "u1.systems-graphing";
const SE = "u1.systems-elimination";

const pointAnswer = (x: number, y: number): Extract<AnswerSpec, { kind: "point" }> => ({ kind: "point", x, y, display: ptTex(x, y) });

/** Wrong points: swapped, one coordinate negated. */
const pointDistractors = (x: number, y: number) => [
  D(ptPlain(y, x), "concept-misread", "Your coordinates are swapped: write the point as $(x, y)$."),
  D(ptPlain(x, -y), "sign-error", "Check the sign of $y$: substitute your point into BOTH equations."),
  D(ptPlain(-x, y), "sign-error", "Check the sign of $x$: substitute your point into BOTH equations."),
];

const coefTex = (c: number): string => (c === 1 ? "" : c === -1 ? "-" : `${c}`);
/** "+ 3" / "- 3" with a unit coefficient dropped: "+ ", "- " for ±1. */
const signedCoef = (c: number): string => `${c < 0 ? "-" : "+"} ${Math.abs(c) === 1 ? "" : Math.abs(c)}`;

/* ------------------------------------------------------------------ */
/* Substitution                                                        */
/* ------------------------------------------------------------------ */

export const ssLinear: QuestionTemplate = {
  id: `${SS}.linear`,
  skillId: SS,
  title: "Solve a linear system by substitution",
  difficulties: [1, 2, 3],
  formats: ["point"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 400; attempt++) {
      const x0 = rng.int(-6, 6);
      const y0 = rng.int(-6, 6);
      if (x0 === 0 || y0 === 0 || x0 === y0) continue;
      let eq1: string;
      let eq2: string;
      let first: { kind: "y"; m: number; b: number } | { kind: "x"; n: number; c: number };
      let A: number, B: number, C: number;
      let sub: string;
      if (difficulty <= 2) {
        const m = rng.nonZero(difficulty === 1 ? 3 : 5, difficulty === 1 ? 1 : 2);
        const b = y0 - m * x0;
        if (Math.abs(b) > 14) continue;
        A = difficulty === 1 ? 1 : rng.nonZero(4);
        B = difficulty === 1 ? rng.pick([1, -1]) : rng.nonZero(4);
        C = A * x0 + B * y0;
        if (A + B * m === 0) continue;
        first = { kind: "y", m, b };
        eq1 = lineTex(m, b);
        eq2 = eqTex(A, B, C);
        sub = `${term(A, "x", 1, true)} ${signedCoef(B)}\\left(${linearTex(m, b)}\\right) = ${C}`;
      } else {
        // x = ny + c  and  Ax + By = C
        const n = rng.nonZero(4, 2);
        const c = x0 - n * y0;
        if (Math.abs(c) > 14) continue;
        A = rng.nonZero(4);
        B = rng.nonZero(5);
        C = A * x0 + B * y0;
        if (A * n + B === 0) continue;
        first = { kind: "x", n, c };
        eq1 = `x = ${linearTex(n, c, "y")}`;
        eq2 = eqTex(A, B, C);
        sub = `${coefTex(A)}\\left(${linearTex(n, c, "y")}\\right) ${signedCoef(B)}y = ${C}`;
      }
      const answer = pointAnswer(x0, y0);
      const solvedFor = first.kind === "y" ? "$x$" : "$y$";
      const other = first.kind === "y" ? "$y$" : "$x$";
      return {
        prompt: `Solve the system by substitution.\n\n$$${systemTex([eq1, eq2])}$$\n\nGive the solution as an ordered pair $(x, y)$.`,
        answer,
        answerDisplay: ptTex(x0, y0),
        inputHint: "Type a point like (3, -2)",
        hints: [
          `The first equation already says what ${first.kind === "y" ? "$y$" : "$x$"} equals. Substitute that expression for ${first.kind === "y" ? "$y$" : "$x$"} in the second equation.`,
          `Solve the resulting equation for ${solvedFor}, then substitute back to find ${other}.`,
          "Check your ordered pair in BOTH original equations.",
        ],
        solution: [
          { text: `Substitute the expression for ${first.kind === "y" ? "$y$" : "$x$"} into the second equation (use parentheses).`, math: sub },
          { text: `Solve for ${solvedFor}.`, math: first.kind === "y" ? `x = ${x0}` : `y = ${y0}` },
          { text: `Substitute back into the first equation to find ${other}.`, math: first.kind === "y" ? `y = ${y0}` : `x = ${x0}` },
          { text: "Check in both equations.", math: ptTex(x0, y0) },
        ],
        distractors: safe(answer, pointDistractors(x0, y0)),
        misconceptions: ["sign-error", "distribution"],
        params: { x0, y0, A, B, C, first },
      };
    }
    throw new Error("ssLinear: no parameters");
  },
  verify(q) {
    const p = q.params as { A: number; B: number; C: number; first: { kind: string; m?: number; b?: number; n?: number; c?: number } };
    if (q.answer.kind !== "point") return ["not point"];
    const { x, y } = q.answer;
    const out: string[] = [];
    if (!close(p.A * x + p.B * y, p.C)) out.push("fails equation 2");
    if (p.first.kind === "y" ? !close(y, p.first.m! * x + p.first.b!) : !close(x, p.first.n! * y + p.first.c!)) out.push("fails equation 1");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const ssQuadratic: QuestionTemplate = {
  id: `${SS}.linear-quadratic`,
  skillId: SS,
  title: "Linear–quadratic system",
  difficulties: [4, 5],
  formats: ["point"],
  calculator: "none",
  seconds: 160,
  generate({ rng, difficulty }) {
    const a = difficulty === 4 ? 1 : rng.pick([1, 2, -1, -2]);
    const b = rng.nonZero(4);
    const c = rng.int(-6, 6);
    const [x1, x2raw] = distinctInts(rng, 2, -4, 4) as [number, number];
    const tangent = difficulty === 5 && rng.chance(0.25);
    const x2 = tangent ? x1 : x2raw;
    const f = (x: number) => a * x * x + b * x + c;
    const m = a * (x1 + x2) + b;
    const n = f(x1) - m * x1;
    const pts = tangent ? [{ x: x1, y: f(x1) }] : [{ x: x1, y: f(x1) }, { x: x2, y: f(x2) }].sort((u, v) => u.x - v.x);
    const answer: AnswerSpec = { kind: "points", points: pts, display: pts.map((p) => ptTex(p.x, p.y)).join(",\\; ") };
    const diffB = b - m;
    const diffC = c - n;
    const quadEq = `${term(a, "x", 2, true)}${term(diffB, "x", 1, false)}${term(diffC, "", 0, false)} = 0`;
    return {
      prompt: `Solve the system. List every solution.\n\n$$${systemTex([`y = ${polyTex([a, b, c])}`, lineTex(m, n)])}$$\n\nGive your answer as ordered pairs, separated by commas.`,
      answer,
      answerDisplay: pts.map((p) => ptTex(p.x, p.y)).join(",\\; "),
      inputHint: "Ordered pairs like (1, 2), (-3, 4)",
      hints: [
        "Both equations are solved for $y$, so set the two right-hand sides equal.",
        "Move every term to one side to get a quadratic equal to zero, then factor it.",
        "Each $x$-value you find must be paired with its $y$-value: substitute into the LINEAR equation (it's easier).",
      ],
      solution: [
        { text: "Set the expressions for $y$ equal to each other and move everything to one side.", math: `${polyTex([a, b, c])} = ${linearTex(m, n)} \\;\\Rightarrow\\; ${quadEq}` },
        { text: "Factor and solve.", math: tangent ? `${a === 1 ? "" : a === -1 ? "-" : a}${x1 === 0 ? "x" : `(x ${x1 < 0 ? "+" : "-"} ${Math.abs(x1)})`}^2 = 0 \\;\\Rightarrow\\; x = ${x1}` : `x = ${x1}\\ \\text{or}\\ x = ${x2}` },
        { text: "Find each $y$ from the linear equation.", math: pts.map((p) => `y = ${linearTex(m, n, `(${p.x})`)} = ${p.y}`).join(",\\; ") },
        { text: tangent ? "The line touches the parabola at exactly one point (it is tangent)." : "Write both solutions as ordered pairs.", math: pts.map((p) => ptTex(p.x, p.y)).join(",\\; ") },
      ],
      distractors: safe(answer, [
        ...(pts.length > 1 ? [D(ptPlain(pts[0]!.x, pts[0]!.y), "missed-solution", "A line can cross a parabola twice: find both intersection points.")] : []),
        D(pts.map((p) => ptPlain(p.y, p.x)).join(", "), "concept-misread", "Each solution is an ordered pair $(x, y)$ — don't swap the coordinates."),
        D(pts.map((p) => ptPlain(p.x, -p.y)).join(", "), "sign-error", "Substitute each $x$ into the linear equation again and keep the sign of $y$."),
        ...(pts.length > 1 ? [D(pts.map((p) => ptPlain(p.x, m * p.x + n + 1)).join(", "), "arithmetic", "Recompute each $y$ using the linear equation.")] : []),
      ]),
      misconceptions: ["missed-solution", "sign-error"],
      params: { a, b, c, m, n },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; c: number; m: number; n: number };
    if (q.answer.kind !== "points") return ["not points"];
    const out: string[] = [];
    for (const pt of q.answer.points) {
      if (!close(pt.y, p.a * pt.x * pt.x + p.b * pt.x + p.c)) out.push("not on the parabola");
      if (!close(pt.y, p.m * pt.x + p.n)) out.push("not on the line");
    }
    const disc = (p.b - p.m) ** 2 - 4 * p.a * (p.c - p.n);
    const expected = disc === 0 ? 1 : disc > 0 ? 2 : 0;
    if (expected !== q.answer.points.length) out.push("solution count disagrees with the discriminant");
    return out;
  },
};

/* ------------------------------------------------------------------ */
/* Graphing                                                            */
/* ------------------------------------------------------------------ */

export const sgRead: QuestionTemplate = {
  id: `${SG}.read-graph`,
  skillId: SG,
  title: "Solve a system by graphing",
  difficulties: [1, 2, 3],
  formats: ["point", "graph-interpretation"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 600; attempt++) {
      const x0 = rng.int(-6, 6);
      const y0 = rng.int(-6, 6);
      if (x0 === 0 || y0 === 0 || x0 === y0) continue;
      const pick = (): Frac => (difficulty === 1 ? frac(rng.nonZero(3, 1)) : difficulty === 2 ? frac(rng.nonZero(4, 1)) : frac(rng.nonZero(5, 1), rng.pick([2, 3])));
      const m1 = pick();
      const m2 = pick();
      if (m1.equals(m2)) continue;
      const b1 = frac(y0).sub(m1.mul(x0));
      const b2 = frac(y0).sub(m2.mul(x0));
      if (!b1.isInteger() || !b2.isInteger() || Math.abs(b1.toNumber()) > 9 || Math.abs(b2.toNumber()) > 9) continue;
      const answer = pointAnswer(x0, y0);
      const useStd = difficulty >= 2 && rng.chance(0.5);
      const s2 = stdForm(m2, b2);
      const eq1 = lineTex(m1, b1);
      const eq2 = useStd ? stdTex(s2.A, s2.B, s2.C) : lineTex(m2, b2);
      return {
        prompt: `The graphs of both equations are shown. Use them to solve the system.\n\n$$${systemTex([eq1, eq2])}$$\n\nGive the solution as an ordered pair $(x, y)$.`,
        diagram: {
          type: "graph",
          x: [-10, 10],
          y: [-10, 10],
          curves: [
            { kind: "fn", expr: polyPlain([m1, b1]), tone: "accent" },
            { kind: "fn", expr: polyPlain([m2, b2]), tone: "secondary" },
          ],
        },
        answer,
        answerDisplay: ptTex(x0, y0),
        inputHint: "Type a point like (3, -2)",
        hints: ["The solution of a system is the point where the two lines cross.", "Read the $x$- and $y$-coordinates of the intersection from the grid, then check them in both equations."],
        solution: [
          { text: "Find where the two lines intersect on the graph.", math: ptTex(x0, y0) },
          { text: "Check the point in both equations.", math: `${y0} = ${num(m1.mul(x0).add(b1))}\\quad\\text{and}\\quad ${y0} = ${num(m2.mul(x0).add(b2))}` },
        ],
        distractors: safe(answer, [...pointDistractors(x0, y0), D(ptPlain(0, b1), "concept-misread", "That is where the first line crosses the $y$-axis, not where the two lines meet.")]),
        misconceptions: ["concept-misread", "sign-error"],
        params: { m1: m1.toNumber(), b1: b1.toNumber(), m2: m2.toNumber(), b2: b2.toNumber() },
      };
    }
    throw new Error("sgRead: no parameters");
  },
  verify(q) {
    const p = q.params as { m1: number; b1: number; m2: number; b2: number };
    if (q.answer.kind !== "point") return ["not point"];
    const { x, y } = q.answer;
    const out: string[] = [];
    if (!close(y, p.m1 * x + p.b1) || !close(y, p.m2 * x + p.b2)) out.push("point is not on both lines");
    if (close(p.m1, p.m2)) out.push("parallel lines");
    else if (!close((p.b2 - p.b1) / (p.m1 - p.m2), x)) out.push("x differs from the algebraic intersection");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const sgClassify: QuestionTemplate = {
  id: `${SG}.classify`,
  skillId: SG,
  title: "How many solutions does the system have?",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const kind = rng.pick(["one", "none", "infinite"]);
    let A = 0, B = 0, C = 0, A2 = 0, B2 = 0, C2 = 0;
    let x0 = 0;
    let y0 = 0;
    if (kind === "one") {
      x0 = rng.int(-5, 5);
      y0 = rng.int(-5, 5);
      do {
        A = rng.nonZero(5);
        B = rng.nonZero(5);
        A2 = rng.nonZero(5);
        B2 = rng.nonZero(5);
      } while (A * B2 - A2 * B === 0);
      C = A * x0 + B * y0;
      C2 = A2 * x0 + B2 * y0;
    } else {
      A = rng.nonZero(5);
      B = rng.nonZero(5);
      C = rng.nonZero(12);
      const g = gcd(gcd(Math.abs(A), Math.abs(B)), Math.abs(C));
      A /= g;
      B /= g;
      C /= g;
      const k = rng.pick([2, 3, -2, 4]);
      A2 = A * k;
      B2 = B * k;
      C2 = kind === "infinite" ? C * k : C * k + rng.pick([-3, -2, 2, 3, 5]);
    }
    // Level 2: both slope-intercept; level 3: one of each; level 4: both standard form.
    const slope = (a: number, b: number, c: number) => lineTex(frac(-a, b), frac(c, b));
    const e1 = difficulty === 4 ? eqTex(A, B, C) : slope(A, B, C);
    const e2 = difficulty === 2 ? slope(A2, B2, C2) : eqTex(A2, B2, C2);
    const correct: Opt =
      kind === "one"
        ? { label: `Exactly one solution, $(${x0}, ${y0})$` }
        : kind === "none"
          ? { label: "No solution: the lines are parallel (same slope, different intercepts)" }
          : { label: "Infinitely many solutions: both equations describe the same line" };
    const wrongs: Opt[] =
      kind === "one"
        ? [
            { label: "No solution", misconception: "concept-misread", feedback: "These lines have different slopes, so they must cross exactly once." },
            { label: "Infinitely many solutions", misconception: "concept-misread", feedback: "The lines are not the same line, so they share only one point." },
            { label: `Exactly one solution, $(${y0}, ${x0})$`, misconception: "concept-misread", feedback: "Your coordinates are swapped. Substitute the point into both equations to check." },
          ]
        : kind === "none"
          ? [
              { label: "Exactly one solution", misconception: "concept-misread", feedback: "Lines with the same slope never cross unless they are the same line." },
              { label: "Infinitely many solutions", misconception: "concept-misread", feedback: "The $y$-intercepts differ, so these are different parallel lines. They never meet." },
              { label: "Cannot be determined without graphing", misconception: "concept-misread", feedback: "Compare slopes and intercepts: same slope, different intercept means parallel." },
            ]
          : [
              { label: "No solution: the lines are parallel", misconception: "concept-misread", feedback: "Parallel lines have the same slope but DIFFERENT intercepts. These are the same line, so every point on it is a solution." },
              { label: "Exactly one solution", misconception: "concept-misread", feedback: "Same slope and same intercept means the lines coincide, not cross once." },
              { label: "Cannot be determined without graphing", misconception: "concept-misread", feedback: "Compare the equations: one is a multiple of the other." },
            ];
    return {
      prompt: `How many solutions does this system have?\n\n$$${systemTex([e1, e2])}$$`,
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: `\\text{${kind === "one" ? "one solution" : kind === "none" ? "no solution" : "infinitely many solutions"}}`,
      hints: ["Compare the slopes of the two lines. Rewrite in slope-intercept form if needed.", "Different slopes: one solution. Same slope, different intercepts: none. Same slope AND same intercept: infinitely many."],
      solution: [
        { text: "Write both equations in slope-intercept form and compare slopes and intercepts.", math: `${slope(A, B, C)}\\qquad ${slope(A2, B2, C2)}` },
        { text: kind === "one" ? "The slopes are different, so the lines cross exactly once." : kind === "none" ? "Same slope, different intercepts: parallel lines, so no solution." : "Same slope and the same intercept: the same line, so infinitely many solutions." },
      ],
      misconceptions: ["concept-misread"],
      params: { A, B, C, A2, B2, C2, kind },
    };
  },
  verify(q) {
    const p = q.params as { A: number; B: number; C: number; A2: number; B2: number; C2: number; kind: string };
    const det = p.A * p.B2 - p.A2 * p.B;
    const consistent = p.A * p.C2 - p.A2 * p.C === 0 && p.B * p.C2 - p.B2 * p.C === 0;
    const kind = det !== 0 ? "one" : consistent ? "infinite" : "none";
    return kind === p.kind ? [] : [`computed ${kind}, stored ${p.kind}`];
  },
};

/* ------------------------------------------------------------------ */
/* Elimination                                                         */
/* ------------------------------------------------------------------ */

export const seLinear: QuestionTemplate = {
  id: `${SE}.linear`,
  skillId: SE,
  title: "Solve a linear system by elimination",
  difficulties: [1, 2, 3, 4],
  formats: ["point"],
  calculator: "none",
  seconds: 130,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 500; attempt++) {
      const x0 = rng.int(-6, 6);
      const y0 = rng.int(-6, 6);
      if (x0 === 0 || y0 === 0 || x0 === y0) continue;
      let a1: number, b1: number, a2: number, b2: number;
      if (difficulty === 1) {
        a1 = rng.nonZero(5);
        a2 = rng.nonZero(5);
        b1 = rng.nonZero(5);
        b2 = -b1;
      } else if (difficulty === 2) {
        a1 = rng.nonZero(5);
        b1 = rng.nonZero(4);
        a2 = rng.nonZero(5);
        b2 = b1 * rng.pick([2, 3, -2, -3]);
      } else if (difficulty === 3) {
        a1 = rng.nonZero(5);
        a2 = rng.nonZero(5);
        b1 = rng.pick([2, 3, 4, 5, -2, -3]);
        b2 = rng.pick([2, 3, 4, 5, -2, -3]);
        if (Math.abs(b1) === Math.abs(b2) || gcd(Math.abs(b1), Math.abs(b2)) !== 1) continue;
      } else {
        a1 = rng.nonZero(7, 2);
        a2 = rng.nonZero(7, 2);
        b1 = rng.nonZero(7, 2);
        b2 = rng.nonZero(7, 2);
        if (Math.abs(b1) === Math.abs(b2)) continue;
      }
      if (a1 * b2 - a2 * b1 === 0) continue;
      const c1 = a1 * x0 + b1 * y0;
      const c2 = a2 * x0 + b2 * y0;
      if (Math.abs(c1) > 60 || Math.abs(c2) > 60) continue;
      // Eliminate y: multiply eq1 by m1 and eq2 by m2 so the y-coefficients cancel.
      const L = lcm(Math.abs(b1), Math.abs(b2));
      let m1 = L / b1;
      let m2 = -L / b2;
      if (m1 < 0 && m2 < 0) {
        m1 = -m1;
        m2 = -m2;
      }
      const sumX = m1 * a1 + m2 * a2;
      const sumC = m1 * c1 + m2 * c2;
      const answer = pointAnswer(x0, y0);
      const mult = (m: number, label: string) => (m === 1 ? "" : `Multiply ${label} by $${m}$. `);
      return {
        prompt: `Solve the system by elimination.\n\n$$${systemTex([eqTex(a1, b1, c1), eqTex(a2, b2, c2)])}$$\n\nGive the solution as an ordered pair $(x, y)$.`,
        answer,
        answerDisplay: ptTex(x0, y0),
        inputHint: "Type a point like (3, -2)",
        hints: [
          `Choose a variable to eliminate. The $y$-coefficients are $${b1}$ and $${b2}$: multiply the equations by numbers that make them opposites.`,
          m1 === 1 && m2 === 1 ? "The $y$-terms are already opposites: add the equations." : `Multiply the first equation by $${m1}$ and the second by $${m2}$, then add.`,
          "After finding one variable, substitute it into either original equation to find the other.",
        ],
        solution: [
          { text: m1 === 1 && m2 === 1 ? "The $y$-coefficients are already opposites, so no multiplying is needed." : `${mult(m1, "the first equation")}${mult(m2, "the second equation")}This makes the $y$-coefficients opposites.`, math: `${eqTex(m1 * a1, m1 * b1, m1 * c1)}\\qquad ${eqTex(m2 * a2, m2 * b2, m2 * c2)}` },
          { text: "Add the equations: the $y$ terms cancel.", math: `${term(sumX, "x", 1, true)} = ${sumC} \\;\\Rightarrow\\; x = ${x0}` },
          { text: "Substitute $x$ into the first original equation.", math: `${a1 === 1 ? "" : a1 === -1 ? "-" : a1}(${x0}) ${b1 < 0 ? "-" : "+"} ${Math.abs(b1) === 1 ? "" : Math.abs(b1)}y = ${c1} \\;\\Rightarrow\\; y = ${y0}` },
          { text: "Check in the other equation.", math: `${a2 === 1 ? "" : a2 === -1 ? "-" : a2}(${x0}) ${b2 < 0 ? "-" : "+"} ${Math.abs(b2) === 1 ? "" : Math.abs(b2)}(${y0}) = ${c2}\\ \\checkmark` },
        ],
        distractors: safe(answer, pointDistractors(x0, y0)),
        misconceptions: ["sign-error", "distribution"],
        params: { a1, b1, c1, a2, b2, c2 },
      };
    }
    throw new Error("seLinear: no parameters");
  },
  verify(q) {
    const p = q.params as { a1: number; b1: number; c1: number; a2: number; b2: number; c2: number };
    if (q.answer.kind !== "point") return ["not point"];
    const { x, y } = q.answer;
    const out: string[] = [];
    if (!close(p.a1 * x + p.b1 * y, p.c1) || !close(p.a2 * x + p.b2 * y, p.c2)) out.push("not a solution");
    const det = p.a1 * p.b2 - p.a2 * p.b1;
    if (!close((p.c1 * p.b2 - p.c2 * p.b1) / det, x) || !close((p.a1 * p.c2 - p.a2 * p.c1) / det, y)) out.push("Cramer's rule disagrees");
    return out;
  },
};

/* ------------------------------------------------------------------ */

interface WordCtx {
  intro: (T: number, M: number, p1: number, p2: number) => string;
  ask: string;
  unitAns: string;
  vars: [string, string];
  eq2: (M: number, p1: number, p2: number) => string;
  prices: [number, number];
  fixedPrices?: boolean;
}

const WORDS: WordCtx[] = [
  {
    intro: (T, M, p1, p2) => `A theater sold ${T} tickets for a total of \\$${M}. Adult tickets cost \\$${p1} each and student tickets cost \\$${p2} each.`,
    ask: "How many adult tickets were sold?",
    unitAns: "adult tickets",
    vars: ["a", "s"],
    eq2: (M, p1, p2) => `${p1}a + ${p2}s = ${M}`,
    prices: [12, 7],
  },
  {
    intro: (T, M) => `A jar holds ${T} coins, all dimes and nickels, worth ${M} cents in total.`,
    ask: "How many dimes are in the jar?",
    unitAns: "dimes",
    vars: ["d", "n"],
    eq2: (M) => `10d + 5n = ${M}`,
    prices: [10, 5],
    fixedPrices: true,
  },
  {
    intro: (T, M, p1, p2) => `A shop mixes almonds at \\$${p1} per pound with peanuts at \\$${p2} per pound to make ${T} pounds of mix worth \\$${M}.`,
    ask: "How many pounds of almonds are in the mix?",
    unitAns: "pounds of almonds",
    vars: ["a", "p"],
    eq2: (M, p1, p2) => `${p1}a + ${p2}p = ${M}`,
    prices: [9, 4],
  },
];

export const seWord: QuestionTemplate = {
  id: `${SE}.word-problem`,
  skillId: SE,
  title: "Elimination in a word problem",
  difficulties: [2, 3, 4],
  formats: ["word-problem", "numeric"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const ctx = rng.pick(WORDS);
    let [p1, p2] = ctx.prices;
    if (difficulty >= 3 && !ctx.fixedPrices) {
      p1 += rng.int(0, 4);
      p2 += rng.int(0, 2);
    }
    const n1 = rng.int(8, difficulty === 4 ? 60 : 35);
    const n2 = rng.int(8, difficulty === 4 ? 60 : 35);
    const T = n1 + n2;
    const M = p1 * n1 + p2 * n2;
    const answer: AnswerSpec = { kind: "numeric", value: n1, exact: `${n1}` };
    const [v1, v2] = ctx.vars;
    const eq1 = `${v1} + ${v2} = ${T}`;
    const eq2 = ctx.eq2(M, p1, p2);
    return {
      prompt: `${ctx.intro(T, M, p1, p2)}\n\nWrite a system of equations and solve it by elimination. ${ctx.ask}`,
      answer,
      answerDisplay: `${n1}`,
      inputHint: `A whole number (${ctx.unitAns})`,
      hints: [
        `Let $${v1}$ and $${v2}$ be the two quantities. One equation counts the items; the other adds up the money (or cents).`,
        `The system is $${eq1}$ and $${eq2}$. Multiply the first equation by $-${p2}$ to eliminate $${v2}$.`,
        "Solve for the quantity the question asks about, then check it in both equations.",
      ],
      solution: [
        { text: "Define variables and write the two equations.", math: systemTex([eq1, eq2]) },
        { text: `Multiply the first equation by $-${p2}$ so the $${v2}$ terms cancel when added.`, math: `-${p2}${v1} - ${p2}${v2} = ${-p2 * T} \\qquad ${eq2}` },
        { text: "Add the equations and solve.", math: `${p1 - p2}${v1} = ${M - p2 * T} \\;\\Rightarrow\\; ${v1} = ${n1}` },
        { text: `The other quantity is ${T} − ${n1} = ${n2}. Check: ${p1}(${n1}) + ${p2}(${n2}) = ${M}.` },
      ],
      distractors: safe(answer, [
        D(`${n2}`, "concept-misread", `That is the other quantity. The question asks for ${ctx.unitAns}.`),
        D(`${T}`, "concept-misread", "That is the total number of items."),
        D(`${Math.round(M / p1)}`, "concept-misread", "Not every item has the same price, so you cannot divide the total by one price."),
      ]),
      misconceptions: ["concept-misread"],
      params: { T, M, p1, p2 },
    };
  },
  verify(q) {
    const p = q.params as { T: number; M: number; p1: number; p2: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const n1 = q.answer.value;
    const n2 = p.T - n1;
    return n1 >= 0 && n2 >= 0 && close(p.p1 * n1 + p.p2 * n2, p.M) ? [] : ["does not satisfy both conditions"];
  },
};

export const SYSTEMS_SUBSTITUTION = [ssLinear, ssQuadratic];
export const SYSTEMS_GRAPHING = [sgRead, sgClassify];
export const SYSTEMS_ELIMINATION = [seLinear, seWord];
