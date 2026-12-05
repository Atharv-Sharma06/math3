import { Frac, frac } from "@/lib/math/frac";
import { num, plain } from "@/lib/math/tex";
import type { Distractor, QuestionTemplate } from "../../types";
import { evaluate, parseExpression } from "../../validate/parse";
import { circleLhsPlain, circlePlain, circleTex, pointTex } from "./shared";

/** Half-width of a square graph window (an even number, at least `min`) that leaves a margin around `extent`. */
function fitRange(extent: number, min = 10): number {
  return Math.max(min, 2 * Math.ceil((extent + 1) / 2));
}

/** Drop any distractor that is literally the correct equation (e.g. a "sign flip" when the center is the origin). */
function dropSame(list: Distractor[], h: Frac | number, k: Frac | number, r2: Frac | number): Distractor[] {
  const right = circlePlain(h, k, r2);
  return list.filter((d) => d.value !== right);
}

function eqSpec(h: Frac | number, k: Frac | number, r2: Frac | number) {
  const r = r2 instanceof Frac ? r2 : frac(r2);
  return {
    kind: "equation" as const,
    lhs: circleLhsPlain(h, k),
    rhs: plain(r),
    variables: ["x", "y"],
    requireSameScale: true,
    display: circleTex(h, k, r),
  };
}

const EQ_INPUT = "Type the full equation, e.g. (x-2)^2+(y+3)^2=25";

/** Distance-squared check used by verify(). */
function onCircle(lhs: string, p: { x: number; y: number }): number {
  const node = parseExpression(lhs, ["x", "y"]);
  const v = evaluate(node, p);
  return typeof v === "number" ? v : NaN;
}

/* ------------------------------------------------------------------ */

