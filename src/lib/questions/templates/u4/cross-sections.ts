import { frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import type { ChoiceOption, Diagram, GeoElement, QuestionTemplate } from "../../types";
import { Distractors, LENGTH_UNITS, PI, approxEq, numPi, pickTriple, ut } from "./shared";

/* ------------------------------------------------------------------ */
/* Slicing solids                                                      */
/* ------------------------------------------------------------------ */

type SolidKey = "cube" | "box" | "cylinder" | "cone" | "sphere" | "square-pyramid" | "tri-prism" | "hex-prism" | "cube-hole" | "sphere-hole" | "cylinder-cone-hole";

interface SliceCase {
  level: 1 | 2 | 3 | 4;
  solid: SolidKey;
  cut: string;
  answer: string;
  why: string;
  wrong: string[];
}

const CASES: SliceCase[] = [
  { level: 1, solid: "cube", cut: "a plane parallel to the base slices the cube", answer: "square", why: "Every horizontal slice of a cube is a copy of its square face.", wrong: ["triangle", "circle", "rectangle that is not a square"] },
  { level: 1, solid: "cylinder", cut: "a plane parallel to the circular bases slices the cylinder", answer: "circle", why: "A slice parallel to the bases is congruent to a base.", wrong: ["rectangle", "ellipse", "triangle"] },
  { level: 1, solid: "cone", cut: "a plane parallel to the base slices the cone (not through the apex)", answer: "circle", why: "A cut parallel to the base of a cone is a smaller circle.", wrong: ["triangle", "ellipse", "rectangle"] },
  { level: 1, solid: "sphere", cut: "a plane slices the sphere (in any direction)", answer: "circle", why: "Every plane cut of a sphere is a circle.", wrong: ["ellipse", "square", "triangle"] },
  { level: 1, solid: "box", cut: "a plane parallel to the base slices the rectangular prism", answer: "rectangle", why: "A cut parallel to the base is congruent to the rectangular base.", wrong: ["triangle", "circle", "trapezoid"] },
  { level: 1, solid: "cylinder", cut: "a vertical plane through the axis (perpendicular to the bases) slices the cylinder", answer: "rectangle", why: "The slice is as wide as the diameter and as tall as the cylinder.", wrong: ["circle", "ellipse", "triangle"] },
  { level: 1, solid: "square-pyramid", cut: "a plane parallel to the base slices the pyramid (not through the apex)", answer: "square", why: "Slices parallel to the base of a pyramid match the base shape, only smaller.", wrong: ["triangle", "trapezoid", "circle"] },
  { level: 1, solid: "tri-prism", cut: "a plane parallel to the two triangular bases slices the prism", answer: "triangle", why: "A slice parallel to the bases is congruent to a base.", wrong: ["rectangle", "trapezoid", "circle"] },
  { level: 2, solid: "cone", cut: "a vertical plane through the apex (perpendicular to the base) slices the cone", answer: "triangle", why: "The slice contains the apex and a diameter of the base: an isosceles triangle.", wrong: ["circle", "ellipse", "rectangle"] },
  { level: 2, solid: "square-pyramid", cut: "a vertical plane through the apex and the midpoints of two opposite base edges slices the pyramid", answer: "triangle", why: "A slice through the apex perpendicular to the base is a triangle.", wrong: ["square", "trapezoid", "rectangle"] },
  { level: 2, solid: "tri-prism", cut: "a plane perpendicular to the bases and parallel to one of the rectangular faces slices the prism", answer: "rectangle", why: "The slice is as long as the prism, and its other side is a segment of the triangular base that is parallel to that face, so it is a rectangle.", wrong: ["triangle", "trapezoid", "pentagon"] },
  { level: 2, solid: "cylinder", cut: "a vertical plane parallel to the axis, but not through it, slices the cylinder", answer: "rectangle", why: "Every vertical cut parallel to the axis is a rectangle as tall as the cylinder.", wrong: ["circle", "ellipse", "triangle"] },
  { level: 2, solid: "hex-prism", cut: "a plane parallel to the two bases slices the prism", answer: "hexagon", why: "A slice parallel to the bases is congruent to a base.", wrong: ["rectangle", "triangle", "circle"] },
  { level: 2, solid: "cube", cut: "a plane perpendicular to the base slices the cube through two opposite vertical edges (a diagonal plane)", answer: "rectangle that is not a square", why: "The slice is as tall as the cube but as wide as the face diagonal, which is longer than the edge.", wrong: ["square", "triangle", "trapezoid"] },
  { level: 3, solid: "cone", cut: "a plane that is tilted, not parallel to the base, misses the apex and does not touch the base, slices the cone", answer: "ellipse", why: "A tilted cut that stays on the lateral surface closes into an oval, an ellipse.", wrong: ["circle", "triangle", "rectangle"] },
  { level: 3, solid: "cylinder", cut: "a tilted plane that crosses only the curved surface (it does not touch either base) slices the cylinder", answer: "ellipse", why: "A tilted cut of the curved surface is an ellipse.", wrong: ["circle", "rectangle", "triangle"] },
  { level: 3, solid: "cube", cut: "a plane passing through three vertices that are all adjacent to the same vertex slices off a corner of the cube", answer: "triangle", why: "It cuts three faces along three diagonals: an equilateral triangle.", wrong: ["square", "rectangle", "hexagon"] },
  { level: 3, solid: "square-pyramid", cut: "a plane perpendicular to the base, parallel to one base edge, and not through the apex slices the pyramid", answer: "trapezoid", why: "The slice has two parallel sides (on the base and on the opposite faces) and two slanted sides: a trapezoid.", wrong: ["triangle", "rectangle", "square"] },
  { level: 3, solid: "cube-hole", cut: "a horizontal plane (parallel to the top face) slices the solid", answer: "square with a circular hole in the middle", why: "The slice is the square face with a circle removed where the hole is.", wrong: ["square", "circle", "rectangle"] },
  { level: 3, solid: "cube-hole", cut: "a vertical plane through the center, parallel to a side face, slices the solid", answer: "two rectangles separated by a gap", why: "The plane passes through the hole, so the middle strip of the rectangle is missing.", wrong: ["one solid rectangle", "square with a circular hole in the middle", "ellipse"] },
  { level: 4, solid: "sphere-hole", cut: "a horizontal plane near the middle of the solid slices it", answer: "ring (a circle with a smaller circle removed)", why: "The slice is a disk with a circular hole where the drill passed through: an annulus.", wrong: ["circle", "ellipse", "two rectangles separated by a gap"] },
  { level: 4, solid: "cube", cut: "a plane passes through the midpoints of six of the cube's edges", answer: "regular hexagon", why: "That plane meets all six faces, producing a six-sided slice.", wrong: ["square", "triangle", "pentagon"] },
  { level: 4, solid: "cylinder-cone-hole", cut: "a horizontal plane halfway up slices the solid", answer: "ring (a circle with a smaller circle removed)", why: "Halfway up, the cavity is a smaller circle, so the slice is a disk with a circular hole.", wrong: ["circle", "triangle", "rectangle"] },
  { level: 4, solid: "cone", cut: "a plane through the apex, tilted so that it is not perpendicular to the base but still crosses the base, slices the cone", answer: "triangle", why: "Any plane through the apex that crosses the base gives a triangle.", wrong: ["circle", "ellipse", "trapezoid"] },
];

function solidDiagram(solid: SolidKey, rngInts: number[], unit: string): Diagram | undefined {
  const [a, b, c] = rngInts;
  const P = (v: number | undefined) => `${v} ${unit}`;
  switch (solid) {
    case "cube":
      return { type: "solid", solid: "rect-prism", labels: { l: P(a), w: P(a), h: P(a) } };
    case "box":
      return { type: "solid", solid: "rect-prism", labels: { l: P(a), w: P(b), h: P(c) } };
    case "cylinder":
      return { type: "solid", solid: "cylinder", labels: { r: P(a), h: P(b) } };
    case "cone":
      return { type: "solid", solid: "cone", labels: { r: P(a), h: P(b) } };
    case "sphere":
      return { type: "solid", solid: "sphere", labels: { r: P(a) } };
    case "square-pyramid":
      return { type: "solid", solid: "square-pyramid", labels: { s: P(a * 2), h: P(b) } };
    case "tri-prism":
      return { type: "solid", solid: "tri-prism", labels: { l: P(b) } };
    default:
      return undefined;
  }
}

const SOLID_NAME: Record<SolidKey, (d: number[], u: string) => string> = {
  cube: (d, u) => `a cube with edges of ${d[0]} ${u}`,
  box: (d, u) => `a rectangular prism that is ${d[0]} ${u} by ${d[1]} ${u} by ${d[2]} ${u}`,
  cylinder: (d, u) => `a cylinder with radius ${d[0]} ${u} and height ${d[1]} ${u}`,
  cone: (d, u) => `a right cone with radius ${d[0]} ${u} and height ${d[1]} ${u}`,
  sphere: (d, u) => `a sphere with radius ${d[0]} ${u}`,
  "square-pyramid": (d, u) => `a square pyramid with base edge ${d[0] * 2} ${u} and height ${d[1]} ${u}`,
  "tri-prism": (d, u) => `a triangular prism with length ${d[1]} ${u}`,
  "hex-prism": (d, u) => `a regular hexagonal prism with base edge ${d[0]} ${u} and height ${d[1]} ${u}`,
  "cube-hole": (d, u) => `a cube with edges of ${d[0] + 6} ${u} that has a cylindrical hole drilled straight down through its center`,
  "sphere-hole": (d, u) => `a sphere with radius ${d[0] + 5} ${u} that has a narrow cylindrical hole drilled straight through its center from top to bottom`,
  "cylinder-cone-hole": (d, u) => `a cylinder with radius ${d[0] + 2} ${u} and height ${d[1] + 6} ${u} that has a cone-shaped cavity cut into it from the top (the cone's base is the cylinder's top face and its tip touches the bottom face)`,
};

export const sliceSolids: QuestionTemplate = {
  id: "u4.cross-sections.slices",
  skillId: "u4.cross-sections",
  title: "Cross sections of solids",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice", "geometry"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const pool = CASES.filter((c) => c.level === difficulty);
    const c = rng.pick(pool);
    const dims = [rng.int(2, 9), rng.int(3, 12), rng.int(2, 10)];
    const solidText = SOLID_NAME[c.solid](dims, unit);
    const items = rng.shuffle([{ l: c.answer, ok: true }, ...c.wrong.map((w) => ({ l: w, ok: false }))]);
    const options: ChoiceOption[] = items.map((it, i) => ({
      id: `o${i}`,
      label: it.l,
      misconception: it.ok ? undefined : "concept-misread",
      feedback: it.ok ? undefined : `Not quite. ${c.why} Picture the plane cutting the solid and look at the flat shape it leaves on the cut face.`,
    }));
    const cid = options[items.findIndex((it) => it.ok)]!.id;
    return {
      prompt: `Consider ${solidText}. Suppose ${c.cut}. What is the shape of the cross section?`,
      diagram: solidDiagram(c.solid, dims, unit),
      answer: { kind: "choice", options, correct: cid, display: `\\text{${c.answer}}` },
      answerDisplay: `\\text{${c.answer}}`,
      hints: [
        "A cross section is the flat 2-D shape where the plane meets the solid.",
        "Imagine the cut in your head and sketch the face you would see on the cut surface.",
        c.why,
      ],
      solution: [{ text: `The solid is ${solidText}, and ${c.cut}.` }, { text: `${c.why} So the cross section is: ${c.answer}.` }],
      misconceptions: ["concept-misread"],
      params: { solid: c.solid, answer: c.answer, cut: c.cut },
    };
  },
  verify(q) {
    const p = q.params as { answer: string };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const correct = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct);
    return correct && correct.label === p.answer ? [] : ["correct option label does not match the case answer"];
  },
};

