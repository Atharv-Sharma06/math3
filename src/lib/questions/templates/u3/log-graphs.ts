/**
 * u3.log-graphs: y = a·log_b(x − h) + k. Teacher method: build the log graph
 * from the table of the inverse exponential (swap x and y), then translate.
 * Key points: (h+1, k), (h+b, k+a), (h+b², k+2a). Vertical asymptote x = h.
 */
import { frac } from "@/lib/math/frac";
import { polyPlain } from "@/lib/math/tex";
import type { Diagram, Distractor, QuestionTemplate } from "../../types";
import { argTex, cleanDistractors, logTex, mcq, numTex, plusConst } from "./util";

/** "x - h" with safe parentheses (and plain "x" when h = 0). */
const hx = (h: number) => (h === 0 ? "x" : h < 0 ? `x - (${h})` : `x - ${h}`);

const logPlainFn = (a: number, b: number, h: number, k: number) => {
  const lead = a === 1 ? "" : a === -1 ? "-" : `(${a})*`;
  return `${lead}log_${b}(${polyPlain([1, -h])})${k === 0 ? "" : k > 0 ? `+${k}` : `${k}`}`;
};

function fTex(a: number, b: number, h: number, k: number): string {
  const lead = a === 1 ? "" : a === -1 ? "-" : `${a}`;
  return plusConst(`${lead}${logTex(b, argTex(1, -h), true)}`, k);
}

const fVal = (a: number, b: number, h: number, k: number, x: number) => a * (Math.log(x - h) / Math.log(b)) + k;

/* ---------------------------------------------------------------- graph to equation */

export const logGraphToEquation: QuestionTemplate = {
  id: "u3.log-graphs.graph-to-equation",
  skillId: "u3.log-graphs",
  title: "Match a logarithmic graph to its equation",
  difficulties: [2, 3, 4],
  formats: ["graph-interpretation", "multiple-choice"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let a = 1;
    let b = 2;
    let h = 0;
    let k = 0;
    for (let tries = 0; tries < 300; tries++) {
      b = rng.pick([2, 2, 3]);
      a = difficulty === 2 ? 1 : rng.pick(difficulty === 3 ? [1, -1, 2] : [-1, -2, 2, 3, -3]);
      h = difficulty === 2 ? rng.pick([-3, -2, -1, 1, 2, 3]) : rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
      k = rng.pick([-3, -2, -1, 1, 2, 3]);
      const p2 = { x: h + b, y: a + k };
      if (Math.abs(p2.y) <= 6 && p2.x <= 9 && h + 1 <= 9 && Math.abs(h) <= 5) break;
    }
    const p1 = { x: h + 1, y: k };
    const p2 = { x: h + b, y: a + k };
    const diagram: Diagram = {
      type: "graph",
      x: [-8, 11],
      y: [-8, 8],
      step: 1,
      curves: [{ kind: "fn", expr: logPlainFn(a, b, h, k), tone: "accent" }],
      vlines: [{ x: h, tone: "muted", label: difficulty === 2 ? `x = ${h}` : undefined }],
      points: [
        { x: p1.x, y: p1.y, label: `(${p1.x}, ${p1.y})` },
        { x: p2.x, y: p2.y, label: `(${p2.x}, ${p2.y})` },
      ],
      caption: "The dashed line is the vertical asymptote.",
    };
    const correct = `$f(x) = ${fTex(a, b, h, k)}$`;
    const alt = (aa: number, bb: number, hh: number, kk: number) => `$f(x) = ${fTex(aa, bb, hh, kk)}$`;
    const wrongs = [
      { label: alt(a, b, -h, k), misconception: "transformation-direction" as const, feedback: "Horizontal shifts go the OPPOSITE way of the sign: the vertical asymptote $x = h$ comes from $x - h$." },
      { label: alt(a, b, h, -k), misconception: "sign-error" as const, feedback: "The point on the graph where the log equals 0 is $(h+1, k)$: read $k$ from its $y$-coordinate." },
      { label: alt(-a, b, h, k), misconception: "sign-error" as const, feedback: "Check whether the graph rises (a > 0) or falls (a < 0) as $x$ increases." },
      { label: alt(a, b === 2 ? 3 : 2, h, k), misconception: "formula-confusion" as const, feedback: "Use the second point: it is $(h + b, a + k)$, so the distance from the asymptote's first point tells the base." },
      { label: alt(a, b, h, k + (k > 0 ? -1 : 1)), misconception: "concept-misread" as const, feedback: "Compare the labeled point $(h+1,\\ k)$: its $y$-coordinate is the vertical shift." },
    ];
    const { options, correct: cid } = mcq(rng, correct, wrongs);
    return {
      prompt: "The graph of $f(x) = a\\log_b(x-h) + k$ is shown with two labeled points and its vertical asymptote. Which equation matches the graph?",
      diagram,
      answer: { kind: "choice", options, correct: cid, display: correct.replace(/\$/g, "") },
      answerDisplay: `f(x) = ${fTex(a, b, h, k)}`,
      hints: [
        "The vertical asymptote is $x = h$.",
        "The point one unit to the right of the asymptote is $(h+1, k)$, because $\\log_b(1) = 0$.",
        "The point $(h + b, a + k)$ lets you find $b$ (and the sign of $a$): how far from the asymptote is it?",
      ],
      solution: [
        { text: `The asymptote is $x = ${h}$, so the argument is $${argTex(1, -h)}$.`, math: `h = ${h}` },
        { text: `The point $(${p1.x}, ${p1.y})$ is one unit right of the asymptote, where the log is 0, so $k = ${k}$.` },
        { text: `The point $(${p2.x}, ${p2.y})$ is $${b}$ units right of the asymptote, where $\\log_{${b}}(${b}) = 1$, so $a + k = ${p2.y}$.`, math: `a = ${p2.y} - (${k}) = ${a},\\quad b = ${b}` },
        { text: "Assemble.", math: `f(x) = ${fTex(a, b, h, k)}` },
      ],
      misconceptions: ["transformation-direction", "sign-error"],
      params: { a, b, h, k, p1, p2 },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; h: number; k: number; p1: { x: number; y: number }; p2: { x: number; y: number } };
    const probs: string[] = [];
    if (Math.abs(fVal(p.a, p.b, p.h, p.k, p.p1.x) - p.p1.y) > 1e-9) probs.push("point 1 not on curve");
    if (Math.abs(fVal(p.a, p.b, p.h, p.k, p.p2.x) - p.p2.y) > 1e-9) probs.push("point 2 not on curve");
    if (q.diagram?.type === "graph" && q.diagram.vlines?.[0]?.x !== p.h) probs.push("asymptote != h");
    return probs;
  },
};

