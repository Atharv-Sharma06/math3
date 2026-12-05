/**
 * u3.exp-graphs: y = a·b^(x−h) + k — reading equations from graphs, building
 * equations from transformation descriptions, plotting points, and features
 * (horizontal asymptote, range, intercept, behavior).
 */
import { Frac, frac } from "@/lib/math/frac";
import { polyPlain } from "@/lib/math/tex";
import type { Diagram, Distractor, IntervalPart, QuestionTemplate } from "../../types";
import { argTex, cleanDistractors, mcq, numTex, plusConst, type Base } from "./util";

type B = number | "half" | "e";

const bNum = (b: B): number => (b === "half" ? 0.5 : b === "e" ? Math.E : b);
const bPlain = (b: B): string => (b === "half" ? "(1/2)" : b === "e" ? "e" : `${b}`);
const bTexPow = (b: B): string => (b === "half" ? "\\left(\\tfrac12\\right)" : b === "e" ? "e" : `${b}`);

/** a·b^(x−h)+k in LaTeX. */
function fTex(a: number, b: B, h: number, k: number, v = "x"): string {
  const pow = `${bTexPow(b)}^{${argTex(1, -h, v)}}`;
  const lead = a === 1 ? "" : a === -1 ? "-" : `${a}\\cdot `;
  return plusConst(`${lead}${pow}`, k);
}

/** a·b^(x−h)+k in plain text for diagrams. */
function fPlain(a: number, b: B, h: number, k: number): string {
  const lead = a === 1 ? "" : a === -1 ? "-" : `(${a})*`;
  return `${lead}${bPlain(b)}^(${polyPlain([1, -h])})${k === 0 ? "" : k > 0 ? `+${k}` : `${k}`}`;
}

const fEval = (a: number, b: B, h: number, k: number, x: number) => a * bNum(b) ** (x - h) + k;

/* ---------------------------------------------------------------- graph to equation */

