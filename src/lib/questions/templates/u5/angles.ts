/** u5.angles-in-circles templates (angles from chords, secants and tangents). */
import type { GeoElement, QuestionTemplate } from "../../types";
import { choiceSpec, lin, numDistractors as numDistractorsAny, evalLin } from "./util";

/** Angle and arc measures are positive: a negative "distractor" is never a plausible student answer, so drop it. */
const numDistractors: typeof numDistractorsAny = (answer, items) => numDistractorsAny(answer, items.filter((i) => i.v > 0));
import { ang, angleAt, arcLabel, circleEl, dot, fitGeo, lineIntersect, seg, tangentAt, text, type P } from "./geo";

export type ACase = "inside" | "inscribed" | "tangent-chord" | "secant-secant" | "tangent-secant" | "tangent-tangent";

export interface FigParams {
  rot: number;
  /** inside: arcs AB=a, CD=c (BC=b computed); inscribed/tangent-chord: arc a; outside: near=n, far=f; tangent-tangent: minor=m */
  a?: number;
  c?: number;
  n?: number;
  f?: number;
  m?: number;
  /** arc labels to print on the figure ("" hides) */
  labels?: Record<string, string>;
}

const O: P = [0, 0];

/** Build a circle figure for one angle case; also returns the angle MEASURED from the coordinates. */
export function angleFigure(kind: ACase, p: FigParams): { els: GeoElement[]; measured: number; vertexName: string } {
  const { rot } = p;
  const L = p.labels ?? {};
  const els: GeoElement[] = [circleEl()];
  const lab = (key: string, fallback: string, from: number, span: number, r = 1.3, tone: "accent" | "warning" = "accent") => {
    const t = L[key] ?? fallback;
    if (t) els.push(arcLabel(t, from, span, r, tone));
  };
  switch (kind) {
    case "inside": {
      const a = p.a!, c = p.c!;
      const rem = 360 - a - c;
      const b = Math.floor(rem / 2);
      const A = ang(rot), B = ang(rot - a), C = ang(rot - a - b), D = ang(rot - a - b - c);
      const E = lineIntersect(A, C, B, D);
      els.push(seg(A, C), seg(B, D), dot("A", A, O), dot("B", B, O), dot("C", C, O), dot("D", D, O), dot("E", E, E, "accent"));
      els[els.length - 1] = { kind: "point", at: E, label: "E", labelOffset: [0.9, -0.9], tone: "accent" };
      lab("a", `${a}°`, rot - a, a);
      lab("c", `${c}°`, rot - a - b - c, c);
      return { els, measured: angleAt(E, A, B), vertexName: "E" };
    }
    case "inscribed": {
      const a = p.a!;
      const A = ang(rot + a / 2), C = ang(rot - a / 2), B = ang(rot + 180);
      els.push(seg(B, A), seg(B, C), dot("A", A, O), dot("B", B, O), dot("C", C, O));
      lab("a", `${a}°`, rot - a / 2, a);
      return { els, measured: angleAt(B, A, C), vertexName: "B" };
    }
    case "tangent-chord": {
      const a = p.a!;
      const T = ang(rot), C = ang(rot - a);
      const [t1, t2] = tangentAt(rot);
      const S: P = [T[0] + (t2[0] - T[0]) * 0 + (T[0] - t1[0]) * -1 * 0, 0];
      void S;
      const dirCw: P = [Math.sin((rot * Math.PI) / 180), Math.cos((rot * Math.PI) / 180)];
      const Sp: P = [T[0] + dirCw[0], T[1] + dirCw[1]];
      const Sq: P = [T[0] - dirCw[0], T[1] - dirCw[1]];
      els.push(seg(Sq, Sp), seg(T, C), dot("T", T, O), dot("C", C, O), dot("S", Sp, T));
      lab("a", `${a}°`, rot - a, a);
      return { els, measured: angleAt(T, Sp, C), vertexName: "T" };
    }
    case "secant-secant": {
      const n = p.n!, f = p.f!;
      const side = (360 - n - f) / 2;
      const A = ang(rot + n / 2), C = ang(rot - n / 2);
      const B = ang(rot + 180 - f / 2), D = ang(rot + 180 + f / 2);
      void side;
      const P0 = lineIntersect(A, B, C, D);
      els.push(seg(P0, B), seg(P0, D), dot("P", P0, O), dot("A", A, O), dot("B", B, O), dot("C", C, O), dot("D", D, O));
      els.push(arcLabel(L.n ?? `${n}°`, rot - n / 2, n, 0.62));
      els.push(arcLabel(L.f ?? `${f}°`, rot + 180 - f / 2, f, 1.3));
      return { els, measured: angleAt(P0, B, D), vertexName: "P" };
    }
    case "tangent-secant": {
      const n = p.n!, f = p.f!;
      const m = 360 - n - f;
      const T = ang(rot), C = ang(rot - n), D = ang(rot - n - m);
      const [t1, t2] = tangentAt(rot);
      const P0 = lineIntersect(t1, t2, C, D);
      els.push(seg(P0, T), seg(P0, D), dot("P", P0, O), dot("T", T, O), dot("C", C, O), dot("D", D, O));
      els.push(arcLabel(L.n ?? `${n}°`, rot - n, n, 0.62));
      els.push(arcLabel(L.f ?? `${f}°`, rot - n - m - f, f, 1.3));
      return { els, measured: angleAt(P0, T, D), vertexName: "P" };
    }
    case "tangent-tangent": {
      const m = p.m!;
      const T1 = ang(rot + m / 2), T2 = ang(rot - m / 2);
      const P0 = ang(rot, 1 / Math.cos((m / 2) * (Math.PI / 180)));
      els.push(seg(P0, T1), seg(P0, T2), dot("P", P0, O), dot("A", T1, O), dot("B", T2, O));
      els.push(arcLabel(L.m ?? `${m}°`, rot - m / 2, m, 0.62));
      return { els, measured: angleAt(P0, T1, T2), vertexName: "P" };
    }
  }
}

