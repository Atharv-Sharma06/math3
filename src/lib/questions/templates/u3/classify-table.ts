/**
 * u3.growth-decay.classify-table — pick the model from a table of equally
 * spaced x-values: constant first differences (linear), constant second
 * differences (quadratic), constant ratios (exponential). Higher levels also
 * write the model. Study guide: "Picking the right model from a table".
 */
import { frac } from "@/lib/math/frac";
import { linearTex, num, paren, polyPlain, polyTex, term } from "@/lib/math/tex";
import { evaluate, parseExpression } from "../../validate/parse";
import type { AnswerSpec, ChoiceOption, Diagram, QuestionTemplate } from "../../types";
import { cleanDistractors } from "./util";

const S = "u3.growth-decay";

type Kind = "linear" | "quadratic" | "exponential";
const LABEL: Record<Kind, string> = { linear: "Linear", quadratic: "Quadratic", exponential: "Exponential" };
const ORDER: Kind[] = ["linear", "quadratic", "exponential"];

const diffs = (v: number[]): number[] => v.slice(1).map((y, i) => y - v[i]!);
const allEq = (v: number[]): boolean => v.length > 0 && v.every((y) => Math.abs(y - v[0]!) < 1e-9);

/** Independent classifier used by verify(). */
export function classifyValues(ys: number[]): Kind | null {
  const d1 = diffs(ys);
  if (allEq(d1)) return "linear";
  if (allEq(diffs(d1))) return "quadratic";
  if (ys.every((y) => y !== 0) && allEq(ys.slice(1).map((y, i) => y / ys[i]!))) return "exponential";
  return null;
}

const list = (v: number[]): string => v.map((n) => `${n}`).join(",\\ ");

function tableDiagram(xs: number[], ys: number[]): Diagram {
  return { type: "table", headers: ["$x$", ...xs.map((x) => `$${x}$`)], rows: [["$y$", ...ys.map((y) => `$${y}$`)]] };
}

function typeChoice(correct: Kind, xs: number[], ys: number[]): Extract<AnswerSpec, { kind: "choice" }> {
  const d1 = diffs(ys);
  const d2 = diffs(d1);
  const ratios = ys.slice(1).map((y, i) => y / ys[i]!);
  const rTxt = ratios.map((r) => `${Math.round(r * 1000) / 1000}`).join(", ");
  const feedback: Record<Kind, string> = {
    linear: `Linear needs CONSTANT first differences. Here they are ${d1.join(", ")}, which ${allEq(d1) ? "are constant" : "change"}.`,
    quadratic: `Quadratic needs CONSTANT second differences. Here they are ${d2.join(", ")}, which ${allEq(d2) ? "are constant" : "change"}.`,
    exponential: `Exponential needs a CONSTANT ratio $\\frac{y_{n+1}}{y_n}$. Here the ratios are ${rTxt}, which ${allEq(ratios) ? "are constant" : "change"}.`,
  };
  const options: ChoiceOption[] = ORDER.map((k, i) => {
    const o: ChoiceOption = { id: String.fromCharCode(97 + i), label: LABEL[k] };
    if (k !== correct) {
      o.misconception = "concept-misread";
      o.feedback = feedback[k];
    }
    return o;
  });
  return { kind: "choice", options, correct: String.fromCharCode(97 + ORDER.indexOf(correct)) };
}