/* ------------------------------------------------------------------ */
/* Which shapes are possible?                                          */
/* ------------------------------------------------------------------ */

const POSSIBLE: Record<string, { yes: string[]; no: string[] }> = {
  cube: { yes: ["triangle", "square", "rectangle", "pentagon", "hexagon"], no: ["circle", "ellipse", "heptagon", "octagon"] },
  cone: { yes: ["circle", "ellipse", "triangle"], no: ["rectangle", "square", "hexagon", "pentagon"] },
  sphere: { yes: ["circle"], no: ["ellipse", "triangle", "square", "rectangle", "hexagon"] },
};

export const possibleShapes: QuestionTemplate = {
  id: "u4.cross-sections.possible",
  skillId: "u4.cross-sections",
  title: "Which shapes can be cross sections?",
  difficulties: [3, 4],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const solid = difficulty === 3 ? rng.pick(["cone", "sphere", "cube"]) : rng.pick(["cube", "cone"]);
    const unit = rng.pick(LENGTH_UNITS);
    const d1 = rng.int(3, 12);
    const d2 = rng.int(4, 14);
    const bank = POSSIBLE[solid]!;
    const nYes = Math.min(bank.yes.length, solid === "sphere" ? 1 : rng.int(2, 3));
    const yes = rng.sample(bank.yes, nYes);
    const no = rng.sample(bank.no, Math.min(bank.no.length, solid === "sphere" ? 4 : 5 - nYes));
    const chosen = rng.shuffle([...yes.map((l) => ({ l, ok: true })), ...no.map((l) => ({ l, ok: false }))]);
    const reasons: Record<string, string> = {
      cube: "A plane can cut a cube in a triangle (a corner), a square or rectangle (parallel to a face), a pentagon or a hexagon (it crosses 5 or 6 faces). A cube has only 6 flat faces, so a slice has at most 6 sides, and it can never be curved.",
      cone: "A cone's cross sections are circles (parallel to the base), ellipses (tilted cuts), and triangles (through the apex). A cone has a circular base and a pointed side, so it can never give a rectangle, square, or polygon with more than 3 sides. (Cuts parallel to a slant line give parabola-shaped pieces, which are not among the options.)",
      sphere: "Every plane slice of a sphere is a circle (or a single point if it just touches).",
    };
    const options: ChoiceOption[] = chosen.map((it, i) => ({
      id: `o${i}`,
      label: it.l,
      misconception: it.ok ? undefined : "concept-misread",
      feedback: it.ok ? undefined : `A ${it.l} cannot be a cross section of a ${solid}. ${reasons[solid]}`,
    }));
    const correct = chosen.map((it, i) => (it.ok ? `o${i}` : "")).filter(Boolean);
    const name = solid === "cube" ? `a cube with edges of ${d1} ${unit}` : solid === "cone" ? `a cone with radius ${d1} ${unit} and height ${d2} ${unit}` : `a sphere with radius ${d1} ${unit}`;
    return {
      prompt: `A plane can slice ${name} at any angle and position. Select ALL of the shapes that can be a cross section of ${name}.`,
      answer: { kind: "multi", options, correct, display: yes.map((y) => `\\text{${y}}`).join(",\\; ") },
      answerDisplay: yes.map((y) => `\\text{${y}}`).join(",\\; "),
      hints: ["Think about what faces the plane can cross and how many sides the slice can have.", reasons[solid]!, `${nYes === 1 ? "Exactly one" : nYes} of the options can occur.`],
      solution: [{ text: reasons[solid]! }, { text: `So the possible shapes are: ${yes.join(", ")}.` }],
      misconceptions: ["concept-misread"],
      params: { solid, yes, no },
    };
  },
  verify(q) {
    const p = q.params as { solid: string; yes: string[]; no: string[] };
    if (q.answer.kind !== "multi") return ["expected multi"];
    const bank = POSSIBLE[p.solid]!;
    const out: string[] = [];
    for (const y of p.yes) if (!bank.yes.includes(y)) out.push(`${y} is not a valid ${p.solid} cross section`);
    for (const n of p.no) if (bank.yes.includes(n)) out.push(`${n} is wrongly listed as impossible`);
    const correctLabels = q.answer.correct.map((id) => q.answer.kind === "multi" ? q.answer.options.find((o) => o.id === id)!.label : "").sort();
    if (correctLabels.join() !== [...p.yes].sort().join()) out.push("correct ids do not match the yes list");
    return out;
  },
};

