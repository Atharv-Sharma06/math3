import { frac } from "@/lib/math/frac";
import { radicalPlain, radicalTex } from "@/lib/math/tex";
import type { ChoiceOption, Diagram, QuestionTemplate } from "../../types";
import { Distractors, LENGTH_UNITS, approxEq, isPerfectSquare, numExact, pickTriple, triples } from "./shared";

/* ------------------------------------------------------------------ */

type SMode = "cone-l" | "cone-h" | "pyr-l" | "pyr-h" | "cone-rad" | "pyr-rad" | "edge-l" | "edge-h";

/** Exact numeric spec for sqrt(n), simplified. */
function sqrtSpec(n: number) {
  const perfect = isPerfectSquare(n);
  return {
    kind: "numeric" as const,
    value: Math.sqrt(n),
    exact: radicalPlain(1, n),
    display: radicalTex(1, n),
    requireExact: !perfect,
    form: "simplified-radical" as const,
  };
}

/** Square pyramids with integer height, lateral edge and base edge: e^2 = h^2 + 2t^2 (s = 2t). */
function edgeTriples(): { h: number; t: number; e: number }[] {
  const out: { h: number; t: number; e: number }[] = [];
  for (let h = 3; h <= 24; h++) for (let t = 2; t <= 14; t++) {
    const e2 = h * h + 2 * t * t;
    const e = Math.round(Math.sqrt(e2));
    if (e * e === e2) out.push({ h, t, e });
  }
  return out;
}
const EDGE_TRIPLES = edgeTriples();

