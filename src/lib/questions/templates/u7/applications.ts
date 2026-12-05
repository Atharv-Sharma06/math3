/**
 * u7.ferris-wheel and u7.trig-applications
 */
import { frac, Frac } from "@/lib/math/frac";
import { round } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { Diagram, QuestionTemplate } from "../../types";
import {
  PI,
  choiceSpec,
  keepWrong,
  keepWrongExpr,
  sinuFromParams,
  sinuPlain,
  sinuToParams,
  sinuValue,
  subP,
  addP,
  type DSpec,
  type Opt,
  type Sinu,
  type SinuParams,
} from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const F = (n: number, d = 1) => frac(n, d);
const dec = (f: Frac | number) => `${round(f instanceof Frac ? f.toNumber() : f, 4)}`;

/** Cosine/sine model written the way the class does: y = a cos(2π/P (t − h)) + d. */
function modelTex(s: Sinu, P: Frac, lhs = "y", v = "t"): string {
  const a = s.A.equals(1) ? "" : s.A.equals(-1) ? "-" : dec(s.A);
  const h = s.h;
  const Pn = P.toNumber();
  const inner = h.isZero() ? (Pn === 2 ? `\\pi ${v}` : Number.isInteger(Pn) && Pn % 2 === 0 ? `\\frac{\\pi ${v}}{${Pn / 2}}` : `\\frac{2\\pi ${v}}{${dec(P)}}`) : `\\frac{2\\pi}{${dec(P)}}\\left(${v} ${h.sign() < 0 ? "+" : "-"} ${dec(h.abs())}\\right)`;
  const d = s.D.isZero() ? "" : ` ${s.D.sign() < 0 ? "-" : "+"} ${dec(s.D.abs())}`;
  return `${lhs}(${v}) = ${a}\\${s.fn}\\left(${inner}\\right)${d}`;
}

const modelOf = (fn: "sin" | "cos", A: Frac, P: Frac, h: Frac, D: Frac): Sinu => ({ fn, A, B: F(2).div(P), bPi: true, h, hPi: false, D });

/* ------------------------------------------------------------------ */
/* Ferris wheel                                                         */
/* ------------------------------------------------------------------ */

interface Wheel {
  unit: "m" | "ft";
  R: number;
  clearance: number;
  T: number; // minutes
  axle: number;
}

function makeWheel(rng: Rng, difficulty: number): Wheel {
  const unit = rng.pick(["m", "ft"] as const);
  const R = rng.pick([15, 20, 25, 30, 35, 40, 45]);
  const clearance = rng.pick([2, 4, 5, 6, 10]);
  const T = rng.pick(difficulty <= 3 ? [4, 8, 12, 6] : [2, 3, 4, 5, 6, 8, 10]);
  return { unit, R, clearance, T, axle: R + clearance };
}

type BasicAsk = "top" | "bottom" | "time-top" | "time-axle" | "height-at";

