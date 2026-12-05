import { frac } from "@/lib/math/frac";
import { piTex } from "@/lib/math/tex";
import type { Diagram, QuestionTemplate } from "../../types";
import { Distractors, LENGTH_UNITS, PI, approxEq, numExact, numPi, numRounded, roundInstruction, rtext, u2, u3, ut } from "./shared";

type Mode = "sa" | "vol" | "hemi-curved" | "hemi-total" | "hemi-vol";

function sphereValue(mode: Mode, r: number): number {
  switch (mode) {
    case "sa":
      return 4 * PI * r * r;
    case "vol":
      return (4 / 3) * PI * r ** 3;
    case "hemi-curved":
      return 2 * PI * r * r;
    case "hemi-total":
      return 3 * PI * r * r;
    case "hemi-vol":
      return (2 / 3) * PI * r ** 3;
  }
}

export const sphereMeasures: QuestionTemplate = {
  id: "u4.sphere.measures",
  skillId: "u4.sphere",
  title: "Surface area and volume of spheres",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 75,
  generate({ rng, difficulty }) {
    const unit = rng.pick(LENGTH_UNITS);
    const mode: Mode = difficulty === 1 ? rng.pick<Mode>(["sa", "vol"]) : difficulty === 2 ? rng.pick<Mode>(["sa", "vol"]) : rng.pick<Mode>(["hemi-curved", "hemi-total", "hemi-vol"]);
    const isVol = mode === "vol" || mode === "hemi-vol";
    // Volume at level 1 uses radii divisible by 3 so every answer is a whole multiple of π.
    const r = difficulty === 1 ? (isVol ? rng.pick([3, 6]) : rng.int(2, 9)) : rng.int(3, 12);
    const useDiameter = difficulty >= 2 && rng.chance(0.6);
    const d = 2 * r;
    const hemi = mode.startsWith("hemi");
    const shape = hemi ? "hemisphere" : "sphere";
    const given = useDiameter ? `diameter ${d} ${unit}` : `radius ${r} ${unit}`;

    let k;
    let p = 1;
    let what = "";
    let formulaTex = "";
    switch (mode) {
      case "sa":
        k = frac(4 * r * r);
        what = "surface area";
        formulaTex = "SA = 4\\pi r^2";
        p = 2;
        break;
      case "vol":
        k = frac(4 * r ** 3, 3);
        what = "volume";
        formulaTex = "V = \\frac{4}{3}\\pi r^3";
        p = 3;
        break;
      case "hemi-curved":
        k = frac(2 * r * r);
        what = "curved surface area (the rounded part only, NOT the flat circular base)";
        formulaTex = "SA_{\\text{curved}} = \\frac{1}{2}(4\\pi r^2) = 2\\pi r^2";
        p = 2;
        break;
      case "hemi-total":
        k = frac(3 * r * r);
        what = "total surface area (the rounded part AND the flat circular base)";
        formulaTex = "SA = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2";
        p = 2;
        break;
      case "hemi-vol":
        k = frac(2 * r ** 3, 3);
        what = "volume";
        formulaTex = "V = \\frac{1}{2}\\cdot\\frac{4}{3}\\pi r^3 = \\frac{2}{3}\\pi r^3";
        p = 3;
        break;
    }
    const answer = numPi(k);
    const dis = new Distractors(answer.value, 1e-6);
    switch (mode) {
      case "sa":
        dis.pi(frac(4 * r * r).mul(4), "exponent-rules", "It looks like you squared $4r$. The formula is $4 \\cdot \\pi \\cdot r^2$: only $r$ is squared.");
        dis.pi(r * r, "formula-confusion", "$\\pi r^2$ is the area of a circle (a great circle). A sphere's surface area is four times that.");
        dis.pi(4 * d * d, "radius-diameter", "You used the diameter in place of the radius.");
        break;
      case "vol":
        dis.pi(frac(4 * r * r, 3), "exponent-rules", "The radius is CUBED in the volume formula, not squared.");
        dis.pi(r ** 3, "formula-confusion", "You dropped the $\\frac{4}{3}$.");
        dis.pi(frac(4 * d ** 3, 3), "radius-diameter", "You used the diameter in place of the radius.");
        break;
      case "hemi-curved":
        dis.pi(4 * r * r, "formula-confusion", "That is the whole sphere. A hemisphere's curved surface is half of it.");
        dis.pi(3 * r * r, "formula-confusion", "That includes the flat base. The question asks for the curved part only.");
        dis.pi(2 * d * d, "radius-diameter", "You used the diameter in place of the radius.");
        break;
      case "hemi-total":
        dis.pi(2 * r * r, "formula-confusion", "You forgot the flat circular base ($\\pi r^2$).");
        dis.pi(5 * r * r, "formula-confusion", "That is a whole sphere plus the base. A hemisphere has only HALF the sphere's surface.");
        dis.pi(4 * r * r, "formula-confusion", "That is the surface of the whole sphere.");
        break;
      case "hemi-vol":
        dis.pi(frac(4 * r ** 3, 3), "formula-confusion", "That is the volume of the whole sphere. A hemisphere is half of it.");
        dis.pi(frac(2 * r * r, 3), "exponent-rules", "The radius is cubed in the volume formula.");
        dis.pi(frac(2 * d ** 3, 3), "radius-diameter", "You used the diameter in place of the radius.");
        break;
    }
    const diagram: Diagram = { type: "solid", solid: hemi ? "hemisphere" : "sphere", labels: useDiameter ? { d: `${d} ${unit}` } : { r: `${r} ${unit}` } };
    const unitPow = p === 3 ? u3(unit) : u2(unit);
    return {
      prompt: `A ${shape} has ${given}. Find its ${what}. Leave your answer in terms of $\\pi$.`,
      diagram,
      answer,
      answerDisplay: `${piTex(k)}${ut(unit, p as 2 | 3)}`,
      inputHint: "Use pi, e.g. 36pi or 32pi/3",
      hints: [
        useDiameter ? "The formulas use the radius. Halve the diameter first." : "Start by writing the formula you need.",
        `Use $${formulaTex}$.`,
        `With $r = ${r}$: ${p === 3 ? `$r^3 = ${r ** 3}$` : `$r^2 = ${r * r}$`}.`,
      ],
      solution: [
        ...(useDiameter ? [{ text: "Find the radius from the diameter.", math: `r = \\frac{${d}}{2} = ${r}` }] : []),
        { text: "Write the formula.", math: formulaTex },
        { text: `Substitute $r = ${r}$.`, math: p === 3 ? `\\text{coefficient: } ${mode === "vol" ? "\\frac{4}{3}" : "\\frac{2}{3}"}(${r})^3 = ${k.toTex()}` : `\\text{coefficient: } ${mode === "hemi-curved" ? "2" : mode === "hemi-total" ? "3" : "4"}(${r})^2 = ${k.toTex()}` },
        { text: `Write the answer with units (${unitPow}).`, math: `${piTex(k)}${ut(unit, p as 2 | 3)}` },
      ],
      distractors: dis.list(),
      misconceptions: ["formula-confusion", "radius-diameter", "exponent-rules"],
      params: { mode, r, useDiameter },
    };
  },
  verify(q) {
    const p = q.params as { mode: Mode; r: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = sphereValue(p.mode, p.r);
    return approxEq(want, q.answer.value) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

/* ------------------------------------------------------------------ */

type IMode = "vol-to-sa" | "sa-to-vol" | "circ-to-vol" | "vol-to-sa-round" | "scale";

export const sphereInverse: QuestionTemplate = {
  id: "u4.sphere.inverse",
  skillId: "u4.sphere",
  title: "Working backward with spheres",
  difficulties: [3, 4, 5],
  formats: ["numeric", "word-problem"],
  calculator: "optional",
  seconds: 150,
  generate({ rng, difficulty }) {
    const mode: IMode =
      difficulty === 3 ? "vol-to-sa" : difficulty === 4 ? rng.pick<IMode>(["circ-to-vol", "vol-to-sa-round"]) : rng.pick<IMode>(["sa-to-vol", "scale", "vol-to-sa-round"]);
    const unit = rng.pick(["cm", "in", "m", "ft"]);

    if (mode === "vol-to-sa") {
      const r = rng.pick([3, 6, 9]);
      const vK = frac(4 * r ** 3, 3);
      const sa = frac(4 * r * r);
      const answer = numPi(sa);
      const dd = new Distractors(answer.value, 1e-6);
      dd.pi(4 * Math.round(Math.sqrt(vK.n)) ** 2, "exponent-rules", "You took a SQUARE root. The volume formula has $r^3$, so use a cube root to find $r$.");
      dd.pi(4 * r ** 3, "arithmetic", "That is not the surface area; find $r$ first, then use $4\\pi r^2$.");
      dd.pi(2 * r * r, "formula-confusion", "That is half of the surface area. A whole sphere has $4\\pi r^2$.");
      return {
        prompt: `A sphere has volume $${vK.n}\\pi$ ${u3(unit)}. Find its surface area. Leave your answer in terms of $\\pi$.`,
        answer,
        answerDisplay: `${piTex(sa)}${ut(unit, 2)}`,
        inputHint: "Use pi, e.g. 144pi",
        hints: [
          "The surface area formula needs the radius, so work backward from the volume first.",
          `Solve $\\frac{4}{3}\\pi r^3 = ${vK.n}\\pi$ for $r$ (you will take a cube root).`,
          `$r^3 = ${r ** 3}$, so $r = ${r}$. Then $SA = 4\\pi r^2$.`,
        ],
        solution: [
          { text: "Set the volume formula equal to the given volume.", math: `\\frac{4}{3}\\pi r^3 = ${vK.n}\\pi` },
          { text: "Divide by $\\pi$ and multiply by $\\frac{3}{4}$.", math: `r^3 = ${vK.n} \\cdot \\frac{3}{4} = ${r ** 3}` },
          { text: "Take the cube root.", math: `r = \\sqrt[3]{${r ** 3}} = ${r}` },
          { text: "Use the radius in the surface-area formula.", math: `SA = 4\\pi(${r})^2 = ${piTex(sa)}${ut(unit, 2)}` },
        ],
        distractors: dd.list(),
        misconceptions: ["exponent-rules", "formula-confusion"],
        params: { mode, r, v: vK.n },
      };
    }

    if (mode === "sa-to-vol") {
      const r = rng.int(2, 9);
      const saK = 4 * r * r;
      const k = frac(4 * r ** 3, 3);
      const answer = numPi(k);
      const dd = new Distractors(answer.value, 1e-6);
      dd.pi(frac(4 * saK ** 3 / 8, 3), "arithmetic", "Check your radius: $4\\pi r^2 = " + saK + "\\pi$ means $r^2 = " + saK / 4 + "$.");
      dd.pi(frac(4 * (saK / 2) ** 3, 3), "radius-diameter", "Dividing $" + saK + "$ by 2 does not give the radius. Divide by 4 first, then take the square root.");
      dd.pi(frac(4 * r * r, 3), "exponent-rules", "The radius is cubed in the volume formula.");
      return {
        prompt: `A sphere has a surface area of $${saK}\\pi$ ${u2(unit)}. Find its volume. Leave your answer in terms of $\\pi$.`,
        answer,
        answerDisplay: `${piTex(k)}${ut(unit, 3)}`,
        inputHint: "Use pi, e.g. 500pi/3",
        hints: [
          "Find the radius from the surface area first.",
          `Solve $4\\pi r^2 = ${saK}\\pi$: divide by $4\\pi$, then take a square root.`,
          `$r = ${r}$. Now use $V = \\frac{4}{3}\\pi r^3$.`,
        ],
        solution: [
          { text: "Use the surface-area formula to find $r$.", math: `4\\pi r^2 = ${saK}\\pi \\;\\Rightarrow\\; r^2 = ${saK / 4} \\;\\Rightarrow\\; r = ${r}` },
          { text: "Substitute into the volume formula.", math: `V = \\frac{4}{3}\\pi(${r})^3 = \\frac{4}{3}\\pi(${r ** 3})` },
          { text: "Simplify (keep the fraction in lowest terms).", math: `V = ${piTex(k)}${ut(unit, 3)}` },
        ],
        distractors: dd.list(),
        misconceptions: ["exponent-rules", "arithmetic", "formula-confusion"],
        params: { mode, r, sa: saK },
      };
    }

    if (mode === "circ-to-vol") {
      const C = rng.int(13, 75);
      const r = C / (2 * PI);
      const value = (4 / 3) * PI * r ** 3;
      const places = 1;
      const answer = numRounded(value, places);
      const dd = new Distractors(value, 0.1);
      dd.dec((4 / 3) * PI * (C / PI) ** 3, places, "radius-diameter", "You divided by $\\pi$ instead of $2\\pi$: $C = 2\\pi r$.");
      dd.dec(4 * PI * r * r, places, "formula-confusion", "That is the surface area, not the volume.");
      dd.dec((4 / 3) * PI * Math.round(r) ** 3, places, "rounding", "You rounded the radius before cubing it. Keep the full calculator value until the end.");
      const ddl = dd.list();
      return {
        prompt: `A ball has a circumference of ${C} ${unit} around its widest part. Find the volume of the ball. ${roundInstruction(places)}`,
        answer,
        answerDisplay: `\\approx ${rtext(value, places)}${ut(unit, 3)}`,
        hints: [
          "Use the circumference to find the radius first.",
          `$C = 2\\pi r$, so $r = \\frac{${C}}{2\\pi}$. Keep the full calculator value.`,
          "Then $V = \\frac{4}{3}\\pi r^3$. Round only at the very end.",
        ],
        solution: [
          { text: "Solve for the radius.", math: `r = \\frac{C}{2\\pi} = \\frac{${C}}{2\\pi} \\approx ${r.toFixed(4)}\\text{ ${unit}}` },
          { text: "Substitute into the volume formula (use the unrounded $r$).", math: `V = \\frac{4}{3}\\pi r^3` },
          { text: "Evaluate and round.", math: `V \\approx ${rtext(value, places)}${ut(unit, 3)}` },
        ],
        distractors: ddl,
        misconceptions: ["radius-diameter", "rounding", "formula-confusion"],
        calculator: "required",
        params: { mode, C },
      };
    }

    if (mode === "vol-to-sa-round") {
      const V = rng.pick([100, 250, 500, 750, 1000, 1200, 2000, 4500]);
      const r = Math.cbrt((3 * V) / (4 * PI));
      const value = 4 * PI * r * r;
      const places = 1;
      const answer = numRounded(value, places);
      const dd = new Distractors(value, 0.1);
      dd.dec(4 * PI * Math.sqrt((3 * V) / (4 * PI)) ** 2, places, "exponent-rules", "You used a square root instead of a cube root to find $r$.");
      dd.dec(4 * PI * Math.round(r) ** 2, places, "rounding", "You rounded the radius before finishing. Keep the full calculator value until the end.");
      const ddl = dd.list();
      return {
        prompt: `A sphere has a volume of ${V} ${u3(unit)}. Find its surface area. ${roundInstruction(places)}`,
        answer,
        answerDisplay: `\\approx ${rtext(value, places)}${ut(unit, 2)}`,
        hints: [
          "Work backward: volume gives the radius (with a cube root), and the radius gives the surface area.",
          `$\\frac{4}{3}\\pi r^3 = ${V}$ so $r = \\sqrt[3]{\\frac{3 \\cdot ${V}}{4\\pi}}$.`,
          "Do not round $r$ in the middle; store it in your calculator.",
        ],
        solution: [
          { text: "Solve the volume formula for $r$.", math: `r^3 = \\frac{3(${V})}{4\\pi} \\;\\Rightarrow\\; r = \\sqrt[3]{\\frac{3(${V})}{4\\pi}} \\approx ${r.toFixed(4)}` },
          { text: "Use the (unrounded) radius in the surface-area formula.", math: `SA = 4\\pi r^2` },
          { text: "Evaluate and round.", math: `SA \\approx ${rtext(value, places)}${ut(unit, 2)}` },
        ],
        distractors: ddl,
        misconceptions: ["exponent-rules", "rounding"],
        calculator: "required",
        params: { mode, V },
      };
    }

    // scale: radius multiplied by a factor
    const f = rng.pick([2, 3, 4, frac(3, 2).toNumber(), frac(1, 2).toNumber()]);
    const ask = rng.pick(["volume", "surface area"] as const);
    const exp = ask === "volume" ? 3 : 2;
    const fFr = f === 1.5 ? frac(3, 2) : f === 0.5 ? frac(1, 2) : frac(f);
    const ans = fFr.pow(exp);
    const answer = numExact(ans);
    const dd = new Distractors(answer.value, 1e-9);
    dd.exact(fFr, "formula-confusion", "That is how the RADIUS changes. Volume and area change by a power of that factor.");
    dd.exact(fFr.pow(ask === "volume" ? 2 : 3), "formula-confusion", ask === "volume" ? "Volume involves $r^3$, so the factor is cubed, not squared." : "Surface area involves $r^2$, so the factor is squared, not cubed.");
    dd.exact(fFr.mul(ask === "volume" ? 3 : 2), "arithmetic", "Scaling the radius multiplies the result by a POWER of the factor, not by the exponent.");
    const fText = f === 1.5 ? "$\\frac{3}{2}$" : f === 0.5 ? "$\\frac{1}{2}$" : `${f}`;
    return {
      prompt: `The radius of a sphere is multiplied by ${fText}. By what factor is the ${ask} multiplied? (For example, "doubled" would be a factor of 2.)`,
      answer,
      answerDisplay: ans.toTex(),
      inputHint: "A whole number or fraction, like 8 or 27/8",
      hints: [
        `Think about which power of $r$ appears in the ${ask} formula.`,
        ask === "volume" ? "$V = \\frac{4}{3}\\pi r^3$: the radius is cubed." : "$SA = 4\\pi r^2$: the radius is squared.",
        `Multiplying $r$ by ${fText} multiplies $r^${exp}$ by $(${fText})^${exp}$.`,
      ],
      solution: [
        { text: `The ${ask} depends on $r^${exp}$.`, math: ask === "volume" ? "V = \\frac{4}{3}\\pi r^3" : "SA = 4\\pi r^2" },
        { text: "Replace $r$ with $f \\cdot r$ and pull the factor out.", math: `(f r)^${exp} = f^${exp} r^${exp}` },
        { text: "Evaluate the factor.", math: `\\left(${fFr.toTex()}\\right)^${exp} = ${ans.toTex()}` },
      ],
      distractors: dd.list(),
      misconceptions: ["formula-confusion", "exponent-rules"],
      params: { mode, f: fFr.toString(), ask },
    };
  },
  verify(q) {
    const p = q.params as { mode: IMode; r?: number; v?: number; sa?: number; C?: number; V?: number; f?: string; ask?: string };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    let want = NaN;
    switch (p.mode) {
      case "vol-to-sa":
        want = 4 * PI * Math.cbrt((3 * p.v! * PI) / (4 * PI)) ** 2;
        break;
      case "sa-to-vol":
        want = (4 / 3) * PI * Math.sqrt(p.sa! / 4) ** 3;
        break;
      case "circ-to-vol":
        want = (4 / 3) * PI * (p.C! / (2 * PI)) ** 3;
        break;
      case "vol-to-sa-round":
        want = Math.cbrt(36 * PI * p.V! * p.V!);
        break;
      case "scale": {
        const [n, d] = p.f!.split("/").map(Number);
        const f = (n ?? 1) / (d ?? 1);
        want = f ** (p.ask === "volume" ? 3 : 2);
        break;
      }
    }
    return approxEq(want, q.answer.value, 1e-9) ? [] : [`expected ${want}, got ${q.answer.value}`];
  },
};

export const TEMPLATES_SPHERE = [sphereMeasures, sphereInverse];
