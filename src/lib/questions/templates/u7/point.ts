/**
 * u7.trig-from-point
 */
import { frac, Frac } from "@/lib/math/frac";
import type { QuestionTemplate } from "../../types";
import { Surd, fracAnswer, keepWrong, surdAnswer, surdRoot, type DSpec, type TrigFn } from "./helpers";

const ROMAN = ["I", "II", "III", "IV"];

const TRIPLES: [number, number, number][] = [
  [3, 4, 5],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [20, 21, 29],
  [6, 8, 10],
  [9, 12, 15],
];

function isSquare(n: number): boolean {
  const r = Math.round(Math.sqrt(n));
  return r * r === n;
}

/** Surd value of fn for the point (x, y) with hypotenuse R. */
function ratioSurd(fn: TrigFn, x: number, y: number, R: Surd): Surd {
  const X = Surd.int(x);
  const Y = Surd.int(y);
  switch (fn) {
    case "sin":
      return Y.div(R);
    case "cos":
      return X.div(R);
    case "tan":
      return Y.div(X);
    case "csc":
      return R.div(Y);
    case "sec":
      return R.div(X);
    case "cot":
      return X.div(Y);
  }
}

function ratioNum(fn: TrigFn, x: number, y: number): number {
  const r = Math.hypot(x, y);
  return { sin: y / r, cos: x / r, tan: y / x, csc: r / y, sec: r / x, cot: x / y }[fn];
}

const FN_NAME: Record<TrigFn, string> = { sin: "sine", cos: "cosine", tan: "tangent", csc: "cosecant", sec: "secant", cot: "cotangent" };

const quadOf = (x: number, y: number): 1 | 2 | 3 | 4 => (x > 0 && y > 0 ? 1 : x < 0 && y > 0 ? 2 : x < 0 ? 3 : 4);

/* ------------------------------------------------------------------ */
/* u7.trig-from-point.from-point                                        */
/* ------------------------------------------------------------------ */

/** n/d as LaTeX, collapsing a denominator of +-1 so we never print \frac{5}{1}. */
const ratioTex = (n: number, d: number) => (Math.abs(d) === 1 ? `${n * d}` : `\\frac{${n}}{${d}}`);