/* ------------------------------------------------------------------ */
/* Solids of revolution                                                */
/* ------------------------------------------------------------------ */

interface RotCase {
  level: 2 | 3 | 4;
  region: (d: number[], u: string) => string;
  answer: string;
  why: string;
  wrong: string[];
}

const ROT: RotCase[] = [
  { level: 2, region: (d, u) => `a rectangle ${d[0]} ${u} wide and ${d[1]} ${u} tall, rotated 360 degrees about one of its sides`, answer: "cylinder", why: "The side that is the axis stays put, and the opposite side traces out the curved surface at a fixed distance.", wrong: ["cone", "sphere", "cube"] },
  { level: 2, region: (d, u) => `a right triangle with legs of ${d[0]} ${u} and ${d[1]} ${u}, rotated 360 degrees about one of its legs`, answer: "cone", why: "The leg on the axis becomes the height, and the other leg sweeps out the circular base.", wrong: ["cylinder", "sphere", "pyramid"] },
  { level: 2, region: (d, u) => `a semicircle with radius ${d[0]} ${u}, rotated 360 degrees about its straight edge (the diameter)`, answer: "sphere", why: "Each point of the arc sweeps a circle around the diameter.", wrong: ["hemisphere", "cone", "cylinder"] },
  { level: 2, region: (d, u) => `an isosceles triangle with base ${2 * d[0]} ${u} and height ${d[1]} ${u}, rotated 360 degrees about its line of symmetry (the altitude to the base)`, answer: "cone", why: "The altitude is the axis; the half-base sweeps the circular base.", wrong: ["cylinder", "sphere", "double cone (two cones joined at their bases)"] },
  { level: 3, region: (d, u) => `a quarter circle (a quarter of a disk) with radius ${d[0]} ${u}, rotated 360 degrees about one of its straight edges`, answer: "hemisphere", why: "A quarter disk turned about one of its radii sweeps half of a ball.", wrong: ["sphere", "cone", "cylinder"] },
  { level: 3, region: (d, u) => `a right trapezoid whose two parallel sides are ${d[0]} ${u} and ${d[0] + 3} ${u}, rotated 360 degrees about its perpendicular leg (height ${d[1]} ${u})`, answer: "cone with its tip cut off (a frustum)", why: "The perpendicular leg is the axis; the parallel sides become the two circular faces of different sizes.", wrong: ["cylinder", "cone", "sphere"] },
  { level: 3, region: (d, u) => `a rectangle ${d[0]} ${u} wide and ${d[1]} ${u} tall, rotated 360 degrees about a line parallel to its height that is ${d[2]} ${u} to the left of the rectangle (not touching it)`, answer: "hollow cylinder (a pipe or washer shape)", why: "The gap between the axis and the rectangle becomes a hole through the middle.", wrong: ["cylinder", "cone", "sphere"] },
  { level: 4, region: (d, u) => `a right triangle with legs ${d[0]} ${u} and ${d[1]} ${u}, rotated 360 degrees about its hypotenuse`, answer: "double cone (two cones joined at their bases)", why: "The altitude to the hypotenuse is the shared base radius; the two pieces of the hypotenuse are the cones' heights.", wrong: ["cone", "cylinder", "sphere"] },
  { level: 4, region: (d, u) => `a circle with radius ${d[0]} ${u}, rotated 360 degrees about a line in its plane that is ${d[0] + d[1]} ${u} from its center (the line does not touch the circle)`, answer: "torus (a donut shape)", why: "A circle swept around an outside axis makes a ring-shaped solid with a hole.", wrong: ["sphere", "cylinder", "hollow cylinder (a pipe or washer shape)"] },
  { level: 4, region: (d, u) => `a square with side ${d[0]} ${u}, rotated 360 degrees about a line through two opposite corners (a diagonal)`, answer: "double cone (two cones joined at their bases)", why: "Each half of the square (a right isosceles triangle) turned about the diagonal sweeps a cone.", wrong: ["cylinder", "cone", "sphere"] },
];

