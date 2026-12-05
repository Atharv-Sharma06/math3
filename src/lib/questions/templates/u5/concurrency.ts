/** u5.concurrency-identify and u5.concurrency-properties templates. */
import { piTex } from "@/lib/math/tex";
import type { ChoiceOption, Distractor, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { choiceSpec, deg, letters, lin, numDistractors, twoLinear, evalLin, par } from "./util";
import { ang, dot, fitGeo, lerp, mid, seg, text, type P } from "./geo";
import { frac } from "@/lib/math/frac";

void piTex;

/* ------------------------------------------------------------------ */
/* Triangle figure                                                     */
/* ------------------------------------------------------------------ */

export const TA: P = [0.1, -1.0];
export const TB: P = [-1.3, 0.8];
export const TC: P = [1.2, 0.8];

export function circumcenter(a: P, b: P, c: P): P {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const ux = ((a[0] ** 2 + a[1] ** 2) * (b[1] - c[1]) + (b[0] ** 2 + b[1] ** 2) * (c[1] - a[1]) + (c[0] ** 2 + c[1] ** 2) * (a[1] - b[1])) / d;
  const uy = ((a[0] ** 2 + a[1] ** 2) * (c[0] - b[0]) + (b[0] ** 2 + b[1] ** 2) * (a[0] - c[0]) + (c[0] ** 2 + c[1] ** 2) * (b[0] - a[0])) / d;
  return [ux, uy];
}

export function incenter(a: P, b: P, c: P): P {
  const la = Math.hypot(b[0] - c[0], b[1] - c[1]);
  const lb = Math.hypot(a[0] - c[0], a[1] - c[1]);
  const lc = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const s = la + lb + lc;
  return [(la * a[0] + lb * b[0] + lc * c[0]) / s, (la * a[1] + lb * b[1] + lc * c[1]) / s];
}

export function foot(p: P, a: P, b: P): P {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy);
  return [a[0] + t * dx, a[1] + t * dy];
}

type CenterKind = "circum" | "in" | "centroid";

/** `bisect`: for the incenter, draw the angle bisectors from these vertex indices instead of the perpendiculars to the sides. */
function triangleFigure(names: string[], kind: CenterKind, centerName: string, tickLegs = false, bisect?: number[]) {
  const [na, nb, nc] = names as [string, string, string];
  const els = [
    seg(TA, TB),
    seg(TB, TC),
    seg(TC, TA),
    dot(na, TA, [0, 0.1]),
    dot(nb, TB, [0, 0]),
    dot(nc, TC, [0, 0]),
  ];
  const cen: P = [(TA[0] + TB[0] + TC[0]) / 3, (TA[1] + TB[1] + TC[1]) / 3];
  if (kind === "circum") {
    const o = circumcenter(TA, TB, TC);
    els.push(seg(o, TA, { dashed: true, tone: "accent", ticks: tickLegs ? 1 : undefined }), seg(o, TB, { dashed: true, tone: "accent", ticks: tickLegs ? 1 : undefined }), seg(o, TC, { dashed: true, tone: "accent", ticks: tickLegs ? 1 : undefined }));
    els.push({ kind: "point", at: o, label: centerName, labelOffset: [0, 1], tone: "accent" });
  } else if (kind === "in") {
    const i = incenter(TA, TB, TC);
    if (bisect) for (const k of bisect) els.push(seg([TA, TB, TC][k]!, i, { dashed: true, tone: "accent" }));
    else for (const [p, q] of [[TA, TB], [TB, TC], [TC, TA]] as [P, P][]) els.push(seg(i, foot(i, p, q), { dashed: true, tone: "accent" }));
    els.push({ kind: "point", at: i, label: centerName, labelOffset: [0.2, -1], tone: "accent" });
  } else {
    for (const [v, m] of [[TA, mid(TB, TC)], [TB, mid(TC, TA)], [TC, mid(TA, TB)]] as [P, P][]) els.push(seg(v, m, { dashed: true, tone: "accent" }));
    els.push({ kind: "point", at: cen, label: centerName, labelOffset: [0.4, 1], tone: "accent" });
    // the questions name the midpoints D, E, F, so the figure must show them
    if (na === "A" && nb === "B" && nc === "C") els.push(dot("D", mid(TB, TC), cen), dot("E", mid(TC, TA), cen), dot("F", mid(TA, TB), cen));
  }
  return fitGeo(els);
}

/* ------------------------------------------------------------------ */
/* identify.match                                                      */
/* ------------------------------------------------------------------ */

const CENTERS = [
  { id: "circum", name: "Circumcenter", lines: "Perpendicular bisectors of the sides", prop: "Equidistant from the three vertices" },
  { id: "in", name: "Incenter", lines: "Angle bisectors", prop: "Equidistant from the three sides" },
  { id: "centroid", name: "Centroid", lines: "Medians", prop: "Divides each median in a 2 : 1 ratio" },
  { id: "ortho", name: "Orthocenter", lines: "Altitudes", prop: "Has no equal-distance property" },
] as const;

export const identifyMatch: QuestionTemplate = {
  id: "u5.concurrency-identify.match",
  skillId: "u5.concurrency-identify",
  title: "Match points of concurrency",
  difficulties: [1, 2],
  formats: ["matching"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const t = letters(rng, 3).join("");
    const byLines = difficulty === 1;
    const items = rng.shuffle(CENTERS);
    const targets = rng.shuffle(CENTERS);
    const left: ChoiceOption[] = items.map((c) => ({ id: `l-${c.id}`, label: byLines ? c.name : c.prop }));
    const right: ChoiceOption[] = targets.map((c) => ({ id: `r-${c.id}`, label: byLines ? c.lines : c.name }));
    const pairs = Object.fromEntries(CENTERS.map((c) => [`l-${c.id}`, `r-${c.id}`]));
    return {
      prompt: byLines
        ? `In $\\triangle ${t}$, four different sets of special segments are drawn. Match each point of concurrency with the segments that meet at it.`
        : `For $\\triangle ${t}$, match each description of a point of concurrency with its name.`,
      answer: { kind: "match", left, right, pairs },
      answerDisplay: CENTERS.map((c) => (byLines ? `\\text{${c.name}} \\to \\text{${c.lines}}` : `\\text{${c.prop}} \\to \\text{${c.name}}`)).join(",\\ \\ "),
      hints: [
        "Each center is named for the kind of segment that creates it: circum- (circle around), in- (circle inside), centroid (medians), ortho- (right angles).",
        "The circumcenter comes from perpendicular bisectors, the incenter from angle bisectors, the centroid from medians, and the orthocenter from altitudes.",
      ],
      solution: [
        { text: "Perpendicular bisectors of the sides meet at the **circumcenter**; every point on one is equidistant from its endpoints, so the circumcenter is equally far from all three vertices." },
        { text: "Angle bisectors meet at the **incenter**; points on an angle bisector are equidistant from the two sides of the angle, so the incenter is equally far from all three sides." },
        { text: "Medians (vertex to midpoint of the opposite side) meet at the **centroid**, which splits each median 2 : 1 with the longer piece next to the vertex." },
        { text: "Altitudes (a vertex perpendicular to the opposite side) meet at the **orthocenter**, which has no equal-distance property." },
      ],
      misconceptions: ["concurrency-confusion"],
      params: { triangle: t, byLines },
    };
  },
  verify(q) {
    if (q.answer.kind !== "match") return ["expected match"];
    const bad = Object.entries(q.answer.pairs).filter(([l, r]) => l.slice(2) !== r.slice(2));
    return bad.length ? ["pairs do not align by center id"] : [];
  },
};

