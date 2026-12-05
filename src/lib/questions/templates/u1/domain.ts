/** u1.domain-range and u1.interval-notation. */
import { Frac, frac } from "@/lib/math/frac";
import { Poly } from "@/lib/math/poly";
import type { Rng } from "@/lib/math/rng";
import { linearTex, num, polyPlain } from "@/lib/math/tex";
import type { AnswerSpec, ChoiceOption, Diagram, GraphCurve, GraphPoint, IntervalPart, QuestionTemplate } from "../../types";
import {
  D, F, P, distinctInts, ev, flipBrackets, imageOnInterval, intervalAnswer, iv, ivAll, ivNormalize, ivPlain, ivSpec, ivTex, mirrorIvs, polyImage, safe, vertexPlain,
  type Iv,
} from "./util";

const DR = "u1.domain-range";
const IN = "u1.interval-notation";

const inParts = (parts: IntervalPart[], x: number): boolean =>
  parts.some((p) => (x > p.lo || (p.loClosed && x === p.lo)) && (x < p.hi || (p.hiClosed && x === p.hi)));

/* ------------------------------------------------------------------ */
/* Domain & range from a graph                                         */
/* ------------------------------------------------------------------ */

interface GItem {
  kind: string;
  expr: string;
  curves: GraphCurve[];
  points: GraphPoint[];
  hlines?: { y: number; label?: string }[];
  dom: Iv[];
  ran: Iv[];
  /** Sampling window for verify. */
  lo: number;
  hi: number;
  domWhy: string;
  ranWhy: string;
}

const toNum = (e: number | Frac): number => (e instanceof Frac ? e.toNumber() : e);

const dot = (x: number | Frac, y: number | Frac, open = false): GraphPoint => ({ x: F(x).toNumber(), y: F(y).toNumber(), open });

