/**
 * u7.arc-length-radians and u7.sector-area-radians
 */
import { frac } from "@/lib/math/frac";
import { piPlain, piTex, round } from "@/lib/math/tex";
import type { Diagram, QuestionTemplate } from "../../types";
import { PI, degTexN, keepWrong, piAnswer, piValue, radFrac, radTex, sectorElements } from "./helpers";

const UNITS = ["cm", "in", "m", "ft", "mm"] as const;

function angleLabel(deg: number, rad: boolean): string {
  if (!rad) return `${deg}°`;
  const f = radFrac(deg);
  const n = f.n === 1 ? "" : `${f.n}`;
  return f.d === 1 ? `${n}π` : `${n}π/${f.d}`;
}

function sectorDiagram(deg: number, rad: boolean, r: number, unit: string, extra: { arc?: string } = {}): Diagram {
  return {
    type: "geometry",
    width: 220,
    height: 230,
    elements: sectorElements(deg, { r: `r = ${r} ${unit}`, theta: angleLabel(deg, rad), arc: extra.arc }),
  };
}

const DEGS_BASIC = [30, 45, 60, 90, 120, 135, 150, 180];
const DEGS_MORE = [30, 45, 60, 72, 90, 120, 135, 150, 180, 210, 240, 270];
const DEGS_HARD = [15, 40, 50, 75, 105, 130, 165, 195, 225, 255, 300, 315, 330];

function givenAngle(deg: number, asRad: boolean): string {
  return asRad ? `$${radTex(deg)}$ radians` : `$${degTexN(deg)}$`;
}

/* ------------------------------------------------------------------ */
/* Arc length: find s                                                   */
/* ------------------------------------------------------------------ */

