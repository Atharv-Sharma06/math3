import { frac } from "@/lib/math/frac";
import { plain, radicalPlain, radicalTex, simplifySqrt } from "@/lib/math/tex";
import type { AnswerSpec, ChoiceOption, QuestionTemplate } from "../../types";
import { evaluate, parseExpression } from "../../validate/parse";
import {
  circleGraph,
  circleLhsPlain,
  circlePlain,
  circleTex,
  isPerfectSquare,
  pointTex,
  sqTex,
} from "./shared";

/** Radius answer for r², simplified radical, exact. */
function radiusSpec(r2: number): Extract<AnswerSpec, { kind: "numeric" }> {
  return {
    kind: "numeric",
    value: Math.sqrt(r2),
    exact: radicalPlain(1, r2),
    display: radicalTex(1, r2),
    requireExact: !isPerfectSquare(r2),
    form: "simplified-radical",
  };
}

/** Non-square r² whose radical is interesting (has a square factor at least half the time). */
function nonSquareR2(rng: import("@/lib/math/rng").Rng, max: number, preferFactor: boolean): number {
  for (let i = 0; i < 100; i++) {
    const v = rng.int(5, max);
    if (isPerfectSquare(v)) continue;
    if (preferFactor && simplifySqrt(v).outside === 1) continue;
    return v;
  }
  return 12;
}

/* ------------------------------------------------------------------ */

export const circleRead: QuestionTemplate = {
  id: "u4.circle-equation.read",
  skillId: "u4.circle-equation",
  title: "Center and radius of a circle",
  difficulties: [1, 2, 3, 4],
  formats: ["graph-interpretation", "equation"],
  calculator: "none",
  seconds: 75,
  generate({ rng, difficulty }) {
    // Difficulty 1 draws the circle on a [-10, 10] grid, so keep |center| + r <= 9.
    const cMax = difficulty === 1 ? 4 : 6;
    let h = rng.int(-cMax, cMax);
    const k = rng.int(-cMax, cMax);
    if (difficulty >= 2 && h === 0 && k === 0) h = rng.nonZero(5);
    let r2: number;
    let scale = 1;
    if (difficulty <= 2) {
      const r = difficulty === 1 ? rng.int(2, 5) : rng.int(2, 12);
      r2 = r * r;
    } else if (difficulty === 3) {
      r2 = rng.chance(0.25) ? rng.int(3, 11) ** 2 : nonSquareR2(rng, 60, true);
    } else {
      scale = rng.pick([2, 3, 4]);
      r2 = rng.chance(0.4) ? rng.int(2, 9) ** 2 : nonSquareR2(rng, 40, true);
    }
    const rSq = isPerfectSquare(r2) ? Math.round(Math.sqrt(r2)) : 0;

    const eqTex = scale === 1 ? circleTex(h, k, r2) : `${scale}${sqTex("x", h)} + ${scale}${sqTex("y", k)} = ${scale * r2}`;
    let prompt: string;
    let diagram;
    if (difficulty === 1) {
      diagram = circleGraph(h, k, rSq, { rimPoints: true, caption: "Each grid square is 1 unit." });
      prompt = "The graph shows a circle. Read its center and its radius.";
    } else if (difficulty === 2) {
      prompt = `A circle has equation $${eqTex}$. Find its center and radius.`;
    } else if (difficulty === 3) {
      prompt = `A circle has equation $${eqTex}$. Find its center and radius. Write the radius as a simplified radical if it is not a whole number.`;
    } else {
      prompt = `A circle has equation $${eqTex}$. Find its center and radius. Write the radius in simplest radical form if it is not a whole number.`;
    }
    const centerTex = pointTex(h, k);
    const rTex = radicalTex(1, r2);
    const signNote =
      h !== 0 || k !== 0
        ? `The equation uses $(x - h)$ and $(y - k)$, so a plus sign means a NEGATIVE coordinate: ${h !== 0 ? `$(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})$ gives $h = ${h}$` : "there is no $x$-shift, so $h = 0$"}${k !== 0 ? `; $(y ${k < 0 ? "+" : "-"} ${Math.abs(k)})$ gives $k = ${k}$` : "; there is no $y$-shift, so $k = 0$"}.`
        : "";
    const hints =
      difficulty === 1
        ? ["Find the middle of the circle first: halfway between the leftmost and rightmost points.", "The radius is the distance from the center to any point on the circle.", `Center: $${centerTex}$. Count ${rSq} units to the edge.`]
        : [
            "Compare with $(x - h)^2 + (y - k)^2 = r^2$.",
            "A plus sign inside the parentheses means a negative center coordinate. The right side is $r^2$, not $r$.",
            scale > 1 ? `Divide the whole equation by ${scale} first.` : `Center $${centerTex}$; now take the square root of ${r2}.`,
          ];
    const solution =
      difficulty === 1
        ? [
            { text: "The circle is symmetric about its center, so the center is the midpoint of opposite edge points.", math: `\\text{center } ${centerTex}` },
            { text: "The radius is the distance from the center to the edge.", math: `r = ${rSq}` },
          ]
        : [
            ...(scale > 1
              ? [{ text: `Divide every term by ${scale} to match the center-radius form.`, math: circleTex(h, k, r2) }]
              : []),
            { text: "Match $(x - h)^2 + (y - k)^2 = r^2$. " + signNote, math: `\\text{center } ${centerTex}` },
            { text: "The right side is $r^2$, so take its square root and simplify.", math: `r = \\sqrt{${r2}} = ${rTex}` },
          ];
    return {
      prompt,
      diagram,
      answer: {
        kind: "composite",
        parts: [
          { id: "center", label: "Center $(h, k)$", answer: { kind: "point", x: h, y: k, display: centerTex }, inputHint: "like (2, -3)" },
          { id: "radius", label: "Radius $r$", answer: radiusSpec(r2), inputHint: "like 5 or 2sqrt(3)" },
        ],
        display: `\\text{center } ${centerTex},\\; r = ${rTex}`,
      },
      answerDisplay: `\\text{center } ${centerTex},\\; r = ${rTex}`,
      hints,
      solution,
      misconceptions: ["sign-error", "concept-misread"],
      params: { h, k, r2, scale },
    };
  },
  verify(q) {
    const p = q.params as { h: number; k: number; r2: number; scale: number };
    if (q.answer.kind !== "composite") return ["expected composite"];
    const [c, r] = q.answer.parts;
    const problems: string[] = [];
    if (c!.answer.kind !== "point" || c!.answer.x !== p.h || c!.answer.y !== p.k) problems.push("center mismatch");
    // The point (h + r, k) must satisfy the equation as shown (scaled).
    if (r!.answer.kind !== "numeric" || Math.abs(p.scale * (r!.answer.value ** 2) - p.scale * p.r2) > 1e-9) problems.push("radius mismatch");
    return problems;
  },
};