function buildGraphItem(rng: Rng, difficulty: number): GItem {
  for (let attempt = 0; attempt < 200; attempt++) {
    const h = rng.int(-3, 3);
    const k = rng.int(-3, 3);
    const kinds =
      difficulty === 1 ? ["segment", "parabola"] : difficulty === 2 ? ["parabola", "abs", "sqrt"] : difficulty === 3 ? ["open-segment", "exp", "restricted-parabola"] : ["restricted-parabola", "restricted-abs", "open-segment"];
    const kind = rng.pick(kinds);
    if (kind === "segment" || kind === "open-segment") {
      const x1 = rng.int(-6, 1);
      const x2 = x1 + rng.int(3, 7);
      const y1 = rng.int(-5, 5);
      const dy = rng.pick([-6, -4, -3, -2, 2, 3, 4, 6, 0]);
      const y2 = y1 + dy;
      if (Math.abs(y2) > 6 || x2 > 7) continue;
      const m = frac(dy, x2 - x1);
      const b = frac(y1).sub(m.mul(x1));
      const lc = kind === "segment" ? true : rng.chance(0.4);
      const hc = kind === "segment" ? true : lc ? false : rng.chance(0.5);
      const expr = polyPlain([m, b]);
      const ran = polyImage(new Poly([b, m]), x1, x2, lc, hc);
      return {
        kind,
        expr,
        curves: [{ kind: "fn", expr, domain: [x1, x2] }],
        points: [dot(x1, y1, !lc), dot(x2, y2, !hc)],
        dom: [iv(x1, x2, lc, hc)],
        ran: [ran],
        lo: x1,
        hi: x2,
        domWhy: `The graph starts at $x = ${x1}$ (${lc ? "filled dot, included" : "open dot, not included"}) and stops at $x = ${x2}$ (${hc ? "filled dot, included" : "open dot, not included"}).`,
        ranWhy: dy === 0 ? `The graph is a horizontal segment at $y = ${y1}$.` : `The lowest $y$-value is ${dy > 0 ? y1 : y2} and the highest is ${dy > 0 ? y2 : y1}, with endpoints included or excluded according to the dots.`,
      };
    }
    if (kind === "parabola" || kind === "abs") {
      const a = difficulty === 1 ? rng.pick([1, -1]) : rng.pick([1, -1, 2, -2]);
      const expr = kind === "parabola" ? vertexPlain(a, h, k) : `${a}*abs(x-${P(h)})+${P(k)}`;
      return {
        kind,
        expr,
        curves: [{ kind: "fn", expr }],
        points: [dot(h, k)],
        dom: [ivAll()],
        ran: [a > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true)],
        lo: -8,
        hi: 8,
        domWhy: "The graph extends forever to the left and to the right.",
        ranWhy: `The vertex $(${h}, ${k})$ is the ${a > 0 ? "lowest" : "highest"} point, and the graph goes ${a > 0 ? "up" : "down"} forever from there.`,
      };
    }
    if (kind === "sqrt") {
      const a = rng.pick([1, -1, 2, -2]);
      const expr = `${a}*sqrt(x-${P(h)})+${P(k)}`;
      return {
        kind,
        expr,
        curves: [{ kind: "fn", expr, domain: [h, 8] }],
        points: [dot(h, k)],
        dom: [iv(h, Infinity, true)],
        ran: [a > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true)],
        lo: h,
        hi: 8,
        domWhy: `The graph starts at the filled dot $x = ${h}$ and continues to the right forever.`,
        ranWhy: `The graph starts at $y = ${k}$ and goes ${a > 0 ? "up" : "down"} forever.`,
      };
    }
    if (kind === "exp") {
      const base = rng.pick(["2", "(1/2)"]);
      const flip = rng.chance(0.3);
      const kk = rng.int(-4, 3);
      const expr = `${flip ? "-" : ""}${base}^x+${P(kk)}`;
      return {
        kind,
        expr,
        curves: [{ kind: "fn", expr }],
        points: [],
        hlines: [{ y: kk }],
        dom: [ivAll()],
        ran: [flip ? iv(-Infinity, kk) : iv(kk, Infinity)],
        lo: -8,
        hi: 8,
        domWhy: "The curve extends forever to the left and to the right.",
        ranWhy: `The curve gets as close as we like to the dashed line $y = ${kk}$ but never reaches it, so ${kk} is excluded.`,
      };
    }
    // restricted parabola / abs on a finite domain
    const a = rng.pick([1, -1, 2, -2]);
    const xl = h - rng.int(difficulty === 3 ? 0 : 1, 3);
    const xr = h + rng.int(1, 3);
    const lc = rng.chance(0.6);
    const hc = lc ? rng.chance(0.4) : true;
    if (xl < -7 || xr > 7) continue;
    const isAbs = kind === "restricted-abs";
    const expr = isAbs ? `${a}*abs(x-${P(h)})+${P(k)}` : vertexPlain(a, h, k);
    const af = frac(a);
    const ran = isAbs
      ? imageOnInterval((x) => af.mul(x.sub(h).abs()).add(k), [frac(h)], xl, xr, lc, hc)
      : polyImage(new Poly([af.mul(h * h).add(k), af.mul(-2 * h), af]), xl, xr, lc, hc);
    const ends = [F(ran.lo).toNumber(), F(ran.hi).toNumber()];
    if (Math.abs(ends[0]!) > 7 || Math.abs(ends[1]!) > 7) continue;
    const yAt = (x: number) => (isAbs ? a * Math.abs(x - h) + k : a * (x - h) ** 2 + k);
    return {
      kind,
      expr,
      curves: [{ kind: "fn", expr, domain: [xl, xr] }],
      points: [dot(xl, yAt(xl), !lc), dot(xr, yAt(xr), !hc), ...(xl < h && h < xr ? [dot(h, k)] : [])],
      dom: [iv(xl, xr, lc, hc)],
      ran: [ran],
      lo: xl,
      hi: xr,
      domWhy: `The graph runs from $x = ${xl}$ (${lc ? "filled" : "open"}) to $x = ${xr}$ (${hc ? "filled" : "open"}).`,
      ranWhy: `Compare the vertex height with the heights at both endpoints: the range runs from ${num(ran.lo instanceof Frac ? ran.lo : F(ran.lo as number))} to ${num(ran.hi instanceof Frac ? ran.hi : F(ran.hi as number))}${ran.lc && ran.hc ? "" : ", paying attention to which ends are open dots"}.`,
    };
  }
  throw new Error("buildGraphItem: could not generate a graph");
}

