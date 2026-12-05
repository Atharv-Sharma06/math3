import { Frac, frac } from "@/lib/math/frac";
import type { QuestionTemplate } from "../../types";
import { Distractors, LENGTH_UNITS, PI, abPiParts, approxEq, numAbPi, pickTriple, ut } from "./shared";

type F = Frac | number;
const fr = (v: F): Frac => (v instanceof Frac ? v : frac(v));

/** Distractor helper for a + bπ answers. */
function addAB(d: Distractors, a: F, b: F, mis: Parameters<Distractors["add"]>[2], fb: string): void {
  const p = abPiParts(fr(a), fr(b));
  d.add(p.value, p.plainStr, mis, fb);
}

/* ------------------------------------------------------------------ */

type VKind = "blocks" | "two-cylinders" | "silo" | "icecream" | "hole" | "capsule" | "pyr-cube" | "frustum" | "cyl-cone-hole" | "silo-cone";

export const compositeVolume: QuestionTemplate = {
  id: "u4.composite-solids.volume",
  skillId: "u4.composite-solids",
  title: "Volume of composite solids",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const kinds: Record<number, VKind[]> = {
      2: ["blocks", "two-cylinders"],
      3: ["silo", "icecream"],
      4: ["hole", "capsule", "pyr-cube"],
      5: ["frustum", "cyl-cone-hole", "silo-cone"],
    };
    const kind = rng.pick(kinds[difficulty]!);
    const note = "Leave your answer in terms of $\\pi$ where needed.";
    let a: Frac = frac(0); // rational part
    let b: Frac = frac(0); // coefficient of π
    let prompt = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let dis!: Distractors;
    const params: Record<string, number | string> = { kind };

    const build = () => {
      const p = abPiParts(a, b);
      dis = new Distractors(p.value, 1e-6);
      return p;
    };

    if (kind === "blocks") {
      const l1 = rng.int(6, 12);
      const w = rng.int(3, 8);
      const h1 = rng.int(4, 9);
      const l2 = rng.int(3, 7);
      const h2 = rng.int(2, h1 - 1);
      a = frac(l1 * w * h1 + l2 * w * h2);
      build();
      dis.add(l1 * w * h1 + l2 * w * h2 + 2 * l2 * w * h2, String(l1 * w * h1 + l2 * w * h2 + 2 * l2 * w * h2), "arithmetic", "You counted the second block too many times.");
      dis.add(l1 * w * h1, String(l1 * w * h1), "concept-misread", "You left out the second block.");
      dis.add((l1 + l2) * w * Math.max(h1, h2), String((l1 + l2) * w * Math.max(h1, h2)), "concept-misread", "The two blocks have different heights; find each volume separately and add.");
      prompt = `An L-shaped block is made by joining two rectangular boxes side by side. Box 1 is ${l1} ${unit} long, ${w} ${unit} wide and ${h1} ${unit} tall. Box 2 is ${l2} ${unit} long, ${w} ${unit} wide and ${h2} ${unit} tall. Find the volume of the block.`;
      hints = ["Find the volume of each box and add.", "$V = lwh$ for each box.", `Box 1: ${l1 * w * h1}. Box 2: ${l2 * w * h2}.`];
      solution = [
        { text: "Volume of box 1.", math: `V_1 = ${l1}\\cdot${w}\\cdot${h1} = ${l1 * w * h1}` },
        { text: "Volume of box 2.", math: `V_2 = ${l2}\\cdot${w}\\cdot${h2} = ${l2 * w * h2}` },
        { text: "Add (the boxes only touch, they do not overlap).", math: `V = ${l1 * w * h1 + l2 * w * h2}${ut(unit, 3)}` },
      ];
      Object.assign(params, { l1, w, h1, l2, h2 });
    } else if (kind === "two-cylinders") {
      const r1 = rng.int(3, 8);
      const r2 = rng.int(1, r1 - 1);
      const h1 = rng.int(2, 9);
      const h2 = rng.int(3, 10);
      b = frac(r1 * r1 * h1 + r2 * r2 * h2);
      build();
      addAB(dis, 0, r1 * r1 * h1 + r2 * r2 * (h2 === h1 ? h2 + 1 : h2) + r1 * r1, "arithmetic", "Recompute each cylinder's volume with $\\pi r^2 h$ and add.");
      addAB(dis, 0, r1 * r1 * (h1 + h2), "concept-misread", "The top cylinder is narrower: use its own radius.");
      addAB(dis, 0, frac(r1 * r1 * h1 + r2 * r2 * h2, 3), "formula-confusion", "These are cylinders, not cones: there is no $\\frac{1}{3}$.");
      prompt = `A trophy base is two cylinders stacked on top of each other. The bottom cylinder has radius ${r1} ${unit} and height ${h1} ${unit}. The top cylinder has radius ${r2} ${unit} and height ${h2} ${unit}. Find the total volume. ${note}`;
      hints = ["Volume of each cylinder: $\\pi r^2 h$.", "The two volumes add.", `Bottom: $\\pi(${r1})^2(${h1}) = ${r1 * r1 * h1}\\pi$.`];
      solution = [
        { text: "Bottom cylinder.", math: `V_1 = \\pi(${r1})^2(${h1}) = ${r1 * r1 * h1}\\pi` },
        { text: "Top cylinder.", math: `V_2 = \\pi(${r2})^2(${h2}) = ${r2 * r2 * h2}\\pi` },
        { text: "Add.", math: `V = ${b.toTex()}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { r1, r2, h1, h2 });
    } else if (kind === "silo") {
      const r = 3 * rng.int(1, 3);
      const h = rng.int(4, 14);
      b = frac(r * r * h).add(frac(2 * r ** 3, 3));
      build();
      addAB(dis, 0, frac(r * r * h).add(frac(4 * r ** 3, 3)), "formula-confusion", "A hemisphere is HALF a sphere: $\\frac{2}{3}\\pi r^3$, not $\\frac{4}{3}\\pi r^3$.");
      addAB(dis, 0, frac(r * r * h), "concept-misread", "You left out the hemisphere on top.");
      addAB(dis, 0, frac(r * r * h).add(frac(2 * r * r, 3)), "exponent-rules", "The hemisphere's radius is cubed: $\\frac{2}{3}\\pi r^3$.");
      prompt = `A grain silo is a cylinder with a hemisphere on top. The cylinder and the hemisphere both have radius ${r} ${unit}, and the cylinder is ${h} ${unit} tall. Find the volume of the silo. ${note}`;
      hints = ["Volume = cylinder + hemisphere.", "Cylinder: $\\pi r^2 h$. Hemisphere: $\\frac{1}{2}\\cdot\\frac{4}{3}\\pi r^3 = \\frac{2}{3}\\pi r^3$.", `Cylinder: $${r * r * h}\\pi$. Hemisphere: $\\frac{2}{3}\\pi(${r})^3 = ${frac(2 * r ** 3, 3).toTex()}\\pi$.`];
      solution = [
        { text: "Cylinder.", math: `V_c = \\pi(${r})^2(${h}) = ${r * r * h}\\pi` },
        { text: "Hemisphere (half of a sphere).", math: `V_h = \\frac{2}{3}\\pi(${r})^3 = ${frac(2 * r ** 3, 3).toTex()}\\pi` },
        { text: "Add.", math: `V = ${b.toTex()}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { r, h });
    } else if (kind === "icecream") {
      const r = rng.int(2, 6);
      const h = 3 * rng.int(1, 4) + (rng.chance(0.5) ? 0 : 0);
      b = frac(r * r * h, 3).add(frac(2 * r ** 3, 3));
      build();
      addAB(dis, 0, frac(r * r * h).add(frac(2 * r ** 3, 3)), "formula-confusion", "The cone has a $\\frac{1}{3}$: $\\frac{1}{3}\\pi r^2 h$.");
      addAB(dis, 0, frac(r * r * h, 3).add(frac(4 * r ** 3, 3)), "formula-confusion", "The scoop is a HEMISPHERE (half a sphere): $\\frac{2}{3}\\pi r^3$.");
      addAB(dis, 0, frac(r * r * h, 3), "concept-misread", "You left out the ice cream on top.");
      prompt = `An ice cream cone holds a hemispherical scoop that sits exactly on top of the cone's circular opening. The cone has radius ${r} ${unit} and height ${h} ${unit}. Find the total volume of the cone and scoop together. ${note}`;
      hints = ["Add the volume of the cone and the hemisphere.", "Cone: $\\frac{1}{3}\\pi r^2 h$. Hemisphere: $\\frac{2}{3}\\pi r^3$.", `The hemisphere has the same radius, ${r}.`];
      solution = [
        { text: "Cone.", math: `V_{\\text{cone}} = \\frac{1}{3}\\pi(${r})^2(${h}) = ${frac(r * r * h, 3).toTex()}\\pi` },
        { text: "Hemisphere.", math: `V_{\\text{hemi}} = \\frac{2}{3}\\pi(${r})^3 = ${frac(2 * r ** 3, 3).toTex()}\\pi` },
        { text: "Add.", math: `V = ${b.toTex()}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { r, h });
    } else if (kind === "hole") {
      const l = rng.int(8, 16);
      const w = rng.int(6, 12);
      const h = rng.int(4, 10);
      const r = rng.int(1, Math.floor(Math.min(l, w) / 2) - 1);
      a = frac(l * w * h);
      b = frac(-r * r * h);
      build();
      addAB(dis, l * w * h, r * r * h, "sign-error", "The hole REMOVES material: subtract the cylinder's volume.");
      addAB(dis, l * w * h, -((2 * r) ** 2) * h, "radius-diameter", "You used the hole's diameter as its radius.");
      addAB(dis, 0, -r * r * h, "concept-misread", "You forgot the box's volume: start with the full box, then subtract the hole.");
      prompt = `A rectangular block is ${l} ${unit} long, ${w} ${unit} wide and ${h} ${unit} tall. A cylindrical hole of radius ${r} ${unit} is drilled straight through the block from the top face to the bottom face. Find the volume of the remaining solid. ${note}`;
      hints = ["Remaining volume = box volume - hole volume.", "The hole is a cylinder with the same height as the block.", `Hole: $\\pi(${r})^2(${h}) = ${r * r * h}\\pi$.`];
      solution = [
        { text: "Volume of the full block.", math: `V_{\\text{box}} = ${l}\\cdot${w}\\cdot${h} = ${l * w * h}` },
        { text: "Volume of the cylindrical hole (it goes all the way through, so its height is the block's height).", math: `V_{\\text{hole}} = \\pi(${r})^2(${h}) = ${r * r * h}\\pi` },
        { text: "Subtract.", math: `V = ${l * w * h} - ${r * r * h}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { l, w, h, r });
    } else if (kind === "capsule") {
      const r = 3 * rng.int(1, 2);
      const h = rng.int(4, 12);
      b = frac(r * r * h).add(frac(4 * r ** 3, 3));
      build();
      addAB(dis, 0, frac(r * r * h).add(frac(2 * r ** 3, 3)), "formula-confusion", "A capsule has TWO hemispheres, which together make a whole sphere: $\\frac{4}{3}\\pi r^3$.");
      addAB(dis, 0, frac(r * r * h), "concept-misread", "You left out the two rounded ends.");
      addAB(dis, 0, frac(r * r * (h + 2 * r)), "formula-confusion", "The ends are hemispheres, not cylinders.");
      prompt = `A medicine capsule is a cylinder with a hemisphere attached to each end. The cylindrical part has radius ${r} ${unit} and length ${h} ${unit} (not counting the hemispheres). Find the total volume of the capsule. ${note}`;
      hints = ["Two hemispheres together make one sphere.", "$V = \\pi r^2 h + \\frac{4}{3}\\pi r^3$.", `Cylinder: $${r * r * h}\\pi$. Sphere: $\\frac{4}{3}\\pi(${r})^3 = ${frac(4 * r ** 3, 3).toTex()}\\pi$.`];
      solution = [
        { text: "Cylinder.", math: `V_c = \\pi(${r})^2(${h}) = ${r * r * h}\\pi` },
        { text: "Two hemispheres make one sphere.", math: `V_s = \\frac{4}{3}\\pi(${r})^3 = ${frac(4 * r ** 3, 3).toTex()}\\pi` },
        { text: "Add.", math: `V = ${b.toTex()}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { r, h });
    } else if (kind === "pyr-cube") {
      const s = rng.int(3, 10);
      const h = rng.int(2, 9);
      a = frac(s ** 3).add(frac(s * s * h, 3));
      build();
      dis.add(s ** 3 + s * s * h, String(s ** 3 + s * s * h), "formula-confusion", "The pyramid's volume has a $\\frac{1}{3}$.");
      dis.add(s ** 3, String(s ** 3), "concept-misread", "You left out the pyramid on top.");
      dis.add(Math.round(((s ** 3 + (s * s * h) / 3) * 10)) / 10 + (s * s), String(Math.round(((s ** 3 + (s * s * h) / 3) * 10)) / 10 + s * s), "arithmetic", "Recheck your arithmetic for each piece.");
      prompt = `A tower is a cube with a square pyramid on top. The cube has edges of ${s} ${unit}. The pyramid's base is the top face of the cube and its height is ${h} ${unit}. Find the total volume.`;
      hints = ["Add the cube's volume and the pyramid's volume.", "Cube: $s^3$. Pyramid: $\\frac{1}{3}Bh$ with $B = s^2$.", `Pyramid: $\\frac{1}{3}(${s * s})(${h})$.`];
      solution = [
        { text: "Cube.", math: `V_{\\text{cube}} = ${s}^3 = ${s ** 3}` },
        { text: "Pyramid with a square base of side $s$.", math: `V_{\\text{pyr}} = \\frac{1}{3}(${s}^2)(${h}) = ${frac(s * s * h, 3).toTex()}` },
        { text: "Add.", math: `V = ${a.toTex()}${ut(unit, 3)}` },
      ];
      Object.assign(params, { s, h });
    } else if (kind === "frustum") {
      const k = rng.pick([2, 3]);
      const hs = rng.int(2, 4);
      const H = k * hs;
      const rs = rng.int(1, 3);
      const R = k * rs;
      // big cone: radius R, height H ; small cone cut off from the top: radius rs, height hs
      b = frac(R * R * H, 3).sub(frac(rs * rs * hs, 3));
      build();
      addAB(dis, 0, frac(R * R * H, 3).sub(frac(rs * rs * (H - hs), 3)), "concept-misread", "The small cone that was removed has height " + hs + " (the part cut off), not the remaining height.");
      addAB(dis, 0, frac(R * R * (H - hs), 3), "concept-misread", "That treats the frustum as a cone with the big radius. Subtract the small cone from the big cone.");
      addAB(dis, 0, frac(R * R * H, 3).add(frac(rs * rs * hs, 3)), "sign-error", "The top piece is REMOVED: subtract its volume.");
      prompt = `A paper cup is a cone frustum: take a cone with a base radius of ${R} ${unit} and a height of ${H} ${unit}, and slice off its pointed top with a cut parallel to the base. The piece cut off is a small cone that is ${hs} ${unit} tall. Find the volume of the frustum that remains. ${note}`;
      hints = ["Frustum = big cone - small cone.", `The small cone is similar to the big one: its height is ${hs} out of ${H}, so its radius is ${rs} out of ${R}.`, `Big cone: $\\frac{1}{3}\\pi(${R})^2(${H})$. Small cone: $\\frac{1}{3}\\pi(${rs})^2(${hs})$.`];
      solution = [
        { text: "Scale factor between the small and big cones.", math: `\\frac{${hs}}{${H}} = \\frac{1}{${k}} \\;\\Rightarrow\\; r_{\\text{small}} = \\frac{${R}}{${k}} = ${rs}` },
        { text: "Volume of the big cone.", math: `V_{\\text{big}} = \\frac{1}{3}\\pi(${R})^2(${H}) = ${frac(R * R * H, 3).toTex()}\\pi` },
        { text: "Volume of the small cone (removed).", math: `V_{\\text{small}} = \\frac{1}{3}\\pi(${rs})^2(${hs}) = ${frac(rs * rs * hs, 3).toTex()}\\pi` },
        { text: "Subtract.", math: `V = ${b.toTex()}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { R, H, rs, hs });
    } else if (kind === "cyl-cone-hole") {
      const r = rng.int(3, 8);
      const h = 3 * rng.int(1, 4);
      b = frac(r * r * h).sub(frac(r * r * h, 3));
      build();
      addAB(dis, 0, frac(r * r * h), "concept-misread", "You forgot to subtract the cone-shaped hole.");
      addAB(dis, 0, frac(r * r * h, 3), "concept-misread", "That is only the cone. Remaining = cylinder - cone.");
      addAB(dis, 0, frac(4 * r * r * h, 3), "sign-error", "The cone is removed, not added.");
      prompt = `A solid wooden cylinder has radius ${r} ${unit} and height ${h} ${unit}. A cone-shaped cavity with the same radius and the same height is carved out of it (its base is the cylinder's top face and its tip touches the bottom face). Find the volume of wood that remains. ${note}`;
      hints = ["Remaining = cylinder - cone.", "Both have the same radius and height, so the cone is $\\frac{1}{3}$ of the cylinder.", `Cylinder: $${r * r * h}\\pi$.`];
      solution = [
        { text: "Cylinder.", math: `V_c = \\pi(${r})^2(${h}) = ${r * r * h}\\pi` },
        { text: "Cone cavity (one third of the cylinder).", math: `V_k = \\frac{1}{3}\\pi(${r})^2(${h}) = ${frac(r * r * h, 3).toTex()}\\pi` },
        { text: "Subtract.", math: `V = ${b.toTex()}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { r, h });
    } else {
      const [r, hc, l] = pickTriple(rng, 5, 30);
      const H = rng.int(4, 12);
      b = frac(r * r * H).add(frac(r * r * hc, 3));
      build();
      addAB(dis, 0, frac(r * r * H).add(frac(r * r * l, 3)), "slant-vs-height", "Volume needs the cone's perpendicular height, not its slant height.");
      addAB(dis, 0, frac(r * r * H).add(frac(r * r * hc)), "formula-confusion", "The cone's volume has a $\\frac{1}{3}$.");
      addAB(dis, 0, frac(r * r * H), "concept-misread", "You left out the conical roof.");
      prompt = `A tower is a cylinder with a cone-shaped roof. Both have radius ${r} ${unit}. The cylindrical part is ${H} ${unit} tall, and the slant height of the roof (from its tip down to the rim) is ${l} ${unit}. Find the total volume of the tower. ${note}`;
      hints = ["First find the height of the cone from the slant height.", `$h^2 + ${r}^2 = ${l}^2$.`, `The cone's height is ${hc}. Add the cone's volume to the cylinder's.`];
      solution = [
        { text: "Height of the cone-shaped roof.", math: `h = \\sqrt{${l}^2 - ${r}^2} = ${hc}` },
        { text: "Cylinder.", math: `V_c = \\pi(${r})^2(${H}) = ${r * r * H}\\pi` },
        { text: "Cone.", math: `V_k = \\frac{1}{3}\\pi(${r})^2(${hc}) = ${frac(r * r * hc, 3).toTex()}\\pi` },
        { text: "Add.", math: `V = ${b.toTex()}\\pi${ut(unit, 3)}` },
      ];
      Object.assign(params, { r, hc, l, H });
    }
    const spec = numAbPi(a, b);
    const parts = abPiParts(a, b);
    return {
      prompt,
      answer: spec,
      answerDisplay: `${parts.tex}${b.isZero() ? "" : ""}${ut(unit, 3)}`.replace(/\\pi\\text/, "\\pi\\text"),
      hints,
      solution,
      distractors: dis.list(),
      misconceptions: ["formula-confusion", "concept-misread", "sign-error"],
      inputHint: b.isZero() ? "A number or fraction" : "Exact form, e.g. 300-45pi or 100pi/3",
      params: { ...params, a: a.toString(), b: b.toString() },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const n = (k: string) => Number(p[k]);
    let want = NaN;
    switch (p.kind as VKind) {
      case "blocks":
        want = n("l1") * n("w") * n("h1") + n("l2") * n("w") * n("h2");
        break;
      case "two-cylinders":
        want = PI * (n("r1") ** 2 * n("h1") + n("r2") ** 2 * n("h2"));
        break;
      case "silo":
        want = PI * n("r") ** 2 * n("h") + 0.5 * ((4 / 3) * PI * n("r") ** 3);
        break;
      case "icecream":
        want = (PI * n("r") ** 2 * n("h")) / 3 + 0.5 * ((4 / 3) * PI * n("r") ** 3);
        break;
      case "hole":
        want = n("l") * n("w") * n("h") - PI * n("r") ** 2 * n("h");
        break;
      case "capsule":
        want = PI * n("r") ** 2 * n("h") + (4 / 3) * PI * n("r") ** 3;
        break;
      case "pyr-cube":
        want = n("s") ** 3 + (n("s") ** 2 * n("h")) / 3;
        break;
      case "frustum":
        want = (PI / 3) * (n("R") ** 2 * n("H") - n("rs") ** 2 * n("hs"));
        break;
      case "cyl-cone-hole":
        want = PI * n("r") ** 2 * n("h") * (2 / 3);
        break;
      case "silo-cone": {
        const hc = Math.sqrt(n("l") ** 2 - n("r") ** 2);
        want = PI * n("r") ** 2 * (n("H") + hc / 3);
        break;
      }
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

type SKind = "silo-sa" | "capsule-sa" | "stacked" | "icecream-sa" | "cube-hole" | "rocket" | "bowl-cut";

export const compositeSurface: QuestionTemplate = {
  id: "u4.composite-solids.surface-area",
  skillId: "u4.composite-solids",
  title: "Surface area of composite solids",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "none",
  seconds: 180,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const kinds: Record<number, SKind[]> = {
      3: ["silo-sa", "capsule-sa", "stacked"],
      4: ["icecream-sa", "cube-hole"],
      5: ["rocket", "bowl-cut"],
    };
    const kind = rng.pick(kinds[difficulty]!);
    const note = "Leave your answer in terms of $\\pi$.";
    let a: Frac = frac(0);
    let b: Frac = frac(0);
    let prompt = "";
    let hints: string[] = [];
    let solution: { text: string; math?: string }[] = [];
    let dis!: Distractors;
    const params: Record<string, number | string> = { kind };
    const build = () => {
      const p = abPiParts(a, b);
      dis = new Distractors(p.value, 1e-6);
    };

    if (kind === "silo-sa") {
      const r = rng.int(3, 9);
      const h = rng.int(4, 14);
      b = frac(2 * r * h + 3 * r * r);
      build();
      addAB(dis, 0, 2 * r * h + 4 * r * r + r * r, "formula-confusion", "The hemisphere's curved surface is HALF a sphere: $2\\pi r^2$ (not $4\\pi r^2$).");
      addAB(dis, 0, 2 * r * h + 2 * r * r, "concept-misread", "The silo's flat bottom is still exposed: add the base circle $\\pi r^2$.");
      addAB(dis, 0, 2 * r * h + 2 * r * r + 2 * r * r, "concept-misread", "Where the hemisphere meets the cylinder there is no circular face: leave it out. Count only the bottom base once.");
      prompt = `A silo is a cylinder with a hemisphere on top. Both have radius ${r} ${unit}, and the cylinder is ${h} ${unit} tall. Find the total surface area of the outside of the silo, including the flat circular bottom. ${note}`;
      hints = ["List the exposed surfaces: the cylinder's side, the hemisphere's curved top, and the bottom circle.", "Hemisphere curved surface: $2\\pi r^2$. Cylinder side: $2\\pi r h$. Bottom: $\\pi r^2$.", "The circle where the hemisphere sits on the cylinder is hidden."];
      solution = [
        { text: "Cylinder's side.", math: `2\\pi(${r})(${h}) = ${2 * r * h}\\pi` },
        { text: "Hemisphere's curved surface (half of $4\\pi r^2$).", math: `2\\pi(${r})^2 = ${2 * r * r}\\pi` },
        { text: "Flat bottom circle.", math: `\\pi(${r})^2 = ${r * r}\\pi` },
        { text: "Add. The joint between hemisphere and cylinder is not exposed.", math: `SA = ${b.toTex()}\\pi${ut(unit, 2)}` },
      ];
      Object.assign(params, { r, h });
    } else if (kind === "capsule-sa") {
      const r = rng.int(2, 7);
      const h = rng.int(4, 12);
      b = frac(2 * r * h + 4 * r * r);
      build();
      addAB(dis, 0, 2 * r * h + 4 * r * r + 2 * r * r, "formula-confusion", "The joined ends are NOT exposed: no flat circles.");
      addAB(dis, 0, 2 * r * h + 2 * r * r, "formula-confusion", "Two hemispheres make a whole sphere: $4\\pi r^2$.");
      addAB(dis, 0, 2 * r * h, "concept-misread", "You left out the rounded ends.");
      prompt = `A capsule is a cylinder with a hemisphere attached to each end. The cylindrical part has radius ${r} ${unit} and length ${h} ${unit} (not counting the hemispheres). Find the total outside surface area. ${note}`;
      hints = ["Two hemispheres together make a sphere.", "Outside surface = cylinder's side + the surface of one sphere.", `$2\\pi r h + 4\\pi r^2$.`];
      solution = [
        { text: "Cylinder's side (no flat ends).", math: `2\\pi(${r})(${h}) = ${2 * r * h}\\pi` },
        { text: "Two hemispheres = one sphere.", math: `4\\pi(${r})^2 = ${4 * r * r}\\pi` },
        { text: "Add.", math: `SA = ${b.toTex()}\\pi${ut(unit, 2)}` },
      ];
      Object.assign(params, { r, h });
    } else if (kind === "stacked") {
      const l1 = rng.int(8, 14);
      const w1 = rng.int(6, 10);
      const h1 = rng.int(3, 8);
      const l2 = rng.int(3, l1 - 3);
      const w2 = rng.int(2, w1 - 2);
      const h2 = rng.int(2, 7);
      a = frac(2 * (l1 * w1 + l1 * h1 + w1 * h1) + 2 * (l2 + w2) * h2);
      build();
      dis.add(2 * (l1 * w1 + l1 * h1 + w1 * h1) + 2 * (l2 * w2 + l2 * h2 + w2 * h2), String(2 * (l1 * w1 + l1 * h1 + w1 * h1) + 2 * (l2 * w2 + l2 * h2 + w2 * h2)), "concept-misread", "When the small box sits on the large one, its bottom and part of the large box's top are hidden. Do not add the full surface areas.");
      dis.add(2 * (l1 * w1 + l1 * h1 + w1 * h1) + 2 * (l2 + w2) * h2 + l2 * w2, String(2 * (l1 * w1 + l1 * h1 + w1 * h1) + 2 * (l2 + w2) * h2 + l2 * w2), "concept-misread", "The top of the small box exactly replaces the covered part of the large box's top, so no extra area is added.");
      dis.add(2 * (l1 * w1 + l1 * h1 + w1 * h1), String(2 * (l1 * w1 + l1 * h1 + w1 * h1)), "concept-misread", "You left out the sides of the smaller box on top.");
      prompt = `A small rectangular box is placed on top of a larger rectangular box. The large box is ${l1} ${unit} by ${w1} ${unit} by ${h1} ${unit} tall. The small box is ${l2} ${unit} by ${w2} ${unit} by ${h2} ${unit} tall and sits entirely on the top face of the large box. Find the total surface area of the combined solid (including its bottom).`;
      hints = ["Some faces are hidden where the boxes touch.", "The small box covers part of the large box's top, but its own top face replaces that covered area exactly.", "So: total = (surface area of the large box) + (lateral area of the small box)."];
      solution = [
        { text: "Surface area of the large box.", math: `2(${l1 * w1} + ${l1 * h1} + ${w1 * h1}) = ${2 * (l1 * w1 + l1 * h1 + w1 * h1)}` },
        { text: "The small box adds only its four side faces (its top replaces the area it covers).", math: `2(${l2} + ${w2})(${h2}) = ${2 * (l2 + w2) * h2}` },
        { text: "Add.", math: `SA = ${a.toTex()}${ut(unit, 2)}` },
      ];
      Object.assign(params, { l1, w1, h1, l2, w2, h2 });
    } else if (kind === "icecream-sa") {
      const [r, h, l] = pickTriple(rng, 5, 30);
      b = frac(r * l + 2 * r * r);
      build();
      addAB(dis, 0, r * l + 4 * r * r, "formula-confusion", "The scoop is a HEMISPHERE: curved area $2\\pi r^2$, not a whole sphere.");
      addAB(dis, 0, r * h + 2 * r * r, "slant-vs-height", "The cone's lateral area uses the SLANT height $\\ell$, not the height.");
      addAB(dis, 0, r * l + 2 * r * r + r * r, "concept-misread", "The scoop covers the cone's opening, so the cone's base circle is not exposed.");
      prompt = `A toy is a cone with a hemisphere attached over the cone's circular base (the hemisphere's flat face is exactly the cone's base, so neither is exposed there). The cone has radius ${r} ${unit} and height ${h} ${unit}. Find the total outside surface area of the toy. ${note}`;
      hints = ["Exposed: the cone's lateral surface and the hemisphere's curved surface.", `Slant height of the cone: $\\sqrt{${r}^2 + ${h}^2}$.`, `$\\pi r \\ell + 2\\pi r^2$.`];
      solution = [
        { text: "Slant height of the cone.", math: `\\ell = \\sqrt{${r}^2 + ${h}^2} = ${l}` },
        { text: "Cone's lateral area.", math: `\\pi(${r})(${l}) = ${r * l}\\pi` },
        { text: "Hemisphere's curved area.", math: `2\\pi(${r})^2 = ${2 * r * r}\\pi` },
        { text: "Add.", math: `SA = ${b.toTex()}\\pi${ut(unit, 2)}` },
      ];
      Object.assign(params, { r, h, l });
    } else if (kind === "cube-hole") {
      const s = rng.int(6, 12);
      const r = rng.int(1, Math.floor(s / 2) - 1);
      a = frac(6 * s * s);
      b = frac(2 * r * s - 2 * r * r);
      build();
      addAB(dis, 6 * s * s, -2 * r * r, "concept-misread", "You subtracted the two circles but did not add the new inside surface of the hole ($2\\pi r s$).");
      addAB(dis, 6 * s * s, 2 * r * s, "concept-misread", "You added the inside of the hole but did not remove the two circles that were cut out of the faces.");
      addAB(dis, 6 * s * s, 2 * r * s + 2 * r * r, "sign-error", "The two circles are REMOVED from the surface: subtract $2\\pi r^2$.");
      prompt = `A cube with edges of ${s} ${unit} has a cylindrical hole of radius ${r} ${unit} drilled straight through the center from one face to the opposite face. Find the total surface area of the solid, including the inside of the hole. ${note}`;
      hints = ["Start with the cube's surface area.", "The hole removes a circle from two faces but adds the cylinder's inside wall.", `Subtract $2\\pi r^2$ and add $2\\pi r s$ (the hole's length is ${s}).`];
      solution = [
        { text: "Cube's surface area.", math: `6(${s})^2 = ${6 * s * s}` },
        { text: "Remove the two circular openings.", math: `-2\\pi(${r})^2 = -${2 * r * r}\\pi` },
        { text: "Add the inside wall of the hole (a cylinder side of height ${s}).".replace("${s}", String(s)), math: `+2\\pi(${r})(${s}) = ${2 * r * s}\\pi` },
        { text: "Combine.", math: `SA = ${6 * s * s} + ${b.toTex()}\\pi${ut(unit, 2)}` },
      ];
      Object.assign(params, { s, r });
    } else if (kind === "rocket") {
      const [r, hc, l] = pickTriple(rng, 5, 30);
      const H = rng.int(5, 16);
      b = frac(2 * r * H + r * r + r * l);
      build();
      addAB(dis, 0, 2 * r * H + 2 * r * r + r * l, "concept-misread", "Only ONE flat circle is exposed (the bottom). The cone sits on the top circle.");
      addAB(dis, 0, 2 * r * H + r * r + r * hc, "slant-vs-height", "The cone's lateral area uses the slant height, not its vertical height.");
      addAB(dis, 0, 2 * r * H + r * l, "concept-misread", "You left out the bottom circle.");
      prompt = `A model rocket is a cylinder with a cone on top. Both have radius ${r} ${unit}. The cylinder is ${H} ${unit} tall and the cone is ${hc} ${unit} tall. Find the total outside surface area, including the flat circular bottom. ${note}`;
      hints = ["Exposed surfaces: cylinder's side, bottom circle, cone's lateral surface.", `You need the cone's slant height: $\\sqrt{${r}^2 + ${hc}^2}$.`, "The cone covers the cylinder's top circle completely."];
      solution = [
        { text: "Slant height of the cone.", math: `\\ell = \\sqrt{${r}^2 + ${hc}^2} = ${l}` },
        { text: "Cylinder's side.", math: `2\\pi(${r})(${H}) = ${2 * r * H}\\pi` },
        { text: "Bottom circle.", math: `\\pi(${r})^2 = ${r * r}\\pi` },
        { text: "Cone's lateral area.", math: `\\pi(${r})(${l}) = ${r * l}\\pi` },
        { text: "Add.", math: `SA = ${b.toTex()}\\pi${ut(unit, 2)}` },
      ];
      Object.assign(params, { r, hc, l, H });
    } else {
      const R = rng.int(5, 10);
      const r = rng.int(2, R - 2);
      const H = rng.int(5, 12);
      b = frac(2 * R * H + 2 * R * R + r * r);
      build();
      addAB(dis, 0, 2 * R * H + 2 * R * R - r * r, "sign-error", "The bowl's inside surface is ADDED (it is new exposed surface), while the top circle's area is removed.");
      addAB(dis, 0, 2 * R * H + R * R + 2 * r * r, "formula-confusion", "The bottom circle is $\\pi R^2$ and the top ring is $\\pi R^2 - \\pi r^2$. The bowl is a HEMISPHERE: $2\\pi r^2$, not $\\pi r^2$ twice.");
      addAB(dis, 0, 2 * R * H + 2 * R * R, "concept-misread", "You ignored the dent: the top ring is $\\pi R^2 - \\pi r^2$ and the bowl adds $2\\pi r^2$.");
      prompt = `A solid cylinder has radius ${R} ${unit} and height ${H} ${unit}. A hemispherical bowl of radius ${r} ${unit} is scooped out of the center of its top face (the flat circle of the hemisphere lies in the top face). Find the total surface area of the resulting solid, including the bottom and the inside of the bowl. ${note}`;
      hints = ["Surfaces: the side, the bottom, the top RING (what is left of the top face), and the inside of the bowl.", `Top ring: $\\pi(${R})^2 - \\pi(${r})^2$. Bowl: half a sphere, $2\\pi(${r})^2$.`, "The bowl's inside is a hemisphere's curved surface."];
      solution = [
        { text: "Side of the cylinder.", math: `2\\pi(${R})(${H}) = ${2 * R * H}\\pi` },
        { text: "Bottom circle.", math: `\\pi(${R})^2 = ${R * R}\\pi` },
        { text: "Top face with the hole removed (a ring).", math: `\\pi(${R})^2 - \\pi(${r})^2 = ${R * R - r * r}\\pi` },
        { text: "Inside of the bowl (a hemisphere's curved surface).", math: `2\\pi(${r})^2 = ${2 * r * r}\\pi` },
        { text: "Add.", math: `SA = ${2 * R * H + R * R + R * R - r * r + 2 * r * r}\\pi = ${b.toTex()}\\pi${ut(unit, 2)}` },
      ];
      Object.assign(params, { R, r, H });
    }
    const spec = numAbPi(a, b);
    const parts = abPiParts(a, b);
    return {
      prompt,
      answer: spec,
      answerDisplay: `${parts.tex}${ut(unit, 2)}`,
      hints,
      solution,
      distractors: dis.list(),
      misconceptions: ["formula-confusion", "concept-misread", "slant-vs-height"],
      inputHint: a.isZero() ? "Use pi, e.g. 150pi" : "Exact form, e.g. 600+20pi",
      params: { ...params, a: a.toString(), b: b.toString() },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const n = (k: string) => Number(p[k]);
    let want = NaN;
    switch (p.kind as SKind) {
      case "silo-sa":
        want = 2 * PI * n("r") * n("h") + 0.5 * 4 * PI * n("r") ** 2 + PI * n("r") ** 2;
        break;
      case "capsule-sa":
        want = 2 * PI * n("r") * n("h") + 4 * PI * n("r") ** 2;
        break;
      case "stacked":
        want = 2 * (n("l1") * n("w1") + n("l1") * n("h1") + n("w1") * n("h1")) + 2 * (n("l2") + n("w2")) * n("h2");
        break;
      case "icecream-sa":
        want = PI * n("r") * Math.hypot(n("r"), n("h")) + 2 * PI * n("r") ** 2;
        break;
      case "cube-hole":
        want = 6 * n("s") ** 2 - 2 * PI * n("r") ** 2 + 2 * PI * n("r") * n("s");
        break;
      case "rocket":
        want = 2 * PI * n("r") * n("H") + PI * n("r") ** 2 + PI * n("r") * Math.hypot(n("r"), n("hc"));
        break;
      case "bowl-cut":
        want = 2 * PI * n("R") * n("H") + PI * n("R") ** 2 + (PI * n("R") ** 2 - PI * n("r") ** 2) + 2 * PI * n("r") ** 2;
        break;
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

export const TEMPLATES_COMPOSITE = [compositeVolume, compositeSurface];