export const classifyTable: QuestionTemplate = {
  id: `${S}.classify-table`,
  skillId: S,
  title: "Linear, quadratic or exponential? Choose the model from a table",
  difficulties: [1, 2, 3, 4],
  formats: ["multiple-choice", "expression"],
  calculator: "none",
  seconds: 100,
  generate({ rng, difficulty }) {
    for (let attempt = 0; attempt < 500; attempt++) {
      const kind: Kind = difficulty === 3 ? rng.pick<Kind>(["linear", "exponential"]) : rng.pick<Kind>(ORDER);
      const n = 5;
      const step = difficulty === 2 ? rng.pick([1, 2, 3, 5]) : 1;
      let start = difficulty === 1 ? 0 : difficulty === 2 ? rng.int(-2, 4) : difficulty === 3 ? 0 : rng.pick([-1, 0, 1, 2]);
      if (kind === "exponential" && start < 0) start = 0; // keep outputs whole numbers
      const xs = Array.from({ length: n }, (_, i) => start + i * step);
      const maxX = Math.max(...xs.map(Math.abs));

      let f: (x: number) => number;
      let modelPlain = "";
      let modelTex = "";
      let model: { m?: number; b?: number; a?: number; base?: number; baseDen?: number; qa?: number; qb?: number; qc?: number } = {};
      if (kind === "linear") {
        const m = difficulty === 1 ? rng.int(1, 6) : rng.nonZero(7);
        const b = difficulty === 1 ? rng.int(0, 9) : rng.nonZero(12);
        f = (x) => m * x + b;
        modelPlain = polyPlain([m, b]);
        modelTex = linearTex(m, b);
        model = { m, b };
      } else if (kind === "quadratic") {
        const a = rng.pick([1, 2, -1, 3, -2, 1]);
        const b = rng.int(-5, 5);
        const c = rng.int(-6, 9);
        f = (x) => a * x * x + b * x + c;
        modelPlain = polyPlain([a, b, c]);
        modelTex = polyTex([a, b, c]);
        model = { qa: a, qb: b, qc: c };
      } else {
        const grow = rng.chance(difficulty >= 3 ? 0.55 : 0.7);
        const baseInt = difficulty <= 2 ? rng.pick([2, 3]) : rng.pick([2, 3, 4, 5]);
        const den = grow ? 1 : rng.pick([2, 3]);
        const a0 = rng.int(1, 6);
        const a = grow ? a0 : a0 * den ** maxX; // keeps every y a whole number for a decay base 1/den
        f = (x) => (grow ? a * baseInt ** x : a / den ** x);
        const baseF = grow ? frac(baseInt) : frac(1, den);
        modelPlain = `${a}*${grow ? baseInt : `(${baseF.toString()})`}^x`;
        modelTex = `${a === 1 ? "" : `${a}\\cdot `}${grow ? baseInt : `\\left(${num(baseF)}\\right)`}^{x}`;
        model = { a, base: grow ? baseInt : 1 / den, baseDen: den };
      }
      const ys = xs.map(f);
      if (ys.some((y) => !Number.isInteger(y) || Math.abs(y) > 3000)) continue;
      if (classifyValues(ys) !== kind) continue;
      if (new Set(ys).size < n) continue;

      const d1 = diffs(ys);
      const d2 = diffs(d1);
      const ratios = ys.slice(1).map((y, i) => y / ys[i]!);
      const rTxt = kind === "exponential" ? ys.slice(1).map((y, i) => frac(y, ys[i]!).toTex()).join(",\\ ") : ratios.map((r) => `${Math.round(r * 1000) / 1000}`).join(",\\ ");
      const diagram = tableDiagram(xs, ys);
      const stepNote = step === 1 ? "" : ` The $x$-values go up by ${step} each time, so compare consecutive rows.`;

      const testSteps = [
        { text: `Find the first differences of $y$ (the $x$-values are equally spaced).${stepNote}`, math: `\\Delta y:\\ ${list(d1)}` },
        allEq(d1)
          ? { text: "The first differences are constant, so the table is LINEAR." }
          : { text: "The first differences are not constant, so it is not linear. Find the second differences.", math: `\\Delta^2 y:\\ ${list(d2)}` },
        ...(allEq(d1)
          ? []
          : allEq(d2)
            ? [{ text: "The second differences are constant, so the table is QUADRATIC." }]
            : [{ text: "The second differences are not constant either. Check the ratios of consecutive $y$-values.", math: `\\frac{y_{n+1}}{y_n}:\\ ${rTxt}` }, { text: "The ratios are constant, so the table is EXPONENTIAL (repeated multiplication)." }]),
      ];

      const hints = [
        "The $x$-values go up by the same amount each row, so compare consecutive $y$-values: look at differences first.",
        "Constant first differences means linear. Constant SECOND differences means quadratic. A constant RATIO of consecutive outputs means exponential.",
        kind === "linear" ? `The first differences are ${d1.join(", ")}.` : kind === "quadratic" ? `The first differences are ${d1.join(", ")}; look at the differences of those.` : `The first differences are ${d1.join(", ")} and the second differences ${d2.join(", ")}; try dividing consecutive $y$-values.`,
      ];

      /* ---- level 1-2: classify only ---- */
      if (difficulty <= 2) {
        return {
          prompt: `The table shows values of a function $y = f(x)$. Which type of model fits the data?`,
          diagram,
          answer: typeChoice(kind, xs, ys),
          answerDisplay: `\\text{${LABEL[kind]}}`,
          hints,
          solution: [...testSteps, { text: `Conclusion: the data fits a ${kind} model.`, math: `\\text{${LABEL[kind]}}` }],
          misconceptions: ["concept-misread"],
          params: { kind, xs, ys, mode: "classify" },
        };
      }

      /* ---- level 3: write the model (linear or exponential, x starts at 0) ---- */
      const writeSteps: { text: string; math?: string }[] = [];
      let alt: { value: string; misconception: "formula-confusion" | "sign-error" | "concept-misread"; feedback: string }[] = [];
      if (kind === "linear") {
        const { m, b } = model;
        writeSteps.push(
          { text: `Slope = change in $y$ per change in $x$. The first differences are all ${d1[0]}.`, math: step === 1 ? `m = ${m}` : `m = \\frac{${d1[0]}}{${step}} = ${m}` },
          { text: `Use the point $(${xs[0]}, ${ys[0]})$ to find the intercept: $b = y - mx$, and here $mx = ${m! * xs[0]!}$.`, math: `b = ${ys[0]} - ${paren(m! * xs[0]!)} = ${b}` },
        );
        alt = [
          { value: polyPlain([m!, -b!]), misconception: "sign-error", feedback: "Check the sign of the constant term: $b = y - mx$ at a point of the table." },
          { value: polyPlain([b!, m!]), misconception: "formula-confusion", feedback: "In $y = mx + b$ the slope multiplies $x$; the starting value $b$ is the constant." },
          { value: polyPlain([m!, 0]), misconception: "concept-misread", feedback: "The line does not pass through the origin; find the $y$-intercept $b$." },
        ];
      } else if (kind === "exponential") {
        const { a, base, baseDen } = model;
        const grows = (base ?? 1) > 1;
        writeSteps.push(
          { text: "The ratio between consecutive outputs is the base $b$.", math: `b = ${grows ? base : num(frac(1, baseDen!))}` },
          { text: `At $x = 0$ the model gives the starting value $a$ (the $y$ in the row where $x=0$).`, math: `a = ${ys[0]}` },
        );
        alt = [
          { value: `${grows ? base : baseDen}*${a}^x`, misconception: "formula-confusion", feedback: "In $y = a\\cdot b^x$, the starting value $a$ is the coefficient and the repeated multiplier $b$ is the BASE of the exponent." },
          { value: `${a}+${grows ? base : "(" + frac(1, baseDen!).toString() + ")"}*x`, misconception: "concept-misread", feedback: "Exponential growth multiplies by $b$ each step; that is not the same as adding a constant amount (a line)." },
          { value: `${a}*${grows ? (base! - 1) : `(${frac(baseDen! - 1, baseDen!).toString()})`}^x`, misconception: "formula-confusion", feedback: "The base is the RATIO of consecutive outputs (e.g. $\\frac{y_2}{y_1}$), not the difference." },
        ];
      }
      if (difficulty === 3) {
        const answer: AnswerSpec = { kind: "expression", expr: modelPlain, variables: ["x"], labels: ["y"] };
        return {
          prompt: `The table shows a function that is either linear or exponential. Decide which, then write an equation for $y$ in terms of $x$.`,
          diagram,
          answer,
          answerDisplay: `y = ${modelTex}`,
          inputHint: "e.g. 3x + 2  or  4*3^x",
          hints: [hints[0]!, hints[1]!, kind === "linear" ? "Slope $m$ = the constant first difference (divided by the $x$-step). Then find $b$ from a point." : "The base is the constant ratio. The coefficient is the output at $x = 0$."],
          solution: [...testSteps, ...writeSteps, { text: "Write the model.", math: `y = ${modelTex}` }],
          distractors: cleanDistractors(answer, alt),
          misconceptions: ["concept-misread", "formula-confusion", "sign-error"],
          params: { kind, xs, ys, mode: "model", modelPlain },
        };
      }

      /* ---- level 4: classify AND write the model (any of the three, x need not start at 0) ---- */
      let steps4: { text: string; math?: string }[] = [];
      if (kind === "linear") {
        steps4 = writeSteps;
      } else if (kind === "exponential") {
        const { a, base, baseDen } = model;
        const grows = (base ?? 1) > 1;
        steps4 = [
          { text: "The ratio between consecutive outputs is the base $b$.", math: `b = ${grows ? base : num(frac(1, baseDen!))}` },
          { text: `Substitute a point $(${xs[0]}, ${ys[0]})$ into $y = a\\cdot b^{x}$ and solve for $a$.`, math: `${ys[0]} = a\\cdot ${grows ? base : `\\left(${num(frac(1, baseDen!))}\\right)`}^{${xs[0]}}\\ \\Rightarrow\\ a = ${a}` },
        ];
      } else {
        const { qa, qb } = model;
        const resid = xs.map((x, i) => ys[i]! - qa! * x * x);
        steps4 = [
          { text: "For a quadratic $y = ax^2 + bx + c$ with $x$ going up by 1, the second difference equals $2a$.", math: `2a = ${d2[0]}\\ \\Rightarrow\\ a = ${qa}` },
          { text: "Subtract $ax^2$ from every $y$; what is left is linear ($bx + c$).", math: `y${term(-qa!, "x", 2, false)}:\\ ${list(resid)}` },
          { text: "The slope of that line is $b$, and its intercept is $c$.", math: `b = ${qb},\\quad c = ${resid[0]! - qb! * xs[0]!}` },
        ];
      }
      const exprSpec: AnswerSpec = { kind: "expression", expr: modelPlain, variables: ["x"], labels: ["y"] };
      return {
        prompt: `The table shows values of a function $y = f(x)$.\n\nChoose the type of model that fits, then write an equation for $y$ in terms of $x$.`,
        diagram,
        answer: {
          kind: "composite",
          parts: [
            { id: "type", label: "Type of model", answer: typeChoice(kind, xs, ys) },
            { id: "model", label: "Equation $y = \\dots$", answer: exprSpec, inputHint: "e.g. 2x^2 - 3x + 1  or  5*2^x" },
          ],
        },
        answerDisplay: `\\text{${LABEL[kind]}}:\\ y = ${modelTex}`,
        hints: [hints[0]!, hints[1]!, kind === "quadratic" ? "For a quadratic with $x$ going up by 1, the second difference is $2a$. Subtract $ax^2$ and the rest is a line." : kind === "exponential" ? "The base is the constant ratio. Plug in one point to find the coefficient $a$." : "The slope is the constant first difference; use a point to find $b$."],
        solution: [...testSteps, ...steps4, { text: "Write the model and check it against another row of the table.", math: `y = ${modelTex}` }],
        misconceptions: ["concept-misread", "formula-confusion"],
        params: { kind, xs, ys, mode: "both", modelPlain },
      };
    }
    throw new Error("classify-table: could not generate");
  },
  verify(q) {
    const p = q.params as { kind: Kind; xs: number[]; ys: number[]; mode: string; modelPlain?: string };
    const out: string[] = [];
    if (classifyValues(p.ys) !== p.kind) out.push(`classifier says ${classifyValues(p.ys)}, template says ${p.kind}`);
    const checkModel = (expr: string) => {
      const parsed = parseExpression(expr, ["x"]);
      p.xs.forEach((x, i) => {
        const v = evaluate(parsed, { x });
        if (typeof v !== "number" || Math.abs(v - p.ys[i]!) > 1e-9) out.push(`model gives ${v} at x=${x}, table has ${p.ys[i]}`);
      });
    };
    if (q.answer.kind === "choice") {
      const label = q.answer.options.find((o) => o.id === (q.answer as Extract<AnswerSpec, { kind: "choice" }>).correct)?.label;
      if (label !== LABEL[p.kind]) out.push("correct option is not the true type");
    } else if (q.answer.kind === "expression") {
      checkModel(q.answer.expr);
    } else if (q.answer.kind === "composite") {
      const [t, m] = q.answer.parts;
      if (t?.answer.kind !== "choice" || m?.answer.kind !== "expression") return ["composite shape"];
      const ca = t.answer;
      if (ca.options.find((o) => o.id === ca.correct)?.label !== LABEL[p.kind]) out.push("correct option is not the true type");
      checkModel(m.answer.expr);
    }
    return out;
  },
};

export const CLASSIFY_TABLE = [classifyTable];