/* ------------------------------------------------------------------ */
/* identify.facts                                                      */
/* ------------------------------------------------------------------ */

const CONFUSE: Record<string, string> = {
  circum: "The circumcenter is where the perpendicular bisectors meet.",
  in: "The incenter is where the angle bisectors meet.",
  centroid: "The centroid is where the medians meet.",
  ortho: "The orthocenter is where the altitudes meet.",
};

function centerOptions(rng: Parameters<QuestionTemplate["generate"]>[0]["rng"], correctId: string) {
  const correct = CENTERS.find((c) => c.id === correctId)!;
  return choiceSpec(
    rng,
    correct.name,
    CENTERS.filter((c) => c.id !== correctId).map((c) => ({
      label: c.name,
      misconception: "concurrency-confusion" as const,
      feedback: `${CONFUSE[c.id]} That is not the center this question describes.`,
    })),
    { min: 4 },
  );
}

const CONTEXTS = {
  circum: [
    { items: "three towns", build: "a cell tower that is the same distance from each town", shape: "the triangle formed by the towns" },
    { items: "three houses", build: "a community mailbox that is the same distance from all three houses", shape: "the triangle formed by the houses" },
    { items: "three playground structures", build: "a water fountain the same walking distance from each structure", shape: "the triangle formed by the structures" },
    { items: "three schools", build: "a bus depot equally far from all three schools", shape: "the triangle formed by the schools" },
  ],
  in: [
    { items: "a triangular park", build: "the largest circular fountain that fits inside the park, touching all three sides", shape: "the park" },
    { items: "a triangular garden bed", build: "a circular pond as large as possible that touches all three edges", shape: "the garden bed" },
    { items: "a triangular piece of fabric", build: "the center of the largest circle that can be cut out of it", shape: "the fabric" },
    { items: "a triangular lot bordered by three streets", build: "a sign that is the same distance from all three streets", shape: "the lot" },
  ],
  centroid: [
    { items: "a triangular metal plate", build: "the point where the plate balances on a pencil tip", shape: "the plate" },
    { items: "a triangular wooden sign", build: "the center of gravity of the sign", shape: "the sign" },
    { items: "a triangular cardboard cutout", build: "the point where it can be balanced on a finger", shape: "the cutout" },
    { items: "a triangular mobile piece", build: "the spot to hang it from by a string so it stays level", shape: "the piece" },
  ],
} as const;