export const rotationSolids: QuestionTemplate = {
  id: "u4.cross-sections.rotation",
  skillId: "u4.cross-sections",
  title: "Solids formed by rotating a region",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const c = rng.pick(ROT.filter((r) => r.level === difficulty));
    const dims = [rng.int(2, 8), rng.int(3, 12), rng.int(1, 4)];
    const text = c.region(dims, unit);
    const items = rng.shuffle([{ l: c.answer, ok: true }, ...c.wrong.map((w) => ({ l: w, ok: false }))]);
    const options: ChoiceOption[] = items.map((it, i) => ({
      id: `o${i}`,
      label: it.l,
      misconception: it.ok ? undefined : "concept-misread",
      feedback: it.ok ? undefined : `Picture the region spinning around the axis. ${c.why}`,
    }));
    const cid = options[items.findIndex((it) => it.ok)]!.id;
    return {
      prompt: `Consider ${text}. What 3-D solid is formed?`,
      answer: { kind: "choice", options, correct: cid, display: `\\text{${c.answer}}` },
      answerDisplay: `\\text{${c.answer}}`,
      hints: ["Imagine spinning the flat shape around the axis: the solid is everything the region sweeps through.", "Ask what shape each point of the region traces: a circle around the axis.", c.why],
      solution: [{ text: `Spin ${text}.` }, { text: `${c.why} The result is a ${c.answer}.` }],
      misconceptions: ["concept-misread"],
      params: { answer: c.answer },
    };
  },
  verify(q) {
    const p = q.params as { answer: string };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const correct = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct);
    return correct && correct.label === p.answer ? [] : ["correct option mismatch"];
  },
};