/* ------------------------------------------------------------------ */

type WriteMode = "center-radius" | "graph" | "translate" | "dilate";

export const circleWrite: QuestionTemplate = {
  id: "u4.circle-equation.write",
  skillId: "u4.circle-equation",
  title: "Write the equation of a circle",
  difficulties: [1, 2, 3, 4],
  formats: ["equation", "graph-interpretation"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const mode: WriteMode = difficulty === 1 ? "center-radius" : difficulty === 2 ? "graph" : difficulty === 3 ? "translate" : "dilate";
    let h = rng.int(-7, 7);
    let k = rng.int(-7, 7);
    if (h === 0 && k === 0) k = rng.nonZero(6);
    let r2 = 0;
    let rText = "";
    let prompt = "";
    let diagram;
    let extra: { text: string; math?: string }[] = [];
    let hint2 = "";
    let finalH = h;
    let finalK = k;

    if (mode === "center-radius") {
      const r = rng.int(2, 9);
      r2 = r * r;
      prompt = `Write the equation of the circle with center $${pointTex(h, k)}$ and radius ${r}.`;
      rText = `${r}`;
      hint2 = `Substitute $h = ${h}$, $k = ${k}$ and square the radius: $r^2 = ${r2}$.`;
      extra = [{ text: `Square the radius: $r^2 = ${r}^2 = ${r2}$.` }];
    } else if (mode === "graph") {
      const r = rng.int(2, 5);
      h = rng.int(-4, 4);
      k = rng.int(-4, 4);
      if (h === 0 && k === 0) h = 3;
      finalH = h;
      finalK = k;
      r2 = r * r;
      diagram = circleGraph(h, k, r, { rimPoints: true, caption: "Each grid square is 1 unit." });
      prompt = "The graph shows a circle. Write its equation in center-radius form.";
      hint2 = `Read the center and radius from the graph, then square the radius.`;
      extra = [{ text: `The center is $${pointTex(h, k)}$ and the radius is ${r}, so $r^2 = ${r2}$.` }];
    } else if (mode === "translate") {
      const baseR2 = rng.chance(0.4) ? rng.int(2, 9) ** 2 : nonSquareR2(rng, 40, false);
      r2 = baseR2;
      h = rng.nonZero(8);
      k = rng.nonZero(8);
      finalH = h;
      finalK = k;
      const hd = h > 0 ? `${h} unit${h === 1 ? "" : "s"} right` : `${-h} unit${h === -1 ? "" : "s"} left`;
      const kd = k > 0 ? `${k} unit${k === 1 ? "" : "s"} up` : `${-k} unit${k === -1 ? "" : "s"} down`;
      prompt = `The circle $x^2 + y^2 = ${baseR2}$ is translated ${hd} and ${kd}. Write the equation of the image circle in center-radius form.`;
      hint2 = "A translation moves the center but does not change the radius. The original center is $(0, 0)$.";
      extra = [{ text: `The original circle has center $(0, 0)$ and $r^2 = ${baseR2}$. After the translation the center is $${pointTex(h, k)}$ and $r^2$ stays ${baseR2}.` }];
    } else {
      const s = rng.pick([2, 3]);
      const base = rng.chance(0.5) ? rng.int(1, 4) ** 2 : nonSquareR2(rng, 12, false);
      r2 = base * s * s;
      h = rng.nonZero(7);
      k = rng.nonZero(7);
      finalH = h;
      finalK = k;
      prompt = `A circle has center $${pointTex(h, k)}$ and $r^2 = ${base}$. A second circle has the SAME center but its radius is ${s} times as long. Write the equation of the second circle.`;
      hint2 = `If the radius is multiplied by ${s}, then $r^2$ is multiplied by $${s}^2 = ${s * s}$.`;
      extra = [{ text: `Scaling the radius by ${s} scales $r^2$ by $${s}^2 = ${s * s}$: $r^2 = ${s * s} \\cdot ${base} = ${r2}$.` }];
    }
    h = finalH;
    k = finalK;

    const distractors = [
      { value: circlePlain(-h, -k, r2), misconception: "sign-error" as const, feedback: "The signs of the center are reversed: $(x - h)$ means a center at $x = h$, so a center at $x = " + h + "$ gives $(x " + (h < 0 ? "+ " + -h : "- " + h) + ")$." },
      {
        value: `${circleLhsPlain(h, k)} = ${isPerfectSquare(r2) ? Math.round(Math.sqrt(r2)) : `sqrt(${r2})`}`,
        misconception: "concept-misread" as const,
        feedback: "The right side must be $r^2$, not $r$.",
      },
      {
        value: `${circleLhsPlain(h, k)} = ${plain(frac(r2).mul(4))}`,
        misconception: "radius-diameter" as const,
        feedback: "That is the diameter squared. The equation uses the radius squared.",
      },
    ];
    const lhsTex = circleTex(h, k, r2);
    return {
      prompt,
      diagram,
      answer: { kind: "equation", lhs: circleLhsPlain(h, k), rhs: String(r2), variables: ["x", "y"], requireSameScale: true, display: lhsTex },
      answerDisplay: lhsTex,
      inputHint: "Type the full equation, e.g. (x-2)^2+(y+3)^2=25",
      hints: [
        "Use center-radius form $(x - h)^2 + (y - k)^2 = r^2$.",
        hint2,
        `A coordinate $h = ${h}$ appears as ${h === 0 ? "$x^2$ (no shift)" : `$(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})$`} and $k = ${k}$ as ${k === 0 ? "$y^2$ (no shift)" : `$(y ${k < 0 ? "+" : "-"} ${Math.abs(k)})$`}.`,
      ],
      solution: [
        { text: "Center-radius form of a circle.", math: "(x - h)^2 + (y - k)^2 = r^2" },
        ...extra,
        { text: "Substitute the center and $r^2$. Use parentheses first to get the signs right.", math: `${h === 0 ? "x^2" : `(x - ${h < 0 ? `(${h})` : h})^2`} + ${k === 0 ? "y^2" : `(y - ${k < 0 ? `(${k})` : k})^2`} = ${r2}` },
        { text: "Simplify the signs.", math: lhsTex },
      ],
      distractors,
      misconceptions: ["sign-error", "concept-misread"],
      params: { h, k, r2, mode, rText },
    };
  },
  verify(q) {
    const p = q.params as { h: number; k: number; r2: number };
    if (q.answer.kind !== "equation") return ["expected equation"];
    const lhs = parseExpression(q.answer.lhs, ["x", "y"]);
    const r = Math.sqrt(p.r2);
    const problems: string[] = [];
    for (const t of [0, 1, 2.2, 4, 5.5]) {
      const x = p.h + r * Math.cos(t);
      const y = p.k + r * Math.sin(t);
      const v = evaluate(lhs, { x, y });
      if (typeof v !== "number" || Math.abs(v - p.r2) > 1e-7) problems.push(`point at t=${t} not on circle (${String(v)} vs ${p.r2})`);
    }
    if (Math.abs(Number(q.answer.rhs) - p.r2) > 1e-9) problems.push("rhs differs from r^2");
    return problems;
  },
};

