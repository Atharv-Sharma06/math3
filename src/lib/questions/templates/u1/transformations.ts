/** u1.transformations and u1.inverse-graph. */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import { num, polyPlain, shiftTex, signed } from "@/lib/math/tex";
import type { AnswerSpec, Diagram, GraphCurve, QuestionTemplate } from "../../types";
import {
  D, P, plusKTex, choiceSpec, compose, distinctInts, ev, imageOnInterval, intervalAnswer, iv, ivTex, ptPlain, ptTex, safe, vertexPlain,
  type Iv, type Opt,
} from "./util";

const TR = "u1.transformations";
const IG = "u1.inverse-graph";

/* ------------------------------------------------------------------ */
/* Parent functions                                                    */
/* ------------------------------------------------------------------ */

type ParentKind = "quad" | "abs" | "sqrt" | "cubic";

const PARENTS: Record<ParentKind, { name: string; tex: (u: string) => string; plain: (u: string) => string; js: (u: number) => number }> = {
  quad: { name: "f(x) = x^2", tex: (u) => `\\left(${u}\\right)^{2}`, plain: (u) => `(${u})^2`, js: (u) => u * u },
  abs: { name: "f(x) = |x|", tex: (u) => `\\left|${u}\\right|`, plain: (u) => `abs(${u})`, js: (u) => Math.abs(u) },
  sqrt: { name: "f(x) = \\sqrt{x}", tex: (u) => `\\sqrt{${u}}`, plain: (u) => `sqrt(${u})`, js: (u) => Math.sqrt(u) },
  cubic: { name: "f(x) = x^3", tex: (u) => `\\left(${u}\\right)^{3}`, plain: (u) => `(${u})^3`, js: (u) => u ** 3 },
};

const xMinusPlain = (h: number): string => (h === 0 ? "x" : `x-${P(h)}`);

function gPlain(kind: ParentKind, a: Frac, h: number, k: number): string {
  return `${P(a)}*${PARENTS[kind].plain(xMinusPlain(h))}+${P(k)}`;
}

function gTex(kind: ParentKind, a: Frac, h: number, k: number): string {
  const coef = a.equals(1) ? "" : a.equals(-1) ? "-" : num(a);
  const core = PARENTS[kind].tex(shiftTex(h));
  const kk = k === 0 ? "" : k < 0 ? ` - ${-k}` : ` + ${k}`;
  // Absolute value bars and radicals need no extra parentheses; powers keep their own.
  return `${coef}${core}${kk}`;
}

/** Ordered phrases describing a·f(x - h) + k, in the order they are applied. */
function phrases(a: Frac, h: number, k: number): string[] {
  const out: string[] = [];
  const mag = a.abs();
  if (a.sign() < 0) out.push("reflected over the $x$-axis");
  if (mag.compare(1) > 0) out.push(`stretched vertically by a factor of $${num(mag)}$`);
  else if (mag.compare(1) < 0) out.push(`compressed vertically by a factor of $${num(mag)}$`);
  if (h !== 0) out.push(`shifted ${h > 0 ? "right" : "left"} $${Math.abs(h)}$ unit${Math.abs(h) === 1 ? "" : "s"}`);
  if (k !== 0) out.push(`shifted ${k > 0 ? "up" : "down"} $${Math.abs(k)}$ unit${Math.abs(k) === 1 ? "" : "s"}`);
  return out;
}

function pickTransform(rng: Rng, difficulty: number): { a: Frac; h: number; k: number } {
  for (let i = 0; i < 100; i++) {
    let a = frac(1);
    let h = 0;
    let k = 0;
    if (difficulty === 1) {
      if (rng.chance(0.5)) h = rng.nonZero(6);
      else k = rng.nonZero(6);
    } else if (difficulty === 2) {
      h = rng.nonZero(6);
      k = rng.nonZero(6);
    } else if (difficulty === 3) {
      a = frac(-1);
      h = rng.chance(0.7) ? rng.nonZero(6) : 0;
      k = rng.chance(0.7) ? rng.nonZero(6) : 0;
    } else {
      a = rng.pick([frac(2), frac(3), frac(-2), frac(-3), frac(1, 2), frac(-1, 2), frac(1, 3)]);
      h = rng.chance(0.8) ? rng.nonZero(6) : 0;
      k = rng.nonZero(6);
    }
    if (phrases(a, h, k).length >= (difficulty === 1 ? 1 : 2)) return { a, h, k };
  }
  return { a: frac(1), h: 2, k: -3 };
}

