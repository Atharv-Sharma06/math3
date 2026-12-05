/**
 * u6.rational-intercepts and u6.rational-graph — intercepts from the
 * simplified numerator / f(0), and putting holes, asymptotes and intercepts
 * together to read, match and plot graphs.
 */
import { Frac, frac } from "@/lib/math/frac";
import { polyTex } from "@/lib/math/tex";
import type { AnswerSpec, Diagram, Distractor, Question, QuestionTemplate } from "../../types";
import { evaluate, parseExpression } from "../../validate/parse";
import {
  type Fact,
  type Features,
  fact,
  features,
  fracPlain,
  fracTex,
  makeChoice,
  ptTex,
  ratGraph,
  safeDistractors,
  search,
  setSpec,
  uniqSorted,
  valsTex,
  linRoot,
  lin,
  linTex,
} from "./_kit";
import { type Func, type FuncSpec, buildFunc, featuresOf, signature, showFunc } from "./_func";

const factored = (f: Func) => showFunc(f.nf, f.df, false);
const xTex = (r: Frac) => (r.sign() < 0 ? `x + ${r.abs().toTex()}` : `x - ${r.toTex()}`);

function evalAt(orig: string, x: number): number {
  return evaluate(parseExpression(orig, ["x"]), { x }) as number;
}

/** Candidate rationals x (small denominators) where f(x) = 0 exactly (finite). */
function numericZeros(orig: string): number[] {
  const out: number[] = [];
  for (const d of [1, 2, 3]) {
    for (let n = -12 * d; n <= 12 * d; n++) {
      const x = n / d;
      if (out.includes(x)) continue;
      const v = evalAt(orig, x);
      if (Number.isFinite(v) && Math.abs(v) < 1e-9) out.push(x);
    }
  }
  return out.sort((a, b) => a - b);
}

function isPole(orig: string, x0: number): boolean {
  return [x0 - 1e-6, x0 + 1e-6].every((x) => Math.abs(evalAt(orig, x)) > 1e4);
}

function limitAt(orig: string, x0: number): number | null {
  const a = evalAt(orig, x0 - 1e-6);
  const b = evalAt(orig, x0 + 1e-6);
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 1e-3 * Math.max(1, Math.abs(a)) ? (a + b) / 2 : null;
}

/* ------------------------------------------------------------------ */
/* x-intercepts                                                         */
/* ------------------------------------------------------------------ */

export const xIntercepts: QuestionTemplate = {
  id: "u6.rational-intercepts.x-intercepts",
  skillId: "u6.rational-intercepts",
  title: "x-intercepts of a rational function",
  difficulties: [1, 2, 3, 4],
  formats: ["point"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const spec: FuncSpec =
      difficulty === 1
        ? { zeros: 1, vas: 1, hi: 6 }
        : difficulty === 2
          ? { zeros: 2, vas: 1, hi: 6 }
          : difficulty === 3
            ? { zeros: 1, vas: 1, holes: 1, hi: 6 }
            : { zeros: 1, vas: 1, holes: 1, hi: 6, nonMonic: 1, kN: rng.pick([2, 3, -2]) };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      if (!ft.zeros.length || ft.zeros.some((z) => z.x.d > 2)) return null;
      return { f: g, feat: ft };
    });
    const zs = feat.zeros.map((z) => z.x);
    const points = zs.map((x) => ({ x: x.toNumber(), y: 0 }));
    const dispTex = zs.map((x) => ptTex(x, frac(0))).join(",\\ ");
    const ans: AnswerSpec = { kind: "points", points, display: dispTex };
    const distractors: Distractor[] = [];
    const list = (xs: Frac[], y: (x: Frac) => Frac = () => frac(0)) => xs.map((x) => `(${x.toString()}, ${y(x).toString()})`).join(", ");
    if (feat.holes.length) {
      distractors.push({
        value: list([...zs, ...feat.holes.map((h) => h.x)]),
        misconception: "asymptote-hole",
        feedback: "A numerator factor that also appears in the denominator cancels — that gives a HOLE, not an $x$-intercept.",
      });
    }
    distractors.push({ value: list(zs.map((z) => z.neg())), misconception: "sign-error", feedback: "Set the numerator factor equal to 0 and solve: $(x + 3) = 0$ gives $x = -3$." });
    if (feat.yint) {
      distractors.push({ value: list([...zs], () => frac(0)) + `, (0, ${feat.yint.toString()})`, misconception: "concept-misread", feedback: "The $y$-intercept is not an $x$-intercept. An $x$-intercept has $y = 0$." });
    }
    distractors.push({ value: zs.map((x) => `(0, ${x.toString()})`).join(", "), misconception: "concept-misread", feedback: "Write the point as (x, 0): the zero is the $x$-coordinate." });
    return {
      prompt: `Find the $x$-intercept(s) of\n\n$$f(x) = ${showFunc(f.nf, f.df, difficulty === 4)}$$\n\nWrite each intercept as an ordered pair, separated by commas.`,
      answer: ans,
      answerDisplay: dispTex,
      inputHint: "Ordered pairs like (2, 0), (-3, 0)",
      hints: [
        "A fraction equals 0 only when its numerator is 0 (and its denominator is not).",
        feat.holes.length ? "Cancel common factors first: a numerator zero that also makes the denominator 0 is a hole, not an intercept." : "Set each numerator factor equal to 0.",
        `The $x$-intercept${zs.length > 1 ? "s are at" : " is at"} $x = ${valsTex(zs)}$; the $y$-coordinate is 0.`,
      ],
      solution: [
        ...(difficulty === 4 ? [{ text: "Factor the numerator and denominator.", math: `f(x) = ${showFunc(f.nf, f.df, false)}` }] : []),
        ...(feat.holes.length
          ? [{ text: `The factor $(${xTex(feat.holes[0]!.x)})$ is in both the numerator and denominator. It cancels, so $x = ${feat.holes[0]!.x.toTex()}$ is a hole and NOT an intercept.`, math: `f(x) = ${fracTex(feat.redN, feat.redD)}` }]
          : []),
        { text: "Set the remaining numerator factors equal to 0.", math: zs.map((x) => `x = ${x.toTex()}`).join(",\\quad ") },
        { text: "At an $x$-intercept the $y$-value is 0.", math: dispTex },
      ],
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["asymptote-hole", "sign-error"],
      params: { orig: fracPlain(f.nf, f.df), zeros: zs.map((z) => z.toNumber()) },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; zeros: number[] };
    const found = numericZeros(p.orig);
    return found.length === p.zeros.length && found.every((v, i) => Math.abs(v - p.zeros[i]!) < 1e-9) ? [] : [`numeric zeros ${found} != ${p.zeros}`];
  },
};