export const circleCenterPoint: QuestionTemplate = {
  id: "u4.circle-from-conditions.center-point",
  skillId: "u4.circle-from-conditions",
  title: "Circle from its center and one fact",
  difficulties: [1, 2, 3],
  formats: ["equation", "geometry"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    let h = rng.int(-6, 6);
    const k = rng.int(-6, 6);
    if (h === 0 && k === 0) h = 2;
    type Mode = "axis-point" | "point" | "diameter-length" | "circumference" | "area";
    const mode: Mode =
      difficulty === 1 ? "axis-point" : difficulty === 2 ? "point" : rng.pick<Mode>(["diameter-length", "circumference", "area"]);
    let r2 = 0;
    let prompt = "";
    let given = "";
    const sol: { text: string; math?: string }[] = [];
    const hints: string[] = [];
    let wrongR2a = 0;
    let wrongNote = "";
    const params: Record<string, unknown> = { mode, h, k };

    if (mode === "axis-point") {
      const a = rng.nonZero(7, 2);
      const horizontal = rng.chance(0.5);
      const px = horizontal ? h + a : h;
      const py = horizontal ? k : k + a;
      r2 = a * a;
      prompt = `A circle has center $${pointTex(h, k)}$ and passes through the point $${pointTex(px, py)}$. Write the equation of the circle.`;
      given = `The point shares ${horizontal ? "the same $y$-coordinate" : "the same $x$-coordinate"} as the center, so the radius is just the ${horizontal ? "horizontal" : "vertical"} distance: $r = ${Math.abs(a)}$.`;
      sol.push({ text: given, math: `r = ${Math.abs(a)} \\;\\Rightarrow\\; r^2 = ${r2}` });
      hints.push("Find the radius: the distance from the center to the given point.", given, `$r^2 = ${r2}$.`);
      wrongR2a = Math.abs(a);
      wrongNote = "That is $r$, not $r^2$: square the radius before writing the right side.";
      params.px = px;
      params.py = py;
    } else if (mode === "point") {
      let dx = rng.nonZero(8, 1);
      let dy = rng.nonZero(8, 1);
      if (rng.chance(0.3)) {
        // Pythagorean-friendly offsets (3-4, 6-8, 5-12) so r is a whole number
        [dx, dy] = rng.pick([[3, 4], [6, 8], [5, 12], [8, 6], [4, 3]]).map((v) => v * rng.sign()) as [number, number];
      }
      const px = h + dx;
      const py = k + dy;
      r2 = dx * dx + dy * dy;
      prompt = `A circle has center $${pointTex(h, k)}$ and passes through the point $${pointTex(px, py)}$. Write the equation of the circle in center-radius form. (Leave $r^2$ as is; you do not need to take a square root.)`;
      sol.push(
        { text: "The radius is the distance from the center to the point. Square it directly with the distance formula.", math: `r^2 = (${px} - ${num(h)})^2 + (${py} - ${num(k)})^2 `.replace(/- -/g, "+ ") },
        { text: "Evaluate.", math: `r^2 = (${dx})^2 + (${dy})^2 = ${dx * dx} + ${dy * dy} = ${r2}` },
      );
      hints.push("Use the point to find $r^2$: the equation only needs $r^2$.", "$r^2 = (x - h)^2 + (y - k)^2$ with the point plugged in as $(x, y)$.", `The horizontal change is ${dx} and the vertical change is ${dy}.`);
      wrongR2a = Math.sqrt(r2);
      wrongNote = "That looks like $r$, not $r^2$ — or an arithmetic slip. The right side of the equation is $r^2 = dx^2 + dy^2$.";
      params.px = px;
      params.py = py;
    } else if (mode === "diameter-length") {
      const d = rng.pick([6, 8, 10, 12, 14, 16]);
      const r = d / 2;
      r2 = r * r;
      prompt = `A circle has center $${pointTex(h, k)}$ and a diameter of ${d} units. Write the equation of the circle.`;
      sol.push({ text: "The radius is half of the diameter.", math: `r = \\frac{${d}}{2} = ${r}` }, { text: "Square it.", math: `r^2 = ${r2}` });
      hints.push("The formula needs the radius, not the diameter.", `$r = ${d} \\div 2 = ${r}$.`, `$r^2 = ${r2}$.`);
      wrongR2a = d * d;
      wrongNote = "You used the diameter as the radius. Halve it, then square.";
      params.d = d;
    } else if (mode === "circumference") {
      const r = rng.int(3, 9);
      r2 = r * r;
      prompt = `A circle has center $${pointTex(h, k)}$ and circumference $${2 * r}\\pi$. Write the equation of the circle.`;
      sol.push({ text: "Solve $C = 2\\pi r$ for the radius.", math: `${2 * r}\\pi = 2\\pi r \\;\\Rightarrow\\; r = ${r}` }, { text: "Square it.", math: `r^2 = ${r2}` });
      hints.push("Use the circumference to find the radius first.", "$C = 2\\pi r$.", `$r = ${r}$, so $r^2 = ${r2}$.`);
      wrongR2a = 2 * r;
      wrongNote = "The circumference's numerical part is $2r$, not $r^2$. Solve $C = 2\\pi r$ for $r$, then square.";
      params.c = 2 * r;
    } else {
      const a = rng.pick([5, 7, 10, 12, 13, 17, 20, 24, 28, 31, 40, 47, 52]);
      r2 = a;
      prompt = `A circle has center $${pointTex(h, k)}$ and area $${a}\\pi$ square units. Write the equation of the circle.`;
      sol.push({ text: "Use $A = \\pi r^2$ and divide by $\\pi$ to get $r^2$ directly.", math: `\\pi r^2 = ${a}\\pi \\;\\Rightarrow\\; r^2 = ${a}` });
      hints.push("The equation needs $r^2$.", "$A = \\pi r^2$.", `Divide $${a}\\pi$ by $\\pi$.`);
      wrongR2a = a;
      wrongNote = "";
      params.area = a;
    }
    const wrongList: Distractor[] = [
      { value: circlePlain(-h, -k, r2), misconception: "sign-error", feedback: "The center's signs are flipped: $(x - h)$ with $h = " + h + "$ is $(x " + (h < 0 ? "+ " + -h : "- " + h) + ")$." },
    ];
    if (mode === "area") {
      wrongList.push({ value: `${circleLhsPlain(h, k)} = ${a2(r2)}pi`, misconception: "concept-misread", feedback: "Divide out the $\\pi$: since $A = \\pi r^2$, the right side is $r^2 = " + r2 + "$." });
      wrongList.push({ value: `${circleLhsPlain(h, k)} = sqrt(${r2})`, misconception: "concept-misread", feedback: "The right side is $r^2$, not $r$." });
    } else if (wrongR2a > 0 && Math.abs(wrongR2a - r2) > 1e-9) {
      wrongList.push({ value: `${circleLhsPlain(h, k)} = ${wrongR2a}`, misconception: mode === "diameter-length" ? "radius-diameter" : "concept-misread", feedback: wrongNote });
    }
    if (mode !== "area") wrongList.push({ value: `${circleLhsPlain(h, k)} = ${2 * r2}`, misconception: "arithmetic", feedback: "Re-check $r^2$: it should come straight from the radius squared." });
    sol.push({ text: "Write the equation using $(x - h)^2 + (y - k)^2 = r^2$.", math: circleTex(h, k, r2) });
    return {
      prompt,
      answer: eqSpec(h, k, r2),
      answerDisplay: circleTex(h, k, r2),
      inputHint: EQ_INPUT,
      hints,
      solution: sol,
      distractors: dropSame(wrongList, h, k, r2),
      misconceptions: ["sign-error", "radius-diameter", "concept-misread"],
      params: { ...params, r2 },
    };
  },
  verify(q) {
    const p = q.params as { mode: string; h: number; k: number; r2: number; px?: number; py?: number; d?: number; c?: number; area?: number };
    if (q.answer.kind !== "equation") return ["expected equation"];
    const out: string[] = [];
    if (p.px !== undefined && p.py !== undefined) {
      const v = onCircle(q.answer.lhs, { x: p.px, y: p.py });
      if (Math.abs(v - Number(q.answer.rhs)) > 1e-9) out.push("given point is not on the circle");
    }
    if (p.d !== undefined && Math.abs(Math.sqrt(Number(q.answer.rhs)) * 2 - p.d) > 1e-9) out.push("diameter mismatch");
    if (p.c !== undefined && Math.abs(2 * Math.PI * Math.sqrt(Number(q.answer.rhs)) - p.c * Math.PI) > 1e-9) out.push("circumference mismatch");
    if (p.area !== undefined && Math.abs(Math.PI * Number(q.answer.rhs) - p.area * Math.PI) > 1e-9) out.push("area mismatch");
    return out;
  },
};