export const pointFromPoint: QuestionTemplate = {
  id: "u7.trig-from-point.from-point",
  skillId: "u7.trig-from-point",
  title: "Trig values from a point on the terminal side",
  difficulties: [1, 2, 3, 4],
  formats: ["graph-interpretation", "fraction", "radical"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    let x: number;
    let y: number;
    if (difficulty <= 2) {
      const [a, b] = rng.pick(TRIPLES);
      const swap = rng.chance(0.5);
      const sx = difficulty === 1 ? 1 : rng.sign();
      const sy = difficulty === 1 ? 1 : rng.sign();
      x = sx * (swap ? a : b);
      y = sy * (swap ? b : a);
    } else {
      do {
        x = rng.nonZero(7);
        y = rng.nonZero(7);
      } while (isSquare(x * x + y * y));
    }
    const rr = x * x + y * y;
    const R = isSquare(rr) ? Surd.int(Math.round(Math.sqrt(rr))) : surdRoot(1, rr);
    const fns: TrigFn[] = difficulty <= 3 ? ["sin", "cos", "tan"] : ["csc", "sec", "cot", "tan"];
    const fn = rng.pick(fns);
    const ans = ratioSurd(fn, x, y, R);
    const rTex = isSquare(rr) ? `${Math.round(Math.sqrt(rr))}` : R.tex();
    const quad = quadOf(x, y);
    const m = Math.max(Math.abs(x), Math.abs(y)) + 2;
    const swapXY = (f: TrigFn): TrigFn => (f === "sin" ? "cos" : f === "cos" ? "sin" : f === "tan" ? "cot" : f === "cot" ? "tan" : f === "csc" ? "sec" : "csc");
    const defTex = { sin: "\\frac{y}{r}", cos: "\\frac{x}{r}", tan: "\\frac{y}{x}", csc: "\\frac{r}{y}", sec: "\\frac{r}{x}", cot: "\\frac{x}{y}" }[fn];
    const ds: DSpec[] = [
      { value: ratioSurd(swapXY(fn), x, y, R).plain(), misconception: "trig-values", feedback: "You swapped the roles of $x$ and $y$. Sine and cosecant use $y$; cosine and secant use $x$." },
      { value: ans.neg().plain(), misconception: "quadrant-sign", feedback: "Check the sign: $x$ and $y$ keep their signs in the ratio, and $r$ is always positive." },
      ...(fn === "sin" || fn === "cos" ? [{ value: `${fn === "sin" ? y : x}/${Math.abs(x) + Math.abs(y)}`, misconception: "arithmetic" as const, feedback: "$r$ is the distance from the origin, $\\sqrt{x^2 + y^2}$, not $|x| + |y|$." }] : []),
      ...(fn === "tan" ? [{ value: `${y}/${Math.round(Math.sqrt(rr))}`, misconception: "concept-misread" as const, feedback: "Tangent is $\\frac{y}{x}$ — it does not involve $r$." }] : []),
    ];
    return {
      prompt: `The point $P(${x}, ${y})$ lies on the terminal side of an angle $\\theta$ in standard position. Find the exact value of $\\${fn}\\theta$.${ans.hasRadical() ? " Rationalize the denominator." : " Write the answer as a fraction in lowest terms."}`,
      diagram: {
        type: "graph",
        x: [-m, m],
        y: [-m, m],
        curves: [
          { kind: "segment", from: [0, 0], to: [x, y], tone: "accent" },
          { kind: "segment", from: [x, y], to: [x, 0], dashed: true, tone: "muted" },
        ],
        points: [{ x, y, label: `P(${x}, ${y})`, tone: "accent" }, { x: 0, y: 0 }],
        caption: "Terminal side of $\\theta$ through $P$",
      },
      answer: surdAnswer(ans),
      answerDisplay: ans.tex(),
      inputHint: ans.hasRadical() ? "Exact value, e.g. -2*sqrt(5)/5" : "A fraction, e.g. -4/5",
      hints: [
        `Drop a perpendicular from $P$ to the $x$-axis to see a right triangle with legs $|x| = ${Math.abs(x)}$ and $|y| = ${Math.abs(y)}$.`,
        `First find the distance from the origin: $r = \\sqrt{x^2 + y^2}$. Then ${FN_NAME[fn]} is $${defTex}$, keeping the signs of $x$ and $y$.`,
        `$r = ${rTex}$, and $P$ is in Quadrant ${ROMAN[quad - 1]}, so the sign of $\\${fn}\\theta$ is ${ans.val() < 0 ? "negative" : "positive"}.`,
      ],
      solution: [
        { text: "Find $r$, the distance from the origin to $P$.", math: `r = \\sqrt{(${x})^2 + (${y})^2} = \\sqrt{${rr}}${rTex === `\\sqrt{${rr}}` ? "" : ` = ${rTex}`}` },
        { text: `Use the definition ${FN_NAME[fn]} $= ${defTex}$ with the signed coordinates.`, math: `\\${fn}\\theta = ${fn === "sin" ? `\\frac{${y}}{${rTex}}` : fn === "cos" ? `\\frac{${x}}{${rTex}}` : fn === "tan" ? ratioTex(y, x) : fn === "csc" ? `\\frac{${rTex}}{${y}}` : fn === "sec" ? `\\frac{${rTex}}{${x}}` : ratioTex(x, y)}` },
        { text: ans.hasRadical() ? "Rationalize the denominator and simplify." : "Reduce to lowest terms.", math: `\\${fn}\\theta = ${ans.tex()}` },
      ],
      distractors: keepWrong(ds, ans.val()),
      misconceptions: ["trig-values", "quadrant-sign"],
      params: { x, y, fn },
    };
  },
  verify(q) {
    const p = q.params as { x: number; y: number; fn: TrigFn };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const want = ratioNum(p.fn, p.x, p.y);
    return Math.abs(q.answer.value - want) < 1e-9 ? [] : [`${q.answer.value} != ${want}`];
  },
};

/* ------------------------------------------------------------------ */
/* u7.trig-from-point.from-ratio                                        */
/* ------------------------------------------------------------------ */

const BASE: Record<TrigFn, "sin" | "cos" | "tan"> = { sin: "sin", cos: "cos", tan: "tan", csc: "sin", sec: "cos", cot: "tan" };

function ratioFrac(fn: TrigFn, x: number, y: number, h: number): Frac {
  switch (fn) {
    case "sin":
      return frac(y, h);
    case "cos":
      return frac(x, h);
    case "tan":
      return frac(y, x);
    case "csc":
      return frac(h, y);
    case "sec":
      return frac(h, x);
    case "cot":
      return frac(x, y);
  }
}