export const trWriteEquation: QuestionTemplate = {
  id: `${TR}.write-equation`,
  skillId: TR,
  title: "Write the equation of a transformed graph",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const kind = rng.pick<ParentKind>(["quad", "abs", "sqrt", "cubic"]);
    const { a, h, k } = pickTransform(rng, difficulty);
    const list = phrases(a, h, k);
    const answer: AnswerSpec = { kind: "expression", expr: gPlain(kind, a, h, k), variables: ["x"], labels: ["g(x)", "y"], sample: kind === "sqrt" ? { min: h, max: h + 10 } : undefined };
    const ds = [
      ...(h !== 0 ? [D(gPlain(kind, a, -h, k), "transformation-direction", "Changes INSIDE the parentheses go the opposite way: moving right $h$ units gives $(x - h)$.")] : []),
      ...(k !== 0 ? [D(gPlain(kind, a, h, -k), "sign-error", "A vertical shift outside the function goes the way you expect: up is $+k$.")] : []),
      ...(a.sign() < 0 ? [D(gPlain(kind, a.neg(), h, k), "sign-error", "Don't forget the reflection over the $x$-axis: it puts a negative in front of the function.")] : []),
      ...(a.abs().compare(1) !== 0 ? [D(gPlain(kind, frac(1).div(a), h, k), "concept-misread", "A stretch MULTIPLIES the function by the factor; a compression multiplies by a fraction.")] : []),
    ];
    const kindWords: Record<ParentKind, string> = { quad: "quadratic", abs: "absolute value", sqrt: "square root", cubic: "cubic" };
    return {
      prompt: `The parent ${kindWords[kind]} function is $${PARENTS[kind].name}$. ${list.length === 1 ? `Its graph is ${list[0]}.` : `Its graph is transformed in the following order:\n\n${list.map((l, i) => `${i + 1}. ${l}`).join("\n")}`}\n\nWrite the equation of the new function $g(x)$.`,
      answer,
      answerDisplay: `g(x) = ${gTex(kind, a, h, k)}`,
      inputHint: "Type an expression like -2*abs(x + 3) + 1  (or  -2|x+3|+1)",
      hints: [
        "Use $g(x) = a\\,f(x - h) + k$. Horizontal changes go INSIDE with the opposite sign; vertical changes go outside.",
        `Here $a = ${num(a)}$ (negative means a reflection over the $x$-axis), $h = ${h}$ and $k = ${k}$.`,
        `Substitute into the parent: $g(x) = ${gTex(kind, a, h, k)}$.`,
      ],
      solution: [
        { text: "Match each change to a parameter of $g(x) = a\\,f(x - h) + k$.", math: `a = ${num(a)},\\quad h = ${h},\\quad k = ${k}` },
        { text: `Right $h$ means $(x - h)$, so ${h === 0 ? "there is no horizontal shift" : h > 0 ? `right ${h} gives $(x - ${h})$` : `left ${-h} gives $(x + ${-h})$`}.` },
        { text: "Write the function.", math: `g(x) = ${gTex(kind, a, h, k)}` },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["transformation-direction", "sign-error"],
      params: { kind, a: a.toNumber(), h, k },
    };
  },
  verify(q) {
    const p = q.params as { kind: ParentKind; a: number; h: number; k: number };
    if (q.answer.kind !== "expression") return ["not expression"];
    const out: string[] = [];
    for (const x of [p.h + 0.5, p.h + 2, p.h + 5]) {
      const want = p.a * PARENTS[p.kind].js(x - p.h) + p.k;
      if (Math.abs(ev(q.answer.expr, { x }) - want) > 1e-8) out.push(`g(${x}) mismatch`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

function innerTex(b: Frac, h: number): string {
  const core = shiftTex(h);
  if (h === 0) return b.equals(1) ? "x" : b.equals(-1) ? "-x" : `${num(b)}x`;
  return b.equals(1) ? core : b.equals(-1) ? `-(${core})` : `${num(b)}(${core})`;
}

export const trFRule: QuestionTemplate = {
  id: `${TR}.f-rule`,
  skillId: TR,
  title: "Transform a given function rule",
  difficulties: [3, 4, 5],
  formats: ["expression"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    let f: Poly;
    let a = frac(1);
    let b = frac(1);
    let h = 0;
    let k = 0;
    if (difficulty === 3) {
      f = new Poly([rng.nonZero(8), rng.nonZero(5, 2)]);
      const op = rng.pick(["a", "k", "h"]);
      if (op === "a") a = frac(rng.pick([2, 3, -1, -2, -3]));
      else if (op === "k") k = rng.nonZero(7);
      else h = rng.nonZero(4);
    } else {
      f = new Poly([rng.nonZero(6), rng.nonZero(4), rng.pick([1, -1, 2])]);
      if (difficulty === 4) {
        a = frac(rng.pick([2, 3, -1, -2]));
        h = rng.nonZero(3);
        k = rng.nonZero(6);
      } else {
        b = rng.pick([frac(-1), frac(2), frac(-2), frac(1, 2)]);
        a = frac(rng.pick([1, 2, -1, -2]));
        h = rng.chance(0.5) ? 0 : rng.nonZero(2);
        k = rng.nonZero(5);
      }
    }
    const inner = Poly.fromHigh([b, b.mul(-h)]);
    const g = compose(f, inner).scale(a).add(new Poly([k]));
    const aT = a.equals(1) ? "" : a.equals(-1) ? "-" : num(a);
    const defTex = `g(x) = ${aT}f(${innerTex(b, h)})${k === 0 ? "" : signed(k).replace(/^\+ /, " + ").replace(/^- /, " - ")}`;
    const answer: AnswerSpec = { kind: "expression", expr: polyPlain(g.high()), variables: ["x"], form: "expanded" };
    // Wrong versions
    const wrongDir = h !== 0 ? compose(f, Poly.fromHigh([b, b.mul(h)])).scale(a).add(new Poly([k])) : null;
    const wrongNoA = a.equals(1) ? null : compose(f, inner).add(new Poly([k]));
    const wrongReflect = b.equals(-1) ? f.scale(a.neg()).add(new Poly([k])) : null;
    const wrongK = k !== 0 ? compose(f, inner).scale(a).add(new Poly([-k])) : null;
    const ds = [
      wrongDir && D(polyPlain(wrongDir.high()), "transformation-direction", "$f(x - h)$ shifts RIGHT by $h$ — substitute $(x - h)$ exactly as written."),
      wrongNoA && D(polyPlain(wrongNoA.high()), "distribution", "The factor in front multiplies the WHOLE of $f$, including its constant term."),
      wrongReflect && D(polyPlain(wrongReflect.high()), "transformation-direction", "$f(-x)$ (replace $x$ by $-x$) is different from $-f(x)$ (negate the output)."),
      wrongK && D(polyPlain(wrongK.high()), "sign-error", "Add the constant exactly as written."),
    ].filter((d): d is NonNullable<typeof d> => Boolean(d));
    return {
      prompt: `Let $f(x) = ${f.toTex()}$ and $${defTex}$.\n\nFind $g(x)$. Write your answer in standard form (expanded, like terms combined).`,
      answer,
      answerDisplay: `g(x) = ${g.toTex()}`,
      inputHint: "Expand completely, e.g. 6x - 11",
      hints: [
        "Replace $x$ in $f$ with the expression inside the parentheses, wrapping it in parentheses.",
        "Then multiply by the factor in front, distributing it to every term, and add the constant.",
        "Combine like terms.",
      ],
      solution: [
        { text: b.equals(1) && h === 0 ? "Start from the given $f(x)$ (the inside is just $x$)." : `Compute $f(${innerTex(b, h)})$ by substituting the inside expression for $x$.`, math: `f(${innerTex(b, h)}) = ${compose(f, inner).toTex()}` },
        ...(a.equals(1) ? [] : [{ text: `Multiply every term by $${num(a)}$.`, math: `${num(a)}\\cdot f(${innerTex(b, h)}) = ${compose(f, inner).scale(a).toTex()}` }]),
        { text: k === 0 ? "No vertical shift, so this is $g(x)$." : `Add $${k}$ and combine like terms.`, math: `g(x) = ${g.toTex()}` },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["transformation-direction", "distribution"],
      params: { f: f.c.map((c) => c.toNumber()), a: a.toNumber(), b: b.toNumber(), h, k },
    };
  },
  verify(q) {
    const p = q.params as { f: number[]; a: number; b: number; h: number; k: number };
    if (q.answer.kind !== "expression") return ["not expression"];
    const f = (x: number) => p.f.reduce((acc, c, i) => acc + c * x ** i, 0);
    const out: string[] = [];
    for (const x of [-2, 0.5, 3]) if (Math.abs(ev(q.answer.expr, { x }) - (p.a * f(p.b * (x - p.h)) + p.k)) > 1e-8) out.push(`g(${x}) mismatch`);
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const trPlot: QuestionTemplate = {
  id: `${TR}.plot-key-points`,
  skillId: TR,
  title: "Plot key points of a transformed graph",
  difficulties: [2, 3, 4],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const kind = rng.pick<ParentKind>(difficulty === 2 ? ["quad", "abs"] : ["quad", "abs", "sqrt", "cubic"]);
    const a = frac(difficulty === 2 ? rng.pick([1, -1]) : rng.pick([1, -1, 2, -2]));
    const h = kind === "sqrt" ? rng.int(-4, 2) : rng.int(-3, 3);
    const k = rng.int(-3, 3);
    const aN = a.toNumber();
    let xs: number[];
    if (kind === "sqrt") xs = [h, h + 1, h + 4];
    else if (kind === "abs") xs = [h - 2, h, h + 2];
    else xs = [h - 1, h, h + 1];
    const pts = xs.map((x) => ({ x, y: aN * PARENTS[kind].js(x - h) + k }));
    const xList = `$x = ${xs.join("$, $x = ")}$`;
    return {
      prompt: `Graph $g(x) = ${gTex(kind, a, h, k)}$ by plotting the points of $g$ with ${xList}.\n\nClick each point on the grid.`,
      answer: { kind: "plot", grid: { xMin: -8, xMax: 8, yMin: -8, yMax: 8, step: 1 }, mode: "points", points: pts, display: pts.map((p) => ptTex(p.x, p.y)).join(", ") },
      answerDisplay: pts.map((p) => ptTex(p.x, p.y)).join(",\\; "),
      hints: [
        `Start from the parent $${PARENTS[kind].name}$: its key points have $x - h$ equal to ${kind === "sqrt" ? "$0, 1, 4$" : kind === "abs" ? "$-2, 0, 2$" : "$-1, 0, 1$"}.`,
        `The vertex (or starting point) moves to $(${h}, ${k})$. The factor $${num(a)}$ multiplies the parent's heights.`,
        `Plug each $x$ into $g$: for example $g(${xs[0]}) = ${pts[0]!.y}$.`,
      ],
      solution: [
        { text: "Substitute each requested $x$-value into $g$.", math: xs.map((x, i) => `g(${x}) = ${pts[i]!.y}`).join(",\\; ") },
        { text: "Plot the three points.", math: pts.map((p) => ptTex(p.x, p.y)).join(",\\; ") },
      ],
      misconceptions: ["transformation-direction", "sign-error"],
      params: { kind, a: aN, h, k, pts },
    };
  },
  verify(q) {
    const p = q.params as { kind: ParentKind; a: number; h: number; k: number; pts: { x: number; y: number }[] };
    const out: string[] = [];
    for (const pt of p.pts) {
      if (Math.abs(pt.y - (p.a * PARENTS[p.kind].js(pt.x - p.h) + p.k)) > 1e-9) out.push("point not on g");
      if (Math.abs(pt.x) > 8 || Math.abs(pt.y) > 8) out.push("point off grid");
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const trDescribe: QuestionTemplate = {
  id: `${TR}.describe`,
  skillId: TR,
  title: "Describe a transformation from its equation",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const kind = rng.pick<ParentKind>(["quad", "abs", "sqrt", "cubic"]);
    let a = frac(1);
    let h = 0;
    let k = 0;
    if (difficulty === 1) {
      h = rng.nonZero(7);
      k = rng.nonZero(7);
    } else if (difficulty === 2) {
      a = frac(-1);
      h = rng.nonZero(6);
      k = rng.nonZero(6);
    } else {
      a = rng.pick([frac(2), frac(3), frac(-2), frac(1, 2), frac(-3)]);
      h = rng.nonZero(6);
      k = rng.nonZero(6);
    }
    const join = (ps: string[]) => (ps.length <= 1 ? (ps[0] ?? "no change") : `${ps.slice(0, -1).join(", ")}, then ${ps[ps.length - 1]}`);
    const correct: Opt = { label: `${cap(join(phrases(a, h, k)))}.` };
    const wrongs: Opt[] = [
      { label: `${cap(join(phrases(a, -h, k)))}.`, misconception: "transformation-direction", feedback: "Inside the parentheses, $(x - h)$ shifts RIGHT by $h$ and $(x + h)$ shifts LEFT. The sign is opposite to what it looks like." },
      { label: `${cap(join(phrases(a, k, h)))}.`, misconception: "concept-misread", feedback: "The number inside the function is the horizontal shift; the number added outside is the vertical shift." },
      { label: `${cap(join(phrases(a.sign() < 0 ? a.neg() : a.neg(), h, k)))}.`, misconception: "sign-error", feedback: "A negative factor in front reflects the graph over the $x$-axis; check whether there is one." },
      { label: `${cap(join(phrases(a, -h, -k)))}.`, misconception: "transformation-direction", feedback: "A number added outside the function shifts the graph up (if positive) — the vertical sign is not reversed." },
    ];
    return {
      prompt: `Describe how the graph of $g(x) = ${gTex(kind, a, h, k)}$ is obtained from the parent graph $${PARENTS[kind].name}$.`,
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: `a = ${num(a)},\\; h = ${h},\\; k = ${k}`,
      hints: ["Compare $g$ with $a\\,f(x - h) + k$.", "Inside changes ($x - h$) act on $x$ and go the OPPOSITE way; outside changes ($+ k$, the factor $a$) act on $y$."],
      solution: [
        { text: "Read off $a$, $h$ and $k$.", math: `a = ${num(a)},\\quad h = ${h},\\quad k = ${k}` },
        { text: `So the graph is ${join(phrases(a, h, k))}.` },
      ],
      misconceptions: ["transformation-direction"],
      params: { kind, a: a.toNumber(), h, k },
    };
  },
};

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ */
/* Graphing inverses                                                   */
/* ------------------------------------------------------------------ */

const pairsAnswer = (pts: { x: number; y: number }[]): AnswerSpec => ({ kind: "points", points: pts, display: pts.map((p) => ptTex(p.x, p.y)).join(", ") });
const pairsPlain = (pts: { x: number; y: number }[]): string => pts.map((p) => ptPlain(p.x, p.y)).join(", ");

export const igPoints: QuestionTemplate = {
  id: `${IG}.swap-points`,
  skillId: IG,
  title: "Inverse of a set of ordered pairs",
  difficulties: [1, 2, 3],
  formats: ["point"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    let pts: { x: number; y: number }[];
    let prompt: string;
    let diagram: Diagram | undefined;
    let fRule = "";
    if (difficulty === 3) {
      const m = rng.nonZero(4, 2);
      const b = rng.nonZero(7);
      const xs = distinctInts(rng, 4, -3, 4).sort((x, y) => x - y);
      pts = xs.map((x) => ({ x, y: m * x + b }));
      fRule = `f(x) = ${polyPlain([m, b]).replace(/\*/g, "")}`;
      prompt = `Let $f(x) = ${m === 1 ? "" : m === -1 ? "-" : m}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ with domain $\\{${xs.join(", ")}\\}$.\n\nList all of the points on the graph of $f^{-1}$.`;
    } else {
      const n = difficulty === 1 ? 3 : 4;
      const xs = distinctInts(rng, n, -6, 8);
      const ys = distinctInts(rng, n, -6, 8);
      pts = xs.map((x, i) => ({ x, y: ys[i]! }));
      if (difficulty === 1) prompt = `The function $f$ is $\\{${pts.map((p) => `(${p.x}, ${p.y})`).join(", ")}\\}$. List the ordered pairs of $f^{-1}$.`;
      else {
        prompt = "The table gives some values of $f$. List the points on the graph of $f^{-1}$.";
        diagram = { type: "table", headers: ["$x$", "$f(x)$"], rows: pts.map((p) => [`$${p.x}$`, `$${p.y}$`]) };
      }
    }
    const inv = pts.map((p) => ({ x: p.y, y: p.x }));
    const answer = pairsAnswer(inv);
    return {
      prompt,
      diagram,
      answer,
      answerDisplay: `\\{${inv.map((p) => `(${p.x}, ${p.y})`).join(", ")}\\}`,
      inputHint: "List points like (2, 5), (-1, 3)",
      hints: ["An inverse undoes the function, so it swaps inputs and outputs.", "For every point $(a, b)$ on $f$, the point $(b, a)$ is on $f^{-1}$."],
      solution: [
        ...(fRule ? [{ text: "First find the outputs of $f$ for each input.", math: pts.map((p) => `f(${p.x}) = ${p.y}`).join(",\\; ") }] : []),
        { text: "Swap the coordinates of every point: $(x, y) \\to (y, x)$.", math: pts.map((p) => `(${p.x}, ${p.y}) \\to (${p.y}, ${p.x})`).join(",\\; ") },
        { text: "The inputs of $f$ become the outputs of $f^{-1}$ and vice versa, so these are all the points of $f^{-1}$.", math: `\\{${inv.map((p) => `(${p.x}, ${p.y})`).join(", ")}\\}` },
      ],
      distractors: safe(answer, [
        D(pairsPlain(pts), "inverse-procedure", "These are the points of $f$ itself. For the inverse you must SWAP $x$ and $y$."),
        D(pairsPlain(pts.map((p) => ({ x: -p.x, y: p.y }))), "inverse-procedure", "Reflecting over the $y$-axis changes the sign of $x$. The inverse reflects over the line $y = x$, which swaps the coordinates."),
        D(pairsPlain(pts.map((p) => ({ x: p.y, y: -p.x }))), "sign-error", "Swap the coordinates without changing any signs."),
      ]),
      misconceptions: ["inverse-procedure"],
      params: { pts },
    };
  },
  verify(q) {
    const p = q.params as { pts: { x: number; y: number }[] };
    if (q.answer.kind !== "points") return ["not points"];
    const inv = q.answer.points;
    return p.pts.every((pt) => inv.some((i) => i.x === pt.y && i.y === pt.x)) && inv.length === p.pts.length ? [] : ["not the swapped pairs"];
  },
};

/* ------------------------------------------------------------------ */

export const igReflect: QuestionTemplate = {
  id: `${IG}.reflect-plot`,
  skillId: IG,
  title: "Plot the inverse by reflecting over y = x",
  difficulties: [2, 3, 4],
  formats: ["graph-plot", "graph-interpretation"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let pts: { x: number; y: number }[];
    let curve: GraphCurve;
    if (difficulty === 2) {
      const slope = rng.pick([2, -2, 3, -3]);
      const x0 = rng.int(-2, 0);
      const y0 = rng.int(-2, 2);
      pts = [-1, 0, 1].map((d) => ({ x: x0 + d, y: y0 + slope * d }));
      const m = frac(slope);
      curve = { kind: "fn", expr: polyPlain([m, frac(y0).sub(m.mul(x0))]), domain: [x0 - 2, x0 + 2] };
      pts = pts.filter((p) => Math.abs(p.y) <= 8);
    } else if (difficulty === 3) {
      const a = rng.pick([1, -1]);
      const h = rng.int(-3, 2);
      const k = rng.int(-3, 3);
      pts = [0, 1, 4].map((d) => ({ x: h + d, y: k + a * Math.sqrt(d) }));
      curve = { kind: "fn", expr: `${a}*sqrt(x-${P(h)})+${P(k)}`, domain: [h, h + 6] };
    } else {
      const a = rng.pick([2, -2, -1]);
      const xsAll = rng.shuffle([-8, -1, 0, 1, 8]).slice(0, rng.int(3, 4)).sort((u, v) => u - v);
      pts = xsAll.map((x) => ({ x, y: a * Math.cbrt(x) }));
      curve = { kind: "fn", expr: `${a}*cbrt(x)` };
    }
    const inv = pts.map((p) => ({ x: p.y, y: p.x }));
    const inGrid = (ps: { x: number; y: number }[]) => ps.every((p) => Math.abs(p.x) <= 8 && Math.abs(p.y) <= 8);
    if (!inGrid(pts) || !inGrid(inv)) throw new Error("igReflect: points off grid");
    const rule = difficulty === 4 ? "Plot the marked points of $f^{-1}$." : "Plot the inverse of the marked points.";
    return {
      prompt: `The graph of a one-to-one function $f$ is shown with its marked points, together with the line $y = x$ (dashed).\n\nReflect the marked points over $y = x$. ${rule}`,
      diagram: {
        type: "graph",
        x: [-9, 9],
        y: [-9, 9],
        curves: [curve, { kind: "fn", expr: "x", dashed: true, tone: "muted" }],
        points: pts.map((p) => ({ x: p.x, y: p.y, tone: "accent" as const })),
        caption: "The dashed line is $y = x$.",
      },
      answer: { kind: "plot", grid: { xMin: -8, xMax: 8, yMin: -8, yMax: 8, step: 1 }, mode: "points", points: inv },
      answerDisplay: inv.map((p) => ptTex(p.x, p.y)).join(",\\; "),
      hints: ["Reflecting over $y = x$ swaps the $x$- and $y$-coordinates of every point.", "Read each marked point's coordinates from the grid first, then write the swapped pair."],
      solution: [
        { text: "Read the coordinates of the marked points.", math: pts.map((p) => ptTex(p.x, p.y)).join(",\\; ") },
        { text: "Swap $x$ and $y$ in each point and plot the results.", math: inv.map((p) => ptTex(p.x, p.y)).join(",\\; ") },
      ],
      misconceptions: ["inverse-procedure"],
      params: { pts },
    };
  },
  verify(q) {
    const p = q.params as { pts: { x: number; y: number }[] };
    if (q.answer.kind !== "plot") return ["not plot"];
    const t = q.answer.points ?? [];
    return p.pts.every((pt) => t.some((i) => Math.abs(i.x - pt.y) < 1e-9 && Math.abs(i.y - pt.x) < 1e-9)) ? [] : ["inverse points wrong"];
  },
};

/* ------------------------------------------------------------------ */

export const igHlt: QuestionTemplate = {
  id: `${IG}.horizontal-line-test`,
  skillId: IG,
  title: "Does the inverse exist as a function?",
  difficulties: [2, 3, 4],
  formats: ["multiple-choice", "graph-interpretation"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const h = rng.int(-3, 3);
    let k = rng.int(-3, 3);
    const a = rng.pick([1, -1, 2, -2]);
    const kinds = difficulty === 2 ? ["parabola", "abs", "line", "cubic"] : difficulty === 3 ? ["parabola", "abs", "cubic", "sqrt", "line"] : ["restricted-ok", "restricted-bad", "parabola", "cubic"];
    const kind = rng.pick(kinds);
    // Keep the closed endpoint dots of the restricted parabola inside the plotted window.
    if (kind === "restricted-bad") {
      if (a * 4 + k > 7) k = 7 - a * 4;
      if (a * 4 + k < -7) k = -7 - a * 4;
    }
    // Display helpers: never write "(x - 0)" or a coefficient like "2\\cdot ...".
    const inner = h === 0 ? "x" : `x ${h < 0 ? "+" : "-"} ${Math.abs(h)}`;
    const sq = h === 0 ? "x" : `(${inner})`;
    const lead = a === 1 ? "" : a === -1 ? "-" : String(a);
    let curve: GraphCurve;
    let oneToOne: boolean;
    let fText: string;
    let reason: string;
    // Closed endpoint dots for the restricted domains (the prompt writes them with \ge / \le).
    let endDots: { x: number; y: number }[] = [];
    if (kind === "parabola") {
      curve = { kind: "fn", expr: vertexPlain(a, h, k) };
      oneToOne = false;
      fText = `f(x) = ${lead}${sq}^2${plusKTex(k)}`;
      reason = `the horizontal line $y = ${a + k}$ crosses it at $(${h - 1}, ${a + k})$ and $(${h + 1}, ${a + k})$`;
    } else if (kind === "abs") {
      curve = { kind: "fn", expr: `${a}*abs(x-${P(h)})+${P(k)}` };
      oneToOne = false;
      fText = `f(x) = ${lead}|${inner}|${plusKTex(k)}`;
      reason = `the horizontal line $y = ${a + k}$ crosses it at $(${h - 1}, ${a + k})$ and $(${h + 1}, ${a + k})$`;
    } else if (kind === "line") {
      curve = { kind: "fn", expr: `${a}*x+${P(k)}` };
      oneToOne = true;
      fText = `f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}x${plusKTex(k)}`;
      reason = "every horizontal line crosses a non-horizontal line exactly once";
    } else if (kind === "cubic") {
      curve = { kind: "fn", expr: `${a}*(x-${P(h)})^3/4+${P(k)}` };
      oneToOne = true;
      fText = `f(x) = ${num(frac(a, 4))}${sq}^3${plusKTex(k)}`;
      reason = "the graph always rises (or always falls), so each horizontal line crosses it at most once";
    } else if (kind === "sqrt") {
      curve = { kind: "fn", expr: `${a}*sqrt(x-${P(h)})+${P(k)}`, domain: [h, 8] };
      oneToOne = true;
      fText = `f(x) = ${lead}\\sqrt{${inner}}${plusKTex(k)}`;
      reason = "each horizontal line crosses the half-parabola at most once";
    } else if (kind === "restricted-ok") {
      // "x >= h" has no right end: draw the branch all the way to the edge of the window.
      curve = { kind: "fn", expr: vertexPlain(a, h, k), domain: [h, 8] };
      endDots = [{ x: h, y: k }];
      oneToOne = true;
      fText = `f(x) = ${lead}${sq}^2${plusKTex(k)},\\quad x \\ge ${h}`;
      reason = `restricting to $x \\ge ${h}$ keeps only one side of the parabola, and each horizontal line crosses that side at most once`;
    } else {
      curve = { kind: "fn", expr: vertexPlain(a, h, k), domain: [h - 2, h + 2] };
      endDots = [{ x: h - 2, y: a * 4 + k }, { x: h + 2, y: a * 4 + k }];
      oneToOne = false;
      fText = `f(x) = ${lead}${sq}^2${plusKTex(k)},\\quad ${h - 2} \\le x \\le ${h + 2}`;
      reason = `the restricted graph still contains both sides of the vertex, so $y = ${a + k}$ crosses it at $(${h - 1}, ${a + k})$ and $(${h + 1}, ${a + k})$`;
    }
    const correct: Opt = oneToOne ? { label: `Yes: ${reason}, so $f$ is one-to-one and $f^{-1}$ is a function.` } : { label: `No: ${reason}, so $f$ is not one-to-one.` };
    const wrongs: Opt[] = oneToOne
      ? [
          { label: "No: the graph is not a straight line, so it has no inverse.", misconception: "concept-misread", feedback: "Curved graphs can be one-to-one. Use the horizontal line test." },
          { label: "No: it fails the vertical line test.", misconception: "concept-misread", feedback: "The vertical line test checks whether $f$ is a function. The inverse is a function when $f$ passes the HORIZONTAL line test." },
        ]
      : [
          { label: "Yes: it passes the vertical line test, so the inverse is a function.", misconception: "concept-misread", feedback: "The vertical line test only shows that $f$ is a function. For the inverse to be a function, $f$ must pass the HORIZONTAL line test." },
          { label: "Yes: every function has an inverse function.", misconception: "concept-misread", feedback: "Only one-to-one functions have inverse functions. Look for a horizontal line that crosses twice." },
          { label: "Yes: we can always take the square root to undo it.", misconception: "inverse-procedure", feedback: "Undoing a square gives $\\pm$ — two outputs — so the inverse is not a function unless the domain is restricted." },
        ];
    return {
      prompt: `Here is the graph of $${fText}$.\n\nIs the inverse of $f$ a function? Use the horizontal line test.`,
      diagram: { type: "graph", x: [-8, 8], y: [-8, 8], curves: [curve], ...(endDots.length ? { points: endDots.map((p) => ({ ...p, open: false })) } : {}) },
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: oneToOne ? "\\text{Yes: } f \\text{ is one-to-one}" : "\\text{No: } f \\text{ fails the horizontal line test}",
      hints: ["$f^{-1}$ is a function exactly when $f$ is one-to-one: no output is repeated.", "Imagine horizontal lines sweeping up the graph. Does any line cross it more than once?"],
      solution: [
        { text: "Apply the horizontal line test to the graph of $f$." },
        { text: oneToOne ? `It passes: ${reason}.` : `It fails: ${reason}.`, math: oneToOne ? "f \\text{ is one-to-one}" : "f \\text{ is not one-to-one}" },
      ],
      misconceptions: ["inverse-procedure", "concept-misread"],
      params: { kind, oneToOne, endDots },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; oneToOne: boolean; endDots: { x: number; y: number }[] };
    const exp = ["line", "cubic", "sqrt", "restricted-ok"].includes(p.kind);
    const out: string[] = exp === p.oneToOne ? [] : ["one-to-one flag inconsistent"];
    if (p.endDots.some((d) => Math.abs(d.x) > 8 || Math.abs(d.y) > 8)) out.push("endpoint dot outside the plotted window");
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const igDomainRange: QuestionTemplate = {
  id: `${IG}.domain-range-swap`,
  skillId: IG,
  title: "Domain and range of the inverse",
  difficulties: [2, 3, 4],
  formats: ["interval", "graph-interpretation"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const h = rng.int(-3, 3);
    const k = rng.int(-3, 3);
    let curve: GraphCurve;
    let dom: Iv;
    let ran: Iv;
    let expr: string;
    let lo: number;
    let hi: number;
    let points: { x: number; y: number }[];
    if (difficulty === 2) {
      let x1 = 0;
      let x2 = 0;
      let m = frac(1);
      let y1 = 0;
      let b = frac(0);
      do {
        x1 = rng.int(-6, 0);
        x2 = x1 + rng.int(3, 6);
        m = rng.pick([frac(1), frac(-1), frac(2), frac(-1, 2), frac(1, 2), frac(-2)]);
        y1 = rng.int(-3, 3);
        b = frac(y1).sub(m.mul(x1));
      } while ((x2 - x1) % m.d !== 0 || Math.abs(y1 + m.mul(x2 - x1).toNumber()) > 6);
      expr = polyPlain([m, b]);
      curve = { kind: "fn", expr, domain: [x1, x2] };
      dom = iv(x1, x2, true, true);
      ran = imageOnInterval((x) => m.mul(x).add(b), [], x1, x2, true, true);
      lo = x1;
      hi = x2;
      points = [
        { x: x1, y: y1 },
        { x: x2, y: m.mul(x2).add(b).toNumber() },
      ];
    } else {
      const a = rng.pick([1, -1, 2, -2]);
      expr = difficulty === 3 ? `${a}*sqrt(x-${P(h)})+${P(k)}` : vertexPlain(a, h, k);
      curve = { kind: "fn", expr, domain: [h, 8] };
      dom = iv(h, Infinity, true);
      ran = a > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true);
      lo = h;
      hi = 8;
      points = [{ x: h, y: k }];
    }
    const invDom = [ran];
    const invRan = [dom];
    const parts: Extract<AnswerSpec, { kind: "composite" }>["parts"] = [
      { id: "dom", label: "Domain of $f^{-1}$", answer: intervalAnswer(invDom, { notation: "interval" }), inputHint: "Interval notation" },
      { id: "ran", label: "Range of $f^{-1}$", answer: intervalAnswer(invRan, { notation: "interval" }), inputHint: "Interval notation" },
    ];
    return {
      prompt: "The graph of a one-to-one function $f$ is shown. Find the domain and range of its inverse, $f^{-1}$, in interval notation.",
      diagram: {
        type: "graph",
        x: [-8, 8],
        y: [-8, 8],
        curves: [curve],
        points: points.map((p) => ({ x: p.x, y: p.y })),
        caption: difficulty === 2 ? "The graph is a line segment with closed endpoints." : "The graph starts at the dot and continues in the direction it is heading.",
      },
      answer: { kind: "composite", parts },
      answerDisplay: `\\text{dom}(f^{-1}) = ${ivTex(invDom)},\\quad \\text{ran}(f^{-1}) = ${ivTex(invRan)}`,
      hints: ["An inverse swaps inputs and outputs, so the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$.", "First read the domain and range of $f$ from the graph."],
      solution: [
        { text: "Read the domain and range of $f$ from the graph.", math: `\\text{dom}(f) = ${ivTex([dom])},\\quad \\text{ran}(f) = ${ivTex([ran])}` },
        { text: "Swap them for the inverse.", math: `\\text{dom}(f^{-1}) = ${ivTex(invDom)},\\quad \\text{ran}(f^{-1}) = ${ivTex(invRan)}` },
      ],
      misconceptions: ["inverse-procedure", "interval-notation"],
      params: { expr, lo, hi },
    };
  },
  verify(q) {
    const p = q.params as { expr: string; lo: number; hi: number };
    if (q.answer.kind !== "composite") return ["not composite"];
    const domPart = q.answer.parts.find((x) => x.id === "dom")?.answer;
    const ranPart = q.answer.parts.find((x) => x.id === "ran")?.answer;
    if (domPart?.kind !== "interval" || ranPart?.kind !== "interval") return ["parts missing"];
    const ys: number[] = [];
    for (let i = 0; i <= 400; i++) ys.push(ev(p.expr, { x: p.lo + ((p.hi - p.lo) * i) / 400 }));
    const mn = Math.min(...ys);
    const mx = Math.max(...ys);
    const out: string[] = [];
    const d = domPart.parts[0]!;
    if (Number.isFinite(d.lo) && Math.abs(d.lo - mn) > 0.2) out.push("inverse domain low bound");
    if (Number.isFinite(d.hi) && Math.abs(d.hi - mx) > 0.2) out.push("inverse domain high bound");
    if (ranPart.parts[0]!.lo !== p.lo) out.push("inverse range should start at the original domain's left end");
    return out;
  },
};

export const TRANSFORMATIONS = [trWriteEquation, trFRule, trPlot, trDescribe];
export const INVERSE_GRAPH = [igPoints, igReflect, igHlt, igDomainRange];