/* ------------------------------------------------------------------ */
/* y-intercept                                                          */
/* ------------------------------------------------------------------ */

export const yIntercept: QuestionTemplate = {
  id: "u6.rational-intercepts.y-intercept",
  skillId: "u6.rational-intercepts",
  title: "y-intercept of a rational function",
  difficulties: [1, 2, 3, 4],
  formats: ["point"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const spec: FuncSpec =
      difficulty === 1
        ? { zeros: 1, vas: 1, hi: 5 }
        : difficulty === 2
          ? { zeros: 2, vas: 1, hi: 6 }
          : difficulty === 3
            ? { zeros: 1, vas: 2, hi: 6, nonMonic: 1, kN: rng.pick([2, 3, -1]), kD: rng.pick([1, 2]) }
            : { zeros: 1, zeroSq: true, vas: 1, holes: 1, hi: 6, kN: rng.pick([2, 3, -2]) };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      if (!ft.yint || ft.yint.isZero() || ft.yint.d > 12 || Math.abs(ft.yint.n) > 60) return null;
      return { f: g, feat: ft };
    });
    const y0 = feat.yint!;
    const ans: AnswerSpec = { kind: "point", x: 0, y: y0.toNumber(), display: ptTex(frac(0), y0) };
    const expanded = difficulty >= 2;
    // evaluation steps with the actual factor values at x = 0
    const numAt0 = frac(0);
    void numAt0;
    const distractors: Distractor[] = [
      { value: `(0, ${y0.neg().toString()})`, misconception: "sign-error", feedback: "Careful with the signs when you substitute 0 into factors like $(x - 4)$: that is $-4$, not $4$." },
      { value: `(${y0.toString()}, 0)`, misconception: "concept-misread", feedback: "The $y$-intercept lies on the $y$-axis, so its $x$-coordinate is 0: $(0, f(0))$." },
      { value: `(0, ${frac(1).div(y0).toString()})`, misconception: "fraction-arithmetic", feedback: "You inverted the fraction. $f(0)$ is (numerator at 0) divided by (denominator at 0)." },
    ];
    return {
      prompt: `Find the $y$-intercept of\n\n$$f(x) = ${showFunc(f.nf, f.df, expanded)}$$\n\nWrite it as an ordered pair.`,
      answer: ans,
      answerDisplay: ptTex(frac(0), y0),
      inputHint: "An ordered pair like (0, -3/4)",
      hints: [
        "The $y$-intercept is where $x = 0$, so compute $f(0)$.",
        "Substitute $0$ for every $x$ in the numerator AND in the denominator, then divide.",
        `$f(0) = ${y0.toTex()}$.`,
      ],
      solution: [
        { text: "Substitute $x = 0$ into the function.", math: `f(0) = ${showFunc(f.nf, f.df, expanded).replace(/x/g, "(0)")}` },
        { text: "Evaluate the numerator and denominator separately, then divide and reduce.", math: `f(0) = ${y0.toTex()}` },
        { text: "The $y$-intercept is the point on the $y$-axis.", math: ptTex(frac(0), y0) },
      ],
      distractors: safeDistractors(ans, distractors),
      misconceptions: ["sign-error", "concept-misread"],
      params: { orig: fracPlain(f.nf, f.df), y0: y0.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; y0: number };
    const v = evalAt(p.orig, 0);
    return Math.abs(v - p.y0) < 1e-9 ? [] : [`f(0)=${v} != ${p.y0}`];
  },
};

