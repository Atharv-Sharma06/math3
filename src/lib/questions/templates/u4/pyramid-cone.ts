import { frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import type { Diagram, QuestionTemplate } from "../../types";
import { Distractors, LENGTH_UNITS, PI, approxEq, numExact, numPi, numRounded, pickTriple, roundInstruction, rtext, triples, u2, u3, ut } from "./shared";

/* ------------------------------------------------------------------ */
/* Cones                                                               */
/* ------------------------------------------------------------------ */

type CoMode = "lateral" | "volume" | "total-l" | "cyl-compare" | "dia-lateral" | "total-h" | "find-h" | "vol-from-l" | "from-lateral";

export const cone: QuestionTemplate = {
  id: "u4.pyramid-cone.cone",
  skillId: "u4.pyramid-cone",
  title: "Cones: lateral area, surface area and volume",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const modes: Record<number, CoMode[]> = {
      1: ["lateral", "volume"],
      2: ["total-l", "volume", "cyl-compare"],
      3: ["dia-lateral", "total-h"],
      4: ["find-h", "vol-from-l"],
      5: ["from-lateral", "vol-from-l"],
    };
    const mode = rng.pick(modes[difficulty]!);
    const note = "Leave your answer in terms of $\\pi$.";
    const P = (v: number) => `${v} ${unit}`;
    let prompt = "";
    let diagram: Diagram | undefined;
    let answer;
    let answerDisplay = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let value = 0;
    let dis: Distractors;
    const params: Record<string, number | string> = { mode };

    if (mode === "lateral") {
      const r = rng.int(3, 12);
      const l = r + rng.int(2, 10);
      const k = frac(r * l);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(2 * r * l, "formula-confusion", "That doubles it. The lateral area of a cone is $\\pi r \\ell$ (no 2).").pi(r * r, "formula-confusion", "That is the base area. Lateral area uses the slant height: $\\pi r \\ell$.").pi(frac(r * l, 2), "formula-confusion", "You used $\\frac{1}{2}\\ell$-style pyramid thinking: for a cone it is $\\pi r \\ell$.");
      prompt = `A right cone has radius ${P(r)} and slant height ${P(l)}. Find its lateral area. ${note}`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), l: P(l) } };
      answerDisplay = `${piTex(k)}${ut(unit, 2)}`;
      hints = ["Lateral area is the curved surface only (no base).", "$L = \\pi r \\ell$ with the SLANT height $\\ell$.", `$L = \\pi(${r})(${l})$.`];
      solution = [{ text: "Lateral area of a cone.", math: "L = \\pi r \\ell" }, { text: "Substitute.", math: `L = \\pi(${r})(${l}) = ${piTex(k)}${ut(unit, 2)}` }];
      Object.assign(params, { r, l });
    } else if (mode === "volume") {
      const r = rng.int(2, 9);
      const h = difficulty === 1 ? 3 * rng.int(1, 5) : rng.int(3, 14);
      const k = frac(r * r * h, 3);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(r * r * h, "formula-confusion", "You forgot the $\\frac{1}{3}$: a cone is one third of the cylinder with the same base and height.").pi(frac(r * h, 3), "arithmetic", "You need $r^2$, not $r$.").pi(frac(2 * r * h, 3), "formula-confusion", "That mixes the lateral-area style $2\\pi r h$ into the volume.");
      prompt = `A cone has radius ${P(r)} and height ${P(h)}. Find its volume. ${note}`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), h: P(h) } };
      answerDisplay = `${piTex(k)}${ut(unit, 3)}`;
      hints = ["A cone's volume is one third of a cylinder's with the same base and height.", "$V = \\frac{1}{3}\\pi r^2 h$ with the PERPENDICULAR height.", `$V = \\frac{1}{3}\\pi(${r})^2(${h})$.`];
      solution = [{ text: "Volume of a cone.", math: "V = \\frac{1}{3}\\pi r^2 h" }, { text: "Substitute.", math: `V = \\frac{1}{3}\\pi(${r})^2(${h}) = \\frac{${r * r * h}}{3}\\pi` }, { text: "Simplify (lowest terms).", math: `V = ${piTex(k)}${ut(unit, 3)}` }];
      Object.assign(params, { r, h });
    } else if (mode === "total-l") {
      const r = rng.int(3, 10);
      const l = r + rng.int(2, 9);
      const k = frac(r * l + r * r);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(r * l, "formula-confusion", "That is only the lateral area; total surface area also includes the circular base.").pi(r * l + 2 * r * r, "formula-confusion", "A cone has ONE base, so add $\\pi r^2$ once.").pi(2 * r * l + r * r, "formula-confusion", "The lateral area of a cone is $\\pi r \\ell$ (no 2).");
      prompt = `A right cone has radius ${P(r)} and slant height ${P(l)}. Find its total surface area. ${note}`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), l: P(l) } };
      answerDisplay = `${piTex(k)}${ut(unit, 2)}`;
      hints = ["Total = lateral area + base area.", "$SA = \\pi r \\ell + \\pi r^2$.", `$\\pi(${r})(${l}) + \\pi(${r})^2$.`];
      solution = [{ text: "Add the lateral area and the circular base.", math: "SA = \\pi r \\ell + \\pi r^2" }, { text: "Substitute.", math: `SA = ${r * l}\\pi + ${r * r}\\pi` }, { text: "Combine.", math: `SA = ${piTex(k)}${ut(unit, 2)}` }];
      Object.assign(params, { r, l });
    } else if (mode === "cyl-compare") {
      const r = rng.int(2, 8);
      const h = 3 * rng.int(1, 6);
      const cylK = r * r * h;
      const k = frac(cylK, 3);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(cylK, "formula-confusion", "That is the cylinder's volume. A cone is only one third of it.").pi(frac(2 * cylK, 3), "formula-confusion", "A cone is ONE third of the cylinder, not two thirds.").pi(cylK * 3, "formula-confusion", "You multiplied by 3. A cone holds LESS than the cylinder.");
      prompt = `A cylinder has volume $${cylK}\\pi$ ${u3(unit)}. A cone has the same base and the same height as the cylinder. What is the volume of the cone? ${note}`;
      answerDisplay = `${piTex(k)}${ut(unit, 3)}`;
      hints = ["Compare $\\frac{1}{3}\\pi r^2 h$ with $\\pi r^2 h$.", "The cone is one third of the cylinder with the same base and height.", `Divide $${cylK}\\pi$ by 3.`];
      solution = [{ text: "Same base and height: cone volume = $\\frac{1}{3}$ of cylinder volume.", math: "V_{\\text{cone}} = \\frac{1}{3}V_{\\text{cyl}}" }, { text: "Divide.", math: `V_{\\text{cone}} = \\frac{${cylK}\\pi}{3} = ${piTex(k)}${ut(unit, 3)}` }];
      Object.assign(params, { cylK });
    } else if (mode === "dia-lateral") {
      const [r, h, l] = pickTriple(rng, 5, 30);
      const k = frac(r * l);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(2 * r * l, "radius-diameter", "You used the diameter as the radius in $\\pi r \\ell$.").pi(r * h, "slant-vs-height", "Lateral area uses the SLANT height, not the vertical height.").pi(r * l + r * r, "formula-confusion", "That includes the base. The question asks for lateral area.");
      prompt = `A conical roof has a base diameter of ${P(2 * r)} and a vertical height of ${P(h)}. Find the lateral area of the roof. ${note}`;
      diagram = { type: "solid", solid: "cone", labels: { d: P(2 * r), h: P(h), l: "?" } };
      answerDisplay = `${piTex(k)}${ut(unit, 2)}`;
      hints = ["Lateral area needs $r$ and the SLANT height $\\ell$.", `$r = ${2 * r} \\div 2 = ${r}$. Find $\\ell$ with $\\ell^2 = r^2 + h^2$.`, `$\\ell = ${l}$; then $L = \\pi r \\ell$.`];
      solution = [
        { text: "Radius from the diameter.", math: `r = ${r}` },
        { text: "Slant height from the right triangle.", math: `\\ell = \\sqrt{${r}^2 + ${h}^2} = ${l}` },
        { text: "Lateral area.", math: `L = \\pi r \\ell = \\pi(${r})(${l}) = ${piTex(k)}${ut(unit, 2)}` },
      ];
      Object.assign(params, { r, h, l });
    } else if (mode === "total-h") {
      const [r, h, l] = pickTriple(rng, 5, 30);
      const k = frac(r * l + r * r);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(r * h + r * r, "slant-vs-height", "You used the height in the lateral-area formula. Use the slant height $\\ell$.").pi(r * l, "formula-confusion", "That leaves out the base.").pi(2 * r * l + r * r, "formula-confusion", "The lateral area of a cone is $\\pi r \\ell$ (no 2).");
      prompt = `A right cone has radius ${P(r)} and height ${P(h)}. Find its total surface area. ${note}`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), h: P(h), l: "?" } };
      answerDisplay = `${piTex(k)}${ut(unit, 2)}`;
      hints = ["You need the slant height first.", `$\\ell = \\sqrt{r^2 + h^2} = \\sqrt{${r}^2 + ${h}^2}$.`, `$\\ell = ${l}$. Then $SA = \\pi r \\ell + \\pi r^2$.`];
      solution = [
        { text: "Slant height.", math: `\\ell = \\sqrt{${r}^2 + ${h}^2} = ${l}` },
        { text: "Total surface area = lateral + base.", math: `SA = \\pi(${r})(${l}) + \\pi(${r})^2 = ${r * l}\\pi + ${r * r}\\pi` },
        { text: "Combine.", math: `SA = ${piTex(k)}${ut(unit, 2)}` },
      ];
      Object.assign(params, { r, h, l });
    } else if (mode === "find-h") {
      const r = rng.int(3, 10);
      const h = 3 * rng.int(1, 6);
      const k = r * r * (h / 3);
      value = h;
      answer = numExact(frac(h));
      dis = new Distractors(value, 1e-6).exact(frac(k, r * r), "formula-confusion", "You forgot the $\\frac{1}{3}$: from $\\frac{1}{3}\\pi r^2 h = V$ you must multiply by 3.").exact(frac(3 * k, r), "arithmetic", "Divide by $r^2$, not $r$.").exact(3 * k, "arithmetic", "You still need to divide by $r^2$.");
      prompt = `A cone with a base radius of ${r} ${unit} has a volume of $${k}\\pi$ ${u3(unit)}. Find its height (in ${unit}).`;
      diagram = { type: "solid", solid: "cone", labels: { r: P(r), h: "?" } };
      answerDisplay = `${h}${ut(unit)}`;
      hints = ["Write the volume formula and solve for $h$.", `$\\frac{1}{3}\\pi(${r})^2 h = ${k}\\pi$.`, `Multiply by 3 and divide by $${r * r}\\pi$.`];
      solution = [
        { text: "Set up the equation.", math: `\\frac{1}{3}\\pi(${r})^2 h = ${k}\\pi` },
        { text: "Multiply both sides by 3 and divide by $\\pi$.", math: `${r * r} h = ${3 * k}` },
        { text: "Divide by " + r * r + ".", math: `h = ${h}${ut(unit)}` },
      ];
      Object.assign(params, { r, k, h });
    } else if (mode === "vol-from-l") {
      const [r, h, l] = pickTriple(rng, 5, 30);
      const useD = difficulty === 5 && rng.chance(0.5);
      const k = frac(r * r * h, 3);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(frac(r * r * l, 3), "slant-vs-height", "You used the slant height as the height in the volume formula. Volume needs the perpendicular height $h$.").pi(r * r * h, "formula-confusion", "You forgot the $\\frac{1}{3}$.").pi(frac(((useD ? 2 * r : r) ** 2) * h, 3), "radius-diameter", useD ? "You used the diameter as the radius." : "Recheck the radius: it is $" + r + "$.");
      prompt = `A right cone has ${useD ? `a base diameter of ${P(2 * r)}` : `a base radius of ${P(r)}`} and a slant height of ${P(l)}. Find its volume. ${note}`;
      diagram = { type: "solid", solid: "cone", labels: useD ? { d: P(2 * r), l: P(l), h: "?" } : { r: P(r), l: P(l), h: "?" } };
      answerDisplay = `${piTex(k)}${ut(unit, 3)}`;
      hints = ["Volume needs the perpendicular height, which is not given directly.", `Use $h^2 + r^2 = \\ell^2$ with $r = ${r}$.`, `$h = \\sqrt{${l}^2 - ${r}^2} = ${h}$. Then $V = \\frac{1}{3}\\pi r^2 h$.`];
      solution = [
        ...(useD ? [{ text: "Radius from the diameter.", math: `r = ${r}` }] : []),
        { text: "Find the height from the right triangle.", math: `h = \\sqrt{${l}^2 - ${r}^2} = \\sqrt{${l * l - r * r}} = ${h}` },
        { text: "Volume of the cone.", math: `V = \\frac{1}{3}\\pi(${r})^2(${h}) = ${piTex(k)}${ut(unit, 3)}` },
      ];
      Object.assign(params, { r, h, l });
    } else {
      const [r, h, l] = pickTriple(rng, 5, 30);
      const lat = r * l;
      const k = frac(r * r * h, 3);
      value = k.toNumber() * PI;
      answer = numPi(k);
      dis = new Distractors(value, 1e-6).pi(frac(r * r * l, 3), "slant-vs-height", "You used the slant height as the height in $V = \\frac{1}{3}\\pi r^2 h$.").pi(r * r * h, "formula-confusion", "You forgot the $\\frac{1}{3}$.").pi(lat, "concept-misread", "That is the lateral area you were given. You need the volume.");
      prompt = `A right cone has radius ${P(r)} and lateral area $${lat}\\pi$ ${u2(unit)}. Find its volume. ${note}`;
      diagram = undefined;
      answerDisplay = `${piTex(k)}${ut(unit, 3)}`;
      hints = ["Use the lateral area to get the slant height.", `$\\pi r \\ell = ${lat}\\pi$ with $r = ${r}$ gives $\\ell = ${l}$.`, `Then find $h = \\sqrt{\\ell^2 - r^2}$ and use $V = \\frac{1}{3}\\pi r^2 h$.`];
      solution = [
        { text: "Solve the lateral-area formula for $\\ell$.", math: `\\pi(${r})\\ell = ${lat}\\pi \\;\\Rightarrow\\; \\ell = ${l}` },
        { text: "Find the height.", math: `h = \\sqrt{${l}^2 - ${r}^2} = ${h}` },
        { text: "Volume.", math: `V = \\frac{1}{3}\\pi(${r})^2(${h}) = ${piTex(k)}${ut(unit, 3)}` },
      ];
      Object.assign(params, { r, h, l, lat });
    }
    return {
      prompt,
      diagram,
      answer: answer!,
      answerDisplay,
      hints,
      solution,
      distractors: dis!.list(),
      misconceptions: ["formula-confusion", "slant-vs-height", "radius-diameter"],
      inputHint: mode === "find-h" ? "A number" : "Use pi, e.g. 48pi or 100pi/3",
      params: { ...params, value },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const m = p.mode as CoMode;
    let want = NaN;
    const r = Number(p.r);
    switch (m) {
      case "lateral":
        want = PI * r * Number(p.l);
        break;
      case "volume":
        want = (PI * r * r * Number(p.h)) / 3;
        break;
      case "total-l":
        want = PI * r * (Number(p.l) + r);
        break;
      case "cyl-compare":
        want = (PI * Number(p.cylK)) / 3;
        break;
      case "dia-lateral":
        want = PI * r * Math.hypot(r, Number(p.h));
        break;
      case "total-h":
        want = PI * r * (Math.hypot(r, Number(p.h)) + r);
        break;
      case "find-h":
        want = (3 * Number(p.k) * PI) / (PI * r * r);
        break;
      case "vol-from-l":
        want = (PI * r * r * Math.sqrt(Number(p.l) ** 2 - r * r)) / 3;
        break;
      case "from-lateral": {
        const l = Number(p.lat) / r;
        want = (PI * r * r * Math.sqrt(l * l - r * r)) / 3;
        break;
      }
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */
/* Pyramids                                                            */
/* ------------------------------------------------------------------ */

type PyMode = "p-lateral" | "p-volume" | "p-total" | "p-total-h" | "p-vol-l" | "p-find-h" | "p-rect";

/** Heights h that have at least two half-edges a with h^2 + a^2 a perfect square, for rectangular pyramids. */
function rectChoices(): { h: number; a: [number, number, number]; b: [number, number, number] }[] {
  const out: { h: number; a: [number, number, number]; b: [number, number, number] }[] = [];
  const ts = triples(60);
  for (let h = 6; h <= 24; h++) {
    const legs: [number, number][] = [];
    for (const [x, y, z] of ts) {
      if (x === h) legs.push([y, z]);
      if (y === h) legs.push([x, z]);
    }
    const uniq = legs.filter((v, i) => legs.findIndex((u) => u[0] === v[0]) === i).filter((v) => v[0] <= 30);
    for (let i = 0; i < uniq.length; i++) for (let j = i + 1; j < uniq.length; j++) {
      out.push({ h, a: [uniq[i]![0], uniq[i]![1], 0], b: [uniq[j]![0], uniq[j]![1], 0] });
    }
  }
  return out;
}
const RECT = rectChoices();

export const pyramid: QuestionTemplate = {
  id: "u4.pyramid-cone.pyramid",
  skillId: "u4.pyramid-cone",
  title: "Pyramids: lateral area, surface area and volume",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const modes: Record<number, PyMode[]> = {
      1: ["p-lateral", "p-volume"],
      2: ["p-total", "p-volume"],
      3: ["p-total-h", "p-volume"],
      4: ["p-vol-l", "p-find-h"],
      5: ["p-rect", "p-vol-l"],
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
    let dis: Distractors;
    const params: Record<string, number | string> = { mode };
    const fin = (k: ReturnType<typeof frac>) => numExact(k);

    if (mode === "p-lateral") {
      const s = rng.int(4, 14);
      const l = s + rng.int(1, 8);
      value = 2 * s * l;
      answer = fin(frac(value));
      dis = new Distractors(value, 1e-6).exact(4 * s * l, "formula-confusion", "You forgot the $\\frac{1}{2}$: each triangular face has area $\\frac{1}{2} s \\ell$.").exact(s * l, "arithmetic", "There are FOUR triangular faces: $4 \\cdot \\frac{1}{2} s \\ell$.").exact(s * s + 2 * s * l, "formula-confusion", "That includes the base. Lateral area is only the triangular faces.");
      prompt = `A regular square pyramid has a base edge of ${P(s)} and a slant height of ${P(l)}. Find its lateral area.`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), l: P(l) } };
      answerDisplay = `${value}${ut(unit, 2)}`;
      hints = ["The lateral surface is 4 congruent triangles.", "Each triangle has base $s$ and height $\\ell$ (the slant height).", `$L = \\frac{1}{2}p\\ell$ with perimeter $p = 4(${s}) = ${4 * s}$.`];
      solution = [
        { text: "Lateral area of a regular pyramid is half the base perimeter times the slant height.", math: "L = \\frac{1}{2}p\\ell" },
        { text: "Perimeter of the square base.", math: `p = 4(${s}) = ${4 * s}` },
        { text: "Substitute.", math: `L = \\frac{1}{2}(${4 * s})(${l}) = ${value}${ut(unit, 2)}` },
      ];
      Object.assign(params, { s, l });
    } else if (mode === "p-volume") {
      const s = rng.int(3, 12);
      const h = difficulty === 1 ? 3 * rng.int(1, 5) : rng.int(3, 15);
      const k = frac(s * s * h, 3);
      value = k.toNumber();
      answer = fin(k);
      dis = new Distractors(value, 1e-6).exact(s * s * h, "formula-confusion", "You forgot the $\\frac{1}{3}$: a pyramid is one third of the prism with the same base and height.").exact(frac(2 * s * h, 3), "arithmetic", "The base area is $s^2$, not $2s$.").exact(frac(s * s * h, 2), "formula-confusion", "The fraction in the volume formula is $\\frac{1}{3}$, not $\\frac{1}{2}$.");
      prompt = `A square pyramid has a base edge of ${P(s)} and a height of ${P(h)}. Find its volume.`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), h: P(h) } };
      answerDisplay = `${k.toTex()}${ut(unit, 3)}`;
      hints = ["Volume of a pyramid = $\\frac{1}{3}$ × (base area) × height.", `The base is a ${s} by ${s} square: $B = ${s * s}$.`, `$V = \\frac{1}{3}(${s * s})(${h})$.`];
      solution = [
        { text: "Volume of a pyramid.", math: "V = \\frac{1}{3}Bh" },
        { text: "Base area of the square.", math: `B = ${s}^2 = ${s * s}` },
        { text: "Substitute.", math: `V = \\frac{1}{3}(${s * s})(${h}) = ${k.toTex()}${ut(unit, 3)}` },
      ];
      Object.assign(params, { s, h });
    } else if (mode === "p-total") {
      const s = rng.int(4, 14);
      const l = s + rng.int(1, 8);
      value = s * s + 2 * s * l;
      answer = fin(frac(value));
      dis = new Distractors(value, 1e-6).exact(2 * s * l, "formula-confusion", "That is the lateral area only. Add the base $s^2$ for total surface area.").exact(s * s + 4 * s * l, "formula-confusion", "You forgot the $\\frac{1}{2}$ in the triangle areas.").exact(4 * s * l / 2 + 4 * s * s, "arithmetic", "Add the base ONCE: $s^2$.");
      prompt = `A regular square pyramid has a base edge of ${P(s)} and a slant height of ${P(l)}. Find its total surface area.`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), l: P(l) } };
      answerDisplay = `${value}${ut(unit, 2)}`;
      hints = ["Total = base + lateral area.", "$SA = s^2 + \\frac{1}{2}p\\ell$.", `Base: ${s * s}. Lateral: $\\frac{1}{2}(${4 * s})(${l})$.`];
      solution = [
        { text: "Total surface area = base + lateral area.", math: "SA = B + \\frac{1}{2}p\\ell" },
        { text: "Substitute.", math: `SA = ${s}^2 + \\frac{1}{2}(${4 * s})(${l}) = ${s * s} + ${2 * s * l}` },
        { text: "Add.", math: `SA = ${value}${ut(unit, 2)}` },
      ];
      Object.assign(params, { s, l });
    } else if (mode === "p-total-h") {
      const [a, h, l] = pickTriple(rng, 5, 30);
      const s = 2 * a;
      value = s * s + 2 * s * l;
      answer = fin(frac(value));
      dis = new Distractors(value, 1e-6).exact(s * s + 2 * s * h, "slant-vs-height", "You used the height in the lateral-area formula. Use the slant height $\\ell$.").exact(2 * s * l, "formula-confusion", "That leaves out the base.").add(s * s + 2 * s * Math.sqrt(h * h + s * s), `${s * s}+2*${s}*sqrt(${h * h + s * s})`, "slant-vs-height", "The slant height uses HALF the base edge: $\\ell^2 = h^2 + (s/2)^2$.");
      prompt = `A regular square pyramid has a base edge of ${P(s)} and a height of ${P(h)}. Find its total surface area.`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), h: P(h), l: "?" } };
      answerDisplay = `${value}${ut(unit, 2)}`;
      hints = ["The lateral area needs the slant height, which is not given.", `$\\ell^2 = h^2 + (s/2)^2 = ${h}^2 + ${a}^2$.`, `$\\ell = ${l}$. Then $SA = s^2 + 2s\\ell$.`];
      solution = [
        { text: "Slant height from the right triangle with legs $h$ and $s/2$.", math: `\\ell = \\sqrt{${h}^2 + ${a}^2} = ${l}` },
        { text: "Total surface area.", math: `SA = ${s}^2 + \\frac{1}{2}(${4 * s})(${l}) = ${s * s} + ${2 * s * l}` },
        { text: "Add.", math: `SA = ${value}${ut(unit, 2)}` },
      ];
      Object.assign(params, { s, h, l });
    } else if (mode === "p-vol-l") {
      const [a, h, l] = pickTriple(rng, 5, 30);
      const s = 2 * a;
      const k = frac(s * s * h, 3);
      value = k.toNumber();
      answer = fin(k);
      dis = new Distractors(value, 1e-6).exact(frac(s * s * l, 3), "slant-vs-height", "You used the slant height as the height. Volume needs the perpendicular height $h$.").exact(s * s * h, "formula-confusion", "You forgot the $\\frac{1}{3}$.").exact(frac(a * a * h, 3), "arithmetic", "The base area uses the full edge: $s^2$ (not $(s/2)^2$).");
      prompt = `A regular square pyramid has a base edge of ${P(s)} and a slant height of ${P(l)}. Find its volume.`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), l: P(l), h: "?" } };
      answerDisplay = `${k.toTex()}${ut(unit, 3)}`;
      hints = ["Volume needs the perpendicular height, not the slant height.", `$h^2 + (s/2)^2 = \\ell^2$ with $s/2 = ${a}$.`, `$h = ${h}$; then $V = \\frac{1}{3}s^2 h$.`];
      solution = [
        { text: "Find the height from the right triangle.", math: `h = \\sqrt{${l}^2 - ${a}^2} = ${h}` },
        { text: "Volume of the pyramid.", math: `V = \\frac{1}{3}(${s})^2(${h}) = ${k.toTex()}${ut(unit, 3)}` },
      ];
      Object.assign(params, { s, l, h });
    } else if (mode === "p-find-h") {
      const s = rng.int(3, 12);
      const h = 3 * rng.int(1, 6);
      const V = s * s * (h / 3);
      value = h;
      answer = fin(frac(h));
      dis = new Distractors(value, 1e-6).exact(frac(V, s * s), "formula-confusion", "From $\\frac{1}{3}Bh = V$ you must multiply by 3.").exact(frac(3 * V, s), "arithmetic", "Divide by the base AREA $s^2$, not by $s$.").exact(3 * V, "arithmetic", "You still need to divide by the base area.");
      prompt = `A square pyramid has a base edge of ${P(s)} and a volume of ${V} ${u3(unit)}. Find its height (in ${unit}).`;
      diagram = { type: "solid", solid: "square-pyramid", labels: { s: P(s), h: "?" } };
      answerDisplay = `${h}${ut(unit)}`;
      hints = ["Write $V = \\frac{1}{3}Bh$ and solve for $h$.", `$B = ${s}^2 = ${s * s}$, so $${V} = \\frac{1}{3}(${s * s})h$.`, `Multiply by 3, then divide by ${s * s}.`];
      solution = [
        { text: "Set up the equation.", math: `${V} = \\frac{1}{3}(${s * s})h` },
        { text: "Multiply both sides by 3.", math: `${3 * V} = ${s * s}h` },
        { text: "Divide by " + s * s + ".", math: `h = ${h}${ut(unit)}` },
      ];
      Object.assign(params, { s, V, h });
    } else {
      const ch = rng.pick(RECT);
      const [a1, l1] = [ch.a[0], Math.round(Math.hypot(ch.h, ch.a[0]))];
      const [a2, l2] = [ch.b[0], Math.round(Math.hypot(ch.h, ch.b[0]))];
      // base is (2*a1) by (2*a2): face over the edge of length 2*a2 sits a1 away from the center line... compute carefully below
      const W = 2 * a1; // base width
      const Ln = 2 * a2; // base length
      // faces along the edge of length Ln: horizontal distance from the center to that edge is W/2 = a1 -> slant l1
      // faces along the edge of length W: distance Ln/2 = a2 -> slant l2
      value = W * Ln + Ln * l1 + W * l2;
      answer = fin(frac(value));
      dis = new Distractors(value, 1e-6).exact(W * Ln + 2 * Ln * l1, "concept-misread", "The two pairs of triangular faces have DIFFERENT slant heights; do not reuse one slant height for all four faces.").exact(Ln * l1 + W * l2, "formula-confusion", "That is the lateral area only. Add the base $\\ell w$ for the total surface area.").exact(W * Ln + 2 * Ln * l1 + 2 * W * l2, "formula-confusion", "You forgot the $\\frac{1}{2}$ in each triangle's area.");
      prompt = `A pyramid has a rectangular base that is ${P(Ln)} long and ${P(W)} wide. Its apex is directly above the center of the base, ${P(ch.h)} above it. Find its total surface area.`;
      diagram = { type: "solid", solid: "rect-pyramid", labels: { l: P(Ln), w: P(W), h: P(ch.h) } };
      answerDisplay = `${value}${ut(unit, 2)}`;
      hints = [
        "The four triangular faces come in two congruent pairs with different slant heights.",
        `For the faces on the ${Ln}-long edges, the right triangle uses half the WIDTH (${a1}); for the faces on the ${W}-wide edges it uses half the LENGTH (${a2}).`,
        `$\\ell_1 = \\sqrt{${ch.h}^2 + ${a1}^2} = ${l1}$ and $\\ell_2 = \\sqrt{${ch.h}^2 + ${a2}^2} = ${l2}$.`,
      ];
      solution = [
        { text: `Slant height of the two faces on the ${Ln}-long edges (half the width is ${a1}).`, math: `\\ell_1 = \\sqrt{${ch.h}^2 + ${a1}^2} = ${l1}` },
        { text: `Slant height of the two faces on the ${W}-wide edges (half the length is ${a2}).`, math: `\\ell_2 = \\sqrt{${ch.h}^2 + ${a2}^2} = ${l2}` },
        { text: "Add the base and the four triangles.", math: `SA = (${Ln})(${W}) + 2\\cdot\\frac{1}{2}(${Ln})(${l1}) + 2\\cdot\\frac{1}{2}(${W})(${l2}) = ${W * Ln} + ${Ln * l1} + ${W * l2}` },
        { text: "Total.", math: `SA = ${value}${ut(unit, 2)}` },
      ];
      Object.assign(params, { W, Ln, h: ch.h, l1, l2 });
    }
    void u2;
    return {
      prompt,
      diagram,
      answer: answer!,
      answerDisplay,
      hints,
      solution,
      distractors: dis!.list(),
      misconceptions: ["formula-confusion", "slant-vs-height"],
      inputHint: "A number (or a fraction like 100/3)",
      params: { ...params, value },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const m = p.mode as PyMode;
    let want = NaN;
    const s = Number(p.s);
    switch (m) {
      case "p-lateral":
        want = 0.5 * 4 * s * Number(p.l);
        break;
      case "p-volume":
        want = (s * s * Number(p.h)) / 3;
        break;
      case "p-total":
        want = s * s + 0.5 * 4 * s * Number(p.l);
        break;
      case "p-total-h":
        want = s * s + 2 * s * Math.hypot(Number(p.h), s / 2);
        break;
      case "p-vol-l":
        want = (s * s * Math.sqrt(Number(p.l) ** 2 - (s / 2) ** 2)) / 3;
        break;
      case "p-find-h":
        want = (3 * Number(p.V)) / (s * s);
        break;
      case "p-rect": {
        const W = Number(p.W);
        const L = Number(p.Ln);
        const h = Number(p.h);
        want = W * L + L * Math.hypot(h, W / 2) + W * Math.hypot(h, L / 2);
        break;
      }
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */
/* Word problems                                                       */
/* ------------------------------------------------------------------ */

type WKind = "gravel" | "cup" | "tent" | "roof" | "funnel" | "bundles";

export const pyramidConeWord: QuestionTemplate = {
  id: "u4.pyramid-cone.word",
  skillId: "u4.pyramid-cone",
  title: "Pyramids and cones in context",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "required",
  seconds: 150,
  generate({ rng, difficulty }) {
    const kinds: Record<number, WKind[]> = { 3: ["gravel", "cup"], 4: ["tent", "roof"], 5: ["funnel", "bundles"] };
    const kind = rng.pick(kinds[difficulty]!);
    let prompt = "";
    let value = 0;
    let places = 1;
    let display = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let answerOverride: ReturnType<typeof numRounded> | undefined;
    const list: { v: number; m: "formula-confusion" | "radius-diameter" | "arithmetic" | "slant-vs-height" | "concept-misread" | "rounding"; f: string }[] = [];
    let params: Record<string, number | string> = { kind };

    if (kind === "gravel") {
      const D = rng.pick([10, 12, 14, 16, 18, 20]);
      const H = rng.pick([5, 6, 7, 8, 9, 10]);
      const r = D / 2;
      const vFt = (PI * r * r * H) / 3;
      value = vFt / 27;
      prompt = `A pile of gravel is shaped like a cone with a base diameter of ${D} feet and a height of ${H} feet. How many cubic yards of gravel are in the pile? (1 cubic yard = 27 cubic feet.) ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ yd}^{3}`;
      hints = ["Find the volume in cubic feet first.", `Radius: $${D} \\div 2 = ${r}$. $V = \\frac{1}{3}\\pi r^2 h$.`, "Divide cubic feet by 27 to get cubic yards."];
      solution = [
        { text: "Volume of the cone in cubic feet.", math: `V = \\frac{1}{3}\\pi(${r})^2(${H}) \\approx ${vFt.toFixed(2)}\\text{ ft}^3` },
        { text: "Convert to cubic yards.", math: `\\frac{${vFt.toFixed(2)}}{27} \\approx ${rtext(value, 1)}\\text{ yd}^3` },
      ];
      list.push({ v: vFt, m: "arithmetic", f: "That is in cubic feet. Divide by 27 for cubic yards." });
      list.push({ v: (PI * D * D * H) / 3 / 27, m: "radius-diameter", f: "You used the diameter as the radius." });
      list.push({ v: (PI * r * r * H) / 27, m: "formula-confusion", f: "You forgot the $\\frac{1}{3}$: this is a cone." });
      params = { kind, D, H };
    } else if (kind === "cup") {
      const r = rng.pick([3, 3.5, 4, 4.5, 5]);
      const h = rng.pick([8, 9, 10, 11, 12]);
      value = (PI * r * r * h) / 3;
      prompt = `A paper cup is shaped like a cone (with the point down). The rim has a radius of ${r} cm and the cup is ${h} cm deep. How many milliliters of water does the cup hold when it is full? (1 cm$^3$ = 1 mL.) ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ mL}`;
      hints = ["Capacity is the volume.", "$V = \\frac{1}{3}\\pi r^2 h$ with the depth as the height.", `$V = \\frac{1}{3}\\pi(${r})^2(${h})$.`];
      solution = [{ text: "Volume of a cone.", math: `V = \\frac{1}{3}\\pi(${r})^2(${h})` }, { text: "Evaluate and round (1 cm$^3$ = 1 mL).", math: `V \\approx ${rtext(value, 1)}\\text{ mL}` }];
      list.push({ v: PI * r * r * h, m: "formula-confusion", f: "You forgot the $\\frac{1}{3}$." });
      list.push({ v: (PI * (2 * r) ** 2 * h) / 3, m: "radius-diameter", f: "You doubled the radius. The ${r} cm is already the radius.".replace("${r}", String(r)) });
      params = { kind, r, h };
    } else if (kind === "tent") {
      const s = rng.pick([6, 8, 10, 12]);
      const h = rng.pick([4, 5, 6, 7]);
      const l = Math.hypot(h, s / 2);
      value = 2 * s * l;
      prompt = `A tent is shaped like a regular square pyramid with a base edge of ${s} feet and a height of ${h} feet at the center. The four triangular sides are made of canvas (the floor is not). How many square feet of canvas are needed? ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ ft}^{2}`;
      hints = ["Canvas covers the lateral surface (4 triangles).", `Slant height: $\\ell = \\sqrt{h^2 + (s/2)^2} = \\sqrt{${h}^2 + ${s / 2}^2}$.`, "$L = \\frac{1}{2}p\\ell = 2s\\ell$."];
      solution = [
        { text: "Slant height of a triangular face.", math: `\\ell = \\sqrt{${h}^2 + ${s / 2}^2} = \\sqrt{${h * h + (s / 2) ** 2}} \\approx ${l.toFixed(4)}\\text{ ft}` },
        { text: "Lateral area = half the perimeter times the slant height.", math: `L = \\frac{1}{2}(${4 * s})(${l.toFixed(4)}) \\approx ${rtext(value, 1)}\\text{ ft}^2` },
      ];
      list.push({ v: 2 * s * h, m: "slant-vs-height", f: "You used the height instead of the slant height." });
      list.push({ v: 2 * s * l + s * s, m: "concept-misread", f: "The floor is not canvas, so do not add the base." });
      list.push({ v: 2 * s * Math.hypot(h, s), m: "slant-vs-height", f: "The slant height uses HALF the base edge." });
      params = { kind, s, h };
    } else if (kind === "roof") {
      const D = rng.pick([30, 36, 40, 44]);
      const H = rng.pick([12, 15, 18, 20]);
      const r = D / 2;
      const l = Math.hypot(r, H);
      value = PI * r * l;
      prompt = `A silo has a conical roof with a diameter of ${D} feet and a vertical height of ${H} feet. How many square feet of roofing are needed to cover the roof (the curved surface only)? ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ ft}^{2}`;
      hints = ["Roofing covers the lateral surface.", `Radius ${r}. Find the slant height with $\\ell = \\sqrt{r^2 + h^2}$.`, "$L = \\pi r \\ell$. Keep the unrounded slant height."];
      solution = [
        { text: "Slant height.", math: `\\ell = \\sqrt{${r}^2 + ${H}^2} \\approx ${l.toFixed(4)}\\text{ ft}` },
        { text: "Lateral area of the cone.", math: `L = \\pi r \\ell = \\pi(${r})(${l.toFixed(4)}) \\approx ${rtext(value, 1)}\\text{ ft}^2` },
      ];
      list.push({ v: PI * r * H, m: "slant-vs-height", f: "You used the vertical height instead of the slant height." });
      list.push({ v: PI * D * l, m: "radius-diameter", f: "You used the diameter as the radius." });
      list.push({ v: PI * r * l + PI * r * r, m: "concept-misread", f: "Roofing does not include the base circle." });
      params = { kind, D, H };
    } else if (kind === "funnel") {
      const r = rng.pick([6, 8, 9, 10, 12]);
      const h = rng.pick([12, 15, 16, 18, 20]);
      const full = (PI * r * r * h) / 3;
      value = full / 8;
      prompt = `A funnel is a cone (point down) with a rim radius of ${r} cm and a height of ${h} cm. It is filled with water to exactly half of its height. How many cubic centimeters of water are in the funnel? ${roundInstruction(1)}`;
      display = `\\approx ${rtext(value, 1)}\\text{ cm}^{3}`;
      hints = ["The water forms a smaller cone similar to the funnel.", "Halving the height also halves the radius of the water's surface.", `Water cone: radius ${r / 2}, height ${h / 2}. Use $V = \\frac{1}{3}\\pi r^2 h$.`];
      solution = [
        { text: "Similar triangles: at half the height, the water's surface has half the radius.", math: `r_w = ${r / 2},\\quad h_w = ${h / 2}` },
        { text: "Volume of the water cone.", math: `V = \\frac{1}{3}\\pi(${r / 2})^2(${h / 2}) \\approx ${rtext(value, 1)}\\text{ cm}^3` },
        { text: "Check: it is $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$ of the full funnel." },
      ];
      list.push({ v: full / 2, m: "concept-misread", f: "Half the height does NOT mean half the volume: the radius shrinks too (volume scales with the cube)." });
      list.push({ v: (PI * r * r * (h / 2)) / 3, m: "concept-misread", f: "You halved the height but kept the full radius. The water's surface is a smaller circle." });
      list.push({ v: full / 4, m: "formula-confusion", f: "Volume scales with the CUBE of the scale factor: $\\left(\\frac{1}{2}\\right)^3$, not squared." });
      params = { kind, r, h };
    } else {
      const D = rng.pick([30, 36, 40, 44]);
      const H = rng.pick([12, 15, 16, 18]);
      const cover = rng.pick([30, 32, 33, 35]);
      const r = D / 2;
      const l = Math.hypot(r, H);
      const area = PI * r * l;
      const bundles = Math.ceil(area / cover);
      places = 0;
      value = bundles;
      prompt = `A conical roof has a base diameter of ${D} feet and a vertical height of ${H} feet. Shingles are sold in bundles that each cover ${cover} square feet. What is the smallest number of bundles that will cover the entire curved roof?`;
      display = `${bundles}\\text{ bundles}`;
      answerOverride = undefined;
      hints = ["Find the roof's lateral area first.", `$\\ell = \\sqrt{${r}^2 + ${H}^2}$ and $L = \\pi r \\ell$.`, "You can only buy whole bundles: round UP."];
      solution = [
        { text: "Slant height.", math: `\\ell = \\sqrt{${r}^2 + ${H}^2} \\approx ${l.toFixed(3)}\\text{ ft}` },
        { text: "Roof area.", math: `L = \\pi(${r})(${l.toFixed(3)}) \\approx ${area.toFixed(1)}\\text{ ft}^2` },
        { text: `Divide by the coverage per bundle and round UP to a whole bundle.`, math: `\\frac{${area.toFixed(1)}}{${cover}} \\approx ${(area / cover).toFixed(2)} \\;\\Rightarrow\\; ${bundles}` },
      ];
      list.push({ v: Math.round(area / cover) === bundles ? bundles - 1 : Math.round(area / cover), m: "rounding", f: "You can't buy part of a bundle: round UP to the next whole number." });
      list.push({ v: Math.ceil((PI * r * H) / cover), m: "slant-vs-height", f: "You used the vertical height instead of the slant height." });
      list.push({ v: Math.ceil((PI * r * l + PI * r * r) / cover), m: "concept-misread", f: "Only the curved roof is covered: do not add the base circle." });
      params = { kind, D, H, cover };
    }
    const D2 = new Distractors(value, kind === "bundles" ? 0.5 : 10 ** -places);
    for (const l of list) {
      if (kind === "bundles") D2.exact(l.v, l.m, l.f);
      else D2.dec(l.v, places, l.m, l.f);
    }
    return {
      prompt,
      answer: answerOverride ?? (kind === "bundles" ? numExact(frac(value)) : numRounded(value, places)),
      answerDisplay: display,
      hints,
      solution,
      distractors: D2.list(),
      misconceptions: ["formula-confusion", "slant-vs-height", "radius-diameter"],
      calculator: "required",
      inputHint: kind === "bundles" ? "A whole number" : "A decimal number",
      params: { ...params, value, places },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    let want = NaN;
    switch (p.kind) {
      case "gravel":
        want = (PI * (Number(p.D) / 2) ** 2 * Number(p.H)) / 81;
        break;
      case "cup":
        want = (PI * Number(p.r) ** 2 * Number(p.h)) / 3;
        break;
      case "tent":
        want = Number(p.s) * 2 * Math.sqrt(Number(p.h) ** 2 + Number(p.s) ** 2 / 4);
        break;
      case "roof":
        want = PI * (Number(p.D) / 2) * Math.hypot(Number(p.D) / 2, Number(p.H));
        break;
      case "funnel":
        want = (PI * (Number(p.r) / 2) ** 2 * (Number(p.h) / 2)) / 3;
        break;
      case "bundles":
        want = Math.ceil((PI * (Number(p.D) / 2) * Math.hypot(Number(p.D) / 2, Number(p.H))) / Number(p.cover));
        break;
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

export const TEMPLATES_PYRAMID_CONE = [cone, pyramid, pyramidConeWord];
