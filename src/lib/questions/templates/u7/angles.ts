/**
 * u7.deg-rad, u7.coterminal, u7.reference-angles, u7.quadrant-signs
 */
import { piPlain, piTex, round } from "@/lib/math/tex";
import type { ChoiceOption, QuestionTemplate } from "../../types";
import {
  PI,
  angleTex,
  choiceSpec,
  degTexN,
  fnTex,
  keepWrong,
  normDeg,
  piAnswer,
  piValue,
  quadrantOf,
  radFrac,
  radPlain,
  radTex,
  refDeg,
  type AngleUnit,
  type TrigFn,
} from "./helpers";

/* ------------------------------------------------------------------ */
/* u7.deg-rad.convert                                                   */
/* ------------------------------------------------------------------ */

const S1 = [30, 45, 60, 90, 120, 135, 150, 180];
const S2 = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];
const S3 = [10, 15, 20, 36, 40, 50, 72, 75, 80, 100, 105, 110, 130, 140, 160, 165, 170, 200, 252, 260];
const S4 = [405, 450, 480, 540, 570, 600, 630, 720, 750, 780, 840, 900];

export const degRadConvert: QuestionTemplate = {
  id: "u7.deg-rad.convert",
  skillId: "u7.deg-rad",
  title: "Convert between degrees and radians",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    if (difficulty === 5) {
      // Decimal conversions with a calculator.
      if (rng.chance(0.5)) {
        const deg = rng.int(20, 340);
        const value = (deg * PI) / 180;
        const dec = value.toFixed(3);
        return {
          prompt: `Convert $${degTexN(deg)}$ to radians. Round to the nearest thousandth.`,
          answer: { kind: "numeric", value, places: 3, display: `${dec}` },
          answerDisplay: `${dec}\\text{ rad}`,
          calculator: "required",
          inputHint: "A decimal number of radians",
          hints: [
            "To go from degrees to radians, multiply by $\\frac{\\pi}{180}$.",
            `Compute $${deg}\\cdot\\frac{\\pi}{180}$ with your calculator.`,
            "Keep the full calculator value until the end, then round to three decimal places.",
          ],
          solution: [
            { text: "Multiply the degree measure by $\\frac{\\pi}{180}$.", math: `${deg}^\\circ \\cdot \\frac{\\pi}{180}` },
            { text: "Evaluate on a calculator.", math: `${deg}\\cdot\\frac{\\pi}{180} = ${value.toFixed(5)}` },
            { text: "Round to three decimal places.", math: `\\approx ${dec}\\text{ rad}` },
          ],
          distractors: keepWrong(
            [
              { value: `${round((deg * 180) / PI, 3)}`, misconception: "degree-radian", feedback: "That uses the factor $\\frac{180}{\\pi}$ (radians to degrees). Going to radians, multiply by $\\frac{\\pi}{180}$." },
              { value: `${round(deg / 180, 3)}`, misconception: "degree-radian", feedback: "You left out $\\pi$: the factor is $\\frac{\\pi}{180}$, not $\\frac{1}{180}$." },
            ],
            value,
            2e-3,
          ),
          misconceptions: ["degree-radian", "rounding"],
          params: { dir: "toRadDec", deg },
        };
      }
      const k = rng.int(5, 55);
      const rad = k / 10;
      const value = (rad * 180) / PI;
      const dec = value.toFixed(1);
      return {
        prompt: `Convert $${rad}$ radians to degrees. Round to the nearest tenth of a degree.`,
        answer: { kind: "numeric", value, places: 1, display: `${dec}` },
        answerDisplay: `${dec}^\\circ`,
        calculator: "required",
        inputHint: "A decimal number of degrees",
        hints: [
          "To go from radians to degrees, multiply by $\\frac{180}{\\pi}$.",
          `Compute $${rad}\\cdot\\frac{180}{\\pi}$ with your calculator.`,
          "Round to one decimal place only at the very end.",
        ],
        solution: [
          { text: "Multiply the radian measure by $\\frac{180}{\\pi}$.", math: `${rad}\\cdot\\frac{180}{\\pi}` },
          { text: "Evaluate on a calculator.", math: `= ${value.toFixed(4)}^\\circ` },
          { text: "Round to the nearest tenth.", math: `\\approx ${dec}^\\circ` },
        ],
        distractors: keepWrong(
          [
            { value: `${round((rad * PI) / 180, 1)}`, misconception: "degree-radian", feedback: "That multiplies by $\\frac{\\pi}{180}$, which converts degrees to radians. Use $\\frac{180}{\\pi}$ instead." },
            { value: `${round(rad * 180, 1)}`, misconception: "degree-radian", feedback: "Radians to degrees uses $\\frac{180}{\\pi}$, so the $\\pi$ must be divided out." },
          ],
          value,
          0.06,
        ),
        misconceptions: ["degree-radian", "rounding"],
        params: { dir: "toDegDec", rad },
      };
    }

    const pool = difficulty === 1 ? S1 : difficulty === 2 ? S2 : difficulty === 3 ? S3 : S4;
    let deg = rng.pick(pool);
    if (difficulty === 4 && rng.chance(0.5)) deg = -deg;
    if (difficulty === 3 && rng.chance(0.25)) deg = -deg;
    const toRad = rng.chance(0.5);
    const f = radFrac(deg);
    const gcdTxt = `\\frac{${deg}\\pi}{180}`;
    if (toRad) {
      return {
        prompt: `Convert $${degTexN(deg)}$ to radians. Give the exact answer as a multiple of $\\pi$ in lowest terms.`,
        answer: piAnswer(f),
        answerDisplay: piTex(f),
        inputHint: "Type pi as pi, e.g. 5pi/6",
        hints: [
          "Degrees to radians: multiply by $\\frac{\\pi}{180}$.",
          `Write $${deg}\\cdot\\frac{\\pi}{180}$ as a fraction and cancel the common factor of $${deg}$ and $180$.`,
          `The fraction $\\frac{${Math.abs(deg)}}{180}$ reduces to $${f.d === 1 ? `${Math.abs(f.n)}` : `\\frac{${Math.abs(f.n)}}{${f.d}}`}$.`,
        ],
        solution: [
          { text: "A full turn is $360^\\circ = 2\\pi$ radians, so $180^\\circ = \\pi$ radians. Multiply by $\\frac{\\pi}{180}$.", math: `${deg}^\\circ \\cdot \\frac{\\pi}{180} = ${gcdTxt}` },
          { text: `Reduce the fraction: divide top and bottom by their GCF, $${gcdOf(deg, 180)}$.`, math: `= ${piTex(f)}` },
          { text: "Check: radians should contain $\\pi$ when the original angle was in degrees." },
        ],
        distractors: keepWrong(
          [
            { value: `${deg}*180/pi`, misconception: "degree-radian", feedback: "You used $\\frac{180}{\\pi}$, the factor for radians to degrees. Degrees to radians multiplies by $\\frac{\\pi}{180}$." },
            { value: `${f.toString()}`, misconception: "degree-radian", feedback: "Where did the $\\pi$ go? Multiply by $\\frac{\\pi}{180}$, not $\\frac{1}{180}$." },
            { value: `${deg}pi/18`, misconception: "arithmetic", feedback: "Check the denominator: the conversion factor is $\\frac{\\pi}{180}$." },
          ],
          piValue(f),
        ),
        misconceptions: ["degree-radian"],
        params: { dir: "toRad", deg },
      };
    }
    return {
      prompt: `Convert $${piTex(f)}$ radians to degrees.`,
      answer: { kind: "numeric", value: deg, exact: `${deg}`, display: `${deg}` },
      answerDisplay: degTexN(deg),
      inputHint: "A number of degrees",
      hints: [
        "Radians to degrees: multiply by $\\frac{180}{\\pi}$.",
        "The $\\pi$ in the angle cancels with the $\\pi$ in the conversion factor.",
        `Compute $${piTex(f)}\\cdot\\frac{180}{\\pi}$ — you are left with $${f.toTex()}\\cdot 180$.`,
      ],
      solution: [
        { text: "Multiply by $\\frac{180^\\circ}{\\pi}$.", math: `${piTex(f)}\\cdot\\frac{180^\\circ}{\\pi}` },
        { text: "The $\\pi$'s cancel, leaving the fraction times $180$.", math: `${f.toTex()}\\cdot 180^\\circ` },
        { text: "Simplify.", math: `= ${degTexN(deg)}` },
      ],
      distractors: keepWrong(
        [
          { value: `${piPlain(f)}*pi/180`, misconception: "degree-radian", feedback: "You multiplied by $\\frac{\\pi}{180}$. Starting from radians, use $\\frac{180}{\\pi}$ so the $\\pi$ cancels." },
          { value: `${deg}pi`, misconception: "degree-radian", feedback: "A degree measure should not contain $\\pi$. Cancel the $\\pi$ using $\\frac{180}{\\pi}$." },
        ],
        deg,
      ),
      misconceptions: ["degree-radian"],
      params: { dir: "toDeg", deg },
    };
  },
  verify(q) {
    const p = q.params as { dir: string; deg?: number; rad?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    if (p.dir === "toRad") return Math.abs(v * (180 / PI) - p.deg!) < 1e-9 ? [] : ["toRad value wrong"];
    if (p.dir === "toDeg") return Math.abs(v - p.deg!) < 1e-9 ? [] : ["toDeg value wrong"];
    if (p.dir === "toRadDec") return Math.abs(Math.round((v * 180) / PI) - p.deg!) < 1e-9 ? [] : ["toRadDec wrong"];
    return Math.abs((v * PI) / 180 - p.rad!) < 1e-9 ? [] : ["toDegDec wrong"];
  },
};