export const identifyFacts: QuestionTemplate = {
  id: "u5.concurrency-identify.facts",
  skillId: "u5.concurrency-identify",
  title: "Identify the point of concurrency",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 50,
  generate({ rng, difficulty }) {
    if (difficulty === 1) {
      const c = rng.pick(CENTERS);
      const t = letters(rng, 3).join("");
      const noun = c.id === "circum" ? "perpendicular bisectors of the three sides" : c.id === "in" ? "angle bisectors of the three angles" : c.id === "centroid" ? "medians" : "altitudes";
      return {
        prompt: `The ${noun} of $\\triangle ${t}$ all pass through one point. What is that point called?`,
        answer: { ...centerOptions(rng, c.id), display: c.name },
        answerDisplay: `\\text{${c.name}}`,
        hints: ["Each center is named for the segments that create it.", `Think of which kind of segment is described: ${noun}.`],
        solution: [
          { text: `The ${noun} are the segments that create the ${c.name.toLowerCase()}.` },
          { text: `So the point where they meet is the **${c.name.toLowerCase()}**.` },
        ],
        misconceptions: ["concurrency-confusion"],
        params: { kind: "lines", center: c.id },
      };
    }
    if (difficulty === 2) {
      const id = rng.pick(["circum", "in", "centroid"] as const);
      const ctx = rng.pick(CONTEXTS[id] as readonly { items: string; build: string; shape: string }[]);
      const reason =
        id === "circum"
          ? "A point equally far from all three vertices lies on all three perpendicular bisectors, so it is the circumcenter."
          : id === "in"
            ? "A point equally far from all three sides lies on all three angle bisectors, so it is the incenter. It is the center of the largest inscribed circle."
            : "The balance point (center of gravity) of a triangle is where the three medians meet, the centroid.";
      const prompt =
        id === "circum"
          ? `A planner has ${ctx.items} and wants ${ctx.build}. Which point of concurrency of ${ctx.shape} gives the location?`
          : id === "in"
            ? `An architect has ${ctx.items} and wants ${ctx.build}. Which point of concurrency of ${ctx.shape} marks its center?`
            : `A craftsperson has ${ctx.items} and wants to find ${ctx.build}. Which point of concurrency of ${ctx.shape} gives that location?`;
      return {
        prompt,
        answer: { ...centerOptions(rng, id), display: CENTERS.find((c) => c.id === id)!.name },
        answerDisplay: `\\text{${CENTERS.find((c) => c.id === id)!.name}}`,
        hints: ["Decide what property the point needs: equal distance to corners, equal distance to sides, or balance.", "Circumcenter: equidistant from vertices. Incenter: equidistant from sides. Centroid: balance point."],
        solution: [
          { text: "Translate the situation into a property of the point (equal distance to the corners, equal distance to the sides, or balance)." },
          { text: reason },
        ],
        misconceptions: ["concurrency-confusion"],
        params: { kind: "context", center: id },
      };
    }
    if (difficulty === 3) {
      const c = rng.pick(CENTERS);
      const type = rng.pick(["acute", "right", "obtuse"] as const);
      const loc = locationOf(c.id, type);
      const label = { inside: "Inside the triangle", on: "On the triangle", outside: "Outside the triangle" };
      const t = letters(rng, 3).join("");
      const why =
        c.id === "in" || c.id === "centroid"
          ? `The ${c.name.toLowerCase()} is always inside every triangle.`
          : c.id === "circum"
            ? type === "right"
              ? "In a right triangle the circumcenter is the midpoint of the hypotenuse, which lies on the triangle."
              : type === "acute"
                ? "In an acute triangle the perpendicular bisectors meet inside the triangle."
                : "In an obtuse triangle the perpendicular bisectors meet outside the triangle."
            : type === "right"
              ? "In a right triangle two altitudes are the legs, so the orthocenter is the right-angle vertex, on the triangle."
              : type === "acute"
                ? "In an acute triangle all three altitudes are inside, so they meet inside."
                : "In an obtuse triangle the altitudes must be extended outside, so their lines meet outside the triangle.";
      return {
        prompt: `$\\triangle ${t}$ is ${type === "acute" ? "an acute" : type === "right" ? "a right" : "an obtuse"} triangle. Where is its ${c.name.toLowerCase()}?`,
        answer: {
          ...choiceSpec(
            rng,
            label[loc],
            (["inside", "on", "outside"] as const)
              .filter((l) => l !== loc)
              .map((l) => ({ label: label[l], misconception: "concurrency-confusion" as const, feedback: "Think about where the defining segments meet in this type of triangle." })),
            { keepOrder: false },
          ),
          display: label[loc],
        },
        answerDisplay: `\\text{${label[loc]}}`,
        hints: [`Recall the location row of the table for the ${c.name.toLowerCase()}.`, "Only the circumcenter and orthocenter can leave the triangle; the incenter and centroid are always inside."],
        solution: [{ text: `The ${c.name.toLowerCase()} is formed by the ${c.lines.toLowerCase()}.` }, { text: why }],
        misconceptions: ["concurrency-confusion"],
        params: { kind: "location", center: c.id, type, loc },
      };
    }
    // d4: reverse reasoning
    const c = rng.pick([CENTERS[0], CENTERS[3]]);
    const loc = rng.pick(["inside", "on", "outside"] as const);
    const answerType = loc === "inside" ? "acute" : loc === "on" ? "right" : "obtuse";
    const t = letters(rng, 3).join("");
    const phrase = { inside: "lies inside the triangle", on: "lies on the triangle itself", outside: "lies outside the triangle" }[loc];
    const nice = { acute: "Acute", right: "Right", obtuse: "Obtuse" };
    return {
      prompt: `The ${c.name.toLowerCase()} of $\\triangle ${t}$ ${phrase}. What kind of triangle must $\\triangle ${t}$ be?`,
      answer: {
        ...choiceSpec(
          rng,
          nice[answerType],
          (["acute", "right", "obtuse"] as const)
            .filter((x) => x !== answerType)
            .map((x) => ({ label: nice[x], misconception: "concurrency-confusion" as const, feedback: `For a ${x} triangle the ${c.name.toLowerCase()} is ${locationOf(c.id, x) === "on" ? "on the triangle" : locationOf(c.id, x) === "inside" ? "inside the triangle" : "outside the triangle"}.` })),
        ),
        display: nice[answerType],
      },
      answerDisplay: `\\text{${nice[answerType]}}`,
      hints: [`The ${c.name.toLowerCase()} is inside for acute triangles, on the triangle for right triangles, and outside for obtuse triangles.`, "Match the location in the question to the type of triangle."],
      solution: [
        { text: `For both the circumcenter and the orthocenter: acute triangle gives a point inside, right triangle gives a point on the triangle, obtuse triangle gives a point outside.` },
        { text: `The ${c.name.toLowerCase()} ${phrase}, so the triangle is **${answerType}**.` },
      ],
      misconceptions: ["concurrency-confusion"],
      params: { kind: "reverse", center: c.id, loc, answerType },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; center: string; type?: string; loc?: string; answerType?: string };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const correct = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!.label;
    if (p.kind === "location") {
      const exp = locationOf(p.center as never, p.type as never);
      const want = { inside: "Inside the triangle", on: "On the triangle", outside: "Outside the triangle" }[exp];
      return correct === want ? [] : [`expected ${want}, got ${correct}`];
    }
    if (p.kind === "reverse") {
      const found = (["acute", "right", "obtuse"] as const).filter((t) => locationOf(p.center as never, t) === p.loc);
      return found.length === 1 && correct.toLowerCase() === found[0] ? [] : [`reverse mismatch ${correct}`];
    }
    return [];
  },
};

function locationOf(center: string, type: string): "inside" | "on" | "outside" {
  if (center === "in" || center === "centroid") return "inside";
  return type === "acute" ? "inside" : type === "right" ? "on" : "outside";
}

/* ------------------------------------------------------------------ */
/* properties.centroid                                                 */
/* ------------------------------------------------------------------ */

const MEDIANS = [
  { v: "A", m: "D", other: "BE" },
  { v: "B", m: "E", other: "AD" },
  { v: "C", m: "F", other: "AD" },
] as const;

