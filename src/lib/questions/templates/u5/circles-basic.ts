/** u5.central-inscribed-angles, u5.arcs-chords, u5.tangent-properties templates. */
import { radicalPlain, radicalTex } from "@/lib/math/tex";
import type { QuestionTemplate } from "../../types";
import { choiceSpec, lin, numDistractors, twoLinear, evalLin } from "./util";
import { TA, TB, TC, foot, incenter } from "./concurrency";
import { ang, arcLabel, circleEl, dist, dot, fitGeo, angleAt, seg, text, type P } from "./geo";

/* ------------------------------------------------------------------ */
/* central-inscribed.basic                                             */
/* ------------------------------------------------------------------ */

export const centralBasic: QuestionTemplate = {
  id: "u5.central-inscribed-angles.basic",
  skillId: "u5.central-inscribed-angles",
  title: "Central and inscribed angles",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const rot = rng.int(0, 359);
    const mk = (arc: number, showCentral: boolean) => {
      const A = ang(rot + arc / 2);
      const B = ang(rot - arc / 2);
      const C = ang(rot + 180);
      const O: P = [0, 0];
      const els = [circleEl(), seg(C, A), seg(C, B), dot("A", A, O), dot("B", B, O), dot("C", C, O), dot("O", O, [0, 0.01], "muted")];
      if (showCentral) els.push(seg(O, A), seg(O, B));
      return fitGeo(els, { caption: "Center O. Not drawn to scale." });
    };
    if (difficulty <= 2) {
      const arc = 2 * rng.int(difficulty === 1 ? 15 : 10, 80); // 30..160 even
      const type = rng.pick(difficulty === 1 ? (["arc-to-inscribed", "inscribed-to-arc"] as const) : (["central-to-inscribed", "inscribed-to-central", "arc-to-inscribed", "inscribed-to-arc"] as const));
      const insc = arc / 2;
      const spec = {
        "arc-to-inscribed": { given: `Arc $AB$ measures $${arc}^\\circ$.`, ask: "m\\angle ACB", ans: insc, rule: "An inscribed angle is half its intercepted arc.", calc: `\\tfrac12(${arc}) = ${insc}` },
        "inscribed-to-arc": { given: `$m\\angle ACB = ${insc}^\\circ$.`, ask: "m\\widehat{AB}", ans: arc, rule: "The intercepted arc is twice the inscribed angle.", calc: `2(${insc}) = ${arc}` },
        "central-to-inscribed": { given: `$m\\angle AOB = ${arc}^\\circ$.`, ask: "m\\angle ACB", ans: insc, rule: "The central angle equals its arc, and the inscribed angle on the same arc is half of it.", calc: `\\tfrac12(${arc}) = ${insc}` },
        "inscribed-to-central": { given: `$m\\angle ACB = ${insc}^\\circ$.`, ask: "m\\angle AOB", ans: arc, rule: "The central angle on the same arc is twice the inscribed angle.", calc: `2(${insc}) = ${arc}` },
      }[type];
      const showC = type.includes("central");
      return {
        diagram: mk(arc, showC),
        prompt: `In circle $O$, $\\angle ACB$ is an inscribed angle intercepting arc $AB$${showC ? " and $\\angle AOB$ is the central angle on the same arc" : ""}. ${spec.given} Find $${spec.ask}$.`,
        answer: { kind: "numeric", value: spec.ans, display: `${spec.ans}^\\circ` },
        answerDisplay: `${spec.ask} = ${spec.ans}^\\circ`,
        inputHint: "Enter degrees",
        hints: ["Decide where the vertex is: at the center (central angle) or on the circle (inscribed angle).", "Central angle = arc. Inscribed angle = $\\tfrac12$ arc.", spec.rule],
        solution: [
          { text: "Central angle $= $ arc; inscribed angle $= \\tfrac12$ arc.", math: "m\\angle_{\\text{central}} = m\\widehat{AB},\\quad m\\angle_{\\text{inscribed}} = \\tfrac12\\,m\\widehat{AB}" },
          { text: spec.rule },
          { text: "Compute.", math: `${spec.ask} = ${spec.calc}^\\circ` },
        ],
        distractors: numDistractors(spec.ans, [
          { v: spec.ans === arc ? insc : arc, m: "angle-relationships", f: "Inscribed angles are HALF the arc; central angles equal the arc." },
          { v: spec.ans === arc ? insc / 2 : arc * 2, m: "angle-relationships", f: "Only one doubling or halving is needed." },
          { v: 180 - spec.ans, m: "angle-relationships", f: "Supplementary angles are not involved here." },
        ]),
        misconceptions: ["angle-relationships"],
        params: { mode: "basic", arc, type },
      };
    }
    const k = 2;
    const t = twoLinear(rng, k, 12);
    const arc = t.big;
    return {
      diagram: mk(Math.min(160, Math.max(30, arc)), true),
      prompt: `In circle $O$, central angle $\\angle AOB$ and inscribed angle $\\angle ACB$ both intercept arc $AB$. If $m\\angle AOB = (${lin(t.p, t.q)})^\\circ$ and $m\\angle ACB = (${lin(t.r, t.s)})^\\circ$, find $m\\widehat{AB}$.`,
      answer: { kind: "numeric", value: arc, display: `${arc}^\\circ` },
      answerDisplay: `m\\widehat{AB} = ${arc}^\\circ`,
      inputHint: "Enter degrees",
      hints: ["The central angle equals the arc, and it is twice the inscribed angle on that arc.", `Solve $${lin(t.p, t.q)} = 2(${lin(t.r, t.s)})$.`, `Then evaluate the central-angle expression at $x = ${t.x}$.`],
      solution: [
        { text: "Central angle $= 2\\times$ inscribed angle (same arc).", math: `${lin(t.p, t.q)} = 2(${lin(t.r, t.s)})` },
        { text: "Solve for $x$.", math: `${lin(t.p, t.q)} = ${lin(2 * t.r, 2 * t.s)} \\Rightarrow x = ${t.x}` },
        { text: "The arc equals the central angle.", math: `m\\widehat{AB} = ${evalLin(t.p, t.x, t.q)} = ${arc}^\\circ` },
      ],
      distractors: numDistractors(arc, [
        { v: t.small, m: "angle-relationships", f: "That is the inscribed angle; the arc equals the central angle." },
        { v: t.x, m: "concept-misread", f: "That is $x$, not the arc." },
        { v: t.small / 2, m: "angle-relationships", f: "Do not halve the inscribed angle; double it to get the arc." },
      ]),
      misconceptions: ["angle-relationships", "concept-misread"],
      params: { mode: "alg", ...t },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    if (p.mode === "alg") {
      const x = p.x as number;
      const central = (p.p as number) * x + (p.q as number);
      const insc = (p.r as number) * x + (p.s as number);
      return central === 2 * insc && central === q.answer.value ? [] : ["algebra mismatch"];
    }
    // measure on a real circle
    const arc = p.arc as number;
    const A = ang(arc / 2), B = ang(-arc / 2), C = ang(180);
    const central = angleAt([0, 0], A, B);
    const insc = angleAt(C, A, B);
    const want: Record<string, number> = { "arc-to-inscribed": insc, "inscribed-to-arc": central, "central-to-inscribed": insc, "inscribed-to-central": central };
    return Math.abs(want[p.type as string]! - q.answer.value) < 1e-6 ? [] : ["geometry mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* central-inscribed.cyclic                                            */
/* ------------------------------------------------------------------ */

export const cyclic: QuestionTemplate = {
  id: "u5.central-inscribed-angles.cyclic",
  skillId: "u5.central-inscribed-angles",
  title: "Inscribed quadrilaterals and semicircles",
  difficulties: [3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const rot = rng.int(0, 359);
    const O: P = [0, 0];
    if (difficulty === 3) {
      for (;;) {
        const x = rng.int(3, 12), p = rng.int(1, 6), r = rng.int(1, 6);
        const Aval = rng.int(50, 130);
        const q = Aval - p * x, s = 180 - Aval - r * x;
        if (q === 0 || s === 0 || Math.abs(q) > 60 || Math.abs(s) > 60) continue;
        const pts = [ang(rot + 100), ang(rot + 190), ang(rot + 280), ang(rot + 10)];
        const diag = fitGeo([circleEl(), seg(pts[0]!, pts[1]!), seg(pts[1]!, pts[2]!), seg(pts[2]!, pts[3]!), seg(pts[3]!, pts[0]!), ...["A", "B", "C", "D"].map((n, i) => dot(n, pts[i]!, O))], { caption: "Not drawn to scale." });
        return {
          diagram: diag,
          prompt: `Quadrilateral $ABCD$ is inscribed in a circle. $m\\angle A = (${lin(p, q)})^\\circ$ and $m\\angle C = (${lin(r, s)})^\\circ$. Find $m\\angle A$.`,
          answer: { kind: "numeric", value: Aval, display: `${Aval}^\\circ` },
          answerDisplay: `m\\angle A = ${Aval}^\\circ`,
          inputHint: "Enter degrees",
          hints: ["Opposite angles of an inscribed quadrilateral are supplementary.", `Solve $(${lin(p, q)}) + (${lin(r, s)}) = 180$.`, `With $x = ${x}$, evaluate $${lin(p, q)}$.`],
          solution: [
            { text: "Each of $\\angle A$ and $\\angle C$ intercepts the arc the other does not, and those arcs total $360^\\circ$, so the angles sum to $180^\\circ$.", math: `(${lin(p, q)}) + (${lin(r, s)}) = 180` },
            { text: "Combine like terms and solve.", math: `${lin(p + r, q + s)} = 180 \\Rightarrow x = ${x}` },
            { text: "Evaluate $\\angle A$.", math: `m\\angle A = ${evalLin(p, x, q)} = ${Aval}^\\circ` },
          ],
          distractors: numDistractors(Aval, [
            { v: x, m: "concept-misread", f: "That is $x$, not the angle." },
            { v: 180 - Aval, m: "concept-misread", f: "That is $\\angle C$. The question asks for $\\angle A$." },
            { v: (360 - 0) / 2 - 0 === Aval ? 0 : (p * (360 / (p + r)) ) | 0, m: "angle-relationships", f: "Opposite angles sum to $180^\\circ$, not $360^\\circ$." },
          ]),
          misconceptions: ["angle-relationships", "concept-misread"],
          params: { mode: "quad", x, p, q, r, s, Aval },
        };
      }
    }
    if (difficulty === 4) {
      for (;;) {
        const x = rng.int(3, 12), p = rng.int(1, 6), r = rng.int(1, 6);
        const Aval = rng.int(20, 70);
        const q = Aval - p * x, s = 90 - Aval - r * x;
        if (q === 0 || s === 0 || Math.abs(q) > 50 || Math.abs(s) > 50) continue;
        const Pa = ang(rot + 180), Pb = ang(rot), Pc = ang(rot + 70);
        const diag = fitGeo([circleEl(), seg(Pa, Pb), seg(Pa, Pc), seg(Pb, Pc), dot("A", Pa, O), dot("B", Pb, O), dot("C", Pc, O), dot("O", O, [0.3, 0.4], "muted")], { caption: "$\\overline{AB}$ is a diameter. Not drawn to scale." });
        return {
          diagram: diag,
          prompt: `$\\overline{AB}$ is a diameter of the circle and $C$ is a point on the circle. If $m\\angle A = (${lin(p, q)})^\\circ$ and $m\\angle B = (${lin(r, s)})^\\circ$, find $m\\angle A$.`,
          answer: { kind: "numeric", value: Aval, display: `${Aval}^\\circ` },
          answerDisplay: `m\\angle A = ${Aval}^\\circ`,
          inputHint: "Enter degrees",
          hints: ["An angle inscribed in a semicircle is a right angle. Which angle is it?", "So $\\angle C = 90^\\circ$ and the other two angles of the triangle sum to $90^\\circ$.", `Solve $(${lin(p, q)}) + (${lin(r, s)}) = 90$.`],
          solution: [
            { text: "$\\angle C$ intercepts the semicircle $AB$ ($180^\\circ$), so it measures half of that.", math: "m\\angle C = \\tfrac12(180^\\circ) = 90^\\circ" },
            { text: "The angles of $\\triangle ABC$ sum to $180^\\circ$, so $\\angle A + \\angle B = 90^\\circ$.", math: `(${lin(p, q)}) + (${lin(r, s)}) = 90 \\Rightarrow x = ${x}` },
            { text: "Evaluate $\\angle A$.", math: `m\\angle A = ${evalLin(p, x, q)} = ${Aval}^\\circ` },
          ],
          distractors: numDistractors(Aval, [
            { v: x, m: "concept-misread", f: "That is $x$, not the angle." },
            { v: 90 - Aval, m: "concept-misread", f: "That is $\\angle B$." },
            { v: 180 - Aval, m: "angle-relationships", f: "The two acute angles sum to $90^\\circ$ because $\\angle C = 90^\\circ$." },
          ]),
          misconceptions: ["angle-relationships", "concept-misread"],
          params: { mode: "semi", x, p, q, r, s, Aval },
        };
      }
    }
    // d5: arc from opposite angle
    let a: number, b: number;
    do {
      a = rng.int(55, 115);
      b = rng.int(60, 120);
    } while (a === b);
    const ans = 2 * (180 - b);
    const pts = [ang(rot + 100), ang(rot + 190), ang(rot + 280), ang(rot + 10)];
    const diag = fitGeo([circleEl(), seg(pts[0]!, pts[1]!), seg(pts[1]!, pts[2]!), seg(pts[2]!, pts[3]!), seg(pts[3]!, pts[0]!), ...["A", "B", "C", "D"].map((n, i) => dot(n, pts[i]!, O))], { caption: "Not drawn to scale." });
    return {
      diagram: diag,
      prompt: `Quadrilateral $ABCD$ is inscribed in a circle with $m\\angle A = ${a}^\\circ$ and $m\\angle B = ${b}^\\circ$. Find the measure of arc $ABC$ (the arc from $A$ through $B$ to $C$).`,
      answer: { kind: "numeric", value: ans, display: `${ans}^\\circ` },
      answerDisplay: `m\\widehat{ABC} = ${ans}^\\circ`,
      inputHint: "Enter degrees",
      hints: ["Which angle of the quadrilateral intercepts arc $ABC$? It is the one at the vertex NOT on that arc.", "That is $\\angle D$, the opposite angle of $\\angle B$.", `Opposite angles are supplementary, so $m\\angle D = 180^\\circ - ${b}^\\circ$; then double it.`],
      solution: [
        { text: "Arc $ABC$ is intercepted by the inscribed angle at $D$.", math: "m\\widehat{ABC} = 2\\,m\\angle D" },
        { text: "Opposite angles of an inscribed quadrilateral are supplementary.", math: `m\\angle D = 180^\\circ - ${b}^\\circ = ${180 - b}^\\circ` },
        { text: "Double it.", math: `m\\widehat{ABC} = 2(${180 - b}^\\circ) = ${ans}^\\circ` },
      ],
      distractors: numDistractors(ans, [
        { v: 2 * b, m: "angle-relationships", f: "$2m\\angle B$ is arc $ADC$, the other arc. Arc $ABC$ is intercepted by $\\angle D$." },
        { v: 180 - b, m: "angle-relationships", f: "That is $\\angle D$; the arc is twice the inscribed angle." },
        { v: 2 * a, m: "concept-misread", f: "$2m\\angle A$ is arc $BCD$, not arc $ABC$." },
      ]),
      misconceptions: ["angle-relationships", "concept-misread"],
      params: { mode: "arc", a, b },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const x = p.x as number;
    if (p.mode === "quad") {
      const A = (p.p as number) * x + (p.q as number), C = (p.r as number) * x + (p.s as number);
      return A + C === 180 && A === q.answer.value ? [] : ["quad mismatch"];
    }
    if (p.mode === "semi") {
      const A = (p.p as number) * x + (p.q as number), B = (p.r as number) * x + (p.s as number);
      return A + B === 90 && A === q.answer.value ? [] : ["semicircle mismatch"];
    }
    // arc ABC measured as (total 360) minus arc ADC = 2*angle B
    const b = p.b as number;
    return 360 - 2 * b === q.answer.value ? [] : ["arc mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* central-inscribed.choice                                            */
/* ------------------------------------------------------------------ */

export const centralChoice: QuestionTemplate = {
  id: "u5.central-inscribed-angles.choice",
  skillId: "u5.central-inscribed-angles",
  title: "Choose the arc or angle",
  difficulties: [1, 2],
  formats: ["multiple-choice", "geometry"],
  calculator: "none",
  seconds: 40,
  generate({ rng, difficulty }) {
    const rot = rng.int(0, 359);
    const base = 2 * rng.int(difficulty === 1 ? 12 : 8, 70);
    const askArc = rng.chance(0.5);
    const kind = rng.pick(["inscribed", "central"] as const);
    const given = kind === "inscribed" ? base / 2 : base;
    const ans = askArc ? base : kind === "inscribed" ? base / 2 : base;
    const O: P = [0, 0];
    const A = ang(rot + base / 2), B = ang(rot - base / 2), C = ang(rot + 180);
    const els = kind === "inscribed" ? [circleEl(), seg(C, A), seg(C, B), dot("A", A, O), dot("B", B, O), dot("C", C, O)] : [circleEl(), seg(O, A), seg(O, B), dot("A", A, O), dot("B", B, O), dot("O", O, [0, 0.01], "muted")];
    const prompt = askArc
      ? `The ${kind} angle shown measures $${given}^\\circ$. What is the measure of arc $AB$?`
      : `Arc $AB$ measures $${base}^\\circ$. What is the measure of the ${kind} angle that intercepts it?`;
    const target = kind === "inscribed" ? (askArc ? given * 2 : base / 2) : base;
    const wrongs = [given * 2, given / 2, 180 - target, 360 - target, given].filter((v) => v !== target && Number.isInteger(v) && v > 0 && v < 360);
    void ans;
    return {
      diagram: fitGeo(els, { caption: kind === "central" ? "Center O." : undefined }),
      prompt,
      answer: {
        ...choiceSpec(rng, `$${target}^\\circ$`, [...new Set(wrongs)].slice(0, 3).map((v) => ({ label: `$${v}^\\circ$`, misconception: "angle-relationships" as const, feedback: kind === "inscribed" ? "An inscribed angle is half its arc; the arc is double the angle." : "A central angle equals its arc." }))),
        display: `${target}^\\circ`,
      },
      answerDisplay: `${target}^\\circ`,
      hints: [kind === "inscribed" ? "The vertex is on the circle, so this is an inscribed angle." : "The vertex is at the center, so this is a central angle.", kind === "inscribed" ? "Inscribed angle = $\\tfrac12$ arc." : "Central angle = arc."],
      solution: [
        { text: kind === "inscribed" ? "An inscribed angle is half of its intercepted arc." : "A central angle has the same measure as its intercepted arc." },
        { text: "Apply it.", math: askArc ? (kind === "inscribed" ? `m\\widehat{AB} = 2(${given}^\\circ) = ${target}^\\circ` : `m\\widehat{AB} = ${target}^\\circ`) : (kind === "inscribed" ? `m\\angle = \\tfrac12(${base}^\\circ) = ${target}^\\circ` : `m\\angle = ${target}^\\circ`) },
      ],
      misconceptions: ["angle-relationships"],
      params: { kind, askArc, base, given, target },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; askArc: boolean; base: number; target: number };
    const want = p.askArc ? p.base : p.kind === "inscribed" ? p.base / 2 : p.base;
    return want === p.target ? [] : ["target mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* arcs-chords                                                         */
/* ------------------------------------------------------------------ */

export const arcAddition: QuestionTemplate = {
  id: "u5.arcs-chords.arc-addition",
  skillId: "u5.arcs-chords",
  title: "Arc addition and congruent chords",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const rot = rng.int(0, 359);
    const O: P = [0, 0];
    const ring = (arcs: number[], labels: string[], names: string[]) => {
      const els = [circleEl()];
      let a = rot;
      arcs.forEach((arc, i) => {
        els.push(dot(names[i]!, ang(a), O));
        els.push(arcLabel(labels[i]!, a - arc, arc, 1.32));
        a -= arc;
      });
      return fitGeo(els, { caption: "Not drawn to scale." });
    };
    // arcs run clockwise from point 0; arcLabel expects counter-clockwise start, so pass start = end of the arc
    if (difficulty === 1) {
      const a = 5 * rng.int(6, 30), b = 5 * rng.int(6, 30);
      const c = 360 - a - b;
      if (c < 40) return this.generate({ rng, difficulty });
      const askSum = rng.chance(0.5);
      const ans = askSum ? a + b : c;
      return {
        diagram: ring([a, b, c], [`${a}°`, `${b}°`, askSum ? "" : "?"], ["A", "B", "C"]),
        prompt: askSum
          ? `Points $A$, $B$ and $C$ lie on a circle. Arc $AB$ measures $${a}^\\circ$ and arc $BC$ measures $${b}^\\circ$. Find the measure of arc $ABC$.`
          : `Points $A$, $B$ and $C$ lie on a circle and divide it into three arcs. Arc $AB = ${a}^\\circ$ and arc $BC = ${b}^\\circ$. Find the measure of arc $CA$.`,
        answer: { kind: "numeric", value: ans, display: `${ans}^\\circ` },
        answerDisplay: `${ans}^\\circ`,
        inputHint: "Enter degrees",
        hints: askSum ? ["Arcs that share an endpoint and do not overlap add."] .concat("Arc $ABC$ is arc $AB$ followed by arc $BC$.") : ["The three arcs make a full circle.", "A full circle is $360^\\circ$."],
        solution: askSum
          ? [{ text: "Arc addition: adjacent arcs add.", math: "m\\widehat{ABC} = m\\widehat{AB} + m\\widehat{BC}" }, { text: "Substitute.", math: `${a} + ${b} = ${ans}^\\circ` }]
          : [{ text: "The three arcs together make the whole circle.", math: "m\\widehat{AB} + m\\widehat{BC} + m\\widehat{CA} = 360^\\circ" }, { text: "Subtract.", math: `m\\widehat{CA} = 360 - ${a} - ${b} = ${ans}^\\circ` }],
        distractors: numDistractors(ans, [
          { v: askSum ? c : a + b, m: "concept-misread", f: askSum ? "That is the other arc, $CA$." : "That is arc $ABC$, not arc $CA$." },
          { v: 180 - a - b, m: "arithmetic", f: "A full circle is $360^\\circ$, not $180^\\circ$." },
          { v: Math.abs(a - b), m: "arithmetic", f: "Arcs are added, not subtracted." },
        ]),
        misconceptions: ["arithmetic"],
        params: { mode: "add", a, b, c, askSum },
      };
    }
    if (difficulty === 2) {
      for (;;) {
        const x = rng.int(4, 14);
        const p1 = rng.int(1, 5), p2 = rng.int(1, 5);
        const q1 = rng.int(-10, 20), q2 = rng.int(-10, 20);
        const a1 = p1 * x + q1, a2 = p2 * x + q2;
        const a3 = 5 * rng.int(8, 30);
        const a4 = 360 - a1 - a2 - a3;
        if (a1 < 30 || a2 < 30 || a4 < 30 || a1 > 150 || a2 > 150 || q1 === 0 || q2 === 0 || p1 === p2) continue;
        return {
          diagram: ring([a1, a2, a3, a4], [`(${lin(p1, q1)})°`, `(${lin(p2, q2)})°`, `${a3}°`, `${a4}°`], ["A", "B", "C", "D"]),
          prompt: `Points $A$, $B$, $C$, $D$ divide a circle into four arcs: $m\\widehat{AB} = (${lin(p1, q1)})^\\circ$, $m\\widehat{BC} = (${lin(p2, q2)})^\\circ$, $m\\widehat{CD} = ${a3}^\\circ$ and $m\\widehat{DA} = ${a4}^\\circ$. Find $m\\widehat{AB}$.`,
          answer: { kind: "numeric", value: a1, display: `${a1}^\\circ` },
          answerDisplay: `m\\widehat{AB} = ${a1}^\\circ`,
          inputHint: "Enter degrees",
          hints: ["The four arcs add up to $360^\\circ$.", `Write $(${lin(p1, q1)}) + (${lin(p2, q2)}) + ${a3} + ${a4} = 360$ and solve for $x$.`, `Then substitute $x = ${x}$ into the expression for arc $AB$.`],
          solution: [
            { text: "The arcs of a circle sum to $360^\\circ$.", math: `(${lin(p1, q1)}) + (${lin(p2, q2)}) + ${a3} + ${a4} = 360` },
            { text: "Combine like terms and solve.", math: `${lin(p1 + p2, q1 + q2 + a3 + a4)} = 360 \\Rightarrow x = ${x}` },
            { text: "The question asks for the arc, not $x$.", math: `m\\widehat{AB} = ${evalLin(p1, x, q1)} = ${a1}^\\circ` },
          ],
          distractors: numDistractors(a1, [
            { v: x, m: "concept-misread", f: "That is $x$. Substitute it to get the arc." },
            { v: a2, m: "concept-misread", f: "That is arc $BC$." },
            { v: p1 * x + q1 + 0 - (p2 * x + q2), m: "arithmetic", f: "Arcs are added to make $360^\\circ$." },
          ]),
          misconceptions: ["concept-misread", "arithmetic"],
          params: { mode: "alg4", x, p1, q1, p2, q2, a3, a4 },
        };
      }
    }
    // d3: congruent chords => congruent arcs; arcs expressions
    for (;;) {
      const x = rng.int(3, 14), p = rng.int(1, 6), r = rng.int(1, 6);
      if (p === r) continue;
      const L = rng.int(40, 110);
      const q = L - p * x, s = L - r * x;
      if (q === 0 || s === 0 || Math.abs(q) > 50 || Math.abs(s) > 50) continue;
      const rest = 360 - 2 * L;
      const b1 = Math.floor(rest / 2), b2 = rest - b1;
      if (b1 < 20) continue;
      return {
        diagram: ring([L, b1, L, b2], [`(${lin(p, q)})°`, "", `(${lin(r, s)})°`, ""], ["A", "B", "C", "D"]),
        prompt: `In a circle, chords $\\overline{AB}$ and $\\overline{CD}$ are congruent. $m\\widehat{AB} = (${lin(p, q)})^\\circ$ and $m\\widehat{CD} = (${lin(r, s)})^\\circ$. Find $m\\widehat{CD}$.`,
        answer: { kind: "numeric", value: L, display: `${L}^\\circ` },
        answerDisplay: `m\\widehat{CD} = ${L}^\\circ`,
        inputHint: "Enter degrees",
        hints: ["Congruent chords in the same circle cut off congruent arcs.", `Set $${lin(p, q)} = ${lin(r, s)}$ and solve for $x$.`, `Substitute $x = ${x}$ into the expression for arc $CD$.`],
        solution: [
          { text: "In one circle, congruent chords have congruent arcs.", math: `m\\widehat{AB} = m\\widehat{CD}` },
          { text: "Solve for $x$.", math: `${lin(p, q)} = ${lin(r, s)} \\Rightarrow x = ${x}` },
          { text: "Evaluate arc $CD$.", math: `m\\widehat{CD} = ${evalLin(r, x, s)} = ${L}^\\circ` },
        ],
        distractors: numDistractors(L, [
          { v: x, m: "concept-misread", f: "That is $x$, not the arc." },
          { v: 2 * L, m: "arithmetic", f: "The arcs are EQUAL; do not add them." },
          { v: L / 2, m: "angle-relationships", f: "These are arcs, so no halving is needed." },
        ]),
        misconceptions: ["concept-misread"],
        params: { mode: "congruent", x, p, q, r, s, L },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | boolean | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    if (p.mode === "add") return (p.a as number) + (p.b as number) + (p.c as number) === 360 && v === (p.askSum ? (p.a as number) + (p.b as number) : p.c) ? [] : ["arc add mismatch"];
    if (p.mode === "alg4") {
      const x = p.x as number;
      const a1 = (p.p1 as number) * x + (p.q1 as number), a2 = (p.p2 as number) * x + (p.q2 as number);
      return a1 + a2 + (p.a3 as number) + (p.a4 as number) === 360 && a1 === v ? [] : ["arc sum mismatch"];
    }
    const x = p.x as number;
    return (p.p as number) * x + (p.q as number) === (p.r as number) * x + (p.s as number) && (p.r as number) * x + (p.s as number) === v ? [] : ["congruent arcs mismatch"];
  },
};

export const chordDistance: QuestionTemplate = {
  id: "u5.arcs-chords.chord-distance",
  skillId: "u5.arcs-chords",
  title: "Chords, radii and the perpendicular from the center",
  difficulties: [2, 3, 4],
  formats: ["numeric", "geometry", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const TRIPLES: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
    const draw = (kk: number, dd: number, rr: number, labels: { half?: string; dist?: string; rad?: string }) => {
      const k = kk / rr, d = dd / rr;
      const A: P = [-k, d], B: P = [k, d], M: P = [0, d], O: P = [0, 0];
      return fitGeo([circleEl(), seg(A, B), seg(O, M, { dashed: true, label: labels.dist }), seg(O, A, { label: labels.rad }), seg(A, M, { label: labels.half }), dot("A", A, O), dot("B", B, O), dot("M", M, O, "muted"), dot("O", O, [0, 0.01], "muted")], { caption: "$\\overline{OM} \\perp \\overline{AB}$. Not drawn to scale." });
    };
    if (difficulty <= 3) {
      const [a, b, c] = rng.pick(TRIPLES);
      const m = rng.int(1, difficulty === 2 ? 3 : 2);
      const half = (rng.chance(0.5) ? a : b) * m;
      const dd = (half === a * m ? b : a) * m;
      const R = c * m;
      const ask = rng.pick(difficulty === 2 ? (["dist", "radius"] as const) : (["chord", "radius", "dist"] as const));
      const ctx = rng.pick(["a circular pond", "a circular plate", "a circular window", "a round table top"]);
      const given = { dist: `its distance from the center is $${dd}$ units`, chord: `its length is $${2 * half}$ units`, radius: `the radius is $${R}$ units` };
      const unknown: Record<string, number> = { dist: dd, chord: 2 * half, radius: R };
      const known = (["dist", "chord", "radius"] as const).filter((k) => k !== ask);
      const sentence = known.map((k) => given[k]).join(" and ");
      const prompt = `A chord $\\overline{AB}$ is drawn in ${ctx} modeled by a circle with center $O$. $\\overline{OM}$ is the perpendicular from $O$ to the chord. For this chord, ${sentence}. Find ${ask === "dist" ? "the distance from the center to the chord" : ask === "chord" ? "the length of the chord" : "the radius"}.`;
      const ans = unknown[ask]!;
      return {
        diagram: draw(half, dd, R, { half: ask === "chord" ? "?" : `${half}`, dist: ask === "dist" ? "?" : `${dd}`, rad: ask === "radius" ? "?" : `${R}` }),
        prompt: prompt + (ask === "chord" ? "" : ""),
        answer: { kind: "numeric", value: ans, display: `${ans}` },
        answerDisplay: `${ans}`,
        inputHint: "Enter a number",
        hints: ["A radius perpendicular to a chord bisects the chord, so $\\triangle OMA$ is a right triangle.", `Its legs are the distance $OM$ and half the chord $AM$; the hypotenuse is the radius $OA$.`, "Use $OM^2 + AM^2 = OA^2$." + (ask === "chord" ? " Remember to double $AM$ at the end." : "")],
        solution: [
          { text: "The perpendicular from the center to a chord bisects it, so $AM = \\tfrac12 AB$. Triangle $OMA$ has a right angle at $M$.", math: "OM^2 + AM^2 = OA^2" },
          { text: "Substitute the known lengths.", math: ask === "dist" ? `OM^2 + ${half}^2 = ${R}^2` : ask === "radius" ? `${dd}^2 + ${half}^2 = OA^2` : `${dd}^2 + AM^2 = ${R}^2` },
          { text: "Solve.", math: ask === "dist" ? `OM = \\sqrt{${R * R} - ${half * half}} = ${dd}` : ask === "radius" ? `OA = \\sqrt{${dd * dd} + ${half * half}} = ${R}` : `AM = \\sqrt{${R * R} - ${dd * dd}} = ${half},\\quad AB = 2(${half}) = ${2 * half}` },
        ],
        distractors: numDistractors(ans, [
          { v: ask === "chord" ? half : 2 * ans, m: ask === "chord" ? "concept-misread" : "arithmetic", f: ask === "chord" ? "That is half the chord. Double it for $AB$." : "Check which length is the hypotenuse." },
          { v: ask === "radius" ? dd + half : ask === "dist" ? R - half : Math.abs(R - dd), m: "formula-confusion", f: "Use the Pythagorean theorem; lengths do not add or subtract directly." },
          { v: ask === "dist" ? Math.sqrt(R * R + half * half) : ask === "radius" ? Math.sqrt(Math.abs(dd * dd - half * half)) : Math.sqrt(R * R + dd * dd), m: "formula-confusion", f: "The radius is the HYPOTENUSE: $a^2 + b^2 = r^2$." },
        ]),
        misconceptions: ["formula-confusion"],
        params: { mode: "triple", half, dd, R, ask },
      };
    }
    // d4: radical answer for chord
    for (;;) {
      const R = rng.int(5, 13), dd = rng.int(2, R - 2);
      const n = R * R - dd * dd;
      const root = Math.sqrt(n);
      if (Number.isInteger(root)) continue;
      const exact = radicalPlain(2, n);
      return {
        diagram: draw(Math.sqrt(n), dd, R, { half: "?", dist: `${dd}`, rad: `${R}` }),
        prompt: `In a circle with radius $${R}$ cm, a chord is $${dd}$ cm from the center. Find the exact length of the chord in simplest radical form.`,
        answer: { kind: "numeric", value: 2 * root, exact, display: radicalTex(2, n), requireExact: true, form: "simplified-radical" },
        answerDisplay: `${radicalTex(2, n)}\\text{ cm}`,
        inputHint: "Exact value, e.g. 6*sqrt(5)",
        hints: ["The perpendicular from the center bisects the chord. Draw the right triangle with hypotenuse = radius.", `Half the chord is $\\sqrt{${R}^2 - ${dd}^2}$.`, "The chord is twice that, then simplify the radical."],
        solution: [
          { text: "Half the chord, the distance to the center and the radius form a right triangle.", math: `(\\tfrac12 AB)^2 + ${dd}^2 = ${R}^2` },
          { text: "Solve for half the chord.", math: `\\tfrac12 AB = \\sqrt{${R * R} - ${dd * dd}} = \\sqrt{${n}}${radicalTex(1, n) === `\\sqrt{${n}}` ? "" : ` = ${radicalTex(1, n)}`}` },
          { text: "Double it for the whole chord.", math: `AB = ${radicalTex(2, n)}\\text{ cm}` },
        ],
        distractors: numDistractors(2 * root, [
          { v: root, text: radicalPlain(1, n), m: "concept-misread", f: "That is only half the chord; double it." },
          { v: Math.sqrt(R * R + dd * dd), text: radicalPlain(1, R * R + dd * dd), m: "formula-confusion", f: "Subtract: the radius is the hypotenuse, so the leg is $\\sqrt{r^2 - d^2}$." },
          { v: 2 * Math.sqrt(R * R + dd * dd), text: radicalPlain(2, R * R + dd * dd), m: "formula-confusion", f: "The radius is the hypotenuse, so subtract $d^2$ from $r^2$." },
        ]),
        misconceptions: ["formula-confusion"],
        params: { mode: "radical", R, dd, n },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    if (p.mode === "radical") {
      const R = p.R as number, d = p.dd as number;
      return Math.abs(2 * Math.sqrt(R * R - d * d) - q.answer.value) < 1e-9 ? [] : ["chord mismatch"];
    }
    const half = p.half as number, dd = p.dd as number, R = p.R as number;
    const want = { dist: dd, chord: 2 * half, radius: R }[p.ask as "dist"];
    return half * half + dd * dd === R * R && want === q.answer.value ? [] : ["triple mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* tangent-properties                                                  */
/* ------------------------------------------------------------------ */

export const tangentLength: QuestionTemplate = {
  id: "u5.tangent-properties.length",
  skillId: "u5.tangent-properties",
  title: "Tangent and radius right triangles",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const O: P = [0, 0];
    const fig = (r: number, t: number, labels: [string, string, string]) => {
      const T: P = [0, -r], P2: P = [t, -r];
      const els = [circleEl([0, 0], r), seg(O, T, { label: labels[0] }), seg(T, P2, { label: labels[1] }), seg(O, P2, { label: labels[2] }), { kind: "angle" as const, vertex: T, from: O, to: P2, right: true }, dot("O", O, [0, -0.01], "muted"), dot("T", T, O), dot("P", P2, O)];
      return fitGeo(els, { caption: "$\\overline{PT}$ is tangent to the circle at $T$. Not drawn to scale." });
    };
    if (difficulty <= 2) {
      const [a, b, c] = rng.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15]] as [number, number, number][]);
      const m = rng.int(1, 3);
      const r = (rng.chance(0.5) ? a : b) * m, t = (r === a * m ? b : a) * m, h = c * m;
      const ask = difficulty === 1 ? "OP" : rng.pick(["PT", "radius"] as const);
      const ans = ask === "OP" ? h : ask === "PT" ? t : r;
      const sentence = ask === "OP" ? `The radius is $${r}$ and $PT = ${t}$.` : ask === "PT" ? `The radius is $${r}$ and $OP = ${h}$.` : `$PT = ${t}$ and $OP = ${h}$.`;
      return {
        diagram: fig(r, t, [ask === "radius" ? "?" : `${r}`, ask === "PT" ? "?" : `${t}`, ask === "OP" ? "?" : `${h}`]),
        prompt: `$\\overline{PT}$ is tangent to circle $O$ at $T$. ${sentence} Find ${ask === "OP" ? "$OP$" : ask === "PT" ? "$PT$" : "the radius $OT$"}.`,
        answer: { kind: "numeric", value: ans, display: `${ans}` },
        answerDisplay: `${ans}`,
        inputHint: "Enter a number",
        hints: ["A tangent is perpendicular to the radius at the point of tangency. What triangle does that make?", "$\\triangle OTP$ has a right angle at $T$, and $OP$ is the hypotenuse.", "Use $OT^2 + PT^2 = OP^2$."],
        solution: [
          { text: "The tangent is perpendicular to the radius $\\overline{OT}$, so $\\angle OTP = 90^\\circ$.", math: "OT^2 + PT^2 = OP^2" },
          { text: "Substitute the known lengths.", math: ask === "OP" ? `${r}^2 + ${t}^2 = OP^2` : ask === "PT" ? `${r}^2 + PT^2 = ${h}^2` : `OT^2 + ${t}^2 = ${h}^2` },
          { text: "Solve.", math: ask === "OP" ? `OP = \\sqrt{${r * r + t * t}} = ${h}` : ask === "PT" ? `PT = \\sqrt{${h * h - r * r}} = ${t}` : `OT = \\sqrt{${h * h - t * t}} = ${r}` },
        ],
        distractors: numDistractors(ans, [
          { v: ask === "OP" ? r + t : ask === "PT" ? h - r : h - t, m: "formula-confusion", f: "Use the Pythagorean theorem; the sides do not simply add or subtract." },
          { v: ask === "OP" ? Math.abs(t - r) : Math.sqrt(h * h + (ask === "PT" ? r : t) ** 2), m: "formula-confusion", f: "$OP$ is the hypotenuse because the right angle is at $T$." },
          { v: ask === "OP" ? Math.sqrt(Math.abs(t * t - r * r)) : ask === "PT" ? r : t, m: "formula-confusion", f: "Check which side is the hypotenuse." },
        ]),
        misconceptions: ["formula-confusion"],
        params: { mode: "triple", r, t, h, ask },
      };
    }
    if (rng.chance(0.5)) {
      for (;;) {
        const r = rng.int(3, 12), h = rng.int(r + 2, r + 10);
        const n = h * h - r * r;
        if (Number.isInteger(Math.sqrt(n))) continue;
        const t = Math.sqrt(n);
        return {
          diagram: fig(r, t, [`${r}`, "?", `${h}`]),
          prompt: `$\\overline{PT}$ is tangent to circle $O$ at $T$. The radius is $${r}$ and $OP = ${h}$. Find $PT$ in simplest radical form.`,
          answer: { kind: "numeric", value: t, exact: radicalPlain(1, n), display: radicalTex(1, n), requireExact: true, form: "simplified-radical" },
          answerDisplay: `PT = ${radicalTex(1, n)}`,
          inputHint: "Exact value, e.g. 2*sqrt(10)",
          hints: ["The tangent is perpendicular to the radius at $T$, so $\\triangle OTP$ is a right triangle with hypotenuse $OP$.", `$PT^2 = ${h}^2 - ${r}^2$.`, "Simplify the radical by pulling out perfect squares."],
          solution: [
            { text: "Right angle at $T$ (tangent $\\perp$ radius).", math: `${r}^2 + PT^2 = ${h}^2` },
            { text: "Solve for $PT^2$.", math: `PT^2 = ${h * h} - ${r * r} = ${n}` },
            { text: "Take the positive root and simplify.", math: `PT = \\sqrt{${n}}${radicalTex(1, n) === `\\sqrt{${n}}` ? "" : ` = ${radicalTex(1, n)}`}` },
          ],
          distractors: numDistractors(t, [
            { v: Math.sqrt(h * h + r * r), text: radicalPlain(1, h * h + r * r), m: "formula-confusion", f: "$OP$ is the hypotenuse, so subtract: $PT^2 = OP^2 - OT^2$." },
            { v: h - r, m: "formula-confusion", f: "Lengths in a right triangle do not subtract; use the Pythagorean theorem." },
            { v: n, m: "arithmetic", f: "Take the square root to get $PT$ itself." },
          ]),
          misconceptions: ["formula-confusion"],
          params: { mode: "radical", r, h, n },
        };
      }
    }
    const Pang = rng.int(2, 17) * 5;
    const ans = 180 - Pang;
    const Tp = Math.acos(1 / (1 / Math.sin((Pang * Math.PI) / 360)));
    void Tp;
    const half = Pang / 2;
    const T1 = ang(90 + ans / 2), T2 = ang(90 - ans / 2);
    const Pp: P = [0, -1 / Math.cos((ans / 2) * (Math.PI / 180))];
    const els = [circleEl(), seg(Pp, T1), seg(Pp, T2), seg(O, T1), seg(O, T2), dot("A", T1, O), dot("B", T2, O), dot("P", Pp, O), dot("O", O, [0, -0.01], "muted")];
    void half;
    return {
      diagram: fitGeo(els, { caption: "$\\overline{PA}$ and $\\overline{PB}$ are tangent. Not drawn to scale." }),
      prompt: `$\\overline{PA}$ and $\\overline{PB}$ are tangent to circle $O$ at $A$ and $B$. If $m\\angle APB = ${Pang}^\\circ$, find $m\\angle AOB$.`,
      answer: { kind: "numeric", value: ans, display: `${ans}^\\circ` },
      answerDisplay: `m\\angle AOB = ${ans}^\\circ`,
      inputHint: "Enter degrees",
      hints: ["Each tangent is perpendicular to the radius at its point of tangency.", "Quadrilateral $OAPB$ has two right angles.", "The angles of a quadrilateral sum to $360^\\circ$."],
      solution: [
        { text: "$\\angle OAP = \\angle OBP = 90^\\circ$ because a tangent is perpendicular to the radius at the point of tangency." },
        { text: "The four angles of quadrilateral $OAPB$ sum to $360^\\circ$.", math: `m\\angle AOB + 90 + 90 + ${Pang} = 360` },
        { text: "Solve.", math: `m\\angle AOB = 360 - 180 - ${Pang} = ${ans}^\\circ` },
      ],
      distractors: numDistractors(ans, [
        { v: Pang, m: "angle-relationships", f: "The central angle is not equal to the angle at $P$; the two angles are supplementary." },
        { v: 360 - Pang, m: "angle-relationships", f: "Two $90^\\circ$ angles are also in the sum, so subtract them too." },
        { v: 90 - Pang, m: "arithmetic", f: "Use the sum of the quadrilateral's angles: $360^\\circ$." },
      ]),
      misconceptions: ["angle-relationships"],
      params: { mode: "quad-angle", Pang, ans },
    };
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    if (p.mode === "triple") {
      const r = p.r as number, t = p.t as number, h = p.h as number;
      return r * r + t * t === h * h && v === { OP: h, PT: t, radius: r }[p.ask as "OP"] ? [] : ["triple mismatch"];
    }
    if (p.mode === "radical") return Math.abs(Math.hypot(p.r as number, v) - (p.h as number)) < 1e-9 ? [] : ["radical mismatch"];
    // geometry: tangent point angles
    const ans = p.ans as number;
    const A = ang(90 + ans / 2), B = ang(90 - ans / 2);
    const P2: P = [0, -1 / Math.cos((ans / 2) * (Math.PI / 180))];
    const apb = angleAt(P2, A, B);
    return Math.abs(apb - (p.Pang as number)) < 1e-6 && Math.abs(angleAt([0, 0], A, B) - v) < 1e-6 ? [] : ["quad angle mismatch"];
  },
};

export const twoTangents: QuestionTemplate = {
  id: "u5.tangent-properties.two-tangents",
  skillId: "u5.tangent-properties",
  title: "Congruent tangent segments",
  difficulties: [3, 4, 5],
  formats: ["numeric", "geometry", "word-problem"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const O: P = [0, 0];
    if (difficulty === 3) {
      for (;;) {
        const x = rng.int(2, 10), L = rng.int(10, 40), p = rng.int(2, 6), r = rng.int(1, 5);
        if (p === r) continue;
        const q = L - p * x, s = L - r * x;
        if (q === 0 || s === 0 || Math.abs(q) > 25 || Math.abs(s) > 25) continue;
        const ang0 = rng.int(50, 130);
        const A = ang(90 + ang0 / 2), B = ang(90 - ang0 / 2);
        const Pp: P = [0, -1 / Math.cos(((ang0 / 2) * Math.PI) / 180)];
        return {
          diagram: fitGeo([circleEl(), seg(Pp, A, { label: lin(p, q) }), seg(Pp, B, { label: lin(r, s) }), dot("A", A, O), dot("B", B, O), dot("P", Pp, O)], { caption: "Not drawn to scale." }),
          prompt: `From an external point $P$, tangent segments $\\overline{PA}$ and $\\overline{PB}$ are drawn to a circle. $PA = ${lin(p, q)}$ and $PB = ${lin(r, s)}$. Find $PA$.`,
          answer: { kind: "numeric", value: L, display: `${L}` },
          answerDisplay: `PA = ${L}`,
          inputHint: "Enter a number",
          hints: ["Two tangent segments drawn to a circle from the same external point are congruent.", `Solve $${lin(p, q)} = ${lin(r, s)}$.`, `Substitute $x = ${x}$ back into $PA$.`],
          solution: [
            { text: "Tangent segments from one external point are congruent.", math: "PA = PB" },
            { text: "Solve for $x$.", math: `${lin(p, q)} = ${lin(r, s)} \\Rightarrow x = ${x}` },
            { text: "Evaluate.", math: `PA = ${evalLin(p, x, q)} = ${L}` },
          ],
          distractors: numDistractors(L, [
            { v: x, m: "concept-misread", f: "That is $x$, not the length." },
            { v: 2 * L, m: "arithmetic", f: "$PA$ and $PB$ are each $" + L + "$; that is their total." },
            { v: L / 2, m: "arithmetic", f: "The two tangent segments are equal, not halves of something." },
          ]),
          misconceptions: ["concept-misread"],
          params: { mode: "pair", x, p, q, r, s, L },
        };
      }
    }
    // incircle tangent segments: AD=AF=u, BD=BE=v, CE=CF=w
    const names = ["A", "B", "C"];
    void names;
    const inc = incenter(TA, TB, TC);
    const rIn = dist(inc, foot(inc, TA, TB));
    const pts = { D: foot(inc, TA, TB), E: foot(inc, TB, TC), F: foot(inc, TC, TA) };
    const base = [circleEl(inc, rIn), seg(TA, TB), seg(TB, TC), seg(TC, TA), dot("A", TA, inc), dot("B", TB, inc), dot("C", TC, inc), dot("D", pts.D, inc), dot("E", pts.E, inc), dot("F", pts.F, inc)];
    if (difficulty === 4) {
      const u = rng.int(2, 9), v = rng.int(2, 9), w = rng.int(2, 9);
      if (u === v || v === w || u === w) return this.generate({ rng, difficulty });
      const AB = u + v, BC = v + w, CA = w + u;
      const pick = rng.pick(["u", "v", "w"] as const);
      const ask = { u: ["AD", u], v: ["BD", v], w: ["CE", w] }[pick] as [string, number];
      return {
        diagram: fitGeo(base, { caption: "The circle touches the sides at $D$, $E$, $F$. Not drawn to scale." }),
        prompt: `A circle is inscribed in $\\triangle ABC$ and touches $\\overline{AB}$, $\\overline{BC}$, $\\overline{CA}$ at $D$, $E$, $F$. If $AB = ${AB}$, $BC = ${BC}$ and $CA = ${CA}$, find $${ask[0]}$.`,
        answer: { kind: "numeric", value: ask[1], display: `${ask[1]}` },
        answerDisplay: `${ask[0]} = ${ask[1]}`,
        inputHint: "Enter a number",
        hints: ["Tangent segments from the same vertex are congruent: $AD = AF$, $BD = BE$, $CE = CF$.", "Call them $u$, $v$, $w$. Each side is a sum of two of them, e.g. $AB = u + v$.", "Write three equations and solve; or add all three sides: $u + v + w$ is half the perimeter."],
        solution: [
          { text: "Let $AD = AF = u$, $BD = BE = v$, $CE = CF = w$ (congruent tangent segments).", math: `u + v = ${AB},\\quad v + w = ${BC},\\quad w + u = ${CA}` },
          { text: "Half the perimeter is $u + v + w$.", math: `u + v + w = \\tfrac12(${AB} + ${BC} + ${CA}) = ${u + v + w}` },
          { text: `Subtract the side opposite the vertex.`, math: pick === "u" ? `AD = ${u + v + w} - ${BC} = ${u}` : pick === "v" ? `BD = ${u + v + w} - ${CA} = ${v}` : `CE = ${u + v + w} - ${AB} = ${w}` },
        ],
        distractors: numDistractors(ask[1], [
          { v: pick === "u" ? AB / 2 : pick === "v" ? BC / 2 : CA / 2, m: "concept-misread", f: "The tangent segments on one side are not equal to each other; they are equal to segments at the same vertex on the OTHER side." },
          { v: u + v + w, m: "arithmetic", f: "That is the semiperimeter. Subtract the side opposite the vertex." },
          { v: (AB + BC + CA) / 3, m: "concept-misread", f: "The three tangent lengths are generally different." },
        ]),
        misconceptions: ["concept-misread"],
        params: { mode: "incircle", u, v, w, pick },
      };
    }
    for (;;) {
      const x = rng.int(2, 9), p = rng.int(2, 5), r = rng.int(1, 4);
      if (p === r) continue;
      const L = rng.int(6, 24);
      const q = L - p * x, s = L - r * x;
      if (q === 0 || s === 0 || Math.abs(q) > 20 || Math.abs(s) > 20) continue;
      const v = rng.int(3, 12), w = rng.int(3, 12);
      const per = 2 * (L + v + w);
      return {
        diagram: fitGeo(base, { caption: "Not drawn to scale." }),
        prompt: `A circle is inscribed in $\\triangle ABC$ and touches the sides at $D$ (on $\\overline{AB}$), $E$ (on $\\overline{BC}$) and $F$ (on $\\overline{CA}$). $AD = ${lin(p, q)}$, $AF = ${lin(r, s)}$, $BE = ${v}$ and $CE = ${w}$. Find the perimeter of $\\triangle ABC$.`,
        answer: { kind: "numeric", value: per, display: `${per}` },
        answerDisplay: `${per}`,
        inputHint: "Enter a number",
        hints: ["$AD$ and $AF$ are tangent segments from $A$, so they are congruent. Solve for $x$ first.", `Also $BD = BE = ${v}$ and $CF = CE = ${w}$.`, "The perimeter is twice the sum of the three tangent lengths $AD + BE + CE$."],
        solution: [
          { text: "Tangent segments from $A$ are congruent.", math: `${lin(p, q)} = ${lin(r, s)} \\Rightarrow x = ${x},\\quad AD = AF = ${L}` },
          { text: `From $B$ and $C$: $BD = BE = ${v}$ and $CF = CE = ${w}$.` },
          { text: "Each side is two tangent segments, so the perimeter is double the sum of the three.", math: `P = 2(${L} + ${v} + ${w}) = ${per}` },
        ],
        distractors: numDistractors(per, [
          { v: L + v + w, m: "arithmetic", f: "That is only half the perimeter; each tangent length appears twice." },
          { v: x + v + w, m: "concept-misread", f: "Substitute $x$ to get $AD$ first." },
          { v: 2 * (x + v + w), m: "concept-misread", f: "Use $AD = " + L + "$, not $x$." },
        ]),
        misconceptions: ["concept-misread", "arithmetic"],
        params: { mode: "incircle-alg", x, p, q, r, s, L, v, w, per },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    if (p.mode === "pair") {
      const x = p.x as number;
      return (p.p as number) * x + (p.q as number) === (p.r as number) * x + (p.s as number) && (p.p as number) * x + (p.q as number) === q.answer.value ? [] : ["pair mismatch"];
    }
    if (p.mode === "incircle") {
      const u = p.u as number, v = p.v as number, w = p.w as number;
      const sides = [u + v, v + w, w + u];
      const semi = (sides[0]! + sides[1]! + sides[2]!) / 2;
      const want = p.pick === "u" ? semi - sides[1]! : p.pick === "v" ? semi - sides[2]! : semi - sides[0]!;
      return want === q.answer.value ? [] : ["incircle mismatch"];
    }
    const x = p.x as number;
    const ad = (p.p as number) * x + (p.q as number), af = (p.r as number) * x + (p.s as number);
    return ad === af && 2 * (ad + (p.v as number) + (p.w as number)) === q.answer.value ? [] : ["perimeter mismatch"];
  },
};

export const CENTRAL_INSCRIBED = [centralBasic, cyclic, centralChoice];
export const ARCS_CHORDS = [arcAddition, chordDistance];
export const TANGENT = [tangentLength, twoTangents];
void text;