function gcdOf(a: number, b: number): number {
  a = Math.abs(a);
  while (b) [a, b] = [b, a % b];
  return a;
}

/* ------------------------------------------------------------------ */
/* u7.deg-rad.match                                                     */
/* ------------------------------------------------------------------ */

export const degRadMatch: QuestionTemplate = {
  id: "u7.deg-rad.match",
  skillId: "u7.deg-rad",
  title: "Match equivalent angle measures",
  difficulties: [1, 2, 3],
  formats: ["matching"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const pool = difficulty === 1 ? S1 : S2;
    const degs = rng.sample(pool, 4);
    const radToDeg = difficulty === 3;
    const extra = difficulty >= 2 ? rng.sample(pool.filter((d) => !degs.includes(d)), 1) : [];
    const leftVals = degs;
    const rightVals = [...degs, ...extra];
    const left: ChoiceOption[] = leftVals.map((d, i) => ({ id: `l${i}`, label: `$${radToDeg ? radTex(d) : degTexN(d)}$` }));
    const rightShuffled = rng.shuffle(rightVals);
    const right: ChoiceOption[] = rightShuffled.map((d, i) => ({ id: `r${i}`, label: `$${radToDeg ? degTexN(d) : radTex(d)}$` }));
    const pairs: Record<string, string> = {};
    leftVals.forEach((d, i) => {
      pairs[`l${i}`] = right[rightShuffled.indexOf(d)]!.id;
    });
    const what = radToDeg ? ["radian", "degree"] : ["degree", "radian"];
    const sorted = [...degs].sort((a, b) => a - b);
    return {
      prompt: `Match each angle measure in ${what[0]}s (${leftVals.map((d) => `$${radToDeg ? radTex(d) : degTexN(d)}$`).join(", ")}) with the equal measure in ${what[1]}s.${extra.length ? " One of the choices on the right has no match." : ""}`,
      answer: { kind: "match", left, right, pairs },
      answerDisplay: leftVals.map((d) => `${radToDeg ? radTex(d) : degTexN(d)} \\leftrightarrow ${radToDeg ? degTexN(d) : radTex(d)}`).join(",\\; "),
      hints: [
        "A half turn is $180^\\circ = \\pi$ radians. Use that to anchor each angle.",
        radToDeg ? "Multiply each radian measure by $\\frac{180}{\\pi}$." : "Multiply each degree measure by $\\frac{\\pi}{180}$ and reduce.",
      ],
      solution: leftVals.map((d) => ({
        text: radToDeg
          ? `$${radTex(d)}\\cdot\\frac{180^\\circ}{\\pi} = ${degTexN(d)}$.`
          : `$${degTexN(d)}\\cdot\\frac{\\pi}{180} = ${radTex(d)}$.`,
      })),
      misconceptions: ["degree-radian"],
      params: { degs: leftVals, radToDeg, sorted },
    };
  },
  verify(q) {
    if (q.answer.kind !== "match") return ["expected match"];
    const p = q.params as { degs: number[]; radToDeg: boolean };
    const problems: string[] = [];
    p.degs.forEach((d, i) => {
      const l = q.answer.kind === "match" && q.answer.left.find((o) => o.id === `l${i}`);
      const rid = q.answer.kind === "match" ? q.answer.pairs[`l${i}`] : undefined;
      const r = q.answer.kind === "match" && q.answer.right.find((o) => o.id === rid);
      if (!l || !r) return problems.push("missing pair");
      const expected = `$${p.radToDeg ? degTexN(d) : radTex(d)}$`;
      if (r.label !== expected) problems.push(`pair ${i}: ${r.label} != ${expected}`);
    });
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* u7.coterminal.principal                                              */
/* ------------------------------------------------------------------ */

export const coterminalPrincipal: QuestionTemplate = {
  id: "u7.coterminal.principal",
  skillId: "u7.coterminal",
  title: "Find a coterminal angle in a given range",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const unit: AngleUnit = difficulty >= 3 && (difficulty === 3 || rng.chance(0.5)) ? "rad" : "deg";
    // base angle in degrees in (0, 360), not 180
    const baseDegs = unit === "deg" ? [15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330, 345] : [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330];
    const base = rng.pick(baseDegs);
    let k: number;
    if (difficulty === 1) k = 1;
    else if (difficulty === 2) k = -rng.int(1, 3);
    else if (difficulty === 3) k = rng.pick([1, 2, -1, -2]);
    else k = rng.sign() * rng.int(3, 5);
    const theta = base + 360 * k; // degrees
    const intervalSym = difficulty === 5;
    let ansDeg = base;
    if (intervalSym && base > 180) ansDeg = base - 360;
    const R = unit === "deg" ? 360 : 360; // full rotation in degrees
    const t = angleTex(theta, unit);
    const range = intervalSym ? (unit === "deg" ? "$-180^\\circ < \\theta \\le 180^\\circ$" : "$-\\pi < \\theta \\le \\pi$") : unit === "deg" ? "$0^\\circ \\le \\theta < 360^\\circ$" : "$0 \\le \\theta < 2\\pi$";
    const turns = Math.abs(k);
    const dir = k > 0 ? "Subtract" : "Add";
    const rot = unit === "deg" ? "360^\\circ" : "2\\pi";
    const ansTex = angleTex(ansDeg, unit);
    const answer =
      unit === "deg"
        ? ({ kind: "numeric", value: ansDeg, exact: `${ansDeg}`, display: `${ansDeg}` } as const)
        : piAnswer(radFrac(ansDeg));
    const intermediate = unit === "deg" ? degTexN(base) : radTex(base);
    const cand = (d: number) => (unit === "deg" ? `${d}` : radFrac(d).isZero() ? "0" : radPlain(d));
    const val = (d: number) => (unit === "deg" ? d : piValue(radFrac(d)));
    const dists = keepWrong(
      [
        { value: cand(ansDeg + R), misconception: "arithmetic", feedback: "That differs from the correct answer by one full rotation — count how many rotations to remove." },
        { value: cand(R - ansDeg), misconception: "sign-error", feedback: "That is the angle measured the other way around the circle, not a coterminal angle." },
        { value: cand(ansDeg + R / 2), misconception: "arithmetic", feedback: "A full rotation is $360^\\circ$ ($2\\pi$ radians), not a half turn." },
      ],
      val(ansDeg),
    );
    return {
      prompt: `Find the angle $\\theta$ with ${range} that is coterminal with $${t}$.${unit === "rad" ? " Give an exact answer in radians." : ""}`,
      answer,
      answerDisplay: ansTex,
      inputHint: unit === "deg" ? "A number of degrees" : "Type pi as pi, e.g. 7pi/6",
      hints: [
        "Coterminal angles differ by whole rotations: $360^\\circ$ (or $2\\pi$) each.",
        `${dir} ${turns} rotation${turns === 1 ? "" : "s"} of $${rot}$ to bring the angle into the required range.`,
        `${dir === "Subtract" ? "Subtract" : "Add"} $${turns}\\cdot ${rot}$ ${turns > 0 ? "" : ""}and check the result lies in the range.`,
      ],
      solution: [
        { text: `One full rotation is $${rot}$. The given angle is ${k > 0 ? "more than" : "less than"} the target range, so ${dir.toLowerCase()} ${turns} rotation${turns === 1 ? "" : "s"}.`, math: `${t} ${k > 0 ? "-" : "+"} ${turns}\\cdot ${rot}` },
        { text: "Carry out the arithmetic.", math: `= ${intermediate}` },
        ...(intervalSym && base > 180
          ? [{ text: `Since $${intermediate}$ is outside the range, subtract one more rotation.`, math: `${intermediate} - ${rot} = ${ansTex}` }]
          : [{ text: "That angle is inside the required range, so it is the answer.", math: `\\theta = ${ansTex}` }]),
      ],
      distractors: dists,
      misconceptions: ["arithmetic", "degree-radian"],
      params: { unit, base, k, theta, ansDeg, intervalSym },
    };
  },
  verify(q) {
    const p = q.params as { theta: number; ansDeg: number; intervalSym: boolean };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const probs: string[] = [];
    const unitIsRad = Math.abs(q.answer.value) < 10 && p.theta !== 0 && q.prompt.includes("radians");
    const d = unitIsRad ? (q.answer.value * 180) / PI : q.answer.value;
    if (Math.abs(normDeg(p.theta) - normDeg(d)) > 1e-6) probs.push("not coterminal");
    const lo = p.intervalSym ? -180 : 0;
    const hi = p.intervalSym ? 180 : 360;
    if (!(d > lo - 1e-9 && d < hi + 1e-9) || (!p.intervalSym && d >= 360 - 1e-9) || (p.intervalSym && d <= -180 + 1e-9)) probs.push("out of range");
    return probs;
  },
};

/* ------------------------------------------------------------------ */
/* u7.reference-angles.find                                             */
/* ------------------------------------------------------------------ */

export const referenceFind: QuestionTemplate = {
  id: "u7.reference-angles.find",
  skillId: "u7.reference-angles",
  title: "Find the reference angle",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "fraction"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const nonAxis = (d: number) => normDeg(d) % 90 !== 0;
    let unit: AngleUnit = "deg";
    let outUnit: AngleUnit = "deg";
    let deg: number;
    if (difficulty === 1) {
      deg = rng.pick([120, 135, 150, 210, 225, 240, 300, 315, 330, 100, 160, 200, 250, 340, 110]);
    } else if (difficulty === 2) {
      unit = "rad";
      outUnit = "rad";
      deg = rng.pick([120, 135, 150, 210, 225, 240, 300, 315, 330, 105, 165, 195, 255, 285, 345]);
    } else if (difficulty === 3) {
      unit = "deg";
      outUnit = "deg";
      deg = rng.pick([-150, -120, -45, -210, -300, 405 + 90, 495, 570, 660, 750 + 105, -225, -330, 780 + 45]);
      if (!nonAxis(deg)) deg += 15;
    } else if (difficulty === 4) {
      unit = "rad";
      outUnit = "rad";
      deg = rng.pick([-150, -120, -45, -210, -300, 390 + 60, 480 + 30, 570, 660, 750 + 105, -225, -330, 420 + 135, 720 + 210]);
    } else {
      unit = "rad";
      outUnit = "deg";
      deg = rng.pick([-150, -120, -45, -210, -300, 570, 660, 480 + 30, 720 + 210, 1050, -420 - 30, -495]);
    }
    const norm = normDeg(deg);
    const ref = refDeg(deg);
    const quad = quadrantOf(deg);
    const t = angleTex(deg, unit);
    const refTex = outUnit === "deg" ? degTexN(ref) : radTex(ref);
    const fmt = (d: number) => (outUnit === "deg" ? `${d}` : d === 0 ? "0" : radPlain(d));
    const num = (d: number) => (outUnit === "deg" ? d : (d * PI) / 180);
    const answer = outUnit === "deg" ? ({ kind: "numeric", value: ref, exact: `${ref}`, display: `${ref}` } as const) : piAnswer(radFrac(ref));
    const normTex = angleTex(norm, unit);
    const formula = quad === 1 ? "\\theta" : quad === 2 ? `180^\\circ - \\theta` : quad === 3 ? `\\theta - 180^\\circ` : `360^\\circ - \\theta`;
    const formulaR = quad === 1 ? "\\theta" : quad === 2 ? `\\pi - \\theta` : quad === 3 ? `\\theta - \\pi` : `2\\pi - \\theta`;
    const nOut = angleTex(norm, outUnit);
    const halfT = outUnit === "deg" ? "180^\\circ" : "\\pi";
    const fullT = outUnit === "deg" ? "360^\\circ" : "2\\pi";
    const refCalc = quad === 2 ? `${halfT} - ${nOut}` : quad === 3 ? `${nOut} - ${halfT}` : `${fullT} - ${nOut}`;
    const dists = keepWrong(
      [
        { value: fmt(90 - ref), misconception: "concept-misread", feedback: "That is the complement. The reference angle is measured from the nearest part of the $x$-axis, not the $y$-axis." },
        { value: fmt(Math.abs(180 - norm)), misconception: "quadrant-sign", feedback: "Use the formula for the quadrant the terminal side is in: measure to the nearest part of the $x$-axis." },
        { value: fmt(norm), misconception: "arithmetic", feedback: "The reference angle is always acute (between $0$ and $90^\\circ$); you gave the coterminal angle itself." },
      ],
      num(ref),
    );
    return {
      prompt: `Find the reference angle for $\\theta = ${t}$.${outUnit === "deg" && unit === "rad" ? " Give the answer in degrees." : unit === "rad" ? " Give an exact answer in radians." : ""}`,
      answer,
      answerDisplay: refTex,
      inputHint: outUnit === "deg" ? "A number of degrees" : "Type pi as pi, e.g. pi/6",
      hints: [
        "The reference angle is the acute angle between the terminal side and the $x$-axis.",
        `First find the angle between $0$ and a full turn that is coterminal with $\\theta$, then decide which quadrant it is in.${difficulty >= 3 ? "" : ""}`,
        `The terminal side is in Quadrant ${["I", "II", "III", "IV"][quad - 1]}, where the reference angle is $${outUnit === "deg" ? formula : formulaR}$${unit === "rad" && outUnit === "deg" ? " (with $\\theta$ converted to degrees)" : ""}.`,
      ],
      solution: [
        ...(norm !== deg
          ? [{ text: `Find a coterminal angle in $[0, 360^\\circ)$ (or $[0, 2\\pi)$) by adding or subtracting full turns.`, math: `\\theta \\sim ${normTex}` }]
          : []),
        { text: `The terminal side lies in Quadrant ${["I", "II", "III", "IV"][quad - 1]}.`, math: `${normTex}` },
        ...(unit === "rad" && outUnit === "deg" ? [{ text: "Convert to degrees (multiply by $\\frac{180}{\\pi}$) so the answer comes out in degrees.", math: `${normTex} = ${degTexN(norm)}` }] : []),
        quad === 1
          ? { text: "In Quadrant I the reference angle is the angle itself.", math: `\\theta_{\\text{ref}} = ${refTex}` }
          : {
              text: `In Quadrant ${["I", "II", "III", "IV"][quad - 1]} measure the distance to the nearest part of the $x$-axis (${quad === 2 ? "subtract from a half turn" : quad === 3 ? "subtract a half turn" : "subtract from a full turn"}).`,
              math: `\\theta_{\\text{ref}} = ${refCalc} = ${refTex}`,
            },
      ],
      distractors: dists,
      misconceptions: ["quadrant-sign", "degree-radian"],
      params: { deg, unit, outUnit, ref },
    };
  },
  verify(q) {
    const p = q.params as { deg: number; ref: number; outUnit: AngleUnit };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    // independent: the reference angle is atan(|tan|) for non-axis angles.
    const r = (p.deg * PI) / 180;
    const refRad = Math.atan(Math.abs(Math.tan(r)));
    const want = p.outUnit === "deg" ? (refRad * 180) / PI : refRad;
    return Math.abs(want - q.answer.value) < 1e-7 ? [] : [`reference angle ${q.answer.value} != ${want}`];
  },
};