export const ferrisBasics: QuestionTemplate = {
  id: "u7.ferris-wheel.basics",
  skillId: "u7.ferris-wheel",
  title: "Heights and times on a Ferris wheel",
  difficulties: [1, 2, 3],
  formats: ["word-problem", "numeric"],
  calculator: "none",
  seconds: 75,
  generate({ rng, difficulty }) {
    const w = makeWheel(rng, difficulty);
    const { unit, R, T, axle } = w;
    const top = axle + R;
    const bottom = axle - R;
    const ask: BasicAsk = difficulty === 1 ? rng.pick(["top", "bottom"] as const) : difficulty === 2 ? rng.pick(["height-at", "top", "bottom"] as const) : rng.pick(["time-top", "time-axle", "height-at"] as const);
    const intro = `A Ferris wheel has a diameter of $${2 * R}$ ${unit}, and its axle is $${axle}$ ${unit} above the ground. It makes one full revolution every $${T}$ minutes, and riders board at the lowest point.`;
    let answerNum: number;
    let prompt: string;
    let ds: DSpec[];
    let hints: string[];
    let solution: { text: string; math?: string }[];
    let unitOut = unit as string;
    let tAsked = 0;
    if (ask === "top" || ask === "bottom") {
      answerNum = ask === "top" ? top : bottom;
      prompt = `${intro} What is the height of the ${ask === "top" ? "highest" : "lowest"} point of the wheel above the ground?`;
      ds =
        ask === "top"
          ? [
              { value: `${axle + 2 * R}`, misconception: "radius-diameter", feedback: "You added the diameter. From the axle to the top is only the radius." },
              { value: `${2 * R}`, misconception: "concept-misread", feedback: "That is the diameter. The top is the axle height plus the radius." },
              { value: `${R}`, misconception: "concept-misread", feedback: "That is the radius. Add it to the axle height." },
            ]
          : [
              { value: `${axle - 2 * R}`, misconception: "radius-diameter", feedback: "You subtracted the diameter. From the axle down to the bottom is only the radius." },
              { value: "0", misconception: "concept-misread", feedback: "The lowest point is not at ground level unless the axle is exactly one radius up." },
              { value: `${R}`, misconception: "concept-misread", feedback: "That is the radius. Subtract it from the axle height." },
            ];
      hints = ["The radius is half the diameter.", `The axle is at the center of the wheel: the ${ask === "top" ? "top is one radius above" : "bottom is one radius below"} it.`];
      solution = [
        { text: "Find the radius.", math: `r = \\frac{${2 * R}}{2} = ${R}` },
        { text: `The ${ask === "top" ? "highest" : "lowest"} point is a radius ${ask === "top" ? "above" : "below"} the axle.`, math: `${axle} ${ask === "top" ? "+" : "-"} ${R} = ${answerNum}\\text{ ${unit}}` },
      ];
    } else if (ask === "height-at") {
      const k = rng.pick(difficulty === 2 ? [1, 2, 3, 5, 6] : [5, 6, 7, 9, 10, 11, 13]);
      const t = (k * T) / 4;
      tAsked = t;
      const hs = [bottom, axle, top, axle][k % 4]!;
      answerNum = hs;
      prompt = `${intro} How high above the ground is a rider $${dec(t)}$ minutes after boarding?`;
      const wrongIdx = [top, axle, bottom, axle];
      ds = [
        { value: `${wrongIdx[k % 4]}`, misconception: "concept-misread", feedback: "Remember the rider starts at the BOTTOM, not the top: bottom → axle level → top → axle level." },
        { value: `${top}`, misconception: "concept-misread", feedback: "Count quarter-turns from the bottom: after each quarter of a revolution the rider moves to the next position." },
        { value: `${bottom}`, misconception: "concept-misread", feedback: "Divide the time by the period to see how far around the wheel the rider has gone." },
      ];
      hints = [
        `One quarter of a revolution takes $\\frac{${T}}{4} = ${dec(T / 4)}$ minutes.`,
        `$${dec(t)}\\div ${dec(T / 4)} = ${k}$ quarter-turns. From the bottom the rider goes: bottom, axle level, top, axle level, bottom, ...`,
      ];
      solution = [
        { text: "A quarter of a revolution takes one quarter of the period.", math: `\\frac{${T}}{4} = ${dec(T / 4)}\\text{ min}` },
        { text: "Count how many quarter-turns the rider has made.", math: `${dec(t)}\\div ${dec(T / 4)} = ${k}` },
        { text: `The pattern repeats every four quarter-turns (bottom, axle, top, axle). ${k} quarter-turns puts the rider at ${["the bottom", "axle level", "the top", "axle level"][k % 4]}.`, math: `${answerNum}\\text{ ${unit}}` },
      ];
    } else if (ask === "time-top") {
      answerNum = T / 2;
      unitOut = "min";
      prompt = `${intro} How many minutes after boarding does a rider first reach the highest point?`;
      ds = [
        { value: `${T}`, misconception: "period-frequency", feedback: "A full revolution ($T$ minutes) brings the rider back to the BOTTOM. The top is only half way around." },
        { value: `${T / 4}`, misconception: "concept-misread", feedback: "A quarter of a revolution only reaches the axle level." },
        { value: `${2 * T}`, misconception: "arithmetic", feedback: "The rider reaches the top in less than one revolution." },
      ];
      hints = ["The rider starts at the bottom. How much of a revolution is needed to be directly opposite?", "The top is half a revolution from the bottom."];
      solution = [
        { text: "From the lowest point to the highest point is half of a revolution." },
        { text: "Half of the revolution time.", math: `\\frac{${T}}{2} = ${T / 2}\\text{ min}` },
      ];
    } else {
      answerNum = T / 4;
      unitOut = "min";
      prompt = `${intro} How many minutes after boarding does a rider first reach the height of the axle (${axle} ${unit})?`;
      ds = [
        { value: `${T / 2}`, misconception: "concept-misread", feedback: "Half a revolution reaches the top. The axle level is only a quarter of the way." },
        { value: `${T}`, misconception: "period-frequency", feedback: "$T$ is the time for a full revolution, not for a quarter of one." },
        { value: `${(3 * T) / 4}`, misconception: "concept-misread", feedback: "That is the second time the rider is level with the axle, on the way down." },
      ];
      hints = ["The axle is at the middle height of the ride.", "From the bottom to the level of the axle is a quarter of a revolution."];
      solution = [
        { text: "Moving from the lowest point to the height of the axle is one quarter of a revolution." },
        { text: "A quarter of the revolution time.", math: `\\frac{${T}}{4} = ${dec(T / 4)}\\text{ min}` },
      ];
    }
    return {
      prompt,
      answer: { kind: "numeric", value: answerNum, exact: dec(answerNum), display: dec(answerNum) },
      answerDisplay: `${dec(answerNum)}\\text{ ${unitOut}}`,
      inputHint: "A number",
      hints,
      solution,
      distractors: keepWrong(ds, answerNum),
      misconceptions: ["radius-diameter", "period-frequency", "concept-misread"],
      params: { ask, R, T, axle, tAsked, answerNum },
    };
  },
  verify(q) {
    const p = q.params as { ask: BasicAsk; R: number; T: number; axle: number; tAsked: number; answerNum: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // independent: h(t) = axle - R cos(2πt/T)
    const h = (t: number) => p.axle - p.R * Math.cos((2 * PI * t) / p.T);
    const want =
      p.ask === "top" ? h(p.T / 2) : p.ask === "bottom" ? h(0) : p.ask === "height-at" ? h(p.tAsked) : p.ask === "time-top" ? p.T / 2 : p.T / 4;
    if (p.ask === "time-top" && Math.abs(h(q.answer.value) - (p.axle + p.R)) > 1e-9) return ["time-top not at top"];
    if (p.ask === "time-axle" && Math.abs(h(q.answer.value) - p.axle) > 1e-9) return ["time-axle not at axle height"];
    return Math.abs(want - q.answer.value) < 1e-9 ? [] : [`${want} vs ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

export const ferrisReadGraph: QuestionTemplate = {
  id: "u7.ferris-wheel.read-graph",
  skillId: "u7.ferris-wheel",
  title: "Read a Ferris wheel graph",
  difficulties: [2, 3, 4],
  formats: ["graph-interpretation", "word-problem", "numeric"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const unit = rng.pick(["m", "ft"] as const);
    const R = rng.pick([10, 15, 20, 25, 30, 35, 40, 45]);
    const clearance = rng.pick([2, 5, 10]);
    const axle = R + clearance;
    const T = rng.pick([4, 6, 8, 10, 12]);
    const bottom = axle - R;
    const top = axle + R;
    const ask = rng.pick(difficulty === 2 ? (["diameter", "axle", "period"] as const) : difficulty === 3 ? (["period", "axle", "diameter", "radius"] as const) : (["period", "axle", "diameter"] as const));
    const model: Sinu = { fn: "cos", A: F(-R), B: F(2, T), bPi: true, h: F(0), hPi: false, D: F(axle) };
    const pts =
      difficulty === 2
        ? [{ x: 0, y: bottom }, { x: T / 2, y: top }, { x: T, y: bottom }]
        : difficulty === 3
          ? [{ x: 0, y: bottom }, { x: T / 2, y: top }]
          : [{ x: T / 2, y: top }, { x: T, y: bottom }];
    const diagram: Diagram = {
      type: "graph",
      x: [0, 2 * T],
      y: [0, Math.ceil((top + 8) / 10) * 10],
      curves: [{ kind: "fn", expr: sinuPlain(model), tone: "accent" }],
      points: pts.map((p) => ({ x: p.x, y: p.y, label: `(${p.x}, ${p.y})`, tone: "accent" as const })),
      xLabel: "Time (min)",
      yLabel: `Height (${unit})`,
      caption: "Height of a rider above the ground",
    };
    const stem = `The graph shows the height of a rider on a Ferris wheel (in ${unit}) over time (in minutes).`;
    let value: number;
    let prompt: string;
    let ds: DSpec[];
    let hints: string[];
    let sol: { text: string; math?: string }[];
    if (ask === "diameter") {
      value = 2 * R;
      prompt = `${stem} What is the diameter of the wheel in ${unit}?`;
      ds = [
        { value: `${R}`, misconception: "radius-diameter", feedback: "That is the radius (half of highest − lowest). The diameter is the full distance from lowest to highest." },
        { value: `${top}`, misconception: "concept-misread", feedback: "That is the greatest height, not the diameter. Subtract the lowest height from it." },
        { value: `${axle}`, misconception: "concept-misread", feedback: "That is the height of the axle, not the diameter." },
      ];
      hints = ["The diameter is the distance from the lowest point to the highest point.", "Subtract the lowest height from the highest height."];
      sol = [{ text: "Use the labelled highest and lowest points." }, { text: "Highest minus lowest.", math: `${top} - ${bottom} = ${2 * R}\\text{ ${unit}}` }];
    } else if (ask === "radius") {
      value = R;
      prompt = `${stem} What is the radius of the wheel in ${unit}?`;
      ds = [
        { value: `${2 * R}`, misconception: "radius-diameter", feedback: "That is the diameter (highest − lowest). The radius is half of it." },
        { value: `${axle}`, misconception: "concept-misread", feedback: "That is the height of the axle." },
        { value: `${bottom}`, misconception: "concept-misread", feedback: "That is the lowest height." },
      ];
      hints = ["The radius is half of the diameter, and the diameter is the distance from the lowest to the highest point.", "Subtract the lowest height from the highest height, then divide by $2$."];
      sol = [{ text: "Find the diameter first." , math: `${top} - ${bottom} = ${2 * R}` }, { text: "Halve it.", math: `r = ${R}\\text{ ${unit}}` }];
    } else if (ask === "axle") {
      value = axle;
      prompt = `${stem} How high above the ground is the axle (the center of the wheel)?`;
      ds = [
        { value: `${top}`, misconception: "concept-misread", feedback: "That is the height of the top of the wheel." },
        { value: `${R}`, misconception: "amplitude-midline", feedback: "That is the radius. The axle height is the midline: the average of the highest and lowest heights." },
        { value: `${top - bottom}`, misconception: "amplitude-midline", feedback: "That is the diameter. The axle height is the AVERAGE of highest and lowest." },
      ];
      hints = ["The axle is at the center, halfway between the lowest and highest points.", "Average the highest and lowest heights."];
      sol = [{ text: "The axle height is the midline of the graph." }, { text: "Average the highest and lowest heights.", math: `\\frac{${top} + ${bottom}}{2} = ${axle}\\text{ ${unit}}` }];
    } else {
      value = T;
      prompt = `${stem} How many minutes does one full revolution take?`;
      ds = [
        { value: `${T / 2}`, misconception: "period-frequency", feedback: "The time from the bottom to the top is only HALF a revolution. One full revolution returns to the same point." },
        { value: `${2 * T}`, misconception: "arithmetic", feedback: "That is two revolutions; read the time between two consecutive lowest (or highest) points." },
        { value: `${T / 4}`, misconception: "period-frequency", feedback: "A quarter turn only gets the rider to the axle's height." },
      ];
      hints =
        difficulty === 4
          ? ["The period is the time between two matching points, such as one high point to the next.", "The labelled points are a top and the next bottom, which is half a revolution apart — double that time."]
          : ["The period is the time for the pattern to repeat, e.g. lowest point to the next lowest point.", difficulty === 3 ? "The graph reaches the top after half a revolution, so double that time." : "Subtract the times of two consecutive lowest points."];
      sol =
        difficulty === 2
          ? [{ text: "Read two consecutive lowest points." }, { text: "Subtract their times.", math: `${T} - 0 = ${T}\\text{ min}` }]
          : [{ text: "A rider moves from the lowest point to the highest point in half a revolution." }, { text: "Double the time between a lowest and the next highest point.", math: `2\\cdot ${T / 2} = ${T}\\text{ min}` }];
    }
    return {
      prompt,
      diagram,
      answer: { kind: "numeric", value, exact: `${value}`, display: `${value}` },
      answerDisplay: `${value}\\text{ ${ask === "period" ? "min" : unit}}`,
      inputHint: "A number",
      hints,
      solution: sol,
      distractors: keepWrong(ds, value),
      misconceptions: ["radius-diameter", "period-frequency", "amplitude-midline"],
      params: { ask, R, axle, T },
    };
  },
  verify(q) {
    const p = q.params as { ask: string; R: number; axle: number; T: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    if (q.diagram?.type !== "graph") return ["expected graph"];
    const curve = q.diagram.curves?.[0];
    if (!curve || curve.kind !== "fn") return ["expected curve"];
    const f = parseExpression(curve.expr, ["x"]);
    const probs: string[] = [];
    let mx = -Infinity;
    let mn = Infinity;
    for (let x = 0; x <= 2 * p.T; x += p.T / 400) {
      const v = evaluate(f, { x }) as number;
      mx = Math.max(mx, v);
      mn = Math.min(mn, v);
    }
    // period = distance between two consecutive minima found numerically
    const peaks: number[] = [];
    for (let x = 0.001; x <= 2 * p.T; x += p.T / 800) {
      const a = evaluate(f, { x: x - p.T / 800 }) as number;
      const b = evaluate(f, { x }) as number;
      const c = evaluate(f, { x: x + p.T / 800 }) as number;
      if (b > a && b >= c && Math.abs(b - mx) < 1e-2) peaks.push(x);
    }
    const period = peaks.length >= 2 ? peaks[1]! - peaks[0]! : NaN;
    const want = p.ask === "diameter" ? mx - mn : p.ask === "radius" ? (mx - mn) / 2 : p.ask === "axle" ? (mx + mn) / 2 : period;
    if (Math.abs(want - q.answer.value) > 0.05) probs.push(`${p.ask}: ${want} vs ${q.answer.value}`);
    // labelled points lie on the curve
    for (const pt of q.diagram.points ?? []) if (Math.abs((evaluate(f, { x: pt.x }) as number) - pt.y) > 1e-6) probs.push("point off curve");
    return probs;
  },
};

/* ------------------------------------------------------------------ */

type WheelStart = "bottom" | "top" | "axle-up" | "axle-down";

export const ferrisModel: QuestionTemplate = {
  id: "u7.ferris-wheel.model",
  skillId: "u7.ferris-wheel",
  title: "Write a Ferris wheel height model",
  difficulties: [2, 3, 4, 5],
  formats: ["expression", "word-problem"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const w = makeWheel(rng, 4);
    const { unit, R, axle, clearance } = w;
    let T = w.T;
    let start: WheelStart = "bottom";
    let tUnit = "minutes";
    if (difficulty === 3) start = "top";
    if (difficulty === 4) {
      tUnit = "seconds";
      T = rng.pick([2, 3, 4, 5]) * 60;
    }
    if (difficulty === 5) start = rng.pick(["axle-up", "axle-down", "top"] as const);
    const Tm = difficulty === 4 ? T / 60 : T;
    const A = start === "bottom" ? F(-R) : start === "top" ? F(R) : start === "axle-up" ? F(R) : F(-R);
    const fn = start === "axle-up" || start === "axle-down" ? "sin" : "cos";
    const s = modelOf(fn, A, F(T), F(0), F(axle));
    const expr = sinuPlain(s, "t");
    const startText: Record<WheelStart, string> = {
      bottom: "riders board at the lowest point",
      top: "a rider starts at the highest point of the wheel",
      "axle-up": "a rider starts level with the axle and moving upward",
      "axle-down": "a rider starts level with the axle and moving downward",
    };
    const sizeText =
      difficulty >= 4
        ? `A Ferris wheel has a radius of $${R}$ ${unit} and its lowest point is $${clearance}$ ${unit} above the ground.`
        : `A Ferris wheel has a diameter of $${2 * R}$ ${unit} and its axle is $${axle}$ ${unit} above the ground.`;
    const timeText = difficulty === 4 ? `The wheel makes one full revolution every $${Tm}$ minutes.` : `The wheel makes one full revolution every $${T}$ minutes.`;
    const ds: DSpec[] = [
      { value: sinuPlain({ ...s, A: s.A.mul(2) }, "t"), misconception: "radius-diameter", feedback: "The amplitude is the RADIUS, which is half of the diameter." },
      { value: sinuPlain({ ...s, B: F(T), bPi: false }, "t"), misconception: "period-frequency", feedback: `The coefficient of $t$ is $\\frac{2\\pi}{\\text{period}}$, not the period itself.` },
      { value: sinuPlain({ ...s, A: s.A.neg() }, "t"), misconception: "sign-error", feedback: `Check where the rider starts: that determines whether the cosine (or sine) is positive or negative.` },
      { value: sinuPlain({ ...s, D: F(R) }, "t"), misconception: "amplitude-midline", feedback: "The midline is the height of the axle (center), not the radius." },
    ];
    const ans = modelTex(s, F(T), "h", "t");
    const shapeWhy: Record<WheelStart, string> = {
      bottom: "Starting at the minimum means an upside-down cosine: $-R\\cos$.",
      top: "Starting at the maximum means a plain cosine: $+R\\cos$.",
      "axle-up": "Starting on the midline and rising means a sine: $+R\\sin$.",
      "axle-down": "Starting on the midline and falling means a reflected sine: $-R\\sin$.",
    };
    return {
      prompt: `${sizeText} ${timeText} Assume ${startText[start]} at $t = 0$. Write a function $h(t)$ for the height (in ${unit}) of a rider $t$ ${tUnit} after the ride begins.`,
      answer: { kind: "expression", expr, variables: ["t"], labels: ["h(t)", "h", "y"], sample: { min: 0, max: Math.max(10, T) } },
      answerDisplay: ans,
      inputHint: "e.g. -40*cos(2*pi*t/3) + 50",
      hints: [
        "Use $h(t) = \\pm R\\cos\\!\\left(\\frac{2\\pi}{T}t\\right) + D$ (or sine), where $R$ is the radius, $D$ the height of the axle and $T$ the period.",
        `${shapeWhy[start]} Find $R$, $D$ and $T$ in the units of $t$.`,
        `$R = ${R}$, $D = ${axle}$, period $= ${T}$ ${tUnit}${difficulty === 4 ? " (convert minutes to seconds)" : ""}.`,
      ],
      solution: [
        { text: "Amplitude is the radius (half the diameter); the midline is the axle height.", math: `R = ${R},\\quad D = ${axle}${difficulty >= 4 ? `\\;(= ${R} + ${clearance})` : ""}` },
        { text: `The period is the revolution time in ${tUnit}.`, math: `T = ${T},\\quad B = \\frac{2\\pi}{${T}}` },
        { text: shapeWhy[start] },
        { text: "Assemble the model.", math: ans },
      ],
      distractors: keepWrongExpr(ds, expr, "t", 0, Math.max(10, T)),
      misconceptions: ["radius-diameter", "period-frequency", "sign-error", "amplitude-midline"],
      params: { start, R, axle, T },
    };
  },
  verify(q) {
    const p = q.params as { start: WheelStart; R: number; axle: number; T: number };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const f = parseExpression(q.answer.expr, ["t"]);
    const h = (t: number) => evaluate(f, { t }) as number;
    const probs: string[] = [];
    const { R, axle, T } = p;
    const expect: Record<WheelStart, [number, number, number, number]> = {
      bottom: [axle - R, axle, axle + R, axle],
      top: [axle + R, axle, axle - R, axle],
      "axle-up": [axle, axle + R, axle, axle - R],
      "axle-down": [axle, axle - R, axle, axle + R],
    };
    expect[p.start].forEach((want, k) => {
      if (Math.abs(h((k * T) / 4) - want) > 1e-9) probs.push(`quarter ${k}: ${h((k * T) / 4)} vs ${want}`);
    });
    if (Math.abs(h(0.37) - h(0.37 + T)) > 1e-9) probs.push("not periodic with T");
    return probs;
  },
};

/* ------------------------------------------------------------------ */

export const ferrisEvaluate: QuestionTemplate = {
  id: "u7.ferris-wheel.evaluate",
  skillId: "u7.ferris-wheel",
  title: "Use a Ferris wheel model",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "required",
  seconds: 150,
  generate({ rng, difficulty }) {
    const w = makeWheel(rng, 4);
    const { unit, R, axle, clearance } = w;
    const T = rng.pick([3, 4, 5, 6, 8, 10]);
    const model = modelOf("cos", F(-R), F(T), F(0), F(axle));
    const eq = modelTex(model, F(T), "h", "t");
    if (difficulty <= 4) {
      const sec = rng.int(12, 59 + (difficulty === 4 ? 120 : 0));
      const tMin = sec / 60;
      const value = axle - R * Math.cos((2 * PI * tMin) / T);
      const places = difficulty === 3 ? 1 : 2;
      const described = difficulty === 4;
      const rPart = described
        ? `A Ferris wheel has a diameter of $${2 * R}$ ${unit} and its lowest point is $${clearance}$ ${unit} above the ground. It makes one revolution every $${T}$ minutes and riders board at the lowest point. `
        : `The height (in ${unit}) of a rider $t$ minutes after boarding a Ferris wheel is modeled by $${eq}$. `;
      const ds: DSpec[] = [
        { value: `${round(axle - R * Math.cos((2 * PI * sec) / T), places)}`, misconception: "arithmetic", feedback: "The time was given in seconds but the model uses minutes. Divide by $60$ first." },
        { value: `${round(axle - R * Math.cos(((2 * PI * tMin) / T) * (PI / 180)), places)}`, misconception: "degree-radian", feedback: "Set your calculator to RADIAN mode for this model." },
      ];
      return {
        prompt: `${rPart}How high above the ground is a rider ${sec} seconds after boarding? Round to ${places === 1 ? "the nearest tenth" : "the nearest hundredth"} of a ${unit === "m" ? "meter" : "foot"}.`,
        answer: { kind: "numeric", value, places, display: value.toFixed(places) },
        answerDisplay: `\\approx ${value.toFixed(places)}\\text{ ${unit}}`,
        calculator: "required",
        inputHint: `${unit}, rounded to ${places} decimal place${places === 1 ? "" : "s"}`,
        hints: [
          described ? `Write the model first: $h(t) = -${R}\\cos\\!\\left(\\frac{2\\pi}{${T}}t\\right) + ${axle}$ (radius ${R}, axle ${axle}).` : "The model uses $t$ in minutes — convert the seconds first.",
          `${sec} seconds $= \\frac{${sec}}{60}$ minutes $\\approx ${tMin.toFixed(4)}$ minutes.`,
          "Make sure your calculator is in radian mode, then evaluate.",
        ],
        solution: [
          ...(described ? [{ text: "Build the model: amplitude is the radius, the midline is the axle height ($r + $ clearance), and the rider starts at the bottom.", math: eq }] : []),
          { text: "Convert seconds to minutes so the units match the model.", math: `t = \\frac{${sec}}{60} \\approx ${tMin.toFixed(4)}\\text{ min}` },
          { text: "Substitute and evaluate with the calculator in radian mode.", math: `h(${tMin.toFixed(4)}) = -${R}\\cos\\!\\left(\\frac{2\\pi\\cdot ${tMin.toFixed(4)}}{${T}}\\right) + ${axle} \\approx ${value.toFixed(4)}` },
          { text: "Round as requested.", math: `\\approx ${value.toFixed(places)}\\text{ ${unit}}` },
        ],
        distractors: keepWrong(ds, value, 0.5 * 10 ** -places * 1.2),
        misconceptions: ["degree-radian", "arithmetic", "rounding"],
        params: { mode: "height", R, axle, T, sec, value },
      };
    }
    // D5: first time at a given height
    const H = rng.int(axle - R + 2, axle - 2);
    const frac0 = (axle - H) / R; // cos(2πt/T) = frac0, first positive solution
    const tFirst = (T / (2 * PI)) * Math.acos(frac0);
    const ds: DSpec[] = [
      { value: `${round(T / 2 - tFirst, 2)}`, misconception: "sign-error", feedback: "That is the time when the rider is at the mirror-image height on the other side of the wheel. Solve $-R\\cos(\\cdot) + D = h$ carefully: $\\cos(\\cdot) = \\frac{D - h}{R}$." },
      { value: `${round((T / (2 * PI)) * Math.acos((H - axle) / R), 2)}`, misconception: "sign-error", feedback: "Isolate the cosine with the correct sign: $\\cos\\left(\\frac{2\\pi t}{T}\\right) = \\frac{D - h}{R}$ (the model has $-R\\cos$)." },
      { value: `${round(T * Math.acos(frac0), 2)}`, misconception: "period-frequency", feedback: "Dividing by $\\frac{2\\pi}{T}$ means multiplying by $\\frac{T}{2\\pi}$, not by $T$." },
    ];
    return {
      prompt: `The height (in ${unit}) of a rider $t$ minutes after boarding a Ferris wheel is modeled by $${eq}$. At what time after boarding does a rider FIRST reach a height of $${H}$ ${unit}? Give $t$ in minutes, rounded to the nearest hundredth.`,
      answer: { kind: "numeric", value: tFirst, places: 2, display: tFirst.toFixed(2) },
      answerDisplay: `t \\approx ${tFirst.toFixed(2)}\\text{ min}`,
      calculator: "required",
      inputHint: "Minutes, rounded to 2 decimal places",
      hints: [
        `Set the model equal to the height: $-${R}\\cos\\!\\left(\\frac{2\\pi}{${T}}t\\right) + ${axle} = ${H}$.`,
        `Isolate the cosine: $\\cos\\!\\left(\\frac{2\\pi t}{${T}}\\right) = \\frac{${axle} - ${H}}{${R}}$. Use inverse cosine in radian mode; the first positive solution is between $0$ and $\\frac{T}{2}$.`,
        `Then $t = \\frac{${T}}{2\\pi}\\cdot\\arccos\\!\\left(\\frac{${axle - H}}{${R}}\\right)$.`,
      ],
      solution: [
        { text: "Set up the equation.", math: `-${R}\\cos\\!\\left(\\frac{2\\pi t}{${T}}\\right) + ${axle} = ${H}` },
        { text: "Isolate the cosine.", math: `\\cos\\!\\left(\\frac{2\\pi t}{${T}}\\right) = \\frac{${axle - H}}{${R}}` },
        { text: "Take the inverse cosine (radian mode). Because the rider starts at the bottom and rises, the first time is the smallest positive angle.", math: `\\frac{2\\pi t}{${T}} = \\arccos\\!\\left(\\frac{${axle - H}}{${R}}\\right) \\approx ${Math.acos(frac0).toFixed(4)}` },
        { text: "Solve for $t$.", math: `t = \\frac{${T}}{2\\pi}\\cdot ${Math.acos(frac0).toFixed(4)} \\approx ${tFirst.toFixed(2)}\\text{ min}` },
      ],
      distractors: keepWrong(ds, tFirst, 0.012),
      misconceptions: ["sign-error", "degree-radian", "period-frequency"],
      params: { mode: "when", R, axle, T, H, value: tFirst },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; R: number; axle: number; T: number; sec?: number; H?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const h = (t: number) => p.axle - p.R * Math.cos((2 * PI * t) / p.T);
    if (p.mode === "height") return Math.abs(h(p.sec! / 60) - q.answer.value) < 1e-9 ? [] : ["height mismatch"];
    // substitute back, and confirm it is the FIRST crossing
    const t = q.answer.value;
    if (Math.abs(h(t) - p.H!) > 1e-9) return [`h(${t}) = ${h(t)} != ${p.H}`];
    for (let x = 0; x < t - 1e-6; x += 0.001) if (h(x) >= p.H!) return ["an earlier time reaches the height"];
    return [];
  },
};

/* ------------------------------------------------------------------ */
/* Trig applications                                                    */
/* ------------------------------------------------------------------ */

type CtxKind = "tide" | "temp" | "daylight" | "spring" | "jump";

function yPhrase(kind: CtxKind): string {
  return { tide: "depth of the water", temp: "temperature", daylight: "length of daylight", spring: "height of the mass relative to rest", jump: "height of the middle of the rope" }[kind];
}

interface AppCtx {
  kind: CtxKind;
  /** y(t) = A cos(2π/P (t − h)) + D (cos form; A may be negative). */
  s: Sinu;
  P: Frac;
  M: Frac; // maximum
  m: Frac; // minimum
  /** Full description (used by write-model). */
  describe: string;
  yName: string;
  yUnit: string;
  tUnit: string;
  tWord: string;
  places: number;
  /** What the maximum / minimum / period are called. */
  maxWord: string;
  minWord: string;
  periodWord: string;
  /** how the model is anchored: where the max or min occurs */
  anchor: "max0" | "min0" | "maxAt" | "minAt";
  /** t-values (in model units) used for evaluation, with a phrase. */
  evalAt(rng: Rng): { t: number; phrase: string };
  /** hours of the day when a clock phrase is needed */
  clock: boolean;
}

const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function clockText(t: number): string {
  const h24 = Math.floor(t);
  const min = Math.round((t - h24) * 60);
  const ap = h24 % 24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(min).padStart(2, "0")} ${ap}`;
}
function dateAfterJune21(d: number): string {
  const dt = new Date(Date.UTC(2023, 5, 21 + d));
  return `${MONTH[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
}

function buildCtx(rng: Rng, kind: CtxKind, difficulty: number): AppCtx {
  switch (kind) {
    case "tide": {
      const A = F(rng.int(2, 6));
      const D = F(rng.int(8, 14));
      const M = D.add(A);
      const m = D.sub(A);
      const P = rng.pick([F(124, 10), F(12), F(25, 2)]);
      const anchorMin = difficulty >= 4;
      const t0 = difficulty <= 2 ? F(0) : F(rng.int(1, 11), 2);
      const s = modelOf("cos", anchorMin ? A.neg() : A, P, t0, D);
      const anchor = t0.isZero() ? "max0" : anchorMin ? "minAt" : "maxAt";
      return {
        kind, s, P, M, m,
        describe: `The depth of the water at the end of a pier varies periodically with the tide. The ${anchorMin ? "minimum" : "maximum"} depth is $${dec(anchorMin ? m : M)}$ feet${t0.isZero() ? " at $t = 0$" : ` at $t = ${dec(t0)}$ ${dec(t0) === "1" ? "hour" : "hours"}`}, the ${anchorMin ? "maximum" : "minimum"} depth is $${dec(anchorMin ? M : m)}$ feet, and the cycle repeats every $${dec(P)}$ hours. Let $t$ be the number of hours after midnight.`,
        yName: "w", yUnit: "feet", tUnit: "hours", tWord: "hours after midnight", places: 1,
        maxWord: "deepest the water gets", minWord: "shallowest the water gets", periodWord: "time between two consecutive high tides",
        anchor: anchor as AppCtx["anchor"],
        evalAt: (r) => {
          const t = r.int(8, 46) / 2 + 0; // 4 to 23 hours in half hours
          return { t, phrase: `at ${clockText(t)} (that is, $t = ${dec(t)}$)` };
        },
        clock: true,
      };
    }
    case "temp": {
      const A = F(rng.int(8, 15));
      const D = F(rng.int(50, 75));
      const M = D.add(A);
      const m = D.sub(A);
      const P = F(24);
      const tHigh = rng.pick([14, 15, 16]);
      const tLow = rng.pick([3, 4, 5, 6]);
      const useLow = difficulty >= 4;
      const s = useLow ? modelOf("cos", A.neg(), P, F(tLow), D) : modelOf("cos", A, P, difficulty <= 2 ? F(0) : F(tHigh), D);
      const t0 = useLow ? F(tLow) : difficulty <= 2 ? F(0) : F(tHigh);
      const anchor = useLow ? "minAt" : t0.isZero() ? "max0" : "maxAt";
      return {
        kind, s, P, M, m,
        describe: `On a certain day the temperature in a city varies sinusoidally. The ${useLow ? `low is $${dec(m)}^\\circ$F at $t = ${tLow}$` : t0.isZero() ? `high is $${dec(M)}^\\circ$F at $t = 0$` : `high is $${dec(M)}^\\circ$F at $t = ${tHigh}$`}, where $t$ is the number of hours after midnight, the ${useLow ? "high" : "low"} is $${dec(useLow ? M : m)}^\\circ$F, and the pattern repeats every $24$ hours.`,
        yName: "T", yUnit: "°F", tUnit: "hours", tWord: "hours after midnight", places: 1,
        maxWord: "daily high temperature", minWord: "daily low temperature", periodWord: "time for the temperature pattern to repeat",
        anchor: anchor as AppCtx["anchor"],
        evalAt: (r) => {
          const t = r.int(1, 47) / 2;
          return { t, phrase: `at ${clockText(t)} ($t = ${dec(t)}$)` };
        },
        clock: true,
      };
    }
    case "daylight": {
      const A = Frac.of(rng.int(150, 320) / 100);
      const D = F(rng.pick([12, 12]));
      const M = D.add(A);
      const m = D.sub(A);
      const P = F(146100, 400);
      const s = modelOf("cos", A, P, F(0), D);
      return {
        kind, s, P, M, m,
        describe: `In a certain city the number of hours of daylight reaches a maximum of $${dec(M)}$ hours on June 21 and averages $${dec(D)}$ hours over the year. The pattern repeats every $${dec(P)}$ days. Let $t$ be the number of days after June 21.`,
        yName: "L", yUnit: "hours", tUnit: "days", tWord: "days after June 21", places: 2,
        maxWord: "longest day", minWord: "shortest day", periodWord: "length of one full yearly cycle",
        anchor: "max0",
        evalAt: (r) => {
          const d = r.int(5, 250); // stays before 1 March, so the day count does not depend on a leap year
          return { t: d, phrase: `on ${dateAfterJune21(d)} (${d} days after June 21)` };
        },
        clock: false,
      };
    }
    case "spring": {
      const A = F(rng.int(2, 9));
      const P = rng.pick([F(2, 5), F(1, 2), F(4, 5), F(6, 5), F(3, 2)]);
      const negative = difficulty >= 4;
      const s = modelOf("cos", negative ? A.neg() : A, P, F(0), F(0));
      return {
        kind, s, P, M: A, m: A.neg(),
        describe: `A mass on a spring is ${negative ? `pulled down $${dec(A)}$ cm below` : `pulled $${dec(A)}$ cm above`} its resting position and released at $t = 0$ seconds. It then oscillates up and down, completing one full cycle every $${dec(P)}$ seconds. Let $y$ be its height (in cm) relative to the resting position, with up positive.`,
        yName: "y", yUnit: "cm", tUnit: "seconds", tWord: "seconds after release", places: 2,
        maxWord: "highest point above rest", minWord: "lowest point below rest", periodWord: "time for one full oscillation",
        anchor: negative ? "min0" : "max0",
        evalAt: (r) => {
          const t = r.int(5, 40) / 20;
          return { t, phrase: `$${dec(t)}$ seconds after release` };
        },
        clock: false,
      };
    }
    case "jump": {
      const J = rng.int(5, 12);
      const A = F(J, 2);
      const n = rng.pick([5, 10]);
      const S100 = rng.int(130, 400);
      const P = F(S100, 100 * n);
      const s = modelOf("cos", A.neg(), P, F(0), A);
      return {
        kind, s, P, M: F(J), m: F(0),
        describe: `A jump rope is turned so that the middle of the rope touches the ground at $t = 0$ seconds and rises to a maximum height of $${J}$ inches. A person makes $${n}$ jumps in $${dec(S100 / 100)}$ seconds. Let $y$ be the height (in inches) of the middle of the rope at time $t$ seconds.`,
        yName: "y", yUnit: "inches", tUnit: "seconds", tWord: "seconds", places: 2,
        maxWord: "highest the rope gets", minWord: "lowest the rope gets", periodWord: "time for one turn of the rope",
        anchor: "min0",
        evalAt: (r) => {
          const t = r.int(5, 95) / 100;
          return { t, phrase: `$${dec(t)}$ seconds after the start` };
        },
        clock: false,
      };
    }
  }
}

const WRITE_KINDS: Record<number, CtxKind[]> = {
  2: ["daylight", "spring", "jump", "tide"],
  3: ["tide", "temp", "spring", "daylight"],
  4: ["tide", "temp", "spring", "jump"],
};

export const appsWriteModel: QuestionTemplate = {
  id: "u7.trig-applications.write-model",
  skillId: "u7.trig-applications",
  title: "Write a periodic model from a description",
  difficulties: [2, 3, 4],
  formats: ["expression", "word-problem"],
  calculator: "none",
  seconds: 130,
  generate({ rng, difficulty }) {
    const kind = rng.pick(WRITE_KINDS[difficulty]!);
    const c = buildCtx(rng, kind, difficulty === 2 ? 2 : difficulty);
    const expr = sinuPlain(c.s, "t");
    const eq = modelTex(c.s, c.P, c.yName, "t");
    const amp = c.s.A.abs();
    const shape =
      c.anchor === "max0" ? "starts at its maximum, so a positive cosine with no shift"
        : c.anchor === "min0" ? "starts at its minimum, so an upside-down (negative) cosine with no shift"
          : c.anchor === "maxAt" ? "has its maximum at $t = h$, so a positive cosine shifted right by $h$"
            : "has its minimum at $t = h$, so a negative cosine shifted right by $h$";
    const ds: DSpec[] = [
      { value: sinuPlain({ ...c.s, B: c.P, bPi: false }, "t"), misconception: "period-frequency", feedback: `The coefficient of $t$ is $\\frac{2\\pi}{\\text{period}}$, not the period.` },
      { value: sinuPlain({ ...c.s, A: c.s.A.mul(2) }, "t"), misconception: "amplitude-midline", feedback: "The amplitude is half of (max − min), not the whole difference." },
      { value: sinuPlain({ ...c.s, A: c.s.A.neg() }, "t"), misconception: "sign-error", feedback: "Check whether the pattern starts at a maximum (cosine) or a minimum (negative cosine)." },
      ...(c.s.D.isZero() ? [] : [{ value: sinuPlain({ ...c.s, D: c.M }, "t"), misconception: "amplitude-midline" as const, feedback: "The midline is the AVERAGE of the maximum and minimum, not the maximum." }]),
    ];
    return {
      prompt: `${c.describe} Write a cosine model for $${c.yName}$ in terms of $t$. Use the form $${c.yName}(t) = a\\cos\\!\\left(\\frac{2\\pi}{P}(t - h)\\right) + d$.`,
      answer: { kind: "expression", expr, variables: ["t"], labels: [`${c.yName}(t)`, c.yName, "y"], sample: { min: 0, max: 20 } },
      answerDisplay: eq,
      inputHint: "Type pi as pi, e.g. 2.17*cos(2*pi*t/365.25) + 12",
      hints: [
        "Amplitude $=\\frac{\\max-\\min}{2}$ and midline $=\\frac{\\max+\\min}{2}$. The cosine's coefficient is $\\frac{2\\pi}{\\text{period}}$.",
        `The pattern ${shape}.`,
        `Here amplitude $= ${dec(amp)}$, midline $= ${dec(c.s.D)}$, period $= ${dec(c.P)}$${c.s.h.isZero() ? "" : `, shift $h = ${dec(c.s.h)}$`}.`,
      ],
      solution: [
        { text: "Amplitude and midline.", math: `a = \\pm\\frac{${subP(dec(c.M), dec(c.m))}}{2} = \\pm ${dec(amp)},\\quad d = \\frac{${addP(dec(c.M), dec(c.m))}}{2} = ${dec(c.s.D)}` },
        { text: "Period and shift.", math: `\\frac{2\\pi}{P} = \\frac{2\\pi}{${dec(c.P)}}${c.s.h.isZero() ? "" : `,\\quad h = ${dec(c.s.h)}`}` },
        { text: `The pattern ${shape.replace("$t = h$", "$t = h$")}.` },
        { text: "Assemble.", math: eq },
      ],
      distractors: keepWrongExpr(ds, expr, "t", 0, 20),
      misconceptions: ["period-frequency", "amplitude-midline", "sign-error"],
      params: { kind, s: sinuToParams(c.s), P: c.P.toString(), M: c.M.toString(), m: c.m.toString(), anchor: c.anchor },
    };
  },
  verify(q) {
    const p = q.params as { s: SinuParams; P: string; M: string; m: string; anchor: AppCtx["anchor"] };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const s = sinuFromParams(p.s);
    const f = parseExpression(q.answer.expr, ["t"]);
    const y = (t: number) => evaluate(f, { t }) as number;
    const P = Number(p.P.split("/")[0]) / Number(p.P.split("/")[1] ?? 1);
    const M = Number(p.M.split("/")[0]) / Number(p.M.split("/")[1] ?? 1);
    const m = Number(p.m.split("/")[0]) / Number(p.m.split("/")[1] ?? 1);
    const h = s.h.toNumber();
    const probs: string[] = [];
    const atMax = p.anchor === "max0" || p.anchor === "maxAt";
    if (Math.abs(y(h) - (atMax ? M : m)) > 1e-9) probs.push("anchor value");
    if (Math.abs(y(h + P / 2) - (atMax ? m : M)) > 1e-9) probs.push("half-period value");
    if (Math.abs(y(h + P) - y(h)) > 1e-9) probs.push("period");
    return probs;
  },
};

/* ------------------------------------------------------------------ */

export const appsEvaluate: QuestionTemplate = {
  id: "u7.trig-applications.model-eval",
  skillId: "u7.trig-applications",
  title: "Use a periodic model to answer a question",
  difficulties: [2, 3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "required",
  seconds: 150,
  generate({ rng, difficulty }) {
    const kinds: CtxKind[] = difficulty === 5 ? ["daylight", "spring", "jump", "tide"] : difficulty === 4 ? ["temp", "tide", "daylight", "jump"] : ["tide", "temp", "daylight", "spring", "jump"];
    const kind = rng.pick(kinds);
    const c = buildCtx(rng, kind, difficulty === 5 ? 2 : difficulty === 2 ? 2 : difficulty);
    const eq = modelTex(c.s, c.P, c.yName, "t");
    const g = (t: number) => sinuValue(c.s, t);
    const places = c.places;
    const unitTxt = c.yUnit === "°F" ? "^\\circ\\text{F}" : `\\text{ ${c.yUnit}}`;
    if (difficulty === 5 && c.s.h.isZero()) {
      // first time the model reaches a target value
      const A = c.s.A.toNumber();
      const D = c.s.D.toNumber();
      const lo = Math.min(D - Math.abs(A), D + Math.abs(A));
      const hi = Math.max(D - Math.abs(A), D + Math.abs(A));
      const target = round(lo + (hi - lo) * rng.pick([0.3, 0.4, 0.6, 0.7]), 1);
      const Bn = (2 * PI) / c.P.toNumber();
      const tFirst = Math.acos((target - D) / A) / Bn;
      const ds: DSpec[] = [
        { value: `${round(c.P.toNumber() / 2 - tFirst, 2)}`, misconception: "sign-error", feedback: "Check the sign when you isolate the cosine; it decides between the first time and its mirror image." },
        { value: `${round(Math.acos((target - D) / A) * c.P.toNumber(), 2)}`, misconception: "period-frequency", feedback: "$B = \\frac{2\\pi}{P}$, so dividing by $B$ multiplies by $\\frac{P}{2\\pi}$ — not by $P$." },
      ];
      return {
        prompt: `${c.describe} The model is $${eq}$. Find the first time $t > 0$ when ${c.yName === "L" ? "the length of daylight" : "the value of $" + c.yName + "$"} equals $${dec(target)}$ ${c.yUnit}. Give $t$ in ${c.tUnit}, rounded to the nearest hundredth.`,
        answer: { kind: "numeric", value: tFirst, places: 2, display: tFirst.toFixed(2) },
        answerDisplay: `t \\approx ${tFirst.toFixed(2)}\\text{ ${c.tUnit}}`,
        calculator: "required",
        inputHint: `${c.tUnit}, rounded to 2 decimal places`,
        hints: [
          `Set $${c.yName}(t) = ${dec(target)}$ and isolate the cosine term.`,
          `$\\cos\\!\\left(\\frac{2\\pi t}{${dec(c.P)}}\\right) = \\frac{${dec(target)} - ${dec(D)}}{${dec(A)}}$. Use $\\cos^{-1}$ in radian mode for the smallest positive angle.`,
          "Divide the angle by $\\frac{2\\pi}{P}$ (multiply by $\\frac{P}{2\\pi}$) to get $t$.",
        ],
        solution: [
          { text: "Set the model equal to the target and isolate the cosine.", math: `\\cos\\!\\left(\\frac{2\\pi t}{${dec(c.P)}}\\right) = \\frac{${dec(target - D)}}{${dec(A)}} \\approx ${((target - D) / A).toFixed(4)}` },
          { text: "Take the inverse cosine in radian mode (smallest positive solution).", math: `\\frac{2\\pi t}{${dec(c.P)}} \\approx ${Math.acos((target - D) / A).toFixed(4)}` },
          { text: "Solve for $t$.", math: `t \\approx ${tFirst.toFixed(2)}\\text{ ${c.tUnit}}` },
        ],
        distractors: keepWrong(ds, tFirst, 0.012),
        misconceptions: ["sign-error", "degree-radian", "period-frequency"],
        params: { mode: "when", s: sinuToParams(c.s), target, value: tFirst },
      };
    }
    const ev = c.evalAt(rng);
    const t = ev.t;
    const phrase = difficulty >= 4 ? ev.phrase.replace(/\s*\((that is, )?\$t = [^)]*\$\)/, "").replace(/\s*\(\d+ days after June 21\)/, "") : ev.phrase;
    const value = g(t);
    const given = difficulty <= 3;
    const wrongDeg = c.s.D.toNumber() + c.s.A.toNumber() * Math.cos(((2 * PI * (t - c.s.h.toNumber())) / c.P.toNumber()) * (PI / 180));
    const ds: DSpec[] = [
      { value: `${round(wrongDeg, places)}`, misconception: "degree-radian", feedback: "Set your calculator to RADIAN mode — the model's argument is in radians." },
      ...(c.s.h.isZero() ? [] : [{ value: `${round(sinuValue({ ...c.s, h: c.s.h.neg() }, t), places)}`, misconception: "transformation-direction" as const, feedback: "The factor $(t - h)$ shifts the graph to the RIGHT by $h$. Substitute $t - h$ exactly as written." }]),
    ];
    return {
      prompt: `${given ? c.describe + ` The model is $${eq}$.` : c.describe + " Write a cosine model and use it."} What is the ${yPhrase(c.kind)} ${phrase}? Round to ${places === 1 ? "the nearest tenth" : "the nearest hundredth"}.`,
      answer: { kind: "numeric", value, places, display: value.toFixed(places) },
      answerDisplay: `\\approx ${value.toFixed(places)}${unitTxt}`,
      calculator: "required",
      inputHint: `Rounded to ${places} decimal place${places === 1 ? "" : "s"}`,
      hints: [
        given ? "Substitute the value of $t$ into the model and evaluate with your calculator in RADIAN mode." : "First build the model: amplitude, midline and $\\frac{2\\pi}{\\text{period}}$, then substitute $t$.",
        c.clock || kind === "daylight" ? "Convert the clock time or date into the value of $t$ that matches the model's units first." : "Use the value of $t$ exactly as given.",
        "Do not round until the very last step.",
      ],
      solution: [
        ...(given ? [] : [{ text: "Build the model from the description.", math: eq }]),
        { text: `Find $t$ in the model's units (${c.tWord}).`, math: `t = ${dec(t)}` },
        { text: "Substitute into the model (calculator in radian mode).", math: `${c.yName}(${dec(t)}) \\approx ${value.toFixed(4)}` },
        { text: "Round as requested.", math: `\\approx ${value.toFixed(places)}${unitTxt}` },
      ],
      distractors: keepWrong(ds, value, 0.5 * 10 ** -places * 1.2),
      misconceptions: ["degree-radian", "transformation-direction", "rounding"],
      params: { mode: "eval", s: sinuToParams(c.s), t, value, tWord: c.tWord },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; s: SinuParams; t?: number; target?: number; tWord?: string };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const s = sinuFromParams(p.s);
    // A "days after June 21" date must not depend on whether the following February has 28 or 29 days.
    if (p.mode === "eval" && p.tWord?.includes("June 21") && (p.t ?? 0) > 252) return ["date falls after Feb 28: the day count depends on a leap year"];
    if (p.mode === "eval") return Math.abs(sinuValue(s, p.t!) - q.answer.value) < 1e-9 ? [] : ["evaluation mismatch"];
    // when: substitute back and check it is the first positive crossing
    const t = q.answer.value;
    if (Math.abs(sinuValue(s, t) - p.target!) > 1e-9) return [`model(${t}) = ${sinuValue(s, t)} != ${p.target}`];
    const step = s.B.toNumber() > 0 ? 0.0005 : 0.0005;
    const above = sinuValue(s, 0) > p.target!;
    for (let x = 0.0005; x < t - 1e-3; x += step * 4) {
      if (above ? sinuValue(s, x) <= p.target! : sinuValue(s, x) >= p.target!) return ["earlier crossing exists"];
    }
    return [];
  },
};

