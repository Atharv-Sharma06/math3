/** u1.piecewise-eval and u1.piecewise-graph. */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import { linearTex, num } from "@/lib/math/tex";
import type { AnswerSpec, Diagram, QuestionTemplate } from "../../types";
import { D, casesTex, choiceSpec, close, distinctInts, ev, flipBrackets, intervalAnswer, iv, ivNormalize, ivPlain, ivTex, mirrorIvs, polyImage, safe, type Iv, type Opt } from "./util";

const PE = "u1.piecewise-eval";
const PG = "u1.piecewise-graph";

/* ------------------------------------------------------------------ */
/* Evaluation pieces                                                   */
/* ------------------------------------------------------------------ */

interface EPiece {
  kind: "lin" | "quad" | "abs" | "const";
  tex: string;
  /** For lin/quad/const: coefficients low-first. For abs: [c, a] meaning a|x| + c. */
  coef: number[];
  ev: (x: Frac) => Frac;
}

function makeEPiece(rng: Rng, kind: EPiece["kind"]): EPiece {
  if (kind === "lin") {
    const m = rng.nonZero(4);
    const c = rng.nonZero(9);
    return { kind, tex: linearTex(m, c), coef: [c, m], ev: (x) => x.mul(m).add(c) };
  }
  if (kind === "quad") {
    const a = rng.pick([1, -1, 2]);
    const b = rng.pick([0, 0, 2, -2, 4, -4]);
    const c = rng.nonZero(8);
    const p = new Poly([c, b, a]);
    return { kind, tex: p.toTex(), coef: [c, b, a], ev: (x) => p.evalFrac(x) };
  }
  if (kind === "abs") {
    const a = rng.pick([1, -1, 2, -2, 3]);
    const c = rng.nonZero(7);
    return { kind, tex: `${a === 1 ? "" : a === -1 ? "-" : a}\\left|x\\right| ${c < 0 ? "-" : "+"} ${Math.abs(c)}`, coef: [c, a], ev: (x) => x.abs().mul(a).add(c) };
  }
  const c = rng.nonZero(9);
  return { kind: "const", tex: `${c}`, coef: [c], ev: () => frac(c) };
}

const pieceIndex = (bounds: number[], incLeft: boolean[], x: number): number => {
  for (let i = 0; i < bounds.length; i++) if (x < bounds[i]! || (x === bounds[i] && incLeft[i])) return i;
  return bounds.length;
};

function condTex(i: number, n: number, bounds: number[], incLeft: boolean[]): string {
  if (i === 0) return `x ${incLeft[0] ? "\\le" : "<"} ${bounds[0]}`;
  if (i === n - 1) return `x ${incLeft[n - 2] ? ">" : "\\ge"} ${bounds[n - 2]}`;
  return `${bounds[i - 1]} ${incLeft[i - 1] ? "<" : "\\le"} x ${incLeft[i] ? "\\le" : "<"} ${bounds[i]}`;
}

/** Independent membership test for verify(). */
function condHolds(i: number, n: number, bounds: number[], incLeft: boolean[], x: number): boolean {
  const lowerOk = i === 0 ? true : incLeft[i - 1] ? x > bounds[i - 1]! : x >= bounds[i - 1]!;
  const upperOk = i === n - 1 ? true : incLeft[i] ? x <= bounds[i]! : x < bounds[i]!;
  return lowerOk && upperOk;
}

