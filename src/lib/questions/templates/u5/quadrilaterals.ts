/** u5.classify-quadrilaterals, u5.parallelogram-properties, u5.parallelogram-proofs templates. */
import type { ChoiceOption, GraphPoint, QuestionTemplate } from "../../types";
import type { Rng } from "@/lib/math/rng";
import { choiceSpec, co, lin, numDistractors, evalLin } from "./util";
import { fitGeo, seg, dot, text, type P } from "./geo";
import { letters } from "./util";
import { radicalTex } from "@/lib/math/tex";

/* ------------------------------------------------------------------ */
/* Exact classification of a quadrilateral from integer vertices        */
/* ------------------------------------------------------------------ */

export type QName = "square" | "rectangle" | "rhombus" | "parallelogram" | "kite" | "isosceles trapezoid" | "trapezoid" | "quadrilateral";

type V2 = [number, number];
const sub = (a: V2, b: V2): V2 => [a[0] - b[0], a[1] - b[1]];
const cross = (u: V2, v: V2) => u[0] * v[1] - u[1] * v[0];
const dotp = (u: V2, v: V2) => u[0] * v[0] + u[1] * v[1];
const len2 = (u: V2) => u[0] * u[0] + u[1] * u[1];

export function classify(q: V2[]): QName {
  const [A, B, C, D] = q as [V2, V2, V2, V2];
  const AB = sub(B, A), BC = sub(C, B), CD = sub(D, C), DA = sub(A, D);
  const p1 = cross(AB, CD) === 0;
  const p2 = cross(BC, DA) === 0;
  if (p1 && p2) {
    const eq = len2(AB) === len2(BC);
    const right = dotp(AB, BC) === 0;
    return eq && right ? "square" : eq ? "rhombus" : right ? "rectangle" : "parallelogram";
  }
  if (p1 || p2) {
    const legs = p1 ? [BC, DA] : [AB, CD];
    return len2(legs[0]!) === len2(legs[1]!) ? "isosceles trapezoid" : "trapezoid";
  }
  const kiteA = len2(AB) === len2(DA) && len2(BC) === len2(CD);
  const kiteB = len2(AB) === len2(BC) && len2(CD) === len2(DA);
  return kiteA || kiteB ? "kite" : "quadrilateral";
}

function isConvex(q: V2[]): boolean {
  let sign = 0;
  for (let i = 0; i < 4; i++) {
    const c = cross(sub(q[(i + 1) % 4]!, q[i]!), sub(q[(i + 2) % 4]!, q[(i + 1) % 4]!));
    if (c === 0) return false;
    if (sign === 0) sign = Math.sign(c);
    else if (Math.sign(c) !== sign) return false;
  }
  return true;
}

const NAME_TO_ALL: Record<QName, QName[]> = {
  square: ["quadrilateral" as QName, "parallelogram", "rectangle", "rhombus", "square"],
  rectangle: ["quadrilateral", "parallelogram", "rectangle"],
  rhombus: ["quadrilateral", "parallelogram", "rhombus"],
  parallelogram: ["quadrilateral", "parallelogram"],
  kite: ["quadrilateral", "kite"],
  "isosceles trapezoid": ["quadrilateral", "trapezoid", "isosceles trapezoid"],
  trapezoid: ["quadrilateral", "trapezoid"],
  quadrilateral: ["quadrilateral"],
};

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function buildShape(rng: Rng, want: QName, tilted: boolean): V2[] {
  for (let tries = 0; tries < 400; tries++) {
    let pts: V2[];
    const r = (lo: number, hi: number) => rng.int(lo, hi);
    switch (want) {
      case "parallelogram": {
        const u: V2 = [r(1, 4), r(-2, 2)], v: V2 = [r(-2, 2), r(1, 3)];
        pts = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
        break;
      }
      case "rectangle": {
        if (!tilted) {
          const w = r(2, 6), h = r(1, 4);
          pts = [[0, 0], [w, 0], [w, h], [0, h]];
        } else {
          const a = r(1, 2), b = r(1, 2), s = r(2, 3);
          const u: V2 = [a, b], v: V2 = [-b * s, a * s];
          pts = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
        }
        break;
      }
      case "rhombus": {
        if (!tilted) {
          const p = r(1, 4), q = r(1, 4);
          pts = [[p, 0], [0, q], [-p, 0], [0, -q]];
        } else {
          const a = r(1, 4), b = r(1, 4);
          const u: V2 = [a, b], v: V2 = [b, a];
          pts = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
        }
        break;
      }
      case "square": {
        const a = r(tilted ? 1 : 2, 4), b = tilted ? r(1, 3) : 0;
        const u: V2 = [a, b], v: V2 = [-b, a];
        pts = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
        break;
      }
      case "kite": {
        const a = r(2, 5), c = r(1, 3), b = r(1, 4);
        pts = [[0, a], [-b, 0], [0, -c], [b, 0]];
        break;
      }
      case "trapezoid": {
        const w = r(3, 7), h = r(2, 4), d = r(-2, 3), top = r(1, 4);
        pts = [[0, 0], [w, 0], [d + top, h], [d, h]];
        break;
      }
      case "isosceles trapezoid": {
        const p = r(2, 4), q = r(1, 3), h = r(2, 4);
        pts = [[-p, 0], [p, 0], [q, h], [-q, h]];
        break;
      }
      default: {
        pts = [0, 1, 2, 3].map(() => [r(-4, 4), r(-4, 4)] as V2);
      }
    }
    // random rigid transforms that keep integer vertices
    const swap = tilted || want === "kite" ? rng.chance(0.5) : false;
    if (swap) pts = pts.map((p) => [p[1], p[0]] as V2);
    if (rng.chance(0.5)) pts = pts.map((p) => [-p[0], p[1]] as V2);
    const tx = r(-3, 3), ty = r(-3, 3);
    pts = pts.map((p) => [p[0] + tx, p[1] + ty] as V2);
    if (pts.some((p) => Math.abs(p[0]) > 8 || Math.abs(p[1]) > 8)) continue;
    if (!isConvex(pts)) continue;
    if (classify(pts) !== want) continue;
    return pts;
  }
  throw new Error(`buildShape failed for ${want}`);
}

function coordDiagram(pts: V2[]) {
  const names = ["A", "B", "C", "D"];
  const lim = Math.max(6, ...pts.flatMap((p) => [Math.abs(p[0]) + 1, Math.abs(p[1]) + 1]));
  const L = Math.ceil(lim / 2) * 2;
  const points: GraphPoint[] = pts.map((p, i) => ({ x: p[0], y: p[1], label: names[i] }));
  return { type: "graph" as const, x: [-L, L] as [number, number], y: [-L, L] as [number, number], step: 1, curves: [{ kind: "polyline" as const, points: pts as [number, number][], closed: true, tone: "accent" as const }], points };
}

const ptStr = (p: V2) => `(${p[0]}, ${p[1]})`;

function whyNot(name: QName, pts: V2[]): string {
  const [A, B, C, D] = pts as [V2, V2, V2, V2];
  const AB = sub(B, A), BC = sub(C, B), CD = sub(D, C), DA = sub(A, D);
  const p1 = cross(AB, CD) === 0, p2 = cross(BC, DA) === 0;
  switch (name) {
    case "square":
      return `A square needs four congruent sides AND a right angle. Here $AB^2 = ${len2(AB)}$, $BC^2 = ${len2(BC)}$ and $AB\\cdot BC = ${dotp(AB, BC)}$.`;
    case "rhombus":
      return `A rhombus needs four congruent sides. Here $AB^2 = ${len2(AB)}$ but $BC^2 = ${len2(BC)}$.`;
    case "rectangle":
      return `A rectangle needs right angles. The dot product of $\\overrightarrow{AB}$ and $\\overrightarrow{BC}$ is $${dotp(AB, BC)}$, so the sides are not perpendicular.`;
    case "parallelogram":
      return p1 || p2 ? "Only ONE pair of opposite sides is parallel, so it is not a parallelogram." : "Neither pair of opposite sides is parallel (compare the slopes).";
    case "kite":
      return "A kite has two pairs of ADJACENT congruent sides and no parallel sides. Compare the four side lengths.";
    case "isosceles trapezoid":
      return "An isosceles trapezoid has exactly one pair of parallel sides and congruent legs. Check the slopes and the leg lengths.";
    case "trapezoid":
      return p1 && p2 ? "Both pairs of opposite sides are parallel, so it has two pairs, not exactly one." : "A trapezoid needs exactly one pair of parallel sides. Compare the slopes.";
    default:
      return "It has more structure than a plain quadrilateral, so a more precise name exists.";
  }
}