/* ------------------------------------------------------------------ */
/* u7.quadrant-signs.*                                                  */
/* ------------------------------------------------------------------ */

const QSIGN: Record<1 | 2 | 3 | 4, { sin: number; cos: number; tan: number }> = {
  1: { sin: 1, cos: 1, tan: 1 },
  2: { sin: 1, cos: -1, tan: -1 },
  3: { sin: -1, cos: -1, tan: 1 },
  4: { sin: -1, cos: 1, tan: -1 },
};
const ROMAN = ["I", "II", "III", "IV"];

function signOf(fn: TrigFn, q: 1 | 2 | 3 | 4): number {
  const base = fn === "csc" ? "sin" : fn === "sec" ? "cos" : fn === "cot" ? "tan" : fn;
  return QSIGN[q][base];
}

export const quadrantWhich: QuestionTemplate = {
  id: "u7.quadrant-signs.which-quadrant",
  skillId: "u7.quadrant-signs",
  title: "Locate the quadrant from signs",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 40,
  generate({ rng, difficulty }) {
    const q = rng.pick([1, 2, 3, 4]) as 1 | 2 | 3 | 4;
    const pairs: [TrigFn, TrigFn][] =
      difficulty === 1
        ? [["sin", "cos"]]
        : difficulty === 2
          ? [["sin", "cos"], ["sin", "tan"], ["cos", "tan"]]
          : difficulty === 3
            ? [["sin", "tan"], ["cos", "tan"], ["csc", "cos"], ["sec", "sin"], ["cot", "sin"]]
            : [["csc", "sec"], ["cot", "csc"], ["cot", "sec"], ["tan", "csc"], ["sec", "tan"]];
    let [f1, f2] = rng.pick(pairs);
    if (rng.chance(0.5)) [f1, f2] = [f2, f1];
    const s1 = signOf(f1, q);
    const s2 = signOf(f2, q);
    const v = rng.pick(["\\theta", "\\alpha", "\\beta"]);
    const cond = (f: TrigFn, s: number) => `$${fnTex(f)}\\,${v} ${s > 0 ? ">" : "<"} 0$`;
    const describe = (qq: 1 | 2 | 3 | 4) => {
      const sg = (f: TrigFn) => (signOf(f, qq) > 0 ? "positive" : "negative");
      return `In Quadrant ${ROMAN[qq - 1]}, $${fnTex(f1)}\\,${v}$ is ${sg(f1)} and $${fnTex(f2)}\\,${v}$ is ${sg(f2)}.`;
    };
    const wrongs = ([1, 2, 3, 4] as const)
      .filter((x) => x !== q)
      .map((x) => ({ label: `Quadrant ${ROMAN[x - 1]}`, misconception: "quadrant-sign" as const, feedback: describe(x) }));
    const answer = choiceSpec(rng, `Quadrant ${ROMAN[q - 1]}`, wrongs);
    const reciprocalNote = [f1, f2].some((f) => ["csc", "sec", "cot"].includes(f)) ? " A reciprocal function has the same sign as the original." : "";
    return {
      prompt: `An angle ${"$" + v + "$"} is in standard position with ${cond(f1, s1)} and ${cond(f2, s2)}. In which quadrant does its terminal side lie?`,
      answer,
      answerDisplay: `\\text{Quadrant ${ROMAN[q - 1]}}`,
      hints: [
        "On the unit circle, $\\cos\\theta$ is the $x$-coordinate and $\\sin\\theta$ is the $y$-coordinate." + reciprocalNote,
        "Rewrite each condition as a sign for $x$ and $y$, then ask which quadrant has that combination.",
        `${describe(q)}`,
      ],
      solution: [
        { text: `Translate each condition into signs of $x=\\cos${v}$ and $y=\\sin${v}$.${reciprocalNote}` },
        { text: "Quadrant I is $(+,+)$, II is $(-,+)$, III is $(-,-)$, IV is $(+,-)$ for $(x, y)$. Tangent is $y/x$, so it is positive in I and III." },
        { text: describe(q), math: `\\text{Quadrant ${ROMAN[q - 1]}}` },
      ],
      misconceptions: ["quadrant-sign"],
      params: { q, f1, f2, s1, s2 },
    };
  },
  verify(q) {
    const p = q.params as { q: 1 | 2 | 3 | 4; f1: TrigFn; f2: TrigFn; s1: number; s2: number };
    // Independent check: evaluate the signs at the quadrant's mid-angle, and confirm no other quadrant matches.
    const mids = [45, 135, 225, 315];
    const num = (f: TrigFn, deg: number) => {
      const r = (deg * PI) / 180;
      const base = { sin: Math.sin(r), cos: Math.cos(r), tan: Math.tan(r) };
      return f === "csc" ? 1 / base.sin : f === "sec" ? 1 / base.cos : f === "cot" ? 1 / base.tan : base[f];
    };
    const matches = [1, 2, 3, 4].filter((i) => Math.sign(num(p.f1, mids[i - 1]!)) === p.s1 && Math.sign(num(p.f2, mids[i - 1]!)) === p.s2);
    if (matches.length !== 1 || matches[0] !== p.q) return [`conditions match quadrants ${matches.join(",")} not ${p.q}`];
    if (q.answer.kind !== "choice") return ["not choice"];
    const label = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)?.label;
    return label === `Quadrant ${ROMAN[p.q - 1]}` ? [] : ["wrong correct option"];
  },
};

