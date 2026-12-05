/** u1.linear-forms — slope, slope-intercept / standard form, parallel & perpendicular, linear models. */
import { Frac, frac, gcd } from "@/lib/math/frac";
import { linearTex, num, plain, polyPlain, polyTex, term } from "@/lib/math/tex";
import type { QuestionTemplate } from "../../types";
import { D, P, choiceSpec, ev, lineTex, par, safe, stdForm, stdTex } from "./util";

const SKILL = "u1.linear-forms";

/* ------------------------------------------------------------------ */

export const twoPoints: QuestionTemplate = {
  id: `${SKILL}.two-points`,
  skillId: SKILL,
  title: "Equation of a line from two points",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let m: Frac, b: Frac, x1: number, y1: number, x2: number, y2: number;
    do {
      const q = difficulty <= 2 ? 1 : rng.pick([2, 3, 4]);
      let p = difficulty === 1 ? rng.nonZero(3, 2) : difficulty === 2 ? rng.nonZero(6, 2) : rng.nonZero(7, 1);
      while (q > 1 && (gcd(p, q) !== 1 || Math.abs(p) === q)) p = rng.nonZero(7, 1);
      m = frac(p, q);
      x1 = difficulty === 3 ? q * rng.int(-2, 2) : rng.int(-5, 5);
      if (difficulty <= 3) {
        b = frac(rng.nonZero(difficulty === 1 ? 6 : 10));
        y1 = m.mul(x1).add(b).toNumber();
      } else {
        y1 = rng.int(-8, 8);
        b = frac(y1).sub(m.mul(x1));
      }
      const dx = q * rng.nonZero(2);
      x2 = x1 + dx;
      y2 = y1 + p * (dx / q);
    } while (b.isZero() || Math.abs(y2) > 20 || Math.abs(x2) > 12);

    const slopeTex = `\\frac{${y2} - ${par(y1)}}{${x2} - ${par(x1)}}`;
    const answer = { kind: "expression" as const, expr: polyPlain([m, b]), variables: ["x"], labels: ["y", "f(x)"] };
    return {
      prompt: `Find the equation of the line through $(${x1}, ${y1})$ and $(${x2}, ${y2})$.\n\nWrite it in slope-intercept form, $y = mx + b$.`,
      answer,
      answerDisplay: lineTex(m, b),
      inputHint: "Type an expression like y = 2x - 5 or (3/4)x + 1",
      hints: [
        "Start with the slope: $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$. Subtract in the same order on top and bottom.",
        `Your slope is $m = ${num(m)}$. Substitute one point into $y = mx + b$ and solve for $b$.`,
        `Use $(${x1}, ${y1})$: $${y1} = ${num(m)}(${x1}) + b$, so $b = ${num(b)}$.`,
      ],
      solution: [
        { text: "Find the slope from the two points.", math: `m = ${slopeTex} = ${num(m)}` },
        { text: "Substitute the slope and one point into $y = mx + b$.", math: `${y1} = ${num(m)}\\left(${x1}\\right) + b` },
        { text: "Solve for $b$.", math: `b = ${y1} - ${par(m.mul(x1))} = ${num(b)}` },
        { text: "Write the equation with $m$ and $b$.", math: lineTex(m, b) },
      ],
      distractors: safe(answer, [
        D(polyPlain([frac(1).div(m), b]), "concept-misread", "Slope is rise over run: change in $y$ divided by change in $x$ (not the other way around)."),
        D(polyPlain([m.neg(), b]), "sign-error", "Subtract the coordinates in the same order in the numerator and the denominator, or the slope's sign flips."),
        D(polyPlain([m, frac(y1)]), "concept-misread", "The $y$-coordinate of a point is not automatically the $y$-intercept. Solve for $b$ using $y = mx + b$."),
        D(polyPlain([m, b.neg()]), "sign-error", "Check the sign of $b$ when you solve $y_1 = mx_1 + b$."),
      ]),
      misconceptions: ["sign-error", "concept-misread"],
      params: { x1, y1, x2, y2 },
    };
  },
  verify(q) {
    const p = q.params as { x1: number; y1: number; x2: number; y2: number };
    if (q.answer.kind !== "expression") return ["not an expression"];
    const e = q.answer.expr;
    const out: string[] = [];
    if (Math.abs(ev(e, { x: p.x1 }) - p.y1) > 1e-9) out.push("line misses point 1");
    if (Math.abs(ev(e, { x: p.x2 }) - p.y2) > 1e-9) out.push("line misses point 2");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const standardForm: QuestionTemplate = {
  id: `${SKILL}.standard-form`,
  skillId: SKILL,
  title: "Slope-intercept to standard form",
  difficulties: [2, 3, 4],
  formats: ["equation"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const m: Frac = difficulty === 2 ? frac(rng.nonZero(6, 2)) : frac(rng.nonZero(7, 1), rng.pick([2, 3, 4, 5]));
    const b: Frac = difficulty <= 3 ? frac(rng.nonZero(9)) : frac(rng.nonZero(9), rng.pick([2, 3, 4, 5]));
    const { A, B, C } = stdForm(m, b);
    const answer = {
      kind: "equation" as const,
      lhs: `${A}*x+${P(B)}*y`,
      rhs: `${C}`,
      variables: ["x", "y"],
      requireSameScale: true,
    };
    const multiplier = m.d === 1 && b.d === 1 ? null : Math.abs(B);
    return {
      prompt: `Write $${lineTex(m, b)}$ in standard form, $Ax + By = C$, where $A$, $B$ and $C$ are integers with no common factor and $A > 0$.`,
      answer: { ...answer, display: stdTex(A, B, C) },
      answerDisplay: stdTex(A, B, C),
      inputHint: "Type an equation like 3x - 2y = 8",
      hints: [
        "Standard form has both variables on the left and the constant on the right.",
        multiplier ? `Clear the fractions first: multiply every term by $${multiplier}$.` : "Move the $x$-term to the left side. Its sign changes when it crosses the equals sign.",
        `Make $A$ positive by multiplying the whole equation by $-1$ if needed.`,
      ],
      solution: [
        { text: "Start from slope-intercept form.", math: lineTex(m, b) },
        ...(multiplier
          ? [{ text: `Multiply every term by $${multiplier}$ to clear the fractions.`, math: `${multiplier}y = ${polyTex([m.mul(multiplier), b.mul(multiplier)])}` }]
          : []),
        { text: "Move the $x$-term to the left side (its sign changes).", math: `${term(m.mul(multiplier ?? 1).neg(), "x", 1, true)}${term(frac(multiplier ?? 1), "y", 1, false)} = ${num(b.mul(multiplier ?? 1))}` },
        { text: "Multiply by $-1$ if needed so that $A > 0$, and check there is no common factor.", math: stdTex(A, B, C) },
      ],
      distractors: safe(answer, [
        D(`${-A}*x+${P(B)}*y=${C}`, "sign-error", "When you move the $x$-term to the other side, its sign changes."),
        D(`${A}*x+${P(B)}*y=${-C}`, "sign-error", "Check the sign of the constant on the right side."),
        D(`${P(B)}*x+${A}*y=${C}`, "concept-misread", "$A$ is the coefficient of $x$ and $B$ is the coefficient of $y$."),
      ]),
      misconceptions: ["sign-error", "fraction-arithmetic"],
      params: { m: m.toString(), b: b.toString(), A, B, C },
    };
  },
  verify(q) {
    const p = q.params as { m: string; b: string; A: number; B: number; C: number };
    const toNum = (s: string) => (s.includes("/") ? Number(s.split("/")[0]) / Number(s.split("/")[1]) : Number(s));
    const m = toNum(p.m);
    const b = toNum(p.b);
    const out: string[] = [];
    for (const x of [-3, 0, 2, 5]) {
      const y = m * x + b;
      if (Math.abs(p.A * x + p.B * y - p.C) > 1e-9) out.push(`point at x=${x} not on standard-form line`);
    }
    if (gcd(gcd(p.A, p.B), p.C) !== 1 || p.A <= 0) out.push("not lowest terms / A not positive");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const parallelPerp: QuestionTemplate = {
  id: `${SKILL}.parallel-perpendicular`,
  skillId: SKILL,
  title: "Parallel and perpendicular lines",
  difficulties: [3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const perp = rng.chance(0.5);
    const q = rng.pick([1, 2, 3, 4]);
    let p = rng.nonZero(5, 1);
    while (gcd(p, q) !== 1 || Math.abs(p) === q) p = rng.nonZero(5, 1);
    const m = frac(p, q);
    const m2 = perp ? frac(-q, p) : m;
    const x0 = difficulty >= 5 ? rng.int(-6, 6) : m2.d * rng.int(-2, 2);
    const y0 = rng.int(-8, 8);
    const b0 = frac(rng.nonZero(8));
    const b2 = frac(y0).sub(m2.mul(x0));
    const std = stdForm(m, b0);
    const baseTex = difficulty >= 4 ? stdTex(std.A, std.B, std.C) : lineTex(m, b0);
    const word = perp ? "perpendicular" : "parallel";
    const answer = { kind: "expression" as const, expr: polyPlain([m2, b2]), variables: ["x"], labels: ["y", "f(x)"] };
    return {
      prompt: `Write the equation of the line through $(${x0}, ${y0})$ that is ${word} to $${baseTex}$.\n\nGive your answer in slope-intercept form.`,
      answer,
      answerDisplay: lineTex(m2, b2),
      inputHint: "Type an expression like y = -2x + 7",
      hints: [
        difficulty >= 4 ? "First find the slope of the given line: solve for $y$ to get slope-intercept form." : "Read the slope of the given line.",
        perp ? "Perpendicular slopes are negative reciprocals: flip the fraction AND change the sign." : "Parallel lines have the same slope.",
        `The new slope is $${num(m2)}$. Substitute $(${x0}, ${y0})$ into $y = mx + b$ and solve for $b$.`,
      ],
      solution: [
        { text: difficulty >= 4 ? "Solve the given equation for $y$ to find its slope." : "Read the slope of the given line.", math: `m = ${num(m)}` },
        {
          text: perp ? "The slope of a perpendicular line is the negative reciprocal." : "A parallel line has the same slope.",
          math: perp ? `m_{\\perp} = -\\frac{1}{${num(m)}} = ${num(m2)}` : `m_{\\parallel} = ${num(m2)}`,
        },
        { text: "Substitute the point to find $b$.", math: `${y0} = ${num(m2)}\\left(${x0}\\right) + b \\;\\Rightarrow\\; b = ${num(b2)}` },
        { text: "Write the equation.", math: lineTex(m2, b2) },
      ],
      distractors: safe(answer, [
        D(polyPlain([perp ? m : m.neg(), frac(y0).sub((perp ? m : m.neg()).mul(x0))]), "concept-misread", perp ? "That line is parallel to the given one. Perpendicular means the negative reciprocal slope." : "Parallel lines have the SAME slope, not the opposite."),
        D(polyPlain([perp ? m.neg() : m2.neg().div(1), frac(y0).sub((perp ? m.neg() : m2.neg()).mul(x0))]), "sign-error", perp ? "Negating the slope is not enough: you must also take the reciprocal." : "Keep the slope's sign for a parallel line."),
        D(polyPlain([perp ? frac(1).div(m) : m, b0]), "concept-misread", "The new line must pass through the given point; the intercept of the old line does not carry over."),
      ]),
      misconceptions: ["concept-misread", "sign-error"],
      params: { perp, x0, y0, mn: m.toString(), mn2: m2.toString() },
    };
  },
  verify(q) {
    const p = q.params as { perp: boolean; x0: number; y0: number; mn: string; mn2: string };
    if (q.answer.kind !== "expression") return ["not expression"];
    const toNum = (s: string) => (s.includes("/") ? Number(s.split("/")[0]) / Number(s.split("/")[1]) : Number(s));
    const m = toNum(p.mn);
    const out: string[] = [];
    if (Math.abs(ev(q.answer.expr, { x: p.x0 }) - p.y0) > 1e-9) out.push("misses the point");
    const slope = ev(q.answer.expr, { x: 1 }) - ev(q.answer.expr, { x: 0 });
    if (p.perp ? Math.abs(slope * m + 1) > 1e-9 : Math.abs(slope - m) > 1e-9) out.push("slope relation wrong");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const linearTable: QuestionTemplate = {
  id: `${SKILL}.table`,
  skillId: SKILL,
  title: "Is the table linear?",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "graph-interpretation"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const n = 5;
    const xs: number[] = [rng.int(-3, 1)];
    const diffs = difficulty === 1 ? [1, 1, 1, 1] : rng.shuffle([1, 2, 3, 4, 2, 1]).slice(0, 4);
    for (const d of diffs) xs.push(xs[xs.length - 1]! + d);
    const linear = rng.chance(0.5);
    const mm = rng.nonZero(4, 2);
    const base = rng.int(-6, 6);
    let ys: number[];
    if (linear) ys = xs.map((x) => mm * x + base);
    else if (difficulty === 1) ys = xs.map((x, i) => base + (i === 0 ? 0 : 2 ** i) * (mm > 0 ? 1 : -1));
    else ys = xs.map((_, i) => base + mm * i); // constant y-step with uneven x-steps
    const slopes = xs.slice(1).map((x, i) => frac(ys[i + 1]! - ys[i]!, x - xs[i]!));
    const isLinear = slopes.every((s) => s.equals(slopes[0]!));
    const s1 = slopes[0]!;
    const firstDiff = Math.max(1, slopes.findIndex((sl) => !sl.equals(slopes[0]!)));
    const dy1 = ys[1]! - ys[0]!;
    const rows = xs.map((x, i) => [`$${x}$`, `$${ys[i]}$`]);
    const wrongSlope = frac(dy1);
    const correct = isLinear
      ? { label: `Yes, it is linear with slope $${num(s1)}$.` }
      : {
          label: `No, the slope changes (it is $${num(slopes[0]!)}$ between the first two rows but $${num(slopes[firstDiff]!)}$ between rows ${firstDiff + 1} and ${firstDiff + 2}).`,
        };
    const wrongs = isLinear
      ? [
          { label: "No, because the $x$-values are not evenly spaced.", misconception: "concept-misread" as const, feedback: "Linear means a constant rate of change, $\\frac{\\Delta y}{\\Delta x}$. The $x$-values do not have to be evenly spaced." },
          { label: "No, because the $y$-values are not constant.", misconception: "concept-misread" as const, feedback: "Constant $y$-values would be a horizontal line. Linear means the RATE of change is constant." },
          ...(wrongSlope.equals(s1) ? [] : [{ label: `Yes, it is linear with slope $${num(wrongSlope)}$.`, misconception: "concept-misread" as const, feedback: "Slope is change in $y$ divided by change in $x$. Divide by the change in $x$ too." }]),
          { label: `Yes, it is linear with slope $${num(s1.neg())}$.`, misconception: "sign-error" as const, feedback: "Check the sign of your slope." },
        ]
      : [
          { label: `Yes, $y$ changes by the same amount ($${dy1}$) each row.`, misconception: "concept-misread" as const, feedback: "The $y$-change is constant but the $x$-change is not, so the rate of change $\\frac{\\Delta y}{\\Delta x}$ is not constant." },
          { label: `Yes, it is linear with slope $${dy1}$.`, misconception: "concept-misread" as const, feedback: "Slope compares the change in $y$ to the change in $x$ for each pair of rows." },
          { label: "Yes, because every $x$-value has exactly one $y$-value.", misconception: "concept-misread" as const, feedback: "Being a function does not make it linear. Check whether the rate of change is constant." },
        ];
    const answer = choiceSpec(rng, correct, wrongs);
    return {
      prompt: "Is the relationship in the table linear? Check the rate of change between each pair of rows.",
      diagram: { type: "table", headers: ["$x$", "$y$"], rows },
      answer,
      answerDisplay: isLinear ? `\\text{linear, } m = ${num(s1)}` : "\\text{not linear}",
      hints: [
        "A linear function has the same slope between every pair of rows.",
        "Compute $\\frac{\\Delta y}{\\Delta x}$ for consecutive rows, dividing by the actual change in $x$.",
        isLinear ? "Every pair of rows gives the same ratio." : "At least one pair of rows gives a different ratio.",
      ],
      solution: [
        { text: "Compute the slope between each pair of consecutive rows.", math: slopes.map((s, i) => { const raw = `\\frac{${ys[i + 1]! - ys[i]!}}{${xs[i + 1]! - xs[i]!}}`; return num(s) === raw ? raw : `${raw} = ${num(s)}`; }).join(",\\;") },
        { text: isLinear ? "All of the slopes are equal, so the table is linear." : "The slopes are not all equal, so the table is not linear.", math: isLinear ? `m = ${num(s1)}` : "\\text{not constant}" },
      ],
      misconceptions: ["concept-misread"],
      params: { xs, ys, linear: isLinear, n, firstDiff },
    };
  },
  verify(q) {
    const p = q.params as { xs: number[]; ys: number[]; linear: boolean; firstDiff: number };
    const s = p.xs.slice(1).map((x, i) => (p.ys[i + 1]! - p.ys[i]!) / (x - p.xs[i]!));
    const lin = s.every((v) => Math.abs(v - s[0]!) < 1e-9);
    const out: string[] = [];
    if (lin !== p.linear) out.push("linearity flag inconsistent");
    // The "slope changes" claim must quote a row pair whose slope really differs from the first.
    if (!lin && Math.abs(s[p.firstDiff]! - s[0]!) < 1e-9) out.push("quoted row pair does not differ from the first slope");
    return out;
  },
};

/* ------------------------------------------------------------------ */

interface ModelCtx {
  inc: boolean;
  intro: string;
  at: (t: number, v: number) => string;
  askValue: (t: number) => string;
  askTime: (v: number) => string;
  rateLabel: string;
  timeLabel: string;
  money?: boolean;
  zeroAsk?: string;
}

const MODELS: ModelCtx[] = [
  {
    inc: true,
    intro: "A swimming pool is being filled at a constant rate.",
    at: (t, v) => `after ${t} minutes it holds ${v} gallons`,
    askValue: (t) => `How many gallons does it hold after ${t} minutes?`,
    askTime: (v) => `After how many minutes does it hold ${v} gallons?`,
    rateLabel: "Rate of change (gallons per minute)",
    timeLabel: "minutes",
  },
  {
    inc: true,
    intro: "A student saves the same amount every week.",
    at: (t, v) => `after ${t} weeks the balance is \\$${v}`,
    askValue: (t) => `What is the balance after ${t} weeks, in dollars?`,
    askTime: (v) => `After how many weeks is the balance \\$${v}?`,
    rateLabel: "Rate of change (dollars per week)",
    timeLabel: "weeks",
    money: true,
  },
  {
    inc: true,
    intro: "A file downloads at a constant speed.",
    at: (t, v) => `after ${t} seconds ${v} MB have downloaded`,
    askValue: (t) => `How many MB have downloaded after ${t} seconds?`,
    askTime: (v) => `After how many seconds have ${v} MB downloaded?`,
    rateLabel: "Rate of change (MB per second)",
    timeLabel: "seconds",
  },
  {
    inc: false,
    intro: "A candle burns down at a constant rate.",
    at: (t, v) => `after ${t} hours it is ${v} cm tall`,
    askValue: (t) => `How tall is the candle after ${t} hours, in centimeters?`,
    askTime: (v) => `After how many hours is the candle ${v} cm tall?`,
    rateLabel: "Rate of change (cm per hour)",
    timeLabel: "hours",
    zeroAsk: "After how many hours does the candle burn out completely?",
  },
  {
    inc: false,
    intro: "A car uses gasoline at a steady rate on a highway trip.",
    at: (t, v) => `after ${t} hours the tank holds ${v} gallons`,
    askValue: (t) => `How many gallons are in the tank after ${t} hours?`,
    askTime: (v) => `After how many hours does the tank hold ${v} gallons?`,
    rateLabel: "Rate of change (gallons per hour)",
    timeLabel: "hours",
    zeroAsk: "After how many hours is the tank empty?",
  },
];

export const wordModel: QuestionTemplate = {
  id: `${SKILL}.word-model`,
  skillId: SKILL,
  title: "Linear models from two data points",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const ctx = rng.pick(MODELS);
    const q = rng.pick([1, 2, 4, 5]);
    const p = rng.int(1, 6);
    const k = rng.int(1, 3);
    const m = frac(ctx.inc ? p : -p, q);
    const dt = q * k;
    const t1 = rng.int(1, 6);
    const t2 = t1 + dt;
    // Decreasing: v1 is a multiple of p so the "burn out" time is a whole number.
    const w = rng.int(k + 4, k + 10);
    // Increasing contexts start from a non-negative initial amount: V(0) = v1 - m*t1 >= 0.
    const v1 = ctx.inc ? Math.ceil(m.mul(t1).toNumber()) + rng.int(0, 20) : p * w;
    const v2 = m.mul(dt).add(v1).toNumber();
    const steps = rng.int(1, 3);
    const t3 = t2 + q * steps;
    const v3 = m.mul(t3 - t1).add(v1).toNumber();
    const valueAsk = ctx.askValue(t3);
    const timeAsk = ctx.askTime(v3);
    const zeroT = ctx.inc ? t3 : t1 + w * q;
    const intro = `${ctx.intro} Measurements show that ${ctx.at(t1, v1)}, and ${ctx.at(t2, v2)}.`;
    const unit = /\((.*)\)/.exec(ctx.rateLabel)?.[1] ?? "unit of time";
    const mTex = num(m);
    const modelTex = `V(t) = ${linearTex(m, frac(v1).sub(m.mul(t1)), "t")}`;
    const common = {
      hints: [
        "Treat the two data points as (time, amount) and find the rate of change between them.",
        `The rate is $\\frac{${par(v2)} - ${par(v1)}}{${t2} - ${t1}} = ${mTex}$ ${unit}.`,
      ],
    };
    if (difficulty === 3) {
      const ans = v3;
      return {
        prompt: `${intro}\n\nAssume the rate stays constant. ${valueAsk}`,
        answer: { kind: "numeric", value: ans, exact: plain(frac(ans)) },
        answerDisplay: `${ans}`,
        hints: [...common.hints, `Start at $(${t1}, ${v1})$ and move ${t3 - t1} ${ctx.timeLabel}: $V = ${v1} ${m.sign() < 0 ? "-" : "+"} ${num(m.abs())}\\cdot${t3 - t1}$.`],
        solution: [
          { text: "Find the rate of change from the two data points.", math: `m = \\frac{${par(v2)} - ${par(v1)}}{${t2} - ${t1}} = ${mTex}` },
          { text: "Write the model using point-slope form.", math: `${modelTex}` },
          { text: `Evaluate at $t = ${t3}$.`, math: `V(${t3}) = ${v3}` },
        ],
        distractors: safe({ kind: "numeric", value: ans }, [
          D(`${v2 + (v2 - v1)}`, "concept-misread", "Check the time: the amount changes by the rate times the number of time units from the data point."),
          D(`${frac(v1).add(m.mul(t3)).toString()}`, "concept-misread", "Measure the time elapsed from the data point you start at, not from zero."),
        ]),
        misconceptions: ["concept-misread"],
        params: { t1, v1, t2, v2, t3, v3, mode: "value" },
      };
    }
    if (difficulty === 4) {
      return {
        prompt: `${intro}\n\nAssume the rate stays constant. ${timeAsk}`,
        answer: { kind: "numeric", value: t3, exact: `${t3}` },
        answerDisplay: `${t3}`,
        hints: [...common.hints, `Set $V(t) = ${v3}$ and solve: $${v1} ${m.sign() < 0 ? "-" : "+"} ${num(m.abs())}(t - ${t1}) = ${v3}$.`],
        solution: [
          { text: "Find the rate of change.", math: `m = \\frac{${par(v2)} - ${par(v1)}}{${t2} - ${t1}} = ${mTex}` },
          { text: "Write the model and set it equal to the target amount.", math: `${modelTex} = ${v3}` },
          { text: "Solve for $t$.", math: `t = ${t3}` },
        ],
        distractors: safe({ kind: "numeric", value: t3 }, [
          D(`${v3}`, "concept-misread", "You found the amount, but the question asks for the time."),
          D(`${t1 + (t3 - t2)}`, "arithmetic", "Re-check the rate: divide the needed change by the rate per unit of time."),
        ]),
        misconceptions: ["concept-misread"],
        params: { t1, v1, t2, v2, t3, v3, mode: "time" },
      };
    }
    // Level 5: rate + time to reach target (or burn-out).
    const target = ctx.inc ? v3 : 0;
    const askT = ctx.inc ? timeAsk : ctx.zeroAsk!;
    const tAns = ctx.inc ? t3 : zeroT;
    return {
      prompt: `${intro}\n\nAssume the rate stays constant. Find the rate of change, then answer the question.\n\n${askT}`,
      answer: {
        kind: "composite",
        parts: [
          { id: "rate", label: ctx.rateLabel, answer: { kind: "numeric", value: m.toNumber(), exact: m.toString(), lowestTerms: true }, inputHint: "A number or fraction, e.g. -3/4" },
          { id: "time", label: `Answer (${ctx.timeLabel})`, answer: { kind: "numeric", value: tAns, exact: `${tAns}` } },
        ],
      },
      answerDisplay: `m = ${mTex}, \\quad t = ${tAns}`,
      hints: [...common.hints, `Set $V(t) = ${target}$ in $${modelTex}$ and solve for $t$.`],
      solution: [
        { text: "Find the rate of change.", math: `m = \\frac{${par(v2)} - ${par(v1)}}{${t2} - ${t1}} = ${mTex}` },
        { text: "Write the linear model.", math: modelTex },
        { text: `Set the model equal to ${target} and solve for $t$.`, math: `${modelTex} = ${target} \\;\\Rightarrow\\; t = ${tAns}` },
      ],
      misconceptions: ["concept-misread", "sign-error"],
      params: { t1, v1, t2, v2, t3: tAns, v3: target, mode: "composite" },
    };
  },
  verify(q) {
    const p = q.params as { t1: number; v1: number; t2: number; v2: number; t3: number; v3: number; mode: string };
    const m = (p.v2 - p.v1) / (p.t2 - p.t1);
    const out: string[] = [];
    if (Math.abs(p.v1 + m * (p.t3 - p.t1) - p.v3) > 1e-9) out.push("model does not reach target");
    if (p.v1 - m * p.t1 < -1e-9 && m > 0) out.push("initial amount is negative (unrealistic context)");
    if (p.v2 < 0 || p.v1 < 0) out.push("negative measured quantity");
    if (q.answer.kind === "numeric") {
      const expect = p.mode === "value" ? p.v3 : p.t3;
      if (Math.abs(q.answer.value - expect) > 1e-9) out.push("numeric answer mismatch");
    }
    if (q.answer.kind === "composite") {
      const rate = q.answer.parts[0]!.answer;
      if (rate.kind !== "numeric" || Math.abs(rate.value - m) > 1e-9) out.push("rate mismatch");
    }
    return out;
  },
};

export const LINEAR_FORMS = [twoPoints, standardForm, parallelPerp, linearTable, wordModel];