const POOLS: Record<number, QName[]> = {
  1: ["square", "rectangle", "kite", "trapezoid"],
  2: ["square", "rectangle", "rhombus", "parallelogram", "kite", "trapezoid"],
  3: ["rectangle", "rhombus", "parallelogram", "kite", "trapezoid", "isosceles trapezoid", "square"],
  4: ["rhombus", "parallelogram", "kite", "trapezoid", "isosceles trapezoid", "rectangle", "square"],
  5: ["rhombus", "parallelogram", "kite", "trapezoid", "isosceles trapezoid", "rectangle", "square", "quadrilateral"],
};

const CONFUSABLE: Record<QName, QName[]> = {
  square: ["rectangle", "rhombus", "parallelogram", "kite"],
  rectangle: ["square", "parallelogram", "rhombus", "trapezoid"],
  rhombus: ["square", "parallelogram", "kite", "rectangle"],
  parallelogram: ["rectangle", "rhombus", "trapezoid", "quadrilateral"],
  kite: ["rhombus", "quadrilateral", "parallelogram", "trapezoid"],
  trapezoid: ["isosceles trapezoid", "parallelogram", "quadrilateral", "kite"],
  "isosceles trapezoid": ["trapezoid", "parallelogram", "kite", "rectangle"],
  quadrilateral: ["trapezoid", "kite", "parallelogram", "isosceles trapezoid"],
};

export const classifyName: QuestionTemplate = {
  id: "u5.classify-quadrilaterals.name",
  skillId: "u5.classify-quadrilaterals",
  title: "Name a quadrilateral from coordinates",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["multiple-choice", "geometry"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const want = rng.pick(POOLS[difficulty]!);
    const pts = buildShape(rng, want, difficulty >= 3);
    const [A, B, C, D] = pts as [V2, V2, V2, V2];
    const AB = sub(B, A), BC = sub(C, B);
    const wrongs = CONFUSABLE[want].map((n) => ({ label: cap(n), misconception: "concept-misread" as const, feedback: whyNot(n, pts) }));
    const diag = difficulty <= 2 ? coordDiagram(pts) : undefined;
    return {
      diagram: diag,
      prompt: `Quadrilateral $ABCD$ has vertices $A${ptStr(A)}$, $B${ptStr(B)}$, $C${ptStr(C)}$ and $D${ptStr(D)}$. Which is the MOST PRECISE name for $ABCD$? (Use the definitions that a trapezoid has exactly one pair of parallel sides, and a kite has no opposite sides congruent.)`,
      answer: { ...choiceSpec(rng, cap(want), wrongs, { min: 4 }), display: cap(want) },
      answerDisplay: `\\text{${cap(want)}}`,
      hints: ["Compute the slopes of all four sides to find which are parallel.", "Compute the four side lengths with the distance formula (or compare squared lengths).", "Also check for right angles: perpendicular sides have slopes whose product is $-1$."],
      solution: [
        { text: "Find the side vectors and their slopes to see which sides are parallel.", math: `\\overrightarrow{AB} = (${AB[0]}, ${AB[1]}),\\quad \\overrightarrow{BC} = (${BC[0]}, ${BC[1]}),\\quad \\overrightarrow{CD} = (${D[0] - C[0]}, ${D[1] - C[1]}),\\quad \\overrightarrow{DA} = (${A[0] - D[0]}, ${A[1] - D[1]})` },
        { text: "Compare the squared side lengths.", math: `AB^2 = ${len2(AB)},\\ BC^2 = ${len2(BC)},\\ CD^2 = ${len2(sub(D, C))},\\ DA^2 = ${len2(sub(A, D))}` },
        { text: `Combine the evidence: the most precise name is **${want}**.` },
      ],
      misconceptions: ["concept-misread"],
      params: { pts, want },
    };
  },
  verify(q) {
    const p = q.params as { pts: V2[]; want: QName };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const label = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!.label.toLowerCase();
    return classify(p.pts) === p.want && label === p.want ? [] : ["classification mismatch"];
  },
};

export const classifyAll: QuestionTemplate = {
  id: "u5.classify-quadrilaterals.all-names",
  skillId: "u5.classify-quadrilaterals",
  title: "All names that apply",
  difficulties: [2, 3, 4],
  formats: ["multiple-select", "geometry"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const want = rng.pick(POOLS[difficulty + 1]!.filter((n) => n !== "quadrilateral"));
    const pts = buildShape(rng, want, difficulty >= 3);
    const [A, B, C, D] = pts as [V2, V2, V2, V2];
    const ALL: QName[] = ["quadrilateral", "parallelogram", "rectangle", "rhombus", "square", "kite", "trapezoid", "isosceles trapezoid"];
    const truth = NAME_TO_ALL[want];
    const options: ChoiceOption[] = rng.shuffle(ALL).map((n, i) => ({
      id: String.fromCharCode(97 + i),
      label: cap(n),
      misconception: truth.includes(n) ? undefined : ("concept-misread" as const),
      feedback: truth.includes(n) ? undefined : whyNot(n, pts),
    }));
    const correct = options.filter((o) => truth.includes(o.label.toLowerCase() as QName)).map((o) => o.id);
    return {
      diagram: coordDiagram(pts),
      prompt: `$ABCD$ has vertices $A${ptStr(A)}$, $B${ptStr(B)}$, $C${ptStr(C)}$ and $D${ptStr(D)}$. Select ALL the names that apply to $ABCD$. (A trapezoid has exactly one pair of parallel sides.)`,
      answer: { kind: "multi", options, correct },
      answerDisplay: truth.map((n) => `\\text{${cap(n)}}`).join(",\\ "),
      hints: ["Find which pairs of sides are parallel and which sides are congruent.", "Every figure here is a quadrilateral; special parallelograms keep all the properties of the larger family.", "A square is also a rectangle and a rhombus; a rhombus and a rectangle are also parallelograms."],
      solution: [
        { text: "Test slopes and distances to identify the most precise name.", math: `\\text{most precise: ${cap(want)}}` },
        { text: "Then list every larger family it belongs to (the relationship diagram: quadrilateral → parallelogram → rectangle or rhombus → square)." },
        { text: `All names that apply: ${truth.map(cap).join(", ")}.` },
      ],
      misconceptions: ["concept-misread"],
      params: { pts, want },
    };
  },
  verify(q) {
    const p = q.params as { pts: V2[]; want: QName };
    if (q.answer.kind !== "multi") return ["expected multi"];
    const names = q.answer.options.filter((o) => (q.answer as { correct: string[] }).correct.includes(o.id)).map((o) => o.label.toLowerCase()).sort();
    return classify(p.pts) === p.want && JSON.stringify(names) === JSON.stringify([...NAME_TO_ALL[p.want]].sort()) ? [] : ["names mismatch"];
  },
};

/* ---------- always / sometimes / never ---------- */

