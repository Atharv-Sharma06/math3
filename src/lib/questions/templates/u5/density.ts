/** u5.density templates (mass density and population density). */
import { round } from "@/lib/math/tex";
import type { QuestionTemplate } from "../../types";
import { choiceSpec, numDistractors } from "./util";

/** Material-neutral names: the invented densities are not those of real glass, wood, brass, etc., and a "cube" would clash with box dimensions. */
const OBJECTS = [
  "a solid block", "a mineral sample", "a small solid object", "a sample of an unknown material", "a solid sample", "a specimen from the lab",
];

const f1 = (n: number) => `${round(n, 3)}`;

export const densityDirect: QuestionTemplate = {
  id: "u5.density.direct",
  skillId: "u5.density",
  title: "Density, mass and volume",
  difficulties: [1, 2, 3],
  formats: ["numeric", "word-problem"],
  calculator: "optional",
  seconds: 80,
  generate({ rng, difficulty }) {
    const obj = rng.pick(OBJECTS);
    if (difficulty === 1) {
      const V = rng.pick([2, 4, 5, 8, 10, 20, 25]);
      const M = rng.int(3, 60) * (V >= 10 ? 2 : 1);
      const D = M / V;
      if (Number.isInteger(D) && rng.chance(0.3)) return this.generate({ rng, difficulty });
      const askMass = rng.chance(0.4);
      if (!askMass) {
        return {
          prompt: `${obj[0]!.toUpperCase() + obj.slice(1)} has a mass of $${M}$ g and a volume of $${V}$ cm$^3$. Find its density in g/cm$^3$.`,
          answer: { kind: "numeric", value: D, display: f1(D) },
          answerDisplay: `${f1(D)}\\text{ g/cm}^3`,
          inputHint: "Enter a number",
          hints: ["Density is mass per unit of volume.", "$D = \\frac{M}{V}$.", `Divide $${M}$ by $${V}$.`],
          solution: [
            { text: "Density is mass divided by volume.", math: "D = \\frac{M}{V}" },
            { text: "Substitute.", math: `D = \\frac{${M}\\text{ g}}{${V}\\text{ cm}^3} = ${f1(D)}\\text{ g/cm}^3` },
          ],
          distractors: numDistractors(D, [
            { v: V / M, text: `${V}/${M}`, m: "formula-confusion", f: "That divides volume by mass. Density is mass divided by volume." },
            { v: M * V, m: "formula-confusion", f: "Divide mass by volume; do not multiply." },
            { v: M - V, m: "formula-confusion", f: "Density is a quotient, not a difference." },
          ]),
          misconceptions: ["formula-confusion"],
          params: { mode: "d", M, V, D },
        };
      }
      const Dd = rng.pick([0.5, 0.8, 1.5, 2.5, 2.7, 4, 7.8, 8, 11.3]);
      const M2 = Dd * V;
      return {
        prompt: `${obj[0]!.toUpperCase() + obj.slice(1)} has a density of $${Dd}$ g/cm$^3$ and a volume of $${V}$ cm$^3$. Find its mass in grams.`,
        answer: { kind: "numeric", value: M2, display: f1(M2) },
        answerDisplay: `${f1(M2)}\\text{ g}`,
        inputHint: "Enter a number",
        hints: ["Rearrange $D = \\frac{M}{V}$ to solve for the mass.", "$M = D\\cdot V$.", `Multiply $${Dd}$ by $${V}$.`],
        solution: [
          { text: "Multiply both sides of $D = M/V$ by $V$.", math: "M = D\\cdot V" },
          { text: "Substitute.", math: `M = ${Dd}\\cdot ${V} = ${f1(M2)}\\text{ g}` },
        ],
        distractors: numDistractors(M2, [
          { v: V / Dd, m: "formula-confusion", f: "That divides; mass is density TIMES volume." },
          { v: Dd + V, m: "formula-confusion", f: "Multiply density by volume." },
        ]),
        misconceptions: ["formula-confusion"],
        params: { mode: "m", Dd, V, M2 },
      };
    }
    if (difficulty === 2) {
      const l = rng.int(2, 9), w = rng.int(2, 8), h = rng.int(2, 7);
      const V = l * w * h;
      const D = rng.pick([0.5, 0.8, 1.2, 2.5, 2.7, 3.5, 4, 7, 7.5, 8, 8.5, 9, 10]);
      const M = D * V;
      if (!Number.isInteger(round(M, 3))) return this.generate({ rng, difficulty });
      const askVol = rng.chance(0.35);
      if (askVol) {
        return {
          prompt: `A sample of a metal has a mass of $${f1(M)}$ g and a density of $${D}$ g/cm$^3$. Find its volume in cm$^3$.`,
          answer: { kind: "numeric", value: V, display: `${V}` },
          answerDisplay: `${V}\\text{ cm}^3`,
          inputHint: "Enter a number",
          hints: ["Rearrange $D = \\frac{M}{V}$ to solve for $V$.", "$V = \\frac{M}{D}$.", `Divide $${f1(M)}$ by $${D}$.`],
          solution: [
            { text: "Solve $D = M/V$ for $V$.", math: "V = \\frac{M}{D}" },
            { text: "Substitute.", math: `V = \\frac{${f1(M)}}{${D}} = ${V}\\text{ cm}^3` },
          ],
          distractors: numDistractors(V, [
            { v: M * D, m: "formula-confusion", f: "Volume is mass DIVIDED by density." },
            { v: D / M, m: "formula-confusion", f: "That is density over mass. Use mass over density." },
          ]),
          misconceptions: ["formula-confusion"],
          params: { mode: "v", M, D, V },
        };
      }
      return {
        prompt: `${obj[0]!.toUpperCase() + obj.slice(1)} is a rectangular solid measuring $${l}$ cm by $${w}$ cm by $${h}$ cm. Its mass is $${f1(M)}$ g. Find its density in g/cm$^3$.`,
        answer: { kind: "numeric", value: D, display: f1(D) },
        answerDisplay: `${f1(D)}\\text{ g/cm}^3`,
        inputHint: "Enter a number",
        hints: ["You need the volume before you can find the density.", "$V = \\ell\\, w\\, h$.", "Then $D = M \\div V$."],
        solution: [
          { text: "Find the volume of the rectangular solid.", math: `V = ${l}\\cdot ${w}\\cdot ${h} = ${V}\\text{ cm}^3` },
          { text: "Divide the mass by the volume.", math: `D = \\frac{${f1(M)}}{${V}} = ${f1(D)}\\text{ g/cm}^3` },
        ],
        distractors: numDistractors(D, [
          { v: M / (l + w + h), m: "formula-confusion", f: "Multiply the three dimensions to get the volume; do not add them." },
          { v: V / M, text: `${V}/${M}`, m: "formula-confusion", f: "Density is mass divided by volume, not the reverse." },
          { v: M / (l * w), m: "formula-confusion", f: "Volume needs all three dimensions." },
        ]),
        misconceptions: ["formula-confusion"],
        params: { mode: "box", l, w, h, M, D, V },
      };
    }
    // d3: displacement with kg
    const V0 = rng.int(20, 60), dV = rng.int(5, 40);
    const D = rng.pick([2.5, 2.7, 3, 4, 5, 7.8, 8, 8.9, 10.5, 11.3]);
    const M = D * dV;
    // whole grams, so the mass in kilograms is exact to three decimals as printed
    if (!Number.isInteger(round(M, 6))) return this.generate({ rng, difficulty });
    return {
      prompt: `A graduated cylinder holds $${V0}$ mL of water. When ${obj} is completely submerged, the water level rises to $${V0 + dV}$ mL. The object's mass is $${f1(M / 1000)}$ kg. Find its density in g/mL (1 mL $= 1$ cm$^3$).`,
      answer: { kind: "numeric", value: D, display: f1(D) },
      answerDisplay: `${f1(D)}\\text{ g/mL}`,
      inputHint: "Enter a number",
      hints: ["The object's volume is how much the water level rose.", "Convert kilograms to grams: $1$ kg $= 1000$ g.", "Then $D = M \\div V$."],
      solution: [
        { text: "Volume by displacement is the change in water level.", math: `V = ${V0 + dV} - ${V0} = ${dV}\\text{ mL}` },
        { text: "Convert the mass to grams.", math: `${f1(M / 1000)}\\text{ kg} = ${f1(M)}\\text{ g}` },
        { text: "Divide.", math: `D = \\frac{${f1(M)}}{${dV}} = ${f1(D)}\\text{ g/mL}` },
      ],
      distractors: numDistractors(D, [
        { v: M / (V0 + dV), m: "concept-misread", f: "Use the CHANGE in water level, not the final level, as the volume." },
        { v: M / 1000 / dV, m: "arithmetic", f: "Convert kg to g (multiply by 1000) before dividing." },
        { v: dV / M, m: "formula-confusion", f: "Density is mass over volume." },
      ]),
      misconceptions: ["concept-misread", "formula-confusion"],
      params: { mode: "displace", V0, dV, M, D },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    switch (p.mode) {
      case "d":
        return Math.abs((p.M as number) / (p.V as number) - v) < 1e-9 ? [] : ["d mismatch"];
      case "m":
        return Math.abs((p.Dd as number) * (p.V as number) - v) < 1e-9 ? [] : ["m mismatch"];
      case "v":
        return Math.abs((p.M as number) / (p.D as number) - v) < 1e-9 ? [] : ["v mismatch"];
      case "box":
        return Math.abs((p.M as number) / ((p.l as number) * (p.w as number) * (p.h as number)) - v) < 1e-9 ? [] : ["box mismatch"];
      default: {
        const errs: string[] = [];
        if (Math.abs((p.M as number) / (p.dV as number) - v) > 1e-9) errs.push("displacement mismatch");
        // the kilogram value printed in the prompt must be exact (no rounding of the mass)
        if (Math.abs(Math.round(p.M as number) - (p.M as number)) > 1e-9) errs.push("displacement mass is not a whole number of grams");
        const kg = /mass is \$([0-9.]+)\$ kg/.exec(q.prompt);
        if (!kg || Math.abs(Number(kg[1]) * 1000 - (p.M as number)) > 1e-6) errs.push("kg in prompt does not equal the mass in grams");
        return errs;
      }
    }
  },
};

const PLACES = ["Maple Ridge", "Cedar Hollow", "Stonebrook", "Harbor Point", "Willow Creek", "Fairview", "Pinecrest", "Redwater", "Lakemont", "Ashford", "Brightwood", "Copper Valley"];

export const populationDensity: QuestionTemplate = {
  id: "u5.density.population",
  skillId: "u5.density",
  title: "Population density",
  difficulties: [2, 3, 4],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 100,
  generate({ rng, difficulty }) {
    const [n1, n2] = rng.sample(PLACES, 2) as [string, string];
    if (difficulty === 2) {
      const area = rng.int(40, 900) * 10;
      const pop = rng.int(20, 900) * 1000 + rng.int(0, 999);
      const D = pop / area;
      return {
        prompt: `${n1} has a population of $${pop.toLocaleString("en-US").replace(/,/g, "{,}")}$ people living in an area of $${area.toLocaleString("en-US").replace(/,/g, "{,}")}$ square kilometers. Find its population density in people per square kilometer, rounded to the nearest whole number.`,
        answer: { kind: "numeric", value: D, places: 0, display: `${Math.round(D)}` },
        answerDisplay: `\\approx ${Math.round(D)}\\text{ people/km}^2`,
        calculator: "required",
        inputHint: "Round to a whole number",
        hints: ["Population density is population divided by area.", "$\\text{density} = \\frac{\\text{population}}{\\text{area}}$.", `Compute $${pop} \\div ${area}$ and round at the end.`],
        solution: [
          { text: "Population density is people per unit of area.", math: "\\text{density} = \\frac{\\text{population}}{\\text{area}}" },
          { text: "Substitute and round.", math: `\\frac{${pop}}{${area}} \\approx ${Math.round(D)}\\text{ people/km}^2` },
        ],
        distractors: numDistractors(D, [
          { v: area / pop, m: "formula-confusion", f: "That is area per person. Divide population by area." },
          { v: pop * area, m: "formula-confusion", f: "Divide; do not multiply." },
          { v: Math.round(D) + 1, m: "rounding", f: "Compute carefully and round to the nearest whole number." },
        ]),
        misconceptions: ["formula-confusion", "rounding"],
        params: { mode: "basic", pop, area },
      };
    }
    if (difficulty === 3) {
      const l = rng.int(12, 60), w = rng.int(8, 45);
      const area = l * w;
      const pop = rng.int(15, 400) * 1000 + rng.int(0, 99) * 10;
      const D = pop / area;
      return {
        prompt: `${n1} is roughly a rectangle $${l}$ km long and $${w}$ km wide, with a population of $${pop.toLocaleString("en-US").replace(/,/g, "{,}")}$. Find its population density in people per square kilometer, to the nearest tenth.`,
        answer: { kind: "numeric", value: D, places: 1, display: `${round(D, 1)}` },
        answerDisplay: `\\approx ${round(D, 1)}\\text{ people/km}^2`,
        calculator: "required",
        inputHint: "Round to one decimal place",
        hints: ["Density uses AREA, so first find the area of the rectangle.", `$A = ${l}\\cdot ${w}$.`, "Then divide the population by that area."],
        solution: [
          { text: "Area of the rectangle.", math: `A = ${l}\\cdot ${w} = ${area}\\text{ km}^2` },
          { text: "Divide the population by the area and round.", math: `\\frac{${pop}}{${area}} \\approx ${round(D, 1)}\\text{ people/km}^2` },
        ],
        distractors: numDistractors(D, [
          { v: pop / (l + w), m: "formula-confusion", f: "Use area (length times width), not the sum of the sides." },
          { v: pop / (2 * (l + w)), m: "formula-confusion", f: "That uses the perimeter. Density needs the area." },
          { v: area / pop, m: "formula-confusion", f: "Divide population by area." },
        ]),
        misconceptions: ["formula-confusion"],
        params: { mode: "rect", l, w, pop },
      };
    }
    const a1 = rng.int(100, 700), a2 = rng.int(100, 700);
    const p1 = rng.int(10, 300) * 1000, p2 = rng.int(10, 300) * 1000;
    const D = (p1 + p2) / (a1 + a2);
    const avg = (p1 / a1 + p2 / a2) / 2;
    if (Math.abs(D - avg) < 0.3) return this.generate({ rng, difficulty });
    return {
      prompt: `${n1} has $${p1.toLocaleString("en-US").replace(/,/g, "{,}")}$ people in $${a1}$ km$^2$, and ${n2} has $${p2.toLocaleString("en-US").replace(/,/g, "{,}")}$ people in $${a2}$ km$^2$. The two regions merge into one. Find the population density of the merged region to the nearest tenth (people per km$^2$).`,
      answer: { kind: "numeric", value: D, places: 1, display: `${round(D, 1)}` },
      answerDisplay: `\\approx ${round(D, 1)}\\text{ people/km}^2`,
      calculator: "required",
      inputHint: "Round to one decimal place",
      hints: ["Combine the populations and combine the areas first.", "Do not average the two densities; the regions have different sizes.", "Divide total population by total area."],
      solution: [
        { text: "Total population and total area.", math: `${p1} + ${p2} = ${p1 + p2},\\qquad ${a1} + ${a2} = ${a1 + a2}\\text{ km}^2` },
        { text: "Divide and round.", math: `\\frac{${p1 + p2}}{${a1 + a2}} \\approx ${round(D, 1)}\\text{ people/km}^2` },
      ],
      distractors: numDistractors(D, [
        { v: avg, m: "formula-confusion", f: "Averaging the two densities ignores the different areas. Combine totals first." },
        { v: p1 / a1, m: "concept-misread", f: "That is the density of only the first region." },
        { v: (p1 + p2) / Math.max(a1, a2), m: "concept-misread", f: "Use the total area of BOTH regions." },
      ]),
      misconceptions: ["formula-confusion", "concept-misread"],
      params: { mode: "merge", a1, a2, p1, p2 },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = p.mode === "basic" ? (p.pop as number) / (p.area as number) : p.mode === "rect" ? (p.pop as number) / ((p.l as number) * (p.w as number)) : ((p.p1 as number) + (p.p2 as number)) / ((p.a1 as number) + (p.a2 as number));
    return Math.abs(want - q.answer.value) < 1e-9 ? [] : ["population density mismatch"];
  },
};

export const densityCompare: QuestionTemplate = {
  id: "u5.density.compare",
  skillId: "u5.density",
  title: "Compare densities: float, sink or rank",
  difficulties: [2, 3, 4, 5],
  formats: ["multiple-choice", "word-problem"],
  calculator: "optional",
  seconds: 100,
  generate({ rng, difficulty }) {
    if (difficulty <= 3) {
      const obj = rng.pick(OBJECTS);
      const V = rng.pick([4, 5, 8, 10, 20, 25, 40, 50]);
      const mode = rng.pick(difficulty === 2 ? (["lt", "gt"] as const) : (["lt", "gt", "eq"] as const));
      const D = mode === "eq" ? 1 : mode === "lt" ? rng.pick([0.4, 0.5, 0.6, 0.75, 0.8, 0.9]) : rng.pick([1.2, 1.5, 2.5, 2.7, 4, 7.8, 8]);
      const M = D * V;
      if (!Number.isInteger(round(M, 3))) return this.generate({ rng, difficulty });
      const verdict = mode === "lt" ? "It floats" : mode === "gt" ? "It sinks" : "It neither floats nor sinks (it stays suspended)";
      const all = ["It floats", "It sinks", "It neither floats nor sinks (it stays suspended)"];
      return {
        prompt: `${obj[0]!.toUpperCase() + obj.slice(1)} has a mass of $${round(M, 3)}$ g and a volume of $${V}$ cm$^3$. Water has a density of $1$ g/cm$^3$. What happens when the object is placed in water?`,
        answer: { ...choiceSpec(rng, verdict, all.filter((a) => a !== verdict).map((a) => ({ label: a, misconception: "formula-confusion" as const, feedback: `Compare the object's density, $${round(D, 3)}$ g/cm$^3$, with the density of water, $1$ g/cm$^3$: an object floats only if it is LESS dense than the fluid.` })), { keepOrder: true }), display: verdict },
        answerDisplay: `\\text{${verdict}}`,
        hints: ["Floating or sinking depends on density, not on mass alone.", "Find the object's density: $D = M \\div V$.", "Less dense than water ($<1$ g/cm$^3$) floats; more dense sinks."],
        solution: [
          { text: "Compute the object's density.", math: `D = \\frac{${round(M, 3)}}{${V}} = ${round(D, 3)}\\text{ g/cm}^3` },
          { text: `Compare with water's density of $1$ g/cm$^3$: $${round(D, 3)} ${mode === "lt" ? "<" : mode === "gt" ? ">" : "="} 1$.` },
          { text: `So ${verdict.toLowerCase()}.` },
        ],
        misconceptions: ["formula-confusion", "concept-misread"],
        params: { mode: "float", M, V, D, verdict },
      };
    }
    // rank samples
    const rankFour = () => {
      const target = rng.shuffle([rng.pick([0.7, 0.9]), rng.pick([1.4, 1.8]), rng.pick([2.7, 3.2]), rng.pick([7.8, 8.9])]);
      const samples = target.map((D, i) => {
        const form = i === 0 ? "mv" : i === 1 ? "box" : i === 2 ? "displace" : "kgL";
        return { D, form };
      });
      return rng.shuffle(samples);
    };
    for (;;) {
      const samples = rankFour();
      const forms = ["mv", "box", "displace", "direct"] as const;
      const names = ["A", "B", "C", "D"];
      const rows = samples.map((s, i) => {
        const form = difficulty === 4 ? forms[i]! : rng.pick(["mv", "box", "displace", "kgL"] as const);
        let text = "";
        const D = s.D;
        if (form === "mv") {
          const V = rng.pick([10, 20, 25, 40, 50]);
          text = `a mass of $${round(D * V, 3)}$ g and a volume of $${V}$ cm$^3$`;
        } else if (form === "box") {
          const l = rng.pick([2, 4, 5]), w = rng.pick([2, 5]), h = rng.pick([2, 5, 10]);
          text = `dimensions $${l}$ cm $\\times$ $${w}$ cm $\\times$ $${h}$ cm and a mass of $${round(D * l * w * h, 3)}$ g`;
        } else if (form === "displace") {
          const V0 = rng.pick([30, 40, 50]), dV = rng.pick([10, 20, 25, 40]);
          text = `a mass of $${round(D * dV, 3)}$ g and raises the water level from $${V0}$ mL to $${V0 + dV}$ mL`;
        } else if (form === "kgL") {
          const V = rng.pick([2, 4, 5, 10]);
          text = `a mass of $${round(D * V, 3)}$ kg and a volume of $${V}$ L`;
        } else {
          text = `a density of $${D}$ g/cm$^3$`;
        }
        return { name: names[i]!, text, D };
      });
      if (rows.some((r) => !Number.isInteger(round(r.D * 1000, 2)))) continue;
      const askMax = rng.chance(0.5);
      const best = rows.reduce((a, b) => ((askMax ? b.D > a.D : b.D < a.D) ? b : a));
      return {
        prompt: `Four samples are described below.\n\n${rows.map((r) => `- Sample ${r.name}: ${r.text}`).join("\n")}\n\nWhich sample has the ${askMax ? "greatest" : "least"} density?${difficulty === 5 ? " (1 L $= 1000$ cm$^3$ and 1 mL $= 1$ cm$^3$.)" : ""}`,
        answer: {
          ...choiceSpec(rng, `Sample ${best.name}`, rows.filter((r) => r !== best).map((r) => ({ label: `Sample ${r.name}`, misconception: "formula-confusion" as const, feedback: `Sample ${r.name} has density $${round(r.D, 3)}$ g/cm$^3$. Convert each description to a density before comparing.` })), { keepOrder: true, min: 4 }),
          display: `Sample ${best.name}`,
        },
        answerDisplay: `\\text{Sample ${best.name}}`,
        hints: ["Turn every description into a density in the same units (g/cm$^3$).", "Volume of a box: length $\\times$ width $\\times$ height. Volume by displacement: final level $-$ initial level. 1 kg $= 1000$ g and 1 L $= 1000$ cm$^3$.", "Compare the four densities."],
        solution: [
          ...rows.map((r) => ({ text: `Sample ${r.name}: ${r.text} gives $D = ${round(r.D, 3)}$ g/cm$^3$.` })),
          { text: `The ${askMax ? "greatest" : "least"} density is Sample ${best.name}.` },
        ],
        misconceptions: ["formula-confusion", "concept-misread"],
        params: { densities: rows.map((r) => r.D), best: best.name, askMax },
      };
    }
  },
  verify(q) {
    const p = q.params as { mode?: string; M?: number; V?: number; D?: number; verdict?: string; densities?: number[]; best?: string; askMax?: boolean };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const label = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!.label;
    if (p.mode === "float") {
      const d = p.M! / p.V!;
      const want = Math.abs(d - 1) < 1e-9 ? "It neither floats nor sinks (it stays suspended)" : d < 1 ? "It floats" : "It sinks";
      return want === label ? [] : ["float mismatch"];
    }
    const ds = p.densities!;
    const idx = ds.indexOf(p.askMax ? Math.max(...ds) : Math.min(...ds));
    return `Sample ${["A", "B", "C", "D"][idx]}` === label ? [] : ["rank mismatch"];
  },
};

export const DENSITY = [densityDirect, populationDensity, densityCompare];
