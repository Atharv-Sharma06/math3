import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import { num } from "@/lib/math/tex";
import type { Rng } from "@/lib/math/rng";
import type { IntervalPart, QuestionTemplate } from "../../types";
import { Retry, derivative, distinctInts, factoredPlain, factoredTex, ivTex, polyFromRoots, polyGraph, root, withRetry, type Root } from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const SKILL = "u2.poly-extrema-intervals";

/* ------------------------------------------------------------------ */
/* Build a polynomial from its critical points                         */
/* ------------------------------------------------------------------ */

interface Critical {
  t: number;
  m: number;
}

interface Built {
  poly: Poly;
  /** Local extrema (odd multiplicity critical points) with their kind and exact value. */
  turning: { x: number; y: number; kind: "max" | "min" }[];
  crit: Critical[];
}

/** f' = k * prod (x - t)^m, f = integral + C. Returns null unless every turning value is a modest integer. */
function fromCritical(k: Frac, crit: Critical[], C: number): Built | null {
  let d = new Poly([k]);
  for (const c of crit) d = d.mul(new Poly([-c.t, 1]).pow(c.m));
  const coeffs: Frac[] = [frac(C)];
  d.c.forEach((v, i) => coeffs.push(v.div(i + 1)));
  const poly = new Poly(coeffs);
  const dp = derivative(poly);
  const turning: Built["turning"] = [];
  for (const c of crit) {
    if (c.m % 2 === 0) continue;
    const y = poly.evalFrac(c.t);
    if (!y.isInteger() || Math.abs(y.toNumber()) > 40) return null;
    const left = dp.eval(c.t - 0.01);
    turning.push({ x: c.t, y: y.toNumber(), kind: left > 0 ? "max" : "min" });
  }
  // Coefficients should stay presentable even though only the graph is shown.
  return { poly, turning, crit };
}

function buildPoly(rng: Rng, crit: Critical[]): Built {
  const ks = [1, -1, 2, -2, 3, -3, 4, -4, 6, -6, 8, -8, 12, -12, 5, -5, 10, -10, 24, -24, 20, -20, 30, -30, 60, -60];
  for (const k of rng.shuffle(ks)) {
    for (const C of rng.shuffle([-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8])) {
      const b = fromCritical(frac(k), crit, C);
      if (b) return b;
    }
  }
  throw new Retry();
}

/** Intervals of increase (+1) or decrease (-1) of f, merging across flat (non-turning) critical points. */
function monotoneParts(poly: Poly, crit: Critical[], dir: 1 | -1): IntervalPart[] {
  const ts = [...new Set(crit.map((c) => c.t))].sort((a, b) => a - b);
  const dp = derivative(poly);
  const pts = [-Infinity, ...ts, Infinity];
  const parts: IntervalPart[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const lo = pts[i]!;
    const hi = pts[i + 1]!;
    const mid = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2;
    if (Math.sign(dp.eval(mid)) === dir) parts.push({ lo, hi, loClosed: Number.isFinite(lo), hiClosed: Number.isFinite(hi) });
  }
  // Merge touching parts (a flat spot is not a turning point, so the interval continues through it).
  const out: IntervalPart[] = [];
  for (const p of parts) {
    const last = out[out.length - 1];
    if (last && last.hi === p.lo) {
      last.hi = p.hi;
      last.hiClosed = p.hiClosed;
    } else out.push({ ...p });
  }
  return out;
}

const partToText = (parts: IntervalPart[]) =>
  parts.map((p) => `${p.loClosed ? "[" : "("}${p.lo === -Infinity ? "-inf" : p.lo}, ${p.hi === Infinity ? "inf" : p.hi}${p.hiClosed ? "]" : ")"}`).join(" U ");

/* ------------------------------------------------------------------ */