/* ------------------------------------------------------------------ */

type RVMode = "rect" | "tri-leg" | "semi" | "trap" | "washer" | "tri-hyp";

/**
 * The flat region next to its axis of rotation, drawn to scale: `dims` are the numeric
 * lengths of the region and one common scale factor is used for both directions.
 */
function regionDiagram(mode: RVMode, labels: { a: string; b?: string; c?: string }, dims: number[]): Diagram {
  const els: GeoElement[] = [];
  const AX = 60; // x of the vertical axis
  const BASE = 140; // y of the bottom of the region
  const axisLine: GeoElement = { kind: "segment", from: [AX, 20], to: [AX, 150], dashed: true, tone: "danger" };
  const axisLabel: GeoElement = { kind: "label", at: [46, 12], text: "axis", tone: "danger" };
  const fit = (wide: number, tall: number) => Math.min(150 / wide, 100 / tall);
  if (mode === "rect") {
    const [w, h] = dims as [number, number];
    const s = fit(w, h);
    const x1 = AX + w * s;
    const y0 = BASE - h * s;
    els.push({ kind: "polygon", points: [[AX, y0], [x1, y0], [x1, BASE], [AX, BASE]], tone: "accent" }, axisLine);
    els.push({ kind: "label", at: [(AX + x1) / 2, y0 - 12], text: labels.a }, { kind: "label", at: [x1 + 22, (y0 + BASE) / 2], text: labels.b ?? "" }, axisLabel);
  } else if (mode === "tri-leg") {
    const [rad, hAx] = dims as [number, number];
    const s = fit(rad, hAx);
    const x1 = AX + rad * s;
    const y0 = BASE - hAx * s;
    els.push({ kind: "polygon", points: [[AX, BASE], [x1, BASE], [AX, y0]], tone: "accent" }, axisLine);
    els.push({ kind: "label", at: [(AX + x1) / 2, BASE + 18], text: labels.a }, { kind: "label", at: [AX - 24, (y0 + BASE) / 2], text: labels.b ?? "" }, axisLabel);
  } else if (mode === "semi") {
    els.push({ kind: "arc", center: [AX, 85], r: 65, startDeg: -90, endDeg: 90, tone: "accent" }, { kind: "segment", from: [AX, 20], to: [AX, 150], dashed: true, tone: "danger" });
    els.push({ kind: "label", at: [140, 85], text: labels.a }, axisLabel);
  } else if (mode === "trap") {
    const [r1, r2, h] = dims as [number, number, number];
    const s = fit(r2, h);
    const y0 = BASE - h * s;
    els.push({ kind: "polygon", points: [[AX, BASE], [AX + r2 * s, BASE], [AX + r1 * s, y0], [AX, y0]], tone: "accent" }, axisLine);
    els.push({ kind: "label", at: [AX + (r1 * s) / 2, y0 - 12], text: labels.a }, { kind: "label", at: [AX + (r2 * s) / 2, BASE + 18], text: labels.b ?? "" }, { kind: "label", at: [AX - 20, (y0 + BASE) / 2], text: labels.c ?? "" }, axisLabel);
  } else if (mode === "washer") {
    const [gap, w, h] = dims as [number, number, number];
    const s = fit(gap + w, h);
    const x0 = AX + gap * s;
    const x1 = AX + (gap + w) * s;
    const y0 = BASE - h * s;
    els.push({ kind: "polygon", points: [[x0, y0], [x1, y0], [x1, BASE], [x0, BASE]], tone: "accent" }, axisLine);
    els.push({ kind: "segment", from: [AX, BASE + 6], to: [x0, BASE + 6], tone: "muted" });
    els.push({ kind: "label", at: [(x0 + x1) / 2, y0 - 12], text: labels.a }, { kind: "label", at: [x1 + 22, (y0 + BASE) / 2], text: labels.b ?? "" }, { kind: "label", at: [(AX + x0) / 2, BASE + 20], text: labels.c ?? "" }, axisLabel);
  } else {
    // right triangle, horizontal leg dims[0] (labels.a), vertical leg dims[1] (labels.b); the hypotenuse is the axis
    const [hor, ver] = dims as [number, number];
    const s = fit(hor, ver);
    const x0 = 40;
    const x1 = x0 + hor * s;
    const y0 = BASE - ver * s;
    els.push({ kind: "polygon", points: [[x0, BASE], [x1, BASE], [x0, y0]], tone: "accent" }, { kind: "line", through: [[x0, y0], [x1, BASE]], dashed: true, tone: "danger" });
    els.push({ kind: "label", at: [(x0 + x1) / 2, BASE + 18], text: labels.a }, { kind: "label", at: [x0 - 22, (y0 + BASE) / 2], text: labels.b ?? "" }, { kind: "label", at: [Math.min(x1 + 10, 190), (y0 + BASE) / 2 - 14], text: "axis (hypotenuse)", tone: "danger" });
  }
  return { type: "geometry", width: 260, height: 170, elements: els };
}

