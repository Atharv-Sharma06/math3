import { frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import type { Diagram, GeoElement, QuestionTemplate } from "../../types";
import {
  Distractors,
  LENGTH_UNITS,
  PI,
  approxEq,
  dollars,
  numExact,
  numPi,
  numRounded,
  numSqrt3,
  pickTriple,
  roundInstruction,
  rtext,
  sqrt3Plain,
  sqrt3Tex,
  u2,
  u3,
  ut,
} from "./shared";

/* ------------------------------------------------------------------ */
/* Cylinders                                                           */
/* ------------------------------------------------------------------ */

type CMode = "lateral" | "volume" | "total" | "find-h" | "open-top" | "find-r";

function cylValue(mode: CMode, r: number, h: number): number {
  switch (mode) {
    case "lateral":
      return 2 * PI * r * h;
    case "volume":
      return PI * r * r * h;
    case "total":
      return 2 * PI * r * h + 2 * PI * r * r;
    case "open-top":
      return 2 * PI * r * h + PI * r * r;
    case "find-h":
      return h;
    case "find-r":
      return PI * r * r * h;
  }
}

/**
 * The triangular base of a prism, drawn to scale (the generic solid drawing is always a RIGHT-triangle
 * prism, which would misrepresent isosceles and equilateral bases).
 */
function triangleBaseDiagram(base: number, height: number, labels: { base: string; side: string }, caption: string): Diagram {
  const k = Math.min(210 / base, 110 / height);
  const cx = 160;
  const y0 = 135;
  const half = (base / 2) * k;
  const apex: [number, number] = [cx, y0 - height * k];
  const left: [number, number] = [cx - half, y0];
  const right: [number, number] = [cx + half, y0];
  const els: GeoElement[] = [
    { kind: "polygon", points: [left, right, apex], tone: "accent" },
    { kind: "segment", from: left, to: apex, tone: "accent", ticks: 1 },
    { kind: "segment", from: right, to: apex, tone: "accent", ticks: 1 },
    { kind: "label", at: [cx, y0 + 18], text: labels.base },
    { kind: "label", at: [(left[0] + apex[0]) / 2 - 30, (left[1] + apex[1]) / 2], text: labels.side },
    { kind: "label", at: [(right[0] + apex[0]) / 2 + 30, (right[1] + apex[1]) / 2], text: labels.side },
  ];
  return { type: "geometry", width: 320, height: 170, elements: els, caption };
}

export const cylinder: QuestionTemplate = {
  id: "u4.prism-cylinder.cylinder",
  skillId: "u4.prism-cylinder",
  title: "Cylinders: lateral area, surface area and volume",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const modes: Record<number, CMode[]> = {
      1: ["lateral", "volume"],
      2: ["volume", "total"],
      3: ["total", "find-h"],
      4: ["open-top", "find-r"],
    };
    const mode = rng.pick(modes[difficulty]!);
    const r = rng.int(2, difficulty === 1 ? 6 : 9);
    const h = rng.int(3, difficulty === 1 ? 12 : 16);
    // r ≠ h so swapped-variable distractors differ
    const hh = h === r ? h + 1 : h;
    const useD = difficulty >= 2 && mode !== "find-h" && rng.chance(0.5);
    const d = 2 * r;
    const diagram: Diagram = { type: "solid", solid: "cylinder", labels: { r: `${r} ${unit}`, h: `${hh} ${unit}` } };
    if (useD) diagram.labels = { d: `${d} ${unit}`, h: `${hh} ${unit}` };
    const dims = useD ? `diameter ${d} ${unit} and height ${hh} ${unit}` : `radius ${r} ${unit} and height ${hh} ${unit}`;
    const note = "Leave your answer in terms of $\\pi$.";
    let prompt = "";
    let answer;
    let answerDisplay = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let dis: Distractors;
    const radStep = useD ? [{ text: "Find the radius from the diameter.", math: `r = \\frac{${d}}{2} = ${r}` }] : [];
    switch (mode) {
      case "lateral": {
        const k = frac(2 * r * hh);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6)
          .pi(r * hh, "formula-confusion", "You dropped the 2: the net of the lateral surface is a rectangle $2\\pi r$ wide and $h$ tall.")
          .pi(2 * r * r + 2 * r * hh, "formula-confusion", "That includes the two circular bases. LATERAL area is only the curved side.")
          .pi(r * r * hh, "formula-confusion", "$\\pi r^2 h$ is the volume.");
        prompt = `Find the lateral area of a cylinder with ${dims}. ${note}`;
        answerDisplay = `${piTex(k)}${ut(unit, 2)}`;
        hints = ["Lateral area is the curved side only: no top or bottom.", "Unroll it: a rectangle with height $h$ and width equal to the circumference $2\\pi r$.", `$L = 2\\pi r h = 2\\pi(${r})(${hh})$.`];
        solution = [...radStep, { text: "The lateral surface unrolls to a rectangle.", math: "L = 2\\pi r h" }, { text: "Substitute.", math: `L = 2\\pi(${r})(${hh}) = ${piTex(k)}${ut(unit, 2)}` }];
        break;
      }
      case "volume": {
        const k = frac(r * r * hh);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6)
          .pi(2 * r * hh, "formula-confusion", "That is the lateral area formula. Volume is base area times height: $\\pi r^2 h$.")
          .pi(r * hh, "arithmetic", "You need to square the radius: $\\pi r^2 h$.")
          .pi(d * d * hh, "radius-diameter", "You used the diameter where the radius belongs.");
        prompt = `Find the volume of a cylinder with ${dims}. ${note}`;
        answerDisplay = `${piTex(k)}${ut(unit, 3)}`;
        hints = ["Volume = (area of the base) × height.", "The base is a circle: $B = \\pi r^2$.", `$V = \\pi(${r})^2(${hh})$.`];
        solution = [...radStep, { text: "Volume is base area times height.", math: "V = Bh = \\pi r^2 h" }, { text: "Substitute.", math: `V = \\pi(${r})^2(${hh}) = ${piTex(k)}${ut(unit, 3)}` }];
        break;
      }
      case "total": {
        const k = frac(2 * r * hh + 2 * r * r);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6)
          .pi(2 * r * hh, "formula-confusion", "That is only the lateral area. Total surface area also includes both circular bases.")
          .pi(2 * r * hh + r * r, "formula-confusion", "A cylinder has TWO bases, so add $2\\pi r^2$.")
          .pi(2 * r * hh + 2 * d * d, "radius-diameter", "You used the diameter for the base radius.");
        prompt = `Find the total surface area of a cylinder with ${dims}. ${note}`;
        answerDisplay = `${piTex(k)}${ut(unit, 2)}`;
        hints = ["Total surface area = lateral area + the two bases.", "$SA = 2\\pi r h + 2\\pi r^2$.", `$2\\pi(${r})(${hh}) = ${2 * r * hh}\\pi$ and $2\\pi(${r})^2 = ${2 * r * r}\\pi$.`];
        solution = [
          ...radStep,
          { text: "Add the lateral area and the area of the two bases.", math: "SA = 2\\pi r h + 2\\pi r^2" },
          { text: "Substitute.", math: `SA = 2\\pi(${r})(${hh}) + 2\\pi(${r})^2 = ${2 * r * hh}\\pi + ${2 * r * r}\\pi` },
          { text: "Combine like terms.", math: `SA = ${piTex(k)}${ut(unit, 2)}` },
        ];
        break;
      }
      case "find-h": {
        const V = r * r * hh;
        answer = numExact(frac(hh));
        dis = new Distractors(answer.value, 1e-6)
          .exact(frac(V, r), "arithmetic", "You divided by $r$ only. Divide by $\\pi r^2$ (the base area).")
          .exact(frac(V, 2 * r), "formula-confusion", "That divides by $2r$; the base area is $\\pi r^2$.")
          .exact(V, "concept-misread", "That is the numerical part of the volume. Divide it by the base area $r^2$ to get the height.");
        prompt = `A cylinder has radius ${r} ${unit} and volume $${V}\\pi$ ${u3(unit)}. What is its height (in ${unit})?`;
        answerDisplay = `${hh}${ut(unit)}`;
        hints = ["Use $V = \\pi r^2 h$ and solve for $h$.", `$${V}\\pi = \\pi(${r})^2 h$.`, `Divide both sides by $\\pi \\cdot ${r * r}$.`];
        solution = [
          { text: "Write the volume formula with the known values.", math: `${V}\\pi = \\pi(${r})^2 h = ${r * r}\\pi h` },
          { text: "Divide both sides by $" + r * r + "\\pi$.", math: `h = \\frac{${V}\\pi}{${r * r}\\pi} = ${hh}` },
        ];
        break;
      }
      case "open-top": {
        const k = frac(2 * r * hh + r * r);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6)
          .pi(2 * r * hh + 2 * r * r, "formula-confusion", "The can has no lid, so only ONE base is included.")
          .pi(2 * r * hh, "formula-confusion", "You left out the bottom. A can without a lid still has a base.")
          .pi(2 * r * hh + d * d, "radius-diameter", "You used the diameter for the radius of the base.");
        prompt = `A cylindrical can with ${dims} is open at the top (it has no lid). Find the area of metal needed to make it: the side and the bottom. ${note}`;
        answerDisplay = `${piTex(k)}${ut(unit, 2)}`;
        hints = ["Count which faces exist: the curved side and ONE circular base.", "Area = $2\\pi r h + \\pi r^2$.", `$2\\pi(${r})(${hh}) = ${2 * r * hh}\\pi$ and $\\pi(${r})^2 = ${r * r}\\pi$.`];
        solution = [
          ...radStep,
          { text: "With no lid there is one base, so use one copy of $\\pi r^2$.", math: "A = 2\\pi r h + \\pi r^2" },
          { text: "Substitute and add.", math: `A = ${2 * r * hh}\\pi + ${r * r}\\pi = ${piTex(k)}${ut(unit, 2)}` },
        ];
        break;
      }
      case "find-r": {
        const lat = 2 * r * hh;
        const k = frac(r * r * hh);
        answer = numPi(k);
        dis = new Distractors(answer.value, 1e-6)
          .pi(lat, "concept-misread", "That is the lateral area, not the volume.")
          .pi(frac(lat * lat, 4 * hh), "arithmetic", "Recheck the radius: $r = L \\div (2\\pi h)$.");
        prompt = `A cylinder has height ${hh} ${unit} and lateral area $${lat}\\pi$ ${u2(unit)}. Find its volume. ${note}`;
        answerDisplay = `${piTex(k)}${ut(unit, 3)}`;
        hints = ["Use the lateral area to find the radius first.", `$2\\pi r h = ${lat}\\pi$ with $h = ${hh}$.`, `$r = ${r}$. Then $V = \\pi r^2 h$.`];
        solution = [
          { text: "Solve the lateral area formula for $r$.", math: `2\\pi r(${hh}) = ${lat}\\pi \\;\\Rightarrow\\; r = \\frac{${lat}}{${2 * hh}} = ${r}` },
          { text: "Use the radius in the volume formula.", math: `V = \\pi(${r})^2(${hh}) = ${piTex(k)}${ut(unit, 3)}` },
        ];
        break;
      }
    }
    return {
      prompt,
      diagram: mode === "find-h" || mode === "find-r" ? undefined : diagram,
      answer,
      answerDisplay,
      hints,
      solution,
      distractors: dis.list(),
      misconceptions: ["formula-confusion", "radius-diameter"],
      inputHint: mode === "find-h" ? "A number" : "Use pi, e.g. 72pi",
      params: { mode, r, h: hh },
    };
  },
  verify(q) {
    const p = q.params as { mode: CMode; r: number; h: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = cylValue(p.mode, p.r, p.h);
    return approxEq(want, q.answer.value) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */
/* Prisms                                                              */
/* ------------------------------------------------------------------ */

type PKind = "rect-vol" | "rect-sa" | "right-tri" | "tri-missing" | "isosceles" | "equilateral" | "hexagon";
type Ask = "lateral" | "surface" | "volume";

export const prism: QuestionTemplate = {
  id: "u4.prism-cylinder.prism",
  skillId: "u4.prism-cylinder",
  title: "Prisms: lateral area, surface area and volume",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "geometry", "radical"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const kinds: Record<number, PKind[]> = {
      1: ["rect-vol"],
      2: ["rect-sa", "right-tri"],
      3: ["tri-missing", "isosceles"],
      4: ["equilateral", "isosceles"],
      5: ["equilateral", "hexagon"],
    };
    const kind = rng.pick(kinds[difficulty]!);
    const ask: Ask =
      kind === "rect-vol"
        ? "volume"
        : kind === "rect-sa"
          ? "surface"
          : kind === "equilateral" || kind === "hexagon"
            ? rng.pick<Ask>(["surface", "volume"])
            : rng.pick<Ask>(["lateral", "surface", "volume"]);
    const askWord = ask === "lateral" ? "lateral area" : ask === "surface" ? "total surface area" : "volume";
    const pow = ask === "volume" ? 3 : 2;
    const P = (v: number) => `${v} ${unit}`;
    let prompt = "";
    let diagram: Diagram | undefined;
    let value = 0;
    let answer;
    let answerDisplay = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    const dis: { v: number; t: string; m: "formula-confusion" | "arithmetic" | "concept-misread"; f: string }[] = [];
    let params: Record<string, number | string> = { kind, ask };

    if (kind === "rect-vol") {
      const l = rng.int(3, 15);
      const w = rng.int(2, 12);
      const h = rng.int(2, 10);
      value = l * w * h;
      prompt = `A rectangular prism is ${P(l)} long, ${P(w)} wide and ${P(h)} tall. Find its volume.`;
      diagram = { type: "solid", solid: "rect-prism", labels: { l: P(l), w: P(w), h: P(h) } };
      hints = ["Volume = (area of the base) × height.", "The base is an $l$ by $w$ rectangle.", `$V = ${l} \\cdot ${w} \\cdot ${h}$.`];
      solution = [{ text: "For any prism, $V = Bh$. The base is a rectangle.", math: "V = (lw)h" }, { text: "Substitute.", math: `V = (${l})(${w})(${h}) = ${value}${ut(unit, 3)}` }];
      dis.push({ v: 2 * (l * w + l * h + w * h), t: String(2 * (l * w + l * h + w * h)), m: "formula-confusion", f: "That is the surface area formula. Volume is $l \\cdot w \\cdot h$." });
      dis.push({ v: l + w + h, t: String(l + w + h), m: "arithmetic", f: "Volume multiplies the three dimensions; it does not add them." });
      answer = numExact(frac(value));
      answerDisplay = `${value}${ut(unit, 3)}`;
      params = { ...params, l, w, h };
    } else if (kind === "rect-sa") {
      const l = rng.int(3, 14);
      const w = rng.int(2, 11);
      const h = rng.int(2, 10);
      const lw = l * w;
      const lh = l * h;
      const wh = w * h;
      value = 2 * (lw + lh + wh);
      prompt = `Find the total surface area of a rectangular box that is ${P(l)} long, ${P(w)} wide and ${P(h)} tall.`;
      diagram = { type: "solid", solid: "rect-prism", labels: { l: P(l), w: P(w), h: P(h) } };
      hints = ["A box has 6 faces in 3 matching pairs.", "$SA = 2lw + 2lh + 2wh$.", `Areas of the three different faces: ${lw}, ${lh}, ${wh}.`];
      solution = [
        { text: "Add the areas of the three pairs of faces.", math: "SA = 2lw + 2lh + 2wh" },
        { text: "Substitute.", math: `SA = 2(${lw}) + 2(${lh}) + 2(${wh}) = ${2 * lw} + ${2 * lh} + ${2 * wh}` },
        { text: "Add.", math: `SA = ${value}${ut(unit, 2)}` },
      ];
      dis.push({ v: lw + lh + wh, t: String(lw + lh + wh), m: "concept-misread", f: "You counted each pair of faces once. A box has SIX faces: double the sum." });
      dis.push({ v: l * w * h, t: String(l * w * h), m: "formula-confusion", f: "That is the volume. Surface area adds up face areas." });
      dis.push({ v: 2 * lw + 2 * lh, t: String(2 * lw + 2 * lh), m: "concept-misread", f: "You left out one pair of faces." });
      answer = numExact(frac(value));
      answerDisplay = `${value}${ut(unit, 2)}`;
      params = { ...params, l, w, h, ask: "surface" };
    } else if (kind === "right-tri" || kind === "tri-missing") {
      const [a, b, c] = pickTriple(rng, 5, kind === "right-tri" ? 17 : 26);
      const L = rng.int(4, 14);
      const showHyp = kind === "right-tri";
      const missingLeg = kind === "tri-missing" ? b : null; // leg b hidden; given a and c
      const baseArea = (a * b) / 2;
      const perim = a + b + c;
      value = ask === "lateral" ? perim * L : ask === "surface" ? 2 * baseArea + perim * L : baseArea * L;
      const given = showHyp
        ? `The base is a right triangle with sides ${P(a)}, ${P(b)} and ${P(c)}.`
        : `The base is a right triangle with a leg of ${P(a)} and a hypotenuse of ${P(c)}.`;
      prompt = `A right triangular prism has length ${P(L)}. ${given} Find its ${askWord}.`;
      diagram = { type: "solid", solid: "tri-prism", labels: showHyp ? { a: P(a), b: P(b), c: P(c), l: P(L) } : { a: P(a), c: P(c), b: "?", l: P(L) } };
      hints = [
        showHyp ? "List what you need: the base triangle's area and perimeter, and the prism's length." : `First find the missing leg with $a^2 + b^2 = c^2$: $b = \\sqrt{${c}^2 - ${a}^2}$.`,
        ask === "lateral" ? "$L = ph$: perimeter of the base times the length." : ask === "surface" ? "$SA = 2B + ph$." : "$V = Bh$ with $B = \\frac{1}{2}ab$.",
        `Base area $B = \\frac{1}{2}(${a})(${b}) = ${baseArea}$, perimeter $p = ${a} + ${b} + ${c} = ${perim}$.`,
      ];
      solution = [
        ...(showHyp ? [] : [{ text: "Find the missing leg with the Pythagorean theorem.", math: `b = \\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c - a * a}} = ${b}` }]),
        { text: "Base area and base perimeter.", math: `B = \\frac{1}{2}(${a})(${b}) = ${baseArea},\\qquad p = ${a} + ${b} + ${c} = ${perim}` },
        ask === "lateral"
          ? { text: "Lateral area is perimeter × length (the three rectangles).", math: `L = ph = ${perim} \\cdot ${L} = ${value}${ut(unit, 2)}` }
          : ask === "surface"
            ? { text: "Total surface area = two bases + lateral area.", math: `SA = 2(${baseArea}) + (${perim})(${L}) = ${2 * baseArea} + ${perim * L} = ${value}${ut(unit, 2)}` }
            : { text: "Volume = base area × length.", math: `V = (${baseArea})(${L}) = ${value}${ut(unit, 3)}` },
      ];
      if (ask === "volume") {
        dis.push({ v: a * b * L, t: String(a * b * L), m: "formula-confusion", f: "You forgot the $\\frac{1}{2}$ in the triangle's area." });
        dis.push({ v: (perim * L) / 1, t: String(perim * L), m: "formula-confusion", f: "That is the lateral area. Volume is base area × length." });
        dis.push({ v: (baseArea * c * 0.5) * L, t: String((baseArea * c * L) / 2), m: "arithmetic", f: "" });
        dis.pop();
      } else if (ask === "surface") {
        dis.push({ v: baseArea + perim * L, t: String(baseArea + perim * L), m: "concept-misread", f: "A prism has TWO bases. Add $2B$." });
        dis.push({ v: perim * L, t: String(perim * L), m: "formula-confusion", f: "That is the lateral area only; total surface area also includes both triangular bases." });
        dis.push({ v: a * b + perim * L, t: String(a * b + perim * L), m: "arithmetic", f: "Each triangular base is $\\frac{1}{2}ab$. Two bases give $ab$... check the base area you used for the formula $2B$." });
        dis.pop();
      } else {
        dis.push({ v: baseArea * L + 0 + 2 * baseArea, t: String(baseArea * L + 2 * baseArea), m: "formula-confusion", f: "Lateral area = $ph$ includes only the rectangular faces. Check which formula you need." });
        dis.pop();
        dis.push({ v: (a + b) * L, t: String((a + b) * L), m: "arithmetic", f: "The lateral faces include all THREE sides of the base, including the hypotenuse." });
        dis.push({ v: baseArea * L, t: String(baseArea * L), m: "concept-misread", f: "That is the volume. Lateral area is perimeter × length." });
      }
      answer = numExact(frac(value));
      answerDisplay = `${value}${ut(unit, pow as 2 | 3)}`;
      params = { ...params, a, b, c, L, missingLeg: missingLeg ?? 0 };
    } else if (kind === "isosceles") {
      // isosceles triangle base: base b, equal sides s, height from the Pythagorean theorem (half-base, height, s a triple)
      const [x, y, s] = pickTriple(rng, 5, 26);
      const half = rng.chance(0.5) ? x : y;
      const hgt = half === x ? y : x;
      const b = 2 * half;
      const L = rng.int(4, 12);
      const baseArea = half * hgt;
      const perim = b + 2 * s;
      value = ask === "lateral" ? perim * L : ask === "surface" ? 2 * baseArea + perim * L : baseArea * L;
      prompt = `The base of a prism is an isosceles triangle with base ${P(b)} and two equal sides of ${P(s)}. The prism is ${P(L)} long. Find its ${askWord}.`;
      diagram = triangleBaseDiagram(b, hgt, { base: P(b), side: P(s) }, `The triangular base. The prism is ${P(L)} long.`);
      hints = [
        "You need the height of the base triangle. Drop the altitude: it splits the base in half and makes a right triangle.",
        `$(\\text{half the base})^2 + h^2 = (\\text{equal side})^2$: $${half}^2 + h^2 = ${s}^2$.`,
        `$h = ${hgt}$, so $B = \\frac{1}{2}(${b})(${hgt}) = ${baseArea}$ and the perimeter is $${perim}$.`,
      ];
      solution = [
        { text: "Find the height of the triangular base: the altitude bisects the base.", math: `h = \\sqrt{${s}^2 - ${half}^2} = \\sqrt{${s * s - half * half}} = ${hgt}` },
        { text: "Base area and perimeter.", math: `B = \\frac{1}{2}(${b})(${hgt}) = ${baseArea},\\qquad p = ${b} + ${s} + ${s} = ${perim}` },
        ask === "lateral"
          ? { text: "Lateral area $= ph$.", math: `L = ${perim} \\cdot ${L} = ${value}${ut(unit, 2)}` }
          : ask === "surface"
            ? { text: "$SA = 2B + ph$.", math: `SA = 2(${baseArea}) + ${perim}(${L}) = ${value}${ut(unit, 2)}` }
            : { text: "$V = Bh$ (here the prism's length plays the role of the height).", math: `V = (${baseArea})(${L}) = ${value}${ut(unit, 3)}` },
      ];
      if (ask === "volume") {
        dis.push({ v: (b * s * L) / 2, t: String((b * s * L) / 2), m: "concept-misread", f: "You used the slanted side as the triangle's height. The height is perpendicular to the base." });
        dis.push({ v: b * hgt * L, t: String(b * hgt * L), m: "formula-confusion", f: "You forgot the $\\frac{1}{2}$ in the triangle's area." });
      } else if (ask === "surface") {
        dis.push({ v: 2 * ((b * s) / 2) + perim * L, t: String(b * s + perim * L), m: "concept-misread", f: "You used the slanted side as the triangle's height. Use the altitude." });
        dis.push({ v: baseArea + perim * L, t: String(baseArea + perim * L), m: "concept-misread", f: "A prism has two bases." });
      } else {
        dis.push({ v: (b + s) * L, t: String((b + s) * L), m: "arithmetic", f: "The perimeter includes BOTH equal sides." });
        dis.push({ v: baseArea * L, t: String(baseArea * L), m: "formula-confusion", f: "That is the volume, not the lateral area." });
      }
      answer = numExact(frac(value));
      answerDisplay = `${value}${ut(unit, pow as 2 | 3)}`;
      params = { ...params, b, s, L, half, hgt };
    } else if (kind === "equilateral") {
      // equilateral triangle base, side 2m: base area m^2√3, perimeter 6m
      const m = rng.int(1, 4) + (difficulty === 5 ? 1 : 0);
      const s = 2 * m;
      const L = rng.int(3, 12);
      const baseCoef = m * m;
      const sideTotal = 3 * s * L;
      const ex =
        ask === "lateral"
          ? { a: sideTotal, b: 0 }
          : ask === "surface"
            ? { a: sideTotal, b: 2 * baseCoef }
            : { a: 0, b: baseCoef * L };
      value = ex.a + ex.b * Math.sqrt(3);
      prompt = `A prism has length ${P(L)}. Its base is an equilateral triangle with side ${P(s)}. Find the ${askWord}. Give an exact answer (simplified radical, no decimals).`;
      diagram = triangleBaseDiagram(s, m * Math.sqrt(3), { base: P(s), side: P(s) }, `The triangular base (all three sides are equal). The prism is ${P(L)} long.`);
      hints = [
        "The altitude of an equilateral triangle splits it into two 30-60-90 triangles, so $h = \\frac{\\sqrt{3}}{2}s$.",
        `Here $h = \\frac{\\sqrt{3}}{2}(${s}) = ${m}\\sqrt{3}$, so $B = \\frac{1}{2}(${s})(${m}\\sqrt{3}) = ${baseCoef}\\sqrt{3}$.`,
        ask === "lateral" ? "Lateral area $= ph$ with $p = 3s$." : ask === "surface" ? "$SA = 2B + ph$." : "$V = BL$.",
      ];
      solution = [
        { text: "Altitude of the equilateral base (Pythagorean theorem with half the side).", math: `h = \\sqrt{${s}^2 - ${m}^2} = \\sqrt{${s * s - m * m}} = ${s * s - m * m === 3 * m * m ? `${m}\\sqrt{3}` : ""}` },
        { text: "Base area.", math: `B = \\frac{1}{2}(${s})(${m}\\sqrt{3}) = ${baseCoef}\\sqrt{3}` },
        ask === "lateral"
          ? { text: "Lateral area $= ph$ with perimeter $3(" + s + ") = " + 3 * s + "$.", math: `L = ${3 * s}(${L}) = ${sideTotal}${ut(unit, 2)}` }
          : ask === "surface"
            ? { text: "Two bases plus three rectangles.", math: `SA = 2(${baseCoef}\\sqrt{3}) + ${3 * s}(${L}) = ${sqrt3Tex(sideTotal, 2 * baseCoef)}${ut(unit, 2)}` }
            : { text: "Volume = base area × length.", math: `V = ${baseCoef}\\sqrt{3}(${L}) = ${sqrt3Tex(0, ex.b)}${ut(unit, 3)}` },
      ];
      answer = numSqrt3(ex.a, ex.b);
      answerDisplay = `${sqrt3Tex(ex.a, ex.b)}${ut(unit, pow as 2 | 3)}`;
      if (ask === "volume") {
        dis.push({ v: 2 * baseCoef * L * Math.sqrt(3), t: sqrt3Plain(0, 2 * baseCoef * L), m: "formula-confusion", f: "You forgot the $\\frac{1}{2}$ in the triangle's area." });
        dis.push({ v: s * s * L, t: String(s * s * L), m: "concept-misread", f: "Do not use the side as the height: the altitude is $\\frac{\\sqrt{3}}{2}s$." });
      } else if (ask === "surface") {
        dis.push({ v: sideTotal + baseCoef * Math.sqrt(3), t: sqrt3Plain(sideTotal, baseCoef), m: "concept-misread", f: "A prism has two bases: use $2B$." });
        dis.push({ v: sideTotal + 2 * s * s, t: String(sideTotal + 2 * s * s), m: "concept-misread", f: "Do not use the side as the height of the triangle: the altitude is $\\frac{\\sqrt{3}}{2}s$." });
      } else {
        dis.push({ v: 2 * s * L, t: String(2 * s * L), m: "arithmetic", f: "The perimeter is all THREE sides: $3s$." });
      }
      params = { ...params, m, s, L };
    } else {
      // regular hexagon base, side 2m: base area 6 m² √3, perimeter 6s
      const m = rng.int(1, 3);
      const s = 2 * m;
      const L = rng.int(3, 10);
      const baseCoef = 6 * m * m; // area = (3√3/2) s^2 = 6 m^2 √3
      const sideTotal = 6 * s * L;
      const ex = ask === "lateral" ? { a: sideTotal, b: 0 } : ask === "surface" ? { a: sideTotal, b: 2 * baseCoef } : { a: 0, b: baseCoef * L };
      value = ex.a + ex.b * Math.sqrt(3);
      prompt = `A prism has length ${P(L)}. Its base is a regular hexagon with side ${P(s)}. Find the ${askWord}. Give an exact answer (simplified radical, no decimals).`;
      hints = [
        "A regular hexagon is six equilateral triangles with side $s$. Each has altitude $\\frac{\\sqrt{3}}{2}s$.",
        `One triangle: $\\frac{1}{2}(${s})(${m}\\sqrt{3}) = ${m * m}\\sqrt{3}$. Six of them: $B = ${baseCoef}\\sqrt{3}$.`,
        ask === "lateral" ? "Lateral area $= ph$ with $p = 6s$." : ask === "surface" ? "$SA = 2B + ph$." : "$V = BL$.",
      ];
      solution = [
        { text: "Split the hexagon into 6 equilateral triangles; each has area $\\frac{\\sqrt{3}}{4}s^2$.", math: `\\frac{\\sqrt{3}}{4}(${s})^2 = ${m * m}\\sqrt{3}` },
        { text: "Hexagon area (6 triangles) and perimeter.", math: `B = 6(${m * m}\\sqrt{3}) = ${baseCoef}\\sqrt{3},\\qquad p = 6(${s}) = ${6 * s}` },
        ask === "lateral"
          ? { text: "Lateral area $= ph$.", math: `L = ${6 * s}(${L}) = ${sideTotal}${ut(unit, 2)}` }
          : ask === "surface"
            ? { text: "$SA = 2B + ph$.", math: `SA = 2(${baseCoef}\\sqrt{3}) + ${6 * s}(${L}) = ${sqrt3Tex(sideTotal, 2 * baseCoef)}${ut(unit, 2)}` }
            : { text: "$V = BL$.", math: `V = ${baseCoef}\\sqrt{3}(${L}) = ${sqrt3Tex(0, ex.b)}${ut(unit, 3)}` },
      ];
      answer = numSqrt3(ex.a, ex.b);
      answerDisplay = `${sqrt3Tex(ex.a, ex.b)}${ut(unit, pow as 2 | 3)}`;
      if (ask === "volume") {
        dis.push({ v: (baseCoef * L * Math.sqrt(3)) / 6, t: sqrt3Plain(0, m * m * L), m: "concept-misread", f: "That is only ONE of the six triangles. A hexagon is six of them." });
        dis.push({ v: 2 * baseCoef * L * Math.sqrt(3), t: sqrt3Plain(0, 2 * baseCoef * L), m: "formula-confusion", f: "Volume uses ONE base area, not two." });
      } else if (ask === "surface") {
        dis.push({ v: sideTotal + baseCoef * Math.sqrt(3), t: sqrt3Plain(sideTotal, baseCoef), m: "concept-misread", f: "A prism has two bases: use $2B$." });
        dis.push({ v: 3 * s * L + 2 * baseCoef * Math.sqrt(3), t: sqrt3Plain(3 * s * L, 2 * baseCoef), m: "arithmetic", f: "A hexagon has SIX sides, so $p = 6s$." });
      } else {
        dis.push({ v: 3 * s * L, t: String(3 * s * L), m: "arithmetic", f: "A hexagon has SIX sides, so $p = 6s$." });
        dis.push({ v: baseCoef * L * Math.sqrt(3), t: sqrt3Plain(0, baseCoef * L), m: "concept-misread", f: "That is the volume; lateral area is perimeter times length." });
      }
      params = { ...params, m, s, L };
    }

    const D = new Distractors(value, 1e-6);
    for (const d of dis) if (d.f) D.add(d.v, d.t, d.m, d.f);
    return {
      prompt,
      diagram,
      answer: answer!,
      answerDisplay,
      hints,
      solution,
      distractors: D.list(),
      misconceptions: ["formula-confusion", "concept-misread"],
      inputHint: kind === "equilateral" || kind === "hexagon" ? "Exact form, e.g. 108+8sqrt(3)" : "A number",
      params: { ...params, value },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const kind = p.kind as PKind;
    const ask = p.ask as Ask;
    let want = NaN;
    if (kind === "rect-vol") want = Number(p.l) * Number(p.w) * Number(p.h);
    else if (kind === "rect-sa") {
      const l = Number(p.l);
      const w = Number(p.w);
      const h = Number(p.h);
      want = 2 * l * w + 2 * l * h + 2 * w * h;
    } else if (kind === "right-tri" || kind === "tri-missing") {
      const a = Number(p.a);
      const c = Number(p.c);
      const b = Math.sqrt(c * c - a * a);
      const L = Number(p.L);
      want = ask === "lateral" ? (a + b + c) * L : ask === "surface" ? a * b + (a + b + c) * L : 0.5 * a * b * L;
    } else if (kind === "isosceles") {
      const b = Number(p.b);
      const s = Number(p.s);
      const L = Number(p.L);
      const h = Math.sqrt(s * s - (b / 2) ** 2);
      want = ask === "lateral" ? (b + 2 * s) * L : ask === "surface" ? b * h + (b + 2 * s) * L : 0.5 * b * h * L;
    } else if (kind === "equilateral") {
      const s = Number(p.s);
      const L = Number(p.L);
      const B = (Math.sqrt(3) / 4) * s * s;
      want = ask === "lateral" ? 3 * s * L : ask === "surface" ? 2 * B + 3 * s * L : B * L;
    } else {
      const s = Number(p.s);
      const L = Number(p.L);
      const B = ((3 * Math.sqrt(3)) / 2) * s * s;
      want = ask === "lateral" ? 6 * s * L : ask === "surface" ? 2 * B + 6 * s * L : B * L;
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */
/* Word problems                                                       */
/* ------------------------------------------------------------------ */

type WKind = "label" | "gift" | "tank" | "ramp" | "silo" | "pool";

export const prismCylinderWord: QuestionTemplate = {
  id: "u4.prism-cylinder.word",
  skillId: "u4.prism-cylinder",
  title: "Prisms and cylinders in context",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "required",
  seconds: 150,
  generate({ rng, difficulty }) {
    const kinds: Record<number, WKind[]> = { 3: ["label", "gift"], 4: ["tank", "ramp"], 5: ["silo", "pool"] };
    const kind = rng.pick(kinds[difficulty]!);
    let prompt = "";
    let value = 0;
    let places = 1;
    let display = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    const dis = new Distractors(0, 0);
    const list: { v: number; m: "formula-confusion" | "radius-diameter" | "arithmetic" | "concept-misread" | "rounding"; f: string }[] = [];
    let params: Record<string, number | string> = { kind };

    if (kind === "label") {
      const D = rng.pick([6, 7, 8, 9, 10, 11]);
      const H = rng.pick([10, 12, 14, 15, 16, 18]);
      value = PI * D * H;
      prompt = `A paper label wraps once around the side of a cylindrical can (no overlap, and it does not cover the top or bottom). The can has a diameter of ${D} cm and a height of ${H} cm. What is the area of the label, in square centimeters? ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ cm}^{2}`;
      hints = ["The label covers only the lateral surface.", "Lateral area $= 2\\pi r h = \\pi d h$.", `$\\pi(${D})(${H})$.`];
      solution = [{ text: "The label is the lateral surface: a rectangle $\\pi d$ wide and $h$ tall.", math: `L = \\pi d h = \\pi(${D})(${H})` }, { text: "Evaluate and round.", math: display }];
      list.push({ v: 2 * PI * D * H, m: "radius-diameter", f: "You used the diameter as the radius in $2\\pi r h$." });
      list.push({ v: PI * D * H + 2 * PI * (D / 2) ** 2, m: "formula-confusion", f: "That includes both circular ends. The label covers only the side." });
      params = { kind, D, H };
    } else if (kind === "gift") {
      const l = rng.int(12, 40);
      const w = rng.int(8, 30);
      const h = rng.int(5, 20);
      const SA = 2 * (l * w + l * h + w * h);
      value = SA * 1.1;
      prompt = `A gift box measures ${l} cm by ${w} cm by ${h} cm. Wrapping paper must cover the whole box, and an extra 10% of the box's surface area is needed for overlap. How many square centimeters of paper are needed? ${roundInstruction(1)}`;
      display = `${rtext(value, 1)}\\text{ cm}^{2}`;
      hints = ["First find the box's total surface area.", `$SA = 2(${l}\\cdot${w} + ${l}\\cdot${h} + ${w}\\cdot${h})$.`, "Then add 10%: multiply by 1.10."];
      solution = [
        { text: "Surface area of the box.", math: `SA = 2(${l * w} + ${l * h} + ${w * h}) = ${SA}\\text{ cm}^2` },
        { text: "Add 10% for overlap: multiply by 1.10.", math: `${SA}(1.10) = ${rtext(value, 1)}\\text{ cm}^2` },
      ];
      list.push({ v: SA, m: "concept-misread", f: "That is the box's surface area; the problem asks for 10% MORE paper." });
      list.push({ v: SA * 0.1, m: "concept-misread", f: "That is only the extra 10%. Add it to the surface area." });
      list.push({ v: l * w * h * 1.1, m: "formula-confusion", f: "You used volume. Paper covers surface area." });
      params = { kind, l, w, h };
    } else if (kind === "tank") {
      const r = rng.pick([0.8, 1, 1.2, 1.5, 2]);
      const h = rng.pick([2, 2.5, 3, 3.5, 4]);
      const rate = rng.pick([40, 50, 60, 75, 80]);
      const V = PI * r * r * h * 1000; // liters
      value = V / rate;
      prompt = `A cylindrical water tank has a radius of ${r} meters and a height of ${h} meters. Water is pumped in at ${rate} liters per minute. How many minutes does it take to fill the empty tank? (1 cubic meter = 1000 liters.) ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ min}`;
      hints = ["Find the volume of the tank in cubic meters first.", "Convert to liters (multiply by 1000), then divide by the pumping rate.", `$V = \\pi(${r})^2(${h})$ cubic meters.`];
      solution = [
        { text: "Volume of the cylinder.", math: `V = \\pi r^2 h = \\pi(${r})^2(${h}) \\approx ${(V / 1000).toFixed(3)}\\text{ m}^3` },
        { text: "Convert to liters.", math: `${(V / 1000).toFixed(3)}(1000) \\approx ${V.toFixed(1)}\\text{ L}` },
        { text: "Divide by the pumping rate.", math: `\\frac{${V.toFixed(1)}}{${rate}} \\approx ${rtext(value, 1)}\\text{ min}` },
      ];
      list.push({ v: V / 1000 / rate, m: "arithmetic", f: "You forgot to convert cubic meters to liters (×1000)." });
      list.push({ v: (2 * PI * r * h * 1000) / rate, m: "formula-confusion", f: "You used the lateral area. A tank's capacity is its volume." });
      list.push({ v: (PI * (2 * r) ** 2 * h * 1000) / rate, m: "radius-diameter", f: "You doubled the radius. The given number IS the radius." });
      params = { kind, r, h, rate };
    } else if (kind === "ramp") {
      const a = rng.int(2, 6);
      const b = rng.int(8, 24);
      const w = rng.int(4, 12);
      const price = rng.pick([110, 125, 140, 155, 165]);
      const cubicFeet = 0.5 * a * b * w;
      value = (cubicFeet / 27) * price;
      places = 2;
      prompt = `A concrete wheelchair ramp is a triangular prism. Its cross-section is a right triangle with a vertical side of ${a} feet and a horizontal side of ${b} feet, and the ramp is ${w} feet wide. Concrete costs \\$${price} per cubic yard (1 cubic yard = 27 cubic feet). What is the cost of the concrete for the ramp, to the nearest cent?`;
      display = `\\approx \\$${value.toFixed(2)}`;
      hints = ["Find the ramp's volume in cubic feet first: base triangle area × width.", `$B = \\frac{1}{2}(${a})(${b})$ and $V = B \\cdot ${w}$.`, `Divide by 27 to get cubic yards, then multiply by \\$${price}.`];
      solution = [
        { text: "Volume of the triangular prism.", math: `V = \\frac{1}{2}(${a})(${b})(${w}) = ${cubicFeet}\\text{ ft}^3` },
        { text: "Convert to cubic yards.", math: `\\frac{${cubicFeet}}{27} \\approx ${(cubicFeet / 27).toFixed(4)}\\text{ yd}^3` },
        { text: "Multiply by the price per cubic yard.", math: `${(cubicFeet / 27).toFixed(4)}(${price}) \\approx \\$${value.toFixed(2)}` },
      ];
      list.push({ v: cubicFeet * price, m: "arithmetic", f: "The price is per cubic YARD; convert cubic feet by dividing by 27." });
      list.push({ v: ((a * b * w) / 27) * price, m: "formula-confusion", f: "You forgot the $\\frac{1}{2}$ in the triangle's area." });
      list.push({ v: (cubicFeet / 9) * price, m: "arithmetic", f: "A cubic yard is 27 cubic feet (3 × 3 × 3), not 9." });
      params = { kind, a, b, w, price };
    } else if (kind === "silo") {
      const D = rng.pick([12, 14, 16, 18, 20]);
      const H = rng.pick([20, 24, 30, 32, 40]);
      const price = rng.pick([0.4, 0.55, 0.6, 0.75, 0.8]);
      const r = D / 2;
      const area = 2 * PI * r * H + PI * r * r;
      value = area * price;
      places = 2;
      prompt = `A cylindrical silo has a diameter of ${D} feet and a height of ${H} feet. The side and the circular roof (top) will be painted; the bottom sits on the ground and will not be painted. Paint costs \\$${price.toFixed(2)} per square foot. What is the total cost to the nearest cent?`;
      display = `\\approx \\$${value.toFixed(2)}`;
      hints = ["List the surfaces to paint: the lateral surface and ONE circular top.", `Radius: $${D} \\div 2 = ${r}$. Area $= 2\\pi r h + \\pi r^2$.`, `Multiply the area by \\$${price.toFixed(2)}.`];
      solution = [
        { text: "Radius from the diameter.", math: `r = ${r}\\text{ ft}` },
        { text: "Area to paint: side plus one circular top.", math: `A = 2\\pi(${r})(${H}) + \\pi(${r})^2 \\approx ${area.toFixed(2)}\\text{ ft}^2` },
        { text: "Multiply by the cost per square foot.", math: `${area.toFixed(2)}(${price.toFixed(2)}) \\approx \\$${value.toFixed(2)}` },
      ];
      list.push({ v: (2 * PI * r * H + 2 * PI * r * r) * price, m: "concept-misread", f: "The bottom is not painted: include only ONE circular end." });
      list.push({ v: (2 * PI * D * H + PI * D * D) * price, m: "radius-diameter", f: "You used the diameter as the radius." });
      list.push({ v: PI * r * r * H * price, m: "formula-confusion", f: "You used volume. Paint covers surface area." });
      params = { kind, D, H, price };
    } else {
      const L = rng.pick([20, 25, 30, 40]);
      const W = rng.pick([10, 12, 15, 20]);
      const dShallow = rng.pick([3, 4]);
      const dDeep = dShallow + rng.pick([4, 5, 6]);
      const rate = rng.pick([20, 25, 30, 40]);
      // trapezoidal prism (side view is a trapezoid with parallel sides = depths, width = L); volume = ((d1 + d2)/2) * L * W
      const V = ((dShallow + dDeep) / 2) * L * W;
      value = (V * 7.48) / rate;
      prompt = `A swimming pool is ${L} feet long and ${W} feet wide. Its depth slopes evenly from ${dShallow} feet at one end to ${dDeep} feet at the other end, so the pool is a prism whose side view is a trapezoid. Water flows in at ${rate} gallons per minute. How many minutes does it take to fill the empty pool? (1 cubic foot is about 7.48 gallons.) ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ min}`;
      hints = ["The base of the prism is the trapezoid on the side. Find its area.", `Trapezoid area $= \\frac{1}{2}(${dShallow} + ${dDeep})(${L})$; multiply by the width ${W} for the volume.`, `Convert cubic feet to gallons (× 7.48) and divide by ${rate}.`];
      solution = [
        { text: "Area of the trapezoidal base (side view).", math: `B = \\frac{1}{2}(${dShallow} + ${dDeep})(${L}) = ${((dShallow + dDeep) * L) / 2}\\text{ ft}^2` },
        { text: "Volume = base area × width.", math: `V = ${((dShallow + dDeep) * L) / 2}(${W}) = ${V}\\text{ ft}^3` },
        { text: "Convert to gallons and divide by the flow rate.", math: `\\frac{${V}(7.48)}{${rate}} \\approx ${rtext(value, 1)}\\text{ min}` },
      ];
      list.push({ v: (V * 1) / rate, m: "arithmetic", f: "You need gallons: multiply cubic feet by 7.48." });
      list.push({ v: ((dDeep * L * W) * 7.48) / rate, m: "concept-misread", f: "You used the deepest depth for the whole pool; average the two depths." });
      list.push({ v: ((dShallow + dDeep) * L * W * 7.48) / rate, m: "formula-confusion", f: "You forgot the $\\frac{1}{2}$ in the trapezoid's area (the average of the depths)." });
      params = { kind, L, W, dShallow, dDeep, rate };
    }
    const D = new Distractors(value, 10 ** -places);
    for (const l of list) D.dec(l.v, places, l.m, l.f);
    void dis;
    return {
      prompt,
      answer: numRounded(value, places),
      answerDisplay: display,
      hints,
      solution,
      distractors: D.list(),
      misconceptions: ["formula-confusion", "radius-diameter", "rounding"],
      calculator: "required",
      inputHint: "A decimal number",
      params: { ...params, value, places },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    let want = NaN;
    switch (p.kind) {
      case "label":
        want = 2 * PI * (Number(p.D) / 2) * Number(p.H);
        break;
      case "gift":
        want = 1.1 * (2 * Number(p.l) * Number(p.w) + 2 * Number(p.l) * Number(p.h) + 2 * Number(p.w) * Number(p.h));
        break;
      case "tank":
        want = (1000 * PI * Number(p.r) ** 2 * Number(p.h)) / Number(p.rate);
        break;
      case "ramp":
        want = (Number(p.a) * Number(p.b) * Number(p.w) * Number(p.price)) / 54;
        break;
      case "silo": {
        const r = Number(p.D) / 2;
        want = PI * r * (2 * Number(p.H) + r) * Number(p.price);
        break;
      }
      case "pool":
        want = ((Number(p.dShallow) + Number(p.dDeep)) * Number(p.L) * Number(p.W) * 3.74) / Number(p.rate);
        break;
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

void dollars;
void pickTriple;
export const TEMPLATES_PRISM_CYLINDER = [cylinder, prism, prismCylinderWord];
