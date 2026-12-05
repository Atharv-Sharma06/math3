/**
 * u7.unit-circle-values and u7.pythagorean-identity
 */
import { frac } from "@/lib/math/frac";
import type { AnswerSpec, ChoiceOption, QuestionTemplate } from "../../types";
import {
  PI,
  SPECIAL_DEGS,
  Surd,
  angleTex,
  fnTex,
  keepWrong,
  normDeg,
  piAnswer,
  piValue,
  quadrantOf,
  radFrac,
  radPlain,
  refDeg,
  surdAnswer,
  surdDisplay,
  surdRoot,
  trigExact,
  trigNumeric,
  type AngleUnit,
  type DSpec,
  type TrigFn,
} from "./helpers";

const ROMAN = ["I", "II", "III", "IV"];

const sTex = (fn: TrigFn, deg: number, unit: AngleUnit) => `${fnTex(fn)}\\left(${angleTex(deg, unit)}\\right)`;

/** A numeric distractor from a Surd (or skipped if null / same). */
function dFromSurd(s: Surd | null, misconception: DSpec["misconception"], feedback: string): DSpec[] {
  return s === null ? [] : [{ value: s.plain(), misconception, feedback }];
}

/* ------------------------------------------------------------------ */
/* u7.unit-circle-values.exact                                          */
/* ------------------------------------------------------------------ */

const SWAP: Record<TrigFn, TrigFn> = { sin: "cos", cos: "sin", tan: "cot", cot: "tan", csc: "sec", sec: "csc" };

/** Same quadrant, complementary reference angle (the classic 30/60 mix-up). */
function mirrorDeg(deg: number): number | null {
  const ref = refDeg(deg);
  if (ref === 0 || ref === 90 || ref === 45) return null;
  const r2 = 90 - ref;
  const q = quadrantOf(deg);
  return q === 1 ? r2 : q === 2 ? 180 - r2 : q === 3 ? 180 + r2 : 360 - r2;
}

export const ucExact: QuestionTemplate = {
  id: "u7.unit-circle-values.exact",
  skillId: "u7.unit-circle-values",
  title: "Exact trig values on the unit circle",
  difficulties: [1, 2, 3, 4],
  formats: ["radical", "fraction", "numeric"],
  calculator: "none",
  seconds: 45,
  generate({ rng, difficulty }) {
    const fns: TrigFn[] = difficulty <= 2 ? ["sin", "cos"] : difficulty === 3 ? ["sin", "cos", "tan"] : ["sin", "cos", "tan", "csc", "sec", "cot"];
    const fn = rng.pick(fns);
    const unit: AngleUnit = difficulty === 1 ? (rng.chance(0.5) ? "deg" : "rad") : rng.chance(0.5) ? "deg" : "rad";
    let deg: number;
    if (difficulty === 1) deg = rng.pick([0, 30, 45, 60, 90, 180, 270, 120, 150]);
    else if (difficulty === 2) deg = rng.pick(SPECIAL_DEGS.concat([360]));
    else if (difficulty === 3) deg = rng.pick(SPECIAL_DEGS.concat([360]));
    else deg = rng.pick(SPECIAL_DEGS) + 360 * rng.pick([-2, -1, 1, 2]);
    const s = trigExact(fn, deg);
    const mirror = mirrorDeg(deg);
    const ds: DSpec[] = [
      ...dFromSurd(trigExact(SWAP[fn], deg), "trig-values", `That is the value of $${fnTex(SWAP[fn])}$ at this angle — check which coordinate (or ratio) your function uses.`),
      ...(s && !s.isZero() ? dFromSurd(s.neg(), "quadrant-sign", "The magnitude is right but the sign is wrong: check the quadrant of the terminal side.") : []),
      ...(mirror !== null ? dFromSurd(trigExact(fn, mirror), "trig-values", "You mixed up the $30^\\circ$ and $60^\\circ$ values (e.g. $\\frac{\\sqrt3}{2}$ and $\\frac12$).") : []),
      ...(s === null
        ? [
            { value: "0", misconception: "trig-values" as const, feedback: "A ratio with zero in the denominator does not exist; it is not $0$." },
            { value: "1", misconception: "trig-values" as const, feedback: "Check which coordinate is zero at this angle; dividing by it means the value does not exist." },
          ]
        : s.isZero()
          ? [{ value: "1", misconception: "trig-values" as const, feedback: "At an axis one coordinate is $0$ and the other is $\\pm1$ — you picked the wrong one." }]
          : Math.abs(Math.abs(s.val()) - 1) < 1e-9
            ? [{ value: "0", misconception: "trig-values" as const, feedback: "At an axis one coordinate is $0$ and the other is $\\pm1$ — you picked the wrong one." }]
            : []),
    ];
    const answer: AnswerSpec = surdAnswer(s);
    const can = s === null;
    const refTxt = refDeg(deg);
    const quad = normDeg(deg) % 90 === 0 ? null : quadrantOf(deg);
    const nd = normDeg(deg);
    const ptCos = trigExact("cos", deg)!;
    const ptSin = trigExact("sin", deg)!;
    return {
      prompt: `Find the exact value of $${sTex(fn, deg, unit)}$.${difficulty >= 3 && ["tan", "csc", "sec", "cot"].includes(fn) ? " If the value does not exist, type \"DNE\"." : ""}`,
      answer,
      answerDisplay: surdDisplay(s),
      inputHint: "Exact value, e.g. -sqrt(3)/2 (no decimals)",
      hints: [
        "On the unit circle the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$.",
        `${deg !== nd ? `First find a coterminal angle in one turn: $${angleTex(nd, unit)}$. ` : ""}${quad ? `It lies in Quadrant ${ROMAN[quad - 1]} with reference angle $${angleTex(refTxt, unit)}$.` : "This is a quadrantal angle, so the point is on an axis: read it straight off the circle."}`,
        `The point is $\\left(${ptCos.tex()}, ${ptSin.tex()}\\right)$.${["tan", "csc", "sec", "cot"].includes(fn) ? " Use $\\tan = \\frac{y}{x}$, $\\csc = \\frac1y$, $\\sec = \\frac1x$, $\\cot = \\frac{x}{y}$." : ""}`,
      ],
      solution: [
        ...(deg !== nd ? [{ text: "Subtract or add full turns to find a coterminal angle between $0$ and one full turn.", math: `${angleTex(deg, unit)} \\sim ${angleTex(nd, unit)}` }] : []),
        quad
          ? { text: `The angle is in Quadrant ${ROMAN[quad - 1]}, with reference angle $${angleTex(refTxt, unit)}$. Use the reference-angle values and the quadrant's signs.`, math: `\\left(\\cos,\\sin\\right) = \\left(${ptCos.tex()},\\, ${ptSin.tex()}\\right)` }
          : { text: "This angle lies on an axis, so the point is $(\\pm1, 0)$ or $(0, \\pm1)$.", math: `\\left(\\cos,\\sin\\right) = \\left(${ptCos.tex()},\\, ${ptSin.tex()}\\right)` },
        { text: `Read off $${fnTex(fn)}$${["sin", "cos"].includes(fn) ? "" : " using its definition in terms of $x$ and $y$"}.`, math: `${sTex(fn, deg, unit)} = ${surdDisplay(s)}` },
      ],
      distractors: can ? ds : keepWrong(ds, s!.val()),
      misconceptions: ["trig-values", "quadrant-sign"],
      params: { fn, deg, unit },
    };
  },
  verify(q) {
    const p = q.params as { fn: TrigFn; deg: number };
    const want = trigNumeric(p.fn, p.deg);
    if (want === null) return q.answer.kind === "text" ? [] : ["expected undefined text answer"];
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    return Math.abs(q.answer.value - want) < 1e-9 ? [] : [`${q.answer.value} != ${want}`];
  },
};