export const arcFindS: QuestionTemplate = {
  id: "u7.arc-length-radians.find-s",
  skillId: "u7.arc-length-radians",
  title: "Arc length from radius and central angle",
  difficulties: [1, 2, 3, 4],
  formats: ["geometry", "numeric", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const unit = rng.pick(UNITS);
    const asRad = difficulty === 1 || (difficulty === 3 && rng.chance(0.5));
    const deg = rng.pick(difficulty === 1 ? DEGS_BASIC : difficulty === 2 ? DEGS_MORE : DEGS_HARD.concat([75, 105, 195]));
    const r = difficulty === 1 ? rng.int(3, 12) : difficulty === 2 ? rng.int(4, 18) : rng.int(5, 20);
    const useDiameter = difficulty === 4;
    const d = 2 * r;
    const thetaF = radFrac(deg);
    const sF = thetaF.mul(r);
    const unitSq = unit;
    const thetaText = givenAngle(deg, asRad);
    const prompt = useDiameter
      ? `A circle has a diameter of $${d}$ ${unit}. Find the length of the arc intercepted by a central angle of ${thetaText}. Give the exact answer in terms of $\\pi$.`
      : `A sector of a circle has radius $${r}$ ${unit} and a central angle of ${thetaText}. Find the length of its arc. Give the exact answer in terms of $\\pi$.`;
    const diagram = useDiameter ? undefined : sectorDiagram(deg, asRad, r, unit, { arc: "s = ?" });
    const dists = keepWrong(
      [
        asRad
          ? { value: piPlain(thetaF.mul(r * r).div(2)), misconception: "formula-confusion", feedback: "That is the sector-area formula $\\frac12 r^2\\theta$. Arc length is $s = r\\theta$." }
          : { value: `${r}*${deg}`, misconception: "degree-radian", feedback: "$s = r\\theta$ only works when $\\theta$ is in radians. Convert the angle first." },
        { value: useDiameter ? piPlain(thetaF.mul(d)) : asRad ? piPlain(thetaF.div(r)) : `${r}*${deg}*180/pi`, misconception: useDiameter ? "radius-diameter" : "formula-confusion", feedback: useDiameter ? "The formula needs the radius, which is half of the diameter." : "Multiply the radius by the angle in radians: $s = r\\theta$." },
        { value: piPlain(thetaF.mul(2 * r)), misconception: "formula-confusion", feedback: "$2\\pi r$ is a full circumference; the arc is only the fraction $\\frac{\\theta}{2\\pi}$ of it, which simplifies to $r\\theta$." },
      ],
      piValue(sF),
    );
    const sol = [
      ...(useDiameter ? [{ text: `The radius is half the diameter: $r = ${d}\\div 2 = ${r}$.` }] : []),
      ...(asRad
        ? []
        : [{ text: "The formula $s = r\\theta$ needs $\\theta$ in radians, so convert first.", math: `\\theta = ${degTexN(deg)}\\cdot\\frac{\\pi}{180} = ${radTex(deg)}` }]),
      { text: "Use the arc-length formula.", math: `s = r\\theta = ${r}\\cdot ${radTex(deg)}` },
      { text: "Multiply and simplify.", math: `s = ${piTex(sF)}\\text{ ${unitSq}}` },
    ];
    return {
      prompt,
      diagram,
      answer: piAnswer(sF),
      answerDisplay: `${piTex(sF)}\\text{ ${unit}}`,
      inputHint: "Exact answer, e.g. 5pi/3",
      hints: [
        "Arc length on a circle with the angle in radians is $s = r\\theta$.",
        asRad ? "The angle is already in radians, so multiply the radius by it." : "Convert the degree angle to radians first by multiplying by $\\frac{\\pi}{180}$.",
        `Compute $${r}\\cdot ${radTex(deg)}$ and reduce the fraction.`,
      ],
      solution: sol,
      distractors: dists,
      misconceptions: ["degree-radian", "radius-diameter", "formula-confusion"],
      params: { r, deg, asRad, useDiameter },
      calculator: "none",
    };
  },
  verify(q) {
    const p = q.params as { r: number; deg: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const s = p.r * ((p.deg * PI) / 180);
    return Math.abs(s - q.answer.value) < 1e-9 ? [] : [`s=${s} vs ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */
/* Arc length: find an unknown                                          */
/* ------------------------------------------------------------------ */

type ArcVariant = "r-from-deg" | "deg-from-r" | "r-from-rad" | "diameter" | "concentric";

export const arcFindUnknown: QuestionTemplate = {
  id: "u7.arc-length-radians.find-unknown",
  skillId: "u7.arc-length-radians",
  title: "Work backward from arc length",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const variants: ArcVariant[] =
      difficulty === 2 ? ["r-from-deg", "deg-from-r"] : difficulty === 3 ? ["r-from-deg", "deg-from-r", "r-from-rad"] : difficulty === 4 ? ["deg-from-r", "diameter", "r-from-rad"] : ["diameter", "concentric", "deg-from-r"];
    const v = rng.pick(variants);
    const unit = rng.pick(UNITS);
    const deg = rng.pick(difficulty <= 3 ? DEGS_MORE : DEGS_MORE.concat(DEGS_HARD));
    const r = difficulty === 2 ? rng.int(3, 12) : rng.int(4, 20);
    const thetaF = radFrac(deg);
    const sF = thetaF.mul(r);
    const sTex = piTex(sF);
    const common = { misconceptions: ["degree-radian" as const, "radius-diameter" as const], calculator: "none" as const };
    if (v === "r-from-deg") {
      return {
        ...common,
        prompt: `An arc of length $${sTex}$ ${unit} is cut off by a central angle of $${degTexN(deg)}$. Find the radius of the circle.`,
        answer: { kind: "numeric", value: r, exact: `${r}`, display: `${r}` },
        answerDisplay: `r = ${r}\\text{ ${unit}}`,
        hints: [
          "Start from $s = r\\theta$, with $\\theta$ in radians.",
          `Convert $${degTexN(deg)}$ to radians, then solve $${sTex} = r\\cdot\\theta$ for $r$.`,
          `$\\theta = ${radTex(deg)}$, so $r = ${sTex}\\div ${radTex(deg)}$ (the $\\pi$'s cancel).`,
        ],
        solution: [
          { text: "Convert the central angle to radians.", math: `\\theta = ${degTexN(deg)}\\cdot\\frac{\\pi}{180} = ${radTex(deg)}` },
          { text: "Substitute into $s = r\\theta$.", math: `${sTex} = r\\cdot ${radTex(deg)}` },
          { text: "Divide both sides by $\\theta$; the $\\pi$'s cancel.", math: `r = ${sTex}\\div ${radTex(deg)} = ${r}` },
        ],
        distractors: keepWrong(
          [
            { value: `${piPlain(sF)}/${deg}`, misconception: "degree-radian", feedback: "You divided by the angle in degrees. Convert $\\theta$ to radians first." },
            { value: `${piPlain(sF)}*${piPlain(thetaF)}`, misconception: "formula-confusion", feedback: "To find $r$ you divide $s$ by $\\theta$ — you multiplied." },
            { value: `${2 * r}`, misconception: "radius-diameter", feedback: "That is the diameter; the question asks for the radius." },
          ],
          r,
        ),
        params: { v, r, deg },
      };
    }
    if (v === "deg-from-r") {
      return {
        ...common,
        prompt: `On a circle of radius $${r}$ ${unit}, an arc has length $${sTex}$ ${unit}. Find the measure of its central angle **in degrees**.`,
        answer: { kind: "numeric", value: deg, exact: `${deg}`, display: `${deg}` },
        answerDisplay: degTexN(deg),
        inputHint: "A number of degrees",
        hints: [
          "Use $s = r\\theta$ to find $\\theta$ in radians first.",
          `$\\theta = \\frac{s}{r} = \\frac{${sTex}}{${r}}$.`,
          "Then convert radians to degrees by multiplying by $\\frac{180}{\\pi}$.",
        ],
        solution: [
          { text: "Solve $s = r\\theta$ for $\\theta$.", math: `\\theta = \\frac{s}{r} = \\frac{${sTex}}{${r}} = ${radTex(deg)}\\text{ rad}` },
          { text: "Convert radians to degrees.", math: `${radTex(deg)}\\cdot\\frac{180^\\circ}{\\pi} = ${degTexN(deg)}` },
        ],
        distractors: keepWrong(
          [
            { value: piPlain(thetaF), misconception: "degree-radian", feedback: "That is the angle in radians. The question asks for degrees: multiply by $\\frac{180}{\\pi}$." },
            { value: `${piPlain(sF)}*${r}`, misconception: "formula-confusion", feedback: "Divide $s$ by $r$ to get $\\theta$ — do not multiply." },
            { value: `${deg / 2}`, misconception: "arithmetic", feedback: "Check your arithmetic when you convert back to degrees." },
          ],
          deg,
        ),
        params: { v, r, deg },
      };
    }
    if (v === "r-from-rad") {
      return {
        ...common,
        prompt: `An arc of length $${sTex}$ ${unit} subtends a central angle of $${radTex(deg)}$ radians. What is the radius of the circle?`,
        answer: { kind: "numeric", value: r, exact: `${r}`, display: `${r}` },
        answerDisplay: `r = ${r}\\text{ ${unit}}`,
        hints: [
          "The angle is already in radians, so use $s = r\\theta$ directly.",
          "Divide the arc length by the angle to isolate $r$.",
          `$r = ${sTex}\\div ${radTex(deg)}$. Dividing by a fraction means multiplying by its reciprocal, and the $\\pi$'s cancel.`,
        ],
        solution: [
          { text: "Substitute into $s = r\\theta$.", math: `${sTex} = r\\cdot ${radTex(deg)}` },
          { text: "Divide both sides by the angle. The $\\pi$'s cancel.", math: `r = \\frac{${sTex}}{${radTex(deg)}} = ${r}` },
        ],
        distractors: keepWrong(
          [
            { value: `${piPlain(sF)}*${piPlain(thetaF)}`, misconception: "formula-confusion", feedback: "Solving $s = r\\theta$ for $r$ means dividing by $\\theta$." },
            { value: `${piPlain(thetaF)}/(${piPlain(sF)})`, misconception: "inverse-procedure", feedback: "You inverted the division: $r = s \\div \\theta$." },
            { value: `${2 * r}`, misconception: "radius-diameter", feedback: "That is the diameter, not the radius." },
          ],
          r,
        ),
        params: { v, r, deg },
      };
    }
    if (v === "diameter") {
      return {
        ...common,
        prompt: `A $${degTexN(deg)}$ arc of a circle has length $${sTex}$ ${unit}. Find the **diameter** of the circle.`,
        answer: { kind: "numeric", value: 2 * r, exact: `${2 * r}`, display: `${2 * r}` },
        answerDisplay: `d = ${2 * r}\\text{ ${unit}}`,
        hints: [
          "The arc measure equals the central angle. Convert it to radians before using $s = r\\theta$.",
          `With $\\theta = ${radTex(deg)}$, solve for $r$ and then double it.`,
          `$r = ${r}$, so $d = 2r$.`,
        ],
        solution: [
          { text: "Convert the arc measure to radians.", math: `\\theta = ${radTex(deg)}` },
          { text: "Solve $s = r\\theta$ for $r$.", math: `r = \\frac{${sTex}}{${radTex(deg)}} = ${r}` },
          { text: "The diameter is twice the radius.", math: `d = 2\\cdot ${r} = ${2 * r}` },
        ],
        distractors: keepWrong(
          [
            { value: `${r}`, misconception: "radius-diameter", feedback: "That is the radius. The question asks for the diameter, which is $2r$." },
            { value: `${piPlain(sF)}/${deg}`, misconception: "degree-radian", feedback: "Convert the angle to radians before dividing." },
            { value: `${4 * r}`, misconception: "arithmetic", feedback: "Doubling the radius once gives the diameter." },
          ],
          2 * r,
        ),
        params: { v, r, deg, ask: "diameter" },
      };
    }
    // concentric
    const r2 = rng.intExcept(Math.max(3, r - 3), r + 8, [r]);
    const s2 = sF.mul(frac(r2, r));
    return {
      ...common,
      prompt: `Two circles share the same center. On the smaller circle (radius $${r}$ ${unit}), a central angle intercepts an arc of length $${sTex}$ ${unit}. Find the length of the arc intercepted by the same central angle on the circle of radius $${r2}$ ${unit}. Give the exact answer in terms of $\\pi$.`,
      answer: piAnswer(s2),
      answerDisplay: `${piTex(s2)}\\text{ ${unit}}`,
      inputHint: "Exact answer, e.g. 5pi/3",
      hints: [
        "The central angle is the same for both arcs, so find it first from $s = r\\theta$.",
        `$\\theta = \\frac{${sTex}}{${r}}$ radians.`,
        `Now use the second radius: $s = ${r2}\\theta$.`,
      ],
      solution: [
        { text: "Find the central angle in radians from the first circle.", math: `\\theta = \\frac{s}{r} = \\frac{${sTex}}{${r}} = ${piTex(thetaF)}` },
        { text: "Apply $s = r\\theta$ on the second circle.", math: `s = ${r2}\\cdot ${radTex(deg)}` },
        { text: "Simplify.", math: `s = ${piTex(s2)}\\text{ ${unit}}` },
      ],
      distractors: keepWrong(
        [
          { value: piPlain(sF), misconception: "concept-misread", feedback: "That is the arc on the smaller circle. A larger radius gives a longer arc for the same angle." },
          { value: piPlain(sF.add(r2 - r)), misconception: "arithmetic", feedback: "Arc length scales by multiplication with the radius ($s = r\\theta$), not by adding the difference of radii." },
          { value: piPlain(thetaF.mul(r2 * r2).div(r)), misconception: "formula-confusion", feedback: "Use $s = r\\theta$ with the new radius and the same angle." },
        ],
        piValue(s2),
      ),
      misconceptions: ["formula-confusion"],
      calculator: "none",
      params: { v, r, r2, deg },
    };
  },
  verify(q) {
    const p = q.params as { v: ArcVariant; r: number; r2?: number; deg: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const theta = (p.deg * PI) / 180;
    const s = p.r * theta;
    const a = q.answer.value;
    switch (p.v) {
      case "r-from-deg":
      case "r-from-rad":
        return Math.abs(a * theta - s) < 1e-9 ? [] : ["r*theta != s"];
      case "diameter":
        return Math.abs((a / 2) * theta - s) < 1e-9 ? [] : ["diameter check"];
      case "deg-from-r":
        return Math.abs(p.r * ((a * PI) / 180) - s) < 1e-9 ? [] : ["deg check"];
      case "concentric":
        return Math.abs(a / p.r2! - s / p.r) < 1e-9 ? [] : ["same angle check"];
    }
  },
};

/* ------------------------------------------------------------------ */
/* Arc length: applications (rounded, calculator)                       */
/* ------------------------------------------------------------------ */

interface ArcCtx {
  id: string;
  build(rng: import("@/lib/math/rng").Rng): { prompt: string; r: number; deg: number; value: number; places: number; unit: string; steps: string[]; hints: string[]; inverse?: boolean; wrongNoConvert?: number };
}

const ARC_CONTEXTS: Record<string, ArcCtx> = {
  pendulum: {
    id: "pendulum",
    build(rng) {
      const r = rng.int(8, 24) / 10;
      const deg = rng.int(18, 62);
      const value = r * ((deg * PI) / 180);
      return {
        prompt: `A pendulum $${r}$ m long swings through an angle of $${degTexN(deg)}$. How far does the tip of the pendulum travel along its arc? Round to the nearest hundredth of a meter.`,
        r, deg, value, places: 2, unit: "m",
        steps: [`$\\theta = ${degTexN(deg)}\\cdot\\frac{\\pi}{180} \\approx ${((deg * PI) / 180).toFixed(4)}$ rad`, `$s = r\\theta = ${r}\\cdot ${((deg * PI) / 180).toFixed(4)} \\approx ${value.toFixed(4)}$ m`],
        hints: ["The length of the pendulum is the radius of the arc.", "Convert the angle to radians, then use $s = r\\theta$."],
      };
    },
  },
  wiper: {
    id: "wiper",
    build(rng) {
      const r = rng.int(14, 28);
      const deg = rng.int(8, 14) * 10;
      const value = r * ((deg * PI) / 180);
      return {
        prompt: `A windshield wiper blade is attached to an arm that pivots at one end. The tip of the blade is $${r}$ inches from the pivot, and the wiper sweeps through $${degTexN(deg)}$. How far does the tip travel in one sweep? Round to the nearest tenth of an inch.`,
        r, deg, value, places: 1, unit: "in",
        steps: [`$\\theta = ${degTexN(deg)}\\cdot\\frac{\\pi}{180} \\approx ${((deg * PI) / 180).toFixed(4)}$ rad`, `$s = ${r}\\cdot ${((deg * PI) / 180).toFixed(4)} \\approx ${value.toFixed(3)}$ in`],
        hints: ["The distance from the pivot to the tip is the radius.", "Convert $\\theta$ to radians, then $s = r\\theta$."],
      };
    },
  },
  track: {
    id: "track",
    build(rng) {
      const r = rng.int(30, 70);
      const rad = rng.int(11, 29) / 10;
      const deg = (rad * 180) / PI;
      const value = r * rad;
      return {
        prompt: `A curved section of a circular running track has radius $${r}$ m and subtends a central angle of $${rad}$ radians. How long is the curve? Round to the nearest tenth of a meter.`,
        r, deg, value, places: 1, unit: "m",
        steps: [`The angle is already in radians, so no conversion is needed.`, `$s = r\\theta = ${r}\\cdot ${rad} = ${value.toFixed(2)}$ m`],
        hints: ["Look at the unit of the angle before choosing a formula.", "The angle is in radians, so $s = r\\theta$ applies directly."],
        wrongNoConvert: r * rad * (180 / PI),
      };
    },
  },
  clock: {
    id: "clock",
    build(rng) {
      const r = rng.int(5, 14);
      const minutes = rng.pick([10, 15, 20, 25, 35, 40, 45, 50, 55]);
      const deg = 6 * minutes;
      const value = r * ((deg * PI) / 180);
      return {
        prompt: `The minute hand of a clock is $${r}$ cm long. How far does the tip of the minute hand travel in $${minutes}$ minutes? Round to the nearest hundredth of a centimeter.`,
        r, deg, value, places: 2, unit: "cm",
        steps: [`The minute hand turns $360^\\circ$ in $60$ minutes, so in $${minutes}$ minutes it turns $${degTexN(deg)}$.`, `$\\theta = ${degTexN(deg)}\\cdot\\frac{\\pi}{180} \\approx ${((deg * PI) / 180).toFixed(4)}$ rad`, `$s = ${r}\\cdot ${((deg * PI) / 180).toFixed(4)} \\approx ${value.toFixed(4)}$ cm`],
        hints: ["First find how many degrees the minute hand turns: $6^\\circ$ per minute.", "Convert to radians, then use $s = r\\theta$ with the hand length as the radius."],
      };
    },
  },
  sprinkler: {
    id: "sprinkler",
    build(rng) {
      const r = rng.int(6, 15);
      const deg = rng.int(5, 26) * 10 + rng.pick([0, 5]);
      const s = r * ((deg * PI) / 180);
      const sRound = round(s, 1);
      const value = (sRound / r) * (180 / PI);
      return {
        prompt: `A lawn sprinkler reaches $${r}$ m from its base. The edge of the wet region is an arc of length $${sRound}$ m. Find the central angle of the region the sprinkler waters, in degrees. Round to the nearest tenth of a degree.`,
        r, deg, value, places: 1, unit: "°", inverse: true,
        steps: [`$\\theta = \\frac{s}{r} = \\frac{${sRound}}{${r}} \\approx ${(sRound / r).toFixed(4)}$ rad`, `$${(sRound / r).toFixed(4)}\\cdot\\frac{180}{\\pi} \\approx ${value.toFixed(3)}^\\circ$`],
        hints: ["Solve $s = r\\theta$ for $\\theta$ in radians.", "Then convert radians to degrees by multiplying by $\\frac{180}{\\pi}$."],
      };
    },
  },
};

export const arcApplication: QuestionTemplate = {
  id: "u7.arc-length-radians.application",
  skillId: "u7.arc-length-radians",
  title: "Arc length in context",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "required",
  seconds: 120,
  generate({ rng, difficulty }) {
    const keys = difficulty === 3 ? ["pendulum", "wiper", "track"] : difficulty === 4 ? ["clock", "wiper", "track", "pendulum"] : ["clock", "sprinkler", "wiper2"];
    const key = rng.pick(keys);
    if (key === "wiper2") {
      const a = rng.int(6, 12);
      const b = a + rng.int(8, 16);
      const deg = rng.int(9, 15) * 10;
      const diff = (b - a) * ((deg * PI) / 180);
      return {
        prompt: `A wiper arm pivots at a point. The inner end of the blade is $${a}$ inches from the pivot and the outer end is $${b}$ inches from the pivot. In one sweep the arm turns through $${degTexN(deg)}$. How much farther does the outer end travel than the inner end? Round to the nearest tenth of an inch.`,
        answer: { kind: "numeric", value: diff, places: 1, display: diff.toFixed(1) },
        answerDisplay: `\\approx ${diff.toFixed(1)}\\text{ in}`,
        calculator: "required",
        inputHint: "Inches, rounded to one decimal place",
        hints: [
          "Each end of the blade moves along its own arc with the same central angle.",
          `Find both arc lengths with $s = r\\theta$ (convert $${degTexN(deg)}$ to radians first), then subtract.`,
          `Because $\\theta$ is the same, the difference is $(${b} - ${a})\\theta$.`,
        ],
        solution: [
          { text: "Convert the sweep angle to radians.", math: `\\theta = ${degTexN(deg)}\\cdot\\frac{\\pi}{180} \\approx ${((deg * PI) / 180).toFixed(4)}` },
          { text: "Outer and inner arc lengths.", math: `s_{\\text{outer}} = ${b}\\theta \\approx ${(b * ((deg * PI) / 180)).toFixed(3)},\\quad s_{\\text{inner}} = ${a}\\theta \\approx ${(a * ((deg * PI) / 180)).toFixed(3)}` },
          { text: "Subtract.", math: `s_{\\text{outer}} - s_{\\text{inner}} \\approx ${diff.toFixed(3)} \\approx ${diff.toFixed(1)}\\text{ in}` },
        ],
        distractors: keepWrong(
          [
            { value: `${round((b - a) * deg, 1)}`, misconception: "degree-radian", feedback: "The angle must be in radians before you use $s = r\\theta$." },
            { value: `${round(b * ((deg * PI) / 180), 1)}`, misconception: "concept-misread", feedback: "That is only the outer arc. The question asks how much farther it travels than the inner arc." },
          ],
          diff,
          0.06,
        ),
        misconceptions: ["degree-radian", "concept-misread"],
        params: { ctx: "wiper2", a, b, deg, value: diff },
      };
    }
    const c = ARC_CONTEXTS[key]!.build(rng);
    const dists = keepWrong(
      [
        { value: `${round(c.inverse ? (c.deg * PI) / 180 : c.r * c.deg, c.places)}`, misconception: "degree-radian", feedback: c.inverse ? "That is the angle in radians; convert to degrees." : "You used the angle in degrees directly. Convert to radians first." },
        ...(c.wrongNoConvert ? [{ value: `${round(c.wrongNoConvert, c.places)}`, misconception: "degree-radian" as const, feedback: "The angle was given in radians already, so there is nothing to convert." }] : [{ value: `${round(c.inverse ? c.deg * 2 : (c.r * c.deg * 180) / PI, c.places)}`, misconception: "degree-radian" as const, feedback: "Radians to degrees uses $\\frac{180}{\\pi}$, degrees to radians uses $\\frac{\\pi}{180}$." }]),
      ],
      c.value,
      0.5 * 10 ** -c.places * 1.2,
    );
    return {
      prompt: c.prompt,
      answer: { kind: "numeric", value: c.value, places: c.places, display: c.value.toFixed(c.places) },
      answerDisplay: `\\approx ${c.value.toFixed(c.places)}${c.unit === "°" ? "^\\circ" : `\\text{ ${c.unit}}`}`,
      calculator: "required",
      inputHint: "Rounded decimal",
      hints: [...c.hints, "Keep full calculator precision until the final rounding."],
      solution: [
        ...c.steps.map((t) => ({ text: t })),
        { text: `Round as requested.`, math: `\\approx ${c.value.toFixed(c.places)}${c.unit === "°" ? "^\\circ" : `\\text{ ${c.unit}}`}` },
      ],
      distractors: dists,
      misconceptions: ["degree-radian", "rounding"],
      params: { ctx: key, r: c.r, deg: c.deg, value: c.value, inverse: !!c.inverse },
    };
  },
  verify(q) {
    const p = q.params as { ctx: string; r?: number; deg?: number; value: number; a?: number; b?: number; inverse?: boolean };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    if (p.ctx === "wiper2") return Math.abs(((p.b! - p.a!) * (p.deg! * PI)) / 180 - q.answer.value) < 1e-9 ? [] : ["wiper2"];
    if (p.inverse) {
      // arc length of the answer angle on radius r should reproduce the given arc (to rounding)
      return Math.abs(p.r! * ((q.answer.value * PI) / 180) - p.r! * ((p.deg! * PI) / 180)) < 0.06 * p.r! ? [] : ["sprinkler inverse"];
    }
    return Math.abs(p.r! * p.deg! * (PI / 180) - q.answer.value) < 1e-6 ? [] : ["s != r*theta"];
  },
};

/* ------------------------------------------------------------------ */
/* Sector area                                                          */
/* ------------------------------------------------------------------ */

export const sectorFindArea: QuestionTemplate = {
  id: "u7.sector-area-radians.find-area",
  skillId: "u7.sector-area-radians",
  title: "Area of a sector from radius and angle",
  difficulties: [1, 2, 3, 4],
  formats: ["geometry", "numeric"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const unit = rng.pick(UNITS);
    const asRad = difficulty === 1 || (difficulty === 3 && rng.chance(0.5));
    const deg = rng.pick(difficulty === 1 ? DEGS_BASIC : difficulty === 2 ? DEGS_MORE : DEGS_HARD.concat([75, 105, 195]));
    const r = difficulty === 1 ? rng.int(2, 10) : difficulty === 2 ? rng.int(4, 18) : rng.int(5, 20);
    const useDiameter = difficulty === 4;
    const d = 2 * r;
    const thetaF = radFrac(deg);
    const aF = thetaF.mul(r * r).div(2);
    const thetaText = givenAngle(deg, asRad);
    const prompt = useDiameter
      ? `A sector of a circle with diameter $${d}$ ${unit} has a central angle of ${thetaText}. Find the area of the sector. Give the exact answer in terms of $\\pi$.`
      : `A sector of a circle has radius $${r}$ ${unit} and a central angle of ${thetaText}. Find the area of the sector. Give the exact answer in terms of $\\pi$.`;
    const wrongR = useDiameter ? d : r;
    return {
      prompt,
      diagram: useDiameter ? undefined : sectorDiagram(deg, asRad, r, unit, { arc: "A = ?" }),
      answer: piAnswer(aF),
      answerDisplay: `${piTex(aF)}\\text{ ${unit}}^2`,
      inputHint: "Exact answer, e.g. 25pi/3",
      hints: [
        "Sector area with the angle in radians is $A = \\frac12 r^2\\theta$.",
        asRad ? "The angle is already in radians; square the radius first." : "Convert the angle to radians first: multiply by $\\frac{\\pi}{180}$.",
        `Compute $\\frac12\\cdot ${r}^2\\cdot ${radTex(deg)}$.`,
      ],
      solution: [
        ...(useDiameter ? [{ text: `The radius is half the diameter: $r = ${r}$.` }] : []),
        ...(asRad ? [] : [{ text: "Convert the angle to radians.", math: `\\theta = ${degTexN(deg)}\\cdot\\frac{\\pi}{180} = ${radTex(deg)}` }]),
        { text: "Use $A = \\frac12 r^2\\theta$.", math: `A = \\frac12\\cdot ${r}^2\\cdot ${radTex(deg)}` },
        { text: "Simplify.", math: `A = ${piTex(aF)}\\text{ ${unit}}^2` },
      ],
      distractors: keepWrong(
        [
          { value: piPlain(thetaF.mul(r * r)), misconception: "formula-confusion", feedback: "You left out the $\\frac12$ in $A = \\frac12 r^2\\theta$." },
          { value: piPlain(thetaF.mul(r).div(2)), misconception: "formula-confusion", feedback: "The radius must be squared: $A = \\frac12 r^2\\theta$ (you used $r$, not $r^2$)." },
          useDiameter
            ? { value: piPlain(thetaF.mul(wrongR * wrongR).div(2)), misconception: "radius-diameter", feedback: "Use the radius (half the diameter), not the diameter." }
            : { value: `${r * r}*${deg}/2`, misconception: "degree-radian", feedback: "The formula needs $\\theta$ in radians; convert before substituting." },
        ],
        piValue(aF),
      ),
      misconceptions: ["formula-confusion", "degree-radian", "radius-diameter"],
      params: { r, deg },
    };
  },
  verify(q) {
    const p = q.params as { r: number; deg: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // Independent: fraction-of-circle method, (deg/360) * pi r^2
    const a = (p.deg / 360) * PI * p.r * p.r;
    return Math.abs(a - q.answer.value) < 1e-9 ? [] : [`area ${a} vs ${q.answer.value}`];
  },
};

type SecVariant = "r-from-area" | "deg-from-area" | "fraction" | "area-from-arc" | "r-from-arc";

export const sectorFindUnknown: QuestionTemplate = {
  id: "u7.sector-area-radians.find-unknown",
  skillId: "u7.sector-area-radians",
  title: "Work backward from sector area",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const variants: SecVariant[] =
      difficulty === 2 ? ["r-from-area", "deg-from-area"] : difficulty === 3 ? ["r-from-area", "deg-from-area", "fraction"] : difficulty === 4 ? ["fraction", "deg-from-area", "area-from-arc"] : ["r-from-arc", "area-from-arc", "fraction"];
    const v = rng.pick(variants);
    const unit = rng.pick(UNITS);
    const deg = rng.pick(difficulty <= 3 ? DEGS_MORE.filter((x) => x <= 180 || x === 270) : DEGS_MORE.concat([40, 50, 75, 100]));
    const r = difficulty === 2 ? rng.int(3, 12) : rng.int(4, 16);
    const thetaF = radFrac(deg);
    const aF = thetaF.mul(r * r).div(2);
    const aTex = piTex(aF);
    const base = { calculator: "none" as const, misconceptions: ["formula-confusion" as const, "degree-radian" as const] };
    if (v === "r-from-area") {
      return {
        ...base,
        prompt: `A sector with a central angle of $${degTexN(deg)}$ has area $${aTex}$ square ${unit}. Find the radius of the circle.`,
        answer: { kind: "numeric", value: r, exact: `${r}`, display: `${r}` },
        answerDisplay: `r = ${r}\\text{ ${unit}}`,
        hints: [
          "Use $A = \\frac12 r^2\\theta$ with $\\theta$ in radians.",
          `Convert the angle: $\\theta = ${radTex(deg)}$. Then solve $r^2 = \\frac{2A}{\\theta}$.`,
          `$r^2 = ${r * r}$. Take the positive square root (a radius cannot be negative).`,
        ],
        solution: [
          { text: "Convert the angle to radians.", math: `\\theta = ${radTex(deg)}` },
          { text: "Substitute into $A = \\frac12 r^2\\theta$.", math: `${aTex} = \\frac12 r^2\\cdot ${radTex(deg)}` },
          { text: "Solve for $r^2$; the $\\pi$'s cancel.", math: `r^2 = \\frac{2\\cdot ${aTex}}{${radTex(deg)}} = ${r * r}` },
          { text: "Take the positive square root.", math: `r = ${r}` },
        ],
        distractors: keepWrong(
          [
            { value: `${r * r}`, misconception: "formula-confusion", feedback: "That is $r^2$. Take the square root to get $r$." },
            { value: `${(r * r) / 2}`, misconception: "arithmetic", feedback: "After solving for $r^2$, take the square root — do not divide again." },
            { value: `${2 * r}`, misconception: "radius-diameter", feedback: "That is the diameter, not the radius." },
          ],
          r,
        ),
        params: { v, r, deg },
      };
    }
    if (v === "deg-from-area") {
      return {
        ...base,
        prompt: `A sector of a circle with radius $${r}$ ${unit} has area $${aTex}$ square ${unit}. Find the measure of its central angle **in degrees**.`,
        answer: { kind: "numeric", value: deg, exact: `${deg}`, display: `${deg}` },
        answerDisplay: degTexN(deg),
        inputHint: "A number of degrees",
        hints: [
          "Solve $A = \\frac12 r^2\\theta$ for $\\theta$ (in radians).",
          `$\\theta = \\frac{2A}{r^2} = \\frac{2\\cdot ${aTex}}{${r * r}}$.`,
          "Convert your radian answer to degrees with $\\frac{180}{\\pi}$.",
        ],
        solution: [
          { text: "Solve for $\\theta$.", math: `\\theta = \\frac{2A}{r^2} = \\frac{2\\cdot ${aTex}}{${r}^2} = ${radTex(deg)}` },
          { text: "Convert to degrees.", math: `${radTex(deg)}\\cdot\\frac{180^\\circ}{\\pi} = ${degTexN(deg)}` },
        ],
        distractors: keepWrong(
          [
            { value: piPlain(thetaF), misconception: "degree-radian", feedback: "That is the angle in radians; the question asks for degrees." },
            { value: `${deg / 2}`, misconception: "formula-confusion", feedback: "Remember the $\\frac12$: $\\theta = \\frac{2A}{r^2}$, so you multiply $A$ by $2$." },
            { value: piPlain(aF.mul(2).div(r)), misconception: "formula-confusion", feedback: "The radius must be squared: divide by $r^2$." },
          ],
          deg,
        ),
        params: { v, r, deg },
      };
    }
    if (v === "fraction") {
      const R = rng.int(4, 20);
      const circle = frac(R * R);
      const secA = frac(deg, 360).mul(circle);
      return {
        ...base,
        prompt: `A circle has area $${R * R}\\pi$ square ${unit}. Find the area of a sector of this circle whose central angle is $${degTexN(deg)}$. Give the exact answer in terms of $\\pi$.`,
        answer: piAnswer(secA),
        answerDisplay: `${piTex(secA)}\\text{ ${unit}}^2`,
        inputHint: "Exact answer, e.g. 25pi/4",
        hints: [
          "A sector is a fraction of the whole circle.",
          `The fraction is $\\frac{${deg}}{360}$ of the circle's area.`,
          `Compute $\\frac{${deg}}{360}\\cdot ${R * R}\\pi$. (Or find $r = ${R}$ and use $A = \\frac12 r^2\\theta$ — you get the same value.)`,
        ],
        solution: [
          { text: "The sector is the fraction $\\frac{\\text{angle}}{360^\\circ}$ of the circle.", math: `\\frac{${deg}}{360} = ${frac(deg, 360).toTex()}` },
          { text: "Multiply by the area of the whole circle.", math: `${frac(deg, 360).toTex()}\\cdot ${R * R}\\pi = ${piTex(secA)}` },
          { text: "Check with radians: $r = " + R + "$, $\\theta = " + radTex(deg) + "$, so $\\frac12 r^2\\theta$ gives the same value." },
        ],
        distractors: keepWrong(
          [
            { value: piPlain(frac(deg, 180).mul(circle)), misconception: "formula-confusion", feedback: "A full circle is $360^\\circ$, so the fraction is $\\frac{\\text{angle}}{360}$, not $\\frac{\\text{angle}}{180}$." },
            { value: piPlain(frac(deg, 360).mul(2 * R)), misconception: "formula-confusion", feedback: "That is an arc-length style calculation. Area uses the circle's area $\\pi r^2$." },
          ],
          piValue(secA),
        ),
        params: { v, r: R, deg, area: R * R },
      };
    }
    if (v === "area-from-arc") {
      const sF = thetaF.mul(r);
      const area = sF.mul(r).div(2);
      return {
        ...base,
        prompt: `A sector of a circle has radius $${r}$ ${unit} and an arc of length $${piTex(sF)}$ ${unit}. Find the area of the sector. Give the exact answer in terms of $\\pi$.`,
        answer: piAnswer(area),
        answerDisplay: `${piTex(area)}\\text{ ${unit}}^2`,
        inputHint: "Exact answer, e.g. 25pi/3",
        hints: [
          "You can find the central angle from $s = r\\theta$, or use the shortcut $A = \\frac12 r s$.",
          `$\\theta = \\frac{s}{r} = ${radTex(deg)}$.`,
          `Then $A = \\frac12 r^2\\theta$ — or directly $A = \\frac12\\cdot ${r}\\cdot ${piTex(sF)}$.`,
        ],
        solution: [
          { text: "Find the central angle in radians from the arc length.", math: `\\theta = \\frac{s}{r} = \\frac{${piTex(sF)}}{${r}} = ${radTex(deg)}` },
          { text: "Substitute into the sector-area formula.", math: `A = \\frac12 r^2\\theta = \\frac12\\cdot ${r}^2\\cdot ${radTex(deg)}` },
          { text: "Simplify.", math: `A = ${piTex(area)}\\text{ ${unit}}^2` },
        ],
        distractors: keepWrong(
          [
            { value: piPlain(sF.mul(r)), misconception: "formula-confusion", feedback: "Sector area is half of $r\\cdot s$: don't forget the $\\frac12$." },
            { value: piPlain(sF), misconception: "concept-misread", feedback: "That is the arc length, not the area." },
            { value: piPlain(sF.mul(r).mul(r).div(2)), misconception: "formula-confusion", feedback: "Only one factor of $r$ goes with $s$: $A = \\frac12 r s$." },
          ],
          piValue(area),
        ),
        params: { v, r, deg, s: sF.toString() },
      };
    }
    // r-from-arc: A and s given, find r
    const sF = thetaF.mul(r);
    return {
      ...base,
      prompt: `A sector has area $${aTex}$ square ${unit} and its arc has length $${piTex(sF)}$ ${unit}. Find the radius of the circle.`,
      answer: { kind: "numeric", value: r, exact: `${r}`, display: `${r}` },
      answerDisplay: `r = ${r}\\text{ ${unit}}`,
      hints: [
        "You have two formulas: $A = \\frac12 r^2\\theta$ and $s = r\\theta$.",
        "Notice that $A = \\frac12 r\\cdot(r\\theta) = \\frac12 r s$.",
        `So $r = \\frac{2A}{s} = \\frac{2\\cdot ${aTex}}{${piTex(sF)}}$.`,
      ],
      solution: [
        { text: "Rewrite the area using the arc length: $A = \\frac12 r(r\\theta) = \\frac12 r s$.", math: `${aTex} = \\frac12\\cdot r\\cdot ${piTex(sF)}` },
        { text: "Solve for $r$; the $\\pi$'s cancel.", math: `r = \\frac{2\\cdot ${aTex}}{${piTex(sF)}} = ${r}` },
      ],
      distractors: keepWrong(
        [
          { value: `${piPlain(aF)}/(${piPlain(sF)})`, misconception: "formula-confusion", feedback: "You forgot the $2$: $r = \\frac{2A}{s}$." },
          { value: `${r * r}`, misconception: "arithmetic", feedback: "That is $r^2$, not $r$." },
          { value: `${2 * r}`, misconception: "radius-diameter", feedback: "That is the diameter." },
        ],
        r,
      ),
      params: { v, r, deg },
    };
  },
  verify(q) {
    const p = q.params as { v: SecVariant; r: number; deg: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const a = q.answer.value;
    const theta = (p.deg * PI) / 180;
    switch (p.v) {
      case "r-from-area":
      case "r-from-arc":
        return Math.abs(0.5 * a * a * theta - 0.5 * p.r * p.r * theta) < 1e-9 ? [] : ["r check"];
      case "deg-from-area":
        return Math.abs(0.5 * p.r * p.r * ((a * PI) / 180) - 0.5 * p.r * p.r * theta) < 1e-9 ? [] : ["deg check"];
      case "fraction":
        return Math.abs(a - (p.deg / 360) * PI * p.r * p.r) < 1e-9 ? [] : ["fraction check"];
      case "area-from-arc":
        return Math.abs(a - 0.5 * p.r * (p.r * theta)) < 1e-9 ? [] : ["0.5 r s check"];
    }
  },
};

export const CIRCLE_TEMPLATES: QuestionTemplate[] = [arcFindS, arcFindUnknown, arcApplication, sectorFindArea, sectorFindUnknown];