export const increasingIntervals: QuestionTemplate = {
  id: `${SKILL}.increasing-intervals`,
  skillId: SKILL,
  title: "Intervals of increase and decrease from a graph",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["graph-interpretation", "interval"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let crit: Critical[];
      if (difficulty === 1) {
        crit = [{ t: rng.int(-3, 3), m: 1 }];
      } else if (difficulty === 2) {
        const [t1, t2] = distinctInts(rng, 2, 4, true);
        if (t2! - t1! > 5) throw new Retry();
        crit = [{ t: t1!, m: 1 }, { t: t2!, m: 1 }];
      } else if (difficulty === 3) {
        const ts = distinctInts(rng, rng.pick([2, 3]), 4, true);
        crit = ts.map((t) => ({ t, m: 1 }));
      } else if (difficulty === 4) {
        const ts = distinctInts(rng, 3, 4, true);
        if (ts[2]! - ts[0]! > 6) throw new Retry();
        crit = ts.map((t) => ({ t, m: 1 }));
      } else {
        // A flat spot (double root of f') is NOT a turning point.
        const ts = distinctInts(rng, 3, 4, true);
        const flat = rng.int(0, 2);
        crit = ts.map((t, i) => ({ t, m: i === flat ? 2 : 1 }));
      }
      const b = buildPoly(rng, crit);
      const { poly, turning } = b;
      const dir: 1 | -1 = rng.sign();
      const parts = monotoneParts(poly, crit, dir);
      if (parts.length === 0) throw new Retry();
      const ts = crit.map((c) => c.t);
      const lo = Math.max(-8, Math.min(...ts) - 3);
      const hi = Math.min(8, Math.max(...ts) + 3);
      const plain = poly.toPlain();
      const diagram = polyGraph(
        (x) => poly.eval(x),
        plain,
        lo,
        hi,
        {
          points: [
            ...turning.map((p) => ({ x: p.x, y: p.y, label: `(${p.x}, ${p.y})`, tone: "accent" as const })),
            ...(difficulty === 5 ? crit.filter((c) => c.m % 2 === 0).map((c) => ({ x: c.t, y: poly.evalFrac(c.t).toNumber(), tone: "muted" as const })) : []),
          ],
        },
        [Math.min(...ts) - 1.4, Math.max(...ts) + 1.4],
        turning.map((p) => p.y),
      );
      const word = dir === 1 ? "increasing" : "decreasing";
      const other = dir === 1 ? "decreasing" : "increasing";
      const otherParts = monotoneParts(poly, crit, (-dir) as 1 | -1);
      return {
        prompt: `The graph of a polynomial function $f$ is shown with its turning points labeled.\n\nUse interval notation to state where $f$ is **${word}**.`,
        diagram,
        answer: { kind: "interval", parts, notation: "interval", display: ivTex(parts) },
        answerDisplay: ivTex(parts),
        inputHint: "Use x-values in interval notation, like (-inf, 2] U [5, inf)",
        hints: [
          "Read the graph from left to right. It is increasing where it rises and decreasing where it falls.",
          "The intervals are described by $x$-values, not $y$-values. The turning points mark where the direction changes.",
          difficulty === 5 ? "A flat spot where the graph flattens but keeps going in the same direction is NOT a turning point, so the interval continues through it." : `Use brackets at the turning points (the function still takes the value there) and parentheses at $\\pm\\infty$.`,
        ],
        solution: [
          { text: `Trace the curve from left to right and mark where it changes direction: ${turning.map((p) => `$x = ${p.x}$ (local ${p.kind === "max" ? "maximum" : "minimum"})`).join(", ")}.` },
          { text: `It is ${word} on ${parts.map((p) => `$${ivTex([p])}$`).join(" and ")}, and ${other} on ${otherParts.length ? otherParts.map((p) => `$${ivTex([p])}$`).join(" and ") : "no interval"}.` },
          { text: "Write the answer with $x$-values, using brackets at the turning points.", math: ivTex(parts) },
        ],
        distractors: [],
        misconceptions: ["interval-notation", "concept-misread"],
        params: { plain, dir, answer: partToText(parts) },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string; dir: 1 | -1 };
    if (q.answer.kind !== "interval") return ["expected interval"];
    const f = parseExpression(p.plain, ["x"]);
    const val = (x: number) => {
      const v = evaluate(f, { x });
      return typeof v === "number" ? v : NaN;
    };
    const inside = (x: number) => (q.answer as { parts: IntervalPart[] }).parts.some((pt) => x > pt.lo && x < pt.hi);
    const problems: string[] = [];
    for (let x = -9.05; x <= 9.05; x += 0.173) {
      const slope = val(x + 1e-5) - val(x - 1e-5);
      if (Math.abs(slope) < 1e-9) continue;
      if (inside(x) !== (Math.sign(slope) === p.dir)) problems.push(`x=${x.toFixed(2)} slope sign disagrees`);
    }
    return problems.slice(0, 3);
  },
};