/* ------------------------------------------------------------------ */
/* Plot the intercepts                                                  */
/* ------------------------------------------------------------------ */

const GRID = { xMin: -8, xMax: 8, yMin: -8, yMax: 8, step: 1 };

export const plotIntercepts: QuestionTemplate = {
  id: "u6.rational-intercepts.plot",
  skillId: "u6.rational-intercepts",
  title: "Plot the intercepts",
  difficulties: [2, 3, 4],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const spec: FuncSpec =
      difficulty === 2
        ? { zeros: 1, vas: 1, hi: 6 }
        : difficulty === 3
          ? { zeros: 2, vas: 1, hi: 6 }
          : { zeros: 2, vas: 1, holes: 1, hi: 6, kN: rng.pick([1, 2, -1]) };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      if (!ft.yint || !ft.yint.isInteger() || ft.yint.isZero() || Math.abs(ft.yint.n) > 7) return null;
      if (ft.holes.some((h) => !h.y.isInteger())) return null;
      return { f: g, feat: ft };
    }, 4000);
    const y0 = feat.yint!;
    const pts = [...feat.zeros.map((z) => ({ x: z.x.toNumber(), y: 0 })), { x: 0, y: y0.toNumber() }];
    const disp = [...feat.zeros.map((z) => ptTex(z.x, frac(0))), ptTex(frac(0), y0)].join(",\\ ");
    return {
      prompt: `Plot **every intercept** of\n\n$$f(x) = ${factored(f)}$$\n\nClick each $x$-intercept and the $y$-intercept on the grid.${feat.holes.length ? " (Do not plot the hole.)" : ""}`,
      answer: { kind: "plot", grid: GRID, mode: "points", points: pts, display: disp },
      answerDisplay: disp,
      hints: [
        "$x$-intercepts: set the numerator equal to 0 (after cancelling common factors).",
        "$y$-intercept: substitute $x = 0$ and simplify.",
        `The $x$-intercept${feat.zeros.length > 1 ? "s are" : " is"} $${feat.zeros.map((z) => ptTex(z.x, frac(0))).join(", ")}$ and the $y$-intercept is $${ptTex(frac(0), y0)}$.`,
      ],
      solution: [
        { text: `Numerator zeros: ${feat.zeros.map((z) => `$x = ${z.x.toTex()}$`).join(", ")}${feat.holes.length ? ` (the cancelled factor at $x = ${feat.holes[0]!.x.toTex()}$ is a hole, not an intercept)` : ""}.`, math: feat.zeros.map((z) => ptTex(z.x, frac(0))).join(",\\ ") },
        { text: "Substitute $x = 0$ for the $y$-intercept.", math: `f(0) = ${y0.toTex()} \\Rightarrow ${ptTex(frac(0), y0)}` },
        { text: "Plot all of these points.", math: disp },
      ],
      misconceptions: ["asymptote-hole"],
      params: { orig: fracPlain(f.nf, f.df), zeros: feat.zeros.map((z) => z.x.toNumber()), y0: y0.toNumber() },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; zeros: number[]; y0: number };
    const z = numericZeros(p.orig).filter((v) => Math.abs(v) <= 8);
    const problems: string[] = [];
    if (z.length !== p.zeros.length || z.some((v, i) => Math.abs(v - p.zeros[i]!) > 1e-9)) problems.push("zeros mismatch");
    if (Math.abs(evalAt(p.orig, 0) - p.y0) > 1e-9) problems.push("y-intercept mismatch");
    return problems;
  },
};

/* ------------------------------------------------------------------ */
/* Graphs: match, features, plot                                        */
/* ------------------------------------------------------------------ */