export const drGraph: QuestionTemplate = {
  id: `${DR}.graph`,
  skillId: DR,
  title: "Domain and range from a graph",
  difficulties: [1, 2, 3, 4],
  formats: ["interval", "graph-interpretation"],
  calculator: "none",
  seconds: 80,
  generate({ rng, difficulty }) {
    const g = buildGraphItem(rng, difficulty);
    const askDomain = rng.chance(0.5);
    const parts = askDomain ? g.dom : g.ran;
    const other = askDomain ? g.ran : g.dom;
    const answer = intervalAnswer(parts, { notation: "interval" });
    const diagram: Diagram = { type: "graph", x: [-8, 8], y: [-8, 8], curves: g.curves, points: g.points, hlines: g.hlines?.map((l) => ({ ...l, tone: "muted" as const })), caption: g.hlines ? "The dashed line is an asymptote." : undefined };
    const word = askDomain ? "domain" : "range";
    const ds = [
      D(ivPlain(flipBrackets(parts)), "interval-notation", "Right endpoints, wrong brackets. A filled dot means the value is included, so use a square bracket; an open dot or an asymptote uses a parenthesis."),
      D(ivPlain(other), "concept-misread", askDomain ? "That is the range ($y$-values). The domain is the set of $x$-values." : "That is the domain ($x$-values). The range is the set of $y$-values."),
      D("(-inf, inf)", "domain-restriction", "Look at where the graph actually exists. It does not cover every real number."),
      D(ivPlain(mirrorIvs(parts)), "sign-error", "Check the signs of your endpoints against the axes: negative values are to the left of (or below) zero."),
      D(ivPlain(parts).replace(/inf\)/g, "inf]"), "interval-notation", "$\\infty$ and $-\\infty$ always get a parenthesis, never a bracket."),
    ];
    return {
      prompt: `The graph of $f$ is shown. Find the ${word} of $f$ and write it in interval notation.`,
      diagram,
      answer,
      answerDisplay: ivTex(parts),
      inputHint: "Interval notation, e.g. [-2, 5) or (-inf, 3]",
      hints: [
        askDomain ? "The domain is the set of all $x$-values the graph covers, read left to right." : "The range is the set of all $y$-values the graph reaches, read bottom to top.",
        "Open dots and asymptotes are NOT included (parentheses). Filled dots ARE included (square brackets). $\\infty$ and $-\\infty$ always get a parenthesis.",
      ],
      solution: [
        { text: askDomain ? g.domWhy : g.ranWhy },
        { text: `Write the ${word} in interval notation.`, math: ivTex(parts) },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["interval-notation", "concept-misread"],
      params: { expr: g.expr, lo: g.lo, hi: g.hi, ask: askDomain ? "domain" : "range" },
    };
  },
  verify(q) {
    const p = q.params as { expr: string; lo: number; hi: number; ask: string };
    if (q.answer.kind !== "interval") return ["not interval"];
    const parts = q.answer.parts;
    const out: string[] = [];
    const ys: number[] = [];
    const steps = 400;
    for (let i = 0; i <= steps; i++) {
      const x = p.lo + ((p.hi - p.lo) * i) / steps;
      const y = ev(p.expr, { x });
      if (!Number.isFinite(y)) continue;
      ys.push(y);
      if (p.ask === "range" && !inParts(parts, y) && !parts.some((pt) => Math.abs(y - pt.lo) < 1e-9 || Math.abs(y - pt.hi) < 1e-9)) out.push(`y=${y} outside range`);
      if (p.ask === "domain" && !inParts(parts, x) && i > 0 && i < steps) out.push(`x=${x} outside domain`);
    }
    if (p.ask === "range") {
      const mn = Math.min(...ys);
      const mx = Math.max(...ys);
      const lo = parts[0]!.lo;
      const hi = parts[parts.length - 1]!.hi;
      if (Number.isFinite(lo) && Math.abs(mn - lo) > 0.2) out.push(`min ${mn} vs ${lo}`);
      if (Number.isFinite(hi) && Math.abs(mx - hi) > 0.2) out.push(`max ${mx} vs ${hi}`);
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */
/* Domain from an equation                                             */
/* ------------------------------------------------------------------ */

export const drEquation: QuestionTemplate = {
  id: `${DR}.equation`,
  skillId: DR,
  title: "Domain from an equation",
  difficulties: [2, 3, 4, 5],
  formats: ["interval"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    let fTex = "";
    let expr = "";
    let parts: Iv[] = [];
    let steps: { text: string; math?: string }[] = [];
    let hints: string[] = [];
    let wrong: Iv[][] = [];
    let ask = "domain";
    if (difficulty === 2) {
      const a = rng.pick([1, 2, 3, -1, -2, -3]);
      const b = rng.nonZero(9);
      const r = frac(-b, a);
      expr = `sqrt(${polyPlain([a, b])})`;
      fTex = `f(x) = \\sqrt{${linearTex(a, b)}}`;
      parts = [a > 0 ? iv(r, Infinity, true) : iv(-Infinity, r, false, true)];
      wrong = [[a > 0 ? iv(r, Infinity) : iv(-Infinity, r)], [a > 0 ? iv(-Infinity, r, false, true) : iv(r, Infinity, true)], [iv(frac(b, a), Infinity, true)]];
      hints = ["A square root needs a non-negative radicand: set the expression inside $\\ge 0$.", `Solve $${linearTex(a, b)} \\ge 0$. If you divide by a negative number, flip the inequality.`];
      steps = [
        { text: "The radicand must be at least $0$.", math: `${linearTex(a, b)} \\ge 0` },
        { text: a < 0 ? `Solve; dividing by $${a}$ flips the inequality.` : "Solve for $x$.", math: `x ${a > 0 ? "\\ge" : "\\le"} ${num(r)}` },
        { text: "Write in interval notation.", math: ivTex(parts) },
      ];
    } else if (difficulty === 3) {
      const variant = rng.pick(["simple", "scaled", "quadratic", "range"]);
      if (variant === "simple") {
        const c = rng.nonZero(8);
        expr = `1/(x-${P(c)})`;
        fTex = `f(x) = \\dfrac{1}{x ${c < 0 ? "+" : "-"} ${Math.abs(c)}}`;
        parts = [iv(-Infinity, c), iv(c, Infinity)];
        steps = [{ text: "The denominator cannot be zero.", math: `x ${c < 0 ? "+" : "-"} ${Math.abs(c)} \\ne 0 \\;\\Rightarrow\\; x \\ne ${c}` }];
      } else if (variant === "scaled") {
        const a = rng.pick([2, 3, 4]);
        const c = rng.nonZero(9);
        const n = rng.nonZero(5);
        expr = `${n}/(${a}*x-${P(c)})`;
        fTex = `f(x) = \\dfrac{${n}}{${linearTex(a, -c)}}`;
        const ex = frac(c, a);
        parts = [iv(-Infinity, ex), iv(ex, Infinity)];
        steps = [{ text: "The denominator cannot be zero.", math: `${linearTex(a, -c)} \\ne 0 \\;\\Rightarrow\\; x \\ne ${num(ex)}` }];
      } else if (variant === "quadratic") {
        const s = rng.int(2, 6);
        let p = rng.nonZero(6);
        while (Math.abs(p) === s) p = rng.nonZero(6);
        expr = `(x+${P(p)})/(x^2-${s * s})`;
        fTex = `f(x) = \\dfrac{x ${p < 0 ? "-" : "+"} ${Math.abs(p)}}{x^2 - ${s * s}}`;
        parts = [iv(-Infinity, -s), iv(-s, s), iv(s, Infinity)];
        steps = [
          { text: "The denominator cannot be zero. Factor it.", math: `x^2 - ${s * s} = (x - ${s})(x + ${s}) \\ne 0` },
          { text: "Exclude both zeros.", math: `x \\ne ${s},\\; x \\ne -${s}` },
        ];
      } else {
        // Range of a quadratic in vertex form.
        const a = rng.pick([1, -1, 2, -2, 3]);
        const h = rng.nonZero(5);
        const k = rng.nonZero(7);
        expr = vertexPlain(a, h, k);
        fTex = `f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}(x ${h < 0 ? "+" : "-"} ${Math.abs(h)})^2 ${k < 0 ? "-" : "+"} ${Math.abs(k)}`;
        ask = "range";
        parts = [a > 0 ? iv(k, Infinity, true) : iv(-Infinity, k, false, true)];
        wrong = [[a > 0 ? iv(-Infinity, k, false, true) : iv(k, Infinity, true)], [a > 0 ? iv(h, Infinity, true) : iv(-Infinity, h, false, true)], [ivAll()]];
        hints = ["A squared expression is never negative, so the vertex is the lowest (or highest) point.", `The vertex is $(${h}, ${k})$ and the parabola opens ${a > 0 ? "up" : "down"}.`];
        steps = [
          { text: `The vertex is at $(${h}, ${k})$ and $a ${a > 0 ? ">" : "<"} 0$, so the parabola opens ${a > 0 ? "up" : "down"}.` },
          { text: `The $y$-values ${a > 0 ? "start at the vertex's $y$ and go up" : "go up to the vertex's $y$ and no higher"}.`, math: ivTex(parts) },
        ];
      }
      if (ask === "domain") {
        wrong = [[ivAll()], parts.length === 2 ? [iv(-Infinity, parts[0]!.hi, false, true), iv(parts[1]!.lo, Infinity, true)] : [iv(-Infinity, -F(parts[0]!.hi).abs().toNumber(), false, true), iv(F(parts[0]!.hi).abs().toNumber(), Infinity, true)], parts.length === 2 ? [iv(parts[0]!.hi, Infinity)] : [iv(parts[0]!.hi, Infinity)]];
        hints = ["A denominator can never equal zero. Find the $x$-values that make it $0$.", "Everything else is allowed, so the domain is all real numbers except those values."];
      }
    } else if (difficulty === 4) {
      const a = rng.pick([1, 2, 3]);
      const r = rng.int(-4, 3);
      const b = -a * r;
      const c = r + rng.int(1, 4);
      expr = `sqrt(${polyPlain([a, b])})/(x-${P(c)})`;
      fTex = `f(x) = \\dfrac{\\sqrt{${linearTex(a, b)}}}{x ${c < 0 ? "+" : "-"} ${Math.abs(c)}}`;
      parts = [iv(r, c, true, false), iv(c, Infinity)];
      wrong = [[iv(r, Infinity, true)], [iv(-Infinity, c), iv(c, Infinity)], [iv(r, c), iv(c, Infinity)]];
      hints = ["Two restrictions apply: the radicand must be $\\ge 0$ and the denominator must be $\\ne 0$.", "Combine them: start from the radical's condition, then remove the value that makes the denominator zero."];
      steps = [
        { text: "Square root: the radicand must be non-negative.", math: `${linearTex(a, b)} \\ge 0 \\;\\Rightarrow\\; x \\ge ${r}` },
        { text: "Denominator: it cannot be zero.", math: `x ${c < 0 ? "+" : "-"} ${Math.abs(c)} \\ne 0 \\;\\Rightarrow\\; x \\ne ${c}` },
        { text: `Since ${c} is in $[${r}, \\infty)$, it must be removed from the interval.`, math: ivTex(parts) },
      ];
    } else if (rng.chance(0.5)) {
      const s = rng.int(2, 6);
      expr = `sqrt(x^2-${s * s})`;
      fTex = `f(x) = \\sqrt{x^2 - ${s * s}}`;
      parts = [iv(-Infinity, -s, false, true), iv(s, Infinity, true)];
      wrong = [[iv(-s, s, true, true)], [iv(s, Infinity, true)], [iv(-Infinity, -s), iv(s, Infinity)]];
      hints = [`Need $x^2 - ${s * s} \\ge 0$, i.e. $(x - ${s})(x + ${s}) \\ge 0$.`, "A product is non-negative when both factors have the same sign (or one is zero). Test a point in each region."];
      steps = [
        { text: "The radicand must be non-negative.", math: `x^2 - ${s * s} \\ge 0 \\;\\Rightarrow\\; (x - ${s})(x + ${s}) \\ge 0` },
        { text: `The critical values are $\\pm ${s}$. Test a number in each region: the product is positive when $x < -${s}$ or $x > ${s}$.` },
        { text: "Include the endpoints because the inequality is $\\ge$.", math: ivTex(parts) },
      ];
    } else {
      const pp = rng.int(1, 6);
      const qq = rng.int(1, 6);
      expr = `sqrt(x+${pp})/sqrt(${qq}-x)`;
      fTex = `f(x) = \\dfrac{\\sqrt{x + ${pp}}}{\\sqrt{${qq} - x}}`;
      parts = [iv(-pp, qq, true, false)];
      wrong = [[iv(-pp, qq, true, true)], [iv(-pp, qq)], [iv(-Infinity, qq)]];
      hints = ["Top radicand: $x + " + pp + " \\ge 0$. Bottom radicand: it is under a root AND in a denominator, so it must be strictly positive.", `$${qq} - x > 0$ means $x < ${qq}$.`];
      steps = [
        { text: "Numerator radicand: must be $\\ge 0$.", math: `x + ${pp} \\ge 0 \\;\\Rightarrow\\; x \\ge -${pp}` },
        { text: "Denominator radicand: $\\ge 0$, and the whole denominator cannot be $0$, so it must be $> 0$.", math: `${qq} - x > 0 \\;\\Rightarrow\\; x < ${qq}` },
        { text: "Combine the two conditions.", math: ivTex(parts) },
      ];
    }
    const answer = intervalAnswer(parts);
    const word = ask;
    return {
      prompt: `Find the ${word} of $${fTex}$. Write your answer in interval notation.`,
      answer,
      answerDisplay: ivTex(parts),
      inputHint: "Interval notation. Use U for union, e.g. (-inf, 2) U (2, inf)",
      hints: hints.length ? hints : ["List what is NOT allowed (zero denominators, negative radicands), then describe everything else."],
      solution: steps.length >= 2 ? steps : [...steps, { text: "All other real numbers are allowed.", math: ivTex(parts) }],
      distractors: safe(answer, wrong.map((w) => D(ivPlain(w), "domain-restriction", "Re-check each restriction: denominators $\\ne 0$, even-root radicands $\\ge 0$ (and $> 0$ if the root is also in a denominator)."))),
      misconceptions: ["domain-restriction", "interval-notation"],
      params: { expr, ask: word },
    };
  },
  verify(q) {
    const p = q.params as { expr: string; ask: string };
    if (q.answer.kind !== "interval") return ["not interval"];
    const parts = q.answer.parts;
    const out: string[] = [];
    if (p.ask === "domain") {
      for (let i = -64; i <= 64; i++) {
        const x = i / 4;
        const y = ev(p.expr, { x });
        const defined = Number.isFinite(y);
        if (defined !== inParts(parts, x)) out.push(`x=${x}: defined=${defined}`);
      }
    } else {
      const ys: number[] = [];
      for (let i = -64; i <= 64; i++) ys.push(ev(p.expr, { x: i / 4 }));
      if (ys.some((y) => !inParts(parts, y))) out.push("a value falls outside the stated range");
    }
    return out;
  },
};

/* ------------------------------------------------------------------ */

export const drPairs: QuestionTemplate = {
  id: `${DR}.relation`,
  skillId: DR,
  title: "Domain and range of a relation",
  difficulties: [1, 2],
  formats: ["set"],
  calculator: "none",
  seconds: 55,
  generate({ rng, difficulty }) {
    const n = difficulty === 1 ? 4 : 5;
    const xs = distinctInts(rng, n, -6, 9);
    let ys = distinctInts(rng, n, -6, 9);
    if (difficulty === 2) {
      ys = [...ys];
      ys[1] = ys[0]!;
      ys[3] = ys[2]!;
    }
    const pairs = xs.map((x, i) => [x, ys[i]!] as [number, number]);
    const asTable = rng.chance(0.5);
    const askDomain = rng.chance(0.5);
    const dom = [...new Set(xs)].sort((a, b) => a - b);
    const ran = [...new Set(ys)].sort((a, b) => a - b);
    const vals = askDomain ? dom : ran;
    const other = askDomain ? ran : dom;
    const shown = rng.shuffle(pairs);
    const answer: AnswerSpec = { kind: "set", values: vals, exact: vals.map(String) };
    const word = askDomain ? "domain" : "range";
    return {
      prompt: asTable ? `The table shows a relation. List the ${word}.` : `List the ${word} of the relation $\\{${shown.map(([x, y]) => `(${x}, ${y})`).join(", ")}\\}$.`,
      diagram: asTable ? { type: "table", headers: ["$x$", "$y$"], rows: shown.map(([x, y]) => [`$${x}$`, `$${y}$`]) } : undefined,
      answer,
      answerDisplay: `\\{${vals.join(", ")}\\}`,
      inputHint: "List the values separated by commas, e.g. -2, 0, 5",
      hints: [askDomain ? "The domain is the set of all inputs: the $x$-values (first coordinates)." : "The range is the set of all outputs: the $y$-values (second coordinates).", "List each value once, even if it repeats."],
      solution: [
        { text: `Read the ${askDomain ? "first" : "second"} coordinate of every pair.`, math: `${(askDomain ? xs : ys).join(",\\; ")}` },
        { text: "Remove repeats and list in order.", math: `\\{${vals.join(", ")}\\}` },
      ],
      distractors: safe(answer, [
        D(other.join(", "), "concept-misread", askDomain ? "Those are the $y$-values (the range). The domain is the set of $x$-values." : "Those are the $x$-values (the domain). The range is the set of $y$-values."),
        D(vals.slice(0, -1).join(", ") || "0", "missed-solution", "You left out at least one value."),
      ]),
      misconceptions: ["concept-misread"],
      params: { pairs, ask: word },
    };
  },
  verify(q) {
    const p = q.params as { pairs: [number, number][]; ask: string };
    if (q.answer.kind !== "set") return ["not set"];
    const idx = p.ask === "domain" ? 0 : 1;
    const expect = [...new Set(p.pairs.map((pr) => pr[idx]))].sort((a, b) => a - b);
    const got = [...(q.answer.values as number[])].sort((a, b) => a - b);
    return JSON.stringify(expect) === JSON.stringify(got) ? [] : ["set mismatch"];
  },
};

/* ------------------------------------------------------------------ */
/* Interval notation                                                   */
/* ------------------------------------------------------------------ */

const endTexN = (e: number | Frac): string => (e === Infinity ? "\\infty" : e === -Infinity ? "-\\infty" : num(F(e as number | Frac)));

/** Inequality in x for one interval, e.g. -2 < x \le 5. */
function ineqTex(p: Iv, swapSides = false): string {
  const lo = p.lo;
  const hi = p.hi;
  if (lo === -Infinity) return `x ${p.hc ? "\\le" : "<"} ${endTexN(hi)}`;
  if (hi === Infinity) return swapSides ? `${endTexN(lo)} ${p.lc ? "\\le" : "<"} x` : `x ${p.lc ? "\\ge" : ">"} ${endTexN(lo)}`;
  return `${endTexN(lo)} ${p.lc ? "\\le" : "<"} x ${p.hc ? "\\le" : "<"} ${endTexN(hi)}`;
}

function conditionTex(parts: Iv[], rng: Rng): string {
  const order = rng.chance(0.3) ? [...parts].reverse() : parts;
  return order.map((p, i) => ineqTex(p, i > 0 && rng.chance(0.4))).join(" \\text{ or } ");
}

/** Random interval list of a given shape with distinct integer endpoints. */
function randomShape(rng: Rng, shape: string): Iv[] {
  const [a, b, c, d] = [...distinctInts(rng, 4, -8, 8)].sort((x, y) => x - y) as [number, number, number, number];
  const f = () => rng.chance(0.5);
  switch (shape) {
    case "ray-right":
      return [iv(a, Infinity, f())];
    case "ray-left":
      return [iv(-Infinity, a, false, f())];
    case "bounded":
      return [iv(a, b, f(), f())];
    case "two-rays":
      return [iv(-Infinity, a, false, f()), iv(b, Infinity, f())];
    case "bounded-ray":
      return [iv(a, b, f(), f()), iv(c, Infinity, f())];
    case "not-equal":
      return [iv(-Infinity, a), iv(a, Infinity)];
    case "two-not-equal":
      return [iv(-Infinity, a), iv(a, b), iv(b, Infinity)];
    case "three":
      return [iv(-Infinity, a, false, f()), iv(b, c, f(), f()), iv(d, Infinity, f())];
    default:
      throw new Error(`unknown shape ${shape}`);
  }
}

export const inConvert: QuestionTemplate = {
  id: `${IN}.convert`,
  skillId: IN,
  title: "Inequality to interval notation",
  difficulties: [1, 2, 3, 4, 5],
  formats: ["interval"],
  calculator: "none",
  seconds: 60,
  generate({ rng, difficulty }) {
    const shapes: Record<number, string[]> = {
      1: ["ray-right", "ray-left"],
      2: ["bounded", "ray-right", "ray-left"],
      3: ["two-rays", "bounded"],
      4: ["not-equal", "bounded-ray", "two-rays"],
      5: ["two-not-equal", "three"],
    };
    const shape = rng.pick(shapes[difficulty]!);
    const parts = randomShape(rng, shape);
    let cond: string;
    if (shape === "not-equal") cond = `x \\ne ${endTexN(parts[0]!.hi)}`;
    else if (shape === "two-not-equal") cond = `x \\ne ${endTexN(parts[0]!.hi)} \\text{ and } x \\ne ${endTexN(parts[1]!.hi)}`;
    else cond = conditionTex(parts, rng);
    const setBuilder = difficulty >= 3;
    const display = setBuilder ? `\\{x \\mid ${cond}\\}` : cond;
    const answer = intervalAnswer(parts, { notation: "interval" });
    const ps = ivNormalize(parts);
    const hull = iv(ps[0]!.lo, ps[ps.length - 1]!.hi, ps[0]!.lc, ps[ps.length - 1]!.hc);
    const ds = [
      D(ivPlain(flipBrackets(parts)), "interval-notation", "Check each bracket: $<$ and $>$ use parentheses; $\\le$ and $\\ge$ use square brackets."),
      ...(ps.length > 1 ? [D(ivPlain([hull]), "interval-notation", "Separate pieces need a union symbol; one interval would include the numbers in the gap.")] : []),
      ...(ps.some((p) => !Number.isFinite(p.lo) || !Number.isFinite(p.hi)) ? [D(ivPlain(parts).replace(/inf\)/g, "inf]"), "interval-notation", "$\\infty$ is not a number you can reach, so it always gets a parenthesis.")] : []),
    ];
    return {
      prompt: `Write $${display}$ in interval notation.`,
      answer,
      answerDisplay: ivTex(parts),
      inputHint: "Use ( ) and [ ], with U for union, e.g. (-inf, 2] U (5, inf)",
      hints: [
        "Square brackets mean the endpoint is included ($\\le$, $\\ge$). Parentheses mean it is not included ($<$, $>$).",
        "The symbols $\\infty$ and $-\\infty$ always get a parenthesis.",
        ps.length > 1 ? "Write each piece as its own interval and join the pieces with a union symbol, $\\cup$." : "Read the inequality from left to right on the number line.",
      ],
      solution: [
        { text: "Describe each piece on the number line.", math: cond },
        { text: "Choose brackets by whether each endpoint is included, and use parentheses for infinity.", math: ivTex(parts) },
      ],
      distractors: safe(answer, ds),
      misconceptions: ["interval-notation"],
      params: { parts: ps.map((p) => ({ lo: toNum(p.lo), hi: toNum(p.hi), lc: p.lc, hc: p.hc })), shape },
    };
  },
  verify(q) {
    const p = q.params as { parts: { lo: number; hi: number; lc: boolean; hc: boolean }[] };
    if (q.answer.kind !== "interval") return ["not interval"];
    const a = q.answer.parts;
    return a.length === p.parts.length && a.every((s, i) => s.lo === p.parts[i]!.lo && s.hi === p.parts[i]!.hi && s.loClosed === (p.parts[i]!.lc && Number.isFinite(s.lo)) && s.hiClosed === (p.parts[i]!.hc && Number.isFinite(s.hi))) ? [] : ["interval parts differ"];
  },
};

/* ------------------------------------------------------------------ */

export const inNumberLine: QuestionTemplate = {
  id: `${IN}.number-line`,
  skillId: IN,
  title: "Number line to interval notation",
  difficulties: [1, 2, 3],
  formats: ["interval", "graph-interpretation"],
  calculator: "none",
  seconds: 55,
  generate({ rng, difficulty }) {
    const shape = difficulty === 1 ? rng.pick(["ray-right", "ray-left"]) : difficulty === 2 ? rng.pick(["bounded", "ray-right", "ray-left"]) : rng.pick(["two-rays", "bounded-ray", "not-equal"]);
    const parts = randomShape(rng, shape);
    const spec = ivSpec(parts);
    const finite = spec.flatMap((s) => [s.lo, s.hi]).filter(Number.isFinite);
    const min = Math.min(...finite) - 2;
    const max = Math.max(...finite) + 2;
    const answer = intervalAnswer(parts, { notation: "interval" });
    const ps = ivNormalize(parts);
    const hull = iv(ps[0]!.lo, ps[ps.length - 1]!.hi, ps[0]!.lc, ps[ps.length - 1]!.hc);
    return {
      prompt: "Write the shaded part of the number line in interval notation.",
      diagram: { type: "number-line", min, max, step: 1, parts: spec },
      answer,
      answerDisplay: ivTex(parts),
      inputHint: "Use ( ) and [ ], with U for union",
      hints: [
        "A filled dot means the endpoint is included: use a square bracket. An open dot means excluded: use a parenthesis.",
        "An arrow that runs off the end of the line means infinity, which always gets a parenthesis.",
      ],
      solution: [
        { text: "Read each shaded region from left to right, noting whether each endpoint is filled or open." },
        { text: "Write each region as an interval and join separate regions with $\\cup$.", math: ivTex(parts) },
      ],
      distractors: safe(answer, [
        D(ivPlain(flipBrackets(parts)), "interval-notation", "Filled dot = square bracket, open dot = parenthesis. Check each endpoint."),
        ...(ps.length > 1 ? [D(ivPlain([hull]), "interval-notation", "There is a gap in the shading, so you need a union of two separate intervals.")] : []),
      ]),
      misconceptions: ["interval-notation"],
      params: { parts: spec },
    };
  },
  verify(q) {
    const p = q.params as { parts: IntervalPart[] };
    if (q.answer.kind !== "interval") return ["not interval"];
    const a = q.answer.parts;
    return a.length === p.parts.length && a.every((s, i) => s.lo === p.parts[i]!.lo && s.hi === p.parts[i]!.hi && s.loClosed === p.parts[i]!.loClosed && s.hiClosed === p.parts[i]!.hiClosed) ? [] : ["diagram and answer disagree"];
  },
};

/* ------------------------------------------------------------------ */

export const inMatch: QuestionTemplate = {
  id: `${IN}.match`,
  skillId: IN,
  title: "Match inequalities to intervals",
  difficulties: [2, 3],
  formats: ["matching"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const shapePool = difficulty === 2 ? ["ray-right", "ray-left", "bounded", "bounded"] : ["ray-right", "bounded", "two-rays", "not-equal"];
    const shapes = rng.shuffle(shapePool);
    // Use disjoint integer pools per item so no two items share endpoints.
    const used = new Set<number>();
    const items: { parts: Iv[]; left: string; right: string }[] = [];
    for (const shape of shapes) {
      let parts: Iv[];
      let guard = 0;
      do {
        parts = randomShape(rng, shape);
        guard++;
      } while (
        guard < 100 &&
        ivSpec(parts)
          .flatMap((s) => [s.lo, s.hi])
          .filter(Number.isFinite)
          .some((v) => used.has(v))
      );
      ivSpec(parts)
        .flatMap((s) => [s.lo, s.hi])
        .filter(Number.isFinite)
        .forEach((v) => used.add(v));
      const cond = shape === "not-equal" ? `x \\ne ${endTexN(parts[0]!.hi)}` : conditionTex(parts, rng);
      items.push({ parts, left: `$${difficulty === 3 && rng.chance(0.5) ? `\\{x \\mid ${cond}\\}` : cond}$`, right: `$${ivTex(parts)}$` });
    }
    const lefts: ChoiceOption[] = items.map((it, i) => ({ id: `l${i + 1}`, label: it.left }));
    const rights: ChoiceOption[] = rng.shuffle(items.map((it, i) => ({ id: `r${i + 1}`, label: it.right })));
    const pairs = Object.fromEntries(items.map((_, i) => [`l${i + 1}`, `r${i + 1}`]));
    return {
      prompt: `Match each inequality (or set) with the same set written in interval notation.\n\nTo match: ${items.map((it) => it.left).join(";  ")}`,
      answer: { kind: "match", left: lefts, right: rights, pairs },
      answerDisplay: items.map((it) => `${it.left.slice(1, -1)} \\;\\to\\; ${it.right.slice(1, -1)}`).join(";\\quad "),
      hints: ["Handle one item at a time: decide whether each endpoint is included.", "$<$ and $>$ give parentheses; $\\le$ and $\\ge$ give brackets. Two separate pieces become a union."],
      solution: items.map((it) => ({ text: "Match:", math: `${it.left.slice(1, -1)} \\;\\to\\; ${it.right.slice(1, -1)}` })),
      misconceptions: ["interval-notation"],
      params: { n: items.length },
    };
  },
  verify(q) {
    if (q.answer.kind !== "match") return ["not match"];
    const rights = new Set(Object.values(q.answer.pairs));
    return rights.size === Object.keys(q.answer.pairs).length && new Set(q.answer.right.map((r) => r.label)).size === q.answer.right.length ? [] : ["right labels collide"];
  },
};

export const DOMAIN_RANGE = [drGraph, drEquation, drPairs];
export const INTERVAL_NOTATION = [inConvert, inNumberLine, inMatch];