const ASN: { t: string; a: "Always" | "Sometimes" | "Never"; why: string }[] = [
  { t: "The diagonals of a parallelogram bisect each other.", a: "Always", why: "This is a property of every parallelogram." },
  { t: "The diagonals of a parallelogram are congruent.", a: "Sometimes", why: "True for rectangles, false for a typical parallelogram." },
  { t: "The diagonals of a rectangle are congruent.", a: "Always", why: "Every rectangle has congruent diagonals." },
  { t: "The diagonals of a rhombus are perpendicular.", a: "Always", why: "Every rhombus has perpendicular diagonals." },
  { t: "The diagonals of a kite are perpendicular.", a: "Always", why: "One diagonal is the perpendicular bisector of the other." },
  { t: "The diagonals of a rectangle are perpendicular.", a: "Sometimes", why: "Only when the rectangle is a square." },
  { t: "The diagonals of a trapezoid bisect each other.", a: "Never", why: "If they did, it would be a parallelogram, which has two pairs of parallel sides." },
  { t: "The diagonals of a rhombus are congruent.", a: "Sometimes", why: "Only when the rhombus is a square." },
  { t: "The diagonals of an isosceles trapezoid are congruent.", a: "Always", why: "Congruent legs force congruent diagonals." },
  { t: "The diagonals of a kite bisect each other.", a: "Never", why: "Only one diagonal is bisected; if both were, it would be a rhombus, which is not a kite here." },
  { t: "A square is a rhombus.", a: "Always", why: "A square has four congruent sides." },
  { t: "A rectangle is a square.", a: "Sometimes", why: "Only when all four sides are congruent." },
  { t: "A rhombus is a rectangle.", a: "Sometimes", why: "Only when the angles are right angles." },
  { t: "A trapezoid is a parallelogram.", a: "Never", why: "A trapezoid has exactly one pair of parallel sides." },
  { t: "A parallelogram has four right angles.", a: "Sometimes", why: "Only a rectangle (or square) does." },
  { t: "A kite has two pairs of opposite sides congruent.", a: "Never", why: "A kite has two pairs of ADJACENT congruent sides." },
  { t: "A square is a rectangle.", a: "Always", why: "A square has four right angles." },
  { t: "The diagonals of a square bisect the angles.", a: "Always", why: "A square is a rhombus, and rhombus diagonals bisect the angles." },
];

export const classifyASN: QuestionTemplate = {
  id: "u5.classify-quadrilaterals.always-sometimes-never",
  skillId: "u5.classify-quadrilaterals",
  title: "Always, sometimes or never",
  difficulties: [2, 3, 4],
  formats: ["matching"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const n = difficulty === 2 ? 3 : 4;
    // make sure at least two different answers appear
    let chosen = rng.sample(ASN, n);
    while (new Set(chosen.map((c) => c.a)).size < 2) chosen = rng.sample(ASN, n);
    const left: ChoiceOption[] = chosen.map((c, i) => ({ id: `s${i}`, label: c.t }));
    const right: ChoiceOption[] = ["Always", "Sometimes", "Never"].map((a) => ({ id: a.toLowerCase(), label: a }));
    const pairs = Object.fromEntries(chosen.map((c, i) => [`s${i}`, c.a.toLowerCase()]));
    return {
      prompt: `Decide whether each statement about ${[...new Set(chosen.flatMap((c) => (c.t.match(/\b(parallelogram|rectangle|rhombus|kite|trapezoid|square)\b/gi) ?? []).map((w) => w.toLowerCase())))].sort().join(", ")} is always, sometimes or never true. (Use: a trapezoid has exactly one pair of parallel sides; a kite has two pairs of adjacent congruent sides and no congruent opposite sides.)`,
      answer: { kind: "match", left, right, pairs },
      answerDisplay: chosen.map((c) => `\\text{${c.a}}`).join(",\\ "),
      hints: ["Picture the relationship diagram: a square is a special rectangle AND a special rhombus; both are parallelograms.", "\"Sometimes\" means it is true for some figures in the family but not all of them; test with a square and with a non-square."],
      solution: chosen.map((c) => ({ text: `**${c.a}.** ${c.t} ${c.why}` })),
      misconceptions: ["concept-misread"],
      params: { ids: chosen.map((c) => c.t) },
    };
  },
  verify(q) {
    const p = q.params as { ids: string[] };
    if (q.answer.kind !== "match") return ["expected match"];
    const bad = p.ids.filter((t, i) => (q.answer as { pairs: Record<string, string> }).pairs[`s${i}`] !== ASN.find((a) => a.t === t)!.a.toLowerCase());
    return bad.length ? ["asn mismatch"] : [];
  },
};

/* ------------------------------------------------------------------ */
/* Parallelogram properties                                            */
/* ------------------------------------------------------------------ */

const PA: P = [-1.2, 0.6], PB: P = [-0.6, -0.6], PC: P = [1.2, -0.6], PD: P = [0.6, 0.6];

function parFigure(names: string[], labels: { ab?: string; bc?: string; cd?: string; da?: string; ae?: string; ec?: string; be?: string; ed?: string; angA?: string; angB?: string; angC?: string }, diagonals = false, E?: string) {
  const [a, b, c, d] = names as [string, string, string, string];
  const els = [seg(PA, PB, { label: labels.ab }), seg(PB, PC, { label: labels.bc }), seg(PC, PD, { label: labels.cd }), seg(PD, PA, { label: labels.da }), dot(a, PA, [0, 0]), dot(b, PB, [0, 0]), dot(c, PC, [0, 0]), dot(d, PD, [0, 0])];
  if (diagonals) {
    const O: P = [0, 0];
    els.push(seg(PA, O, { label: labels.ae, dashed: true, tone: "accent" }), seg(O, PC, { label: labels.ec, dashed: true, tone: "accent" }), seg(PB, O, { label: labels.be, dashed: true, tone: "accent" }), seg(O, PD, { label: labels.ed, dashed: true, tone: "accent" }));
    els.push({ kind: "point", at: O, label: E ?? "E", labelOffset: [0.2, 1.2], tone: "accent" });
  }
  const fig = fitGeo(els, { caption: "Not drawn to scale." });
  const angleLabels = [labels.angA && text(labels.angA, [PA[0] + 0.45, PA[1] - 0.2]), labels.angB && text(labels.angB, [PB[0] + 0.45, PB[1] + 0.35]), labels.angC && text(labels.angC, [PC[0] - 0.4, PC[1] + 0.25])].filter(Boolean);
  void angleLabels;
  return fig;
}

function equalLinear(rng: Rng, xLo = 2, xHi = 10, LLo = 10, LHi = 40) {
  for (let i = 0; i < 500; i++) {
    const x = rng.int(xLo, xHi), L = rng.int(LLo, LHi), p = rng.int(1, 6), r = rng.int(1, 6);
    if (p === r) continue;
    const q = L - p * x, s = L - r * x;
    if (q === 0 || s === 0 || Math.abs(q) > 25 || Math.abs(s) > 25) continue;
    return { x, L, p, q, r, s };
  }
  throw new Error("equalLinear failed");
}