function a2(n: number): string {
  return String(n);
}

/* ------------------------------------------------------------------ */

export const circleDiameter: QuestionTemplate = {
  id: "u4.circle-from-conditions.diameter",
  skillId: "u4.circle-from-conditions",
  title: "Circle from the endpoints of a diameter",
  difficulties: [2, 3, 4],
  formats: ["equation", "geometry"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    let x1: number, y1: number, x2: number, y2: number;
    for (;;) {
      if (difficulty === 2) {
        const h = rng.int(-5, 5);
        const k = rng.int(-5, 5);
        const a = rng.nonZero(6);
        const b = rng.nonZero(6);
        [x1, y1, x2, y2] = [h - a, k - b, h + a, k + b];
      } else {
        const R = difficulty === 3 ? 8 : 12;
        [x1, y1, x2, y2] = [rng.int(-R, R), rng.int(-R, R), rng.int(-R, R), rng.int(-R, R)];
      }
      const hh = frac(x1 + x2, 2);
      const kk = frac(y1 + y2, 2);
      if ((x1 === x2 && y1 === y2) || x1 === x2 || y1 === y2) continue;
      if (hh.isZero() && kk.isZero()) continue;
      // keep half-integer centers only on the harder levels
      if (difficulty === 3 && !(hh.isInteger() && kk.isInteger()) && rng.chance(0.5)) continue;
      break;
    }
    const h = frac(x1 + x2, 2);
    const k = frac(y1 + y2, 2);
    const dx = x2 - x1;
    const dy = y2 - y1;
    const d2 = dx * dx + dy * dy;
    const r2 = frac(d2, 4);
    const mid = (a: number, b: number) => `\\frac{${a} + ${b < 0 ? `(${b})` : b}}{2}`;
    const wrongSign = circlePlain(h.neg(), k.neg(), r2);
    const dis: Distractor[] = [
      { value: wrongSign, misconception: "sign-error", feedback: "Check the signs of the center. $(x - h)$ with a positive $h$ gives $x - h$." },
      { value: `${circleLhsPlain(h, k)} = ${plain(frac(d2))}`, misconception: "radius-diameter", feedback: "You used the whole diameter squared on the right. The radius is HALF the distance, so $r^2$ is one quarter of $d^2$." },
      { value: `${circleLhsPlain(h, k)} = ${plain(frac(d2, 2))}`, misconception: "fraction-arithmetic", feedback: "Halving $d^2$ is not the same as squaring half of $d$: $r^2 = (d/2)^2 = d^2/4$." },
    ];
    return {
      prompt: `The endpoints of a diameter of a circle are $A(${x1}, ${y1})$ and $B(${x2}, ${y2})$. Write the equation of the circle in center-radius form.`,
      diagram: {
        type: "graph",
        x: [-14, 14],
        y: [-14, 14],
        points: [
          { x: x1, y: y1, label: `A(${x1}, ${y1})`, tone: "accent" },
          { x: x2, y: y2, label: `B(${x2}, ${y2})`, tone: "accent" },
        ],
        curves: [{ kind: "segment", from: [x1, y1], to: [x2, y2], tone: "muted", dashed: true }],
        step: 2,
      },
      answer: eqSpec(h, k, r2),
      answerDisplay: circleTex(h, k, r2),
      inputHint: EQ_INPUT + " (fractions like 5/2 are fine)",
      hints: [
        "The center of a circle is the midpoint of any diameter.",
        "Midpoint: average the $x$'s and average the $y$'s. Then the radius is the distance from the center to an endpoint (or half the length of the diameter).",
        `Center $${pointTex(h, k)}$; the diameter has $d^2 = ${dx < 0 ? `(${dx})` : dx}^2 + ${dy < 0 ? `(${dy})` : dy}^2 = ${d2}$, so $r^2 = d^2 / 4$.`,
      ],
      solution: [
        { text: "The center is the midpoint of the diameter.", math: `\\left(${mid(x1, x2)},\\; ${mid(y1, y2)}\\right) = ${pointTex(h, k)}` },
        { text: "Find the squared length of the diameter with the distance formula.", math: `d^2 = (${x2} - ${x1 < 0 ? `(${x1})` : x1})^2 + (${y2} - ${y1 < 0 ? `(${y1})` : y1})^2 = ${dx * dx} + ${dy * dy} = ${d2}` },
        { text: "The radius is half the diameter, so $r^2 = d^2 / 4$.", math: `r^2 = \\frac{${d2}}{4} = ${num(r2)}` },
        { text: "Write the equation.", math: circleTex(h, k, r2) },
      ],
      distractors: dropSame(dis, h, k, r2),
      misconceptions: ["radius-diameter", "sign-error", "fraction-arithmetic"],
      params: { x1, y1, x2, y2, h: h.toString(), k: k.toString(), r2: r2.toString() },
    };
  },
  verify(q) {
    const p = q.params as { x1: number; y1: number; x2: number; y2: number };
    if (q.answer.kind !== "equation") return ["expected equation"];
    const out: string[] = [];
    const rhs = parseExpression(q.answer.rhs, []);
    const rv = evaluate(rhs, {});
    for (const [x, y] of [[p.x1, p.y1], [p.x2, p.y2]] as const) {
      const v = onCircle(q.answer.lhs, { x, y });
      if (typeof rv !== "number" || Math.abs(v - rv) > 1e-9) out.push(`endpoint (${x}, ${y}) is not on the circle`);
    }
    // The center must be equidistant from both endpoints and the diameter must pass through the center.
    const cx = (p.x1 + p.x2) / 2;
    const cy = (p.y1 + p.y2) / 2;
    const v0 = onCircle(q.answer.lhs, { x: cx, y: cy });
    if (Math.abs(v0) > 1e-9) out.push("midpoint is not the center");
    return out;
  },
};