/* ------------------------------------------------------------------ */
/* u7.unit-circle-values.combine                                        */
/* ------------------------------------------------------------------ */

type V = (fn: TrigFn, deg: number) => Surd | null;
interface Ex {
  tex: string;
  ev(v: V): Surd | null;
  /** Independent floating-point value (Math.sin etc.). */
  n(): number | null;
}
const T = (fn: TrigFn, deg: number, unit: AngleUnit): Ex => ({ tex: sTex(fn, deg, unit), ev: (v) => v(fn, deg), n: () => trigNumeric(fn, deg) });
const pw2 = (fn: TrigFn, deg: number, unit: AngleUnit): Ex => ({
  tex: `${fnTex(fn)}^{2}\\left(${angleTex(deg, unit)}\\right)`,
  ev: (v) => {
    const x = v(fn, deg);
    return x ? x.mul(x) : null;
  },
  n: () => {
    const t = trigNumeric(fn, deg);
    return t === null ? null : t * t;
  },
});
const bin = (a: Ex, b: Ex, op: "*" | "+" | "-" | "/", tex: string): Ex => ({
  tex,
  ev: (v) => {
    const x = a.ev(v);
    const y = b.ev(v);
    if (!x || !y) return null;
    if (op === "*") return x.mul(y);
    if (op === "+") return x.add(y);
    if (op === "-") return x.sub(y);
    if (y.isZero() || y.terms.length !== 1) return null;
    return x.div(y);
  },
  n: () => {
    const x = a.n();
    const y = b.n();
    if (x === null || y === null) return null;
    return op === "*" ? x * y : op === "+" ? x + y : op === "-" ? x - y : x / y;
  },
});

const absV: V = (fn, deg) => {
  const s = trigExact(fn, deg);
  return s && s.val() < 0 ? s.neg() : s;
};
const swapV: V = (fn, deg) => trigExact(fn === "sin" ? "cos" : fn === "cos" ? "sin" : fn, deg);