const ARC_NOTE: Record<ACase, string> = {
  inside: "Not drawn to scale.",
  inscribed: "Not drawn to scale.",
  "tangent-chord": "Line $TS$ is tangent at $T$. Not drawn to scale.",
  "secant-secant": "Not drawn to scale.",
  "tangent-secant": "$PT$ is tangent. Not drawn to scale.",
  "tangent-tangent": "$PA$ and $PB$ are tangent. Not drawn to scale.",
};

interface Setup {
  kind: ACase;
  fp: FigParams;
  angle: number;
  prompt: string;
  rule: string;
  formula: string;
  calc: string;
  wrong: { v: number; m: "angle-relationships" | "arithmetic"; f: string }[];
  askName: string;
}

function setupCase(rng: Parameters<QuestionTemplate["generate"]>[0]["rng"], kind: ACase): Setup {
  const rot = rng.int(0, 359);
  switch (kind) {
    case "inside": {
      let a: number, c: number;
      do {
        a = rng.int(20, 140);
        c = rng.int(20, 140);
      } while ((a + c) % 2 !== 0 || a + c > 300 || a === c);
      const th = (a + c) / 2;
      return {
        kind, fp: { rot, a, c }, angle: th, askName: "m\\angle AEB",
        prompt: `Chords $\\overline{AC}$ and $\\overline{BD}$ intersect at $E$ inside the circle. $m\\widehat{AB} = ${a}^\\circ$ and $m\\widehat{CD} = ${c}^\\circ$. Find $m\\angle AEB$.`,
        rule: "The vertex is INSIDE the circle (two chords), so the angle is half the SUM of the two intercepted arcs (the arc of the angle and the arc of its vertical angle).",
        formula: "m\\angle = \\tfrac12\\left(m\\widehat{AB} + m\\widehat{CD}\\right)", calc: `\\tfrac12(${a} + ${c}) = ${th}`,
        wrong: [
          { v: a + c, m: "angle-relationships", f: "You forgot to halve the sum." },
          { v: Math.abs(a - c) / 2, m: "angle-relationships", f: "For a vertex INSIDE the circle you ADD the arcs; subtracting is for a vertex outside." },
          { v: a / 2, m: "angle-relationships", f: "Use BOTH intercepted arcs: the angle's arc and its vertical angle's arc." },
        ],
      };
    }
    case "inscribed": {
      const a = 2 * rng.int(15, 85);
      return {
        kind, fp: { rot, a }, angle: a / 2, askName: "m\\angle ABC",
        prompt: `$\\angle ABC$ is an inscribed angle that intercepts arc $AC$, and $m\\widehat{AC} = ${a}^\\circ$. Find $m\\angle ABC$.`,
        rule: "The vertex is ON the circle, so the angle is half its intercepted arc.", formula: "m\\angle = \\tfrac12\\,m\\widehat{AC}", calc: `\\tfrac12(${a}) = ${a / 2}`,
        wrong: [{ v: a, m: "angle-relationships", f: "Only a CENTRAL angle equals its arc; an inscribed angle is half." }, { v: a / 4, m: "angle-relationships", f: "Halve once, not twice." }, { v: 180 - a / 2, m: "angle-relationships", f: "No supplement is needed here." }],
      };
    }
    case "tangent-chord": {
      const a = 2 * rng.int(20, 80);
      return {
        kind, fp: { rot, a }, angle: a / 2, askName: "m\\angle STC",
        prompt: `Line $TS$ is tangent to the circle at $T$ and $\\overline{TC}$ is a chord. The arc $TC$ inside $\\angle STC$ measures $${a}^\\circ$. Find $m\\angle STC$.`,
        rule: "The vertex is on the circle (a tangent and a chord meet at the point of tangency), so the angle is half its intercepted arc.", formula: "m\\angle = \\tfrac12\\,m\\widehat{TC}", calc: `\\tfrac12(${a}) = ${a / 2}`,
        wrong: [{ v: a, m: "angle-relationships", f: "A tangent-chord angle is half its arc, like an inscribed angle." }, { v: 180 - a / 2, m: "angle-relationships", f: "That is the supplementary angle on the other side of the tangent." }, { v: a * 2, m: "angle-relationships", f: "The angle is half the arc, not double." }],
      };
    }
    case "secant-secant": {
      let n: number, f: number;
      do {
        n = rng.int(30, 100);
        f = rng.int(n + 20, 230);
      } while ((n + f) % 2 !== 0 || 360 - n - f < 40);
      const th = (f - n) / 2;
      return {
        kind, fp: { rot, n, f }, angle: th, askName: "m\\angle P",
        prompt: `Secants $\\overline{PAB}$ and $\\overline{PCD}$ meet at $P$ outside the circle. The near arc $AC$ measures $${n}^\\circ$ and the far arc $BD$ measures $${f}^\\circ$. Find $m\\angle P$.`,
        rule: "The vertex is OUTSIDE the circle, so the angle is half the DIFFERENCE of the far and near arcs.", formula: "m\\angle P = \\tfrac12\\left(m\\widehat{BD} - m\\widehat{AC}\\right)", calc: `\\tfrac12(${f} - ${n}) = ${th}`,
        wrong: [
          { v: (f + n) / 2, m: "angle-relationships", f: "A vertex OUTSIDE the circle uses the difference, not the sum." },
          { v: f - n, m: "angle-relationships", f: "You forgot to halve the difference." },
          { v: f / 2 - n, m: "angle-relationships", f: "Halve the whole difference $f - n$, not just the far arc." },
        ],
      };
    }
    case "tangent-secant": {
      let n: number, f: number;
      do {
        n = rng.int(30, 100);
        f = rng.int(n + 20, 230);
      } while ((f - n) % 2 !== 0 || 360 - n - f < 30);
      const th = (f - n) / 2;
      return {
        kind, fp: { rot, n, f }, angle: th, askName: "m\\angle P",
        prompt: `Tangent $\\overline{PT}$ and secant $\\overline{PCD}$ meet at $P$ outside the circle. The near arc $TC$ measures $${n}^\\circ$ and the far arc $TD$ measures $${f}^\\circ$. Find $m\\angle P$.`,
        rule: "The vertex is OUTSIDE the circle (tangent and secant), so the angle is half the DIFFERENCE of the far and near arcs.", formula: "m\\angle P = \\tfrac12\\left(m\\widehat{TD} - m\\widehat{TC}\\right)", calc: `\\tfrac12(${f} - ${n}) = ${th}`,
        wrong: [
          { v: (f + n) / 2, m: "angle-relationships", f: "A vertex OUTSIDE the circle uses the difference, not the sum." },
          { v: f - n, m: "angle-relationships", f: "You forgot to halve the difference." },
          { v: f / 2, m: "angle-relationships", f: "Subtract the near arc before halving." },
        ],
      };
    }
    default: {
      const m = 2 * rng.int(20, 70);
      const th = (360 - m - m) / 2;
      return {
        kind: "tangent-tangent", fp: { rot, m }, angle: th, askName: "m\\angle P",
        prompt: `Tangents $\\overline{PA}$ and $\\overline{PB}$ are drawn from $P$ to a circle. The minor arc $AB$ measures $${m}^\\circ$. Find $m\\angle P$.`,
        rule: "Two tangents meet outside the circle, so the angle is half (major arc $-$ minor arc). The major arc is $360^\\circ$ minus the minor arc.", formula: "m\\angle P = \\tfrac12\\left(m\\widehat{\\text{major}} - m\\widehat{\\text{minor}}\\right)", calc: `\\tfrac12(${360 - m} - ${m}) = ${th}`,
        wrong: [
          { v: m / 2, m: "angle-relationships", f: "That halves only the minor arc. Use major minus minor." },
          { v: (360 - m) / 2, m: "angle-relationships", f: "Subtract the minor arc from the major arc before halving." },
          { v: (360 - m + m) / 2, m: "angle-relationships", f: "Subtract, do not add: the vertex is outside the circle." },
          { v: (m - (360 - m)) / 2 + 0, m: "angle-relationships", f: "Major minus minor, so the result is positive." },
        ],
      };
    }
  }
}