/* ---------------------------------------------------------------- key points to plot */

export const logKeyPoints: QuestionTemplate = {
  id: "u3.log-graphs.key-points",
  skillId: "u3.log-graphs",
  title: "Plot the key points of a log graph",
  difficulties: [2, 3, 4],
  formats: ["graph-plot"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const grid = { xMin: -6, xMax: 14, yMin: -8, yMax: 8 };
    let a = 1;
    let b = 2;
    let h = 0;
    let k = 0;
    for (let tries = 0; tries < 300; tries++) {
      b = rng.pick([2, 2, 3]);
      a = difficulty === 2 ? 1 : rng.pick(difficulty === 3 ? [1, -1, 2] : [-1, -2, 2, -1]);
      h = rng.pick([-4, -3, -2, -1, 0, 1, 2, 3]);
      k = rng.pick([-3, -2, -1, 0, 1, 2, 3]);
      if (h + b * b <= grid.xMax && Math.abs(k + 2 * a) <= 8 && (difficulty > 2 || (h !== 0 && k !== 0))) break;
    }
    const pts = [
      { x: h + 1, y: k },
      { x: h + b, y: k + a },
      { x: h + b * b, y: k + 2 * a },
    ];
    const f = fTex(a, b, h, k);
    const onCurve = difficulty === 4;
    const diagram: Diagram = {
      type: "graph",
      x: [-6, 14],
      y: [-8, 8],
      step: 1,
      vlines: difficulty <= 3 ? [{ x: h, tone: "muted", label: `x = ${h}` }] : [],
      caption: difficulty <= 3 ? "The dashed line is the vertical asymptote." : undefined,
    };
    const xs = pts.map((p) => p.x).join(", ");
    return {
      prompt: onCurve
        ? `Graph $f(x) = ${f}$ by placing three different points with integer coordinates that lie on its graph.`
        : difficulty === 2
          ? `Graph $f(x) = ${f}$ by plotting the points with $x = ${xs}$. (Hint: make the argument $${hx(h)}$ equal 1, ${b} and ${b * b}.)`
          : `Graph $f(x) = ${f}$ by plotting the three points with $x = ${xs}$.`,
      diagram,
      answer: onCurve
        ? { kind: "plot", grid, mode: "on-curve", expr: logPlainFn(a, b, h, k), count: 3, display: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\ ") }
        : { kind: "plot", grid, mode: "points", points: pts, display: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\ ") },
      answerDisplay: `${pts.map((p) => `(${p.x}, ${p.y})`).join(",\\ ")}${onCurve ? "\\ \\text{(or any other integer points on the curve)}" : ""}`,
      hints: [
        "Use the inverse: $y = \\log_b(u)$ means $b^{y} = u$. Pick arguments $u$ that are powers of the base: 1, $b$, $b^2$.",
        `Set $${hx(h)}$ equal to 1, ${b}, and ${b * b}, then compute $f$ at each.`,
        `Remember the vertical shift ${k === 0 ? "(none here)" : `of ${k}`} and the ${a < 0 ? "reflection" : "stretch"} factor $a = ${a}$.`,
      ],
      solution: [
        { text: "Choose arguments that are powers of the base so the logs are easy: 1, $b$, $b^2$.", math: `${hx(h)} \\in \\{1,\\ ${b},\\ ${b * b}\\}` },
        { text: "Solve for $x$.", math: `x = ${pts.map((p) => p.x).join(",\\ ")}` },
        {
          text: "Evaluate the function at each (the logs are 0, 1 and 2).",
          math: pts
            .map((p, i) => {
              const lead = i === 0 ? "0" : a === 1 ? `${i}` : a === -1 ? `-${i}` : `${a}\\cdot ${i}`;
              const withK = k === 0 ? lead : `${lead} ${k > 0 ? "+" : "-"} ${Math.abs(k)}`;
              return withK === String(p.y) ? `f(${p.x}) = ${p.y}` : `f(${p.x}) = ${withK} = ${p.y}`;
            })
            .join(",\\quad "),
        },
        { text: "Plot the points; the curve approaches the vertical asymptote but never touches it.", math: pts.map((p) => `(${p.x}, ${p.y})`).join(",\\ ") },
      ],
      misconceptions: ["transformation-direction", "concept-misread"],
      params: { a, b, h, k, pts, onCurve },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; h: number; k: number; pts: { x: number; y: number }[] };
    const probs: string[] = [];
    for (const pt of p.pts) if (Math.abs(fVal(p.a, p.b, p.h, p.k, pt.x) - pt.y) > 1e-9) probs.push(`(${pt.x}, ${pt.y}) not on curve`);
    return probs;
  },
};

/* ---------------------------------------------------------------- true statements */

interface Stmt {
  id: string;
  text: string;
  holds: (a: number, b: number, h: number, k: number) => boolean;
  fb: string;
}

function statements(a: number, b: number, h: number, k: number): Stmt[] {
  const all: Stmt[] = [
    { id: "dom", text: `The domain is $(${h}, \\infty)$.`, holds: (_a, _b, hh) => hh === h, fb: "" },
    { id: "dom-neg", text: `The domain is $(${-h}, \\infty)$.`, holds: () => false, fb: "The domain boundary is where the argument is 0: $x - h = 0$ gives $x = h$." },
    { id: "dom-k", text: `The domain is $(${k}, \\infty)$.`, holds: () => false, fb: "The vertical shift $k$ does not change the domain; the domain comes from the argument." },
    { id: "va", text: `The vertical asymptote is $x = ${h}$.`, holds: () => true, fb: "" },
    { id: "va-neg", text: `The vertical asymptote is $x = ${-h}$.`, holds: () => false, fb: "The asymptote is the value of $x$ that makes the argument 0, so it is $x = h$, not $-h$." },
    { id: "ha", text: `The horizontal asymptote is $y = ${k}$.`, holds: () => false, fb: "A logarithmic function has a VERTICAL asymptote, not a horizontal one. The value $k$ is a vertical shift." },
    { id: "pt1", text: `The graph passes through $(${h + 1}, ${k})$.`, holds: () => true, fb: "" },
    { id: "pt-h", text: `The graph passes through $(${h}, ${k})$.`, holds: () => false, fb: "$x = h$ is the asymptote: the graph never touches it." },
    { id: "pt2", text: `The graph passes through $(${h + b}, ${a + k})$.`, holds: () => true, fb: "" },
    { id: "pt-bad", text: `The graph passes through $(${h + b}, ${k - a})$.`, holds: () => false, fb: "At $x - h = b$ the log equals 1, so $y = a + k$." },
    { id: "inc", text: "The function is increasing on its domain.", holds: () => a > 0, fb: a > 0 ? "" : "With a negative coefficient $a$ the graph is reflected over the $x$-axis, so it is DEcreasing." },
    { id: "dec", text: "The function is decreasing on its domain.", holds: () => a < 0, fb: a < 0 ? "" : "With a positive coefficient and base greater than 1 the graph rises." },
    { id: "range", text: "The range is all real numbers.", holds: () => true, fb: "" },
    { id: "range-k", text: `The range is $(${k}, \\infty)$.`, holds: () => false, fb: "A log takes every real value; there is no horizontal bound." },
    { id: "inv", text: `The inverse function has the horizontal asymptote $y = ${h}$.`, holds: () => true, fb: "" },
    { id: "inv-bad", text: `The inverse function has the vertical asymptote $x = ${k}$.`, holds: () => false, fb: "The inverse of a log is an exponential: it has a HORIZONTAL asymptote, at $y = h$." },
    { id: "end", text: `As $x$ approaches ${h} from the right, $f(x) \\to -\\infty$.`, holds: () => a > 0, fb: a > 0 ? "" : "With a negative coefficient, the function goes to $+\\infty$ near the asymptote." },
  ];
  const usable = all.filter((s) => !(s.id === "dom-neg" && h === 0) && !(s.id === "va-neg" && h === 0) && !(s.id === "dom-k" && k === h) && !(s.id === "pt-bad" && a === 0));
  // Keep one statement per distinct text, preferring the true one when two coincide.
  const seen = new Set<string>();
  const out: Stmt[] = [];
  for (const s of [...usable.filter((x) => x.holds(a, b, h, k)), ...usable.filter((x) => !x.holds(a, b, h, k))]) {
    if (seen.has(s.text)) continue;
    seen.add(s.text);
    out.push(s);
  }
  return out;
}

export const logTrueStatements: QuestionTemplate = {
  id: "u3.log-graphs.true-statements",
  skillId: "u3.log-graphs",
  title: "True statements about a log graph",
  difficulties: [3, 4, 5],
  formats: ["multiple-select"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const b = rng.pick([2, 3, 4, 5]);
    const a = rng.pick(difficulty === 3 ? [1, 2, -1] : [-1, -2, 2, 3, -3]);
    const h = rng.pick([-4, -3, -2, -1, 1, 2, 3, 4]);
    const k = rng.nonZero(5);
    const pool = statements(a, b, h, k);
    const trues = pool.filter((s) => s.holds(a, b, h, k));
    const falses = pool.filter((s) => !s.holds(a, b, h, k));
    const nTrue = difficulty === 3 ? 2 : rng.pick([2, 3]);
    const chosen = rng.shuffle([...rng.sample(trues, Math.min(nTrue, trues.length)), ...rng.sample(falses, 5 - Math.min(nTrue, trues.length))]);
    const ids = ["a", "b", "c", "d", "e"];
    // Avoid contradictory pairs (increasing + decreasing both appear is fine: exactly one holds).
    const options = chosen.map((s, i) => ({
      id: ids[i]!,
      label: s.text,
      ...(s.holds(a, b, h, k) ? {} : { misconception: "concept-misread" as const, feedback: s.fb }),
    }));
    const correct = chosen.flatMap((s, i) => (s.holds(a, b, h, k) ? [ids[i]!] : []));
    return {
      prompt: `Consider $f(x) = ${fTex(a, b, h, k)}$. Select ALL of the true statements.`,
      answer: { kind: "multi", options, correct, display: chosen.filter((s) => s.holds(a, b, h, k)).map((s) => s.text.replace(/\$/g, "")).join(";\\ ") },
      answerDisplay: chosen.filter((s) => s.holds(a, b, h, k)).map((s) => `\\text{${s.text.replace(/\$([^$]*)\$/g, "}$1\\text{")}}`).join(";\\quad "),
      hints: [
        "The argument $x - h$ must be positive. What does that say about the domain and the vertical asymptote?",
        "$\\log_b(1) = 0$ and $\\log_b(b) = 1$ give the points $(h+1, k)$ and $(h+b, a+k)$.",
        "The sign of $a$ decides whether the graph rises or falls. A log function has no horizontal asymptote, and its range is all real numbers.",
      ],
      solution: [
        { text: `Domain and asymptote: the argument $${hx(h)}$ must be positive, so the domain is $(${h}, \\infty)$ and the vertical asymptote is $x = ${h}$.` },
        { text: `Points: when the argument is 1 the log is 0 (point $(${h + 1}, ${k})$); when it is ${b} the log is 1 (point $(${h + b}, ${a + k})$).` },
        { text: `Behavior: $a = ${a}$ is ${a > 0 ? "positive, so the graph rises" : "negative, so the graph is reflected and falls"}. The range is all real numbers. The inverse is an exponential with horizontal asymptote $y = ${h}$.` },
        { text: "Select only the statements that agree with these facts." },
      ],
      misconceptions: ["concept-misread", "domain-restriction"],
      params: { a, b, h, k, ids: chosen.map((s) => s.id), correct },
    };
  },
  verify(q) {
    const p = q.params as { a: number; b: number; h: number; k: number; ids: string[]; correct: string[] };
    const letters = ["a", "b", "c", "d", "e"];
    const pool = statements(p.a, p.b, p.h, p.k);
    const probs: string[] = [];
    const want = p.ids.flatMap((id, i) => (pool.find((s) => s.id === id)!.holds(p.a, p.b, p.h, p.k) ? [letters[i]!] : []));
    if (JSON.stringify(want) !== JSON.stringify(p.correct)) probs.push("truth values mismatch");
    // independent numeric spot checks of the facts used
    if (!(fVal(p.a, p.b, p.h, p.k, p.h + 1) === p.k)) probs.push("(h+1, k) not on curve");
    if (Math.abs(fVal(p.a, p.b, p.h, p.k, p.h + p.b) - (p.a + p.k)) > 1e-9) probs.push("(h+b, a+k) not on curve");
    const near = fVal(p.a, p.b, p.h, p.k, p.h + 1e-12);
    if ((p.a > 0) !== (near < -5)) probs.push("end behaviour near the asymptote is inconsistent");
    return probs;
  },
};

/* ---------------------------------------------------------------- inverse point */

export const logInversePoint: QuestionTemplate = {
  id: "u3.log-graphs.inverse-point",
  skillId: "u3.log-graphs",
  title: "Find a point using the inverse",
  difficulties: [1, 2, 3],
  formats: ["point"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    if (difficulty <= 2) {
      const b = rng.pick(difficulty === 1 ? [2, 3, 5, 10] : [2, 3, 4, 5]);
      const m = rng.int(difficulty === 1 ? 1 : 0, b >= 5 ? 3 : 4);
      const kShift = difficulty === 1 ? 0 : rng.nonZero(5);
      const yVal = b ** m + kShift;
      const fText = kShift === 0 ? `f(x) = ${b}^{x}` : plusConst(`${b}^{x}`, kShift).replace(/^/, "f(x) = ");
      const inv = kShift === 0 ? `g(x) = \\log_{${b}}(x)` : `g(x) = \\log_{${b}}\\left(x ${kShift > 0 ? "-" : "+"} ${Math.abs(kShift)}\\right)`;
      const spec = { kind: "point" as const, x: yVal, y: m, display: `(${yVal}, ${m})` };
      const dist: Distractor[] = [
        { value: `(${m}, ${yVal})`, misconception: "concept-misread", feedback: "You did not swap the coordinates. An inverse reverses $(x, y)$ to $(y, x)$." },
        { value: `(${-m}, ${-yVal})`, misconception: "sign-error", feedback: "Reflecting over $y = x$ swaps the coordinates; it does not negate them." },
        { value: `(${b ** m}, ${m})`, misconception: "concept-misread", feedback: kShift === 0 ? "Check the power." : `Include the vertical shift ${kShift}: the point on $f$ is $(${m}, ${b ** m} ${kShift > 0 ? "+" : "-"} ${Math.abs(kShift)})$.` },
      ];
      return {
        prompt: `The point $(${m}, ${yVal})$ lies on the graph of $${fText}$. What is the corresponding point on the graph of its inverse $${inv}$?`,
        answer: spec,
        answerDisplay: `(${yVal}, ${m})`,
        inputHint: "Type a point like (8, 3)",
        hints: ["Inverse functions swap inputs and outputs.", "Swap the coordinates of the given point.", `$(${m}, ${yVal}) \\to (\\ ?\\ ,\\ ?\\ )$ with the $x$ and $y$ values exchanged.`],
        solution: [
          { text: "A point $(x, y)$ on $f$ becomes the point $(y, x)$ on the inverse, because the graphs are reflections over $y = x$.", math: `(${m}, ${yVal}) \\to (${yVal}, ${m})` },
          { text: `Check: $g(${yVal}) = ${m}$.`, math: kShift === 0 ? `\\log_{${b}}(${yVal}) = ${m}` : `\\log_{${b}}(${yVal} ${kShift > 0 ? "-" : "+"} ${Math.abs(kShift)}) = \\log_{${b}}(${b ** m}) = ${m}` },
        ],
        distractors: cleanDistractors(spec, dist),
        misconceptions: ["concept-misread", "inverse-procedure"],
        params: { b, m, kShift, yVal, a: 1, h: kShift, k: 0 },
      };
    }
    const b = rng.pick([2, 4, 5, 10]);
    const a = rng.pick([1, 2, -1, 3, -2]);
    const h = rng.nonZero(5);
    const k = rng.nonZero(5);
    const m = rng.pick([-2, -1, 0, 1, 2, 3]);
    const xVal = h + b ** m;
    const yVal = a * m + k;
    const spec = { kind: "point" as const, x: xVal, y: yVal, display: `(${numTex(xVal)}, ${yVal})` };
    const g = fTex(a, b, h, k);
    const argT = m === 0 ? "1" : m > 0 ? `${b ** m}` : frac(1, b ** -m).toTex();
    const dist: Distractor[] = [
      { value: `(${b ** m}, ${yVal})`, misconception: "transformation-direction", feedback: `The argument is $${hx(h)}$, so $x = ${h} + ${argT}$, not just ${argT}.` },
      { value: `(${xVal}, ${m})`, misconception: "concept-misread", feedback: `The $y$-coordinate is the full value $a\\cdot(\\text{log}) + k$, not just the log.` },
      { value: `(${h - b ** m}, ${yVal})`, misconception: "sign-error", feedback: `Solve $${hx(h)} = ${argT}$ by ADDING ${h} to both sides.` },
      { value: `(${xVal}, ${a * m - k})`, misconception: "sign-error", feedback: `Add the vertical shift: $y = ${a}\\cdot ${m} + ${k < 0 ? `(${k})` : k}$.` },
    ];
    return {
      prompt: `Find the point on the graph of $g(x) = ${g}$ whose $x$-coordinate makes the argument of the log equal $${argT}$.\n\nGive the point as $(x, y)$.`,
      answer: spec,
      answerDisplay: `(${numTex(xVal)}, ${yVal})`,
      inputHint: "Type like (6.5, -2) or (13/2, -2)",
      hints: [
        `Set the argument $${hx(h)}$ equal to $${argT}$ and solve for $x$.`,
        `Evaluate the log: $\\log_{${b}}\\left(${argT}\\right) = ${m}$ because $${b}^{${m}} = ${argT}$.`,
        "Substitute that value into the rest of the function: multiply by $a$, then add $k$.",
      ],
      solution: [
        { text: "Find $x$ from the argument.", math: `${hx(h)} = ${argT}\\ \\Rightarrow\\ x = ${numTex(xVal)}` },
        { text: "Evaluate the log.", math: `\\log_{${b}}\\left(${argT}\\right) = ${m}` },
        { text: "Apply the coefficient and the vertical shift.", math: `g(${numTex(xVal)}) = ${m === 0 ? "" : a === 1 ? "" : a === -1 ? "-" : `${a}\\cdot `}${m < 0 ? `(${m})` : m} ${k < 0 ? "-" : "+"} ${Math.abs(k)} = ${yVal}` },
      ],
      distractors: cleanDistractors(spec, dist),
      misconceptions: ["transformation-direction", "sign-error"],
      params: { b, a, h, k, m, xVal, yVal },
    };
  },
  verify(q) {
    const p = q.params as { b: number; a: number; h: number; k: number; m?: number; xVal?: number; yVal: number; kShift?: number };
    if (q.answer.kind !== "point") return ["expected point"];
    if (p.xVal === undefined) {
      // inverse of b^x + kShift: x -> log_b(x - kShift)
      const back = Math.log(q.answer.x - (p.kShift ?? 0)) / Math.log(p.b);
      return Math.abs(back - q.answer.y) < 1e-9 ? [] : [`g(x) = ${back} but point says ${q.answer.y}`];
    }
    const y = p.a * (Math.log(q.answer.x - p.h) / Math.log(p.b)) + p.k;
    return Math.abs(y - q.answer.y) < 1e-9 ? [] : [`g(${q.answer.x}) = ${y} but point says ${q.answer.y}`];
  },
};