/* ------------------------------------------------------------------ */

type Off = [number, number];

function latticeOffsets(R: number): Off[] {
  const out: Off[] = [];
  for (let dx = -R; dx <= R; dx++) for (let dy = -R; dy <= R; dy++) if (dx * dx + dy * dy === R * R) out.push([dx, dy]);
  return out;
}

export const circlePointsOn: QuestionTemplate = {
  id: "u4.circle-equation.points-on",
  skillId: "u4.circle-equation",
  title: "Points on a circle",
  difficulties: [2, 3, 4],
  formats: ["multiple-select", "equation"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    /** Negative numbers get parentheses so we never print "x - -1". */
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    /** (v - c)^2 as written in a worked step; a zero shift is just v^2 (the teacher writes x^2, not (x - 0)^2). */
    const sh = (v: string | number, c: number) => (c === 0 ? `${typeof v === "number" ? par(v) : v}^2` : `(${v} - ${par(c)})^2`);
    const R = difficulty === 2 ? 5 : rng.pick([5, 10, 13]);
    const inside = difficulty === 4;
    const h = rng.int(-6, 6);
    const k = rng.int(-6, 6);
    const lhsG = `${sh("x", h)} + ${sh("y", k)}`;
    const lattice = latticeOffsets(R);
    const key = (o: Off) => `${o[0]},${o[1]}`;
    const used = new Set<string>();
    const opts: { off: Off; abs: Off; truth: boolean; mis?: "sign-error" | "arithmetic" | "concept-misread" }[] = [];
    const pushOff = (o: Off, truth: boolean, mis?: "sign-error" | "arithmetic" | "concept-misread", abs?: Off) => {
      const a: Off = abs ?? [h + o[0], k + o[1]];
      if (used.has(key(a))) return false;
      used.add(key(a));
      opts.push({ off: o, abs: a, truth, mis });
      return true;
    };
    const dist2 = (a: Off) => (a[0] - h) ** 2 + (a[1] - k) ** 2;

    if (!inside) {
      const nOn = rng.int(2, 3);
      for (const o of rng.sample(lattice, nOn)) pushOff(o, true);
      // near-miss: shift one coordinate by 1
      const near = lattice.map((o): Off => [o[0] + rng.sign(), o[1]]).filter((o) => o[0] ** 2 + o[1] ** 2 !== R * R);
      let guard = 0;
      while (opts.length < 4 && guard++ < 30) pushOff(rng.pick(near), false, "arithmetic");
      // wrong-center point: lies on the circle centered at (-h, -k)
      if (h !== 0 || k !== 0) {
        const o = rng.pick(lattice);
        const a: Off = [-h + o[0], -k + o[1]];
        if (dist2(a) !== R * R) pushOff(o, false, "sign-error", a);
      }
      guard = 0;
      while (opts.length < 5 && guard++ < 30) pushOff(rng.pick(near), false, "arithmetic");
    } else {
      // inside: strictly inside; include one boundary point and outside points
      const insideCands: Off[] = [];
      for (let dx = -R; dx <= R; dx++) for (let dy = -R; dy <= R; dy++) if (dx * dx + dy * dy < R * R - 2) insideCands.push([dx, dy]);
      for (const o of rng.sample(insideCands, rng.int(2, 3))) pushOff(o, true);
      pushOff(rng.pick(lattice), false, "concept-misread");
      const outCands: Off[] = [];
      for (let dx = -R - 3; dx <= R + 3; dx++) for (let dy = -R - 3; dy <= R + 3; dy++) if (dx * dx + dy * dy > R * R + 1) outCands.push([dx, dy]);
      let guard = 0;
      while (opts.length < 5 && guard++ < 50) pushOff(rng.pick(outCands), false, "arithmetic");
    }
    const shuffled = rng.shuffle(opts);
    const options: ChoiceOption[] = shuffled.map((o, i) => ({
      id: `p${i}`,
      label: `$(${o.abs[0]}, ${o.abs[1]})$`,
      misconception: o.truth ? undefined : o.mis,
      feedback: o.truth
        ? undefined
        : o.mis === "sign-error"
          ? `The center is $(${h}, ${k})$, not $(${-h}, ${-k})$. Compute $${lhsG}$ with the correct center.`
          : o.mis === "concept-misread"
            ? "That point is ON the circle, not strictly inside it (distance equals the radius)."
            : `Check it: $${sh(o.abs[0], h)} + ${sh(o.abs[1], k)} = ${dist2(o.abs)}$, which is not ${inside ? `less than ${R * R}` : R * R}.`,
    }));
    const correct = shuffled.map((o, i) => (o.truth ? `p${i}` : "")).filter(Boolean);
    const eq = circleTex(h, k, R * R);
    const nCorrect = correct.length;
    const prompt = inside
      ? `Consider the circle $${eq}$. Select ALL of the points that are strictly INSIDE the circle.`
      : `Consider the circle $${eq}$. Select ALL of the points that lie ON the circle.`;
    const worked = shuffled.map((o) => `$${sh(o.abs[0], h)} + ${sh(o.abs[1], k)} = ${dist2(o.abs)}$`).join(", ");
    return {
      prompt,
      answer: { kind: "multi", options, correct, display: correct.map((c) => options.find((o) => o.id === c)!.label.replace(/\$/g, "")).join(",\\; ") },
      answerDisplay: correct.map((c) => options.find((o) => o.id === c)!.label.replace(/\$/g, "")).join(",\\; "),
      hints: [
        inside ? "A point is inside when its distance from the center is LESS than the radius." : "A point is on the circle when it makes the equation true.",
        `Substitute each point into $${lhsG}$ and compare with ${R * R}${inside ? " (the radius squared)" : ""}.`,
        `${nCorrect} of the five points ${inside ? "are inside" : "satisfy the equation"}.`,
      ],
      solution: [
        { text: `The center is $(${h}, ${k})$ and $r^2 = ${R * R}$. For each point compute $${lhsG}$.` },
        { text: `Results: ${worked}.` },
        { text: inside ? `Points with a value less than ${R * R} are inside.` : `Only values equal to ${R * R} are on the circle.` },
      ],
      misconceptions: ["sign-error", "arithmetic"],
      params: { h, k, R, inside, pts: shuffled.map((o) => o.abs) },
    };
  },
  verify(q) {
    const p = q.params as { h: number; k: number; R: number; inside: boolean; pts: Off[] };
    if (q.answer.kind !== "multi") return ["expected multi"];
    const want: string[] = [];
    p.pts.forEach((pt, i) => {
      const d = Math.hypot(pt[0] - p.h, pt[1] - p.k);
      if (p.inside ? d < p.R - 1e-9 : Math.abs(d - p.R) < 1e-9) want.push(`p${i}`);
    });
    const got = [...q.answer.correct].sort().join();
    return got === want.sort().join() ? [] : [`correct set ${got} != ${want.join()}`];
  },
};

export const TEMPLATES_CIRCLE_EQUATION = [circleRead, circleWrite, circlePointsOn];