export const expGraphToEquation: QuestionTemplate = {
  id: "u3.exp-graphs.graph-to-equation",
  skillId: "u3.exp-graphs",
  title: "Match an exponential graph to its equation",
  difficulties: [2, 3, 4],
  formats: ["graph-interpretation", "multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let a = 1;
    let b: B = 2;
    let h = 0;
    let k = 0;
    let x1 = 0;
    let x2 = 1;
    for (let tries = 0; tries < 300; tries++) {
      b = rng.pick<B>(difficulty === 2 ? [2, 3, "half"] : [2, 3, "half", 2, 3]);
      a = difficulty === 2 ? 1 : rng.pick(difficulty === 3 ? [1, 2, -1] : [-1, -2, 2, 3, -3]);
      h = difficulty === 2 ? rng.pick([-2, -1, 0, 1, 2]) : rng.pick([-3, -2, -1, 1, 2, 3]);
      k = rng.pick([-3, -2, -1, 1, 2, 3]);
      x1 = h;
      x2 = b === "half" ? h - 1 : h + 1;
      const y1 = fEval(a, b, h, k, x1);
      const y2 = fEval(a, b, h, k, x2);
      if (Number.isInteger(y2) && Math.abs(y1) <= 7 && Math.abs(y2) <= 7 && Math.abs(x1) <= 6 && Math.abs(x2) <= 6 && y1 !== y2) break;
    }
    const y1 = fEval(a, b, h, k, x1);
    const y2 = fEval(a, b, h, k, x2);
    const diagram: Diagram = {
      type: "graph",
      x: [-7, 7],
      y: [-7, 8],
      step: 1,
      curves: [{ kind: "fn", expr: fPlain(a, b, h, k), tone: "accent" }],
      hlines: [{ y: k, tone: "muted", label: difficulty === 2 ? `y = ${k}` : undefined }],
      points: [
        { x: x1, y: y1, label: `(${x1}, ${y1})` },
        { x: x2, y: y2, label: `(${x2}, ${y2})` },
      ],
      caption: "The dashed line is the horizontal asymptote.",
    };
    const correct = `$f(x) = ${fTex(a, b, h, k)}$`;
    const alt = (aa: number, bb: B, hh: number, kk: number) => `$f(x) = ${fTex(aa, bb, hh, kk)}$`;
    const flipB: B = b === "half" ? 2 : b === 2 ? "half" : "half";
    const wrongs = [
      { label: alt(a, b, -h, k), misconception: "transformation-direction" as const, feedback: "Horizontal shifts go the OPPOSITE way of the sign: check where the graph passes through its 'starting' point $(h, a+k)$." },
      { label: alt(a, b, h, k + (k > 0 ? -1 : 1) * 2), misconception: "concept-misread" as const, feedback: "The constant added at the end is the horizontal asymptote: read $k$ from the dashed line." },
      { label: alt(-a, b, h, k), misconception: "sign-error" as const, feedback: "Check whether the graph opens upward (a > 0) or is reflected over its asymptote (a < 0)." },
      { label: alt(a, flipB, h, k), misconception: "formula-confusion" as const, feedback: "Growth (base > 1) rises to the right; decay (base < 1) falls to the right." },
      { label: alt(a, b, h, k + a), misconception: "concept-misread" as const, feedback: "The asymptote is the dashed line, not the height of the first point." },
    ];
    const { options, correct: cid } = mcq(rng, correct, wrongs);
    const asym = `y = ${k}`;
    return {
      prompt: `The graph of $f(x) = a\\cdot b^{x-h} + k$ is shown with two labeled points and its horizontal asymptote. Which equation matches the graph?`,
      diagram,
      answer: { kind: "choice", options, correct: cid, display: correct.replace(/\$/g, "") },
      answerDisplay: `f(x) = ${fTex(a, b, h, k)}`,
      hints: [
        "Start with the horizontal asymptote: it tells you $k$.",
        "The point where $x - h = 0$ is $(h, a + k)$. Which labeled point is that?",
        "Use the second point to find $b$: the next point differs from the asymptote by $a\\cdot b^{\\pm1}$.",
      ],
      solution: [
        { text: "The horizontal asymptote is the line $" + asym + "$, so $k = " + k + "$." },
        { text: `The point $(${x1}, ${y1})$ is where the exponent $x-h$ is 0, so $a + k = ${y1}$.`, math: `a = ${y1} - (${k}) = ${a},\\quad h = ${h}` },
        { text: `The point $(${x2}, ${y2})$ gives $a\\cdot b${x2 - h === 1 ? "" : `^{${x2 - h}}`} + k = ${y2}$, so $b${x2 - h === 1 ? "" : `^{${x2 - h}}`} = ${numTex((y2 - k) / a)}$.`, math: `b = ${b === "half" ? "\\tfrac12" : b}` },
        { text: "Assemble the equation.", math: `f(x) = ${fTex(a, b, h, k)}` },
      ],
      misconceptions: ["transformation-direction", "sign-error", "concept-misread"],
      params: { a, b, h, k, x1, y1, x2, y2 },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: B; h: number; k: number; x1: number; y1: number; x2: number; y2: number };
    const probs: string[] = [];
    if (Math.abs(fEval(p.a, p.b, p.h, p.k, p.x1) - p.y1) > 1e-9) probs.push("point 1 not on curve");
    if (Math.abs(fEval(p.a, p.b, p.h, p.k, p.x2) - p.y2) > 1e-9) probs.push("point 2 not on curve");
    if (q.diagram?.type === "graph" && q.diagram.hlines?.[0]?.y !== p.k) probs.push("asymptote line != k");
    return probs;
  },
};

/* ---------------------------------------------------------------- build from transformations */

