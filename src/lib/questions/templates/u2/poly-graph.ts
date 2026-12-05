import { Frac, frac } from "@/lib/math/frac";
import { Poly, divisors } from "@/lib/math/poly";
import type { Diagram, QuestionTemplate } from "../../types";
import type { MisconceptionId } from "../../misconceptions";
import { Retry, choiceSpec, distinctInts, factoredPlain, factoredTex, polyFromRoots, polyGraph, root, withRetry, type Root } from "./helpers";
import { evaluate, parseExpression } from "../../validate/parse";

const SKILL = "u2.poly-graph";

const evalPlain = (plain: string, x: number): number => {
  const v = evaluate(parseExpression(plain, ["x"]), { x });
  return typeof v === "number" ? v : NaN;
};

/* ------------------------------------------------------------------ */

export const matchGraph: QuestionTemplate = {
  id: `${SKILL}.match-graph`,
  skillId: SKILL,
  title: "Match a graph to its equation",
  difficulties: [2, 3, 4, 5],
  formats: ["graph-interpretation", "multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const nz = difficulty === 2 ? rng.int(2, 3) : difficulty === 3 ? 3 : rng.int(2, 3);
      const rs = distinctInts(rng, nz, 5, difficulty !== 5);
      if (rs.some((r, i) => i > 0 && r - rs[i - 1]! < 2)) throw new Retry();
      const multPool = difficulty === 2 ? [1, 1, 1, 2] : difficulty === 3 ? [1, 2, 1, 2] : [1, 2, 3, 2];
      const mults = rs.map(() => rng.pick(multPool));
      if (difficulty === 2) {
        if (mults.every((m) => m === 2)) throw new Retry();
      }
      if (difficulty >= 4 && !mults.some((m) => m === 3)) mults[rng.int(0, nz - 1)] = 3;
      if (difficulty >= 3 && new Set(mults).size < 2) throw new Retry();
      const deg = mults.reduce((s, m) => s + m, 0);
      if (deg > 6) throw new Retry();
      const roots: Root[] = rs.map((r, i) => root(r, mults[i]!));
      const aSign = difficulty >= 3 ? rng.sign() : 1;
      // Scale a down (like the teacher's a = 1/10, 1/100) so the curve fits a readable window.
      const base = polyFromRoots(frac(1), roots);
      let M = 0;
      for (let x = rs[0]! - 1; x <= rs[nz - 1]! + 1; x += 0.05) M = Math.max(M, Math.abs(base.eval(x)));
      const kMin = M <= 14 ? 1 : Math.ceil(M / 10);
      let k = kMin;
      if (difficulty === 5) {
        const p0 = Math.abs(base.coeff(0).toNumber());
        const divs = divisors(p0).filter((d) => d >= kMin && d <= Math.max(kMin * 3, kMin + 8));
        if (divs.length === 0) throw new Retry();
        k = rng.pick(divs);
      }
      if (k > 100) throw new Retry();
      const aMag = k;
      const a = frac(aSign, k);
      const poly = polyFromRoots(a, roots);
      const plain = factoredPlain(a, roots);
      const fn = (x: number) => poly.eval(x);
      const xLo = rs[0]! - 2;
      const xHi = rs[nz - 1]! + 2;
      const showY = difficulty === 5;
      const y0 = poly.eval(0);
      const diagram: Diagram = polyGraph(
        fn,
        plain,
        xLo,
        xHi,
        {
          points: [...roots.map((x) => ({ x: x.r.toNumber(), y: 0 })), ...(showY ? [{ x: 0, y: y0, label: `(0, ${y0})` }] : [])],
        },
        [rs[0]! - 1, rs[nz - 1]! + 1],
        showY ? [y0] : [],
      );
      const label = (aa: Frac, rr: Root[]) => `$f(x) = ${factoredTex(aa, rr)}$`;
      const samePoly = (p: Poly) => p.equals(poly);
      const wrongs: { aa: Frac; rr: Root[]; m: MisconceptionId; fb: string }[] = [];
      // Wrong sign of a
      wrongs.push({ aa: a.neg(), rr: roots, m: "end-behavior", fb: `The graph's ends ${a.sign() > 0 ? "go the opposite way" : "do not match"}: check the sign of the leading coefficient against the end behavior.` });
      // Mirror the zeros
      wrongs.push({ aa: a, rr: roots.map((x) => root(x.r.neg(), x.m)).sort((p, q) => p.r.compare(q.r)), m: "sign-error", fb: "A factor $(x + 3)$ gives a zero at $x = -3$. Read the zeros from the graph and flip the sign inside each factor." });
      // Change multiplicities
      const swapped = roots.map((x) => ({ ...x }));
      const i = rng.int(0, nz - 1);
      swapped[i]!.m = swapped[i]!.m === 1 ? 2 : swapped[i]!.m === 2 ? 1 : 2;
      wrongs.push({ aa: a, rr: swapped, m: "multiplicity-behavior", fb: "Check how the graph behaves at each zero: crossing = odd multiplicity, bouncing = even, flattening = 3." });
      const swapped2 = roots.map((x) => ({ ...x }));
      const j = (i + 1) % nz;
      swapped2[j]!.m = swapped2[j]!.m === 3 ? 1 : swapped2[j]!.m + 1;
      wrongs.push({ aa: a, rr: swapped2, m: "multiplicity-behavior", fb: "Check how the graph behaves at each zero: crossing = odd multiplicity, bouncing = even, flattening = 3." });
      if (showY) {
        wrongs.push({ aa: frac(aSign * 2, aMag), rr: roots, m: "concept-misread", fb: "The zeros and behavior match, but the labeled $y$-intercept does not: substitute $x = 0$ to check the leading coefficient." });
        wrongs.push({ aa: frac(aSign, aMag * 2), rr: roots, m: "concept-misread", fb: "Use the labeled $y$-intercept to check the value of $a$." });
      }
      const valid = wrongs.filter((w) => !samePoly(polyFromRoots(w.aa, w.rr)));
      const spec = choiceSpec(
        rng,
        label(a, roots),
        valid.map((w) => ({ label: label(w.aa, w.rr), misconception: w.m, feedback: w.fb })),
      );
      const optionPlains: Record<string, string> = {};
      for (const o of spec.options) {
        const hit = o.id === spec.correct ? { aa: a, rr: roots } : valid.find((w) => label(w.aa, w.rr) === o.label)!;
        optionPlains[o.id] = factoredPlain(hit.aa, hit.rr);
      }
      const behaviors = roots.map((x) => `$x = ${x.r.toTex()}$ ${x.m === 1 ? "passes through" : x.m % 2 === 0 ? "bounces" : "curves through"}`);
      return {
        prompt: `Which equation could represent the graph shown?`,
        diagram,
        answer: spec,
        answerDisplay: `f(x) = ${factoredTex(a, roots)}`,
        hints: [
          "Read the $x$-intercepts first, and remember the factor for a zero at $x = r$ is $(x - r)$.",
          "At each zero decide: crosses straight through (multiplicity 1), bounces (even), or flattens as it crosses (3). Then use the end behavior for the sign of $a$.",
          showY ? "Use the labeled $y$-intercept: substitute $x = 0$ into each candidate." : `The degree must be $${deg}$ (the multiplicities add up to it).`,
        ],
        solution: [
          { text: `Zeros and behavior: ${behaviors.join("; ")}.` },
          { text: `So the factors are ${roots.map((x) => `$${factoredTex(frac(1), [x])}$`).join(", ")} and the degree is $${deg}$, which is ${deg % 2 === 0 ? "even (both ends the same direction)" : "odd (ends opposite)"}.` },
          { text: `The graph ${a.sign() * (deg % 2 === 0 ? 1 : 1) > 0 ? "rises" : "falls"} on the right, so $a$ is ${a.sign() > 0 ? "positive" : "negative"}${showY ? `; $f(0) = ${y0}$ fixes $a = ${a.toTex()}$` : ""}.`, math: `f(x) = ${factoredTex(a, roots)}` },
        ],
        misconceptions: ["multiplicity-behavior", "end-behavior", "sign-error"],
        params: { plain, optionPlains, correct: spec.correct },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string; optionPlains: Record<string, string>; correct: string };
    const xs = [-4.3, -2.1, -0.7, 0.4, 1.9, 3.3, 4.6];
    const same = (a: string, b: string) => xs.every((x) => Math.abs(evalPlain(a, x) - evalPlain(b, x)) < 1e-6 * Math.max(1, Math.abs(evalPlain(a, x))));
    const problems: string[] = [];
    const curve = q.diagram?.type === "graph" ? q.diagram.curves?.[0] : undefined;
    const expr = curve && curve.kind === "fn" ? curve.expr : "";
    for (const [id, plain] of Object.entries(p.optionPlains)) {
      const match = same(plain, expr);
      if (match !== (id === p.correct)) problems.push(`option ${id} match=${match}`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

const GRID = { xMin: -8, xMax: 8, yMin: -10, yMax: 10, step: 1 };

export const plotIntercepts: QuestionTemplate = {
  id: `${SKILL}.plot-intercepts`,
  skillId: SKILL,
  title: "Plot the intercepts",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 90,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const nz = difficulty === 1 ? 2 : difficulty <= 3 ? 3 : 2 + rng.int(0, 1);
      const rs = distinctInts(rng, nz, difficulty <= 2 ? 6 : 7, true);
      const mults = rs.map(() => (difficulty >= 3 ? rng.pick([1, 1, 2, 3]) : 1));
      const roots = rs.map((r, i) => root(r, mults[i]!));
      const deg = mults.reduce((s, m) => s + m, 0);
      const a = difficulty >= 4 ? frac(rng.pick([-3, -2, -1, 1, 2, 3, 1, -1]), rng.pick([1, 2, 1])) : frac(rng.pick([1, 1, -1]));
      const poly = polyFromRoots(a, roots);
      const y0 = poly.eval(0);
      const points: { x: number; y: number }[] = rs.map((r) => ({ x: r, y: 0 }));
      let extra = "";
      let solutionExtra: { text: string; math?: string }[] = [];
      if (difficulty >= 4) {
        if (!Number.isInteger(y0) || Math.abs(y0) > 10 || y0 === 0) throw new Retry();
        points.push({ x: 0, y: y0 });
        extra = " and its $y$-intercept";
        solutionExtra = [{ text: "The $y$-intercept is $f(0)$: substitute $x = 0$.", math: `f(0) = ${poly.evalFrac(0).toTex()}` }];
      }
      if (difficulty === 5) {
        const k = rng.intExcept(-4, 4, [0, ...rs]);
        const yk = poly.evalFrac(k);
        if (!yk.isInteger() || Math.abs(yk.toNumber()) > 10) throw new Retry();
        if (points.some((p) => p.x === k)) throw new Retry();
        points.push({ x: k, y: yk.toNumber() });
        extra = ", its $y$-intercept, and the point where $x = " + k + "$";
        solutionExtra.push({ text: `At $x = ${k}$, evaluate $f(${k})$.`, math: `f(${k}) = ${yk.toTex()}` });
      }
      if (new Set(points.map((p) => `${p.x},${p.y}`)).size !== points.length) throw new Retry();
      if (points.some((p) => p.x < GRID.xMin || p.x > GRID.xMax)) throw new Retry();
      return {
        prompt: `Plot the $x$-intercepts of $f(x) = ${factoredTex(a, roots)}$${extra} on the grid.`,
        answer: {
          kind: "plot",
          grid: GRID,
          mode: "points",
          points,
          display: points.map((p) => `(${p.x}, ${p.y})`).join(", "),
        },
        answerDisplay: points.map((p) => `(${p.x},\\ ${p.y})`).join(",\\ "),
        hints: [
          "An $x$-intercept is a point on the $x$-axis, so its $y$-coordinate is 0.",
          "Set each factor equal to 0 and solve. A repeated factor gives the same intercept only once.",
          difficulty >= 4 ? "For the $y$-intercept, substitute $x = 0$ and keep track of every sign." : `The zeros are ${rs.map((r) => `$${r}$`).join(", ")}.`,
        ],
        solution: [
          { text: "Set each factor to zero to find the zeros.", math: roots.map((x) => `x = ${x.r.toTex()}`).join(",\\quad ") },
          { text: `Each zero is an $x$-intercept, so plot ${rs.map((r) => `$(${r}, 0)$`).join(", ")}${deg !== nz ? " (a repeated factor gives the same point)" : ""}.` },
          ...solutionExtra,
        ],
        misconceptions: ["sign-error", "concept-misread"],
        params: { plain: factoredPlain(a, roots), points },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string; points: { x: number; y: number }[] };
    return p.points.filter((pt) => Math.abs(evalPlain(p.plain, pt.x) - pt.y) > 1e-9).map((pt) => `(${pt.x},${pt.y}) is not on f`);
  },
};

/* ------------------------------------------------------------------ */

export const plotOnCurve: QuestionTemplate = {
  id: `${SKILL}.plot-on-curve`,
  skillId: SKILL,
  title: "Plot points on a polynomial graph",
  difficulties: [2, 3, 4, 5],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 100,
  generate: ({ rng, difficulty }) =>
    withRetry(() => {
      const nz = difficulty === 2 ? 2 : 3;
      const rs = distinctInts(rng, nz, 4, true);
      const mults = rs.map(() => (difficulty >= 4 ? rng.pick([1, 2, 1]) : 1));
      const roots = rs.map((r, i) => root(r, mults[i]!));
      const a = frac(rng.pick(difficulty >= 4 ? [-1, 1, -2, 1] : [1, -1]), difficulty === 5 ? rng.pick([1, 2]) : 1);
      const poly = polyFromRoots(a, roots);
      const grid = { xMin: -6, xMax: 6, yMin: -12, yMax: 12, step: 1 };
      const lattice: { x: number; y: number }[] = [];
      for (let x = grid.xMin; x <= grid.xMax; x++) {
        const y = poly.evalFrac(x);
        if (y.isInteger() && Math.abs(y.toNumber()) <= grid.yMax) lattice.push({ x, y: y.toNumber() });
      }
      const count = difficulty === 2 ? 3 : 4;
      if (lattice.length < count + 1) throw new Retry();
      const plain = factoredPlain(a, roots);
      const hint = lattice.slice(0, count + 1).map((p) => `$(${p.x}, ${p.y})$`);
      return {
        prompt: `Plot at least ${count} different points that lie on the graph of $f(x) = ${factoredTex(a, roots)}$. Use points with whole-number coordinates.`,
        answer: { kind: "plot", grid, mode: "on-curve", expr: plain, count, display: lattice.map((p) => `(${p.x}, ${p.y})`).join(", ") },
        answerDisplay: lattice.slice(0, count + 1).map((p) => `(${p.x},\\ ${p.y})`).join(",\\ ") + ",\\ \\dots",
        hints: [
          "Start with the points you get for free: the $x$-intercepts are on the graph.",
          "Pick small whole-number $x$-values, substitute them into $f$, and plot $(x, f(x))$. Keep every sign.",
          `For example, ${hint.slice(0, 2).join(" and ")} are both on the graph.`,
        ],
        solution: [
          { text: "The zeros give points on the $x$-axis.", math: roots.map((x) => `(${x.r.toTex()}, 0)`).join(",\\ ") },
          { text: "Evaluate $f$ at a few whole-number $x$-values to get more points.", math: lattice.filter((p) => p.y !== 0).slice(0, 3).map((p) => `f(${p.x}) = ${p.y}`).join(",\\quad ") },
          { text: `Plot at least ${count} of these points. Any points with whole-number coordinates on the curve are accepted.` },
        ],
        misconceptions: ["sign-error"],
        params: { plain, lattice },
      };
    }),
  verify(q) {
    const p = q.params as { plain: string; lattice: { x: number; y: number }[] };
    return p.lattice.filter((pt) => Math.abs(evalPlain(p.plain, pt.x) - pt.y) > 1e-9).map((pt) => `(${pt.x},${pt.y}) is not on f`);
  },
};

export const POLY_GRAPH: QuestionTemplate[] = [matchGraph, plotIntercepts, plotOnCurve];