export const slantHeight: QuestionTemplate = {
  id: "u4.slant-height.solve",
  skillId: "u4.slant-height",
  title: "Find a slant height (or the height)",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "geometry", "radical"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const modes: Record<number, SMode[]> = {
      1: ["cone-l"],
      2: ["pyr-l", "cone-h"],
      3: ["pyr-h", "cone-rad"],
      4: ["pyr-rad", "edge-l"],
      5: ["edge-h", "pyr-rad"],
    };
    const mode = rng.pick(modes[difficulty]!);
    const P = (v: number) => `${v} ${unit}`;
    let prompt = "";
    let diagram: Diagram | undefined;
    let answer;
    let answerDisplay = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let value = 0;
    const params: Record<string, number | string> = { mode };
    const D = (ans: number) => new Distractors(ans, 1e-6);
    let dis: Distractors;

    if (mode === "cone-l") {
      const [r, h, l] = pickTriple(rng, 5, 25);
      prompt = `A right circular cone has radius ${P(r)} and height ${P(h)}. Find its slant height $\\ell$. (For a cone, $\\ell^2 = r^2 + h^2$.)`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), h: P(h), l: "?" } };
      value = l;
      answer = numExact(frac(l));
      answerDisplay = `${l}\\text{ ${unit}}`;
      dis = D(l).exact(r + h, "arithmetic", "You added the two legs. The Pythagorean theorem adds their SQUARES, then takes a square root.").exact(r * r + h * h, "arithmetic", `That is $\\ell^2$; take the square root.`).sqrt(Math.abs(h * h - r * r), "slant-vs-height", "You subtracted. The slant height is the HYPOTENUSE, so add the squares of the legs.");
      hints = ["Picture the right triangle inside the cone: legs $r$ and $h$, hypotenuse $\\ell$.", "$\\ell^2 = r^2 + h^2$.", `$\\ell^2 = ${r}^2 + ${h}^2 = ${r * r + h * h}$.`];
      solution = [
        { text: "The radius, the height and the slant height form a right triangle; the slant height is the hypotenuse.", math: "\\ell^2 = r^2 + h^2" },
        { text: "Substitute.", math: `\\ell^2 = ${r}^2 + ${h}^2 = ${r * r} + ${h * h} = ${r * r + h * h}` },
        { text: "Take the square root.", math: `\\ell = ${l}\\text{ ${unit}}` },
      ];
      Object.assign(params, { r, h, l });
    } else if (mode === "cone-h") {
      const [r, h, l] = pickTriple(rng, 5, 30);
      prompt = `A right circular cone has radius ${P(r)} and slant height ${P(l)}. Find its height $h$ (the perpendicular distance from the apex to the base).`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), h: "?", l: P(l) } };
      value = h;
      answer = numExact(frac(h));
      answerDisplay = `${h}\\text{ ${unit}}`;
      dis = D(h).sqrt(l * l + r * r, "slant-vs-height", "The slant height is the hypotenuse, so it is the longest side. Subtract: $h^2 = \\ell^2 - r^2$.").exact(l - r, "arithmetic", "You subtracted the lengths. Subtract the SQUARES, then take a square root.").exact(l * l - r * r, "arithmetic", "That is $h^2$; take the square root.");
      hints = ["Use the right triangle inside the cone: the slant height is the hypotenuse.", "$h^2 = \\ell^2 - r^2$.", `$h^2 = ${l}^2 - ${r}^2 = ${l * l - r * r}$.`];
      solution = [
        { text: "The slant height is the hypotenuse of the right triangle with legs $r$ and $h$.", math: "r^2 + h^2 = \\ell^2" },
        { text: "Solve for $h$.", math: `h^2 = ${l}^2 - ${r}^2 = ${l * l} - ${r * r} = ${l * l - r * r}` },
        { text: "Take the square root.", math: `h = ${h}\\text{ ${unit}}` },
      ];
      Object.assign(params, { r, h, l });
    } else if (mode === "pyr-l") {
      const [a, h, l] = pickTriple(rng, 5, 30);
      const s = 2 * a;
      prompt = `A regular square pyramid has a base edge of ${P(s)} and a height of ${P(h)}. Find its slant height $\\ell$ (the height of a triangular face). For this pyramid, $\\ell^2 = h^2 + \\left(\\frac{s}{2}\\right)^2$.`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), h: P(h), l: "?" } };
      value = l;
      answer = numExact(frac(l));
      answerDisplay = `${l}\\text{ ${unit}}`;
      dis = D(l).sqrt(h * h + s * s, "slant-vs-height", "You used the FULL base edge. The right triangle's base leg is HALF the edge, $s/2$.").exact(h + a, "arithmetic", "Do not add the legs: use $\\ell^2 = h^2 + (s/2)^2$.").sqrt(Math.abs(h * h - a * a), "slant-vs-height", "The slant height is the hypotenuse: ADD the squares.");
      hints = ["Draw the right triangle from the apex straight down to the center of the base, then out to the middle of one base edge.", `The horizontal leg is half the base edge: $${s} \\div 2 = ${a}$.`, `$\\ell^2 = ${h}^2 + ${a}^2$.`];
      solution = [
        { text: "The height, half the base edge and the slant height form a right triangle.", math: "\\ell^2 = h^2 + \\left(\\tfrac{s}{2}\\right)^2" },
        { text: `Half the base edge is $${s}/2 = ${a}$.`, math: `\\ell^2 = ${h}^2 + ${a}^2 = ${h * h} + ${a * a} = ${h * h + a * a}` },
        { text: "Take the square root.", math: `\\ell = ${l}\\text{ ${unit}}` },
      ];
      Object.assign(params, { s, h, l });
    } else if (mode === "pyr-h") {
      const [a, h, l] = pickTriple(rng, 5, 45);
      const s = 2 * a;
      prompt = `A regular square pyramid has a base edge of ${P(s)} and a slant height of ${P(l)}. Find its height $h$ (the perpendicular distance from the apex to the base).`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), h: "?", l: P(l) } };
      value = h;
      answer = numExact(frac(h));
      answerDisplay = `${h}\\text{ ${unit}}`;
      dis = D(h).sqrt(l * l - s * s, "slant-vs-height", "You used the FULL base edge. The base leg of the right triangle is half the edge.").exact(l - a, "arithmetic", "Subtract the SQUARES then take a square root; do not subtract the lengths.").sqrt(l * l + a * a, "slant-vs-height", "The slant height is the hypotenuse (longest side). Subtract: $h^2 = \\ell^2 - (s/2)^2$.");
      hints = ["The slant height is the hypotenuse of the right triangle containing $h$.", `The other leg is half the base edge: $${s} \\div 2 = ${a}$.`, `$h^2 = ${l}^2 - ${a}^2 = ${l * l - a * a}$.`];
      solution = [
        { text: "Height, half the base edge and slant height form a right triangle.", math: "h^2 + \\left(\\tfrac{s}{2}\\right)^2 = \\ell^2" },
        { text: `Half the base edge is $${a}$. Solve for $h$.`, math: `h^2 = ${l}^2 - ${a}^2 = ${l * l - a * a}` },
        { text: "Take the square root.", math: `h = ${h}\\text{ ${unit}}` },
      ];
      Object.assign(params, { s, h, l });
    } else if (mode === "cone-rad") {
      let r = rng.int(2, 9);
      let h = rng.int(2, 10);
      while (isPerfectSquare(r * r + h * h) || simpleOutside(r * r + h * h) === 1 && rng.chance(0.4)) {
        r = rng.int(2, 9);
        h = rng.int(2, 10);
      }
      const n = r * r + h * h;
      prompt = `A right circular cone has radius ${P(r)} and height ${P(h)}. Find its slant height $\\ell$ as an exact value in simplest radical form.`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), h: P(h), l: "?" } };
      value = Math.sqrt(n);
      answer = sqrtSpec(n);
      answerDisplay = `${radicalTex(1, n)}\\text{ ${unit}}`;
      dis = D(value).exact(r + h, "arithmetic", "You added the legs. Use $\\ell^2 = r^2 + h^2$ and take the square root.").exact(n, "arithmetic", "That is $\\ell^2$. Take the square root (and simplify).").sqrt(Math.abs(h * h - r * r), "slant-vs-height", "The slant height is the hypotenuse: add the squares.");
      hints = ["$\\ell^2 = r^2 + h^2$.", `$\\ell^2 = ${r * r} + ${h * h} = ${n}$.`, `Simplify $\\sqrt{${n}}$: look for a perfect-square factor.`];
      solution = [
        { text: "Use the right triangle with legs $r$, $h$ and hypotenuse $\\ell$.", math: `\\ell^2 = ${r}^2 + ${h}^2 = ${n}` },
        { text: "Take the square root and simplify the radical.", math: `\\ell = \\sqrt{${n}} = ${radicalTex(1, n)}\\text{ ${unit}}` },
      ];
      Object.assign(params, { r, h, n });
    } else if (mode === "pyr-rad") {
      let s = 2 * rng.int(2, 8);
      let h = rng.int(3, 12);
      while (isPerfectSquare(h * h + (s / 2) ** 2)) {
        s = 2 * rng.int(2, 8);
        h = rng.int(3, 12);
      }
      const a = s / 2;
      const n = h * h + a * a;
      prompt = `A regular square pyramid has a base edge of ${P(s)} and a height of ${P(h)}. Find its slant height $\\ell$ as an exact value in simplest radical form.`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), h: P(h), l: "?" } };
      value = Math.sqrt(n);
      answer = sqrtSpec(n);
      answerDisplay = `${radicalTex(1, n)}\\text{ ${unit}}`;
      dis = D(value).sqrt(h * h + s * s, "slant-vs-height", "You used the FULL base edge. The right triangle uses half of it.").exact(h + a, "arithmetic", "Use the Pythagorean theorem, not addition of the legs.").exact(n, "arithmetic", "That is $\\ell^2$; take the square root.");
      hints = ["The base leg of the right triangle is half the base edge.", `$\\ell^2 = h^2 + (s/2)^2 = ${h}^2 + ${a}^2$.`, `$\\ell^2 = ${n}$; simplify $\\sqrt{${n}}$.`];
      solution = [
        { text: `Half the base edge is $${s}/2 = ${a}$.`, math: `\\ell^2 = ${h}^2 + ${a}^2 = ${h * h} + ${a * a} = ${n}` },
        { text: "Take the square root and simplify.", math: `\\ell = \\sqrt{${n}} = ${radicalTex(1, n)}\\text{ ${unit}}` },
      ];
      Object.assign(params, { s, h, n });
    } else if (mode === "edge-l") {
      // regular square pyramid: lateral edge e and base edge s; l^2 = e^2 - (s/2)^2 with (a, l, e) a triple
      const [a, l, e] = pickTriple(rng, 5, 30);
      const s = 2 * a;
      prompt = `A regular square pyramid has a base edge of ${P(s)} and lateral edges (from the apex to each base corner) of ${P(e)}. Find the slant height $\\ell$ of a triangular face. (Each triangular face is isosceles; $\\ell$ is its altitude to the base edge.)`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), e: P(e), l: "?" } };
      value = l;
      answer = numExact(frac(l));
      answerDisplay = `${l}\\text{ ${unit}}`;
      dis = D(l).exact(e, "slant-vs-height", "The lateral EDGE runs to a corner; the slant height runs to the MIDDLE of a base edge, so it is shorter.").sqrt(e * e - s * s, "slant-vs-height", "Use HALF the base edge in the right triangle $e^2 = \\ell^2 + (s/2)^2$.").exact(e - a, "arithmetic", "Subtract squares and take a square root; do not subtract lengths.");
      hints = ["Look at one triangular face: it is isosceles with two sides $e$ and base $s$.", "The altitude $\\ell$ of the face splits the base in half, giving a right triangle with hypotenuse $e$.", `$\\ell^2 + ${a}^2 = ${e}^2$.`];
      solution = [
        { text: "The altitude of the isosceles face bisects the base, giving a right triangle with legs $\\ell$ and $s/2$ and hypotenuse $e$.", math: "\\ell^2 + \\left(\\tfrac{s}{2}\\right)^2 = e^2" },
        { text: `Half the base edge is $${a}$.`, math: `\\ell^2 = ${e}^2 - ${a}^2 = ${e * e} - ${a * a} = ${l * l}` },
        { text: "Take the square root.", math: `\\ell = ${l}\\text{ ${unit}}` },
      ];
      Object.assign(params, { s, e, l });
    } else {
      // edge-h: height from lateral edge and base edge (half-diagonal)
      const t = rng.pick(EDGE_TRIPLES.filter((x) => x.h >= 4));
      const { h, t: tt, e } = t;
      const s = 2 * tt;
      prompt = `A regular square pyramid has a base edge of ${P(s)} and lateral edges (from the apex to each base corner) of ${P(e)}. Find the height $h$ of the pyramid. (Hint: the foot of the height is the center of the base, which is half a diagonal from each corner.)`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), e: P(e), h: "?" } };
      value = h;
      answer = numExact(frac(h));
      answerDisplay = `${h}\\text{ ${unit}}`;
      dis = D(h)
        .sqrt(e * e - tt * tt, "slant-vs-height", "You used half the base EDGE, but the lateral edge ends at a corner, so the base leg is half the DIAGONAL.")
        .sqrt(e * e - s * s, "slant-vs-height", "You used the full base edge. The base leg is half the diagonal, $\\frac{s\\sqrt{2}}{2}$.")
        .exact(e - tt, "arithmetic", "Subtract squares, not lengths.");
      hints = ["Find the right triangle: apex, center of the base, and one base corner.", `Half the diagonal of a square with side $s$ is $\\frac{s\\sqrt{2}}{2}$. Here $\\left(\\frac{${s}\\sqrt{2}}{2}\\right)^2 = ${2 * tt * tt}$.`, `$h^2 = ${e}^2 - ${2 * tt * tt} = ${h * h}$.`];
      solution = [
        { text: "The distance from the center of the base to a corner is half the diagonal.", math: `\\text{half-diagonal}^2 = \\left(\\tfrac{${s}\\sqrt{2}}{2}\\right)^2 = ${2 * tt * tt}` },
        { text: "The height, the half-diagonal and the lateral edge form a right triangle (the lateral edge is the hypotenuse).", math: `h^2 = ${e}^2 - ${2 * tt * tt} = ${e * e} - ${2 * tt * tt} = ${h * h}` },
        { text: "Take the square root.", math: `h = ${h}\\text{ ${unit}}` },
      ];
      Object.assign(params, { s, e, h });
    }
    return {
      prompt,
      diagram,
      answer: answer!,
      answerDisplay,
      hints,
      solution,
      distractors: dis!.list(),
      misconceptions: ["slant-vs-height", "arithmetic"],
      inputHint: mode === "cone-rad" || mode === "pyr-rad" ? "Exact form, like 3sqrt(5)" : "A number",
      params: { ...params, value },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const m = p.mode as SMode;
    let want = NaN;
    if (m === "cone-l") want = Math.hypot(Number(p.r), Number(p.h));
    else if (m === "cone-h") want = Math.sqrt(Number(p.l) ** 2 - Number(p.r) ** 2);
    else if (m === "pyr-l") want = Math.hypot(Number(p.h), Number(p.s) / 2);
    else if (m === "pyr-h") want = Math.sqrt(Number(p.l) ** 2 - (Number(p.s) / 2) ** 2);
    else if (m === "cone-rad") want = Math.hypot(Number(p.r), Number(p.h));
    else if (m === "pyr-rad") want = Math.hypot(Number(p.h), Number(p.s) / 2);
    else if (m === "edge-l") want = Math.sqrt(Number(p.e) ** 2 - (Number(p.s) / 2) ** 2);
    else want = Math.sqrt(Number(p.e) ** 2 - Number(p.s) ** 2 / 2);
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

function simpleOutside(n: number): number {
  let out = 1;
  let rest = n;
  for (let f = 2; f * f <= rest; f++) while (rest % (f * f) === 0) {
    rest /= f * f;
    out *= f;
  }
  return out;
}

/* ------------------------------------------------------------------ */

export const slantSetup: QuestionTemplate = {
  id: "u4.slant-height.setup",
  skillId: "u4.slant-height",
  title: "Choose the right triangle for the slant height",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "geometry"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    type Case = "cone" | "pyramid" | "cone-d" | "edge";
    const c: Case = difficulty === 1 ? "cone" : difficulty === 2 ? "pyramid" : rng.pick<Case>(["cone-d", "edge"]);
    let prompt = "";
    let diagram: Diagram;
    let correct = "";
    let extraWrong: { tex: string; m: ChoiceOption["misconception"]; f: string }[] = [];
    let explain = "";
    if (c === "cone") {
      const r = rng.int(3, 12);
      const h = rng.int(r + 1, 20);
      prompt = `A right cone has radius ${r} ${unit} and height ${h} ${unit}. Which equation gives its slant height $\\ell$?`;
      diagram = { type: "solid", solid: "cone", labels: { r: `${r} ${unit}`, h: `${h} ${unit}`, l: "\\ell" } };
      correct = `\\ell^2 = ${r}^2 + ${h}^2`;
      extraWrong = [
        { tex: `\\ell = ${r} + ${h}`, m: "arithmetic", f: "Lengths of the legs are not simply added; use the Pythagorean theorem." },
        { tex: `\\ell^2 = ${h}^2 - ${r}^2`, m: "slant-vs-height", f: "The slant height is the hypotenuse, so the squares are ADDED." },
        { tex: `\\ell^2 = ${2 * r}^2 + ${h}^2`, m: "radius-diameter", f: "The leg along the base is the RADIUS (given), not twice the radius." },
      ];
      explain = "The cone's radius and height are the legs of a right triangle and the slant height is the hypotenuse.";
    } else if (c === "pyramid") {
      const s = 2 * rng.int(3, 12);
      const h = rng.int(4, 20);
      prompt = `A regular square pyramid has base edge ${s} ${unit} and height ${h} ${unit}. Which equation gives the slant height $\\ell$ of a triangular face?`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: `${s} ${unit}`, h: `${h} ${unit}`, l: "\\ell" } };
      correct = `\\ell^2 = ${h}^2 + ${s / 2}^2`;
      extraWrong = [
        { tex: `\\ell^2 = ${h}^2 + ${s}^2`, m: "slant-vs-height", f: "The base leg is HALF the base edge (the apex sits over the center)." },
        { tex: `\\ell^2 = ${h}^2 - ${s / 2}^2`, m: "slant-vs-height", f: "The slant height is the hypotenuse: add the squares." },
        { tex: `\\ell = ${h} + ${s / 2}`, m: "arithmetic", f: "Do not add the legs; use the Pythagorean theorem." },
      ];
      explain = "The height, half of the base edge, and the slant height form a right triangle with the slant height as the hypotenuse.";
    } else if (c === "cone-d") {
      const d = 2 * rng.int(3, 12);
      const h = rng.int(5, 20);
      prompt = `A cone has a base DIAMETER of ${d} ${unit} and height ${h} ${unit}. Which equation gives its slant height $\\ell$?`;
      diagram = { type: "solid", solid: "cone", labels: { d: `${d} ${unit}`, h: `${h} ${unit}`, l: "\\ell" } };
      correct = `\\ell^2 = ${d / 2}^2 + ${h}^2`;
      extraWrong = [
        { tex: `\\ell^2 = ${d}^2 + ${h}^2`, m: "radius-diameter", f: "The leg along the base is the RADIUS, half of the diameter." },
        { tex: `\\ell^2 = ${h}^2 - ${d / 2}^2`, m: "slant-vs-height", f: "The slant height is the hypotenuse: add the squares." },
        { tex: `\\ell = ${d / 2} + ${h}`, m: "arithmetic", f: "Do not add the legs; use the Pythagorean theorem." },
      ];
      explain = "Halve the diameter to get the radius; then radius and height are the legs.";
    } else {
      const s = 2 * rng.int(3, 10);
      const e = rng.int(s, s + 12);
      prompt = `A regular square pyramid has base edge ${s} ${unit} and lateral edges (apex to corner) of ${e} ${unit}. Which equation gives the slant height $\\ell$ of a triangular face?`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: `${s} ${unit}`, e: `${e} ${unit}`, l: "\\ell" } };
      correct = `\\ell^2 + ${s / 2}^2 = ${e}^2`;
      extraWrong = [
        { tex: `\\ell^2 + ${s}^2 = ${e}^2`, m: "slant-vs-height", f: "The altitude of the face splits the base in half: use $s/2$." },
        { tex: `\\ell^2 = ${e}^2 + ${s / 2}^2`, m: "slant-vs-height", f: "The lateral edge is the hypotenuse here, so $\\ell^2$ is a LEG squared, not a sum." },
        { tex: `\\ell = ${e}`, m: "slant-vs-height", f: "The lateral edge goes to a corner. The slant height goes to the midpoint of a base edge, so it is shorter." },
      ];
      explain = "The altitude of an isosceles face bisects the base. The lateral edge is the hypotenuse of the right triangle.";
    }
    const tex = [correct, ...extraWrong.map((w) => w.tex)];
    const order = rng.shuffle(tex.map((t, i) => i));
    const options: ChoiceOption[] = order.map((i, k) => ({
      id: `o${k}`,
      label: `$${tex[i]}$`,
      misconception: i === 0 ? undefined : extraWrong[i - 1]!.m,
      feedback: i === 0 ? undefined : extraWrong[i - 1]!.f,
    }));
    const cid = options[order.indexOf(0)]!.id;
    return {
      prompt,
      diagram,
      answer: { kind: "choice", options, correct: cid, display: correct },
      answerDisplay: correct,
      hints: ["Find the right triangle hidden in the solid and decide which side is the hypotenuse.", explain, "The hypotenuse is always the side opposite the right angle (the longest side)."],
      solution: [{ text: explain }, { text: "Write the Pythagorean theorem for that triangle.", math: correct }],
      misconceptions: ["slant-vs-height", "radius-diameter"],
      params: { c },
    };
  },
};