export const parSidesAngles: QuestionTemplate = {
  id: "u5.parallelogram-properties.sides-angles",
  skillId: "u5.parallelogram-properties",
  title: "Sides and angles of a parallelogram",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const nm = letters(rng, 4);
    const [a, b, c, d] = nm as [string, string, string, string];
    if (difficulty === 1) {
      const x = rng.int(2, 9), p = rng.int(2, 5), q = rng.int(-6, 9);
      if (q === 0) return this.generate({ rng, difficulty });
      const L = p * x + q;
      if (L < 3) return this.generate({ rng, difficulty });
      return {
        diagram: parFigure(nm, { ab: lin(p, q), cd: `${L}` }),
        prompt: `$${a}${b}${c}${d}$ is a parallelogram with $${a}${b} = ${lin(p, q)}$ and $${c}${d} = ${L}$. Find $x$.`,
        answer: { kind: "numeric", value: x, display: `${x}` },
        answerDisplay: `x = ${x}`,
        inputHint: "Enter a number",
        hints: ["Opposite sides of a parallelogram are congruent.", `$${a}${b}$ and $${c}${d}$ are opposite sides. Set them equal.`, `Solve $${lin(p, q)} = ${L}$.`],
        solution: [
          { text: "Opposite sides of a parallelogram are congruent.", math: `${a}${b} = ${c}${d}` },
          { text: "Substitute and solve.", math: `${lin(p, q)} = ${L} \\Rightarrow ${p}x = ${L - q} \\Rightarrow x = ${x}` },
        ],
        distractors: numDistractors(x, [
          { v: L, m: "concept-misread", f: "That is the side length, not $x$." },
          { v: (L + q) / p, m: "sign-error", f: "Subtract the constant from both sides (do not add it)." },
          { v: L - q, m: "arithmetic", f: "Divide by the coefficient of $x$ at the end." },
        ]),
        misconceptions: ["sign-error", "concept-misread"],
        params: { mode: "sides1", x, p, q, L },
      };
    }
    if (difficulty === 2) {
      const e = equalLinear(rng);
      return {
        diagram: parFigure(nm, { ab: lin(e.p, e.q), cd: lin(e.r, e.s) }),
        prompt: `In parallelogram $${a}${b}${c}${d}$, $${a}${b} = ${lin(e.p, e.q)}$ and $${c}${d} = ${lin(e.r, e.s)}$. Find $${a}${b}$.`,
        answer: { kind: "numeric", value: e.L, display: `${e.L}` },
        answerDisplay: `${a}${b} = ${e.L}`,
        inputHint: "Enter a number",
        hints: ["Opposite sides of a parallelogram are congruent: set the two expressions equal.", "Solve for $x$, then substitute back.", `The question asks for the length $${a}${b}$, not for $x$.`],
        solution: [
          { text: "Opposite sides are congruent.", math: `${lin(e.p, e.q)} = ${lin(e.r, e.s)}` },
          { text: "Solve for $x$.", math: `x = ${e.x}` },
          { text: `Evaluate $${a}${b}$.`, math: `${a}${b} = ${evalLin(e.p, e.x, e.q)} = ${e.L}` },
        ],
        distractors: numDistractors(e.L, [
          { v: e.x, m: "concept-misread", f: "That is $x$; substitute it to get the side length." },
          { v: 2 * e.L, m: "arithmetic", f: "Opposite sides are EQUAL; do not add them." },
          { v: e.p * e.x + e.q + e.r * e.x + e.s - e.L - 1, m: "arithmetic", f: "Check the substitution." },
        ]),
        misconceptions: ["concept-misread"],
        params: { mode: "sides2", ...e },
      };
    }
    if (difficulty === 3) {
      const consecutive = rng.chance(0.5);
      for (;;) {
        const x = rng.int(3, 14), p = rng.int(1, 6), r = rng.int(1, 6);
        const Aval = rng.int(50, 130);
        if (consecutive) {
          const q = Aval - p * x, s = 180 - Aval - r * x;
          if (q === 0 || s === 0 || Math.abs(q) > 50 || Math.abs(s) > 50) continue;
          return {
            diagram: parFigure(nm, {}),
            prompt: `In parallelogram $${a}${b}${c}${d}$, $m\\angle ${a} = (${lin(p, q)})^\\circ$ and $m\\angle ${b} = (${lin(r, s)})^\\circ$. Find $m\\angle ${b}$.`,
            answer: { kind: "numeric", value: 180 - Aval, display: `${180 - Aval}^\\circ` },
            answerDisplay: `m\\angle ${b} = ${180 - Aval}^\\circ`,
            inputHint: "Enter degrees",
            hints: [`$\\angle ${a}$ and $\\angle ${b}$ are consecutive angles (they share side $${a}${b}$).`, "Consecutive angles of a parallelogram are supplementary: they add to $180^\\circ$.", `Solve $(${lin(p, q)}) + (${lin(r, s)}) = 180$, then evaluate $\\angle ${b}$.`],
            solution: [
              { text: "Consecutive angles are supplementary (same-side interior angles of parallel sides).", math: `(${lin(p, q)}) + (${lin(r, s)}) = 180` },
              { text: "Solve for $x$.", math: `${lin(p + r, q + s)} = 180 \\Rightarrow x = ${x}` },
              { text: `Evaluate $\\angle ${b}$.`, math: `m\\angle ${b} = ${evalLin(r, x, s)} = ${180 - Aval}^\\circ` },
            ],
            distractors: numDistractors(180 - Aval, [
              { v: Aval, m: "angle-relationships", f: "That is $\\angle " + a + "$. The question asks for $\\angle " + b + "$." },
              { v: x, m: "concept-misread", f: "That is $x$, not an angle." },
              { v: 360 - Aval, m: "angle-relationships", f: "Consecutive angles sum to $180^\\circ$, not $360^\\circ$." },
            ]),
            misconceptions: ["angle-relationships", "concept-misread"],
            params: { mode: "consec", x, p, q, r, s, Aval },
          };
        }
        // opposite angles equal, ask the adjacent angle
        const q = Aval - p * x, s = Aval - r * x;
        if (p === r || q === 0 || s === 0 || Math.abs(q) > 50 || Math.abs(s) > 50) continue;
        return {
          diagram: parFigure(nm, {}),
          prompt: `In parallelogram $${a}${b}${c}${d}$, $m\\angle ${a} = (${lin(p, q)})^\\circ$ and $m\\angle ${c} = (${lin(r, s)})^\\circ$. Find $m\\angle ${b}$.`,
          answer: { kind: "numeric", value: 180 - Aval, display: `${180 - Aval}^\\circ` },
          answerDisplay: `m\\angle ${b} = ${180 - Aval}^\\circ`,
          inputHint: "Enter degrees",
          hints: [`$\\angle ${a}$ and $\\angle ${c}$ are opposite angles, so they are congruent.`, "Find $x$, then $m\\angle " + a + "$.", `$\\angle ${b}$ is consecutive to $\\angle ${a}$, so it is supplementary to it.`],
          solution: [
            { text: "Opposite angles are congruent.", math: `${lin(p, q)} = ${lin(r, s)} \\Rightarrow x = ${x}` },
            { text: `Find $m\\angle ${a}$.`, math: `m\\angle ${a} = ${evalLin(p, x, q)} = ${Aval}^\\circ` },
            { text: `$\\angle ${b}$ is consecutive to $\\angle ${a}$, so the two are supplementary.`, math: `m\\angle ${b} = 180 - ${Aval} = ${180 - Aval}^\\circ` },
          ],
          distractors: numDistractors(180 - Aval, [
            { v: Aval, m: "angle-relationships", f: `That is $\\angle ${a}$ (and $\\angle ${c}$). $\\angle ${b}$ is the other angle.` },
            { v: 360 - 2 * Aval, m: "angle-relationships", f: "Consecutive angles sum to $180^\\circ$; do not subtract from $360^\\circ$ then." },
            { v: x, m: "concept-misread", f: "That is $x$, not an angle." },
          ]),
          misconceptions: ["angle-relationships", "concept-misread"],
          params: { mode: "opp", x, p, q, r, s, Aval },
        };
      }
    }
    // d4: perimeter
    for (;;) {
      const e = equalLinear(rng, 2, 9, 8, 30);
      const u = rng.int(1, 4), v = rng.int(-5, 8);
      const BC = u * e.x + v;
      if (v === 0 || BC < 4) continue;
      const per = 2 * (e.L + BC);
      return {
        diagram: parFigure(nm, { ab: lin(e.p, e.q), cd: lin(e.r, e.s), bc: lin(u, v) }),
        prompt: `In parallelogram $${a}${b}${c}${d}$, $${a}${b} = ${lin(e.p, e.q)}$, $${c}${d} = ${lin(e.r, e.s)}$ and $${b}${c} = ${lin(u, v)}$. Find the perimeter of the parallelogram.`,
        answer: { kind: "numeric", value: per, display: `${per}` },
        answerDisplay: `${per}`,
        inputHint: "Enter a number",
        hints: [`Use the two opposite sides $${a}${b}$ and $${c}${d}$ to find $x$.`, "Then find all four side lengths: opposite sides are equal.", `Perimeter $= 2(${a}${b} + ${b}${c})$.`],
        solution: [
          { text: "Opposite sides are congruent.", math: `${lin(e.p, e.q)} = ${lin(e.r, e.s)} \\Rightarrow x = ${e.x}` },
          { text: "Evaluate two adjacent sides.", math: `${a}${b} = ${e.L},\\quad ${b}${c} = ${evalLin(u, e.x, v)} = ${BC}` },
          { text: "The other two sides repeat these lengths.", math: `P = 2(${e.L} + ${BC}) = ${per}` },
        ],
        distractors: numDistractors(per, [
          { v: e.L + BC, m: "arithmetic", f: "That is half the perimeter; all four sides count." },
          { v: 4 * e.L, m: "concept-misread", f: "Adjacent sides are not equal in a general parallelogram." },
          { v: 2 * (e.x + BC), m: "concept-misread", f: "Substitute $x$ into $" + a + b + "$ first." },
        ]),
        misconceptions: ["concept-misread", "arithmetic"],
        params: { mode: "perimeter", ...e, u, v, BC, per },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    switch (p.mode) {
      case "sides1":
        return (p.p as number) * v + (p.q as number) === p.L ? [] : ["sides1 mismatch"];
      case "sides2": {
        const x = p.x as number;
        return (p.p as number) * x + (p.q as number) === (p.r as number) * x + (p.s as number) && v === (p.p as number) * x + (p.q as number) ? [] : ["sides2 mismatch"];
      }
      case "consec": {
        const x = p.x as number;
        const A = (p.p as number) * x + (p.q as number), B = (p.r as number) * x + (p.s as number);
        return A + B === 180 && B === v ? [] : ["consec mismatch"];
      }
      case "opp": {
        const x = p.x as number;
        const A = (p.p as number) * x + (p.q as number), C = (p.r as number) * x + (p.s as number);
        return A === C && 180 - A === v ? [] : ["opp mismatch"];
      }
      default: {
        const x = p.x as number;
        const ab = (p.p as number) * x + (p.q as number), cd = (p.r as number) * x + (p.s as number), bc = (p.u as number) * x + (p.v as number);
        return ab === cd && 2 * (ab + bc) === v ? [] : ["perimeter mismatch"];
      }
    }
  },
};

export const parDiagonals: QuestionTemplate = {
  id: "u5.parallelogram-properties.diagonals",
  skillId: "u5.parallelogram-properties",
  title: "Diagonals of a parallelogram",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const nm = letters(rng, 5);
    const [a, b, c, d, e] = nm as [string, string, string, string, string];
    if (difficulty <= 3) {
      const t = equalLinear(rng, 2, 9, 6, 24);
      const ans = difficulty === 2 ? t.L : 2 * t.L;
      return {
        diagram: parFigure([a, b, c, d], { ae: lin(t.p, t.q), ec: lin(t.r, t.s) }, true, e),
        prompt: `The diagonals of parallelogram $${a}${b}${c}${d}$ intersect at $${e}$. $${a}${e} = ${lin(t.p, t.q)}$ and $${e}${c} = ${lin(t.r, t.s)}$. Find ${difficulty === 2 ? `$${a}${e}$` : `the length of diagonal $${a}${c}$`}.`,
        answer: { kind: "numeric", value: ans, display: `${ans}` },
        answerDisplay: difficulty === 2 ? `${a}${e} = ${ans}` : `${a}${c} = ${ans}`,
        inputHint: "Enter a number",
        hints: ["The diagonals of a parallelogram bisect each other, so $" + `${a}${e} = ${e}${c}$.`, "Set the two expressions equal and solve for $x$.", difficulty === 2 ? `Substitute $x = ${t.x}$ into $${a}${e}$.` : `Each half is $${t.L}$, so the whole diagonal is twice that.`],
        solution: [
          { text: "The diagonals bisect each other.", math: `${a}${e} = ${e}${c}` },
          { text: "Solve.", math: `${lin(t.p, t.q)} = ${lin(t.r, t.s)} \\Rightarrow x = ${t.x}` },
          { text: `Evaluate $${a}${e}$.`, math: `${a}${e} = ${evalLin(t.p, t.x, t.q)} = ${t.L}` },
          ...(difficulty === 3 ? [{ text: "The whole diagonal is both halves.", math: `${a}${c} = 2(${t.L}) = ${2 * t.L}` }] : []),
        ],
        distractors: numDistractors(ans, [
          { v: t.x, m: "concept-misread", f: "That is $x$, not a length." },
          { v: difficulty === 2 ? 2 * t.L : t.L, m: "concept-misread", f: difficulty === 2 ? "That is the whole diagonal; the question asks for one half." : "That is only half the diagonal. Double it." },
          { v: t.p * t.x + t.q + (t.r * t.x + t.s) + 1, m: "arithmetic", f: "Check your substitution." },
        ]),
        misconceptions: ["concept-misread"],
        params: { mode: "single", ...t, difficulty },
      };
    }
    // system: AE = x + k, EC = y; BE = p y + b0, ED = q x
    for (let tries = 0; tries < 1000; tries++) {
      const x = rng.int(2, 9), y = rng.int(3, 12);
      const k = y - x;
      const p = rng.int(2, 4), qq = rng.int(1, 5);
      if (k === 0 || p === qq) continue;
      const b0 = qq * x - p * y;
      if (b0 === 0 || Math.abs(b0) > 25) continue;
      const askAC = difficulty === 4;
      const ans = askAC ? 2 * y : 2 * qq * x;
      const labels = { ae: `x ${k < 0 ? "-" : "+"} ${Math.abs(k)}`, ec: "y", be: lin(p, b0, "y"), ed: `${co(qq)}x` };
      return {
        diagram: parFigure([a, b, c, d], labels, true, e),
        prompt: `The diagonals of parallelogram $${a}${b}${c}${d}$ intersect at $${e}$. $${a}${e} = x ${k < 0 ? "-" : "+"} ${Math.abs(k)}$, $${e}${c} = y$, $${b}${e} = ${lin(p, b0, "y")}$ and $${e}${d} = ${co(qq)}x$. Find the length of diagonal $${askAC ? `${a}${c}` : `${b}${d}`}$.`,
        answer: { kind: "numeric", value: ans, display: `${ans}` },
        answerDisplay: `${askAC ? `${a}${c}` : `${b}${d}`} = ${ans}`,
        inputHint: "Enter a number",
        hints: ["The diagonals bisect each other: $" + `${a}${e} = ${e}${c}$ and $${b}${e} = ${e}${d}$.`, "Write one equation for each diagonal; you get a system in $x$ and $y$.", "Substitute the first equation into the second, then double the half-diagonal."],
        solution: [
          { text: "Each diagonal is bisected by the other.", math: `x ${k < 0 ? "-" : "+"} ${Math.abs(k)} = y,\\qquad ${lin(p, b0, "y")} = ${co(qq)}x` },
          { text: "Substitute $y$ from the first equation into the second and solve.", math: `x = ${x},\\quad y = ${y}` },
          { text: askAC ? `Half of $${a}${c}$ is $${e}${c} = y = ${y}$.` : `Half of $${b}${d}$ is $${e}${d} = ${co(qq)}x = ${qq * x}$.`, math: askAC ? `${a}${c} = 2(${y}) = ${ans}` : `${b}${d} = 2(${qq * x}) = ${ans}` },
        ],
        distractors: numDistractors(ans, [
          { v: askAC ? y : qq * x, m: "concept-misread", f: "That is only half the diagonal." },
          { v: x + y, m: "concept-misread", f: "Use the lengths, not just $x$ and $y$." },
          { v: askAC ? 2 * qq * x : 2 * y, m: "concept-misread", f: "That is the OTHER diagonal." },
        ]),
        misconceptions: ["concept-misread"],
        params: { mode: "system", x, y, k, p, qq, b0, askAC, ans },
      };
    }
    throw new Error("parDiagonals: no system");
  },
  verify(q) {
    const p = q.params as Record<string, number | boolean | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    if (p.mode === "single") {
      const x = p.x as number;
      const ae = (p.p as number) * x + (p.q as number), ec = (p.r as number) * x + (p.s as number);
      return ae === ec && v === (p.difficulty === 2 ? ae : 2 * ae) ? [] : ["single mismatch"];
    }
    const x = p.x as number, y = p.y as number;
    const AE = x + (p.k as number), EC = y, BE = (p.p as number) * y + (p.b0 as number), ED = (p.qq as number) * x;
    return AE === EC && BE === ED && v === (p.askAC ? 2 * EC : 2 * ED) ? [] : ["system mismatch"];
  },
};

