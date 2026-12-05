/** u5.segments-in-circles, u5.arc-length, u5.sector-area templates. */
import { frac } from "@/lib/math/frac";
import { piPlain, piTex, round } from "@/lib/math/tex";
import type { QuestionTemplate } from "../../types";
import { co, lin, numDistractors, UNITS_LEN } from "./util";
import { ang, circleEl, dot, fitGeo, lineIntersect, seg, tangentAt, type P } from "./geo";

const O: P = [0, 0];

function factorPairs(n: number): [number, number][] {
  const out: [number, number][] = [];
  for (let a = 2; a * a <= n; a++) if (n % a === 0) out.push([a, n / a]);
  return out;
}

/* ------------------------------------------------------------------ */
/* segments: chord-chord                                               */
/* ------------------------------------------------------------------ */

function chordFigure(rot: number, labels: [string, string, string, string]) {
  const A = ang(rot), B = ang(rot - 80), C = ang(rot - 190), D = ang(rot - 250);
  const E = lineIntersect(A, C, B, D);
  return fitGeo(
    [circleEl(), seg(A, E, { label: labels[0] }), seg(E, C, { label: labels[1] }), seg(B, E, { label: labels[2] }), seg(E, D, { label: labels[3] }), dot("A", A, O), dot("B", B, O), dot("C", C, O), dot("D", D, O), dot("E", E, O, "accent")],
    { caption: "Not drawn to scale." },
  );
}