/* ------------------------------------------------------------------ */

export const rangeFromGraph: QuestionTemplate = {
  id: `${SKILL}.range-from-graph`,
  skillId: SKILL,
  title: "Range and extrema from a graph",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["graph-interpretation", "interval"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      let crit: Critical[];
      if (difficulty === 1) crit = [{ t: rng.int(-3, 3), m: 1 }];
      else if (difficulty === 2) {
        const [t1, t2] = distinctInts(rng, 2, 4, true);
        crit = [{ t: t1!, m: 1 }, { t: t2!, m: 1 }];
      } else if (difficulty === 3) {
        const ts = distinctInts(rng, 3, 4, true);
        if (ts[2]! - ts[0]! > 6) throw new Retry();
        crit = ts.map((t) => ({ t, m: 1 }));
      } else if (difficulty === 4) {
        const ts = distinctInts(rng, 3, 5, true);
        if (ts[2]! - ts[0]! > 7) throw new Retry();
        crit = ts.map((t) => ({ t, m: 1 }));
      } else {
        // Wider spread, and the graph must open DOWNWARD (a negative leading coefficient).
        const ts = distinctInts(rng, 3, 4, true);
        if (ts[2]! - ts[0]! > 6) throw new Retry();
        crit = ts.map((t) => ({ t, m: 1 }));
      }
      const b = buildPoly(rng, crit);
      const { poly, turning } = b;
      const deg = poly.degree();
      if (difficulty === 5 && poly.leading().sign() > 0) throw new Retry();
      const lead = poly.leading().sign();
      let parts: IntervalPart[];
      let global = "";
      if (deg % 2 === 1) {
        parts = [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }];
        global = "An odd-degree polynomial has opposite end behavior, so its outputs cover every real number.";
      } else if (lead > 0) {
        const m = Math.min(...turning.filter((p) => p.kind === "min").map((p) => p.y));
        parts = [{ lo: m, hi: Infinity, loClosed: true, hiClosed: false }];
        global = `Both ends rise and the lowest point of the graph is $y = ${m}$ (the smallest of the local minima).`;
      } else {
        const m = Math.max(...turning.filter((p) => p.kind === "max").map((p) => p.y));
        parts = [{ lo: -Infinity, hi: m, loClosed: false, hiClosed: true }];
        global = `Both ends fall and the highest point of the graph is $y = ${m}$ (the largest of the local maxima).`;
      }
      if (difficulty >= 4 && deg % 2 === 1) throw new Retry();
      // Make the extremes differ at d>=4 so the student must compare them.
      const sameVals = new Set(turning.filter((p) => p.kind === (lead > 0 ? "min" : "max")).map((p) => p.y)).size;
      if (difficulty >= 4 && deg === 4 && sameVals < 2) throw new Retry();
      const ts = crit.map((c) => c.t);
      const lo = Math.max(-8, Math.min(...ts) - 3);
      const hi = Math.min(8, Math.max(...ts) + 3);
      const plain = poly.toPlain();
      const diagram = polyGraph(
        (x) => poly.eval(x),
        plain,
        lo,
        hi,
        { points: turning.map((p) => ({ x: p.x, y: p.y, label: `(${p.x}, ${p.y})`, tone: "accent" as const })) },
        [Math.min(...ts) - 1.4, Math.max(...ts) + 1.4],
        turning.map((p) => p.y),
      );
      return {
        prompt: `The graph of a polynomial function $f$ is shown with its turning points labeled.\n\nState the **range** of $f$ in interval notation.`,
        diagram,
        answer: { kind: "interval", parts, notation: "interval", display: ivTex(parts) },
        answerDisplay: ivTex(parts),
        inputHint: "Use y-values in interval notation, like [-3, inf)",
        hints: [
          "The range is the set of $y$-values the graph reaches.",
          deg % 2 === 1 ? "Look at the end behavior: if one end goes up forever and the other down forever, every $y$-value is reached." : "If both ends go the same direction, the graph has an absolute highest or lowest point. Compare the turning points.",
          "Use a bracket at an extreme value that the graph actually reaches, and a parenthesis at infinity.",
        ],
        solution: [
          { text: `Look at the end behavior: the ends ${deg % 2 === 1 ? "go in opposite directions" : `both ${lead > 0 ? "rise" : "fall"}`}.` },
          { text: global },
          { text: "Write the range using $y$-values.", math: ivTex(parts) },
        ],
        misconceptions: ["interval-notation", "end-behavior"],
        params: { plain, deg, lead },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string };
    if (q.answer.kind !== "interval") return ["expected interval"];
    const f = parseExpression(p.plain, ["x"]);
    let min = Infinity;
    let max = -Infinity;
    for (let x = -100; x <= 100; x += 0.01) {
      const v = evaluate(f, { x });
      if (typeof v === "number") {
        min = Math.min(min, v);
        max = Math.max(max, v);
      }
    }
    const part = q.answer.parts[0]!;
    const problems: string[] = [];
    if (Number.isFinite(part.lo) && Math.abs(min - part.lo) > 0.02) problems.push(`min ${min} vs ${part.lo}`);
    if (!Number.isFinite(part.lo) && min > -200) problems.push("expected unbounded below");
    if (Number.isFinite(part.hi) && Math.abs(max - part.hi) > 0.02) problems.push(`max ${max} vs ${part.hi}`);
    if (!Number.isFinite(part.hi) && max < 200) problems.push("expected unbounded above");
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const signIntervals: QuestionTemplate = {
  id: `${SKILL}.sign-intervals`,
  skillId: SKILL,
  title: "Where is the polynomial positive or negative?",
  difficulties: [2, 3, 4, 5],
  formats: ["interval", "expression"],
  calculator: "none",
  seconds: 110,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const mults = difficulty === 2 ? [1, 1, 1] : difficulty === 3 ? rng.pick([[1, 2, 1], [2, 1], [1, 1, 2]]) : difficulty === 4 ? rng.pick([[1, 3, 2], [3, 1, 1], [2, 1, 3]]) : rng.pick([[2, 1, 1, 1], [1, 2, 3], [3, 2, 1], [2, 2, 1]]);
      const rs = distinctInts(rng, mults.length, 6, true);
      const roots: Root[] = rs.map((r, i) => root(r, mults[i]!));
      const a = frac(rng.pick(difficulty <= 2 ? [1, -1] : [-3, -2, -1, 1, 2, 3]));
      const poly = polyFromRoots(a, roots);
      const askPositive = rng.chance(0.5);
      const nonStrict = difficulty === 5;
      const sign = (x: number) => Math.sign(poly.eval(x));
      const want = askPositive ? 1 : -1;
      const pts = [-Infinity, ...rs, Infinity];
      const parts: IntervalPart[] = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const lo = pts[i]!;
        const hi = pts[i + 1]!;
        const mid = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2;
        if (sign(mid) === want) parts.push({ lo, hi, loClosed: nonStrict && Number.isFinite(lo), hiClosed: nonStrict && Number.isFinite(hi) });
      }
      if (parts.length === 0) throw new Retry();
      if (nonStrict) {
        // Isolated zeros (a bounce with the wrong sign on both sides) would be single points: avoid.
        for (const r of rs) {
          const touched = parts.some((p) => p.lo === r || p.hi === r);
          if (!touched) throw new Retry();
        }
      }
      if (nonStrict) {
        // Merge neighbours that share a closed endpoint, e.g. (-inf, -4] U [-4, 0] becomes (-inf, 0].
        for (let i = parts.length - 2; i >= 0; i--) {
          const a = parts[i]!;
          const b = parts[i + 1]!;
          if (a.hi === b.lo && a.hiClosed && b.loClosed) parts.splice(i, 2, { lo: a.lo, hi: b.hi, loClosed: a.loClosed, hiClosed: b.hiClosed });
        }
      }
      const rel = nonStrict ? (askPositive ? "\\ge" : "\\le") : askPositive ? ">" : "<";
      const relWord = nonStrict ? (askPositive ? "greater than or equal to 0" : "less than or equal to 0") : askPositive ? "positive" : "negative";
      const nodes: string[] = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const lo = pts[i]!;
        const hi = pts[i + 1]!;
        const mid = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2;
        const sg = sign(mid) > 0 ? "+" : "-";
        nodes.push(`$${ivTex([{ lo, hi, loClosed: false, hiClosed: false }])}$: ${sg}`);
      }
      return {
        prompt: `For $f(x) = ${factoredTex(a, roots)}$, find all $x$ for which $f(x) ${rel} 0$. Write the answer in interval notation.`,
        answer: { kind: "interval", parts, notation: "interval", display: ivTex(parts) },
        answerDisplay: ivTex(parts),
        inputHint: "Use interval notation, like (-inf, -2) U (1, 4)",
        hints: [
          "Find the zeros first. They split the number line into intervals where $f$ keeps one sign.",
          "Test one point in each interval (or track the sign through each factor). Remember: the sign changes at a zero of ODD multiplicity and stays the same at an EVEN one.",
          nonStrict ? "Because the inequality includes 0, the zeros themselves are included (square brackets)." : "The inequality is strict, so the zeros are NOT included, even on a bounce.",
        ],
        solution: [
          { text: "The zeros split the real line into intervals.", math: rs.map((r) => `x = ${r}`).join(",\\ ") },
          { text: `The end behavior and multiplicities give the signs: ${nodes.join("; ")}.` },
          { text: `Keep the intervals where $f$ is ${relWord}.`, math: ivTex(parts) },
        ],
        misconceptions: ["inequality-direction", "multiplicity-behavior", "interval-notation"],
        params: { plain: factoredPlain(a, roots), want, nonStrict, zeros: rs },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string; want: number; nonStrict: boolean; zeros: number[] };
    if (q.answer.kind !== "interval") return ["expected interval"];
    const f = parseExpression(p.plain, ["x"]);
    const parts = q.answer.parts;
    const problems: string[] = [];
    // Endpoints: a zero is in the solution set exactly when the inequality is non-strict.
    for (const z of p.zeros) {
      const included = parts.some((pt) => (z > pt.lo || (z === pt.lo && pt.loClosed)) && (z < pt.hi || (z === pt.hi && pt.hiClosed)));
      if (included !== p.nonStrict) problems.push(`zero ${z} ${included ? "wrongly included" : "wrongly excluded"}`);
    }
    // Parts must be disjoint and non-touching-redundant (no overlapping or abutting closed copies).
    for (let i = 0; i + 1 < parts.length; i++) {
      const a = parts[i]!;
      const b = parts[i + 1]!;
      if (a.hi > b.lo || (a.hi === b.lo && a.hiClosed && b.loClosed)) problems.push("redundant/overlapping interval parts");
    }
    for (let x = -8.013; x <= 8.013; x += 0.0997) {
      const v = evaluate(f, { x });
      if (typeof v !== "number" || Math.abs(v) < 1e-9) continue;
      const inside = parts.some((pt) => x > pt.lo && x < pt.hi);
      if (inside !== (Math.sign(v) === p.want)) problems.push(`x=${x.toFixed(2)}`);
    }
    return problems.slice(0, 3);
  },
};

export const EXTREMA: QuestionTemplate[] = [increasingIntervals, rangeFromGraph, signIntervals];
void num;