export const ucCombine: QuestionTemplate = {
  id: "u7.unit-circle-values.combine",
  skillId: "u7.unit-circle-values",
  title: "Combine exact trig values",
  difficulties: [4, 5],
  formats: ["radical", "numeric"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const pool = SPECIAL_DEGS.filter((d) => d % 90 !== 0);
    for (let attempt = 0; attempt < 200; attempt++) {
      const unit: AngleUnit = rng.chance(0.5) ? "deg" : "rad";
      const a = rng.pick(difficulty === 5 ? SPECIAL_DEGS : pool);
      const b = rng.pick(pool);
      const f1 = rng.pick(["sin", "cos"] as const);
      const f2 = rng.pick(["sin", "cos", "tan"] as const);
      let ex: Ex;
      const kind = difficulty === 4 ? rng.pick(["prod", "sum", "diff"]) : rng.pick(["sumprod", "quot", "diffsq"]);
      const A = T(f1, a, unit);
      const B = T(f2, b, unit);
      if (kind === "prod") ex = bin(A, B, "*", `${A.tex}\\cdot ${B.tex}`);
      else if (kind === "sum") ex = bin(A, B, "+", `${A.tex} + ${B.tex}`);
      else if (kind === "diff") ex = bin(A, B, "-", `${A.tex} - ${B.tex}`);
      else if (kind === "quot") ex = bin(A, B, "/", `\\dfrac{${A.tex}}{${B.tex}}`);
      else if (kind === "diffsq") {
        const P = pw2(f1, a, unit);
        const Q = pw2(f2 === "tan" ? "cos" : f2, b, unit);
        ex = bin(P, Q, "-", `${P.tex} - ${Q.tex}`);
      } else {
        // sin(a)cos(b) ± cos(a)sin(b)  or  cos(a)cos(b) ∓ sin(a)sin(b)
        const plus = rng.chance(0.5);
        const mode = rng.pick([0, 1]);
        const [p1, p2, p3, p4] = mode === 0 ? (["sin", "cos", "cos", "sin"] as const) : (["cos", "cos", "sin", "sin"] as const);
        const L = bin(T(p1, a, unit), T(p2, b, unit), "*", `${T(p1, a, unit).tex}${T(p2, b, unit).tex}`);
        const R = bin(T(p3, a, unit), T(p4, b, unit), "*", `${T(p3, a, unit).tex}${T(p4, b, unit).tex}`);
        ex = bin(L, R, plus ? "+" : "-", `${L.tex} ${plus ? "+" : "-"} ${R.tex}`);
      }
      const exact = trigExactV(ex);
      if (!exact || exact.isZero()) continue;
      const ds: DSpec[] = [
        ...dFromSurd(ex.ev(absV), "quadrant-sign", "Check the sign of each individual value before combining them."),
        ...dFromSurd(ex.ev(swapV), "trig-values", "Sine and cosine are swapped somewhere: $\\cos$ is the $x$-coordinate and $\\sin$ the $y$-coordinate."),
        ...dFromSurd(exact.neg(), "sign-error", "Your result is the opposite of the correct value — recheck the signs."),
      ];
      return {
        prompt: `Find the exact value of $${ex.tex}$. Write the answer in simplest exact form.`,
        answer: surdAnswer(exact),
        answerDisplay: exact.tex(),
        inputHint: "Exact value, e.g. (sqrt(6)-sqrt(2))/4",
        hints: [
          "Evaluate each trig value separately using the unit circle (reference angle and quadrant sign).",
          "Substitute the exact values, then multiply, add or divide the radicals.",
          "Rationalize any radical in a denominator and simplify.",
        ],
        solution: [
          { text: "Find each exact value from the unit circle.", math: exTerms(ex) },
          { text: "Substitute and combine.", math: `${ex.tex} = ${exact.tex()}` },
          { text: "The result is already in simplified radical form." },
        ],
        distractors: keepWrong(ds, exact.val()),
        misconceptions: ["trig-values", "quadrant-sign"],
        params: { exprTex: ex.tex, value: exact.val(), numeric: ex.n() },
      };
    }
    throw new Error("ucCombine: could not generate a non-degenerate expression");
  },
  verify(q) {
    const p = q.params as { value: number; numeric: number | null };
    if (p.numeric === null) return ["numeric evaluation undefined"];
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    return Math.abs(p.numeric - q.answer.value) < 1e-9 ? [] : [`exact ${q.answer.value} vs floating ${p.numeric}`];
  },
};

function trigExactV(ex: Ex): Surd | null {
  return ex.ev(trigExact);
}