/* ------------------------------------------------------------------ */

type TMode = "axis-tangent" | "line-equation" | "two-lines" | "both-axes";

export const circleTangent: QuestionTemplate = {
  id: "u4.circle-from-conditions.tangent",
  skillId: "u4.circle-from-conditions",
  title: "Circles tangent to lines",
  difficulties: [2, 3, 4, 5],
  formats: ["equation", "geometry", "point"],
  calculator: "none",
  seconds: 150,
  generate({ rng, difficulty }) {
    const mode: TMode = difficulty === 2 ? "axis-tangent" : difficulty === 3 ? "line-equation" : difficulty === 4 ? "two-lines" : "both-axes";

    if (mode === "axis-tangent") {
      // Tangent to the x-axis or y-axis: composite (point of tangency + radius).
      const axisX = rng.chance(0.5); // true: tangent to the x-axis (y = 0)
      let h = rng.nonZero(7);
      let k = rng.nonZero(7);
      if (axisX) k = rng.nonZero(7, 2);
      else h = rng.nonZero(7, 2);
      const r = axisX ? Math.abs(k) : Math.abs(h);
      const tp = axisX ? { x: h, y: 0 } : { x: 0, y: k };
      return {
        prompt: `A circle has center $${pointTex(h, k)}$ and is tangent to the ${axisX ? "$x$-axis" : "$y$-axis"}. Find the point of tangency and the radius.`,
        diagram: {
          type: "graph",
          x: [-fitRange(Math.abs(h) + r), fitRange(Math.abs(h) + r)],
          y: [-fitRange(Math.abs(k) + r), fitRange(Math.abs(k) + r)],
          curves: [{ kind: "parametric", x: `${h}+${r}*cos(t)`, y: `${k}+${r}*sin(t)`, t: [0, 6.283185307], tone: "accent" }],
          points: [{ x: h, y: k, label: `(${h}, ${k})`, tone: "secondary" }],
          step: fitRange(Math.max(Math.abs(h), Math.abs(k)) + r) > 10 ? 2 : 1,
        },
        answer: {
          kind: "composite",
          parts: [
            { id: "tangent", label: "Point of tangency", answer: { kind: "point", x: tp.x, y: tp.y, display: pointTex(tp.x, tp.y) }, inputHint: "like (3, 0)" },
            { id: "radius", label: "Radius", answer: { kind: "numeric", value: r, exact: String(r), display: String(r) } },
          ],
        },
        answerDisplay: `\\text{tangent at } ${pointTex(tp.x, tp.y)},\\; r = ${r}`,
        hints: [
          "A tangent line touches the circle at exactly one point, and the radius to that point is perpendicular to the line.",
          axisX ? "The radius to the $x$-axis is vertical, so the tangent point has the same $x$-coordinate as the center." : "The radius to the $y$-axis is horizontal, so the tangent point has the same $y$-coordinate as the center.",
          `The radius equals the distance from the center to the ${axisX ? "$x$-axis" : "$y$-axis"}.`,
        ],
        solution: [
          { text: `The radius to the point of tangency is perpendicular to the ${axisX ? "$x$-axis" : "$y$-axis"}, so it runs straight ${axisX ? "up or down" : "left or right"} from the center.` },
          { text: `So the point of tangency is the center with its ${axisX ? "$y$-coordinate" : "$x$-coordinate"} replaced by 0.`, math: pointTex(tp.x, tp.y) },
          { text: "The radius is the distance from the center to that point.", math: `r = |${axisX ? k : h}| = ${r}` },
        ],
        misconceptions: ["concept-misread", "sign-error"],
        params: { mode, h, k, r, axisX },
      };
    }

    if (mode === "line-equation") {
      const vertical = rng.chance(0.5);
      const h = rng.int(-5, 5);
      const k = rng.int(-5, 5);
      const gap = rng.nonZero(7, 2);
      const c = (vertical ? h : k) + gap;
      const r = Math.abs(gap);
      const r2 = r * r;
      const lineTex = vertical ? `x = ${c}` : `y = ${c}`;
      const wrongR = Math.abs(vertical ? h : k) || r + 1; // distance to the axis instead of the line
      const dis: Distractor[] = [];
      if (wrongR !== r) {
        dis.push({
          value: `${circleLhsPlain(h, k)} = ${wrongR * wrongR}`,
          misconception: "concept-misread",
          feedback: `You measured the distance to the ${vertical ? "$y$-axis" : "$x$-axis"}. The radius is the distance from the center to the given line ${lineTex}.`,
        });
      }
      dis.push({ value: `${circleLhsPlain(h, k)} = ${r}`, misconception: "concept-misread", feedback: "The right side is $r^2$, not $r$." });
      dis.push({ value: circlePlain(-h, -k, r2), misconception: "sign-error", feedback: "Check the signs of the center coordinates." });
      return {
        prompt: `A circle has center $${pointTex(h, k)}$ and is tangent to the line $${lineTex}$. Write the equation of the circle.`,
        diagram: {
          type: "graph",
          x: [-fitRange(Math.max(Math.abs(h) + r, vertical ? Math.abs(c) : 0), 12), fitRange(Math.max(Math.abs(h) + r, vertical ? Math.abs(c) : 0), 12)],
          y: [-fitRange(Math.max(Math.abs(k) + r, vertical ? 0 : Math.abs(c)), 12), fitRange(Math.max(Math.abs(k) + r, vertical ? 0 : Math.abs(c)), 12)],
          curves: [{ kind: "parametric", x: `${h}+${r}*cos(t)`, y: `${k}+${r}*sin(t)`, t: [0, 6.283185307], tone: "accent" }],
          points: [{ x: h, y: k, label: `(${h}, ${k})`, tone: "secondary" }],
          vlines: vertical ? [{ x: c, tone: "danger" }] : undefined,
          hlines: vertical ? undefined : [{ y: c, tone: "danger" }],
          step: 2,
        },
        answer: eqSpec(h, k, r2),
        answerDisplay: circleTex(h, k, r2),
        inputHint: EQ_INPUT,
        hints: [
          "The radius to the point of tangency is perpendicular to the tangent line.",
          `For the ${vertical ? "vertical" : "horizontal"} line $${lineTex}$, the radius is the ${vertical ? "horizontal" : "vertical"} distance from the center to the line.`,
          `$r = |${c} - ${((v) => (v < 0 ? `(${v})` : `${v}`))(vertical ? h : k)}| = ${r}$.`,
        ],
        solution: [
          { text: `The line is ${vertical ? "vertical" : "horizontal"}, so the radius to the tangent point is ${vertical ? "horizontal" : "vertical"}.`, math: `\\text{tangent point } ${vertical ? pointTex(c, k) : pointTex(h, c)}` },
          { text: "The radius is the distance from the center to the line.", math: `r = |${c} - (${vertical ? h : k})| = ${r}` },
          { text: "Square the radius and write the equation.", math: circleTex(h, k, r2) },
        ],
        distractors: dropSame(dis, h, k, r2),
        misconceptions: ["concept-misread", "sign-error"],
        params: { mode, h, k, c, vertical, r2 },
      };
    }

    if (mode === "two-lines") {
      const vertical = rng.chance(0.5); // tangent to x = a and x = b, center on y = k
      const r = rng.int(2, 6);
      const mid = rng.int(-4, 4);
      const a = mid - r;
      const b = mid + r;
      const k = rng.nonZero(6);
      const h = mid;
      const [cx, cy] = vertical ? [h, k] : [k, h];
      const r2 = r * r;
      const lines = vertical ? `$x = ${a}$ and $x = ${b}$` : `$y = ${a}$ and $y = ${b}$`;
      const on = vertical ? `$y = ${k}$` : `$x = ${k}$`;
      const dis: Distractor[] = [
        { value: `${circleLhsPlain(cx, cy)} = ${(2 * r) ** 2}`, misconception: "radius-diameter", feedback: `The distance between the lines is the DIAMETER (${2 * r}). The radius is half of that.` },
        { value: `${circleLhsPlain(vertical ? a : cx, vertical ? cy : a)} = ${r2}`, misconception: "concept-misread", feedback: "The center lies halfway BETWEEN the two lines, not on one of them." },
        { value: circlePlain(-cx, -cy, r2), misconception: "sign-error", feedback: "Check the signs of the center coordinates." },
      ];
      return {
        prompt: `A circle is tangent to the lines ${lines}, and its center lies on the line ${on}. Write the equation of the circle.`,
        diagram: {
          type: "graph",
          x: [-12, 12],
          y: [-12, 12],
          curves: [{ kind: "parametric", x: `${cx}+${r}*cos(t)`, y: `${cy}+${r}*sin(t)`, t: [0, 6.283185307], tone: "accent" }],
          vlines: vertical ? [{ x: a, tone: "danger" }, { x: b, tone: "danger" }] : undefined,
          hlines: vertical ? undefined : [{ y: a, tone: "danger" }, { y: b, tone: "danger" }],
          step: 2,
        },
        answer: eqSpec(cx, cy, r2),
        answerDisplay: circleTex(cx, cy, r2),
        inputHint: EQ_INPUT,
        hints: [
          "The circle fits snugly between two parallel tangent lines, so the distance between them equals the diameter.",
          `The center is halfway between ${a} and ${b}, on the given line.`,
          `Midpoint $= (${a} + ${b < 0 ? `(${b})` : b}) / 2 = ${mid}$, diameter $= ${b} - (${a}) = ${2 * r}$.`,
        ],
        solution: [
          { text: "The distance between the tangent lines is the diameter.", math: `d = ${b} - (${a}) = ${2 * r}` },
          { text: "So the radius is half of that.", math: `r = ${r},\\quad r^2 = ${r2}` },
          { text: `The center is halfway between the lines, so its ${vertical ? "$x$" : "$y$"}-coordinate is $\\frac{${a} + ${b < 0 ? `(${b})` : b}}{2} = ${mid}$; the other coordinate comes from ${on}.`, math: `\\text{center } ${pointTex(cx, cy)}` },
          { text: "Write the equation.", math: circleTex(cx, cy, r2) },
        ],
        distractors: dropSame(dis, cx, cy, r2),
        misconceptions: ["radius-diameter", "concept-misread"],
        params: { mode, a, b, k, vertical, cx, cy, r2 },
      };
    }

    // both-axes: in a given quadrant, tangent to both axes, area given
    const r = rng.int(3, 9);
    const sx = rng.sign();
    const sy = rng.sign();
    const quad = sx > 0 ? (sy > 0 ? "first" : "fourth") : sy > 0 ? "second" : "third";
    const cx = sx * r;
    const cy = sy * r;
    const r2 = r * r;
    const dis: Distractor[] = [
      { value: circlePlain(-cx, -cy, r2), misconception: "sign-error", feedback: `The circle is in the ${quad} quadrant, so the center is $${pointTex(cx, cy)}$. Check each sign.` },
      { value: `${circleLhsPlain(cx, cy)} = ${r2}pi`, misconception: "concept-misread", feedback: "Area is $\\pi r^2$. The right side of the equation is just $r^2$, without $\\pi$." },
      { value: `${circleLhsPlain(cx, cy)} = ${r}`, misconception: "concept-misread", feedback: "The right side is $r^2$, not $r$." },
    ];
    return {
      prompt: `A circle in the ${quad} quadrant is tangent to both the $x$-axis and the $y$-axis. Its area is $${r2}\\pi$ square units. Write the equation of the circle.`,
      answer: eqSpec(cx, cy, r2),
      answerDisplay: circleTex(cx, cy, r2),
      inputHint: EQ_INPUT,
      hints: [
        "Start with the radius: the area gives $r^2$ directly.",
        "A circle tangent to both axes has its center exactly $r$ units from each axis.",
        `$r = ${r}$, and the center is in the ${quad} quadrant, so the signs of its coordinates are $(${sx > 0 ? "+" : "-"}, ${sy > 0 ? "+" : "-"})$.`,
      ],
      solution: [
        { text: "Use the area to find the radius.", math: `\\pi r^2 = ${r2}\\pi \\;\\Rightarrow\\; r = ${r}` },
        { text: "Tangent to both axes means the center is $r$ units from each axis. In the " + quad + " quadrant:", math: `\\text{center } ${pointTex(cx, cy)}` },
        { text: "Write the equation.", math: circleTex(cx, cy, r2) },
      ],
      distractors: dropSame(dis, cx, cy, r2),
      misconceptions: ["sign-error", "concept-misread"],
      params: { mode, r, cx, cy, r2 },
    };
  },
  verify(q) {
    const p = q.params as { mode: TMode; h?: number; k?: number; c?: number; vertical?: boolean; r?: number; r2?: number; a?: number; b?: number; cx?: number; cy?: number; axisX?: boolean };
    if (q.answer.kind === "composite") {
      const [t, r] = q.answer.parts;
      if (t!.answer.kind !== "point" || r!.answer.kind !== "numeric") return ["bad parts"];
      // Radius to the tangent point must be perpendicular to the axis and equal to r.
      const d = Math.hypot(t!.answer.x - p.h!, t!.answer.y - p.k!);
      const onAxis = p.axisX ? t!.answer.y === 0 : t!.answer.x === 0;
      return onAxis && Math.abs(d - r!.answer.value) < 1e-9 ? [] : ["tangent point/radius inconsistent"];
    }
    if (q.answer.kind !== "equation") return ["expected equation"];
    const rhs = Number(q.answer.rhs);
    const r = Math.sqrt(rhs);
    const out: string[] = [];
    const lhs = q.answer.lhs;
    if (p.mode === "line-equation") {
      // Tangent point lies on the line and on the circle.
      const pt = p.vertical ? { x: p.c!, y: p.k! } : { x: p.h!, y: p.c! };
      if (Math.abs(onCircle(lhs, pt) - rhs) > 1e-9) out.push("tangent point not on circle");
    } else if (p.mode === "two-lines") {
      const pts = p.vertical ? [{ x: p.a!, y: p.cy! }, { x: p.b!, y: p.cy! }] : [{ x: p.cx!, y: p.a! }, { x: p.cx!, y: p.b! }];
      for (const pt of pts) if (Math.abs(onCircle(lhs, pt) - rhs) > 1e-9) out.push("tangent point not on circle");
    } else {
      for (const pt of [{ x: 0, y: p.cy! }, { x: p.cx!, y: 0 }]) if (Math.abs(onCircle(lhs, pt) - rhs) > 1e-9) out.push("axis point not on circle");
      if (Math.abs(Math.PI * r * r - Math.PI * p.r! * p.r!) > 1e-9) out.push("area mismatch");
    }
    return out;
  },
};

export const TEMPLATES_CIRCLE_CONDITIONS = [circleCenterPoint, circleDiameter, circleTangent];