function featureSig(nf: Fact, df: Fact): Features {
  return features(nf, df);
}

function diffMessage(good: Features, bad: Features): { message: string; misconception: "sign-error" | "asymptote-hole" | "end-behavior" } {
  const lst = (xs: Frac[]) => (xs.length ? xs.map((x) => x.toString()).join(", ") : "none");
  const gz = good.zeros.map((z) => z.x);
  const bz = bad.zeros.map((z) => z.x);
  const gv = good.vas.map((v) => v.x);
  const bv = bad.vas.map((v) => v.x);
  if (good.holes.length !== bad.holes.length || good.holes.map((h) => h.x.toString()).join() !== bad.holes.map((h) => h.x.toString()).join()) {
    return {
      message: `This function has hole(s) at x = ${lst(bad.holes.map((h) => h.x))} and vertical asymptote(s) at x = ${lst(bv)}. The graph shows hole(s) at x = ${lst(good.holes.map((h) => h.x))} and asymptote(s) at x = ${lst(gv)}.`,
      misconception: "asymptote-hole",
    };
  }
  if (lst(gz) !== lst(bz)) return { message: `This function crosses or touches the x-axis at x = ${lst(bz)}, but the graph does so at x = ${lst(gz)}.`, misconception: "sign-error" };
  if (lst(gv) !== lst(bv)) return { message: `This function has vertical asymptote(s) at x = ${lst(bv)}, but the graph's are at x = ${lst(gv)}.`, misconception: "sign-error" };
  return {
    message: `This function levels off at y = ${bad.ha?.toString() ?? "none"}, but the graph's horizontal asymptote is y = ${good.ha?.toString() ?? "none"}.`,
    misconception: "end-behavior",
  };
}