/* ------------------------------------------------------------------ */

type Interp = "max" | "min" | "mid" | "range" | "period";

export const appsInterpret: QuestionTemplate = {
  id: "u7.trig-applications.interpret",
  skillId: "u7.trig-applications",
  title: "Interpret the parts of a periodic model",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const kind = rng.pick<CtxKind>(["tide", "temp", "daylight", "spring", "jump"]);
    const c = buildCtx(rng, kind, difficulty === 1 ? 2 : difficulty + 1);
    const eq = modelTex(c.s, c.P, c.yName, "t");
    const A = c.s.A.abs();
    const D = c.s.D;
    const asks: Interp[] = difficulty === 1 ? ["mid", "max"] : difficulty === 2 ? ["max", "min", "mid", "period"] : ["range", "period", "min", "max"];
    const ask = rng.pick(asks);
    const u = c.yUnit === "°F" ? "^\\circ\\text{F}" : `\\text{ ${c.yUnit}}`;
    const lab = (f: Frac | number) => `$${dec(f)}${u}$`;
    const labT = (f: Frac | number) => `$${dec(f)}\\text{ ${c.tUnit}}$`;
    const maxV = D.add(A);
    const minV = D.sub(A);
    let question: string;
    let correct: string;
    let wrongs: Opt[];
    let ansTex: string;
    switch (ask) {
      case "max":
        question = `What is the ${c.maxWord}?`;
        correct = lab(maxV);
        ansTex = `${dec(maxV)}${u}`;
        wrongs = [
          { label: lab(A), misconception: "amplitude-midline", feedback: "That is the amplitude. The maximum is the midline plus the amplitude." },
          { label: lab(D), misconception: "amplitude-midline", feedback: "That is the midline (the average value), not the maximum." },
          { label: lab(minV), misconception: "sign-error", feedback: "That is the minimum." },
          { label: lab(maxV.add(A)), misconception: "amplitude-midline", feedback: "You added the amplitude twice." },
        ];
        break;
      case "min":
        question = `What is the ${c.minWord}?`;
        correct = lab(minV);
        ansTex = `${dec(minV)}${u}`;
        wrongs = [
          { label: lab(A), misconception: "amplitude-midline", feedback: "That is the amplitude. The minimum is the midline minus the amplitude." },
          { label: lab(D), misconception: "amplitude-midline", feedback: "That is the midline, not the minimum." },
          { label: lab(maxV), misconception: "sign-error", feedback: "That is the maximum." },
          { label: lab(minV.sub(A)), misconception: "amplitude-midline", feedback: "You subtracted the amplitude twice." },
        ];
        break;
      case "mid":
        question = `What is the average ${yPhrase(c.kind)} over a full cycle?`;
        correct = lab(D);
        ansTex = `${dec(D)}${u}`;
        wrongs = [
          { label: lab(A), misconception: "amplitude-midline", feedback: "That is the amplitude (how far it swings from the average)." },
          { label: lab(maxV), misconception: "amplitude-midline", feedback: "That is the maximum. The average over a cycle is the midline." },
          { label: lab(minV), misconception: "amplitude-midline", feedback: "That is the minimum. The average is the midline." },
          { label: lab(A.mul(2)), misconception: "amplitude-midline", feedback: "That is the full range (max − min)." },
        ];
        break;
      case "range":
        question = "What is the difference between the maximum and the minimum values?";
        correct = lab(A.mul(2));
        ansTex = `${dec(A.mul(2))}${u}`;
        wrongs = [
          { label: lab(A), misconception: "amplitude-midline", feedback: "That is the amplitude — half of the range." },
          { label: lab(maxV), misconception: "amplitude-midline", feedback: "That is the maximum value, not the difference." },
          { label: lab(D), misconception: "amplitude-midline", feedback: "That is the midline." },
          { label: lab(A.mul(4)), misconception: "arithmetic", feedback: "The range is twice the amplitude, not four times." },
        ];
        break;
      default:
        question = `How long does it take to complete one full cycle? (That is the ${c.periodWord}.)`;
        correct = labT(c.P);
        ansTex = `${dec(c.P)}\\text{ ${c.tUnit}}`;
        wrongs = [
          { label: `$2\\pi\\text{ ${c.tUnit}}$`, misconception: "period-frequency", feedback: "The cycle length is the number in the DENOMINATOR of $\\frac{2\\pi}{P}$, not $2\\pi$." },
          { label: labT(c.P.div(2)), misconception: "period-frequency", feedback: "That is half a cycle." },
          { label: labT(c.P.mul(2)), misconception: "period-frequency", feedback: "That is two full cycles." },
          { label: `$\\frac{${dec(c.P)}}{2\\pi}\\text{ ${c.tUnit}}$`, misconception: "period-frequency", feedback: "The period appears as $P$ in $\\frac{2\\pi}{P}$; no further division is needed." },
        ];
    }
    const correctVal = ask === "max" ? maxV : ask === "min" ? minV : ask === "mid" ? D : ask === "range" ? A.mul(2) : c.P;
    const fmtVal = (f: Frac) => (ask === "period" ? labT(f) : lab(f));
    wrongs.push(
      { label: fmtVal(correctVal.mul(F(3, 2)).add(F(1, 2))), misconception: "arithmetic", feedback: "Recompute from the model: check each part of the formula." },
      { label: fmtVal(correctVal.add(F(3))), misconception: "arithmetic", feedback: "Recompute from the model: check each part of the formula." },
      { label: fmtVal(correctVal.sub(F(2)).add(A.mul(F(1, 2)))), misconception: "arithmetic", feedback: "Recompute from the model: check each part of the formula." },
    );
    const answer = choiceSpec(rng, correct, wrongs);
    return {
      prompt: `${c.describe} A model for this situation is $${eq}$. ${question}`,
      answer,
      answerDisplay: ansTex,
      hints: [
        "In $y = a\\cos\\!\\left(\\frac{2\\pi}{P}(t - h)\\right) + d$: $|a|$ is the amplitude, $d$ is the midline (average), and $P$ is the period.",
        ask === "period" ? "The period is the number $P$ in the denominator next to $2\\pi$." : "Maximum $= d + |a|$, minimum $= d - |a|$, range $= 2|a|$.",
      ],
      solution: [
        { text: `Read the parts of the model: amplitude $|a| = ${dec(A)}$, midline $d = ${dec(D)}$, period $P = ${dec(c.P)}$ ${c.tUnit}.` },
        { text: ask === "period" ? "The period is the value in the denominator under $2\\pi$." : ask === "mid" ? "The average value over a cycle is the midline $d$." : ask === "range" ? "The range is twice the amplitude." : ask === "max" ? "Maximum is midline plus amplitude." : "Minimum is midline minus amplitude.", math: ansTex },
      ],
      misconceptions: ["amplitude-midline", "period-frequency"],
      params: { s: sinuToParams(c.s), P: c.P.toString(), ask },
    };
  },
  verify(q) {
    const p = q.params as { s: SinuParams; P: string; ask: Interp };
    const s = sinuFromParams(p.s);
    if (q.answer.kind !== "choice") return ["expected choice"];
    const T = (2 * PI) / (s.B.toNumber() * PI);
    let mx = -Infinity;
    let mn = Infinity;
    for (let i = 0; i <= 4000; i++) {
      const v = sinuValue(s, (i / 4000) * T);
      mx = Math.max(mx, v);
      mn = Math.min(mn, v);
    }
    const want = p.ask === "max" ? mx : p.ask === "min" ? mn : p.ask === "mid" ? (mx + mn) / 2 : p.ask === "range" ? mx - mn : T;
    const correct = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!;
    const m = /\$(-?[\d.]+)/.exec(correct.label);
    if (!m) return ["could not read correct option"];
    return Math.abs(Number(m[1]) - want) < 1e-3 ? [] : [`${p.ask}: ${want} vs ${m[1]}`];
  },
};