/* ------------------------------------------------------------------ */

export const slantMatch: QuestionTemplate = {
  id: "u4.slant-height.match",
  skillId: "u4.slant-height",
  title: "Match each solid to its slant height",
  difficulties: [2, 3, 4],
  formats: ["matching", "geometry"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const pool = triples(40);
    const picked: { t: [number, number, number]; kind: "cone" | "pyr" | "cone-d" | "edge" }[] = [];
    const usedL = new Set<number>();
    const kinds: ("cone" | "pyr" | "cone-d" | "edge")[] = difficulty === 2 ? ["cone", "pyr", "cone-d"] : ["cone", "pyr", "cone-d", "edge"];
    for (const kind of kinds) {
      for (let guard = 0; guard < 80; guard++) {
        const t0 = rng.pick(pool);
        const t: [number, number, number] = rng.chance(0.5) ? t0 : [t0[1], t0[0], t0[2]];
        const l = kind === "edge" ? t[1] : t[2];
        if (usedL.has(l)) continue;
        usedL.add(l);
        picked.push({ t, kind });
        break;
      }
    }
    const items = picked.map((p, i) => {
      const [x, y, z] = p.t;
      switch (p.kind) {
        case "cone":
          return { id: `l${i}`, text: `Cone: radius ${x} ${unit}, height ${y} ${unit}`, l: z, kind: p.kind };
        case "pyr":
          return { id: `l${i}`, text: `Regular square pyramid: base edge ${2 * x} ${unit}, height ${y} ${unit}`, l: z, kind: p.kind };
        case "cone-d":
          return { id: `l${i}`, text: `Cone: diameter ${2 * x} ${unit}, height ${y} ${unit}`, l: z, kind: p.kind };
        case "edge":
          return { id: `l${i}`, text: `Regular square pyramid: base edge ${2 * x} ${unit}, lateral edge ${z} ${unit}`, l: y, kind: p.kind };
      }
    });
    const rightOrder = rng.shuffle(items);
    const right: ChoiceOption[] = rightOrder.map((it, i) => ({ id: `r${i}`, label: `$\\ell = ${it.l}$ ${unit}` }));
    const left: ChoiceOption[] = items.map((it) => ({ id: it.id, label: it.text }));
    const pairs: Record<string, string> = {};
    for (const it of items) pairs[it.id] = right[rightOrder.findIndex((x) => x.id === it.id)]!.id;
    const diagram: Diagram = {
      type: "table",
      headers: ["Solid", "Given measurements"],
      rows: items.map((it) => {
        const [solid, given] = it.text.split(": ");
        return [solid!, given!];
      }),
    };
    return {
      diagram,
      prompt: "Match each solid to its slant height $\\ell$. (For a cone, $\\ell^2 = r^2 + h^2$. For a regular square pyramid, $\\ell$ is the altitude of a triangular face.)",
      answer: { kind: "match", left, right, pairs, display: items.map((it) => `\\text{${it.text.split(":")[0]}} \\to ${it.l}`).join(",\\; ") },
      answerDisplay: items.map((it) => `${it.l}`).join(",\\; "),
      hints: [
        kinds.includes("edge")
          ? "Work out one slant height at a time: find the right triangle and its hypotenuse (or leg, for a lateral edge)."
          : "Work out one slant height at a time: find the right triangle and its hypotenuse.",
        "Watch out: a diameter must be halved, and a pyramid's right triangle uses HALF the base edge.",
        kinds.includes("edge")
          ? "For the pyramid with a lateral edge, the lateral edge is the hypotenuse and the slant height is a leg."
          : "For a pyramid, the slant height is the hypotenuse of the triangle with legs height and half the base edge.",
      ],
      solution: items.map((it) => {
        const [x, y, z] = picked[Number(it.id.slice(1))]!.t;
        const math =
          it.kind === "cone" ? `\\ell^2 = ${x}^2 + ${y}^2 = ${z * z}`
          : it.kind === "cone-d" ? `r = ${x},\\; \\ell^2 = ${x}^2 + ${y}^2 = ${z * z}`
          : it.kind === "pyr" ? `\\ell^2 = ${y}^2 + ${x}^2 = ${z * z}`
          : `\\ell^2 = ${z}^2 - ${x}^2 = ${y * y}`;
        return { text: `${it.text}: slant height $\\ell = ${it.l}$ ${unit}.`, math };
      }),
      misconceptions: ["slant-vs-height", "radius-diameter"],
      params: { items: items.map((it) => ({ kind: it.kind, text: it.text, l: it.l })) },
    };
  },
  verify(q) {
    const p = q.params as { items: { kind: string; text: string; l: number }[] };
    if (q.answer.kind !== "match") return ["expected match"];
    const out: string[] = [];
    for (const it of p.items) {
      const nums = [...it.text.matchAll(/(\d+)/g)].map((m) => Number(m[1]));
      let want = NaN;
      if (it.kind === "cone") want = Math.hypot(nums[0]!, nums[1]!);
      else if (it.kind === "pyr") want = Math.hypot(nums[1]!, nums[0]! / 2);
      else if (it.kind === "cone-d") want = Math.hypot(nums[0]! / 2, nums[1]!);
      else want = Math.sqrt(nums[1]! ** 2 - (nums[0]! / 2) ** 2);
      if (Math.abs(want - it.l) > 1e-9) out.push(`${it.text}: expected ${want}, got ${it.l}`);
    }
    const labels = q.answer.right.map((r) => r.label);
    if (new Set(labels).size !== labels.length) out.push("duplicate match targets");
    return out;
  },
};

export const TEMPLATES_SLANT = [slantHeight, slantSetup, slantMatch];