export const matchGraph: QuestionTemplate = {
  id: "u6.rational-graph.match-equation",
  skillId: "u6.rational-graph",
  title: "Match the graph to its equation",
  difficulties: [3, 4, 5],
  formats: ["graph-interpretation", "multiple-choice"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const spec: FuncSpec =
      difficulty === 3
        ? { zeros: 1, vas: 1, hi: 5, kN: rng.pick([1, 2, 3, -1]) }
        : difficulty === 4
          ? { zeros: 1, vas: 1, holes: 1, hi: 5, kN: rng.pick([1, 2, -1]) }
          : { zeros: 2, vas: 2, holes: 1, hi: 5, kN: rng.pick([1, 2, 3, -1]) };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      if (ft.ha === null || Math.abs(ft.ha.toNumber()) > 4 || ft.ha.d > 1) return null;
      if (ft.holes.some((h) => Math.abs(h.y.toNumber()) > 7)) return null;
      return { f: g, feat: ft };
    }, 4000);
    // candidate wrong functions
    const cands: { nf: Fact; df: Fact }[] = [];
    const flipLin = (l: { a: number; b: number }) => ({ a: l.a, b: -l.b });
    const replaceFirst = (arr: typeof f.nf.fs, from: (typeof f.nf.fs)[number], to: (typeof f.nf.fs)[number]) => {
      const i = arr.findIndex((o) => o.a === from.a && o.b === from.b);
      const copy = [...arr];
      if (i >= 0) copy[i] = to;
      return copy;
    };
    const used = [...f.nf.fs, ...f.df.fs].map((l) => linRoot(l).toString());
    const free = (l: { a: number; b: number }) => !used.includes(linRoot(l).toString());
    const z0 = f.zeroL[0]!;
    if (free(flipLin(z0))) cands.push({ nf: fact(f.nf.k, replaceFirst(f.nf.fs, z0, flipLin(z0))), df: f.df });
    const v0 = f.vaL[0]!;
    if (free(flipLin(v0))) cands.push({ nf: f.nf, df: fact(f.df.k, replaceFirst(f.df.fs, v0, flipLin(v0))) });
    cands.push({ nf: fact(f.nf.k.add(f.nf.k.sign() * 1 || 1), f.nf.fs), df: f.df });
    cands.push({ nf: fact(f.nf.k.neg(), f.nf.fs), df: f.df });
    if (f.holeL[0]) {
      const h = f.holeL[0];
      cands.push({ nf: fact(f.nf.k, f.nf.fs.filter((l) => !(l.a === h.a && l.b === h.b))), df: f.df });
    } else {
      cands.push({ nf: fact(f.nf.k, [...f.nf.fs, v0]), df: f.df });
    }
    const baseSig = signature(f.nf, f.df);
    const seen = new Set<string>([baseSig]);
    const wrongs: { label: string; misconception: "sign-error" | "asymptote-hole" | "end-behavior"; feedback: string; plain: string }[] = [];
    for (const c of rng.shuffle(cands)) {
      const sg = signature(c.nf, c.df);
      if (seen.has(sg)) continue;
      const cft = featureSig(c.nf, c.df);
      if (cft.ha === null || cft.ha.isZero() !== (feat.ha?.isZero() ?? false) && false) continue;
      seen.add(sg);
      const d = diffMessage(feat, cft);
      wrongs.push({ label: `$f(x) = ${showFunc(c.nf, c.df, false)}$`, misconception: d.misconception, feedback: d.message, plain: fracPlain(c.nf, c.df) });
    }
    const opts = makeChoice(rng, { label: `$f(x) = ${factored(f)}$` }, wrongs);
    const diagram = ratGraph(f.nf, f.df, { x: [-8, 8], y: [-8, 8], asymptotes: true, holes: true, caption: "Dashed lines are asymptotes; an open circle is a hole." });
    return {
      prompt: "Which function has the graph shown?",
      diagram,
      answer: { kind: "choice", options: opts.options, correct: opts.correct, display: factored(f) },
      answerDisplay: `f(x) = ${factored(f)}`,
      hints: [
        "Read the features off the graph: $x$-intercepts, vertical asymptotes, any hole, and the horizontal asymptote.",
        "Zeros of the numerator ↔ $x$-intercepts. Zeros of the denominator ↔ vertical asymptotes (unless they cancel, then a hole). The horizontal asymptote comes from the leading coefficients.",
        `Vertical asymptotes at $x = ${valsTex(feat.vas.map((v) => v.x))}$; horizontal asymptote $y = ${feat.ha!.toTex()}$${feat.holes.length ? `; hole at $x = ${feat.holes[0]!.x.toTex()}$` : ""}.`,
      ],
      solution: [
        { text: `Vertical asymptote(s) at $x = ${valsTex(feat.vas.map((v) => v.x))}$, so the denominator has ${feat.vas.map((v) => `$(${xTex(v.x)})$`).join(" and ")}.` },
        ...(feat.holes.length ? [{ text: `The open circle at $x = ${feat.holes[0]!.x.toTex()}$ means $(${xTex(feat.holes[0]!.x)})$ is in BOTH the numerator and denominator.` }] : []),
        { text: `The graph crosses the $x$-axis at $x = ${valsTex(feat.zeros.map((z) => z.x))}$: those are the numerator's zeros.` },
        { text: `The graph levels off at $y = ${feat.ha!.toTex()}$, the ratio of the leading coefficients — this fixes the constant in front.`, math: `f(x) = ${factored(f)}` },
      ],
      misconceptions: ["asymptote-hole", "sign-error", "end-behavior"],
      params: { orig: fracPlain(f.nf, f.df), others: wrongs.map((w) => w.plain), vas: feat.vas.map((v) => v.x.toNumber()), ha: feat.ha!.toNumber(), zeros: feat.zeros.map((z) => z.x.toNumber()) },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; others: string[]; vas: number[]; ha: number; zeros: number[] };
    const problems: string[] = [];
    for (const v of p.vas) if (!isPole(p.orig, v)) problems.push(`x=${v} is not a pole`);
    const big = evalAt(p.orig, 1e7);
    if (Math.abs(big - p.ha) > 1e-3) problems.push("HA mismatch");
    const z = numericZeros(p.orig);
    if (z.length !== p.zeros.length) problems.push("zeros mismatch");
    // every wrong option must differ from the correct function somewhere
    for (const o of p.others) {
      let differs = false;
      for (const x of [-7.3, -3.1, -0.4, 0.6, 2.2, 4.9, 6.8, 1e7]) {
        const a = evalAt(p.orig, x);
        const b = evalAt(o, x);
        if (Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(a))) differs = true;
        if (Number.isFinite(a) !== Number.isFinite(b)) differs = true;
      }
      if (!differs) problems.push(`wrong option ${o} equals the correct function`);
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const graphFeatures: QuestionTemplate = {
  id: "u6.rational-graph.features",
  skillId: "u6.rational-graph",
  title: "Features of a rational function",
  difficulties: [2, 3, 4, 5],
  formats: ["set", "point", "equation"],
  calculator: "none",
  seconds: 260,
  generate({ rng, difficulty }) {
    const spec: FuncSpec =
      difficulty === 2
        ? { zeros: 1, vas: 1, hi: 5, kN: rng.pick([1, 2, 3]) }
        : difficulty === 3
          ? { zeros: 1, vas: 2, holes: 1, hi: 5 }
          : difficulty === 4
            ? { zeros: 1, zeroSq: true, vas: 2, holes: 1, hi: 5, kN: rng.pick([1, 2]) }
            : { zeros: 2, vas: 1, vaSq: true, holes: 1, hi: 5, kN: rng.pick([2, 3]), kD: rng.pick([1, 2]), nonMonic: 1 };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      if (!ft.yint || ft.ha === null || ft.zeros.some((z) => z.x.d > 2) || ft.yint.d > 12 || Math.abs(ft.yint.n) > 60) return null;
      if (ft.holes.some((h) => h.y.d > 6)) return null;
      return { f: g, feat: ft };
    }, 4000);
    const y0 = feat.yint!;
    const zs = feat.zeros.map((z) => z.x);
    const vs = feat.vas.map((v) => v.x);
    const parts: { id: string; label: string; answer: Exclude<AnswerSpec, { kind: "composite" }>; inputHint?: string }[] = [
      { id: "zeros", label: "Zero(s): the $x$-values where $f(x) = 0$", answer: setSpec(zs), inputHint: "values separated by commas" },
      { id: "yint", label: "$y$-intercept", answer: { kind: "point", x: 0, y: y0.toNumber(), display: ptTex(frac(0), y0) }, inputHint: "like (0, 2)" },
      { id: "va", label: "Vertical asymptote(s): all $x$-values", answer: setSpec(vs), inputHint: "values separated by commas" },
      { id: "ha", label: "Horizontal asymptote", answer: { kind: "equation", lhs: "y", rhs: feat.ha!.toString(), variables: ["y"], display: `y = ${feat.ha!.toTex()}` }, inputHint: "like y = 2" },
    ];
    if (feat.holes.length) {
      const h = feat.holes[0]!;
      parts.push({ id: "hole", label: "Hole (as an ordered pair)", answer: { kind: "point", x: h.x.toNumber(), y: h.y.toNumber(), display: ptTex(h.x, h.y) }, inputHint: "like (3, 1/2)" });
    }
    const dispAll = `\\text{zeros } ${valsTex(zs)};\\ ${ptTex(frac(0), y0)};\\ \\text{VA } ${valsTex(vs)};\\ y = ${feat.ha!.toTex()}${feat.holes.length ? `;\\ \\text{hole } ${ptTex(feat.holes[0]!.x, feat.holes[0]!.y)}` : ""}`;
    return {
      prompt: `Describe the key features of\n\n$$f(x) = ${factored(f)}$$\n\nGive each feature below.`,
      answer: { kind: "composite", parts, display: dispAll },
      answerDisplay: dispAll,
      hints: [
        "Work from the factored form. Cancel any factor that appears in both the numerator and the denominator — that is a hole.",
        "Zeros: remaining numerator factors. Vertical asymptotes: remaining denominator factors. $y$-intercept: $f(0)$. Horizontal asymptote: compare degrees.",
        `Remaining zeros: $${valsTex(zs)}$; remaining denominator zeros: $${valsTex(vs)}$; $f(0) = ${y0.toTex()}$.`,
      ],
      solution: [
        ...(feat.holes.length ? [{ text: `Hole: the factor $${linTex(lin(feat.holes[0]!.x))}$ cancels. Substituting $x = ${feat.holes[0]!.x.toTex()}$ into the simplified function gives $y = ${feat.holes[0]!.y.toTex()}$.`, math: ptTex(feat.holes[0]!.x, feat.holes[0]!.y) }] : []),
        { text: "Zeros come from the remaining numerator factors.", math: `x = ${valsTex(zs)}` },
        { text: "Vertical asymptotes come from the remaining denominator factors.", math: `x = ${valsTex(vs)}` },
        { text: "The $y$-intercept is $f(0)$.", math: ptTex(frac(0), y0) },
        { text: `Degrees: numerator ${feat.degN}, denominator ${feat.degD}. ${feat.ha!.isZero() ? "The denominator's degree is larger, so $y = 0$." : "They are equal, so the asymptote is the ratio of leading coefficients."}`, math: `y = ${feat.ha!.toTex()}` },
      ],
      misconceptions: ["asymptote-hole", "end-behavior", "sign-error"],
      params: {
        orig: fracPlain(f.nf, f.df),
        zeros: zs.map((v) => v.toNumber()),
        vas: vs.map((v) => v.toNumber()),
        y0: y0.toNumber(),
        ha: feat.ha!.toNumber(),
        hole: feat.holes[0] ? [feat.holes[0].x.toNumber(), feat.holes[0].y.toNumber()] : null,
      },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; zeros: number[]; vas: number[]; y0: number; ha: number; hole: [number, number] | null };
    const problems: string[] = [];
    const z = numericZeros(p.orig);
    if (z.length !== p.zeros.length || z.some((v, i) => Math.abs(v - p.zeros[i]!) > 1e-9)) problems.push("zeros mismatch");
    for (const v of p.vas) if (!isPole(p.orig, v)) problems.push(`x=${v} not a pole`);
    if (Math.abs(evalAt(p.orig, 0) - p.y0) > 1e-9) problems.push("y-intercept mismatch");
    if (Math.abs(evalAt(p.orig, 1e7) - p.ha) > 1e-3) problems.push("HA mismatch");
    if (p.hole) {
      const l = limitAt(p.orig, p.hole[0]);
      if (l === null || Math.abs(l - p.hole[1]) > 1e-4) problems.push("hole mismatch");
    }
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const plotFeatures: QuestionTemplate = {
  id: "u6.rational-graph.plot-key-points",
  skillId: "u6.rational-graph",
  title: "Plot the key points of the graph",
  difficulties: [3, 4, 5],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 180,
  generate({ rng, difficulty }) {
    const spec: FuncSpec =
      difficulty === 3
        ? { zeros: 1, vas: 1, holes: 1, hi: 6 }
        : difficulty === 4
          ? { zeros: 2, vas: 1, holes: 1, hi: 6 }
          : { zeros: 2, vas: 2, holes: 1, hi: 6, kN: rng.pick([1, 2, -1]) };
    const { f, feat } = search(rng, () => {
      const g = buildFunc(rng, spec);
      const ft = featuresOf(g);
      const h = ft.holes[0];
      if (!h || !h.y.isInteger() || h.y.isZero() || Math.abs(h.y.n) > 7 || Math.abs(h.x.n) > 7) return null;
      if (!ft.yint || !ft.yint.isInteger() || ft.yint.isZero() || Math.abs(ft.yint.n) > 7) return null;
      return { f: g, feat: ft };
    }, 12000);
    const h = feat.holes[0]!;
    const y0 = feat.yint!;
    const pts = [{ x: h.x.toNumber(), y: h.y.toNumber() }, ...feat.zeros.map((z) => ({ x: z.x.toNumber(), y: 0 })), { x: 0, y: y0.toNumber() }];
    const disp = [ptTex(h.x, h.y), ...feat.zeros.map((z) => ptTex(z.x, frac(0))), ptTex(frac(0), y0)].join(",\\ ");
    return {
      prompt: `Plot the **hole**, every **$x$-intercept**, and the **$y$-intercept** of\n\n$$f(x) = ${factored(f)}$$\n\nClick each point on the grid (the hole is plotted as a point too).`,
      answer: { kind: "plot", grid: GRID, mode: "points", points: pts, display: disp },
      answerDisplay: disp,
      hints: [
        "Cancel the common factor first: it tells you where the hole is. Do NOT count it as an $x$-intercept.",
        "Find the hole's $y$-value by substituting its $x$ into the SIMPLIFIED function.",
        `Hole: $${ptTex(h.x, h.y)}$. Zeros: $${valsTex(feat.zeros.map((z) => z.x))}$. $y$-intercept: $${ptTex(frac(0), y0)}$.`,
      ],
      solution: [
        { text: `The factor $(${xTex(h.x)})$ is in both the numerator and denominator, so it cancels. The hole is at $x = ${h.x.toTex()}$; substituting into the simplified function gives $y = ${h.y.toTex()}$.`, math: ptTex(h.x, h.y) },
        { text: "The remaining numerator factors give the $x$-intercepts.", math: feat.zeros.map((z) => ptTex(z.x, frac(0))).join(",\\ ") },
        { text: "Substitute $x = 0$ for the $y$-intercept.", math: ptTex(frac(0), y0) },
      ],
      misconceptions: ["asymptote-hole"],
      params: { orig: fracPlain(f.nf, f.df), zeros: feat.zeros.map((z) => z.x.toNumber()), y0: y0.toNumber(), hole: [h.x.toNumber(), h.y.toNumber()] },
    };
  },
  verify(q) {
    const p = q.params as { orig: string; zeros: number[]; y0: number; hole: [number, number] };
    const problems: string[] = [];
    const z = numericZeros(p.orig);
    if (z.length !== p.zeros.length || z.some((v, i) => Math.abs(v - p.zeros[i]!) > 1e-9)) problems.push("zeros mismatch");
    if (Math.abs(evalAt(p.orig, 0) - p.y0) > 1e-9) problems.push("y-intercept mismatch");
    const l = limitAt(p.orig, p.hole[0]);
    if (l === null || Math.abs(l - p.hole[1]) > 1e-4) problems.push("hole mismatch");
    return problems;
  },
};