/* ---------- properties truth table ---------- */

type Shape = "parallelogram" | "rectangle" | "rhombus" | "square";
const PROPS: { t: string; v: Record<Shape, boolean>; why: string }[] = [
  { t: "Opposite sides are congruent.", v: { parallelogram: true, rectangle: true, rhombus: true, square: true }, why: "" },
  { t: "Opposite angles are congruent.", v: { parallelogram: true, rectangle: true, rhombus: true, square: true }, why: "" },
  { t: "Consecutive angles are supplementary.", v: { parallelogram: true, rectangle: true, rhombus: true, square: true }, why: "" },
  { t: "The diagonals bisect each other.", v: { parallelogram: true, rectangle: true, rhombus: true, square: true }, why: "" },
  { t: "Both pairs of opposite sides are parallel.", v: { parallelogram: true, rectangle: true, rhombus: true, square: true }, why: "" },
  { t: "The diagonals are congruent.", v: { parallelogram: false, rectangle: true, rhombus: false, square: true }, why: "Only rectangles (and squares) have congruent diagonals." },
  { t: "The diagonals are perpendicular.", v: { parallelogram: false, rectangle: false, rhombus: true, square: true }, why: "Only rhombi (and squares) have perpendicular diagonals." },
  { t: "All four sides are congruent.", v: { parallelogram: false, rectangle: false, rhombus: true, square: true }, why: "A general parallelogram or rectangle has unequal adjacent sides." },
  { t: "All four angles are right angles.", v: { parallelogram: false, rectangle: true, rhombus: false, square: true }, why: "Only rectangles (and squares) have four right angles." },
  { t: "The diagonals bisect the angles of the figure.", v: { parallelogram: false, rectangle: false, rhombus: true, square: true }, why: "Only rhombi (and squares) have diagonals that bisect the angles." },
  { t: "Consecutive angles are congruent.", v: { parallelogram: false, rectangle: true, rhombus: false, square: true }, why: "Consecutive angles are supplementary; they are equal only when all angles are right angles." },
];

