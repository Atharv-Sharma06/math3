import { describe, expect, it } from "vitest";
import { latexToPlain } from "./latex-to-plain";
import { checkAnswer } from "@/lib/questions/validate/validate";
import type { AnswerSpec } from "@/lib/questions/types";

const accepts = (spec: AnswerSpec, latex: string) =>
  expect(checkAnswer(spec, { kind: "text", value: latexToPlain(latex) }).correct, `${latex} → ${latexToPlain(latex)}`).toBe(true);

describe("MathLive LaTeX → validator input", () => {
  it("fractions and radicals (nested)", () => {
    accepts({ kind: "numeric", value: Math.sqrt(3) / 2 }, "\\frac{\\sqrt{3}}{2}");
    accepts({ kind: "numeric", value: 0.5 }, "\\frac12");
    accepts({ kind: "numeric", value: Math.cbrt(5) }, "\\sqrt[3]{5}");
    accepts({ kind: "numeric", value: (3 * Math.PI) / 4 }, "\\frac{3\\pi}{4}");
  });
  it("expressions with powers and parentheses", () => {
    accepts({ kind: "expression", expr: "(x-3)/2", variables: ["x"] }, "\\frac{x-3}{2}");
    accepts({ kind: "expression", expr: "x^(2n)", variables: ["x", "n"], sample: { min: 0.5, max: 2 } }, "x^{2n}");
    accepts({ kind: "expression", expr: "2(x+1)^2-3", variables: ["x"] }, "2\\left(x+1\\right)^{2}-3");
    accepts({ kind: "expression", expr: "abs(x-2)", variables: ["x"] }, "\\left|x-2\\right|");
    accepts({ kind: "expression", expr: "log(x,2)", variables: ["x"], sample: { min: 0.5, max: 9 } }, "\\log_{2}\\left(x\\right)");
  });
  it("intervals and sets", () => {
    accepts({ kind: "interval", parts: [{ lo: -Infinity, hi: 3, loClosed: false, hiClosed: true }] }, "\\left(-\\infty,3\\right\\rbrack");
    accepts({ kind: "interval", parts: [{ lo: -Infinity, hi: 3, loClosed: false, hiClosed: true }] }, "x\\le3");
    accepts({ kind: "set", values: [5, -5] }, "\\pm5");
    accepts({ kind: "set", values: [{ re: 2, im: 3 }, { re: 2, im: -3 }] }, "2\\pm3i");
  });
  it("degrees and text", () => {
    accepts({ kind: "numeric", value: 30 }, "30^{\\circ}");
    accepts({ kind: "numeric", value: 30 }, "30\\degree");
  });
});