export const rotationVolume: QuestionTemplate = {
  id: "u4.cross-sections.rotation-volume",
  skillId: "u4.cross-sections",
  title: "Volume of a solid of revolution",
  difficulties: [3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const modes: Record<number, RVMode[]> = { 3: ["rect", "tri-leg", "semi"], 4: ["trap", "washer", "tri-leg"], 5: ["tri-hyp", "washer", "trap"] };
    const mode = rng.pick(modes[difficulty]!);
    const unit = rng.pick(LENGTH_UNITS);
    const note = "Leave your answer in terms of $\\pi$.";
    let k = frac(0);
    let prompt = "";
    let diagram: Diagram | undefined;
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let dis!: Distractors;
    const params: Record<string, number | string> = { mode };
    const P = (v: number) => `${v} ${unit}`;

    if (mode === "rect") {
      const w = rng.int(2, 8);
      const h = rng.int(3, 12);
      k = frac(w * w * h);
      dis = new Distractors(k.toNumber() * PI, 1e-6).pi(frac(w * h * h), "concept-misread", `The side of length ${h} is the axis here, so it is the HEIGHT; ${w} is the radius.`).pi(frac(w * w * h, 3), "formula-confusion", "The solid is a cylinder (no $\\frac{1}{3}$).").pi(2 * w * h, "formula-confusion", "That is the lateral area formula. Volume is $\\pi r^2 h$.");
      prompt = `A rectangle ${P(w)} wide and ${P(h)} tall is rotated 360 degrees about its ${P(h)} side. Find the volume of the solid formed. ${note}`;
      diagram = regionDiagram("rect", { a: P(w), b: P(h) }, [w, h]);
      hints = ["Name the solid first.", `The ${h}-long side is the axis (height); the width ${w} is the radius.`, `$V = \\pi r^2 h = \\pi(${w})^2(${h})$.`];
      solution = [{ text: "The rectangle spins into a cylinder with radius equal to the width and height equal to the side on the axis." }, { text: "Volume of the cylinder.", math: `V = \\pi(${w})^2(${h}) = ${piTex(k)}${ut(unit, 3)}` }];
      Object.assign(params, { w, h });
    } else if (mode === "tri-leg") {
      const a = rng.int(2, 9);
      const b = 3 * rng.int(1, 4) + (difficulty === 4 ? 0 : 0);
      const axisLeg = rng.chance(0.5) ? "a" : "b";
      // axis along leg (height) hAx, other leg is the radius
      const hAx = axisLeg === "a" ? a : b;
      const rad = axisLeg === "a" ? b : a;
      k = frac(rad * rad * hAx, 3);
      dis = new Distractors(k.toNumber() * PI, 1e-6).pi(frac(hAx * hAx * rad, 3), "concept-misread", "You swapped which leg is the axis. The leg on the axis is the height; the other leg is the radius.").pi(rad * rad * hAx, "formula-confusion", "You forgot the $\\frac{1}{3}$: the solid is a cone.").pi(frac(rad * hAx, 3), "arithmetic", "The radius is squared.");
      prompt = `A right triangle has legs of ${P(a)} and ${P(b)}. It is rotated 360 degrees about the ${P(hAx)} leg. Find the volume of the solid formed. ${note}`;
      diagram = regionDiagram("tri-leg", { a: P(rad), b: P(hAx) }, [rad, hAx]);
      hints = ["The solid is a cone.", `The leg on the axis is the height (${hAx}); the other leg is the radius (${rad}).`, `$V = \\frac{1}{3}\\pi r^2 h$.`];
      solution = [{ text: "Rotating a right triangle about a leg gives a cone: that leg is the height and the other leg is the radius." }, { text: "Volume of the cone.", math: `V = \\frac{1}{3}\\pi(${rad})^2(${hAx}) = ${piTex(k)}${ut(unit, 3)}` }];
      Object.assign(params, { rad, hAx });
    } else if (mode === "semi") {
      const r = 3 * rng.int(1, 4);
      k = frac(4 * r ** 3, 3);
      dis = new Distractors(k.toNumber() * PI, 1e-6).pi(frac(2 * r ** 3, 3), "formula-confusion", "The rotated semicircle makes a WHOLE sphere, not a hemisphere.").pi(frac(4 * r * r, 1), "formula-confusion", "That is the surface area. Volume is $\\frac{4}{3}\\pi r^3$.").pi(frac(4 * (2 * r) ** 3, 3), "radius-diameter", "You used the diameter as the radius.");
      prompt = `A semicircle with radius ${P(r)} is rotated 360 degrees about its straight edge (its diameter). Find the volume of the solid formed. ${note}`;
      diagram = regionDiagram("semi", { a: `r = ${r}` }, [r]);
      hints = ["The solid is a sphere.", "The semicircle's radius is the sphere's radius.", "$V = \\frac{4}{3}\\pi r^3$."];
      solution = [{ text: "Spinning a semicircle about its diameter sweeps out a whole sphere with the same radius." }, { text: "Volume of the sphere.", math: `V = \\frac{4}{3}\\pi(${r})^3 = ${piTex(k)}${ut(unit, 3)}` }];
      Object.assign(params, { r });
    } else if (mode === "trap") {
      const r1 = rng.int(2, 5);
      const r2 = r1 + rng.int(1, 4);
      const h = 3 * rng.int(1, 3);
      k = frac(h * (r1 * r1 + r1 * r2 + r2 * r2), 3);
      dis = new Distractors(k.toNumber() * PI, 1e-6).pi(frac(h * r2 * r2, 3), "concept-misread", "That is the full cone of the bigger radius; subtract (or use the frustum formula) for the missing top.").pi(frac(h * (r1 * r1 + r2 * r2), 3), "formula-confusion", "The frustum formula has a middle term $r_1 r_2$.").pi(frac(h * (r2 * r2 - r1 * r1), 3), "sign-error", "Subtracting the two cones needs the heights of the full cones, not $h$ for both. Use $\\frac{\\pi h}{3}(r_1^2 + r_1 r_2 + r_2^2)$.");
      prompt = `A right trapezoid has parallel sides of ${P(r1)} and ${P(r2)}, and the perpendicular leg between them is ${P(h)} long. It is rotated 360 degrees about that perpendicular leg. Find the volume of the solid formed. ${note}`;
      diagram = regionDiagram("trap", { a: P(r1), b: P(r2), c: P(h) }, [r1, r2, h]);
      hints = ["The solid is a cone with its tip cut off (a frustum).", "Use $V = \\frac{\\pi h}{3}(r_1^2 + r_1 r_2 + r_2^2)$, where $r_1, r_2$ are the radii of the two circular faces.", `$r_1 = ${r1}$, $r_2 = ${r2}$, $h = ${h}$.`];
      solution = [
        { text: "The two parallel sides become the radii of the two circular faces; the leg on the axis is the height." },
        { text: "Frustum volume.", math: `V = \\frac{\\pi(${h})}{3}\\left(${r1}^2 + (${r1})(${r2}) + ${r2}^2\\right)` },
        { text: "Evaluate.", math: `V = \\frac{\\pi(${h})}{3}(${r1 * r1 + r1 * r2 + r2 * r2}) = ${piTex(k)}${ut(unit, 3)}` },
      ];
      Object.assign(params, { r1, r2, h });
    } else if (mode === "washer") {
      const gap = rng.int(1, 4);
      const w = rng.int(2, 5);
      const h = rng.int(3, 9);
      k = frac(((gap + w) ** 2 - gap ** 2) * h);
      dis = new Distractors(k.toNumber() * PI, 1e-6).pi(w * w * h, "concept-misread", "You ignored the gap between the axis and the rectangle: the solid is hollow, with inner radius equal to the gap.").pi((gap + w) ** 2 * h, "concept-misread", "That fills in the hole. Subtract the cylinder of radius equal to the gap.").pi(((gap + w) - gap) ** 2 * h, "distribution", "$(R - r)^2 \\neq R^2 - r^2$: subtract the squares of the radii.");
      prompt = `A rectangle ${P(w)} wide and ${P(h)} tall stands ${P(gap)} to the right of a vertical line, and the rectangle does not touch the line. It is rotated 360 degrees about that line. Find the volume of the solid formed. ${note}`;
      diagram = regionDiagram("washer", { a: P(w), b: P(h), c: P(gap) }, [gap, w, h]);
      hints = ["The solid is a hollow cylinder: a big cylinder with a smaller one removed.", `Outer radius $= ${gap} + ${w} = ${gap + w}$; inner radius $= ${gap}$.`, "$V = \\pi(R^2 - r^2)h$."];
      solution = [
        { text: "Outer and inner radii.", math: `R = ${gap} + ${w} = ${gap + w},\\qquad r = ${gap}` },
        { text: "Big cylinder minus the hole.", math: `V = \\pi(${(gap + w) ** 2} - ${gap * gap})(${h})` },
        { text: "Evaluate.", math: `V = ${piTex(k)}${ut(unit, 3)}` },
      ];
      Object.assign(params, { gap, w, h });
    } else {
      const [a, b, c] = pickTriple(rng, 5, 25);
      // volume = pi a^2 b^2 / (3c): radius = ab/c, total height c
      k = frac(a * a * b * b, 3 * c);
      dis = new Distractors(k.toNumber() * PI, 1e-6).pi(frac(a * a * b, 3), "concept-misread", "That rotates about a LEG. Here the axis is the hypotenuse, so the radius is the altitude to the hypotenuse.").pi(frac(b * b * a, 3), "concept-misread", "That rotates about the other leg. The axis is the hypotenuse.").pi(frac(a * a * b * b, c), "formula-confusion", "You forgot the $\\frac{1}{3}$: the two cones together are $\\frac{1}{3}\\pi r^2 (h_1 + h_2) = \\frac{1}{3}\\pi r^2 c$.");
      prompt = `A right triangle has legs of ${P(a)} and ${P(b)} and a hypotenuse of ${P(c)}. It is rotated 360 degrees about its hypotenuse. Find the volume of the solid formed. ${note}`;
      diagram = regionDiagram("tri-hyp", { a: P(b), b: P(a) }, [b, a]);
      hints = ["The solid is two cones joined at their bases.", `Their shared radius is the altitude to the hypotenuse: $\\frac{ab}{c} = \\frac{${a}\\cdot${b}}{${c}}$.`, `The two cone heights add to the hypotenuse, ${c}: $V = \\frac{1}{3}\\pi r^2(h_1 + h_2) = \\frac{1}{3}\\pi r^2 c$.`];
      solution = [
        { text: "Altitude to the hypotenuse (found from the area two ways: $\\frac{1}{2}ab = \\frac{1}{2}c\\cdot r$).", math: `r = \\frac{ab}{c} = \\frac{${a * b}}{${c}}` },
        { text: "The solid is two cones sharing a base of radius $r$; their heights add up to $c$.", math: `V = \\frac{1}{3}\\pi r^2 (h_1 + h_2) = \\frac{1}{3}\\pi\\left(\\frac{${a * b}}{${c}}\\right)^2(${c})` },
        { text: "Simplify.", math: `V = \\frac{${a * a * b * b}\\pi}{${3 * c}} = ${piTex(k)}${ut(unit, 3)}` },
      ];
      Object.assign(params, { a, b, c });
    }
    return {
      prompt,
      diagram,
      answer: numPi(k),
      answerDisplay: `${piTex(k)}${ut(unit, 3)}`,
      inputHint: "Use pi, e.g. 48pi or 144pi/5",
      hints,
      solution,
      distractors: dis.list(),
      misconceptions: ["formula-confusion", "concept-misread"],
      params: { ...params, k: k.toString() },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const n = (key: string) => Number(p[key]);
    let want = NaN;
    switch (p.mode as RVMode) {
      case "rect":
        want = PI * n("w") ** 2 * n("h");
        break;
      case "tri-leg":
        want = (PI * n("rad") ** 2 * n("hAx")) / 3;
        break;
      case "semi":
        want = (4 / 3) * PI * n("r") ** 3;
        break;
      case "trap":
        // frustum = big cone minus small cone (similar triangles)
        {
          const r1 = n("r1");
          const r2 = n("r2");
          const h = n("h");
          const H = (r2 * h) / (r2 - r1);
          want = (PI / 3) * (r2 * r2 * H - r1 * r1 * (H - h));
        }
        break;
      case "washer":
        want = PI * ((n("gap") + n("w")) ** 2 - n("gap") ** 2) * n("h");
        break;
      case "tri-hyp": {
        const a = n("a");
        const b = n("b");
        const c = n("c");
        const r = (a * b) / c;
        const h1 = Math.sqrt(a * a - r * r);
        const h2 = Math.sqrt(b * b - r * r);
        want = (PI / 3) * r * r * (h1 + h2);
        break;
      }
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

export const TEMPLATES_CROSS = [sliceSolids, possibleShapes, rotationSolids, rotationVolume];