/* ------------------------------------------------------------------ */

export const plotCurve: QuestionTemplate = {
  id: "u6.rational-graph.plot-curve",
  skillId: "u6.rational-graph",
  title: "Plot points on a rational graph",
  difficulties: [1, 2, 3],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const g10 = { xMin: -10, xMax: 10, yMin: -10, yMax: 10, step: 1 };
    const built = search(rng, () => {
      const a = rng.pick([2, 3, 4, 6, -2, -3, -4, -6]);
      const h = difficulty === 1 ? rng.nonZero(4) : rng.int(-4, 4);
      const k = difficulty === 1 ? 0 : rng.nonZero(4);
      let count = 0;
      for (let x = -10; x <= 10; x++) {
        if (x === h || a % (x - h) !== 0) continue;
        const y = a / (x - h) + k;
        if (Math.abs(y) <= 10) count++;
      }
      return count >= 4 ? { a, h, k } : null;
    });
    const { a, h, k } = built;
    const hTex = h === 0 ? "x" : h < 0 ? `x + ${-h}` : `x - ${h}`;
    const hPlain = h === 0 ? "x" : h < 0 ? `x+${-h}` : `x-${h}`;
    let fTex: string;
    let expr: string;
    if (difficulty <= 2) {
      fTex = `\\frac{${a}}{${hTex}}${k === 0 ? "" : k < 0 ? ` - ${-k}` : ` + ${k}`}`;
      expr = `${a}/(${hPlain})${k === 0 ? "" : k < 0 ? `-${-k}` : `+${k}`}`;
    } else {
      // (k x + (a - k h)) / (x - h): same graph, written as one fraction
      const c = a - k * h;
      const numTex = polyTex([k, c], "x");
      fTex = `\\frac{${numTex}}{${hTex}}`;
      expr = `(${k}*x+(${c}))/(${hPlain})`;
    }
    const diagram: Diagram | undefined =
      difficulty <= 2
        ? { type: "graph", x: [-10, 10], y: [-10, 10], step: 1, vlines: [{ x: h, tone: "muted", label: `x = ${h}` }], hlines: [{ y: k, tone: "muted", label: `y = ${k}` }], caption: "Dashed lines show the asymptotes." }
        : undefined;
    return {
      prompt: `Plot at least **three** different points that lie on the graph of\n\n$$f(x) = ${fTex}$$\n\nChoose $x$-values that make $f(x)$ a whole number, so each point sits exactly on a grid intersection.`,
      diagram,
      answer: { kind: "plot", grid: g10, mode: "on-curve", expr, count: 3, display: `f(x) = ${fTex}` },
      answerDisplay: `f(x) = ${fTex}`,
      hints: [
        `Pick $x$-values that make $${hTex}$ a divisor of ${Math.abs(a)} (such as ${[1, 2, 3, 4, 6].filter((d) => a % d === 0).map((d) => `$\\pm${d}$`).join(", ")}), so the division comes out even.`,
        `Remember $x = ${h}$ is not allowed — the graph never touches that vertical line.`,
        `For example $x = ${h + 1}$ gives $f = ${a + k}$ and $x = ${h - 1}$ gives $f = ${-a + k}$.`,
      ],
      solution: [
        { text: `The vertical asymptote is $x = ${h}$ and the horizontal asymptote is $y = ${k}$.${difficulty === 3 ? " (Divide $kx + c$ by $x - h$ to see this.)" : ""}` },
        { text: `Choose $x$-values near the asymptote that divide ${Math.abs(a)} evenly and compute $f(x)$.`, math: `f(${h + 1}) = ${a + k},\\quad f(${h - 1}) = ${-a + k}` },
        { text: "Plot the points; every point must be on the curve." },
      ],
      misconceptions: ["domain-restriction"],
      params: { a, h, k, expr },
    };
  },
  verify(q) {
    const p = q.params as { a: number; h: number; k: number; expr: string };
    const f = parseExpression(p.expr, ["x"]);
    const problems: string[] = [];
    let n = 0;
    for (let x = -10; x <= 10; x++) {
      if (x === p.h) continue;
      const y = evaluate(f, { x }) as number;
      if (Math.abs(y - (p.a / (x - p.h) + p.k)) > 1e-9) problems.push(`expression mismatch at ${x}`);
      if (Number.isInteger(y) && Math.abs(y) <= 10) n++;
    }
    if (n < 4) problems.push("fewer than 4 lattice points on the curve");
    return problems;
  },
};

void uniqSorted;
type _Q = Question;
void (null as unknown as _Q);