export const centroidLengths: QuestionTemplate = {
  id: "u5.concurrency-properties.centroid",
  skillId: "u5.concurrency-properties",
  title: "Centroid and the 2 : 1 ratio",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "geometry", "word-problem"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const med = rng.pick(MEDIANS);
    const V = med.v;
    const M = med.m;
    const AG = `${V}G`;
    const GM = `G${M}`;
    const whole = `${V}${M}`;
    const names = ["A", "B", "C"];
    const fig = triangleFigure(["A", "B", "C"], "centroid", "G");
    fig.caption = "Medians AD, BE and CF meet at the centroid G. Not drawn to scale.";
    void names;
    const base = {
      diagram: fig,
      hints: [] as string[],
    };
    if (difficulty <= 2) {
      const u = rng.int(2, 12);
      const val = { short: u, long: 2 * u, whole: 3 * u };
      const kinds = difficulty === 1 ? (["short", "long"] as const) : (["short", "long", "whole"] as const);
      const given = rng.pick(kinds);
      const ask = rng.pick(kinds.filter((k) => k !== given));
      const nm = { short: GM, long: AG, whole };
      const answer = val[ask];
      const ratioNote = "The centroid splits each median 2 : 1, with the longer piece next to the vertex: $" + `${AG} = 2\\cdot ${GM}` + "$ and $" + `${whole} = 3\\cdot ${GM}` + "$.";
      const wrongSwap = ask === "long" ? val.short : ask === "short" ? val.long : val.long;
      return {
        ...base,
        prompt: `In $\\triangle ABC$, the medians meet at the centroid $G$. Median $\\overline{${whole}}$ has $${M}$ as the midpoint of the opposite side. If $${nm[given]} = ${val[given]}$, find $${nm[ask]}$.`,
        answer: { kind: "numeric", value: answer, display: `${answer}` },
        answerDisplay: `${nm[ask]} = ${answer}`,
        inputHint: "Enter a number",
        hints: [
          `On the median $\\overline{${whole}}$, the centroid $G$ is closer to $${M}$ (the midpoint) than to $${V}$ (the vertex).`,
          ratioNote,
          `Write $${GM} = x$, $${AG} = 2x$, $${whole} = 3x$, then use $${nm[given]} = ${val[given]}$ to find $x = ${u}$.`,
        ],
        solution: [
          { text: ratioNote },
          { text: `Let $${GM} = x$. Then $${AG} = 2x$ and $${whole} = 3x$.`, math: `${GM} = x,\\quad ${AG} = 2x,\\quad ${whole} = 3x` },
          { text: `Use the given length to find $x$.`, math: `${given === "short" ? "x" : given === "long" ? "2x" : "3x"} = ${val[given]} \\Rightarrow x = ${u}` },
          { text: `Compute the requested segment.`, math: `${nm[ask]} = ${ask === "short" ? "x" : ask === "long" ? "2x" : "3x"} = ${answer}` },
        ],
        distractors: numDistractors(answer, [
          { v: wrongSwap, m: "concurrency-confusion", f: "The longer piece of the median is next to the vertex, not next to the midpoint." },
          { v: val[given] / 2, m: "concurrency-confusion", f: "The centroid does not cut a median in half; it splits it 2 : 1." },
          { v: val[given] * 2, m: "arithmetic", f: "Check which piece you were given and which one you are asked for before multiplying." },
          { v: val[given] + val[ask === "long" ? "short" : "long"], m: "arithmetic", f: "Use the ratio, not addition of unrelated pieces." },
        ]),
        misconceptions: ["concurrency-confusion"],
        params: { mode: "ratio", u, given, ask },
      };
    }
    const k = difficulty === 3 ? 2 : 3;
    const t = twoLinear(rng, k);
    const bigName = difficulty === 3 ? AG : whole;
    const answerIsWhole = difficulty === 3;
    const answer = answerIsWhole ? 3 * t.small : 2 * t.small;
    const askName = answerIsWhole ? whole : AG;
    const eq = `${lin(t.p, t.q)} = ${k}(${lin(t.r, t.s)})`;
    return {
      ...base,
      prompt: `$G$ is the centroid of $\\triangle ABC$ and $${M}$ is the midpoint of the side opposite $${V}$. On median $\\overline{${whole}}$, $${bigName} = ${lin(t.p, t.q)}$ and $${GM} = ${lin(t.r, t.s)}$.\n\nFind the length of $${askName}$.`,
      answer: { kind: "numeric", value: answer, display: `${answer}` },
      answerDisplay: `${askName} = ${answer}`,
      inputHint: "Enter a number (not x)",
      hints: [
        `Use the 2 : 1 ratio to relate $${bigName}$ and $${GM}$: $${bigName} = ${k}\\cdot ${GM}$.`,
        `Set up $${eq}$ and solve for $x$.`,
        `After finding $x = ${t.x}$, substitute it into $${GM} = ${lin(t.r, t.s)}$ to get $${t.small}$. Then ${answerIsWhole ? `$${whole} = 3\\cdot ${t.small}$` : `$${AG} = 2\\cdot ${t.small}$`}.`,
      ],
      solution: [
        { text: `The centroid splits the median 2 : 1: $${AG} = 2\\cdot ${GM}$ and $${whole} = 3\\cdot ${GM}$. Here ${bigName} is ${k} times ${GM}.`, math: `${bigName} = ${k}\\,${GM}` },
        { text: "Substitute the expressions and solve for $x$.", math: `${eq} \\Rightarrow ${lin(t.p, t.q)} = ${lin(k * t.r, k * t.s)} \\Rightarrow x = ${t.x}` },
        { text: `Find $${GM}$.`, math: `${GM} = ${evalLin(t.r, t.x, t.s)} = ${t.small}` },
        { text: `The question asks for $${askName}$, not $x$.`, math: `${askName} = ${answerIsWhole ? 3 : 2}\\cdot ${t.small} = ${answer}` },
      ],
      distractors: numDistractors(answer, [
        { v: t.x, m: "concept-misread", f: "That is the value of $x$. The question asks for the length of a segment." },
        { v: t.small, m: "concept-misread", f: `That is only $${GM}$; the question asks for $${askName}$.` },
        { v: t.big, m: "concept-misread", f: `That is $${bigName}$; check which segment is requested.` },
      ]),
      misconceptions: ["concurrency-confusion", "concept-misread"],
      params: { mode: "alg", k, ...t, answerIsWhole },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string | boolean>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    if (p.mode === "ratio") {
      const u = p.u as number;
      const val: Record<string, number> = { short: u, long: 2 * u, whole: u + 2 * u };
      return Math.abs(val[p.ask as string]! - q.answer.value) < 1e-9 ? [] : ["ratio answer mismatch"];
    }
    const x = p.x as number;
    const big = (p.p as number) * x + (p.q as number);
    const small = (p.r as number) * x + (p.s as number);
    const problems: string[] = [];
    if (Math.abs(big - (p.k as number) * small) > 1e-9) problems.push("x does not satisfy the ratio");
    const want = p.answerIsWhole ? big + small : big === (p.k as number) * small && (p.k as number) === 3 ? (2 / 3) * big : 0;
    if (Math.abs(want - q.answer.value) > 1e-9) problems.push(`answer ${q.answer.value} != ${want}`);
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* properties.centroid-coords                                          */
/* ------------------------------------------------------------------ */

function ptDistractors(answer: P, items: { p: P; m: MisconceptionId; f: string }[]): Distractor[] {
  return items
    .filter((it) => Math.abs(it.p[0] - answer[0]) > 1e-9 || Math.abs(it.p[1] - answer[1]) > 1e-9)
    .map((it) => ({ value: `(${plainCoord(it.p[0])}, ${plainCoord(it.p[1])})`, misconception: it.m, feedback: it.f }));
}

/** A coordinate as a short exact string: integers stay integers, thirds/halves/sixths become a/b (never 1.6666666666666667). */
function plainCoord(n: number): string {
  if (Number.isInteger(n)) return String(n);
  for (const d of [2, 3, 4, 6]) {
    const k = n * d;
    if (Math.abs(k - Math.round(k)) < 1e-9) return `${Math.round(k)}/${d}`;
  }
  return String(Math.round(n * 1e4) / 1e4);
}

function area2(a: P, b: P, c: P) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
}

export const centroidCoords: QuestionTemplate = {
  id: "u5.concurrency-properties.centroid-coords",
  skillId: "u5.concurrency-properties",
  title: "Centroid on the coordinate plane",
  difficulties: [2, 3, 4, 5],
  formats: ["point", "geometry"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const R = difficulty >= 4 ? 8 : 6;
    let A: P, B: P, C: P;
    for (let tries = 0; ; tries++) {
      A = [rng.int(-R, R), rng.int(-R, R)];
      B = [rng.int(-R, R), rng.int(-R, R)];
      C = [rng.int(-R, R), rng.int(-R, R)];
      if (area2(A, B, C) === 0 || Math.abs(area2(A, B, C)) < 8) continue;
      const sx = A[0] + B[0] + C[0];
      const sy = A[1] + B[1] + C[1];
      if (difficulty !== 3 && (sx % 3 !== 0 || sy % 3 !== 0)) continue;
      if (difficulty === 3 && sx % 3 === 0 && sy % 3 === 0) continue;
      if (tries > 20000) throw new Error("centroidCoords: no triangle");
      break;
    }
    const sx = A[0] + B[0] + C[0];
    const sy = A[1] + B[1] + C[1];
    const G: P = [sx / 3, sy / 3];
    const pt = (p: P) => `(${p[0]}, ${p[1]})`;
    const gTex = (x: number, y: number) => {
      const f = (n: number) => frac(Math.round(n * 3), 3).toTex();
      return `\\left(${f(x)}, ${f(y)}\\right)`;
    };
    const lim = R + 2;
    const graphBase = { type: "graph" as const, x: [-lim, lim] as [number, number], y: [-lim, lim] as [number, number], step: 2 };
    if (difficulty <= 3) {
      return {
        diagram: { ...graphBase, curves: [{ kind: "polyline", points: [A, B, C], closed: true, tone: "accent" }], points: [{ x: A[0], y: A[1], label: "A" }, { x: B[0], y: B[1], label: "B" }, { x: C[0], y: C[1], label: "C" }] },
        prompt: `$\\triangle ABC$ has vertices $A${pt(A)}$, $B${pt(B)}$ and $C${pt(C)}$. Find the coordinates of its centroid.`,
        answer: { kind: "point", x: G[0], y: G[1], display: gTex(G[0], G[1]) },
        answerDisplay: gTex(G[0], G[1]),
        inputHint: "Enter a point like (2, -1) or (7/3, 1)",
        hints: ["The centroid is the average position of the three vertices.", "Average the x-coordinates, then average the y-coordinates.", `$x = \\frac{${A[0]} + ${par(B[0])} + ${par(C[0])}}{3}$ and $y = \\frac{${A[1]} + ${par(B[1])} + ${par(C[1])}}{3}$.`],
        solution: [
          { text: "The centroid is the mean of the vertices.", math: "G = \\left(\\frac{x_1+x_2+x_3}{3},\\ \\frac{y_1+y_2+y_3}{3}\\right)" },
          { text: "Add the x-coordinates and the y-coordinates separately.", math: `x_1+x_2+x_3 = ${sx},\\quad y_1+y_2+y_3 = ${sy}` },
          { text: "Divide each sum by 3.", math: `G = ${gTex(G[0], G[1])}` },
        ],
        distractors: ptDistractors(G, [
          { p: [sx, sy], m: "arithmetic", f: "That is the sum of the coordinates. Divide by 3 for the average." },
          { p: [sx / 2, sy / 2], m: "fraction-arithmetic", f: "Divide by 3 (three vertices), not 2." },
          { p: [G[1], G[0]], m: "concept-misread", f: "Write the point as (x, y) with x first." },
        ]),
        misconceptions: ["fraction-arithmetic", "arithmetic"],
        params: { A, B, C },
      };
    }
    if (difficulty === 4) {
      return {
        diagram: { ...graphBase, curves: [{ kind: "polyline", points: [A, B], tone: "accent" }], points: [{ x: A[0], y: A[1], label: "A" }, { x: B[0], y: B[1], label: "B" }, { x: G[0], y: G[1], label: "G", tone: "warning" }] },
        prompt: `The centroid of $\\triangle ABC$ is $G${pt(G)}$. Two of the vertices are $A${pt(A)}$ and $B${pt(B)}$. Find the coordinates of vertex $C$.`,
        answer: { kind: "point", x: C[0], y: C[1], display: `\\left(${C[0]}, ${C[1]}\\right)` },
        answerDisplay: `C = \\left(${C[0]}, ${C[1]}\\right)`,
        inputHint: "Enter a point like (2, -1)",
        hints: ["The centroid's x-coordinate is the average of the three x-coordinates, and likewise for y.", `Write $\\frac{${A[0]} + ${par(B[0])} + x_C}{3} = ${G[0]}$ and solve for $x_C$.`, "Do the same for y: multiply the centroid's coordinate by 3, then subtract the two known coordinates."],
        solution: [
          { text: "Use the averaging formula for each coordinate.", math: `\\frac{${A[0]} + ${par(B[0])} + x_C}{3} = ${G[0]},\\qquad \\frac{${A[1]} + ${par(B[1])} + y_C}{3} = ${G[1]}` },
          { text: "Multiply both sides by 3.", math: `${A[0]} + ${par(B[0])} + x_C = ${3 * G[0]},\\qquad ${A[1]} + ${par(B[1])} + y_C = ${3 * G[1]}` },
          { text: "Subtract the known coordinates.", math: `x_C = ${C[0]},\\quad y_C = ${C[1]}` },
        ],
        distractors: ptDistractors(C, [
          { p: [3 * G[0], 3 * G[1]], m: "arithmetic", f: "That is the SUM of all three vertices. Subtract the two known vertices." },
          { p: [G[0], G[1]], m: "concept-misread", f: "That is the centroid you were given, not the missing vertex." },
          { p: [2 * G[0] - A[0], 2 * G[1] - A[1]], m: "arithmetic", f: "Use all three vertices in the average: the centroid is not the midpoint of two points." },
        ]),
        misconceptions: ["arithmetic"],
        params: { A, B, C, G },
      };
    }
    // d5: use the 2:1 ratio along a median.
    const M: P = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
    const gx = (2 * M[0] + A[0]) / 3;
    const gy = (2 * M[1] + A[1]) / 3;
    const Mx = Number.isInteger(M[0]) && Number.isInteger(M[1]);
    return {
      diagram: { ...graphBase, curves: [{ kind: "polyline", points: [A, B], tone: "accent" }], points: [{ x: A[0], y: A[1], label: "A" }, { x: B[0], y: B[1], label: "B" }, { x: gx, y: gy, label: "G", tone: "warning" }] },
      prompt: `In $\\triangle ABC$, $M$ is the midpoint of $\\overline{BC}$ and the median $\\overline{AM}$ contains the centroid $G${pt([gx, gy])}$. If $A${pt(A)}$ and $B${pt(B)}$, find the coordinates of $C$.`,
      answer: { kind: "point", x: C[0], y: C[1], display: `\\left(${C[0]}, ${C[1]}\\right)` },
      answerDisplay: `C = \\left(${C[0]}, ${C[1]}\\right)`,
      inputHint: "Enter a point like (2, -1)",
      hints: ["$G$ divides $\\overline{AM}$ so that $AG : GM = 2 : 1$, which means $G$ is two-thirds of the way from $A$ to $M$.", "Find $M$ first: $M = A + \\tfrac{3}{2}(G - A)$.", "Then $M$ is the midpoint of $B$ and $C$, so $C = 2M - B$."],
      solution: [
        { text: "$G$ is $\\tfrac23$ of the way from $A$ to $M$, so $M$ is $\\tfrac32$ of the way from $A$ to $G$.", math: `M = A + \\tfrac{3}{2}(G - A) = ${Mx ? `(${M[0]}, ${M[1]})` : `(${M[0]}, ${M[1]})`}` },
        { text: "$M$ is the midpoint of $\\overline{BC}$, so each coordinate of $C$ is twice that of $M$ minus that of $B$.", math: `C = 2M - B = \\left(2(${M[0]}) - ${par(B[0])},\\ 2(${M[1]}) - ${par(B[1])}\\right)` },
        { text: "Simplify.", math: `C = (${C[0]}, ${C[1]})` },
      ],
      distractors: ptDistractors(C, [
        { p: [M[0], M[1]], m: "concept-misread", f: "That is the midpoint $M$ of $\\overline{BC}$, not the vertex $C$." },
        { p: [2 * gx - A[0], 2 * gy - A[1]], m: "concurrency-confusion", f: "$G$ is not the midpoint of $\\overline{AM}$; it is two-thirds of the way from $A$." },
      ]),
      misconceptions: ["concurrency-confusion"],
      params: { A, B, C, G: [gx, gy] },
    };
  },
  verify(q) {
    const p = q.params as { A: P; B: P; C: P };
    if (q.answer.kind !== "point") return ["expected point"];
    const G: P = [(p.A[0] + p.B[0] + p.C[0]) / 3, (p.A[1] + p.B[1] + p.C[1]) / 3];
    if (q.difficulty <= 3) return Math.abs(q.answer.x - G[0]) + Math.abs(q.answer.y - G[1]) < 1e-9 ? [] : ["centroid mismatch"];
    // Check that the answer vertex reproduces the stated centroid via the 2:1 median rule.
    const M: P = [(p.B[0] + q.answer.x) / 2, (p.B[1] + q.answer.y) / 2];
    const G2 = lerp(p.A, M, 2 / 3);
    return Math.abs(G2[0] - G[0]) + Math.abs(G2[1] - G[1]) < 1e-9 && q.answer.x === p.C[0] && q.answer.y === p.C[1] ? [] : ["median rule mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* properties.equidistant                                              */
/* ------------------------------------------------------------------ */

function equalExpr(rng: Parameters<QuestionTemplate["generate"]>[0]["rng"]) {
  for (let i = 0; i < 500; i++) {
    const x = rng.int(2, 9);
    const L = rng.int(8, 40);
    const p = rng.int(2, 6);
    const r = rng.int(1, 5);
    if (p === r) continue;
    const q = L - p * x;
    const s = L - r * x;
    if (q === 0 || s === 0 || Math.abs(q) > 30 || Math.abs(s) > 30) continue;
    return { x, L, p, q, r, s };
  }
  throw new Error("equalExpr failed");
}

export const equidistant: QuestionTemplate = {
  id: "u5.concurrency-properties.equidistant",
  skillId: "u5.concurrency-properties",
  title: "Circumcenter, incenter and equal distances",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const nm = letters(rng, 3);
    const [a, b, c] = nm as [string, string, string];
    if (difficulty === 2) {
      const e = equalExpr(rng);
      const O = rng.pick(["O", "P", "Q"]);
      const fig = triangleFigure(nm, "circum", O);
      fig.caption = "Not drawn to scale.";
      return {
        diagram: fig,
        prompt: `$${O}$ is the circumcenter of $\\triangle ${a}${b}${c}$. If $${O}${a} = ${lin(e.p, e.q)}$ and $${O}${b} = ${lin(e.r, e.s)}$, find $${O}${c}$.`,
        answer: { kind: "numeric", value: e.L, display: `${e.L}` },
        answerDisplay: `${O}${c} = ${e.L}`,
        inputHint: "Enter a number",
        hints: ["The circumcenter is equidistant from the three vertices.", `So $${O}${a} = ${O}${b} = ${O}${c}$. Set the two given expressions equal and solve for $x$.`, `After you find $x = ${e.x}$, substitute it into either expression; that common value is $${O}${c}$.`],
        solution: [
          { text: `The circumcenter is the same distance from all three vertices: $${O}${a} = ${O}${b} = ${O}${c}$.` },
          { text: "Set the two expressions equal and solve.", math: `${lin(e.p, e.q)} = ${lin(e.r, e.s)} \\Rightarrow x = ${e.x}` },
          { text: `Substitute into $${O}${a}$.`, math: `${O}${a} = ${evalLin(e.p, e.x, e.q)} = ${e.L}` },
          { text: `Since all three distances are equal, $${O}${c} = ${e.L}$.` },
        ],
        distractors: numDistractors(e.L, [
          { v: e.x, m: "concept-misread", f: "That is $x$. The question asks for a length." },
          { v: e.L * 2, m: "concurrency-confusion", f: "The circumcenter's distances to the three vertices are all equal; do not double." },
          { v: e.L / 2, m: "concurrency-confusion", f: "The circumradius is the whole distance to a vertex." },
        ]),
        misconceptions: ["concurrency-confusion", "concept-misread"],
        params: { mode: "circum", ...e },
      };
    }
    if (difficulty === 3) {
      const e = equalExpr(rng);
      const I = rng.pick(["I", "P", "Q"]);
      const fig = triangleFigure(nm, "in", I);
      fig.caption = "Dashed segments are perpendicular to the sides. Not drawn to scale.";
      return {
        diagram: fig,
        prompt: `$${I}$ is the incenter of $\\triangle ${a}${b}${c}$. The distance from $${I}$ to $\\overline{${a}${b}}$ is $${lin(e.p, e.q)}$ and the distance from $${I}$ to $\\overline{${b}${c}}$ is $${lin(e.r, e.s)}$. Find the distance from $${I}$ to $\\overline{${c}${a}}$.`,
        answer: { kind: "numeric", value: e.L, display: `${e.L}` },
        answerDisplay: `${e.L}`,
        inputHint: "Enter a number",
        hints: ["The incenter is equidistant from the three SIDES (distances measured perpendicular to each side).", "Set the two given distances equal and solve for $x$.", `With $x = ${e.x}$, evaluate either expression; the third distance is the same.`],
        solution: [
          { text: "The incenter lies on all three angle bisectors, so it is the same distance from each side. All three distances are equal." },
          { text: "Equate the two given distances.", math: `${lin(e.p, e.q)} = ${lin(e.r, e.s)} \\Rightarrow x = ${e.x}` },
          { text: "Evaluate one distance.", math: `${evalLin(e.p, e.x, e.q)} = ${e.L}` },
          { text: `The distance from $${I}$ to $\\overline{${c}${a}}$ is the same: $${e.L}$.` },
        ],
        distractors: numDistractors(e.L, [
          { v: e.x, m: "concept-misread", f: "That is $x$, not a distance." },
          { v: 2 * e.L, m: "concurrency-confusion", f: "All three perpendicular distances from the incenter are equal." },
          { v: e.p * e.x + e.q + e.r * e.x + e.s, m: "concurrency-confusion", f: "Do not add the distances; they are equal to each other." },
        ]),
        misconceptions: ["concurrency-confusion"],
        params: { mode: "in", ...e },
      };
    }
    if (difficulty === 4) {
      const t = twoLinear(rng, 2, 12);
      const I = "I";
      const fig = triangleFigure(nm, "in", I, false, [1]);
      fig.caption = `Not drawn to scale. ${b}${I} bisects angle ${b}.`;
      return {
        diagram: fig,
        prompt: `$\\overline{${b}${I}}$ is an angle bisector of $\\triangle ${a}${b}${c}$, where $${I}$ is the incenter. If $m\\angle ${a}${b}${c} = (${lin(t.p, t.q)})^\\circ$ and $m\\angle ${a}${b}${I} = (${lin(t.r, t.s)})^\\circ$, find $m\\angle ${a}${b}${c}$.`,
        answer: { kind: "numeric", value: t.big, display: `${t.big}^\\circ` },
        answerDisplay: `m\\angle ${a}${b}${c} = ${t.big}^\\circ`,
        inputHint: "Enter the angle measure in degrees",
        hints: [`An angle bisector splits the angle into two equal halves, so $m\\angle ${a}${b}${c} = 2\\cdot m\\angle ${a}${b}${I}$.`, `Solve $${lin(t.p, t.q)} = 2(${lin(t.r, t.s)})$ for $x$.`, `Then substitute $x = ${t.x}$ into the expression for the whole angle $m\\angle ${a}${b}${c}$.`],
        solution: [
          { text: "The bisector cuts the angle in half, so the whole angle is twice the half.", math: `${lin(t.p, t.q)} = 2(${lin(t.r, t.s)})` },
          { text: "Distribute and solve.", math: `${lin(t.p, t.q)} = ${lin(2 * t.r, 2 * t.s)} \\Rightarrow x = ${t.x}` },
          { text: "Evaluate the whole angle (the question asks for it, not for $x$).", math: `m\\angle ${a}${b}${c} = ${evalLin(t.p, t.x, t.q)} = ${t.big}^\\circ` },
        ],
        distractors: numDistractors(t.big, [
          { v: t.small, m: "concurrency-confusion", f: "That is only half of the angle. The question asks for the whole angle." },
          { v: t.x, m: "concept-misread", f: "That is $x$. Substitute it to find the angle." },
          { v: t.big / 2 + t.small, m: "arithmetic", f: "Use the doubling relationship once, then evaluate." },
        ]),
        misconceptions: ["concurrency-confusion", "concept-misread"],
        params: { mode: "bisect", ...t },
      };
    }
    // d5: angles at incenter / circumcenter
    const useIn = rng.chance(0.5);
    if (useIn) {
      let A: number, B: number;
      do {
        A = 2 * rng.int(20, 50);
        B = 2 * rng.int(20, 50);
      } while (A + B > 150 || A === B);
      const ans = 180 - A / 2 - B / 2;
      const fig = triangleFigure(nm, "in", "I", false, [0, 1]);
      fig.caption = `Not drawn to scale. ${a}I and ${b}I are angle bisectors.`;
      return {
        diagram: fig,
        prompt: `$I$ is the incenter of $\\triangle ${a}${b}${c}$. If $m\\angle ${a} = ${A}^\\circ$ and $m\\angle ${b} = ${B}^\\circ$, find $m\\angle ${a}I${b}$.`,
        answer: { kind: "numeric", value: ans, display: `${ans}^\\circ` },
        answerDisplay: `m\\angle ${a}I${b} = ${ans}^\\circ`,
        inputHint: "Enter the angle measure in degrees",
        hints: [`$${a}I$ and $${b}I$ are angle bisectors, so $m\\angle I${a}${b} = \\tfrac12 m\\angle ${a}$ and $m\\angle I${b}${a} = \\tfrac12 m\\angle ${b}$.`, `Triangle $${a}I${b}$ has angles $\\tfrac12 m\\angle ${a}$, $\\tfrac12 m\\angle ${b}$ and $\\angle ${a}I${b}$, which sum to $180^\\circ$.`, `$\\angle ${a}I${b} = 180^\\circ - ${A / 2}^\\circ - ${B / 2}^\\circ$.`],
        solution: [
          { text: "The incenter lies on the angle bisectors from each vertex, so the base angles of $\\triangle " + `${a}I${b}$ are half of $\\angle ${a}$ and $\\angle ${b}$.`, math: `${A}/2 = ${A / 2}^\\circ,\\quad ${B}/2 = ${B / 2}^\\circ` },
          { text: `The angles of $\\triangle ${a}I${b}$ sum to $180^\\circ$.`, math: `m\\angle ${a}I${b} = 180 - ${A / 2} - ${B / 2}` },
          { text: "Simplify.", math: `m\\angle ${a}I${b} = ${ans}^\\circ` },
        ],
        distractors: numDistractors(ans, [
          { v: 180 - A - B, m: "concurrency-confusion", f: "That is angle $" + c + "$. The bisectors cut the angles at $" + a + "$ and $" + b + "$ in half before you use the triangle sum." },
          { v: A / 2 + B / 2, m: "arithmetic", f: "That is the sum of the two half-angles, not the third angle of the small triangle." },
          { v: 90 + (180 - A - B), m: "arithmetic", f: "Check the formula $90^\\circ + \\tfrac12 m\\angle C$; do not use the whole angle $C$." },
        ]),
        misconceptions: ["concurrency-confusion", "arithmetic"],
        params: { mode: "angle-in", A, B, ans },
      };
    }
    const A = 2 * rng.int(15, 44);
    const ans = 2 * A;
    const fig = triangleFigure(nm, "circum", "O");
    fig.caption = "Not drawn to scale.";
    return {
      diagram: fig,
      prompt: `$O$ is the circumcenter of acute $\\triangle ${a}${b}${c}$. If $m\\angle ${b}${a}${c} = ${A}^\\circ$, find $m\\angle ${b}O${c}$.`,
      answer: { kind: "numeric", value: ans, display: `${ans}^\\circ` },
      answerDisplay: `m\\angle ${b}O${c} = ${ans}^\\circ`,
      inputHint: "Enter the angle measure in degrees",
      hints: [`$O$ is equidistant from $${a}$, $${b}$ and $${c}$, so $${a}$, $${b}$, $${c}$ lie on a circle centered at $O$.`, `$\\angle ${b}${a}${c}$ is an inscribed angle and $\\angle ${b}O${c}$ is the central angle on the same arc $${b}${c}$.`, "A central angle is twice an inscribed angle on the same arc."],
      solution: [
        { text: `Because $O$ is equidistant from the vertices, the circumcircle is centered at $O$ and $\\angle ${b}${a}${c}$ is inscribed in it.` },
        { text: `Both angles intercept arc $${b}${c}$. The central angle equals the arc and the inscribed angle is half of it.`, math: `m\\angle ${b}O${c} = 2\\cdot m\\angle ${b}${a}${c}` },
        { text: "Substitute.", math: `m\\angle ${b}O${c} = 2(${A}^\\circ) = ${ans}^\\circ` },
      ],
      distractors: numDistractors(ans, [
        { v: A, m: "angle-relationships", f: "The central angle is twice the inscribed angle on the same arc." },
        { v: A / 2, m: "angle-relationships", f: "You halved instead of doubling: the central angle is the larger one." },
        { v: 180 - 2 * A, m: "angle-relationships", f: "Angle $" + b + "O" + c + "$ is the central angle on arc $" + b + c + "$, not a base angle of the isosceles triangle." },
      ]),
      misconceptions: ["angle-relationships", "concurrency-confusion"],
      params: { mode: "angle-circum", A, ans },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    switch (p.mode) {
      case "circum":
      case "in": {
        const x = p.x as number;
        const d1 = (p.p as number) * x + (p.q as number);
        const d2 = (p.r as number) * x + (p.s as number);
        return d1 === d2 && d1 === v ? [] : [`expressions give ${d1}, ${d2}, answer ${v}`];
      }
      case "bisect": {
        const x = p.x as number;
        const whole = (p.p as number) * x + (p.q as number);
        const half = (p.r as number) * x + (p.s as number);
        return whole === 2 * half && whole === v ? [] : ["bisector mismatch"];
      }
      case "angle-in": {
        // numeric: triangle AIB built from the bisected base angles
        const A = p.A as number;
        const B = p.B as number;
        return Math.abs(A / 2 + B / 2 + v - 180) < 1e-9 ? [] : ["triangle sum mismatch"];
      }
      case "angle-circum": {
        // numeric: place A on the unit circle and measure the central angle
        const A = p.A as number;
        const O: P = [0, 0];
        const arc = 2 * A;
        const Bp = ang(90 + arc / 2);
        const Cp = ang(90 - arc / 2);
        const Ap = ang(270);
        const inscribed = angleBetween(Ap, Bp, Cp);
        const central = angleBetween(O, Bp, Cp);
        return Math.abs(inscribed - A) < 1e-6 && Math.abs(central - v) < 1e-6 ? [] : ["central/inscribed mismatch"];
      }
    }
    return [];
  },
};

function angleBetween(v: P, a: P, b: P): number {
  const u: P = [a[0] - v[0], a[1] - v[1]];
  const w: P = [b[0] - v[0], b[1] - v[1]];
  return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI;
}

export const CONCURRENCY_IDENTIFY = [identifyMatch, identifyFacts];
export const CONCURRENCY_PROPERTIES = [centroidLengths, centroidCoords, equidistant];

void text;
void deg;