export const expTransformations: QuestionTemplate = {
  id: "u3.exp-graphs.transformations",
  skillId: "u3.exp-graphs",
  title: "Write an exponential from transformations",
  difficulties: [1, 2, 3, 4],
  formats: ["expression"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const base: Base = rng.pick<Base>(difficulty === 1 ? [2, 3, 5, 10] : [2, 3, 5, "e", 4]);
    const bt = base === "e" ? "e" : `${base}`;
    let h = 0;
    let k = 0;
    let a = 1;
    let sx = 1;
    const ops: string[] = [];
    if (difficulty === 3) {
      if (rng.chance(0.5)) {
        sx = -1;
        ops.push("reflected over the $y$-axis");
      } else {
        a = -1;
        ops.push("reflected over the $x$-axis");
      }
    } else if (difficulty === 4) {
      if (rng.chance(0.45)) {
        sx = -1;
        ops.push("reflected over the $y$-axis");
      }
      const s = rng.pick([2, 3, 4]);
      if (rng.chance(0.45)) {
        a = -s;
        ops.push(`reflected over the $x$-axis and stretched vertically by a factor of ${s}`);
      } else {
        a = s;
        ops.push(`stretched vertically by a factor of ${s}`);
      }
    }
    if (difficulty === 1) {
      if (rng.chance(0.5)) {
        h = rng.nonZero(6);
        ops.push(`shifted ${h > 0 ? "right" : "left"} ${Math.abs(h)}`);
      } else {
        k = rng.nonZero(7);
        ops.push(`shifted ${k > 0 ? "up" : "down"} ${Math.abs(k)}`);
      }
    } else {
      h = rng.nonZero(5);
      k = rng.nonZero(7);
      if (rng.chance(0.5)) {
        ops.push(`shifted ${h > 0 ? "right" : "left"} ${Math.abs(h)} and ${k > 0 ? "up" : "down"} ${Math.abs(k)}`);
      } else {
        ops.push(`shifted ${k > 0 ? "up" : "down"} ${Math.abs(k)} and ${h > 0 ? "right" : "left"} ${Math.abs(h)}`);
      }
    }
    const sentence = ops.length === 1 ? ops[0]! : `${ops.slice(0, -1).join(", then ")}, then ${ops[ops.length - 1]}`;
    const exponent = `${sx === -1 ? "-" : ""}(${polyPlain([1, -h])})`;
    const exponentTexInner = sx === -1 ? `-\\left(${argTex(1, -h)}\\right)` : argTex(1, -h);
    const coefStr = a === 1 ? "" : a === -1 ? "-" : `${a}*`;
    const expr = `${coefStr}${bPlain(base)}^(${exponent})${k === 0 ? "" : k > 0 ? `+${k}` : `${k}`}`;
    const lead = a === 1 ? "" : a === -1 ? "-" : `${a}\\cdot `;
    const tex = plusConst(`${lead}${bt}^{${exponentTexInner}}`, k);
    const dist: Distractor[] = [];
    const mk = (aa: number, ssx: number, hh: number, kk: number) => {
      const cs = aa === 1 ? "" : aa === -1 ? "-" : `${aa}*`;
      return `${cs}${bPlain(base)}^(${ssx === -1 ? "-" : ""}(${polyPlain([1, -hh])}))${kk === 0 ? "" : kk > 0 ? `+${kk}` : `${kk}`}`;
    };
    if (h !== 0) dist.push({ value: mk(a, sx, -h, k), misconception: "transformation-direction", feedback: `Shifting ${h > 0 ? "right" : "left"} ${Math.abs(h)} means replacing $x$ with $x ${h > 0 ? "-" : "+"} ${Math.abs(h)}$.` });
    if (k !== 0) dist.push({ value: mk(a, sx, h, -k), misconception: "sign-error", feedback: `Shifting ${k > 0 ? "up" : "down"} ${Math.abs(k)} adds $${k}$ to the whole function.` });
    if (sx === -1) dist.push({ value: mk(a, 1, h, k), misconception: "transformation-direction", feedback: "A reflection over the $y$-axis replaces $x$ with $-x$ INSIDE the exponent." });
    if (a < 0) dist.push({ value: mk(-a, sx, h, k), misconception: "sign-error", feedback: "A reflection over the $x$-axis multiplies the whole exponential by $-1$." });
    if (Math.abs(a) > 1) dist.push({ value: mk(a < 0 ? -1 : 1, sx, h, k), misconception: "formula-confusion", feedback: "Include the vertical stretch factor as a multiplier in front." });
    if (sx === -1 && h !== 0) dist.push({ value: `${coefStr}${bPlain(base)}^(-x${h > 0 ? "-" : "+"}${Math.abs(h)})${k === 0 ? "" : k > 0 ? `+${k}` : `${k}`}`, misconception: "transformation-direction", feedback: "After reflecting, the shift acts on $x$ itself: write $-(x - h)$, not $-x - h$." });
    const spec = { kind: "expression" as const, expr, variables: ["x"], sample: { min: -4, max: 4 }, labels: ["g(x)", "y"], display: `g(x) = ${tex}` };
    return {
      prompt: `The graph of $f(x) = ${bt}^{x}$ is ${sentence}. Write an equation for the resulting function $g(x)$.\n\nApply the transformations in the order given.`,
      answer: spec,
      answerDisplay: `g(x) = ${tex}`,
      inputHint: "Type like -2*3^(x+1)+4",
      hints: [
        "Changes INSIDE the exponent act on $x$ and go the opposite way; changes OUTSIDE (multiply or add) act on $y$.",
        "Handle the transformations one at a time, in the order stated, rewriting the function after each one.",
        `Start with $${bt}^{x}$. ${sx === -1 ? "Replace $x$ with $-x$. " : ""}${a < 0 ? "Multiply by $-1$. " : ""}${Math.abs(a) > 1 ? `Multiply by ${Math.abs(a)}. ` : ""}${h !== 0 ? `Replace $x$ with $x ${h > 0 ? "-" : "+"} ${Math.abs(h)}$. ` : ""}${k !== 0 ? `Add $${k}$.` : ""}`,
      ],
      solution: [
        { text: `Start with the parent function.`, math: `f(x) = ${bt}^{x}` },
        ...(sx === -1 ? [{ text: "Reflect over the $y$-axis: replace $x$ with $-x$.", math: `${bt}^{-x}` }] : []),
        ...(a < 0 ? [{ text: "Reflect over the $x$-axis: multiply the function by $-1$.", math: `-${bt}^{${sx === -1 ? "-x" : "x"}}` }] : []),
        ...(Math.abs(a) > 1 ? [{ text: `Stretch vertically: multiply by ${Math.abs(a)}.` }] : []),
        ...(h !== 0 ? [{ text: `Shift ${h > 0 ? "right" : "left"} ${Math.abs(h)}: replace $x$ with $x ${h > 0 ? "-" : "+"} ${Math.abs(h)}$ (inside the exponent).` }] : []),
        ...(k !== 0 ? [{ text: `Shift ${k > 0 ? "up" : "down"} ${Math.abs(k)}: add $${k}$ (outside).` }] : []),
        { text: "Write the final function.", math: `g(x) = ${tex}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["transformation-direction", "sign-error"],
      params: { base, a, sx, h, k },
    };
  },
  verify(q) {
    const p = q.params as { base: Base; a: number; sx: number; h: number; k: number };
    // Compose the transformations numerically: point (x0, y0) on 2^x -> image point.
    const bv = p.base === "e" ? Math.E : p.base;
    const probs: string[] = [];
    for (const x0 of [-1, 0, 1, 2]) {
      let x = x0;
      let y = bv ** x0;
      x = p.sx === -1 ? -x : x; // y-axis reflection
      y *= p.a; // x-axis reflection and stretch
      x += p.h; // horizontal shift
      y += p.k; // vertical shift
      const g = p.a * bv ** (p.sx * (x - p.h)) + p.k;
      if (Math.abs(g - y) > 1e-9) probs.push(`image point (${x}, ${y}) not on g`);
    }
    return probs;
  },
};

/* ---------------------------------------------------------------- plotting */

export const expPlot: QuestionTemplate = {
  id: "u3.exp-graphs.plot-points",
  skillId: "u3.exp-graphs",
  title: "Plot points of an exponential function",
  difficulties: [2, 3, 4],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const grid = { xMin: -8, xMax: 8, yMin: -8, yMax: 10 };
    let a = 1;
    let b: B = 2;
    let h = 0;
    let k = 0;
    let xs: number[] = [];
    for (let tries = 0; tries < 500; tries++) {
      b = rng.pick<B>([2, 3, "half"]);
      a = difficulty === 2 ? 1 : rng.pick(difficulty === 3 ? [1, 2, -1] : [-1, -2, 2, -3]);
      h = difficulty === 2 ? rng.pick([0, 0, 1, -1]) : rng.pick([-3, -2, -1, 1, 2, 3]);
      k = rng.pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
      const dir = b === "half" ? -1 : 1;
      xs = [0, 1, 2, 3].map((j) => h + dir * j);
      const ys = xs.map((x) => fEval(a, b, h, k, x));
      const ok = ys.every((y) => Number.isInteger(y) && y >= grid.yMin && y <= grid.yMax) && xs.every((x) => x >= grid.xMin && x <= grid.xMax);
      if (ok && !(difficulty === 2 && k === 0)) break;
    }
    const pts = xs.map((x) => ({ x, y: fEval(a, b, h, k, x) }));
    const diagram: Diagram = {
      type: "graph",
      x: [-8, 8],
      y: [-8, 10],
      step: 1,
      hlines: difficulty <= 3 ? [{ y: k, tone: "muted", label: `y = ${k}` }] : [],
      caption: difficulty <= 3 ? "The dashed line is the horizontal asymptote of the function." : undefined,
    };
    const xl = xs.join(", ");
    return {
      prompt: `Graph $f(x) = ${fTex(a, b, h, k)}$ by plotting the four points with $x = ${xl}$.`,
      diagram,
      answer: { kind: "plot", grid, mode: "points", points: pts, display: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\ ") },
      answerDisplay: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\ "),
      hints: [
        "Substitute each $x$-value into the function and compute $y$.",
        "Work out the exponent $x - h$ first, then the power, then multiply by $a$ and add $k$.",
        `The values approach the asymptote $y = ${k}$ on one side but never reach it.`,
      ],
      solution: [
        { text: "Make a table of the four $x$-values.", math: `x = ${xl}` },
        ...pts.map((p) => ({ text: `$x = ${p.x}$:`, math: `f(${p.x}) = ${a === 1 ? "" : a === -1 ? "-" : `${a}\\cdot `}${bTexPow(b)}^{${p.x - h}}${k === 0 ? "" : k > 0 ? ` + ${k}` : ` - ${-k}`} = ${p.y}` })),
        { text: "Plot the points $(x, f(x))$.", math: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\ ") },
      ],
      misconceptions: ["transformation-direction", "order-of-operations"],
      params: { a, b, h, k, xs, ys: pts.map((p) => p.y) },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: B; h: number; k: number; xs: number[]; ys: number[] };
    if (q.answer.kind !== "plot") return ["expected plot"];
    const probs: string[] = [];
    p.xs.forEach((x, i) => {
      const y = fEval(p.a, p.b, p.h, p.k, x);
      const given = q.answer.kind === "plot" ? q.answer.points![i]! : { x: 0, y: 0 };
      if (Math.abs(y - given.y) > 1e-9 || given.x !== x) probs.push(`point ${i} mismatch`);
    });
    return probs;
  },
};

/* ---------------------------------------------------------------- features */

export const expFeatures: QuestionTemplate = {
  id: "u3.exp-graphs.features",
  skillId: "u3.exp-graphs",
  title: "Features of an exponential function",
  difficulties: [2, 3, 4],
  formats: ["numeric", "interval", "multiple-choice"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const b: B = rng.pick<B>(difficulty === 2 ? [2, 3, "half"] : [2, 3, "half", 4]);
    const a = difficulty === 2 ? 1 : rng.pick([2, 3, -1, -2, 4, -3]);
    const h = difficulty === 2 ? 0 : rng.pick([-2, -1, 1, 2, 3]);
    const k = rng.nonZero(6);
    const bn = bNum(b);
    // y-intercept: f(0) = a·b^(−h) + k
    const bFrac: Frac = b === "half" ? frac(1, 2) : frac(b === "e" ? 3 : (b as number));
    const yi = bFrac.pow(-h).mul(a).add(k);
    const range: IntervalPart = a > 0 ? { lo: k, hi: Infinity, loClosed: false, hiClosed: false } : { lo: -Infinity, hi: k, loClosed: false, hiClosed: false };
    const increasing = (a > 0 && bn > 1) || (a < 0 && bn < 1);
    const parts = [
      { id: "asym", label: "Horizontal asymptote: $y = $", answer: { kind: "numeric" as const, value: k, exact: String(k), display: `${k}` }, inputHint: "y = ?" },
      { id: "yint", label: "$y$-intercept (the value of $f(0)$)", answer: { kind: "numeric" as const, value: yi.toNumber(), exact: yi.toString(), display: yi.toTex(), requireExact: true }, inputHint: "A number or fraction" },
      { id: "range", label: "Range of $f$", answer: { kind: "interval" as const, parts: [range], notation: "interval" as const, display: a > 0 ? `(${k}, \\infty)` : `(-\\infty, ${k})` }, inputHint: "Interval notation" },
      ...(difficulty === 4
        ? [
            {
              id: "behavior",
              label: "On its whole domain, $f$ is",
              answer: {
                kind: "choice" as const,
                options: [
                  { id: "inc", label: "increasing" },
                  { id: "dec", label: "decreasing" },
                ],
                correct: increasing ? "inc" : "dec",
                display: increasing ? "\\text{increasing}" : "\\text{decreasing}",
              },
            },
          ]
        : []),
    ];
    const tex = fTex(a, b, h, k);
    const disp = `y=${k};\\ f(0)=${yi.toTex()};\\ R=${a > 0 ? `(${k},\\infty)` : `(-\\infty,${k})`}${difficulty === 4 ? `;\\ \\text{${increasing ? "increasing" : "decreasing"}}` : ""}`;
    return {
      prompt: `For $f(x) = ${tex}$, find the following.`,
      answer: { kind: "composite", parts, display: disp },
      answerDisplay: disp,
      hints: [
        "The exponential part $b^{x-h}$ is always positive and approaches 0 on one side, so the asymptote comes from the constant at the end.",
        "For the $y$-intercept, substitute $x = 0$. Negative exponents give fractions.",
        "A positive coefficient puts the graph above the asymptote; a negative one puts it below.",
      ],
      solution: [
        { text: "Horizontal asymptote: the exponential piece tends to 0, so $f(x)$ approaches the constant $k$.", math: `y = ${k}` },
        { text: "$y$-intercept: substitute $x=0$.", math: `f(0) = ${a === 1 ? "" : a === -1 ? "-" : `${a}\\cdot `}${bTexPow(b)}^{${-h}} ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${yi.toTex()}` },
        { text: `Range: ${a > 0 ? "positive" : "negative"} coefficient, so $f(x)$ is ${a > 0 ? "above" : "below"} the asymptote and never reaches it.`, math: a > 0 ? `(${k}, \\infty)` : `(-\\infty, ${k})` },
        ...(difficulty === 4 ? [{ text: `The base ${b === "half" ? "$\\frac12$ is less than 1" : "is greater than 1"} and the coefficient is ${a > 0 ? "positive" : "negative"}, so the function is ${increasing ? "increasing" : "decreasing"}.` }] : []),
      ],
      misconceptions: ["domain-restriction", "interval-notation"],
      params: { a, b, h, k, yi: yi.toString(), range },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: B; h: number; k: number; yi: string };
    const f0 = fEval(p.a, p.b, p.h, p.k, 0);
    const [n, d] = p.yi.split("/").map(Number);
    const yi = (n ?? 0) / (d ?? 1);
    const probs: string[] = [];
    if (Math.abs(f0 - yi) > 1e-9 && p.b !== "e") probs.push(`f(0) = ${f0} vs ${yi}`);
    if (Math.abs(fEval(p.a, p.b, p.h, p.k, -60) - p.k) > 1e-6 && bNum(p.b) > 1) probs.push("asymptote at -inf is not k");
    if (Math.abs(fEval(p.a, p.b, p.h, p.k, 60) - p.k) > 1e-6 && bNum(p.b) < 1) probs.push("asymptote at +inf is not k");
    return probs;
  },
};