export const peEvaluate: QuestionTemplate = {
  id: `${PE}.evaluate`,
  skillId: PE,
  title: "Evaluate a piecewise function",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const n = difficulty <= 2 ? 2 : 3;
    const kindsFor = (): EPiece["kind"][] =>
      difficulty === 1 ? ["lin", "lin"] : difficulty === 2 ? rng.shuffle<EPiece["kind"]>(["lin", "quad", "abs", "const"]).slice(0, 2) : rng.shuffle<EPiece["kind"]>(["lin", "quad", "abs", "const", "lin"]).slice(0, 3);
    const pieces = kindsFor().map((k) => makeEPiece(rng, k));
    const bounds = distinctInts(rng, n - 1, -4, 4).sort((a, b) => a - b);
    if (n === 3 && bounds[1]! - bounds[0]! < 2) bounds[1] = bounds[0]! + 2;
    const incLeft = bounds.map(() => rng.chance(0.5));
    const rows = pieces.map((p, i) => ({ expr: p.tex, cond: condTex(i, n, bounds, incLeft) }));
    // Choose inputs.
    const interiorX = (): number => {
      const cands: number[] = [];
      for (let x = -8; x <= 8; x++) if (!bounds.includes(x)) cands.push(x);
      return rng.pick(cands);
    };
    const pickX = (): number => (difficulty >= 2 && rng.chance(0.6) ? rng.pick(bounds) : interiorX());
    const evalAt = (x: number): { v: Frac; i: number } => {
      const i = pieceIndex(bounds, incLeft, x);
      return { v: pieces[i]!.ev(frac(x)), i };
    };
    const neighbor = (x: number, i: number): Frac => {
      const j = bounds.includes(x) ? (i === 0 || (i < n - 1 && rng.chance(0.5)) ? i + 1 : i - 1) : i === n - 1 ? i - 1 : i + 1;
      return pieces[j]!.ev(frac(x));
    };
    const header = `$$f(x) = ${casesTex(rows)}$$`;
    if (difficulty <= 3) {
      const x = pickX();
      const { v, i } = evalAt(x);
      const wrong = neighbor(x, i);
      const answer: AnswerSpec = { kind: "numeric", value: v.toNumber(), exact: v.toString() };
      return {
        prompt: `${header}\n\nFind $f(${x})$.`,
        answer,
        answerDisplay: num(v),
        hints: [`Decide which condition the input $x = ${x}$ satisfies — pay attention to $<$ versus $\\le$.`, `$x = ${x}$ belongs to the piece with $${rows[i]!.cond}$, so use $${rows[i]!.expr}$.`],
        solution: [
          { text: `Check the conditions for $x = ${x}$.`, math: `${x}\\ \\text{satisfies}\\ ${rows[i]!.cond}` },
          { text: "Substitute into that piece only.", math: `f(${x}) = ${pieces[i]!.tex.replace(/x/g, `(${x})`)} = ${num(v)}` },
        ],
        distractors: safe(answer, [
          ...(x !== v.toNumber() ? [D(String(x), "concept-misread", "$x$ is the input; $f(x)$ is the output of the piece that applies.")] : []),
          D(wrong.toString(), "concept-misread", bounds.includes(x) ? "At a boundary, the inequality tells you which piece owns the point: $\\le$ and $\\ge$ include it; $<$ and $>$ do not." : "You used a piece whose condition $x$ does not satisfy."),
          ...(v.isZero() ? [] : [D(v.neg().toString(), "sign-error", "Check the signs when you substitute a negative number or subtract.")]),
          ...(pieces[i]!.kind === "quad" && x < 0 ? [D(pieces[i]!.ev(frac(x)).sub(pieces[i]!.coef[2]! * 2 * x * x).toString(), "order-of-operations", "$(-3)^2 = 9$: a negative number squared is positive.")] : []),
        ]),
        misconceptions: ["concept-misread", "order-of-operations"],
        params: { bounds, incLeft, pieces: pieces.map((p) => ({ kind: p.kind, coef: p.coef })), xs: [x], mode: "single" },
      };
    }
    // Level 4: f(p) + f(q) with different pieces (at least one at a boundary).
    let p = pickX();
    let q = pickX();
    for (let g = 0; g < 50 && (pieceIndex(bounds, incLeft, p) === pieceIndex(bounds, incLeft, q) || p === q); g++) {
      p = pickX();
      q = pickX();
    }
    const a = evalAt(p);
    const b = evalAt(q);
    const total = a.v.add(b.v);
    const answer: AnswerSpec = { kind: "numeric", value: total.toNumber(), exact: total.toString() };
    return {
      prompt: `${header}\n\nFind $f(${p}) + f(${q})$.`,
      answer,
      answerDisplay: num(total),
      hints: ["Find each value separately, choosing the correct piece for each input.", `$f(${p})$ uses $${rows[a.i]!.expr}$ and $f(${q})$ uses $${rows[b.i]!.expr}$.`],
      solution: [
        { text: `Evaluate $f(${p})$: it satisfies $${rows[a.i]!.cond}$.`, math: `f(${p}) = ${num(a.v)}` },
        { text: `Evaluate $f(${q})$: it satisfies $${rows[b.i]!.cond}$.`, math: `f(${q}) = ${num(b.v)}` },
        { text: "Add the two outputs.", math: `${num(a.v)} + ${b.v.sign() < 0 ? `(${num(b.v)})` : num(b.v)} = ${num(total)}` },
      ],
      distractors: safe(answer, [
        D(neighbor(p, a.i).add(b.v).toString(), "concept-misread", `Re-check which piece $x = ${p}$ belongs to.`),
        D(a.v.add(neighbor(q, b.i)).toString(), "concept-misread", `Re-check which piece $x = ${q}$ belongs to.`),
        D(a.v.sub(b.v).toString(), "sign-error", "The problem asks for the SUM of the two outputs."),
      ]),
      misconceptions: ["concept-misread"],
      params: { bounds, incLeft, pieces: pieces.map((pc) => ({ kind: pc.kind, coef: pc.coef })), xs: [p, q], mode: "sum" },
    };
  },
  verify(q) {
    const p = q.params as { bounds: number[]; incLeft: boolean[]; pieces: { kind: string; coef: number[] }[]; xs: number[]; mode: string };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const n = p.pieces.length;
    const value = (x: number): number => {
      const hits = p.pieces.map((_, i) => i).filter((i) => condHolds(i, n, p.bounds, p.incLeft, x));
      if (hits.length !== 1) throw new Error(`x=${x} matches ${hits.length} pieces`);
      const pc = p.pieces[hits[0]!]!;
      if (pc.kind === "abs") return pc.coef[1]! * Math.abs(x) + pc.coef[0]!;
      return pc.coef.reduce((acc, c, k) => acc + c * x ** k, 0);
    };
    const expect = p.mode === "single" ? value(p.xs[0]!) : value(p.xs[0]!) + value(p.xs[1]!);
    return close(expect, q.answer.value) ? [] : [`expected ${expect}`];
  },
};