/* ------------------------------------------------------------------ */

export const appsModify: QuestionTemplate = {
  id: "u7.trig-applications.modify",
  skillId: "u7.trig-applications",
  title: "Modify a periodic model",
  difficulties: [4, 5],
  formats: ["expression", "word-problem"],
  calculator: "none",
  seconds: 140,
  generate({ rng, difficulty }) {
    const jump = rng.chance(0.55);
    const ks = difficulty === 5 ? rng.pick([F(2), F(3), F(3, 2)]) : rng.pick([F(2), F(3)]);
    const kh = difficulty === 5 ? rng.pick([F(2), F(3), F(3, 2)]) : rng.pick([F(2), F(3)]);
    const onlyOne = difficulty === 4 && rng.chance(0.5);
    const changeH = !onlyOne || rng.chance(0.5);
    const changeS = !onlyOne || !changeH;
    const kH = changeH ? kh : F(1);
    const kS = changeS ? ks : F(1);
    // original period: a multiple of 3 hundredths-aware value so that P / ks is exact
    const base = rng.pick([6, 8, 12, 18, 24, 30]); // hundredths
    const P = F(base * kS.n, 100);
    const newP = P.div(kS);
    let a: Frac;
    let orig: Sinu;
    let next: Sinu;
    let intro: string;
    if (jump) {
      a = F(rng.pick([3, 5, 7, 9]), 2); // amplitude = midline = half the jump height
      orig = modelOf("cos", a.neg(), P, F(0), a);
      next = modelOf("cos", a.mul(kH).neg(), newP, F(0), a.mul(kH));
      intro = `A jump rope turns so that its middle touches the ground at $t = 0$. The height (in inches) of the middle of the rope after $t$ seconds is modeled by $${modelTex(orig, P, "y", "t")}$.`;
    } else {
      a = F(rng.int(2, 6));
      orig = modelOf("cos", a, P, F(0), F(0));
      next = modelOf("cos", a.mul(kH), newP, F(0), F(0));
      intro = `A mass on a spring is released from its highest point at $t = 0$. Its height (in cm) above the resting position after $t$ seconds is modeled by $${modelTex(orig, P, "y", "t")}$.`;
    }
    const heightPhrase = !changeH ? "" : jump ? `the maximum height of the rope ${kh.equals(2) ? "doubles" : kh.equals(3) ? "triples" : "is multiplied by $\\frac32$"}` : `the amplitude of the motion ${kh.equals(2) ? "doubles" : kh.equals(3) ? "triples" : "is multiplied by $\\frac32$"}`;
    const speedPhrase = !changeS ? "" : jump ? `the person jumps ${ks.equals(2) ? "twice" : ks.equals(3) ? "three times" : "one and a half times"} as fast` : `the motion is ${ks.equals(2) ? "twice" : ks.equals(3) ? "three times" : "one and a half times"} as fast`;
    const change = [heightPhrase, speedPhrase].filter(Boolean).join(" and ");
    const expr = sinuPlain(next, "t");
    const ds: DSpec[] = [
      ...(changeH
        ? [{ value: jump ? sinuPlain({ ...next, D: orig.D }, "t") : sinuPlain({ ...next, A: orig.A }, "t"), misconception: "amplitude-midline" as const, feedback: jump ? "When the maximum height changes, the amplitude AND the midline both change (the rope still touches the ground at the bottom)." : "The amplitude must change too." }]
        : []),
      ...(changeS
        ? [
            { value: sinuPlain({ ...next, B: F(2).div(P.mul(kS)) }, "t"), misconception: "period-frequency" as const, feedback: "Moving faster makes the period SHORTER: new period $=$ old period $\\div$ factor, so $B$ gets BIGGER." },
            { value: sinuPlain({ ...next, B: orig.B }, "t"), misconception: "period-frequency" as const, feedback: "The speed changed, so the period (and therefore $B$) must change." },
          ]
        : []),
      { value: sinuPlain({ ...next, A: next.A.neg() }, "t"), misconception: "sign-error", feedback: "Keep the same starting behaviour as the original model." },
    ];
    return {
      prompt: `${intro} Suppose ${change}. Write the new model $y(t)$ in terms of $t$.`,
      answer: { kind: "expression", expr, variables: ["t"], labels: ["y(t)", "y"], sample: { min: 0, max: 3 } },
      answerDisplay: modelTex(next, newP, "y", "t"),
      inputHint: "e.g. -7*cos(2*pi*t/0.12) + 7",
      hints: [
        `The original amplitude is $${dec(orig.A.abs())}$ and the original period is $${dec(P)}$ seconds.`,
        `${changeH ? (jump ? "Scale the amplitude AND the midline (the lowest point of the rope stays on the ground). " : "Scale the amplitude. ") : ""}${changeS ? "Faster by a factor $k$ means the period is divided by $k$; then recompute $\\frac{2\\pi}{\\text{period}}$." : ""}`,
        `New amplitude $${dec(next.A.abs())}$, new period $${dec(newP)}$ seconds.`,
      ],
      solution: [
        { text: "Read the amplitude, midline and period of the original model.", math: `|a| = ${dec(orig.A.abs())},\\; d = ${dec(orig.D)},\\; P = ${dec(P)}` },
        ...(changeH ? [{ text: jump ? "The maximum height changes, so the amplitude and the midline (each half of the jump height) change by the same factor." : "Scale the amplitude by the given factor.", math: `a' = ${dec(next.A)}${jump ? `,\\; d' = ${dec(next.D)}` : ""}` }] : []),
        ...(changeS ? [{ text: "Moving faster divides the period by the factor.", math: `P' = \\frac{${dec(P)}}{${kS.toTex()}} = ${dec(newP)}` }] : []),
        { text: "Write the new model.", math: modelTex(next, newP, "y", "t") },
      ],
      distractors: keepWrongExpr(ds, expr, "t", 0, 3),
      misconceptions: ["amplitude-midline", "period-frequency"],
      params: { jump, orig: sinuToParams(orig), next: sinuToParams(next), P: P.toString(), newP: newP.toString(), changeH, changeS },
    };
  },
  verify(q) {
    const p = q.params as { orig: SinuParams; next: SinuParams; P: string; newP: string; jump: boolean };
    if (q.answer.kind !== "expression") return ["expected expression"];
    const f = parseExpression(q.answer.expr, ["t"]);
    const y = (t: number) => evaluate(f, { t }) as number;
    const o = sinuFromParams(p.orig);
    const probs: string[] = [];
    const newP = Number(p.newP.split("/")[0]) / Number(p.newP.split("/")[1] ?? 1);
    // periodic in the new period, same start type, and extremes scaled by the amplitude factor
    if (Math.abs(y(0.013) - y(0.013 + newP)) > 1e-9) probs.push("not periodic in new period");
    const n = sinuFromParams(p.next);
    const factor = n.A.abs().toNumber() / o.A.abs().toNumber();
    if (Math.abs(y(0) - (n.A.toNumber() + n.D.toNumber())) > 1e-9) probs.push("start value");
    if (p.jump && Math.abs(y(0)) > 1e-9) probs.push("rope should start on the ground");
    if (!p.jump && Math.abs(y(0) - o.A.toNumber() * factor) > 1e-9) probs.push("spring start amplitude");
    return probs;
  },
};

export const APPLICATION_TEMPLATES: QuestionTemplate[] = [
  ferrisBasics,
  ferrisReadGraph,
  ferrisModel,
  ferrisEvaluate,
  appsWriteModel,
  appsEvaluate,
  appsInterpret,
  appsModify,
];