function measuredOf(kind: ACase, fp: FigParams): number {
  return angleFigure(kind, fp).measured;
}

export const angleFromArcs: QuestionTemplate = {
  id: "u5.angles-in-circles.from-arcs",
  skillId: "u5.angles-in-circles",
  title: "Angle formed by chords, secants and tangents",
  difficulties: [1, 2, 3],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const kinds: ACase[] =
      difficulty === 1 ? ["inscribed", "tangent-chord", "inside"] : ["inside", "secant-secant", "tangent-secant", "tangent-tangent", "tangent-chord"];
    const kind = rng.pick(kinds);
    const reverse = difficulty === 3 && (kind === "inside" || kind === "secant-secant" || kind === "tangent-secant");
    const s = setupCase(rng, kind);
    const { els } = angleFigure(kind, reverse ? { ...s.fp, labels: kind === "inside" ? { c: "?" } : { f: "?" } } : s.fp);
    const fig = fitGeo(els, { caption: ARC_NOTE[kind] });
    if (!reverse) {
      return {
        diagram: fig,
        prompt: s.prompt,
        answer: { kind: "numeric", value: s.angle, display: `${s.angle}^\\circ` },
        answerDisplay: `${s.askName} = ${s.angle}^\\circ`,
        inputHint: "Enter degrees",
        hints: ["Where is the vertex: inside the circle, on it, or outside it?", s.rule, `Use $${s.formula}$.`],
        solution: [
          { text: s.rule },
          { text: "Write the formula for this case.", math: s.formula },
          { text: "Substitute the arc measures and compute.", math: `${s.askName} = ${s.calc}^\\circ` },
        ],
        distractors: numDistractors(s.angle, s.wrong.map((w) => ({ v: w.v, m: w.m, f: w.f }))),
        misconceptions: ["angle-relationships"],
        params: { kind, fp: s.fp, mode: "forward" },
      };
    }
    // reverse: angle given, find the unknown arc
    const th = s.angle;
    let unknown: number, given: number, prompt: string, solutionMath: string, formulaStr: string;
    if (kind === "inside") {
      unknown = s.fp.c!;
      given = s.fp.a!;
      prompt = `Chords $\\overline{AC}$ and $\\overline{BD}$ intersect at $E$ inside the circle. $m\\angle AEB = ${th}^\\circ$ and $m\\widehat{AB} = ${given}^\\circ$. Find $m\\widehat{CD}$.`;
      formulaStr = `${th} = \\tfrac12(${given} + m\\widehat{CD})`;
      solutionMath = `m\\widehat{CD} = 2(${th}) - ${given} = ${unknown}`;
    } else {
      unknown = s.fp.f!;
      given = s.fp.n!;
      const secant = kind === "secant-secant";
      prompt = secant
        ? `Secants $\\overline{PAB}$ and $\\overline{PCD}$ meet at $P$ outside the circle. $m\\angle P = ${th}^\\circ$ and the near arc $AC$ measures $${given}^\\circ$. Find the far arc $BD$.`
        : `Tangent $\\overline{PT}$ and secant $\\overline{PCD}$ meet at $P$ outside the circle. $m\\angle P = ${th}^\\circ$ and the near arc $TC$ measures $${given}^\\circ$. Find the far arc $TD$.`;
      formulaStr = `${th} = \\tfrac12(\\text{far} - ${given})`;
      solutionMath = `\\text{far} = 2(${th}) + ${given} = ${unknown}`;
    }
    return {
      diagram: fig,
      prompt,
      answer: { kind: "numeric", value: unknown, display: `${unknown}^\\circ` },
      answerDisplay: `${unknown}^\\circ`,
      inputHint: "Enter degrees",
      hints: ["Pick the theorem from the vertex location, then write the formula with the unknown arc.", s.rule, `Multiply both sides by 2 before moving the known arc: $${formulaStr}$.`],
      solution: [
        { text: s.rule },
        { text: "Set up the equation with the unknown arc.", math: formulaStr },
        { text: "Solve for the arc.", math: solutionMath },
      ],
      distractors: numDistractors(unknown, [
        { v: th * 2, m: "angle-relationships", f: "Double the angle, then add or subtract the known arc." },
        { v: kind === "inside" ? th - given : th + given, m: "angle-relationships", f: "Multiply by 2 first: the formula has a $\\tfrac12$ in front of the whole sum or difference." },
        { v: kind === "inside" ? 2 * th + given : 2 * th - given, m: "angle-relationships", f: kind === "inside" ? "Inside the circle the arcs ADD, so subtract the known arc." : "Outside the circle the arcs are SUBTRACTED: far = 2 angle + near." },
      ]),
      misconceptions: ["angle-relationships"],
      params: { kind, fp: s.fp, mode: "reverse", th, unknown },
    };
  },
  verify(q) {
    const p = q.params as { kind: ACase; fp: FigParams; mode: string; th?: number; unknown?: number };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const measured = measuredOf(p.kind, p.fp);
    if (p.mode === "forward") return Math.abs(measured - q.answer.value) < 1e-6 ? [] : [`figure angle ${measured} != ${q.answer.value}`];
    return Math.abs(measured - (p.th as number)) < 1e-6 ? [] : [`figure angle ${measured} != stated ${p.th}`];
  },
};