export const parTrueStatements: QuestionTemplate = {
  id: "u5.parallelogram-properties.true-statements",
  skillId: "u5.parallelogram-properties",
  title: "Which properties always hold",
  difficulties: [1, 2, 3],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    const shape: Shape = difficulty === 1 ? "parallelogram" : rng.pick(difficulty === 2 ? (["rectangle", "rhombus"] as const) : (["rectangle", "rhombus", "parallelogram"] as const));
    const nm = letters(rng, 4).join("");
    for (;;) {
      const trues = PROPS.filter((p) => p.v[shape]);
      const falses = PROPS.filter((p) => !p.v[shape]);
      const nt = rng.int(2, 3);
      const nf = difficulty === 1 ? 3 : rng.int(2, 3);
      if (trues.length < nt || falses.length < nf) continue;
      const chosen = [...rng.sample(trues, nt), ...rng.sample(falses, nf)];
      const options: ChoiceOption[] = rng.shuffle(chosen).map((p, i) => ({
        id: String.fromCharCode(97 + i),
        label: p.t,
        misconception: p.v[shape] ? undefined : ("concept-misread" as const),
        feedback: p.v[shape] ? undefined : `Not for every ${shape}. ${p.why}`,
      }));
      const correct = options.filter((o) => chosen.find((p) => p.t === o.label)!.v[shape]).map((o) => o.id);
      return {
        prompt: `$${nm}$ is a ${shape}. Select ALL the statements that must be true for every ${shape} $${nm}$.`,
        answer: { kind: "multi", options, correct },
        answerDisplay: chosen.filter((p) => p.v[shape]).map((p) => `\\text{${p.t.replace(/\.$/, "")}}`).join(";\\ "),
        hints: [`Think about what makes a ${shape} special, and test each statement with a figure that is NOT more special than a ${shape}.`, "For a general parallelogram only these always hold: opposite sides parallel and congruent, opposite angles congruent, consecutive angles supplementary, diagonals bisect each other."],
        solution: [
          { text: `Start from the properties of every parallelogram${shape === "parallelogram" ? "" : `, then add what is special about a ${shape}`}.` },
          ...chosen.map((p) => ({ text: `${p.v[shape] ? "True" : "Not always true"}: ${p.t}${p.v[shape] ? "" : " " + p.why}` })),
        ],
        misconceptions: ["concept-misread"],
        params: { shape, chosen: chosen.map((p) => p.t) },
      };
    }
  },
  verify(q) {
    const p = q.params as { shape: Shape; chosen: string[] };
    if (q.answer.kind !== "multi") return ["expected multi"];
    const want = p.chosen.filter((t) => PROPS.find((x) => x.t === t)!.v[p.shape]).sort();
    const got = q.answer.options.filter((o) => (q.answer as { correct: string[] }).correct.includes(o.id)).map((o) => o.label).sort();
    return JSON.stringify(want) === JSON.stringify(got) ? [] : ["truth mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* Proving parallelograms                                              */
/* ------------------------------------------------------------------ */

export const parConditions: QuestionTemplate = {
  id: "u5.parallelogram-proofs.conditions",
  skillId: "u5.parallelogram-proofs",
  title: "Which conditions prove a parallelogram",
  difficulties: [2, 3, 4],
  formats: ["multiple-select", "word-problem"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const [P0, Q, R, S] = letters(rng, 4) as [string, string, string, string];
    const ov = (x: string, y: string) => `\\overline{${x}${y}}`;
    const suff = [
      { t: `$${P0}${Q} = ${R}${S}$ and $${Q}${R} = ${S}${P0}$`, why: "Both pairs of opposite sides congruent proves a parallelogram." },
      { t: `$${ov(P0, R)}$ and $${ov(Q, S)}$ bisect each other`, why: "Diagonals that bisect each other prove a parallelogram." },
      { t: `$${ov(P0, Q)} \\parallel ${ov(R, S)}$ and $${P0}${Q} = ${R}${S}$`, why: "ONE pair of opposite sides that is both parallel and congruent proves a parallelogram." },
      { t: `$\\angle ${P0} \\cong \\angle ${R}$ and $\\angle ${Q} \\cong \\angle ${S}$`, why: "Both pairs of opposite angles congruent proves a parallelogram." },
      { t: `$m\\angle ${P0} + m\\angle ${Q} = 180^\\circ$ and $m\\angle ${Q} + m\\angle ${R} = 180^\\circ$`, why: "Supplementary consecutive angles make both pairs of opposite sides parallel." },
    ];
    const insuff = [
      { t: `$${P0}${Q} = ${R}${S}$`, why: "One pair of congruent opposite sides is not enough: an isosceles trapezoid or a kite-like shape can have it." },
      { t: `$${ov(P0, Q)} \\parallel ${ov(R, S)}$`, why: "One pair of parallel sides makes at most a trapezoid." },
      { t: `$${P0}${R} = ${Q}${S}$`, why: "Congruent diagonals describe a rectangle only if it is already a parallelogram; an isosceles trapezoid also has them." },
      { t: `$${ov(P0, R)} \\perp ${ov(Q, S)}$`, why: "Perpendicular diagonals also occur in kites, which are not parallelograms." },
      { t: `$${ov(P0, Q)} \\parallel ${ov(R, S)}$ and $${Q}${R} = ${S}${P0}$`, why: "The parallel pair and the congruent pair must be the SAME pair of sides; here an isosceles trapezoid fits." },
      { t: `$\\angle ${P0} \\cong \\angle ${R}$`, why: "Only one pair of opposite angles is congruent; a kite can do that." },
      { t: `$${P0}${Q} = ${Q}${R}$`, why: "Two adjacent congruent sides say nothing about parallel sides." },
    ];
    const ns = difficulty === 2 ? 2 : rng.int(2, 3);
    const ni = difficulty === 2 ? 3 : rng.int(2, 3);
    const chosen = [...rng.sample(suff, ns).map((s) => ({ ...s, ok: true })), ...rng.sample(insuff, ni).map((s) => ({ ...s, ok: false }))];
    const options: ChoiceOption[] = rng.shuffle(chosen).map((s, i) => ({ id: String.fromCharCode(97 + i), label: s.t, misconception: s.ok ? undefined : ("concept-misread" as const), feedback: s.ok ? undefined : s.why }));
    const correct = options.filter((o) => chosen.find((c) => c.t === o.label)!.ok).map((o) => o.id);
    return {
      prompt: `For quadrilateral $${P0}${Q}${R}${S}$, which pieces of given information, taken ON THEIR OWN, are enough to prove that it is a parallelogram? Select all that apply.`,
      answer: { kind: "multi", options, correct },
      answerDisplay: chosen.filter((c) => c.ok).map((c) => c.t.replace(/\$/g, "").replace(/ and /g, "\\text{ and }")).join(";\\ \\ "),
      hints: ["There are five standard tests: both pairs of opposite sides congruent; both pairs of opposite angles congruent; diagonals bisect each other; one pair of sides parallel AND congruent; consecutive angles supplementary.", "For each choice, try to draw a quadrilateral that satisfies it but is NOT a parallelogram (an isosceles trapezoid or a kite)."],
      solution: chosen.map((c) => ({ text: `${c.ok ? "Sufficient" : "Not sufficient"}: ${c.t}. ${c.why}` })),
      misconceptions: ["concept-misread"],
      params: { chosen: chosen.map((c) => [c.t, c.ok]) },
    };
  },
  verify(q) {
    const p = q.params as { chosen: [string, boolean][] };
    if (q.answer.kind !== "multi") return ["expected multi"];
    const want = p.chosen.filter((c) => c[1]).map((c) => c[0]).sort();
    const got = q.answer.options.filter((o) => (q.answer as { correct: string[] }).correct.includes(o.id)).map((o) => o.label).sort();
    return JSON.stringify(want) === JSON.stringify(got) ? [] : ["conditions mismatch"];
  },
};

export const parProofAlgebra: QuestionTemplate = {
  id: "u5.parallelogram-proofs.algebra",
  skillId: "u5.parallelogram-proofs",
  title: "Make the quadrilateral a parallelogram",
  difficulties: [2, 3, 4, 5],
  formats: ["numeric", "geometry", "word-problem"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const nm = letters(rng, 4);
    const [a, b, c, d] = nm as [string, string, string, string];
    if (difficulty === 2) {
      const e = equalLinear(rng);
      const BC = rng.int(6, 20);
      return {
        diagram: parFigure(nm, { ab: lin(e.p, e.q), cd: lin(e.r, e.s), bc: `${BC}`, da: `${BC}` }),
        prompt: `In quadrilateral $${a}${b}${c}${d}$, $${b}${c} = ${d}${a} = ${BC}$, $${a}${b} = ${lin(e.p, e.q)}$ and $${c}${d} = ${lin(e.r, e.s)}$. For what value of $x$ is $${a}${b}${c}${d}$ a parallelogram?`,
        answer: { kind: "numeric", value: e.x, display: `${e.x}` },
        answerDisplay: `x = ${e.x}`,
        inputHint: "Enter a number",
        hints: [`Opposite sides $${b}${c}$ and $${d}${a}$ are already congruent. What do you need for the other pair?`, `A quadrilateral with both pairs of opposite sides congruent is a parallelogram, so $${a}${b} = ${c}${d}$.`, `Solve $${lin(e.p, e.q)} = ${lin(e.r, e.s)}$.`],
        solution: [
          { text: "Both pairs of opposite sides must be congruent. One pair already is.", math: `${b}${c} = ${d}${a} = ${BC}` },
          { text: "Make the other pair congruent.", math: `${lin(e.p, e.q)} = ${lin(e.r, e.s)}` },
          { text: "Solve.", math: `x = ${e.x}` },
        ],
        distractors: numDistractors(e.x, [
          { v: e.L, m: "concept-misread", f: "That is the common side length; the question asks for $x$." },
          { v: BC, m: "concept-misread", f: "Use the pair that contains $x$." },
          { v: Math.abs(e.q - e.s) / Math.abs(e.p + e.r) || 1, m: "arithmetic", f: "Subtract the $x$-terms to the same side (do not add them)." },
        ]),
        misconceptions: ["concept-misread"],
        params: { mode: "one", ...e, BC },
      };
    }
    if (difficulty === 3 || difficulty === 5) {
      const e1 = equalLinear(rng, 2, 9, 8, 30), e2 = equalLinear(rng, 2, 9, 8, 30);
      const sum = e1.x + e2.x;
      const per = 2 * (e1.L + e2.L);
      const askPer = difficulty === 5;
      return {
        diagram: parFigure(nm, { ab: lin(e1.p, e1.q), cd: lin(e1.r, e1.s), bc: lin(e2.p, e2.q, "y"), da: lin(e2.r, e2.s, "y") }),
        prompt: `In quadrilateral $${a}${b}${c}${d}$, $${a}${b} = ${lin(e1.p, e1.q)}$, $${c}${d} = ${lin(e1.r, e1.s)}$, $${b}${c} = ${lin(e2.p, e2.q, "y")}$ and $${d}${a} = ${lin(e2.r, e2.s, "y")}$. If $${a}${b}${c}${d}$ is a parallelogram, find ${askPer ? "its perimeter" : "$x + y$"}.`,
        answer: { kind: "numeric", value: askPer ? per : sum, display: `${askPer ? per : sum}` },
        answerDisplay: askPer ? `${per}` : `x + y = ${sum}`,
        inputHint: "Enter a number",
        hints: ["For a parallelogram, both pairs of opposite sides must be congruent.", `Set $${a}${b} = ${c}${d}$ to find $x$ and $${b}${c} = ${d}${a}$ to find $y$.`, askPer ? "Evaluate two adjacent sides and double their sum." : "Add the two values you found."],
        solution: [
          { text: "Both pairs of opposite sides are congruent.", math: `${lin(e1.p, e1.q)} = ${lin(e1.r, e1.s)},\\qquad ${lin(e2.p, e2.q, "y")} = ${lin(e2.r, e2.s, "y")}` },
          { text: "Solve each equation.", math: `x = ${e1.x},\\quad y = ${e2.x}` },
          askPer ? { text: "Evaluate the sides and add.", math: `${a}${b} = ${e1.L},\\ ${b}${c} = ${e2.L},\\quad P = 2(${e1.L} + ${e2.L}) = ${per}` } : { text: "Add.", math: `x + y = ${e1.x} + ${e2.x} = ${sum}` },
        ],
        distractors: numDistractors(askPer ? per : sum, askPer ? [
          { v: e1.L + e2.L, m: "arithmetic", f: "That is half the perimeter." },
          { v: 2 * (e1.x + e2.x), m: "concept-misread", f: "Substitute into the side expressions first." },
          { v: 4 * e1.L, m: "concept-misread", f: "Adjacent sides are not necessarily equal." },
        ] : [
          { v: e1.x, m: "concept-misread", f: "That is only $x$." },
          { v: e2.x, m: "concept-misread", f: "That is only $y$." },
          { v: e1.x * e2.x, m: "arithmetic", f: "Add, do not multiply." },
        ]),
        misconceptions: ["concept-misread", "arithmetic"],
        params: { mode: "two", e1, e2, askPer },
      };
    }
    // d4: angles
    for (;;) {
      const x = rng.int(3, 12), y = rng.int(3, 12);
      const p = rng.int(1, 5), r = rng.int(1, 5), u = rng.int(1, 5);
      const Aval = rng.int(55, 125);
      const q = Aval - p * x, s = Aval - r * x, v = 180 - Aval - u * y;
      if (p === r || q === 0 || s === 0 || v === 0 || [q, s, v].some((n) => Math.abs(n) > 50)) continue;
      return {
        diagram: parFigure(nm, {}),
        prompt: `In quadrilateral $${a}${b}${c}${d}$, $m\\angle ${a} = (${lin(p, q)})^\\circ$, $m\\angle ${c} = (${lin(r, s)})^\\circ$ and $m\\angle ${b} = (${lin(u, v, "y")})^\\circ$. If $${a}${b}${c}${d}$ is a parallelogram, find $y$.`,
        answer: { kind: "numeric", value: y, display: `${y}` },
        answerDisplay: `y = ${y}`,
        inputHint: "Enter a number",
        hints: [`Opposite angles $\\angle ${a}$ and $\\angle ${c}$ must be congruent. Use them to find $x$.`, `Then find $m\\angle ${a}$. Consecutive angles $\\angle ${a}$ and $\\angle ${b}$ must be supplementary.`, `Solve $(${lin(u, v, "y")}) = 180 - m\\angle ${a}$.`],
        solution: [
          { text: "Opposite angles are congruent.", math: `${lin(p, q)} = ${lin(r, s)} \\Rightarrow x = ${x},\\quad m\\angle ${a} = ${Aval}^\\circ` },
          { text: "Consecutive angles are supplementary.", math: `${lin(u, v, "y")} = 180 - ${Aval} = ${180 - Aval}` },
          { text: "Solve for $y$.", math: `y = ${y}` },
        ],
        distractors: numDistractors(y, [
          { v: x, m: "concept-misread", f: "That is $x$; the question asks for $y$." },
          { v: (Aval - v) / u, m: "angle-relationships", f: "Consecutive angles are supplementary ($180^\\circ$), not congruent." },
          { v: (360 - Aval - v) / u, m: "angle-relationships", f: "Subtract from $180^\\circ$, not $360^\\circ$." },
        ]),
        misconceptions: ["angle-relationships", "concept-misread"],
        params: { mode: "angles", x, y, p, q, r, s, u, v, Aval },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, unknown>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const val = q.answer.value;
    type E = { x: number; L: number; p: number; q: number; r: number; s: number };
    switch (p.mode) {
      case "one": {
        const e = p as unknown as E;
        return e.p * val + e.q === e.r * val + e.s ? [] : ["one mismatch"];
      }
      case "two": {
        const e1 = p.e1 as E, e2 = p.e2 as E;
        const ok1 = e1.p * e1.x + e1.q === e1.r * e1.x + e1.s, ok2 = e2.p * e2.x + e2.q === e2.r * e2.x + e2.s;
        const want = p.askPer ? 2 * (e1.p * e1.x + e1.q + e2.p * e2.x + e2.q) : e1.x + e2.x;
        return ok1 && ok2 && want === val ? [] : ["two mismatch"];
      }
      default: {
        const x = p.x as number, y = p.y as number;
        const A = (p.p as number) * x + (p.q as number), C = (p.r as number) * x + (p.s as number), B = (p.u as number) * y + (p.v as number);
        return A === C && A + B === 180 && y === val ? [] : ["angles mismatch"];
      }
    }
  },
};

export const parSpecial: QuestionTemplate = {
  id: "u5.parallelogram-proofs.special",
  skillId: "u5.parallelogram-proofs",
  title: "Rectangle, rhombus or square from the diagonals",
  difficulties: [3, 4],
  formats: ["multiple-choice", "geometry"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const nm = letters(rng, 5);
    const [a, b, c, d, e] = nm as [string, string, string, string, string];
    const TR: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
    const kinds = difficulty === 3 ? (["parallelogram", "rectangle", "rhombus"] as const) : (["parallelogram", "rectangle", "rhombus", "square"] as const);
    const kind = rng.pick(kinds);
    let h1: number, h2: number, sTex: string, s2: number;
    if (kind === "rhombus") {
      const [m, n, hy] = rng.pick(TR);
      [h1, h2] = rng.chance(0.5) ? [m, n] : [n, m];
      sTex = `${hy}`;
      s2 = hy * hy;
    } else if (kind === "square") {
      h1 = h2 = rng.int(3, 9);
      sTex = `${h1}\\sqrt{2}`;
      s2 = 2 * h1 * h1;
    } else if (kind === "rectangle") {
      h1 = h2 = rng.int(3, 9);
      do {
        s2 = rng.int(2, 2 * h1 - 1) ** 2;
      } while (s2 === 2 * h1 * h1);
      sTex = `${Math.sqrt(s2)}`;
    } else {
      do {
        h1 = rng.int(3, 9);
        h2 = rng.int(3, 9);
      } while (h1 === h2);
      let s: number;
      do {
        s = rng.int(Math.abs(h1 - h2) + 1, h1 + h2 - 1);
      } while (s * s === h1 * h1 + h2 * h2);
      sTex = `${s}`;
      s2 = s * s;
    }
    const names = { parallelogram: "Parallelogram (but not a rectangle or rhombus)", rectangle: "Rectangle (but not a square)", rhombus: "Rhombus (but not a square)", square: "Square" } as const;
    const wrongs = (Object.keys(names) as (keyof typeof names)[]).filter((k) => k !== kind).map((k) => ({
      label: names[k],
      misconception: "concept-misread" as const,
      feedback:
        k === "rectangle" ? "A rectangle needs congruent diagonals." : k === "rhombus" ? "A rhombus needs perpendicular diagonals: test $AE^2 + BE^2 = AB^2$." : k === "square" ? "A square needs congruent AND perpendicular diagonals." : "The diagonals give more information than a plain parallelogram has.",
    }));
    return {
      diagram: parFigure([a, b, c, d], { ae: `${h1}`, ec: `${h1}`, be: `${h2}`, ed: `${h2}`, ab: sTex }, true, e),
      prompt: `$${a}${b}${c}${d}$ is a parallelogram whose diagonals meet at $${e}$. $${a}${c} = ${2 * h1}$, $${b}${d} = ${2 * h2}$ and $${a}${b} = ${sTex}$. What is the most precise description of $${a}${b}${c}${d}$?`,
      answer: { ...choiceSpec(rng, names[kind], wrongs, { min: 4 }), display: names[kind] },
      answerDisplay: `\\text{${names[kind]}}`,
      hints: ["Compare the two diagonals: congruent diagonals mean a rectangle.", `Are the diagonals perpendicular? In $\\triangle ${a}${e}${b}$, check whether $${a}${e}^2 + ${b}${e}^2 = ${a}${b}^2$.`, "Both tests passing means a square; neither passing leaves a plain parallelogram."],
      solution: [
        { text: "The diagonals of a parallelogram bisect each other, so the half-diagonals are $" + `${h1}$ and $${h2}$.` },
        { text: "Test congruent diagonals.", math: `${2 * h1} ${h1 === h2 ? "=" : "\\ne"} ${2 * h2}` },
        { text: "Test perpendicular diagonals with the converse of the Pythagorean theorem.", math: `${h1}^2 + ${h2}^2 = ${h1 * h1 + h2 * h2} ${h1 * h1 + h2 * h2 === s2 ? "=" : "\\ne"} ${s2} = (${sTex})^2` },
        { text: `So $${a}${b}${c}${d}$ is a **${kind}**.` },
      ],
      misconceptions: ["concept-misread"],
      params: { kind, h1, h2, s2 },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; h1: number; h2: number; s2: number };
    const con = p.h1 === p.h2, perp = p.h1 * p.h1 + p.h2 * p.h2 === p.s2;
    const want = con && perp ? "square" : con ? "rectangle" : perp ? "rhombus" : "parallelogram";
    void radicalTex;
    return want === p.kind ? [] : [`expected ${want}, params say ${p.kind}`];
  },
};

export const QUADS_CLASSIFY = [classifyName, classifyAll, classifyASN];
export const PAR_PROPS = [parSidesAngles, parDiagonals, parTrueStatements];
export const PAR_PROOFS = [parConditions, parProofAlgebra, parSpecial];