/** Show the values used in the expression (rough listing). */
function exTerms(ex: Ex): string {
  const parts = [...ex.tex.matchAll(/\\(sin|cos|tan)(\^\{2\})?\\left\(([^()]*)\\right\)/g)];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const m of parts) {
    const key = `${m[1]}|${m[3]}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const arg = m[3]!;
    let deg: number | null = null;
    const d = /^(-?\d+)\^\\circ$/.exec(arg);
    if (d) deg = Number(d[1]);
    else {
      const r = /^(-?)(?:\\frac\{(\d*)\\pi\}\{(\d+)\}|(\d*)\\pi)$/.exec(arg);
      if (r) {
        const sg = r[1] === "-" ? -1 : 1;
        deg = r[3] ? (sg * (r[2] ? Number(r[2]) : 1) * 180) / Number(r[3]) : sg * (r[4] ? Number(r[4]) : 1) * 180;
      }
    }
    if (deg === null) continue;
    const v = trigExact(m[1] as TrigFn, deg);
    out.push(`${fnTex(m[1] as TrigFn)}\\left(${arg}\\right) = ${surdDisplay(v)}`);
  }
  return out.join(",\\quad ");
}

/* ------------------------------------------------------------------ */
/* u7.unit-circle-values.read-point                                     */
/* ------------------------------------------------------------------ */

const ptTex = (x: Surd, y: Surd) => `\\left(${x.tex()},\\, ${y.tex()}\\right)`;

export const ucReadPoint: QuestionTemplate = {
  id: "u7.unit-circle-values.read-point",
  skillId: "u7.unit-circle-values",
  title: "Coordinates on the unit circle",
  difficulties: [1, 2, 3, 4],
  formats: ["graph-interpretation", "radical", "numeric"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const inverse = difficulty >= 3 && rng.chance(difficulty === 3 ? 0.5 : 0.7);
    const deg = difficulty === 1 ? rng.pick([0, 30, 45, 60, 90, 120, 135, 150, 180, 270]) : rng.pick(SPECIAL_DEGS.filter((d) => d !== 0 || difficulty === 2));
    const unit: AngleUnit = difficulty === 1 ? "deg" : rng.chance(0.5) ? "deg" : "rad";
    const x = trigExact("cos", deg)!;
    const y = trigExact("sin", deg)!;
    const onAxis = normDeg(deg) % 90 === 0;
    const axisName = ({ 0: "positive $x$-axis", 90: "positive $y$-axis", 180: "negative $x$-axis", 270: "negative $y$-axis" } as Record<number, string>)[normDeg(deg)] ?? "";
    if (!inverse) {
      return {
        prompt: `The terminal side of $\\theta = ${angleTex(deg, unit)}$ meets the unit circle at the point $P(x, y)$. Give the exact values of $x = \\cos\\theta$ and $y = \\sin\\theta$.`,
        // Deliberately no angle: the diagram would print the very coordinates the student is asked for.
        diagram: { type: "unit-circle", caption: "The unit circle with the standard angles marked (in degrees)." },
        answer: {
          kind: "composite",
          parts: [
            { id: "x", label: "$x = \\cos\\theta$", answer: surdAnswer(x), inputHint: "e.g. -sqrt(2)/2" },
            { id: "y", label: "$y = \\sin\\theta$", answer: surdAnswer(y), inputHint: "e.g. 1/2" },
          ],
        },
        answerDisplay: `P${ptTex(x, y)}`,
        hints: [
          "On the unit circle, $x = \\cos\\theta$ and $y = \\sin\\theta$.",
          onAxis
            ? `This angle is a multiple of a quarter turn, so the terminal side lies along the ${axisName}.`
            : `The reference angle is $${angleTex(refDeg(deg), unit)}$; the quadrant tells you the signs of $x$ and $y$.`,
          onAxis
            ? `The point where the ${axisName} meets the unit circle is $\\left(${x.tex()},\\, ${y.tex()}\\right)$ (distance $1$ from the origin).`
            : `The reference-angle point is $\\left(\\cos,\\sin\\right)$ with values $\\frac{\\sqrt3}{2}, \\frac12$ or $\\frac{\\sqrt2}{2}, \\frac{\\sqrt2}{2}$ in some order.`,
        ],
        solution: [
          onAxis
            ? { text: `The terminal side of $${angleTex(deg, unit)}$ lies along the ${axisName}, so the point is on an axis at distance $1$ from the origin.` }
            : { text: `Find the reference angle and quadrant for $${angleTex(deg, unit)}$.`, math: `\\theta_{\\text{ref}} = ${angleTex(refDeg(deg), unit)}` },
          onAxis
            ? { text: "Read the coordinates of that point.", math: `x = ${x.tex()},\\quad y = ${y.tex()}` }
            : { text: "Take the first-quadrant point for that reference angle and apply the quadrant's signs.", math: `x = ${x.tex()},\\quad y = ${y.tex()}` },
          { text: "Write the point as $(\\cos\\theta, \\sin\\theta)$.", math: `P${ptTex(x, y)}` },
        ],
        misconceptions: ["trig-values", "quadrant-sign"],
        params: { inverse, deg },
      };
    }
    // inverse: point -> angle
    const useDeg = unit === "deg";
    const ansDeg = normDeg(deg);
    const ans: AnswerSpec = useDeg ? { kind: "numeric", value: ansDeg, exact: `${ansDeg}`, display: `${ansDeg}` } : piAnswer(radFrac(ansDeg));
    const refD = refDeg(deg);
    const fmt = (d: number) => (useDeg ? `${d}` : d === 0 ? "0" : radPlain(d));
    return {
      prompt: `The point $P${ptTex(x, y)}$ is on the unit circle and on the terminal side of an angle $\\theta$. Find $\\theta$ with ${useDeg ? "$0^\\circ \\le \\theta < 360^\\circ$" : "$0 \\le \\theta < 2\\pi$"}.${useDeg ? "" : " Give an exact answer in radians."}`,
      answer: ans,
      answerDisplay: angleTex(ansDeg, unit),
      inputHint: useDeg ? "A number of degrees" : "Type pi as pi, e.g. 5pi/4",
      hints: [
        "The coordinates are $(\\cos\\theta, \\sin\\theta)$. Ignore the signs first to find the reference angle.",
        `The reference angle has $\\cos = ${x.val() < 0 ? x.neg().tex() : x.tex()}$ and $\\sin = ${y.val() < 0 ? y.neg().tex() : y.tex()}$ (in absolute value).`,
        `The signs $(${x.val() > 0 ? "+" : x.val() < 0 ? "-" : "0"}, ${y.val() > 0 ? "+" : y.val() < 0 ? "-" : "0"})$ put $P$ ${onAxis ? `on the ${axisName}` : `in Quadrant ${ROMAN[quadrantOf(deg) - 1]}`}.`,
      ],
      solution: [
        { text: "Compare the coordinates with the first-quadrant values to get the reference angle.", math: `\\theta_{\\text{ref}} = ${angleTex(refD, unit)}` },
        { text: `The signs of $x$ and $y$ place the terminal side ${onAxis ? `on the ${axisName}` : `in Quadrant ${ROMAN[quadrantOf(deg) - 1]}`}.` },
        { text: "Measure the angle counterclockwise from the positive $x$-axis.", math: `\\theta = ${angleTex(ansDeg, unit)}` },
      ],
      distractors: keepWrong(
        [
          { value: fmt(refD), misconception: "quadrant-sign", feedback: "That is the reference angle. Use the signs of the coordinates to place the angle in the correct quadrant." },
          { value: fmt(360 - ansDeg === 360 ? 180 : 360 - ansDeg), misconception: "quadrant-sign", feedback: "That angle has the opposite sign in the $y$-coordinate." },
          { value: fmt((ansDeg + 180) % 360), misconception: "quadrant-sign", feedback: "That angle points the opposite way (both signs flipped)." },
        ],
        useDeg ? ansDeg : piValue(radFrac(ansDeg)),
      ),
      misconceptions: ["quadrant-sign", "trig-values"],
      params: { inverse, deg, useDeg },
    };
  },
  verify(q) {
    const p = q.params as { inverse: boolean; deg: number; useDeg?: boolean };
    const x = Math.cos((p.deg * PI) / 180);
    const y = Math.sin((p.deg * PI) / 180);
    if (!p.inverse) {
      if (q.answer.kind !== "composite") return ["expected composite"];
      const [px, py] = q.answer.parts.map((c) => (c.answer.kind === "numeric" ? c.answer.value : NaN));
      return Math.abs(px! - x) < 1e-9 && Math.abs(py! - y) < 1e-9 ? [] : ["coordinates wrong"];
    }
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const ang = p.useDeg ? q.answer.value : (q.answer.value * 180) / PI;
    const rad = (ang * PI) / 180;
    return Math.abs(Math.cos(rad) - x) < 1e-9 && Math.abs(Math.sin(rad) - y) < 1e-9 && ang >= 0 && ang < 360 ? [] : ["angle does not reproduce the point"];
  },
};

/* ------------------------------------------------------------------ */
/* u7.unit-circle-values.solve-angle                                    */
/* ------------------------------------------------------------------ */

const ALL_DEGS = SPECIAL_DEGS;

function solveSet(test: (deg: number) => boolean): number[] {
  return ALL_DEGS.filter(test);
}

function sameSet(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((x) => b.includes(x));
}

export const ucSolveAngle: QuestionTemplate = {
  id: "u7.unit-circle-values.solve-angle",
  skillId: "u7.unit-circle-values",
  title: "Find the angles with a given trig value",
  difficulties: [3, 4, 5],
  formats: ["set", "radical"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const unit: AngleUnit = difficulty === 4 && rng.chance(0.4) ? "deg" : "rad";
    const nonAxis = ALL_DEGS.filter((d) => d % 90 !== 0);
    let eqTex: string;
    let sols: number[];
    let wrongOpp: number[] = [];
    let fnName: TrigFn;
    let isSq = false;
    if (difficulty === 5) {
      isSq = true;
      fnName = rng.pick(["sin", "cos", "tan"] as const);
      const deg0 = rng.pick(nonAxis);
      const v = trigExact(fnName, deg0)!;
      const m = v.mul(v).terms[0]![1]; // rational v²
      sols = solveSet((d) => {
        const t = trigNumeric(fnName, d);
        return t !== null && Math.abs(t * t - m.toNumber()) < 1e-9;
      });
      eqTex = m.d === 1 ? `\\${fnName}^{2}\\theta = ${m.n}` : `${m.d}\\${fnName}^{2}\\theta = ${m.n}`;
    } else {
      fnName = rng.pick(difficulty === 3 ? (["sin", "cos"] as const) : (["sin", "cos", "tan"] as const));
      let deg0: number;
      if (difficulty === 4 && rng.chance(0.25)) deg0 = rng.pick([0, 90, 180, 270]);
      else deg0 = rng.pick(nonAxis);
      let v = trigExact(fnName, deg0);
      if (v === null) {
        deg0 = 135;
        v = trigExact(fnName, deg0);
      }
      const target = v!.val();
      sols = solveSet((d) => {
        const t = trigNumeric(fnName, d);
        return t !== null && Math.abs(t - target) < 1e-9;
      });
      eqTex = `\\${fnName}\\theta = ${v!.tex()}`;
      if (!v!.isZero()) wrongOpp = solveSet((d) => {
        const t = trigNumeric(fnName, d);
        return t !== null && Math.abs(t + target) < 1e-9;
      });
    }
    sols = sols.filter((d) => d < 360).sort((a, b) => a - b);
    const strs = sols.map((d) => (unit === "deg" ? `${d}` : d === 0 ? "0" : radPlain(d)));
    const vals = sols.map((d) => (unit === "deg" ? d : piValue(radFrac(d))));
    const dom = unit === "deg" ? "$0^\\circ \\le \\theta < 360^\\circ$" : "$0 \\le \\theta < 2\\pi$";
    const ds: { value: string; misconception: DSpec["misconception"]; feedback: string; set: number[] }[] = [];
    const strOf = (arr: number[]) => arr.map((d) => (unit === "deg" ? `${d}` : d === 0 ? "0" : radPlain(d))).join(", ");
    if (sols.length >= 2) ds.push({ value: strOf([sols[0]!]), misconception: "missed-solution", feedback: "There is another angle in the interval with the same value — look in the other quadrant that has this sign.", set: [sols[0]!] });
    if (wrongOpp.length && !isSq) ds.push({ value: strOf(wrongOpp), misconception: "quadrant-sign", feedback: "Those angles give the opposite sign. Check which quadrants have the sign in the equation.", set: wrongOpp });
    const refs = [...new Set(sols.map((d) => refDeg(d)))];
    if (refs.length === 1 && refs[0] !== sols[0]) ds.push({ value: strOf(refs), misconception: "quadrant-sign", feedback: "That is only the reference angle. Use the sign to place it in the correct quadrants.", set: refs });
    const answer: AnswerSpec = { kind: "set", values: vals, exact: strs, display: sols.map((d) => angleTex(d, unit)).join(",\\; "), requireExact: unit === "rad" };
    return {
      prompt: `Solve $${eqTex}$ for ${dom}. List every solution${unit === "rad" ? " as an exact multiple of $\\pi$" : ""}, separated by commas.`,
      answer,
      answerDisplay: sols.map((d) => angleTex(d, unit)).join(",\\; "),
      inputHint: unit === "rad" ? "e.g. pi/6, 5pi/6" : "e.g. 30, 150",
      hints: [
        isSq ? "Take the square root of both sides. Remember $\\pm$: both signs give solutions." : "Find the reference angle first by ignoring the sign of the right side.",
        "The sign of the value tells you which two quadrants to use (sine: I and II if positive, III and IV if negative; cosine: I and IV or II and III; tangent: I and III or II and IV).",
        `Reference angle(s): ${refs.map((d) => `$${angleTex(d, unit)}$`).join(", ")}. Place them in the correct quadrants and list all angles in the interval.`,
      ],
      solution: [
        ...(isSq
          ? [{ text: "Isolate the squared function and take both square roots.", math: `\\${fnName}\\theta = \\pm ${(() => { const m = trigExact(fnName, sols[0]!)!; return m.val() < 0 ? m.neg().tex() : m.tex(); })()}` }]
          : []),
        { text: `Reference angle${refs.length > 1 ? "s" : ""}: ${refs.map((d) => `$${angleTex(d, unit)}$`).join(", ")}.` },
        { text: `Use the quadrant signs to place every solution in ${dom}.`, math: `\\theta = ${sols.map((d) => angleTex(d, unit)).join(",\\; ")}` },
      ],
      distractors: ds.filter((d) => !sameSet(d.set, sols)).map(({ value, misconception, feedback }) => ({ value, misconception, feedback })),
      misconceptions: ["missed-solution", "quadrant-sign"],
      params: { fn: fnName, isSq, eqTex, sols, unit },
    };
  },
  verify(q) {
    const p = q.params as { fn: TrigFn; isSq: boolean; sols: number[] };
    // Independent sweep over every whole degree in [0, 360).
    const t0 = trigNumeric(p.fn, p.sols[0]!);
    if (t0 === null) return ["first solution undefined"];
    const sweep: number[] = [];
    for (let d = 0; d < 360; d++) {
      const t = trigNumeric(p.fn, d);
      if (t === null) continue;
      if (p.isSq ? Math.abs(t * t - t0 * t0) < 1e-9 : Math.abs(t - t0) < 1e-9) sweep.push(d);
    }
    return sameSet(sweep, p.sols) ? [] : [`sweep ${sweep} vs ${p.sols}`];
  },
};

/* ------------------------------------------------------------------ */
/* u7.pythagorean-identity.find-other                                   */
/* ------------------------------------------------------------------ */

const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [9, 40, 41],
  [12, 35, 37],
];

type AskKind = "cos" | "sin" | "tan" | "sum" | "prod" | "tanminus";

export const pythFindOther: QuestionTemplate = {
  id: "u7.pythagorean-identity.find-other",
  skillId: "u7.pythagorean-identity",
  title: "Find a trig value with the Pythagorean identity",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["fraction", "radical", "numeric"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 100; attempt++) {
      const quad = (difficulty === 1 ? 1 : rng.pick([1, 2, 3, 4])) as 1 | 2 | 3 | 4;
      const sx = quad === 1 || quad === 4 ? 1 : -1;
      const sy = quad === 1 || quad === 2 ? 1 : -1;
      const irrational = difficulty === 3 || difficulty === 4 ? rng.chance(difficulty === 3 ? 1 : 0.5) : difficulty === 5 ? rng.chance(0.4) : false;
      let X: Surd;
      let Y: Surd;
      let given: "sin" | "cos" = rng.pick(["sin", "cos"] as const);
      if (difficulty === 1) given = "sin";
      if (!irrational) {
        const [a, b, h] = rng.pick(TRIPLES);
        const swap = rng.chance(0.5);
        X = Surd.int(frac(sx * (swap ? a : b), h));
        Y = Surd.int(frac(sy * (swap ? b : a), h));
      } else {
        const q = rng.pick([3, 4, 5, 6, 7, 8]);
        const p = rng.int(1, q - 1);
        const m = q * q - p * p;
        const root = Math.round(Math.sqrt(m));
        if (root * root === m) continue;
        const known = Surd.int(frac(p, q));
        const other = surdRoot(frac(1, q), m);
        if (given === "sin") {
          Y = known.mul(Surd.int(sy));
          X = other.mul(Surd.int(sx));
        } else {
          X = known.mul(Surd.int(sx));
          Y = other.mul(Surd.int(sy));
        }
      }
      const gVal = given === "sin" ? Y : X;
      let ask: AskKind;
      if (difficulty <= 2) ask = given === "sin" ? "cos" : "sin";
      else if (difficulty === 3) ask = given === "sin" ? "cos" : "sin";
      else if (difficulty === 4) ask = "tan";
      else ask = rng.pick(["sum", "prod", "tanminus"] as const);
      if (difficulty === 5 && irrational) {
        // keep exam items readable: triples only for the combined asks
        continue;
      }
      let ans: Surd;
      let askTex: string;
      if (ask === "cos") {
        ans = X;
        askTex = "\\cos\\theta";
      } else if (ask === "sin") {
        ans = Y;
        askTex = "\\sin\\theta";
      } else if (ask === "tan") {
        ans = Y.div(X);
        askTex = "\\tan\\theta";
      } else if (ask === "sum") {
        ans = Y.add(X);
        askTex = "\\sin\\theta + \\cos\\theta";
      } else if (ask === "prod") {
        ans = Y.mul(X);
        askTex = "\\sin\\theta\\cos\\theta";
      } else {
        ans = Y.div(X).sub(Y);
        askTex = "\\tan\\theta - \\sin\\theta";
      }
      if (ans.isZero()) continue;
      const qText = `$\\theta$ is in Quadrant ${ROMAN[quad - 1]}`;
      const givenTex = `\\${given}\\theta = ${gVal.tex()}`;
      const identityStep = given === "sin" ? "\\cos^2\\theta = 1 - \\sin^2\\theta" : "\\sin^2\\theta = 1 - \\cos^2\\theta";
      const g2 = gVal.mul(gVal);
      const otherSq = Surd.int(1).sub(g2);
      const otherAbs = given === "sin" ? (X.val() < 0 ? X.neg() : X) : Y.val() < 0 ? Y.neg() : Y;
      const otherName = given === "sin" ? "\\cos\\theta" : "\\sin\\theta";
      const ds: DSpec[] = [
        ...dFromSurd(ans.neg(), "quadrant-sign", "The magnitude is right but the sign is wrong. Re-read which quadrant $\\theta$ is in."),
        ...(ask === "cos" || ask === "sin" ? dFromSurd(Surd.int(1).sub(gVal), "formula-confusion", "$1 - \\" + given + "\\theta$ is not the other value — the identity is $\\sin^2\\theta + \\cos^2\\theta = 1$ with squares.") : []),
        ...(ask === "cos" || ask === "sin" ? dFromSurd(otherSq, "formula-confusion", "That is the SQUARE of the value. Take the square root, then apply the sign from the quadrant.") : []),
        ...(ask === "tan" ? dFromSurd(X.div(Y), "trig-values", "That is $\\cot\\theta = \\frac{x}{y}$. Tangent is $\\frac{\\sin\\theta}{\\cos\\theta}$.") : []),
        ...(ask === "tan" ? dFromSurd(Y.mul(X), "formula-confusion", "$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ — a quotient, not a product.") : []),
        ...(ask === "sum" || ask === "prod" || ask === "tanminus" ? dFromSurd(ask === "sum" ? Y.sub(X) : ask === "prod" ? Y.mul(X).neg() : Y.div(X).add(Y), "sign-error", "Check the sign of each value before combining.") : []),
        ...(ask === "sum" ? dFromSurd(otherAbs.add(Y.val() < 0 ? Y.neg() : Y), "quadrant-sign", "Both values carry the signs from the quadrant — don't use absolute values.") : []),
      ];
      return {
        prompt: `Given $${givenTex}$ and ${qText}, find the exact value of $${askTex}$.${ask === "cos" || ask === "sin" || ask === "tan" ? "" : " Write it in simplest form."}`,
        answer: surdAnswer(ans),
        answerDisplay: ans.tex(),
        inputHint: ans.hasRadical() ? "Exact value, e.g. -2*sqrt(2)/3" : "A fraction in lowest terms, e.g. -12/13",
        hints: [
          "Use the Pythagorean identity $\\sin^2\\theta + \\cos^2\\theta = 1$ to find the missing value.",
          `Solve for the unknown: $${identityStep}$. Take the square root (it gives $\\pm$) and use the quadrant to choose the sign.`,
          ask === "cos" || ask === "sin" ? `In Quadrant ${ROMAN[quad - 1]}, $${given === "sin" ? "\\cos\\theta" : "\\sin\\theta"}$ is ${(given === "sin" ? sx : sy) > 0 ? "positive" : "negative"}.` : "Find both $\\sin\\theta$ and $\\cos\\theta$ with their signs, then use $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ or combine them.",
        ],
        solution: [
          { text: "Start from the Pythagorean identity and solve for the missing value.", math: identityStep },
          { text: "Substitute the given value.", math: `${otherName.replace("\\theta", "^2\\theta")} = 1 - \\left(${gVal.tex()}\\right)^2 = ${otherSq.tex()}` },
          { text: `Take the square root and choose the sign from Quadrant ${ROMAN[quad - 1]}.`, math: `${otherName} = ${(given === "sin" ? X : Y).tex()}` },
          ...(ask === "cos" || ask === "sin"
            ? []
            : [{ text: `Now compute $${askTex}$ from $\\sin\\theta = ${Y.tex()}$ and $\\cos\\theta = ${X.tex()}$.`, math: `${askTex} = ${ans.tex()}` }]),
        ],
        distractors: keepWrong(ds, ans.val()),
        misconceptions: ["quadrant-sign", "formula-confusion", "trig-values"],
        params: { x: X.val(), y: Y.val(), ask, quad },
      };
    }
    throw new Error("pythFindOther: no candidate");
  },
  verify(q) {
    const p = q.params as { x: number; y: number; ask: AskKind; quad: number };
    if (Math.abs(p.x * p.x + p.y * p.y - 1) > 1e-9) return ["x^2+y^2 != 1"];
    const s = p.y;
    const c = p.x;
    const want = p.ask === "cos" ? c : p.ask === "sin" ? s : p.ask === "tan" ? s / c : p.ask === "sum" ? s + c : p.ask === "prod" ? s * c : s / c - s;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const qd = Math.atan2(s, c);
    const qFromAngle = qd >= 0 ? (qd < PI / 2 ? 1 : 2) : qd > -PI / 2 ? 4 : 3;
    if (qFromAngle !== p.quad) return ["quadrant mismatch"];
    return Math.abs(q.answer.value - want) < 1e-9 ? [] : [`${q.answer.value} != ${want}`];
  },
};

/* ------------------------------------------------------------------ */
/* u7.pythagorean-identity.true-statements                              */
/* ------------------------------------------------------------------ */

interface Stmt {
  tex: string;
  l(t: number): number;
  r(t: number): number;
}
const sn = Math.sin;
const cs = Math.cos;
const tn = Math.tan;
const BANK: Stmt[] = [
  { tex: "\\sin^2\\theta + \\cos^2\\theta = 1", l: (t) => sn(t) ** 2 + cs(t) ** 2, r: () => 1 },
  { tex: "1 - \\sin^2\\theta = \\cos^2\\theta", l: (t) => 1 - sn(t) ** 2, r: (t) => cs(t) ** 2 },
  { tex: "1 - \\cos^2\\theta = \\sin^2\\theta", l: (t) => 1 - cs(t) ** 2, r: (t) => sn(t) ** 2 },
  { tex: "\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}", l: (t) => tn(t), r: (t) => sn(t) / cs(t) },
  { tex: "\\sin\\theta = \\tan\\theta\\cos\\theta", l: (t) => sn(t), r: (t) => tn(t) * cs(t) },
  { tex: "1 + \\tan^2\\theta = \\dfrac{1}{\\cos^2\\theta}", l: (t) => 1 + tn(t) ** 2, r: (t) => 1 / cs(t) ** 2 },
  { tex: "(\\sin\\theta + \\cos\\theta)^2 = 1 + 2\\sin\\theta\\cos\\theta", l: (t) => (sn(t) + cs(t)) ** 2, r: (t) => 1 + 2 * sn(t) * cs(t) },
  { tex: "\\cos^2\\theta - \\sin^2\\theta = 1 - 2\\sin^2\\theta", l: (t) => cs(t) ** 2 - sn(t) ** 2, r: (t) => 1 - 2 * sn(t) ** 2 },
  { tex: "\\sin\\theta + \\cos\\theta = 1", l: (t) => sn(t) + cs(t), r: () => 1 },
  { tex: "\\sin^2\\theta - \\cos^2\\theta = 1", l: (t) => sn(t) ** 2 - cs(t) ** 2, r: () => 1 },
  { tex: "\\sin\\theta = 1 - \\cos\\theta", l: (t) => sn(t), r: (t) => 1 - cs(t) },
  { tex: "\\tan\\theta = \\dfrac{\\cos\\theta}{\\sin\\theta}", l: (t) => tn(t), r: (t) => cs(t) / sn(t) },
  { tex: "1 + \\tan^2\\theta = \\sin^2\\theta", l: (t) => 1 + tn(t) ** 2, r: (t) => sn(t) ** 2 },
  { tex: "(\\sin\\theta + \\cos\\theta)^2 = 1", l: (t) => (sn(t) + cs(t)) ** 2, r: () => 1 },
  { tex: "\\cos^2\\theta = 1 + \\sin^2\\theta", l: (t) => cs(t) ** 2, r: (t) => 1 + sn(t) ** 2 },
  { tex: "\\sin\\theta = \\sqrt{1 - \\cos^2\\theta}", l: (t) => sn(t), r: (t) => Math.sqrt(1 - cs(t) ** 2) },
  { tex: "\\sin^2\\theta = 1 - \\cos\\theta", l: (t) => sn(t) ** 2, r: (t) => 1 - cs(t) },
];
const SAMPLES = [0.3, 0.9, 1.9, 2.7, 3.9, 5.4, 6.0];
const holds = (s: Stmt) => SAMPLES.every((t) => Math.abs(s.l(t) - s.r(t)) < 1e-9);
const TRUE_IDX = BANK.map((_, i) => i).filter((i) => holds(BANK[i]!));
const FALSE_IDX = BANK.map((_, i) => i).filter((i) => !holds(BANK[i]!));

function counterexample(s: Stmt): string {
  for (const [t, tex] of [[PI / 6, "\\frac{\\pi}{6}"], [PI / 3, "\\frac{\\pi}{3}"], [(2 * PI) / 3, "\\frac{2\\pi}{3}"], [(7 * PI) / 6, "\\frac{7\\pi}{6}"]] as [number, string][]) {
    const l = s.l(t);
    const r = s.r(t);
    if (Number.isFinite(l) && Number.isFinite(r) && Math.abs(l - r) > 0.05) {
      return `This is not an identity: at $\\theta = ${tex}$ the left side is about $${l.toFixed(3)}$ but the right side is about $${r.toFixed(3)}$.`;
    }
  }
  return "This equation fails for some angles, so it is not an identity.";
}

export const pythTrueStatements: QuestionTemplate = {
  id: "u7.pythagorean-identity.true-statements",
  skillId: "u7.pythagorean-identity",
  title: "Which equations are identities?",
  difficulties: [2, 3, 4],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const k = difficulty === 2 ? 4 : difficulty === 3 ? 5 : 6;
    const nTrue = rng.int(1, k - 2);
    const idx = rng.shuffle([...rng.sample(TRUE_IDX, nTrue), ...rng.sample(FALSE_IDX, k - nTrue)]);
    const ids = ["a", "b", "c", "d", "e", "f"];
    const letters = ["A", "B", "C", "D", "E", "F"];
    const options: ChoiceOption[] = idx.map((bi, i) => ({
      id: ids[i]!,
      label: `Equation ${letters[i]}`,
      misconception: "formula-confusion",
      feedback: holds(BANK[bi]!) ? "This one IS an identity — it holds for every angle where both sides are defined." : counterexample(BANK[bi]!),
    }));
    const correct = idx.map((bi, i) => (holds(BANK[bi]!) ? ids[i]! : null)).filter((x): x is string => x !== null);
    const list = idx.map((bi, i) => `- (${letters[i]}) $${BANK[bi]!.tex}$`).join("\n");
    return {
      prompt: `Select **all** of the equations that are true for every angle $\\theta$ (wherever both sides are defined).\n\n${list}`,
      answer: { kind: "multi", options, correct },
      answerDisplay: idx.filter((bi) => holds(BANK[bi]!)).map((bi) => BANK[bi]!.tex).join(";\\; "),
      hints: [
        "Start from $\\sin^2\\theta + \\cos^2\\theta = 1$ and from $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$; many true statements are rearrangements of these.",
        "To show an equation is NOT an identity, you only need one angle where the two sides differ. Try $\\theta = \\frac{\\pi}{6}$ or $\\frac{\\pi}{3}$.",
      ],
      solution: [
        { text: "Rearrange or test each equation. A true identity is a rearrangement of $\\sin^2\\theta+\\cos^2\\theta=1$ or $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$; a false one fails at some angle." },
        ...idx.map((bi) => ({ text: holds(BANK[bi]!) ? `True: $${BANK[bi]!.tex}$.` : `False: $${BANK[bi]!.tex}$. ${counterexample(BANK[bi]!)}` })),
      ],
      misconceptions: ["formula-confusion"],
      params: { idx },
    };
  },
  verify(q) {
    const idx = (q.params as { idx: number[] }).idx;
    if (q.answer.kind !== "multi") return ["expected multi"];
    const ids = ["a", "b", "c", "d", "e", "f"];
    const want = idx.map((bi, i) => (BANK[bi]!.l(1.234) !== undefined && SAMPLES.every((t) => Math.abs(BANK[bi]!.l(t) - BANK[bi]!.r(t)) < 1e-9) ? ids[i]! : null)).filter(Boolean);
    return JSON.stringify(want) === JSON.stringify(q.answer.correct) ? [] : ["identity truth mismatch"];
  },
};

export const UNIT_CIRCLE_TEMPLATES: QuestionTemplate[] = [ucExact, ucCombine, ucReadPoint, ucSolveAngle, pythFindOther, pythTrueStatements];