export const angleAlgebra: QuestionTemplate = {
  id: "u5.angles-in-circles.algebra",
  skillId: "u5.angles-in-circles",
  title: "Angles in circles with algebra and two steps",
  difficulties: [3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const rot = rng.int(0, 359);
    if (difficulty === 3) {
      for (;;) {
        const x = rng.int(3, 14), a1 = rng.int(1, 6), a2 = rng.int(1, 6);
        const b1 = rng.int(-10, 20), b2 = rng.int(-10, 20);
        const A1 = a1 * x + b1, A2 = a2 * x + b2;
        if (b1 === 0 || b2 === 0 || A1 < 20 || A2 < 20 || A1 + A2 > 280 || (A1 + A2) % 2 !== 0 || a1 === a2) continue;
        const th = (A1 + A2) / 2;
        const { els } = angleFigure("inside", { rot, a: A1, c: A2, labels: { a: `(${lin(a1, b1)})°`, c: `(${lin(a2, b2)})°` } });
        return {
          diagram: fitGeo(els, { caption: "Not drawn to scale." }),
          prompt: `Chords $\\overline{AC}$ and $\\overline{BD}$ intersect at $E$ inside a circle. $m\\widehat{AB} = (${lin(a1, b1)})^\\circ$, $m\\widehat{CD} = (${lin(a2, b2)})^\\circ$ and $m\\angle AEB = ${th}^\\circ$. Find $m\\widehat{AB}$.`,
          answer: { kind: "numeric", value: A1, display: `${A1}^\\circ` },
          answerDisplay: `m\\widehat{AB} = ${A1}^\\circ`,
          inputHint: "Enter degrees",
          hints: ["The vertex is inside the circle, so the angle is half the sum of the two arcs.", `Write $${th} = \\tfrac12\\big((${lin(a1, b1)}) + (${lin(a2, b2)})\\big)$ and solve for $x$.`, `Then substitute $x = ${x}$ into the expression for arc $AB$ (the question asks for the arc, not $x$).`],
          solution: [
            { text: "Chord-chord angle $=$ half the sum of the intercepted arcs.", math: `${th} = \\tfrac12\\big((${lin(a1, b1)}) + (${lin(a2, b2)})\\big)` },
            { text: "Multiply by 2 and combine like terms.", math: `${2 * th} = ${lin(a1 + a2, b1 + b2)} \\Rightarrow x = ${x}` },
            { text: "Evaluate arc $AB$.", math: `m\\widehat{AB} = ${evalLin(a1, x, b1)} = ${A1}^\\circ` },
          ],
          distractors: numDistractors(A1, [
            { v: x, m: "concept-misread", f: "That is $x$. Substitute it into the arc expression." },
            { v: A2, m: "concept-misread", f: "That is arc $CD$." },
            { v: (a1 * x + b1) / 2, m: "angle-relationships", f: "Arcs are not halved; only the SUM is halved to give the angle." },
          ]),
          misconceptions: ["angle-relationships", "concept-misread"],
          params: { mode: "inside-alg", x, a1, b1, a2, b2, th, A1, A2, rot },
        };
      }
    }
    if (difficulty === 4) {
      for (;;) {
        const x = rng.int(3, 14), a = rng.int(2, 8), b = rng.int(-12, 20);
        const far = a * x + b;
        const n = 2 * rng.int(12, 45);
        if (b === 0 || far <= n + 20 || far > 230 || 360 - n - far < 30 || (far - n) % 2 !== 0) continue;
        const th = (far - n) / 2;
        const kind: ACase = rng.chance(0.5) ? "secant-secant" : "tangent-secant";
        const { els } = angleFigure(kind, { rot, n, f: far, labels: { f: `(${lin(a, b)})°`, n: `${n}°` } });
        const prompt = kind === "secant-secant"
          ? `Secants $\\overline{PAB}$ and $\\overline{PCD}$ meet at $P$ outside a circle. The near arc $AC$ measures $${n}^\\circ$, the far arc $BD$ measures $(${lin(a, b)})^\\circ$ and $m\\angle P = ${th}^\\circ$. Find $m\\widehat{BD}$.`
          : `Tangent $\\overline{PT}$ and secant $\\overline{PCD}$ meet at $P$ outside a circle. The near arc $TC$ measures $${n}^\\circ$, the far arc $TD$ measures $(${lin(a, b)})^\\circ$ and $m\\angle P = ${th}^\\circ$. Find $m\\widehat{TD}$.`;
        return {
          diagram: fitGeo(els, { caption: "Not drawn to scale." }),
          prompt,
          answer: { kind: "numeric", value: far, display: `${far}^\\circ` },
          answerDisplay: `${far}^\\circ`,
          inputHint: "Enter degrees",
          hints: ["The vertex is outside the circle, so use half the difference of the far and near arcs.", `Solve $${th} = \\tfrac12\\big((${lin(a, b)}) - ${n}\\big)$ for $x$. Keep the parentheses around the whole difference.`, `Then evaluate the far arc at $x = ${x}$.`],
          solution: [
            { text: "Outside angle $=$ half (far arc $-$ near arc).", math: `${th} = \\tfrac12\\big((${lin(a, b)}) - ${n}\\big)` },
            { text: "Multiply by 2 and solve.", math: `${2 * th} = ${lin(a, b - n)} \\Rightarrow x = ${x}` },
            { text: "Evaluate the far arc.", math: `${evalLin(a, x, b)} = ${far}^\\circ` },
          ],
          distractors: numDistractors(far, [
            { v: x, m: "concept-misread", f: "That is $x$. The question asks for the arc." },
            { v: 2 * th - n, m: "angle-relationships", f: "Far arc = $2\\theta + $ near arc (add the near arc back)." },
            { v: (a * x + b + n) / 1, m: "angle-relationships", f: "Check that you SUBTRACT the near arc for an outside angle." },
          ]),
          misconceptions: ["angle-relationships", "concept-misread"],
          params: { mode: "outside-alg", kind, x, a, b, n, far, th, rot },
        };
      }
    }
    // d5: two-step
    if (rng.chance(0.5)) {
      const inscr = rng.int(25, 75);
      const m = 2 * inscr;
      const ans = 180 - m;
      const { els } = angleFigure("tangent-tangent", { rot, m });
      const A3 = ang(rot + 180);
      els.push(dot("C", A3, O));
      els.push(seg(A3, ang(rot + m / 2)), seg(A3, ang(rot - m / 2)));
      return {
        diagram: fitGeo(els, { caption: "$\\overline{PA}$ and $\\overline{PB}$ are tangent. Not drawn to scale." }),
        prompt: `Tangents $\\overline{PA}$ and $\\overline{PB}$ touch a circle at $A$ and $B$. $C$ is a point on the major arc $AB$, and $m\\angle ACB = ${inscr}^\\circ$. Find $m\\angle P$.`,
        answer: { kind: "numeric", value: ans, display: `${ans}^\\circ` },
        answerDisplay: `m\\angle P = ${ans}^\\circ`,
        inputHint: "Enter degrees",
        hints: ["First use the inscribed angle $\\angle ACB$ to find the minor arc $AB$.", `Minor arc $AB = 2\\cdot ${inscr}^\\circ$; the major arc is $360^\\circ$ minus that.`, "Then use half (major $-$ minor) for the angle formed by two tangents."],
        solution: [
          { text: "$\\angle ACB$ is inscribed and intercepts the minor arc $AB$.", math: `m\\widehat{AB} = 2(${inscr}) = ${m}^\\circ` },
          { text: "The major arc is the rest of the circle.", math: `m\\widehat{\\text{major}} = 360 - ${m} = ${360 - m}^\\circ` },
          { text: "Two tangents: half the difference of the arcs.", math: `m\\angle P = \\tfrac12(${360 - m} - ${m}) = ${ans}^\\circ` },
        ],
        distractors: numDistractors(ans, [
          { v: inscr, m: "angle-relationships", f: "That is the inscribed angle you were given. Use it to find the arcs first." },
          { v: m, m: "angle-relationships", f: "That is the minor arc, not the angle at $P$." },
          { v: (360 - inscr - inscr) / 2, m: "angle-relationships", f: "Double the inscribed angle to get the arc before using the tangent-tangent formula." },
        ]),
        misconceptions: ["angle-relationships"],
        params: { mode: "tt-two-step", inscr, m, ans, rot },
      };
    }
    for (;;) {
      const th = rng.int(18, 50);
      const n = 2 * rng.int(15, 45);
      const f = 2 * th + n;
      if (f > 240 || 360 - n - f < 30) continue;
      const { els } = angleFigure("tangent-secant", { rot, n, f, labels: { n: "n°", f: `${f}°` } });
      const ans = n / 2;
      return {
        diagram: fitGeo(els, { caption: "Not drawn to scale." }),
        prompt: `Tangent $\\overline{PT}$ and secant $\\overline{PCD}$ meet at $P$. The far arc $TD$ measures $${f}^\\circ$ and $m\\angle P = ${th}^\\circ$. Find the measure of the inscribed angle $\\angle TDC$, which intercepts the near arc $TC$.`,
        answer: { kind: "numeric", value: ans, display: `${ans}^\\circ` },
        answerDisplay: `m\\angle TDC = ${ans}^\\circ`,
        inputHint: "Enter degrees",
        hints: ["First find the near arc $TC$ from the angle at $P$.", `Solve $${th} = \\tfrac12(${f} - n)$ for $n$.`, "The inscribed angle $\\angle TDC$ is half of arc $TC$."],
        solution: [
          { text: "Tangent-secant angle: half the difference of the arcs.", math: `${th} = \\tfrac12(${f} - n)` },
          { text: "Solve for the near arc.", math: `${2 * th} = ${f} - n \\Rightarrow n = ${n}^\\circ` },
          { text: "$\\angle TDC$ is inscribed on arc $TC$, so it is half of it.", math: `m\\angle TDC = \\tfrac12(${n}) = ${ans}^\\circ` },
        ],
        distractors: numDistractors(ans, [
          { v: n, m: "angle-relationships", f: "That is the near arc. The inscribed angle is half of it." },
          { v: th, m: "concept-misread", f: "That is $\\angle P$, which was given." },
          { v: f - th, m: "arithmetic", f: "Find the near arc first with $2\\theta = \\text{far} - \\text{near}$." },
        ]),
        misconceptions: ["angle-relationships"],
        params: { mode: "ts-two-step", th, n, f, ans, rot },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    switch (p.mode) {
      case "inside-alg": {
        const x = p.x as number;
        const A1 = (p.a1 as number) * x + (p.b1 as number), A2 = (p.a2 as number) * x + (p.b2 as number);
        const meas = measuredOf("inside", { rot: p.rot as number, a: A1, c: A2 });
        return Math.abs(meas - (p.th as number)) < 1e-6 && A1 === v ? [] : ["inside-alg mismatch"];
      }
      case "outside-alg": {
        const far = (p.a as number) * (p.x as number) + (p.b as number);
        const meas = measuredOf(p.kind as ACase, { rot: p.rot as number, n: p.n as number, f: far });
        return Math.abs(meas - (p.th as number)) < 1e-6 && far === v ? [] : ["outside-alg mismatch"];
      }
      case "tt-two-step": {
        const meas = measuredOf("tangent-tangent", { rot: p.rot as number, m: p.m as number });
        return Math.abs(meas - v) < 1e-6 ? [] : ["tt mismatch"];
      }
      default: {
        const meas = measuredOf("tangent-secant", { rot: p.rot as number, n: p.n as number, f: p.f as number });
        return Math.abs(meas - (p.th as number)) < 1e-6 && (p.n as number) / 2 === v ? [] : ["ts mismatch"];
      }
    }
  },
};

const FORMULAS = {
  sum: "$\\tfrac12(\\text{arc}_1 + \\text{arc}_2)$",
  diff: "$\\tfrac12(\\text{far arc} - \\text{near arc})$",
  half: "$\\tfrac12(\\text{intercepted arc})$",
  full: "$\\text{intercepted arc}$ (no halving)",
} as const;

export const chooseTheorem: QuestionTemplate = {
  id: "u5.angles-in-circles.choose-theorem",
  skillId: "u5.angles-in-circles",
  title: "Which angle-arc theorem applies",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "geometry"],
  calculator: "none",
  seconds: 45,
  generate({ rng }) {
    const kind = rng.pick(["inside", "inscribed", "tangent-chord", "secant-secant", "tangent-secant", "tangent-tangent"] as const);
    const s = setupCase(rng, kind);
    const { els, vertexName } = angleFigure(kind, s.fp);
    const key = kind === "inside" ? "sum" : kind === "inscribed" || kind === "tangent-chord" ? "half" : "diff";
    const where = kind === "inside" ? "inside the circle" : kind === "inscribed" || kind === "tangent-chord" ? "on the circle" : "outside the circle";
    const fb = (k: string) =>
      k === "sum" ? "Adding the arcs is for a vertex INSIDE the circle." : k === "diff" ? "Subtracting is for a vertex OUTSIDE the circle." : k === "half" ? "Half of ONE arc is for a vertex ON the circle." : "Equal to the arc is only for a central angle (vertex at the center).";
    const asked = kind === "tangent-chord" ? "$\\angle STC$" : kind === "inscribed" ? "$\\angle ABC$" : kind === "inside" ? "$\\angle AEB$" : kind === "tangent-tangent" ? "the angle at $P$ between the two tangents" : "$\\angle P$";
    return {
      diagram: fitGeo(els, { caption: ARC_NOTE[kind] }),
      prompt: `In the figure, the vertex of ${asked} is ${vertexName === "E" || vertexName === "B" || vertexName === "T" || vertexName === "P" ? "the labeled point " + "$" + vertexName + "$" : ""}. Which formula gives its measure in terms of the intercepted arcs?`,
      answer: {
        ...choiceSpec(rng, FORMULAS[key], (Object.keys(FORMULAS) as (keyof typeof FORMULAS)[]).filter((k) => k !== key).map((k) => ({ label: FORMULAS[k], misconception: "angle-relationships" as const, feedback: fb(k) })), { min: 4 }),
        display: FORMULAS[key],
      },
      answerDisplay: FORMULAS[key].replace(/\$/g, "").replace(/\\text\{intercepted arc\} \(no halving\)/, "\\text{intercepted arc}"),
      hints: ["Locate the vertex first: is it inside the circle, on the circle, or outside?", "Inside: half the sum. On the circle: half the arc. Outside: half the difference."],
      solution: [
        { text: `The vertex is ${where}.` },
        { text: key === "sum" ? "Inside the circle (two chords): the angle is half the SUM of the arc it intercepts and the arc its vertical angle intercepts." : key === "half" ? "On the circle: the angle is half its one intercepted arc." : "Outside the circle: the angle is half the DIFFERENCE of the far and near arcs." },
      ],
      misconceptions: ["angle-relationships"],
      params: { kind, key, fp: s.fp },
    };
  },
  verify(q) {
    const p = q.params as { kind: ACase; key: string };
    const want = p.kind === "inside" ? "sum" : p.kind === "inscribed" || p.kind === "tangent-chord" ? "half" : "diff";
    return want === p.key ? [] : ["wrong theorem key"];
  },
};

export const ANGLES = [angleFromArcs, angleAlgebra, chooseTheorem];
void text;