export const chordChord: QuestionTemplate = {
  id: "u5.segments-in-circles.chord-chord",
  skillId: "u5.segments-in-circles",
  title: "Intersecting chords",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const rot = rng.int(0, 359);
    if (difficulty <= 2) {
      for (;;) {
        const P0 = rng.pick([12, 16, 18, 20, 24, 30, 36, 40, 48, 60, 72]);
        const prs = factorPairs(P0);
        const [a, b] = rng.pick(prs);
        let c: number, x: number;
        if (difficulty === 1) {
          const [c2, x2] = rng.pick(prs.filter((p) => p[0] !== a));
          c = c2;
          x = x2;
          if (c === a || x === a || x === b || c === b) continue;
        } else {
          c = rng.pick([4, 5, 8, 10, 20, 25, 2].filter((v) => v !== a && v !== b));
          x = P0 / c;
          if (Number.isInteger(x) || x <= 0) continue;
        }
        const ans = round(x, 6);
        return {
          diagram: chordFigure(rot, [`${a}`, `${b}`, `${c}`, "x"]),
          prompt: `Chords $\\overline{AC}$ and $\\overline{BD}$ intersect at $E$ inside a circle. $AE = ${a}$, $EC = ${b}$, $BE = ${c}$ and $ED = x$. Find $x$.${difficulty === 2 ? " Give a decimal." : ""}`,
          answer: { kind: "numeric", value: ans, display: `${ans}` },
          answerDisplay: `x = ${ans}`,
          inputHint: "Enter a number",
          hints: ["For two chords that intersect inside a circle, the product of the pieces of one chord equals the product of the pieces of the other.", `Write $${a}\\cdot ${b} = ${c}\\cdot x$.`, "Divide both sides by the number multiplying $x$."],
          solution: [
            { text: "Chord-chord rule: multiply the two pieces of each chord and set the products equal.", math: `AE\\cdot EC = BE\\cdot ED` },
            { text: "Substitute.", math: `${a}\\cdot ${b} = ${c}\\cdot x \\Rightarrow ${a * b} = ${c}x` },
            { text: "Divide by the coefficient of $x$.", math: `x = \\frac{${a * b}}{${c}} = ${ans}` },
          ],
          distractors: numDistractors(ans, [
            { v: a + b - c, m: "formula-confusion", f: "The rule multiplies the pieces; it does not add them." },
            { v: (a * c) / b, m: "formula-confusion", f: "Multiply pieces of the SAME chord together, then compare the two chords." },
            { v: a * b * c, m: "formula-confusion", f: "Divide by $" + c + "$ after multiplying $" + a + "\\cdot" + b + "$." },
          ]),
          misconceptions: ["formula-confusion"],
          params: { mode: "num", a, b, c, x: ans },
        };
      }
    }
    // d3: x(x+p) = c d
    for (;;) {
      const x0 = rng.int(2, 9), p = rng.int(1, 8);
      const N = x0 * (x0 + p);
      const prs = factorPairs(N).filter(([u, v]) => !(u === x0 && v === x0 + p) && u !== x0 && v !== x0);
      if (!prs.length) continue;
      const [c, d] = rng.pick(prs);
      const whole = 2 * x0 + p;
      return {
        diagram: chordFigure(rot, ["x", `x + ${p}`, `${c}`, `${d}`]),
        prompt: `Chords $\\overline{AC}$ and $\\overline{BD}$ intersect at $E$ inside a circle. $AE = x$, $EC = x + ${p}$, $BE = ${c}$ and $ED = ${d}$. Find the length of the whole chord $\\overline{AC}$.`,
        answer: { kind: "numeric", value: whole, display: `${whole}` },
        answerDisplay: `AC = ${whole}`,
        inputHint: "Enter a number",
        hints: ["Set up the chord-chord product, then solve the quadratic.", `$x(x + ${p}) = ${c}\\cdot ${d}$, so $x^2 + ${co(p)}x - ${N} = 0$.`, "A length cannot be negative, so reject the negative root. The question asks for the WHOLE chord $AE + EC$."],
        solution: [
          { text: "Chord-chord rule.", math: `x(x + ${p}) = ${c}\\cdot ${d} = ${N}` },
          { text: "Write as a quadratic and factor.", math: `x^2 + ${co(p)}x - ${N} = 0 \\Rightarrow (x - ${x0})(x + ${x0 + p}) = 0` },
          { text: "Reject the negative root, since a length cannot be negative.", math: `x = ${x0}` },
          { text: "Add the two pieces for the whole chord.", math: `AC = x + (x + ${p}) = ${x0} + ${x0 + p} = ${whole}` },
        ],
        distractors: numDistractors(whole, [
          { v: x0, m: "concept-misread", f: "That is only $AE$. The question asks for the whole chord." },
          { v: x0 + p, m: "concept-misread", f: "That is only $EC$." },
          { v: N / (x0 * 0 + 1) === whole ? 0 : p + c, m: "formula-confusion", f: "Solve the equation $x(x+" + p + ") = " + N + "$ first." },
        ]),
        misconceptions: ["extraneous-solution", "concept-misread"],
        params: { mode: "quad", x0, p, c, d, whole },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    if (p.mode === "num") return Math.abs((p.a as number) * (p.b as number) - (p.c as number) * q.answer.value) < 1e-6 ? [] : ["product mismatch"];
    const x0 = p.x0 as number, pp = p.p as number;
    return x0 * (x0 + pp) === (p.c as number) * (p.d as number) && 2 * x0 + pp === q.answer.value ? [] : ["quadratic mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* segments: secants and tangents                                      */
/* ------------------------------------------------------------------ */

export const secantTangent: QuestionTemplate = {
  id: "u5.segments-in-circles.secant-tangent",
  skillId: "u5.segments-in-circles",
  title: "Secant and tangent segments",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const rot = rng.int(0, 359);
    const tsFig = (labels: { t: string; out: string; ins: string }) => {
      const T = ang(rot), C = ang(rot - 110), D = ang(rot - 230);
      const [t1, t2] = tangentAt(rot);
      const Pp = lineIntersect(t1, t2, C, D);
      return fitGeo([circleEl(), seg(Pp, T, { label: labels.t }), seg(Pp, C, { label: labels.out }), seg(C, D, { label: labels.ins }), dot("P", Pp, O, "accent"), dot("T", T, O), dot("C", C, O), dot("D", D, O)], { caption: "$\\overline{PT}$ is tangent. Not drawn to scale." });
    };
    const ssFig = (labels: { a: string; ab: string; c: string; cd: string }) => {
      const A = ang(rot + 25), B = ang(rot + 140), C = ang(rot - 25), D = ang(rot - 140);
      const Pp = lineIntersect(A, B, C, D);
      return fitGeo([circleEl(), seg(Pp, A, { label: labels.a }), seg(A, B, { label: labels.ab }), seg(Pp, C, { label: labels.c }), seg(C, D, { label: labels.cd }), dot("P", Pp, O, "accent"), dot("A", A, O), dot("B", B, O), dot("C", C, O), dot("D", D, O)], { caption: "Not drawn to scale." });
    };
    if (difficulty === 2) {
      if (rng.chance(0.5)) {
        // tangent-secant: unknown tangent
        const k = rng.int(1, 3), m = rng.int(1, 3), n = rng.int(m + 1, 5);
        const t = k * m * n, b = k * m * m, W = k * n * n;
        if (b === W) return this.generate({ rng, difficulty });
        return {
          diagram: tsFig({ t: "x", out: `${b}`, ins: `${W - b}` }),
          prompt: `$\\overline{PT}$ is tangent to the circle at $T$ and $\\overline{PCD}$ is a secant with $PC = ${b}$ and $CD = ${W - b}$. Find the length of the tangent $PT = x$.`,
          answer: { kind: "numeric", value: t, display: `${t}` },
          answerDisplay: `x = ${t}`,
          inputHint: "Enter a number",
          hints: ["Tangent-secant rule: (tangent)$^2$ = (outside part)(whole secant).", `The whole secant is $PD = ${b} + ${W - b}$.`, `Solve $x^2 = ${b}\\cdot ${W}$ and take the positive root.`],
          solution: [
            { text: "Tangent-secant rule.", math: "PT^2 = PC\\cdot PD" },
            { text: "The whole secant is outside part plus inside chord.", math: `PD = ${b} + ${W - b} = ${W},\\quad x^2 = ${b}\\cdot ${W} = ${b * W}` },
            { text: "Take the positive square root (a length cannot be negative).", math: `x = \\sqrt{${b * W}} = ${t}` },
          ],
          distractors: numDistractors(t, [
            { v: Math.sqrt(b * (W - b)), m: "formula-confusion", f: "Use the WHOLE secant $PD$, not just the inside chord $CD$." },
            { v: b * W, m: "arithmetic", f: "Take the square root after multiplying." },
            { v: b + W, m: "formula-confusion", f: "The rule multiplies the outside part by the whole secant." },
          ]),
          misconceptions: ["formula-confusion"],
          params: { mode: "ts-tangent", t, b, W },
        };
      }
      // secant-secant unknown whole
      for (;;) {
        const N = rng.pick([24, 30, 36, 40, 48, 60, 72, 90, 120]);
        const prs = factorPairs(N).filter(([a, w]) => w > a);
        if (prs.length < 2) continue;
        const [a, W1] = rng.pick(prs);
        const [c, W2] = rng.pick(prs.filter((p) => p[0] !== a));
        return {
          diagram: ssFig({ a: `${a}`, ab: `${W1 - a}`, c: `${c}`, cd: "x" }),
          prompt: `Two secants $\\overline{PAB}$ and $\\overline{PCD}$ are drawn from $P$ outside a circle. $PA = ${a}$, $AB = ${W1 - a}$, $PC = ${c}$ and $CD = x$. Find $x$.`,
          answer: { kind: "numeric", value: W2 - c, display: `${W2 - c}` },
          answerDisplay: `x = ${W2 - c}`,
          inputHint: "Enter a number",
          hints: ["Secant-secant rule: (outside part)(whole secant) is the same for both secants.", `Whole secants: $PB = ${a} + ${W1 - a}$ and $PD = ${c} + x$.`, `Solve $${a}\\cdot ${W1} = ${c}(${c} + x)$.`],
          solution: [
            { text: "Secant-secant rule.", math: "PA\\cdot PB = PC\\cdot PD" },
            { text: "Substitute the whole secants.", math: `${a}(${W1}) = ${c}(${c} + x) \\Rightarrow ${N} = ${c}(${c} + x)` },
            { text: "Divide, then subtract the outside part.", math: `${c} + x = ${W2} \\Rightarrow x = ${W2 - c}` },
          ],
          distractors: numDistractors(W2 - c, [
            { v: W2, m: "formula-confusion", f: "$PD = " + W2 + "$ is the WHOLE secant; $x$ is only the inside chord $CD$." },
            { v: ((W1 - a) * c) / a, m: "formula-confusion", f: "Use (outside)(WHOLE secant), not (outside)(inside part)." },
            { v: N / c - W1 + a, m: "arithmetic", f: "Divide $" + N + "$ by $" + c + "$ and subtract $" + c + "$." },
          ]),
          misconceptions: ["formula-confusion"],
          params: { mode: "ss-num", a, W1, c, W2 },
        };
      }
    }
    if (difficulty === 3 || difficulty === 4) {
      // tangent-secant, unknown outside part (quadratic), ask b (d3) or whole (d4)
      const k = rng.int(1, 3), m = rng.int(1, 3), n = rng.int(m + 1, 5);
      const t = k * m * n, b = k * m * m, W = k * n * n, cc = W - b;
      const askWhole = difficulty === 4;
      const ans = askWhole ? W : b;
      return {
        diagram: tsFig({ t: `${t}`, out: "x", ins: `${cc}` }),
        prompt: `$\\overline{PT}$ is tangent to a circle at $T$ with $PT = ${t}$. A secant from $P$ meets the circle at $C$ and $D$ with $PC = x$ and $CD = ${cc}$. Find ${askWhole ? "the length of the entire secant $PD$" : "$x$"}.`,
        answer: { kind: "numeric", value: ans, display: `${ans}` },
        answerDisplay: askWhole ? `PD = ${W}` : `x = ${b}`,
        inputHint: "Enter a number",
        hints: ["Tangent-secant rule: $PT^2 = PC\\cdot PD$ where $PD = PC + CD$.", `Write $${t}^2 = x(x + ${cc})$ and rearrange to $x^2 + ${co(cc)}x - ${t * t} = 0$.`, `Factor, reject the negative root${askWhole ? ", then add the chord: $PD = x + " + cc + "$" : ""}.`],
        solution: [
          { text: "Tangent-secant rule.", math: `${t}^2 = x(x + ${cc})` },
          { text: "Rearrange and factor.", math: `x^2 + ${co(cc)}x - ${t * t} = 0 \\Rightarrow (x - ${b})(x + ${W}) = 0` },
          { text: "A length cannot be negative, so reject $x = -" + W + "$.", math: `x = ${b}` },
          ...(askWhole ? [{ text: "The question asks for the whole secant.", math: `PD = ${b} + ${cc} = ${W}` }] : []),
        ],
        distractors: numDistractors(ans, [
          { v: askWhole ? b : W, m: "concept-misread", f: askWhole ? "That is only the outside part $PC$; add the chord $CD$." : "That is the whole secant; $x$ is only the outside part." },
          { v: -W, m: "extraneous-solution", f: "A negative length is impossible; reject that root." },
          { v: (t * t) / cc, m: "formula-confusion", f: "The rule is $t^2 = x(x + \\text{chord})$, a quadratic, not $t^2 = x\\cdot\\text{chord}$." },
        ]),
        misconceptions: ["extraneous-solution", "formula-confusion"],
        params: { mode: "ts-quad", t, b, W, cc, askWhole },
      };
    }
    // d5: secant-secant with x as outside part
    for (;;) {
      const c = rng.int(3, 8), dd = rng.int(3, 9);
      const N = c * (c + dd);
      const prs = factorPairs(N).filter(([u, v]) => v > u && !(u === c && v === c + dd) && v - u <= 14);
      if (!prs.length) continue;
      const [u, v] = rng.pick(prs);
      const p = v - u;
      return {
        diagram: ssFig({ a: "x", ab: `${p}`, c: `${c}`, cd: `${dd}` }),
        prompt: `Two secants from $P$ meet the circle at $A, B$ and $C, D$. $PA = x$, $AB = ${p}$, $PC = ${c}$ and $CD = ${dd}$. Find the length of the entire secant $PB$.`,
        answer: { kind: "numeric", value: v, display: `${v}` },
        answerDisplay: `PB = ${v}`,
        inputHint: "Enter a number",
        hints: ["Secant-secant rule: (outside part)(whole secant) is equal for the two secants.", `$x(x + ${p}) = ${c}(${c} + ${dd})$. Expand and rearrange to a quadratic.`, `After factoring, reject the negative root; $PB = x + ${p}$.`],
        solution: [
          { text: "Secant-secant rule with the whole secants.", math: `x(x + ${p}) = ${c}(${c} + ${dd}) = ${N}` },
          { text: "Rearrange and factor.", math: `x^2 + ${co(p)}x - ${N} = 0 \\Rightarrow (x - ${u})(x + ${v}) = 0` },
          { text: "Lengths are positive, so $x = " + u + "$.", math: `PA = ${u}` },
          { text: "The question asks for the entire secant $PB$.", math: `PB = ${u} + ${p} = ${v}` },
        ],
        distractors: numDistractors(v, [
          { v: u, m: "concept-misread", f: "That is $x = PA$. The question asks for the whole secant $PB$." },
          { v: -v, m: "extraneous-solution", f: "Reject the negative root: lengths cannot be negative." },
          { v: (c * dd) / p, m: "formula-confusion", f: "Use (outside)(WHOLE secant) on each side: $x(x+" + p + ") = " + c + "(" + (c + dd) + ")$." },
        ]),
        misconceptions: ["extraneous-solution", "formula-confusion"],
        params: { mode: "ss-quad", u, v, p, c, dd },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | boolean | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    switch (p.mode) {
      case "ts-tangent":
        return (p.t as number) ** 2 === (p.b as number) * (p.W as number) && v === p.t ? [] : ["ts mismatch"];
      case "ss-num":
        return (p.a as number) * (p.W1 as number) === (p.c as number) * (p.W2 as number) && v === (p.W2 as number) - (p.c as number) ? [] : ["ss mismatch"];
      case "ts-quad": {
        const b = p.b as number, cc = p.cc as number, t = p.t as number;
        return b * (b + cc) === t * t && v === (p.askWhole ? b + cc : b) ? [] : ["ts-quad mismatch"];
      }
      default: {
        const u = p.u as number, pp = p.p as number;
        return u * (u + pp) === (p.c as number) * ((p.c as number) + (p.dd as number)) && v === u + pp ? [] : ["ss-quad mismatch"];
      }
    }
  },
};

/* ------------------------------------------------------------------ */
/* arc length                                                          */
/* ------------------------------------------------------------------ */

const ANGLES_ALL = [30, 45, 60, 75, 90, 120, 135, 150, 210, 225, 240, 255, 270, 300, 315];

function sectorFigure(r: number, theta: number, labelR: string, labelA: string) {
  const rot = 20;
  const A = ang(rot), B = ang(rot + theta);
  const els = [circleEl([0, 0], 1), seg(O, A, { label: labelR }), seg(O, B), dot("O", O, [0, -0.01], "muted"), dot("A", A, O), dot("B", B, O)];
  void r;
  els.push({ kind: "label", at: ang(rot + theta / 2, 0.45), text: labelA, tone: "accent" });
  els.push({ kind: "sector", center: O, r: 1, startDeg: rot, endDeg: rot + theta, tone: "accent" });
  return fitGeo(els);
}

export const arcExact: QuestionTemplate = {
  id: "u5.arc-length.exact",
  skillId: "u5.arc-length",
  title: "Arc length in terms of pi",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const theta = rng.pick(difficulty === 1 ? [60, 90, 120, 180, 270] : ANGLES_ALL);
    const r = rng.int(difficulty === 1 ? 4 : 5, difficulty === 1 ? 12 : 19);
    const unit = rng.pick(UNITS_LEN);
    const useD = difficulty === 3 && r % 1 === 0;
    const k = frac(theta * r, 180);
    const val = k.toNumber() * Math.PI;
    const fr = frac(theta, 360);
    const given = useD ? `diameter $${2 * r}$ ${unit}` : `radius $${r}$ ${unit}`;
    return {
      diagram: sectorFigure(r, theta, useD ? `d = ${2 * r}` : `${r}`, `${theta}°`),
      prompt: `Find the length of an arc with central angle $${theta}^\\circ$ in a circle with ${given}. Give the exact answer in terms of $\\pi$ (the length is in ${unit}).`,
      answer: { kind: "numeric", value: val, exact: piPlain(k), display: piTex(k), requireExact: true },
      answerDisplay: `${piTex(k)}\\text{ ${unit}}`,
      inputHint: "Exact answer, e.g. 15pi/4",
      hints: ["Arc length is the fraction $\\frac{\\theta}{360}$ of the circumference.", `The circumference is $2\\pi r$${useD ? " (first halve the diameter to get $r$)" : ""}.`, `Compute $\\frac{${theta}}{360}\\cdot 2\\pi(${r})$ and reduce the fraction.`],
      solution: [
        ...(useD ? [{ text: "The radius is half the diameter.", math: `r = ${2 * r}\\div 2 = ${r}` }] : []),
        { text: "The arc is a fraction of the whole circumference.", math: `s = \\frac{\\theta}{360^\\circ}\\cdot 2\\pi r` },
        { text: `Substitute and simplify the fraction $\\frac{${theta}}{360} = ${fr.toTex()}$.`, math: `s = ${fr.toTex()}\\cdot 2\\pi(${r}) = ${piTex(k)}` },
      ],
      distractors: numDistractors(val, [
        { v: frac(theta * r * r, 360).toNumber() * Math.PI, text: piPlain(frac(theta * r * r, 360)), m: "formula-confusion", f: "That is the sector AREA formula. Arc length uses the circumference $2\\pi r$." },
        { v: frac(2 * theta * r, 180).toNumber() * Math.PI, text: piPlain(frac(2 * theta * r, 180)), m: "radius-diameter", f: "Check radius versus diameter: the formula uses the radius $r$ in $2\\pi r$." },
        { v: frac(theta * r, 360).toNumber() * Math.PI, text: piPlain(frac(theta * r, 360)), m: "formula-confusion", f: "$2\\pi r$ has a factor of 2; that was dropped." },
        { v: 2 * r * Math.PI, text: `${2 * r}pi`, m: "formula-confusion", f: "That is the full circumference; the arc is only part of it." },
      ]),
      misconceptions: ["formula-confusion", "radius-diameter"],
      params: { theta, r, useD },
    };
  },
  verify(q) {
    const p = q.params as { theta: number; r: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const s = (p.theta / 360) * 2 * Math.PI * p.r;
    return Math.abs(s - q.answer.value) < 1e-9 ? [] : ["arc length mismatch"];
  },
};

const SWING = [30, 45, 60, 75, 90, 120, 135, 150];
const ARC_CONTEXTS: { t: string; u: string; r: number[]; a?: number[] }[] = [
  { t: "A pendulum bob on a string {r} {u} long swings through an angle of {a} degrees. How far does the bob travel along its arc?", u: "cm", r: [30, 85], a: [30, 45, 60, 75, 90, 120] },
  { t: "A windshield wiper blade is {r} {u} long and sweeps through {a} degrees. How far does the tip of the blade travel in one sweep?", u: "cm", r: [30, 65], a: [90, 100, 110, 120, 135, 150] },
  { t: "The minute hand of a tower clock is {r} {u} long. How far does its tip move while turning through {a} degrees?", u: "in", r: [20, 60] },
  { t: "A sprinkler throws water {r} {u} and rotates through {a} degrees. What is the length of the curved edge of the watered region?", u: "ft", r: [12, 40] },
  { t: "A curved running track section is part of a circle of radius {r} {u} and turns through {a} degrees. Find the length of the section.", u: "m", r: [30, 75], a: SWING },
  { t: "A Ferris wheel has radius {r} {u}. How far does a rider travel as the wheel turns through {a} degrees?", u: "ft", r: [20, 60] },
];

export const arcApplied: QuestionTemplate = {
  id: "u5.arc-length.applied",
  skillId: "u5.arc-length",
  title: "Arc length word problems",
  difficulties: [2, 3, 4],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const ctx = rng.pick(ARC_CONTEXTS);
    const r = rng.int(ctx.r[0], ctx.r[1]);
    const a = rng.pick((ctx.a ?? ANGLES_ALL).filter((x) => x !== 180));
    const arc = (a / 360) * 2 * Math.PI * r;
    const text = ctx.t.replace("{r}", `${r}`).replace("{u}", ctx.u).replace("{a}", `${a}`);
    if (difficulty <= 3) {
      const ans = arc;
      return {
        prompt: `${text} Round to the nearest tenth.`,
        answer: { kind: "numeric", value: ans, places: 1, display: `${round(ans, 1)}` },
        answerDisplay: `\\approx ${round(ans, 1)}\\text{ ${ctx.u}}`,
        calculator: "required",
        inputHint: "Round to one decimal place",
        hints: ["The path is an arc of a circle whose radius is given.", "Arc length $= \\frac{\\theta}{360}\\cdot 2\\pi r$.", `Compute $\\frac{${a}}{360}\\cdot 2\\pi(${r})$ and round only at the end.`],
        solution: [
          { text: "Identify the radius and the central angle.", math: `r = ${r},\\quad \\theta = ${a}^\\circ` },
          { text: "Use the arc length formula.", math: `s = \\frac{${a}}{360}\\cdot 2\\pi(${r})` },
          { text: "Evaluate with a calculator and round to the nearest tenth.", math: `s \\approx ${round(ans, 1)}\\text{ ${ctx.u}}` },
        ],
        distractors: numDistractors(ans, [
          { v: (a / 360) * Math.PI * r * r, m: "formula-confusion", f: "That is sector area ($\\pi r^2$). Arc length uses $2\\pi r$." },
          { v: (a / 360) * Math.PI * r, m: "formula-confusion", f: "Arc length is a fraction of the circumference $2\\pi r$, not $\\pi r$." },
          { v: 2 * Math.PI * r, m: "formula-confusion", f: "That is the entire circumference." },
        ]),
        misconceptions: ["formula-confusion", "rounding"],
        params: { mode: "arc", r, a },
      };
    }
    // d4: perimeter of sector
    const per = arc + 2 * r;
    return {
      prompt: `A decorative border is shaped like a circular sector with radius $${r}$ ${ctx.u} and central angle $${a}^\\circ$. The border runs along the curved edge AND both straight radii. Find the total length of the border to the nearest tenth.`,
      answer: { kind: "numeric", value: per, places: 1, display: `${round(per, 1)}` },
      answerDisplay: `\\approx ${round(per, 1)}\\text{ ${ctx.u}}`,
      calculator: "required",
      inputHint: "Round to one decimal place",
      hints: ["The border has three pieces: one arc and two radii.", "Find the arc: $\\frac{\\theta}{360}\\cdot 2\\pi r$.", "Add $2r$ for the two straight sides."],
      solution: [
        { text: "Arc length.", math: `s = \\frac{${a}}{360}\\cdot 2\\pi(${r}) \\approx ${round(arc, 3)}` },
        { text: "Both radii are part of the border.", math: `2r = ${2 * r}` },
        { text: "Add and round.", math: `P \\approx ${round(arc, 3)} + ${2 * r} \\approx ${round(per, 1)}\\text{ ${ctx.u}}` },
      ],
      distractors: numDistractors(per, [
        { v: arc, m: "concept-misread", f: "That is only the curved edge; add the two radii." },
        { v: arc + r, m: "concept-misread", f: "There are TWO straight edges, each of length $r$." },
        { v: arc + 2 * r * 2, m: "radius-diameter", f: "Each straight edge is a radius, so add $2r$ in total." },
      ]),
      misconceptions: ["concept-misread"],
      params: { mode: "perimeter", r, a },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; r: number; a: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const arc = (p.a * Math.PI * p.r) / 180;
    const want = p.mode === "arc" ? arc : arc + 2 * p.r;
    return Math.abs(want - q.answer.value) < 1e-9 ? [] : ["applied arc mismatch"];
  },
};

export const arcSolveBack: QuestionTemplate = {
  id: "u5.arc-length.solve-back",
  skillId: "u5.arc-length",
  title: "Find the angle or radius from an arc length",
  difficulties: [4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const theta = rng.pick([30, 45, 60, 72, 90, 120, 135, 150, 200, 210, 240, 270, 300]);
    const r = rng.int(4, 20);
    const s = frac(theta * r, 180);
    if (difficulty === 4) {
      const askAngle = rng.chance(0.5);
      const ans = askAngle ? theta : r;
      return {
        diagram: sectorFigure(r, theta, askAngle ? `${r}` : "r", askAngle ? "θ" : `${theta}°`),
        prompt: askAngle
          ? `An arc of length $${piTex(s)}$ cm lies on a circle of radius $${r}$ cm. Find the measure of its central angle in degrees.`
          : `An arc with central angle $${theta}^\\circ$ has length $${piTex(s)}$ cm. Find the radius of the circle in centimeters.`,
        answer: { kind: "numeric", value: ans, display: `${ans}` },
        answerDisplay: askAngle ? `${theta}^\\circ` : `${r}\\text{ cm}`,
        inputHint: "Enter a number",
        hints: ["Start from $s = \\frac{\\theta}{360}\\cdot 2\\pi r$ and substitute what you know.", askAngle ? "Divide both sides by $\\pi$ first so only numbers remain." : "Divide both sides by $\\pi$ and by the fraction of the circle.", "Solve the resulting one-variable equation."],
        solution: [
          { text: "Write the arc length formula.", math: `s = \\frac{\\theta}{360}\\cdot 2\\pi r` },
          { text: "Substitute the known values.", math: askAngle ? `${piTex(s)} = \\frac{\\theta}{360}\\cdot 2\\pi(${r})` : `${piTex(s)} = \\frac{${theta}}{360}\\cdot 2\\pi r` },
          { text: "Cancel $\\pi$ and solve.", math: askAngle ? `\\theta = \\frac{360\\cdot ${s.toTex()}}{2\\cdot ${r}} = ${theta}^\\circ` : `r = \\frac{360\\cdot ${s.toTex()}}{2\\cdot ${theta}} = ${r}` },
        ],
        distractors: numDistractors(ans, [
          { v: askAngle ? theta / 2 : r / 2, m: "radius-diameter", f: askAngle ? "Check that you used $2\\pi r$ in the formula." : "Check radius versus diameter." },
          { v: askAngle ? theta * 2 : r * 2, m: "radius-diameter", f: askAngle ? "A factor of 2 is off. Use $2\\pi r$." : "That is the diameter; the question asks for the radius." },
          { v: askAngle ? (s.toNumber() * 180) : (s.toNumber() * 180) / theta * 2, m: "arithmetic", f: "Carry the factor 360 and the $2$ in $2\\pi r$ carefully." },
        ]),
        misconceptions: ["radius-diameter", "arithmetic"],
        params: { mode: askAngle ? "angle" : "radius", theta, r },
      };
    }
    // d5: arc length given -> radius -> sector area
    const area = frac(theta * r * r, 360);
    return {
      diagram: sectorFigure(r, theta, "r", `${theta}°`),
      prompt: `A sector has central angle $${theta}^\\circ$ and its arc has length $${piTex(s)}$ m. Find the exact area of the sector in square meters.`,
      answer: { kind: "numeric", value: area.toNumber() * Math.PI, exact: piPlain(area), display: piTex(area), requireExact: true },
      answerDisplay: `${piTex(area)}\\text{ m}^2`,
      inputHint: "Exact answer, e.g. 49pi/3",
      hints: ["You need the radius before you can find the area: use the arc length first.", `Solve $${piTex(s)} = \\frac{${theta}}{360}\\cdot 2\\pi r$ for $r$.`, `Then $A = \\frac{${theta}}{360}\\pi r^2$ with $r = ${r}$.`],
      solution: [
        { text: "Use the arc length to find the radius.", math: `${piTex(s)} = \\frac{${theta}}{360}\\cdot 2\\pi r \\Rightarrow r = ${r}` },
        { text: "Write the sector area formula.", math: `A = \\frac{\\theta}{360}\\cdot \\pi r^2` },
        { text: "Substitute and simplify.", math: `A = \\frac{${theta}}{360}\\cdot \\pi(${r})^2 = ${piTex(area)}\\text{ m}^2` },
      ],
      distractors: numDistractors(area.toNumber() * Math.PI, [
        { v: s.toNumber() * Math.PI, text: piPlain(s), m: "formula-confusion", f: "That is the arc length. Find the radius, then the area." },
        { v: frac(theta * r, 360).toNumber() * Math.PI, text: piPlain(frac(theta * r, 360)), m: "formula-confusion", f: "Area uses $r^2$, not $r$." },
        { v: frac(theta * 4 * r * r, 360).toNumber() * Math.PI, text: piPlain(frac(theta * 4 * r * r, 360)), m: "radius-diameter", f: "Check radius versus diameter." },
      ]),
      misconceptions: ["formula-confusion", "radius-diameter"],
      params: { mode: "area", theta, r },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; theta: number; r: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const s = (p.theta / 360) * 2 * Math.PI * p.r;
    if (p.mode === "angle") return Math.abs((s / (2 * Math.PI * p.r)) * 360 - q.answer.value) < 1e-9 ? [] : ["angle mismatch"];
    if (p.mode === "radius") return Math.abs(s / ((p.theta / 360) * 2 * Math.PI) - q.answer.value) < 1e-9 ? [] : ["radius mismatch"];
    return Math.abs((p.theta / 360) * Math.PI * p.r * p.r - q.answer.value) < 1e-9 ? [] : ["area mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* sector area                                                         */
/* ------------------------------------------------------------------ */

export const sectorExact: QuestionTemplate = {
  id: "u5.sector-area.exact",
  skillId: "u5.sector-area",
  title: "Sector area in terms of pi",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const theta = rng.pick(difficulty === 1 ? [60, 90, 120, 180, 270] : ANGLES_ALL);
    const r = rng.int(difficulty === 1 ? 3 : 4, difficulty === 1 ? 12 : 19);
    const unit = rng.pick(UNITS_LEN.filter((u) => u !== "mm"));
    const useD = difficulty === 3;
    const k = frac(theta * r * r, 360);
    return {
      diagram: sectorFigure(r, theta, useD ? `d = ${2 * r}` : `${r}`, `${theta}°`),
      prompt: `Find the area of a sector with central angle $${theta}^\\circ$ in a circle with ${useD ? `diameter $${2 * r}$` : `radius $${r}$`} ${unit}. Leave your answer in terms of $\\pi$ (exact).`,
      answer: { kind: "numeric", value: k.toNumber() * Math.PI, exact: piPlain(k), display: piTex(k), requireExact: true },
      answerDisplay: `${piTex(k)}\\text{ ${unit}}^2`,
      inputHint: "Exact answer, e.g. 289pi/3",
      hints: ["Sector area is the fraction $\\frac{\\theta}{360}$ of the circle's area $\\pi r^2$.", useD ? "The diameter is given, so halve it to get the radius first." : `The area of the whole circle is $\\pi(${r})^2 = ${r * r}\\pi$.`, `Multiply $\\frac{${theta}}{360}\\cdot ${r * r}\\pi$ and reduce.`],
      solution: [
        ...(useD ? [{ text: "Halve the diameter.", math: `r = ${2 * r}\\div 2 = ${r}` }] : []),
        { text: "The sector is a fraction of the circle's area.", math: "A = \\frac{\\theta}{360^\\circ}\\cdot \\pi r^2" },
        { text: "Substitute and simplify.", math: `A = \\frac{${theta}}{360}\\cdot \\pi(${r})^2 = ${piTex(k)}` },
      ],
      distractors: numDistractors(k.toNumber() * Math.PI, [
        { v: frac(theta * r, 180).toNumber() * Math.PI, text: piPlain(frac(theta * r, 180)), m: "formula-confusion", f: "That is the arc length formula ($2\\pi r$). Area uses $\\pi r^2$." },
        { v: frac(theta * r * r * 4, 360).toNumber() * Math.PI, text: piPlain(frac(theta * r * r * 4, 360)), m: "radius-diameter", f: "Check radius versus diameter; the formula uses $r$." },
        { v: frac(theta * r, 360).toNumber() * Math.PI, text: piPlain(frac(theta * r, 360)), m: "formula-confusion", f: "Square the radius: $\\pi r^2$." },
      ]),
      misconceptions: ["formula-confusion", "radius-diameter"],
      params: { theta, r },
    };
  },
  verify(q) {
    const p = q.params as { theta: number; r: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    return Math.abs((p.theta / 360) * Math.PI * p.r * p.r - q.answer.value) < 1e-9 ? [] : ["sector area mismatch"];
  },
};

const SECTOR_CONTEXTS: { t: string; u: string; r: number[]; a?: number[] }[] = [
  { t: "A lawn sprinkler with a range of {r} {u} rotates through {a} degrees. What area of lawn does it water?", u: "ft", r: [8, 30] },
  { t: "A windshield wiper blade sweeps a sector of radius {r} {u} through {a} degrees. What area of the windshield is cleaned?", u: "cm", r: [30, 60], a: [90, 100, 110, 120, 135, 150] },
  { t: "A slice of pizza is a sector of a pizza with radius {r} {u}. The slice's central angle is {a} degrees. What is the area of the slice?", u: "in", r: [5, 10], a: [30, 45, 60, 75, 90, 120] },
  { t: "A lighthouse beam reaches {r} {u} and sweeps an angle of {a} degrees. What area of water does it light?", u: "km", r: [6, 20] },
  { t: "A fan-shaped garden bed has radius {r} {u} and central angle {a} degrees. How much area does it cover?", u: "m", r: [4, 15], a: [60, 90, 120, 135, 150, 210, 240] },
];

export const sectorApplied: QuestionTemplate = {
  id: "u5.sector-area.applied",
  skillId: "u5.sector-area",
  title: "Sector area word problems",
  difficulties: [2, 3, 4],
  formats: ["numeric", "word-problem"],
  calculator: "required",
  seconds: 90,
  generate({ rng, difficulty }) {
    const ctx = rng.pick(SECTOR_CONTEXTS);
    const r = rng.int(ctx.r[0], ctx.r[1]);
    const a = rng.pick((ctx.a ?? ANGLES_ALL).filter((x) => x !== 180));
    const area = (a / 360) * Math.PI * r * r;
    const text = ctx.t.replace("{r}", `${r}`).replace("{u}", ctx.u).replace("{a}", `${a}`);
    if (difficulty <= 3) {
      return {
        prompt: `${text} Round to the nearest tenth.`,
        answer: { kind: "numeric", value: area, places: 1, display: `${round(area, 1)}` },
        answerDisplay: `\\approx ${round(area, 1)}\\text{ ${ctx.u}}^2`,
        calculator: "required",
        inputHint: "Round to one decimal place",
        hints: ["The region is a sector: a fraction of a circle's area.", "Sector area $= \\frac{\\theta}{360}\\cdot \\pi r^2$.", `Compute $\\frac{${a}}{360}\\cdot \\pi(${r})^2$ and round at the end.`],
        solution: [
          { text: "Identify the radius and the angle.", math: `r = ${r},\\quad \\theta = ${a}^\\circ` },
          { text: "Use the sector area formula.", math: `A = \\frac{${a}}{360}\\cdot \\pi(${r})^2` },
          { text: "Evaluate and round to the nearest tenth.", math: `A \\approx ${round(area, 1)}\\text{ ${ctx.u}}^2` },
        ],
        distractors: numDistractors(area, [
          { v: (a / 360) * 2 * Math.PI * r, m: "formula-confusion", f: "That is arc length. Area uses $\\pi r^2$." },
          { v: (a / 360) * Math.PI * (2 * r) ** 2, m: "radius-diameter", f: "The formula needs the radius, not twice the radius." },
          { v: Math.PI * r * r, m: "concept-misread", f: "That is the whole circle; the sector is only a fraction." },
        ]),
        misconceptions: ["formula-confusion", "rounding"],
        params: { mode: "sector", r, a },
      };
    }
    const cover = 12 + rng.int(0, 20);
    void cover;
    const rr = rng.int(2, 6);
    const R = r;
    if (rr >= R) return this.generate({ rng, difficulty });
    const ring = (a / 360) * Math.PI * (R * R - rr * rr);
    return {
      prompt: `A curved walkway is the region between two circles with the same center, with radii $${rr}$ ${ctx.u} and $${R}$ ${ctx.u}, cut off by a central angle of $${a}^\\circ$. Find its area to the nearest tenth.`,
      answer: { kind: "numeric", value: ring, places: 1, display: `${round(ring, 1)}` },
      answerDisplay: `\\approx ${round(ring, 1)}\\text{ ${ctx.u}}^2`,
      calculator: "required",
      inputHint: "Round to one decimal place",
      hints: ["Find the large sector, then remove the small sector at the same angle.", `$A = \\frac{\\theta}{360}\\pi(R^2 - r^2)$ with $R = ${R}$ and $r = ${rr}$.`, "Subtract the squares first, then multiply."],
      solution: [
        { text: "The walkway is the large sector minus the small sector.", math: `A = \\frac{${a}}{360}\\pi(${R})^2 - \\frac{${a}}{360}\\pi(${rr})^2` },
        { text: "Factor out the common fraction.", math: `A = \\frac{${a}}{360}\\pi(${R * R} - ${rr * rr}) = \\frac{${a}}{360}\\pi(${R * R - rr * rr})` },
        { text: "Evaluate and round.", math: `A \\approx ${round(ring, 1)}\\text{ ${ctx.u}}^2` },
      ],
      distractors: numDistractors(ring, [
        { v: (a / 360) * Math.PI * (R - rr) ** 2, m: "distribution", f: "Square each radius separately, then subtract: $R^2 - r^2 \\ne (R - r)^2$." },
        { v: (a / 360) * Math.PI * R * R, m: "concept-misread", f: "That is the large sector only; remove the inner sector." },
        { v: (a / 360) * Math.PI * rr * rr, m: "concept-misread", f: "That is the inner sector only." },
      ]),
      misconceptions: ["distribution", "concept-misread"],
      params: { mode: "ring", R, rr, a },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; r?: number; R?: number; rr?: number; a: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = p.mode === "sector" ? (p.a / 360) * Math.PI * p.r! ** 2 : (p.a / 360) * Math.PI * (p.R! ** 2 - p.rr! ** 2);
    return Math.abs(want - q.answer.value) < 1e-9 ? [] : ["sector applied mismatch"];
  },
};

export const sectorSolveBack: QuestionTemplate = {
  id: "u5.sector-area.solve-back",
  skillId: "u5.sector-area",
  title: "Find the radius or angle from a sector area",
  difficulties: [4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const theta = rng.pick([30, 45, 60, 90, 120, 135, 150, 240, 270, 300]);
    const r = rng.int(3, 15);
    const A = frac(theta * r * r, 360);
    if (difficulty === 4) {
      const askAngle = rng.chance(0.5);
      return {
        diagram: sectorFigure(r, theta, askAngle ? `${r}` : "r", askAngle ? "θ" : `${theta}°`),
        prompt: askAngle
          ? `A sector of a circle with radius $${r}$ cm has area $${piTex(A)}$ cm$^2$. Find the central angle in degrees.`
          : `A sector with central angle $${theta}^\\circ$ has area $${piTex(A)}$ cm$^2$. Find the radius of the circle in cm.`,
        answer: { kind: "numeric", value: askAngle ? theta : r, display: `${askAngle ? theta : r}` },
        answerDisplay: askAngle ? `${theta}^\\circ` : `${r}\\text{ cm}`,
        inputHint: "Enter a number",
        hints: ["Start from $A = \\frac{\\theta}{360}\\pi r^2$ and substitute the known values.", "Cancel $\\pi$ from both sides.", askAngle ? "Solve the remaining equation for $\\theta$." : "Isolate $r^2$, then take the positive square root."],
        solution: [
          { text: "Write the formula.", math: "A = \\frac{\\theta}{360}\\pi r^2" },
          { text: "Substitute.", math: askAngle ? `${piTex(A)} = \\frac{\\theta}{360}\\pi(${r})^2` : `${piTex(A)} = \\frac{${theta}}{360}\\pi r^2` },
          { text: askAngle ? "Cancel $\\pi$ and solve for $\\theta$." : "Cancel $\\pi$, solve for $r^2$ and take the positive root.", math: askAngle ? `\\theta = \\frac{360\\cdot ${A.toTex()}}{${r * r}} = ${theta}^\\circ` : `r^2 = \\frac{360\\cdot ${A.toTex()}}{${theta}} = ${r * r} \\Rightarrow r = ${r}` },
        ],
        distractors: numDistractors(askAngle ? theta : r, [
          { v: askAngle ? theta / 2 : r * r, m: "formula-confusion", f: askAngle ? "Check the arithmetic: $\\pi r^2$ uses $r^2$." : "That is $r^2$. Take the square root." },
          { v: askAngle ? theta * 2 : r / 2, m: "arithmetic", f: "Re-check your division." },
          { v: askAngle ? 360 - theta : r * 2, m: "arithmetic", f: "Re-check how you isolated the unknown." },
        ]),
        misconceptions: ["formula-confusion", "arithmetic"],
        params: { mode: askAngle ? "angle" : "radius", theta, r },
      };
    }
    // d5: given arc and radius -> angle -> sector
    const s = frac(theta * r, 180);
    return {
      diagram: sectorFigure(r, theta, `${r}`, "θ"),
      prompt: `In a circle with radius $${r}$ cm, an arc has length $${piTex(s)}$ cm. Find the exact area of the sector bounded by this arc and the two radii, in cm$^2$.`,
      answer: { kind: "numeric", value: A.toNumber() * Math.PI, exact: piPlain(A), display: piTex(A), requireExact: true },
      answerDisplay: `${piTex(A)}\\text{ cm}^2`,
      inputHint: "Exact answer, e.g. 49pi/3",
      hints: ["Find the central angle from the arc length first.", `Solve $${piTex(s)} = \\frac{\\theta}{360}\\cdot 2\\pi(${r})$ for $\\theta$.`, `Then use $A = \\frac{\\theta}{360}\\pi(${r})^2$. Shortcut: $A = \\tfrac12 r s$.`],
      solution: [
        { text: "Find the central angle from the arc length.", math: `${piTex(s)} = \\frac{\\theta}{360}\\cdot 2\\pi(${r}) \\Rightarrow \\theta = ${theta}^\\circ` },
        { text: "Apply the sector area formula.", math: `A = \\frac{${theta}}{360}\\pi(${r})^2` },
        { text: "Simplify.", math: `A = ${piTex(A)}\\text{ cm}^2` },
      ],
      distractors: numDistractors(A.toNumber() * Math.PI, [
        { v: s.toNumber() * Math.PI, text: piPlain(s), m: "formula-confusion", f: "That is the arc length given in the problem." },
        { v: s.toNumber() * r * Math.PI, text: piPlain(s.mul(r)), m: "formula-confusion", f: "Area is $\\tfrac12 r s$; you need the factor $\\tfrac12$." },
        { v: frac(theta * r, 360).toNumber() * Math.PI, text: piPlain(frac(theta * r, 360)), m: "formula-confusion", f: "Area uses $r^2$." },
      ]),
      misconceptions: ["formula-confusion"],
      params: { mode: "area-from-arc", theta, r },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; theta: number; r: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const A = (p.theta / 360) * Math.PI * p.r * p.r;
    if (p.mode === "angle") return Math.abs((A / (Math.PI * p.r * p.r)) * 360 - q.answer.value) < 1e-9 ? [] : ["angle mismatch"];
    if (p.mode === "radius") return Math.abs(Math.sqrt(A / ((p.theta / 360) * Math.PI)) - q.answer.value) < 1e-9 ? [] : ["radius mismatch"];
    // area-from-arc: A = 1/2 r s
    const s = (p.theta / 180) * Math.PI * p.r;
    return Math.abs(0.5 * p.r * s - q.answer.value) < 1e-9 ? [] : ["half r s mismatch"];
  },
};

export const SEGMENTS = [chordChord, secantTangent];
export const ARC_LENGTH = [arcExact, arcApplied, arcSolveBack];
export const SECTOR_AREA = [sectorExact, sectorApplied, sectorSolveBack];
void lin;