export const quadrantSelect: QuestionTemplate = {
  id: "u7.quadrant-signs.select-signs",
  skillId: "u7.quadrant-signs",
  title: "Signs of trig functions at a given angle",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    let deg: number;
    let unit: AngleUnit = "deg";
    if (difficulty === 2) deg = rng.pick([100, 130, 160, 200, 215, 250, 290, 310, 340, 135, 225, 315]);
    else if (difficulty === 3) {
      unit = "rad";
      deg = rng.pick([120, 135, 150, 210, 225, 240, 300, 315, 330, 105, 195]);
    } else if (difficulty === 4) deg = rng.pick([-40, -100, -160, -200, -250, 400 + 60, 500, 560, 650, -300 - 45]);
    else {
      unit = "rad";
      deg = rng.pick([-30, -135, -210, -300, 390 + 90 + 15, 480 + 75, 570, 660, 750 + 105, 840 + 30]);
    }
    if (quadrantOf(deg) === 1) deg += 90; // Quadrant I would make every function positive
    const qd = quadrantOf(deg);
    const fns: TrigFn[] = difficulty >= 4 ? ["sin", "cos", "tan", "csc", "sec", "cot"] : ["sin", "cos", "tan"];
    const negative = rng.chance(0.5);
    const want = negative ? -1 : 1;
    const correctFns = fns.filter((f) => signOf(f, qd) === want);
    const ids = ["a", "b", "c", "d", "e", "f"];
    const options = fns.map((f, i) => ({
      id: ids[i]!,
      label: `$${fnTex(f)}\\,\\theta$`,
      misconception: "quadrant-sign" as const,
      feedback: `$${fnTex(f)}\\,\\theta$ is ${signOf(f, qd) > 0 ? "positive" : "negative"} in Quadrant ${ROMAN[qd - 1]}.`,
    }));
    const t = angleTex(deg, unit);
    const correct = correctFns.map((f) => ids[fns.indexOf(f)]!);
    return {
      prompt: `Let $\\theta = ${t}$. Select **all** of the following that are ${negative ? "negative" : "positive"}.`,
      answer: { kind: "multi", options, correct },
      answerDisplay: correctFns.map((f) => `${fnTex(f)}\\,\\theta`).join(",\\; "),
      hints: [
        "Find which quadrant the terminal side of $\\theta$ is in. Add or subtract full turns first if needed.",
        "In Quadrant II only sine (and cosecant) are positive; in III only tangent (and cotangent); in IV only cosine (and secant).",
      ],
      solution: [
        { text: normDeg(deg) === deg ? `Locate the terminal side: $${t}$ is in Quadrant ${ROMAN[qd - 1]}.` : `Locate the terminal side: $${t}$ is coterminal with $${angleTex(normDeg(deg), unit)}$, which is in Quadrant ${ROMAN[qd - 1]}.` },
        { text: `Quadrant ${ROMAN[qd - 1]}: $\\sin\\theta$ is ${signOf("sin", qd) > 0 ? "positive" : "negative"}, $\\cos\\theta$ is ${signOf("cos", qd) > 0 ? "positive" : "negative"}, $\\tan\\theta$ is ${signOf("tan", qd) > 0 ? "positive" : "negative"}.${difficulty >= 4 ? " Each reciprocal function has the same sign as its partner." : ""}` },
        { text: `The ${negative ? "negative" : "positive"} ones are ${correctFns.map((f) => `$${fnTex(f)}\\,\\theta$`).join(", ")}.` },
      ],
      misconceptions: ["quadrant-sign"],
      params: { deg, unit, negative, fns, correct },
    };
  },
  verify(q) {
    const p = q.params as { deg: number; negative: boolean; fns: TrigFn[]; correct: string[] };
    const r = (p.deg * PI) / 180;
    const val = (f: TrigFn) => {
      const b = { sin: Math.sin(r), cos: Math.cos(r), tan: Math.tan(r) };
      return f === "csc" ? 1 / b.sin : f === "sec" ? 1 / b.cos : f === "cot" ? 1 / b.tan : b[f];
    };
    const ids = ["a", "b", "c", "d", "e", "f"];
    const want = p.fns.filter((f) => (p.negative ? val(f) < 0 : val(f) > 0)).map((f) => ids[p.fns.indexOf(f)]);
    return JSON.stringify(want) === JSON.stringify(p.correct) ? [] : [`expected ${want} got ${p.correct}`];
  },
};

export const ANGLE_TEMPLATES: QuestionTemplate[] = [degRadConvert, degRadMatch, coterminalPrincipal, referenceFind, quadrantWhich, quadrantSelect];

// keep imports referenced