export const pointFromRatio: QuestionTemplate = {
  id: "u7.trig-from-point.from-ratio",
  skillId: "u7.trig-from-point",
  title: "Find other trig values from one ratio",
  difficulties: [2, 3, 4, 5],
  formats: ["fraction", "word-problem"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    const [a, b, h] = rng.pick(TRIPLES.slice(0, 5));
    const swap = rng.chance(0.5);
    const sx = rng.sign();
    const sy = rng.sign();
    const x = sx * (swap ? a : b);
    const y = sy * (swap ? b : a);
    const quad = quadOf(x, y);
    const primary: TrigFn[] = ["sin", "cos", "tan"];
    const all: TrigFn[] = ["sin", "cos", "tan", "csc", "sec", "cot"];
    let given: TrigFn;
    let ask: TrigFn;
    let quadrantStated = difficulty <= 3;
    if (difficulty === 2) {
      given = rng.pick(["sin", "cos"] as const);
      ask = given === "sin" ? "cos" : "sin";
    } else if (difficulty === 3) {
      given = rng.pick(primary);
      ask = rng.pick(primary.filter((f) => f !== given));
    } else if (difficulty === 4) {
      given = rng.pick(primary);
      ask = rng.pick(all.filter((f) => f !== given));
      quadrantStated = false;
    } else {
      given = rng.pick(["csc", "sec", "cot"] as const);
      ask = rng.pick(all.filter((f) => BASE[f] !== BASE[given]));
      quadrantStated = false;
    }
    const gv = ratioFrac(given, x, y, h);
    const av = ratioFrac(ask, x, y, h);
    // condition that fixes the quadrant together with the sign of the given ratio
    let condText: string;
    if (quadrantStated) condText = `$\\theta$ is in Quadrant ${ROMAN[quad - 1]}`;
    else {
      const cb = rng.pick((["sin", "cos", "tan"] as const).filter((f) => f !== BASE[given]));
      const cs = Math.sign(ratioFrac(cb, x, y, h).toNumber());
      condText = `$\\${difficulty === 5 && rng.chance(0.5) ? ({ sin: "csc", cos: "sec", tan: "cot" } as const)[cb] : cb}\\theta ${cs > 0 ? ">" : "<"} 0$`;
    }
    const ds: DSpec[] = [
      { value: av.neg().toString(), misconception: "quadrant-sign", feedback: "The size is right but the sign is wrong. Decide the signs of $x$ and $y$ from the quadrant first." },
      ...(av.isZero() ? [] : [{ value: frac(1).div(av).toString(), misconception: "trig-values" as const, feedback: "You found the reciprocal of the requested ratio. Check the definition: $\\csc = \\frac1{\\sin}$, $\\sec = \\frac1{\\cos}$, $\\cot = \\frac1{\\tan}$." }]),
      { value: ratioFrac(ask, y, x, h).toString(), misconception: "trig-values", feedback: "You swapped $x$ and $y$. $\\cos$ and $\\sec$ use $x$; $\\sin$ and $\\csc$ use $y$." },
    ];
    const defn: Record<TrigFn, string> = { sin: "\\frac{y}{r}", cos: "\\frac{x}{r}", tan: "\\frac{y}{x}", csc: "\\frac{r}{y}", sec: "\\frac{r}{x}", cot: "\\frac{x}{y}" };
    return {
      prompt: `Given $\\${given}\\theta = ${gv.toTex()}$ and ${condText}, find the exact value of $\\${ask}\\theta$. Write it as a fraction in lowest terms.`,
      answer: fracAnswer(av),
      answerDisplay: av.toTex(),
      inputHint: "A fraction, e.g. -5/13",
      hints: [
        "Sketch a right triangle in the correct quadrant: the ratio gives two of the three sides (with signs for $x$ and $y$).",
        `Find the missing side with the Pythagorean theorem ($r^2 = x^2 + y^2$, and $r > 0$). The signs of $x$ and $y$ come from the quadrant${quadrantStated ? "" : ", which you must find from the two sign conditions first"}.`,
        `The sides are $x = ${x}$, $y = ${y}$, $r = ${h}$. Now use $\\${ask}\\theta = ${defn[ask]}$.`,
      ],
      solution: [
        ...(quadrantStated ? [] : [{ text: `Combine the signs of $\\${given}\\theta$ and the condition to find the quadrant: $\\theta$ is in Quadrant ${ROMAN[quad - 1]}.` }]),
        { text: `Use the given ratio $\\${given}\\theta = ${gv.toTex()}$ (definition $${defn[given]}$) to set up the triangle.`, math: `x = ${x},\\; y = ${y},\\; r = ${h}` },
        { text: "Check with the Pythagorean theorem.", math: `${Math.abs(x)}^2 + ${Math.abs(y)}^2 = ${x * x + y * y} = ${h}^2` },
        { text: `Compute the requested ratio.`, math: `\\${ask}\\theta = ${defn[ask]} = ${av.toTex()}` },
      ],
      distractors: keepWrong(ds, av.toNumber()),
      misconceptions: ["quadrant-sign", "trig-values"],
      params: { x, y, h, given, ask },
    };
  },
  verify(q) {
    const p = q.params as { x: number; y: number; given: TrigFn; ask: TrigFn };
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const th = Math.atan2(p.y, p.x);
    const f = (fn: TrigFn) => ({ sin: Math.sin(th), cos: Math.cos(th), tan: Math.tan(th), csc: 1 / Math.sin(th), sec: 1 / Math.cos(th), cot: 1 / Math.tan(th) })[fn];
    // the stated ratio must match the prompt's value
    const m = /\\theta = (-?)(?:\\frac\{(\d+)\}\{(\d+)\}|(\d+))\$/.exec(q.prompt.replace(/\\\\/g, "\\"));
    const probs: string[] = [];
    if (m) {
      const val = (m[1] ? -1 : 1) * (m[2] ? Number(m[2]) / Number(m[3]) : Number(m[4]));
      if (Math.abs(val - f(p.given)) > 1e-9) probs.push("given ratio mismatch");
    } else probs.push("could not parse given ratio");
    if (Math.abs(f(p.ask) - q.answer.value) > 1e-9) probs.push(`${f(p.ask)} != ${q.answer.value}`);
    return probs;
  },
};

export const POINT_TEMPLATES: QuestionTemplate[] = [pointFromPoint, pointFromRatio];