/* ------------------------------------------------------------------ */
/* Word problems                                                       */
/* ------------------------------------------------------------------ */

export const peWord: QuestionTemplate = {
  id: `${PE}.word-problem`,
  skillId: PE,
  title: "Piecewise functions in context",
  difficulties: [3, 4, 5],
  formats: ["word-problem", "numeric"],
  calculator: "optional",
  seconds: 120,
  generate({ rng, difficulty }) {
    const kind = difficulty === 4 ? "ship" : difficulty === 5 ? rng.pick(["pay-inverse", "plan-inverse"]) : rng.pick(["pay", "plan"]);
    if (kind === "pay" || kind === "pay-inverse") {
      const r = rng.pick([12, 14, 16, 18, 20, 22, 24, 26, 28]);
      const h = rng.int(41, 54);
      const pay = 40 * r + 1.5 * r * (h - 40);
      const formula = casesTex([
        { expr: `${r}h`, cond: "0 \\le h \\le 40" },
        { expr: `${40 * r} + ${1.5 * r}(h - 40)`, cond: "h > 40" },
      ]);
      const intro = `A worker earns \\$${r} per hour for the first 40 hours in a week and time-and-a-half (\\$${1.5 * r} per hour) for every hour beyond 40. Her weekly pay in dollars for $h$ hours is\n\n$$P(h) = ${formula}$$`;
      if (kind === "pay") {
        const answer: AnswerSpec = { kind: "numeric", value: pay, exact: String(pay) };
        return {
          prompt: `${intro}\n\nFind $P(${h})$, her pay for a ${h}-hour week, in dollars.`,
          answer,
          answerDisplay: `\\$${pay}`,
          inputHint: "Dollars, e.g. 640 or 640.50",
          hints: [`$h = ${h}$ is more than 40, so use the second piece.`, `$P(${h}) = ${40 * r} + ${1.5 * r}(${h} - 40)$. Do the parentheses first.`],
          solution: [
            { text: `Since ${h} > 40, use the overtime piece.`, math: `P(${h}) = ${40 * r} + ${1.5 * r}(${h} - 40)` },
            { text: "Parentheses, then multiply, then add.", math: `= ${40 * r} + ${1.5 * r}(${h - 40}) = ${40 * r} + ${1.5 * r * (h - 40)} = ${pay}` },
          ],
          distractors: safe(answer, [
            D(String(r * h), "concept-misread", "The extra hours beyond 40 are paid at the higher overtime rate."),
            D(String(1.5 * r * h), "concept-misread", "Overtime applies only to the hours beyond 40, not all of them."),
            D(String(40 * r + 1.5 * r * h), "order-of-operations", "The overtime hours are $h - 40$, not $h$."),
          ]),
          misconceptions: ["concept-misread", "order-of-operations"],
          params: { kind, r, h, pay },
        };
      }
      const answer: AnswerSpec = { kind: "numeric", value: h, exact: String(h) };
      return {
        prompt: `${intro}\n\nOne week she earned \\$${pay}. How many hours did she work?`,
        answer,
        answerDisplay: `${h}`,
        hints: [`Is \\$${pay} more than the pay for exactly 40 hours (\\$${40 * r})? That tells you which piece to use.`, `Solve $${40 * r} + ${1.5 * r}(h - 40) = ${pay}$.`],
        solution: [
          { text: `40 hours earns \\$${40 * r}, and she earned more than that, so use the overtime piece.`, math: `${40 * r} + ${1.5 * r}(h - 40) = ${pay}` },
          { text: "Subtract, then divide.", math: `${1.5 * r}(h - 40) = ${pay - 40 * r} \\;\\Rightarrow\\; h - 40 = ${h - 40}` },
          { text: "Solve for $h$.", math: `h = ${h}` },
        ],
        distractors: safe(answer, [
          D(String(pay / r), "concept-misread", "That divides by the regular rate for every hour, but overtime hours are paid more."),
          D(String(h - 40), "concept-misread", "That is the number of overtime hours; the question asks for the total hours."),
        ]),
        misconceptions: ["concept-misread"],
        params: { kind, r, h, pay },
      };
    }
    if (kind === "plan" || kind === "plan-inverse") {
      const F0 = rng.pick([20, 25, 30, 35, 40]);
      const G = rng.pick([2, 3, 4, 5]);
      const e = rng.pick([4, 5, 6, 8, 10]);
      const g = G + rng.int(2, 7);
      const cost = F0 + e * (g - G);
      const formula = casesTex([
        { expr: `${F0}`, cond: `0 \\le g \\le ${G}` },
        { expr: `${F0} + ${e}(g - ${G})`, cond: `g > ${G}` },
      ]);
      const intro = `A phone plan costs \\$${F0} per month and includes ${G} GB of data. Each additional GB costs \\$${e}. The monthly cost in dollars for $g$ GB of data is\n\n$$C(g) = ${formula}$$`;
      if (kind === "plan") {
        const answer: AnswerSpec = { kind: "numeric", value: cost, exact: String(cost) };
        return {
          prompt: `${intro}\n\nFind $C(${g})$ in dollars.`,
          answer,
          answerDisplay: `\\$${cost}`,
          hints: [`Is ${g} more than ${G}? Choose the matching piece.`, `$C(${g}) = ${F0} + ${e}(${g} - ${G})$.`],
          solution: [
            { text: `Since ${g} > ${G}, use the second piece.`, math: `C(${g}) = ${F0} + ${e}(${g} - ${G})` },
            { text: "Subtract inside the parentheses, multiply, then add.", math: `= ${F0} + ${e}(${g - G}) = ${F0} + ${e * (g - G)} = ${cost}` },
          ],
          distractors: safe(answer, [D(String(F0 + e * g), "order-of-operations", `Only the GB beyond ${G} are charged extra.`), D(String(F0), "concept-misread", `Because ${g} > ${G}, the extra charge applies.`)]),
          misconceptions: ["order-of-operations", "concept-misread"],
          params: { kind, F0, G, e, g, cost },
        };
      }
      const answer: AnswerSpec = { kind: "numeric", value: g, exact: String(g) };
      return {
        prompt: `${intro}\n\nOne month the bill was \\$${cost}. How many GB of data were used?`,
        answer,
        answerDisplay: `${g}`,
        hints: [`The base cost is \\$${F0}. A bill larger than that means the second piece applies.`, `Solve $${F0} + ${e}(g - ${G}) = ${cost}$.`],
        solution: [
          { text: `The bill is above \\$${F0}, so use the second piece.`, math: `${F0} + ${e}(g - ${G}) = ${cost}` },
          { text: "Subtract the base cost and divide by the extra rate.", math: `g - ${G} = \\frac{${cost - F0}}{${e}} = ${g - G}` },
          { text: "Solve for $g$.", math: `g = ${g}` },
        ],
        distractors: safe(answer, [D(String(g - G), "concept-misread", "That is the number of EXTRA GB. Add the included data back."), D(String(cost / e), "concept-misread", "The first piece is a flat fee; only the extra GB cost \\$" + e + " each.")]),
        misconceptions: ["concept-misread"],
        params: { kind, F0, G, e, g, cost },
      };
    }
    // shipping tiers (step function)
    const c1 = rng.int(4, 6);
    const c2 = c1 + rng.int(2, 4);
    const c3 = c2 + rng.int(2, 4);
    const c4 = c3 + rng.int(3, 6);
    const w = rng.pick([1, 3, 6, 2, 4, 7, 5]);
    const cost = w <= 1 ? c1 : w <= 3 ? c2 : w <= 6 ? c3 : c4;
    const formula = casesTex([
      { expr: `${c1}`, cond: "0 < w \\le 1" },
      { expr: `${c2}`, cond: "1 < w \\le 3" },
      { expr: `${c3}`, cond: "3 < w \\le 6" },
      { expr: `${c4}`, cond: "w > 6" },
    ]);
    const answer: AnswerSpec = { kind: "numeric", value: cost, exact: String(cost) };
    const wrongs = [c1, c2, c3, c4].filter((c) => c !== cost);
    return {
      prompt: `A shipping company charges by weight $w$ in pounds. The cost in dollars is\n\n$$S(w) = ${formula}$$\n\nFind $S(${w})$, the cost to ship a ${w}-pound package.`,
      answer,
      answerDisplay: `\\$${cost}`,
      hints: [`Find the row whose condition includes $w = ${w}$ — check carefully whether each boundary is $<$ or $\\le$.`, "Only one condition is true for a given weight."],
      solution: [
        { text: `Test $w = ${w}$ against each condition.`, math: `w = ${w} \\text{ satisfies } ${w <= 1 ? "0 < w \\le 1" : w <= 3 ? "1 < w \\le 3" : w <= 6 ? "3 < w \\le 6" : "w > 6"}` },
        { text: "Read the cost from that row.", math: `S(${w}) = ${cost}` },
      ],
      distractors: safe(answer, wrongs.map((c) => D(String(c), "concept-misread", "That is a different tier. Check the $<$ versus $\\le$ signs at the boundary."))),
      misconceptions: ["concept-misread"],
      params: { kind, c1, c2, c3, c4, w, cost },
    };
  },
  verify(q) {
    const p = q.params as { kind: string; r?: number; h?: number; pay?: number; F0?: number; G?: number; e?: number; g?: number; cost?: number; c1?: number; c2?: number; c3?: number; c4?: number; w?: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const v = q.answer.value;
    if (p.kind === "pay") return close(p.r! * 40 + 1.5 * p.r! * (p.h! - 40), v) ? [] : ["pay mismatch"];
    if (p.kind === "pay-inverse") return close(p.r! * 40 + 1.5 * p.r! * (v - 40), p.pay!) ? [] : ["hours do not give that pay"];
    if (p.kind === "plan") return close(p.F0! + p.e! * (p.g! - p.G!), v) ? [] : ["plan mismatch"];
    if (p.kind === "plan-inverse") return close(p.F0! + p.e! * (v - p.G!), p.cost!) ? [] : ["GB do not give that bill"];
    const w = p.w!;
    const expect = w <= 1 ? p.c1 : w <= 3 ? p.c2 : w <= 6 ? p.c3 : p.c4;
    return expect === v ? [] : ["shipping tier mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* Graph pieces                                                        */
/* ------------------------------------------------------------------ */

interface GP {
  poly: Poly;
  lo: number;
  hi: number;
  lc: boolean;
  hc: boolean;
}

function genGraphPieces(rng: Rng, n: number, opts: { quad: boolean; gaps: boolean }): GP[] {
  for (let attempt = 0; attempt < 500; attempt++) {
    const xs = distinctInts(rng, n + 1, -7, 7).sort((a, b) => a - b);
    if (xs.some((x, i) => i > 0 && x - xs[i - 1]! < 2)) continue;
    const pieces: GP[] = [];
    let ok = true;
    for (let i = 0; i < n && ok; i++) {
      const lo = xs[i]!;
      const hi = xs[i + 1]!;
      const w = hi - lo;
      const kinds = opts.quad ? ["lin", "lin", "const", "quad"] : ["lin", "lin", "const"];
      const kind = rng.pick(kinds);
      let poly: Poly;
      if (kind === "const") poly = new Poly([rng.int(-6, 6)]);
      else if (kind === "lin") {
        let m = rng.pick([frac(1), frac(-1), frac(2), frac(-2), frac(1, 2), frac(-1, 2)]);
        if (w % m.d !== 0) m = frac(m.sign() > 0 ? 1 : -1);
        const y0 = rng.int(-6, 6);
        poly = new Poly([frac(y0).sub(m.mul(lo)), m]);
      } else {
        const a = rng.pick([1, -1]);
        const v = lo + rng.int(1, w - 1);
        const k = rng.int(-5, 5);
        poly = new Poly([a * v * v + k, -2 * a * v, a]);
      }
      const ends = [poly.evalFrac(lo), poly.evalFrac(hi)];
      if (ends.some((e) => !e.isInteger() || Math.abs(e.toNumber()) > 7)) ok = false;
      pieces.push({ poly, lo, hi, lc: true, hc: true });
    }
    if (!ok) continue;
    for (let i = 0; i < n - 1; i++) {
      const t = rng.pick(opts.gaps ? ["A", "B", "C"] : ["A", "B"]);
      pieces[i]!.hc = t === "A";
      pieces[i + 1]!.lc = t === "B";
    }
    pieces[0]!.lc = rng.chance(0.85);
    pieces[n - 1]!.hc = rng.chance(0.85);
    return pieces;
  }
  throw new Error("genGraphPieces failed");
}

/** Value of the piecewise graph at x, or null where it is undefined. */
function gpValue(ps: GP[], x: number): Frac | null {
  for (const p of ps) if ((x > p.lo && x < p.hi) || (x === p.lo && p.lc) || (x === p.hi && p.hc)) return p.poly.evalFrac(x);
  return null;
}

const gpCurve = (ps: GP[]): Diagram => ({
  type: "graph",
  x: [-8, 8],
  y: [-8, 8],
  curves: [{ kind: "piecewise", pieces: ps.map((p) => ({ expr: p.poly.toPlain(), domain: [p.lo, p.hi] as [number, number], leftClosed: p.lc, rightClosed: p.hc })) }],
  caption: "A filled dot is part of the graph. An open dot is not.",
});

/* ------------------------------------------------------------------ */

export const peFromGraph: QuestionTemplate = {
  id: `${PE}.from-graph`,
  skillId: PE,
  title: "Read values from a piecewise graph",
  difficulties: [2, 3],
  formats: ["numeric", "graph-interpretation"],
  calculator: "none",
  seconds: 70,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 200; attempt++) {
      const ps = genGraphPieces(rng, 2 + (difficulty === 3 ? 1 : 0), { quad: false, gaps: false });
      // Query at a joint where the dot of one piece is filled (difficulty 3) or in a piece's interior (difficulty 2).
      const joints = ps.slice(0, -1).map((p) => p.hi);
      let x: number;
      if (difficulty === 3) {
        const j = rng.pick(joints);
        x = j;
      } else {
        const cands: number[] = [];
        for (let t = -7; t <= 7; t++) {
          const v = gpValue(ps, t);
          if (v && v.isInteger() && !joints.includes(t)) cands.push(t);
        }
        if (!cands.length) continue;
        x = rng.pick(cands);
      }
      const v = gpValue(ps, x);
      if (!v || !v.isInteger()) continue;
      const answer: AnswerSpec = { kind: "numeric", value: v.toNumber(), exact: v.toString() };
      // The y-value of the OTHER piece at the joint (open dot) is the classic wrong answer.
      const others = ps.filter((p) => (x === p.lo || x === p.hi) && !((x > p.lo && x < p.hi) || (x === p.lo && p.lc) || (x === p.hi && p.hc))).map((p) => p.poly.evalFrac(x));
      return {
        prompt: `The graph of a piecewise function $f$ is shown. Find $f(${x})$.`,
        diagram: gpCurve(ps),
        answer,
        answerDisplay: num(v),
        hints: [`Find $x = ${x}$ on the horizontal axis and look for the point of the graph directly above or below it.`, "An open dot is NOT part of the graph; the value of $f$ there is the $y$-coordinate of the FILLED dot (or the curve) at that $x$."],
        solution: [
          { text: `Go to $x = ${x}$ and find the point that belongs to the graph (filled dot or solid curve).` },
          { text: "Read its $y$-coordinate.", math: `f(${x}) = ${num(v)}` },
        ],
        distractors: safe(answer, [...others.map((o) => D(o.toString(), "concept-misread", "That is the height of the OPEN dot. An open dot is not part of the graph, so look for the filled dot at this $x$.")), D(String(x), "concept-misread", "$x$ is the input; $f(x)$ is the height of the graph."), ...(v.isZero() ? [] : [D(v.neg().toString(), "sign-error", "Read the sign of the $y$-coordinate carefully: above the axis is positive.")])]),
        misconceptions: ["concept-misread"],
        params: { pieces: ps.map((p) => ({ expr: p.poly.toPlain(), lo: p.lo, hi: p.hi, lc: p.lc, hc: p.hc })), x },
      };
    }
    throw new Error("peFromGraph failed");
  },
  verify(q) {
    const p = q.params as { pieces: { expr: string; lo: number; hi: number; lc: boolean; hc: boolean }[]; x: number };
    if (q.answer.kind !== "numeric") return ["not numeric"];
    const hits = p.pieces.filter((pc) => (p.x > pc.lo && p.x < pc.hi) || (p.x === pc.lo && pc.lc) || (p.x === pc.hi && pc.hc));
    if (hits.length !== 1) return [`x=${p.x} matches ${hits.length} pieces`];
    return close(ev(hits[0]!.expr, { x: p.x }), q.answer.value) ? [] : ["value mismatch"];
  },
};

/* ------------------------------------------------------------------ */

export const pgDomainRange: QuestionTemplate = {
  id: `${PG}.domain-range`,
  skillId: PG,
  title: "Domain and range of a piecewise graph",
  difficulties: [2, 3, 4, 5],
  formats: ["interval", "graph-interpretation"],
  calculator: "none",
  seconds: 110,
  generate({ rng, difficulty }) {
    const n = difficulty === 2 ? 2 : difficulty === 5 ? 4 : 3;
    const ps = genGraphPieces(rng, n, { quad: difficulty >= 4, gaps: difficulty >= 3 });
    const askDomain = difficulty === 2 ? rng.chance(0.4) : difficulty === 5 ? false : rng.chance(0.4);
    const dom: Iv[] = ps.map((p) => iv(p.lo, p.hi, p.lc, p.hc));
    const ran: Iv[] = ps.map((p) => polyImage(p.poly, p.lo, p.hi, p.lc, p.hc));
    const parts = askDomain ? dom : ran;
    const answer = intervalAnswer(parts, { notation: "interval" });
    const norm = ivNormalize(parts);
    const hull = iv(norm[0]!.lo, norm[norm.length - 1]!.hi, norm[0]!.lc, norm[norm.length - 1]!.hc);
    const other = askDomain ? ran : dom;
    const word = askDomain ? "domain" : "range";
    const ds = [
      ...(norm.length > 1 ? [D(ivPlain([hull]), "interval-notation", "The graph has a gap, so the answer is a union of separate intervals, not one interval from the lowest to the highest value.")] : []),
      D(ivPlain(flipBrackets(parts)), "interval-notation", "Right endpoints, wrong brackets: filled dot → bracket, open dot → parenthesis. A value reached by ANY piece is included."),
      D(ivPlain(other), "concept-misread", askDomain ? "That is the range ($y$-values). The domain is the set of $x$-values." : "That is the domain ($x$-values). The range is the set of $y$-values."),
      D(ivPlain([parts[0]!]), "concept-misread", "Combine ALL the pieces, not just the first one."),
      D(ivPlain(mirrorIvs(parts)), "sign-error", "Check the signs of your endpoints against the axes."),
    ];
    return {
      prompt: `The graph of a piecewise function $f$ is shown. Find the ${word} of $f$ in interval notation.`,
      diagram: gpCurve(ps),
      answer,
      answerDisplay: ivTex(parts),
      inputHint: "Interval notation, joining pieces with U, e.g. [-5, -2) U (0, 4]",
      hints: [
        askDomain ? "Read the $x$-values covered by each piece, left to right. Watch for gaps and open dots." : "Read the $y$-values covered by each piece, bottom to top; if pieces overlap in height, count each value once.",
        "A value is included if ANY piece reaches it with a filled dot (or an unbroken curve).",
        "Write the union of the intervals, merging any that overlap or touch.",
      ],
      solution: [
        { text: `List the ${word} contributed by each piece.`, math: parts.map((p) => ivTex([p])).join(",\\;\\ ") },
        { text: "Combine them, merging overlaps and keeping the gaps.", math: ivTex(parts) },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["interval-notation", "concept-misread"],
      params: { pieces: ps.map((p) => ({ expr: p.poly.toPlain(), lo: p.lo, hi: p.hi, lc: p.lc, hc: p.hc })), ask: word },
    };
  },
  verify(q) {
    const p = q.params as { pieces: { expr: string; lo: number; hi: number; lc: boolean; hc: boolean }[]; ask: string };
    if (q.answer.kind !== "interval") return ["not interval"];
    const parts = q.answer.parts;
    const inP = (x: number) => parts.some((s) => (x > s.lo + 1e-9 || (s.loClosed && Math.abs(x - s.lo) < 1e-9)) && (x < s.hi - 1e-9 || (s.hiClosed && Math.abs(x - s.hi) < 1e-9)));
    const out: string[] = [];
    if (p.ask === "domain") {
      for (let i = -160; i <= 160; i++) {
        const x = i / 20;
        const covered = p.pieces.some((pc) => (x > pc.lo && x < pc.hi) || (x === pc.lo && pc.lc) || (x === pc.hi && pc.hc));
        if (covered !== inP(x)) out.push(`x=${x}: covered=${covered}`);
      }
    } else {
      for (const pc of p.pieces) {
        for (let i = 1; i < 40; i++) {
          const x = pc.lo + ((pc.hi - pc.lo) * i) / 40;
          if (!inP(ev(pc.expr, { x }))) out.push(`value at x=${x} outside the range`);
        }
        // Closed endpoints must be in the range.
        if (pc.lc && !inP(ev(pc.expr, { x: pc.lo }))) out.push("closed left end missing");
        if (pc.hc && !inP(ev(pc.expr, { x: pc.hi }))) out.push("closed right end missing");
      }
    }
    return out.slice(0, 3);
  },
};

/* ------------------------------------------------------------------ */

export const pgReadRule: QuestionTemplate = {
  id: `${PG}.read-rule`,
  skillId: PG,
  title: "Write the rule of a piecewise graph",
  difficulties: [3, 4, 5],
  formats: ["multiple-choice", "graph-interpretation"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const n = difficulty === 3 ? 2 : 3;
    const ps = genGraphPieces(rng, n, { quad: false, gaps: false });
    // The rule is defined on all of R, so let the graph run off both sides of the window.
    ps[0]!.lo = -9;
    ps[n - 1]!.hi = 9;
    const ruleRows = (pieces: GP[]): { expr: string; cond: string }[] =>
      pieces.map((p, i) => {
        let cond: string;
        if (i === 0) cond = `x ${p.hc ? "\\le" : "<"} ${p.hi}`;
        else if (i === n - 1) cond = `x ${p.lc ? "\\ge" : ">"} ${p.lo}`;
        else cond = `${p.lo} ${p.lc ? "\\le" : "<"} x ${p.hc ? "\\le" : "<"} ${p.hi}`;
        return { expr: p.poly.toTex(), cond };
      });
    const rule = (pieces: GP[]): string => `f(x) = ${casesTex(ruleRows(pieces))}`;
    const clone = (list: GP[]): GP[] => list.map((p) => ({ ...p }));
    // Wrong rules.
    const w1 = clone(ps); // move the boundary owner at the first joint
    w1[0]!.hc = !w1[0]!.hc;
    w1[1]!.lc = !w1[1]!.lc;
    const w2 = clone(ps); // negate the slope of the last piece's equation (when not constant)
    const lastIdx = n - 1;
    const lp = w2[lastIdx]!.poly;
    w2[lastIdx]!.poly = lp.degree() >= 1 ? new Poly([lp.coeff(0).add(lp.coeff(1).mul(2 * w2[lastIdx]!.lo)), lp.coeff(1).neg()]) : new Poly([lp.coeff(0).add(1)]);
    const w3 = clone(ps); // shift the first equation by 1
    w3[0]!.poly = w3[0]!.poly.add(new Poly([rng.pick([1, -1, 2])]));
    const correct: Opt = { label: `$${rule(ps)}$` };
    const wrongs: Opt[] = [
      { label: `$${rule(w1)}$`, misconception: "concept-misread", feedback: "Check which piece owns the point at the boundary: the FILLED dot decides the inequality that gets the equals sign." },
      { label: `$${rule(w2)}$`, misconception: "sign-error", feedback: "Check the slope and intercept of the last piece by testing a point that lies on its line." },
      { label: `$${rule(w3)}$`, misconception: "arithmetic", feedback: "Test a point on the first piece: it should satisfy the first equation exactly." },
    ];
    return {
      prompt: "Which rule matches the graph of $f$?",
      diagram: gpCurve(ps),
      answer: choiceSpec(rng, correct, wrongs),
      answerDisplay: rule(ps),
      hints: ["Find the equation of each piece from two points on it (slope, then intercept).", "Then use the dots: a filled dot at a boundary goes with $\\le$ or $\\ge$; an open dot goes with $<$ or $>$."],
      solution: [
        ...ruleRows(ps).map((r, i) => ({ text: `Piece ${i + 1}: its equation (from two points on it) is $y = ${r.expr}$, used when $${r.cond}$.` })),
        { text: "Assemble the pieces into one rule.", math: rule(ps) },
      ],
      misconceptions: ["concept-misread", "sign-error"],
      params: { pieces: ps.map((p) => ({ expr: p.poly.toPlain(), lo: p.lo, hi: p.hi })), n },
    };
  },
  verify(q) {
    const p = q.params as { pieces: { expr: string; lo: number; hi: number }[]; n: number };
    // Adjacent pieces must meet at the shared boundary x.
    return p.pieces.slice(1).every((pc, i) => pc.lo === p.pieces[i]!.hi) ? [] : ["pieces are not adjacent"];
  },
};

export const PIECEWISE_EVAL = [peEvaluate, peWord, peFromGraph];
export const PIECEWISE_GRAPH = [pgDomainRange, pgReadRule];
