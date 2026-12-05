import { describe, expect, it } from "vitest";
import { checkAnswer, gradeResponse } from "./validate";
import type { AnswerSpec } from "../types";

const t = (value: string) => ({ kind: "text" as const, value });
const yes = (spec: AnswerSpec, input: string) => expect(checkAnswer(spec, t(input)).correct, `"${input}" should be accepted`).toBe(true);
const no = (spec: AnswerSpec, input: string) => expect(checkAnswer(spec, t(input)).correct, `"${input}" should be rejected`).toBe(false);

describe("numeric answers", () => {
  const half: AnswerSpec = { kind: "numeric", value: 0.5 };
  it("accepts every equivalent form of one-half", () => {
    for (const s of ["1/2", "0.5", ".5", "2/4", "3/6", "50%", "(1)/(2)", "\\frac{1}{2}", "x = 1/2", "0.50", "sqrt(1/4)", "1 / 2"]) yes(half, s);
  });
  it("rejects wrong values", () => {
    for (const s of ["2", "0.4", "-1/2", "1/3", "5"]) no(half, s);
  });
  it("flags a sign error", () => {
    const r = checkAnswer(half, t("-0.5"));
    expect(r.correct).toBe(false);
    expect(r.misconception).toBe("sign-error");
  });
  it("handles radicals, π and exact forms", () => {
    const r3: AnswerSpec = { kind: "numeric", value: Math.sqrt(3) / 2 };
    for (const s of ["sqrt(3)/2", "√3/2", "\\frac{\\sqrt{3}}{2}", "0.866", "0.87", "sqrt(12)/4", "(1/2)sqrt3"]) yes(r3, s);
    no(r3, "0.8");
    no(r3, "1/2");
    const pi: AnswerSpec = { kind: "numeric", value: (3 * Math.PI) / 4 };
    for (const s of ["3pi/4", "3π/4", "(3/4)pi", "2.356", "2.36", "135pi/180"]) yes(pi, s);
  });
  it("requireExact rejects decimals for irrational values but accepts exact forms", () => {
    const spec: AnswerSpec = { kind: "numeric", value: 2 * Math.sqrt(3), requireExact: true };
    yes(spec, "2sqrt(3)");
    yes(spec, "sqrt(12)");
    const r = checkAnswer(spec, t("3.4641"));
    expect(r.correct).toBe(false);
    expect(r.formIssue).toBeTruthy();
  });
  it("requireExact still accepts short terminating decimals", () => {
    const spec: AnswerSpec = { kind: "numeric", value: 2.5, requireExact: true };
    yes(spec, "2.5");
    yes(spec, "5/2");
  });
  it("lowestTerms requires a reduced fraction", () => {
    const spec: AnswerSpec = { kind: "numeric", value: 2 / 3, lowestTerms: true };
    yes(spec, "2/3");
    const r = checkAnswer(spec, t("4/6"));
    expect(r.correct).toBe(false);
    expect(r.formIssue).toMatch(/lowest/);
  });
  it("respects rounding instructions and flags rounding slips", () => {
    const spec: AnswerSpec = { kind: "numeric", value: 1234.5678, places: 2 };
    yes(spec, "1234.57");
    yes(spec, "1,234.57");
    yes(spec, "$1,234.57");
    const r = checkAnswer(spec, t("1234.5"));
    expect(r.correct).toBe(false);
    expect(r.misconception).toBe("rounding");
  });
  it("accepts approximations only to the precision typed", () => {
    const third: AnswerSpec = { kind: "numeric", value: 1 / 3 };
    yes(third, "0.333");
    yes(third, "0.33");
    no(third, "0.3");
    no(third, "0.34");
  });
  it("strips units and degree symbols", () => {
    yes({ kind: "numeric", value: 12 }, "12 cm^2");
    yes({ kind: "numeric", value: 12 }, "12 square feet");
    yes({ kind: "numeric", value: 30 }, "30°");
    yes({ kind: "numeric", value: 30 }, "30 degrees");
  });
  it("handles logs with school conventions", () => {
    yes({ kind: "numeric", value: 3 }, "log_2(8)");
    yes({ kind: "numeric", value: 2 }, "log(100)");
    yes({ kind: "numeric", value: Math.log(5) / Math.log(2) }, "ln(5)/ln(2)");
    yes({ kind: "numeric", value: Math.log(5) / Math.log(2) }, "log_2 5");
    yes({ kind: "numeric", value: Math.log(5) / Math.log(2) }, "2.3219");
  });
  it("reports unreadable input as a parse error, not a wrong answer", () => {
    const r = checkAnswer(half, t("1/2)"));
    expect(r.parseError).toBeTruthy();
    expect(checkAnswer(half, t("")).parseError).toBeTruthy();
    expect(checkAnswer(half, t("x+")).parseError).toBeTruthy();
  });
  it("treats division by zero as undefined rather than crashing", () => {
    const r = checkAnswer(half, t("1/0"));
    expect(r.correct).toBe(false);
  });
  it("rejects code injection / assignments safely", () => {
    for (const s of ["a=3", "import('fs')", "f(x)=x", "[1,2]"]) {
      const r = checkAnswer(half, t(s));
      expect(r.correct).toBe(false);
    }
  });
});

describe("expression answers", () => {
  const inv: AnswerSpec = { kind: "expression", expr: "(x-3)/2", variables: ["x"] };
  it("accepts algebraically equivalent forms", () => {
    for (const s of ["(x-3)/2", "x/2 - 3/2", "0.5x - 1.5", "1/2x - 3/2", "(1/2)(x-3)", "y = (x-3)/2", "f^-1(x) = x/2 - 1.5", "-(3-x)/2"]) yes(inv, s);
  });
  it("rejects common wrong inverses", () => {
    for (const s of ["(x+3)/2", "2x+3", "x/2 - 3", "(x-3)/(-2)"]) no(inv, s);
  });
  it("flags opposite-sign answers as sign errors", () => {
    const r = checkAnswer(inv, t("(3-x)/2"));
    expect(r.misconception).toBe("sign-error");
  });
  it("handles implicit multiplication like x(x+1) and 2xy", () => {
    yes({ kind: "expression", expr: "x^2 + x", variables: ["x"] }, "x(x+1)");
    yes({ kind: "expression", expr: "2*x*y", variables: ["x", "y"] }, "2xy");
    yes({ kind: "expression", expr: "x^2 - 9", variables: ["x"] }, "(x+3)(x-3)");
  });
  it("enforces expanded form when required", () => {
    const spec: AnswerSpec = { kind: "expression", expr: "x^2 + 5x + 6", variables: ["x"], form: "expanded" };
    yes(spec, "x^2+5x+6");
    yes(spec, "6 + 5x + x^2");
    const r = checkAnswer(spec, t("(x+2)(x+3)"));
    expect(r.correct).toBe(false);
    expect(r.formIssue).toBeTruthy();
  });
  it("enforces factored form when required", () => {
    const spec: AnswerSpec = { kind: "expression", expr: "(x+2)(x+3)", variables: ["x"], form: "factored" };
    yes(spec, "(x+3)(x+2)");
    yes(spec, "(x+2)*(x+3)");
    expect(checkAnswer(spec, t("x^2+5x+6")).formIssue).toBeTruthy();
  });
  it("requires cancelled rational expressions via mustBeDefinedAt", () => {
    const spec: AnswerSpec = { kind: "expression", expr: "(x+1)/(x-2)", variables: ["x"], mustBeDefinedAt: [1] };
    yes(spec, "(x+1)/(x-2)");
    const r = checkAnswer(spec, t("(x^2-1)/((x-1)(x-2))"));
    expect(r.correct).toBe(false);
    expect(r.formIssue).toMatch(/simplified/);
  });
  it("supports absolute value bars and radicals", () => {
    yes({ kind: "expression", expr: "abs(x-2)+1", variables: ["x"] }, "|x-2|+1");
    yes({ kind: "expression", expr: "sqrt(x+4)", variables: ["x"], sample: { min: 0, max: 5 } }, "√(x+4)");
    yes({ kind: "expression", expr: "(x-1)^(1/3)", variables: ["x"], sample: { min: 1.5, max: 9 } }, "cbrt(x-1)");
  });
  it("single-log and expanded-log forms", () => {
    const cond: AnswerSpec = { kind: "expression", expr: "log(x^2*y)", variables: ["x", "y"], form: "single-log", sample: { min: 0.5, max: 6 } };
    yes(cond, "log(x^2 y)");
    expect(checkAnswer(cond, t("2log(x)+log(y)")).formIssue).toBeTruthy();
    const exp: AnswerSpec = { kind: "expression", expr: "2*log(x)+log(y)", variables: ["x", "y"], form: "expanded-log", sample: { min: 0.5, max: 6 } };
    yes(exp, "log(y) + 2log(x)");
    expect(checkAnswer(exp, t("log(x^2 y)")).formIssue).toBeTruthy();
  });
  it("rejects unknown variables with a helpful parse error", () => {
    const r = checkAnswer(inv, t("(z-3)/2"));
    expect(r.parseError).toMatch(/z/);
  });
});

describe("implicit equations", () => {
  const circle: AnswerSpec = { kind: "equation", lhs: "(x-2)^2 + (y+3)^2", rhs: "25", variables: ["x", "y"] };
  it("accepts rearranged and scaled equivalents", () => {
    for (const s of ["(x-2)^2+(y+3)^2=25", "(y+3)^2 + (x-2)^2 = 25", "x^2-4x+y^2+6y-12=0", "25 = (x-2)^2+(y+3)^2"]) yes(circle, s);
  });
  it("rejects wrong circles", () => {
    for (const s of ["(x+2)^2+(y-3)^2=25", "(x-2)^2+(y+3)^2=5", "(x-2)^2+(y+3)^2=0"]) no(circle, s);
  });
  it("requireSameScale rejects scaled forms", () => {
    const spec: AnswerSpec = { ...circle, requireSameScale: true } as AnswerSpec;
    yes(spec, "(x-2)^2+(y+3)^2=25");
    expect(checkAnswer(spec, t("2(x-2)^2+2(y+3)^2=50")).correct).toBe(false);
  });
  it("lines in standard form", () => {
    const line: AnswerSpec = { kind: "equation", lhs: "2x + 3y", rhs: "6", variables: ["x", "y"] };
    yes(line, "y = -2/3x + 2");
    yes(line, "4x+6y=12");
    no(line, "2x+3y=7");
  });
});

describe("solution sets", () => {
  const roots: AnswerSpec = { kind: "set", values: [3, -2] };
  it("is unordered and accepts many separators", () => {
    for (const s of ["3, -2", "-2, 3", "x = 3, x = -2", "x=-2 or x=3", "{3, -2}", "-2; 3", "3 and -2"]) yes(roots, s);
  });
  it("detects missing and extraneous solutions", () => {
    const missing = checkAnswer(roots, t("3"));
    expect(missing.correct).toBe(false);
    expect(missing.misconception).toBe("missed-solution");
    const extra = checkAnswer(roots, t("3, -2, 5"));
    expect(extra.correct).toBe(false);
    expect(extra.misconception).toBe("extraneous-solution");
  });
  it("supports ± and radicals", () => {
    const spec: AnswerSpec = { kind: "set", values: [(3 + Math.sqrt(5)) / 2, (3 - Math.sqrt(5)) / 2] };
    yes(spec, "(3 ± √5)/2");
    yes(spec, "(3+sqrt(5))/2, (3-sqrt(5))/2");
    yes(spec, "2.618, 0.382");
    const sq: AnswerSpec = { kind: "set", values: [5, -5] };
    yes(sq, "±5");
    yes(sq, "x = ±5");
  });
  it("empty set = no solution", () => {
    const none: AnswerSpec = { kind: "set", values: [] };
    for (const s of ["no solution", "No Solution.", "∅", "none", "{}"]) yes(none, s);
    const r = checkAnswer(none, t("4"));
    expect(r.correct).toBe(false);
    expect(r.misconception).toBe("extraneous-solution");
  });
  it("supports complex solutions", () => {
    const spec: AnswerSpec = { kind: "set", values: [{ re: 2, im: 3 }, { re: 2, im: -3 }] };
    yes(spec, "2+3i, 2-3i");
    yes(spec, "2 ± 3i");
    no(spec, "2+3i");
  });
});

describe("intervals", () => {
  const spec: AnswerSpec = { kind: "interval", parts: [{ lo: -Infinity, hi: 3, loClosed: false, hiClosed: true }] };
  it("accepts interval and inequality notation by default", () => {
    for (const s of ["(-inf, 3]", "(-∞,3]", "x <= 3", "x ≤ 3", "3 >= x", "{x | x <= 3}"]) yes(spec, s);
  });
  it("rejects wrong endpoints and wrong brackets with diagnosis", () => {
    const r = checkAnswer(spec, t("(-inf, 3)"));
    expect(r.correct).toBe(false);
    expect(r.misconception).toBe("interval-notation");
    const inf = checkAnswer({ kind: "interval", parts: [{ lo: 2, hi: Infinity, loClosed: true, hiClosed: false }] }, t("[2, inf]"));
    expect(inf.correct).toBe(false);
    expect(inf.misconception).toBe("interval-notation");
  });
  it("unions and compound inequalities", () => {
    const outside: AnswerSpec = {
      kind: "interval",
      parts: [
        { lo: -Infinity, hi: -1, loClosed: false, hiClosed: false },
        { lo: 5, hi: Infinity, loClosed: true, hiClosed: false },
      ],
    };
    for (const s of ["(-inf,-1) U [5,inf)", "x < -1 or x >= 5", "[5, inf) ∪ (-∞, -1)"]) yes(outside, s);
    const between = checkAnswer(outside, t("-1 < x < 5"));
    expect(between.correct).toBe(false);
    expect(between.misconception).toBe("inequality-direction");
  });
  it("enforces requested notation", () => {
    const strict: AnswerSpec = { ...spec, notation: "interval" } as AnswerSpec;
    expect(checkAnswer(strict, t("x <= 3")).formIssue).toBeTruthy();
    yes(strict, "(-inf,3]");
  });
  it("all reals and domain exclusions", () => {
    const all: AnswerSpec = { kind: "interval", parts: [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }] };
    for (const s of ["(-inf, inf)", "all real numbers", "R"]) yes(all, s);
    const notTwo: AnswerSpec = {
      kind: "interval",
      parts: [
        { lo: -Infinity, hi: 2, loClosed: false, hiClosed: false },
        { lo: 2, hi: Infinity, loClosed: false, hiClosed: false },
      ],
    };
    yes(notTwo, "x != 2");
    yes(notTwo, "x ≠ 2");
    yes(notTwo, "(-inf,2)U(2,inf)");
  });
  it("never matches a finite endpoint to an infinite one", () => {
    no(spec, "(-5, 3]");
    no(spec, "[-100, 3]");
    const all: AnswerSpec = { kind: "interval", parts: [{ lo: -Infinity, hi: Infinity, loClosed: false, hiClosed: false }] };
    no(all, "(0, inf)");
    no(all, "(-inf, 7)");
  });
  it("double inequality", () => {
    const spec2: AnswerSpec = { kind: "interval", parts: [{ lo: -2, hi: 5, loClosed: true, hiClosed: false }] };
    for (const s of ["[-2, 5)", "-2 <= x < 5", "x >= -2 and x < 5", "5 > x >= -2"]) yes(spec2, s);
  });
});

describe("points, choices and composites", () => {
  it("points", () => {
    const p: AnswerSpec = { kind: "point", x: 3, y: -2 };
    yes(p, "(3, -2)");
    yes(p, "(3,-2)");
    yes(p, "x=3, y=-2");
    const swapped = checkAnswer(p, t("(-2, 3)"));
    expect(swapped.misconception).toBe("concept-misread");
  });
  it("multiple points unordered", () => {
    const p: AnswerSpec = { kind: "points", points: [{ x: 1, y: 2 }, { x: -3, y: 0 }] };
    yes(p, "(-3,0), (1,2)");
    no(p, "(1,2)");
  });
  it("multiple choice and multi-select", () => {
    const mc: AnswerSpec = {
      kind: "choice",
      correct: "b",
      options: [
        { id: "a", label: "A", misconception: "sign-error", feedback: "sign!" },
        { id: "b", label: "B" },
      ],
    };
    expect(checkAnswer(mc, { kind: "choice", value: "b" }).correct).toBe(true);
    const r = checkAnswer(mc, { kind: "choice", value: "a" });
    expect(r.correct).toBe(false);
    expect(r.misconception).toBe("sign-error");
    const ms: AnswerSpec = { kind: "multi", correct: ["a", "c"], options: [{ id: "a", label: "" }, { id: "b", label: "" }, { id: "c", label: "" }] };
    expect(checkAnswer(ms, { kind: "multi", value: ["c", "a"] }).correct).toBe(true);
    expect(checkAnswer(ms, { kind: "multi", value: ["a"] }).correct).toBe(false);
    expect(checkAnswer(ms, { kind: "multi", value: ["a", "b", "c"] }).correct).toBe(false);
  });
  it("matching", () => {
    const m: AnswerSpec = { kind: "match", left: [{ id: "1", label: "" }, { id: "2", label: "" }], right: [{ id: "a", label: "" }, { id: "b", label: "" }], pairs: { "1": "b", "2": "a" } };
    expect(checkAnswer(m, { kind: "match", value: { "1": "b", "2": "a" } }).correct).toBe(true);
    const half = checkAnswer(m, { kind: "match", value: { "1": "b", "2": "b" } });
    expect(half.correct).toBe(false);
    expect(half.score).toBe(0.5);
  });
  it("composite answers", () => {
    const c: AnswerSpec = {
      kind: "composite",
      parts: [
        { id: "center", label: "Center", answer: { kind: "point", x: 2, y: -3 } },
        { id: "radius", label: "Radius", answer: { kind: "numeric", value: 5 } },
      ],
    };
    const good = checkAnswer(c, { kind: "composite", value: { center: t("(2,-3)"), radius: t("5") } });
    expect(good.correct).toBe(true);
    const partial = checkAnswer(c, { kind: "composite", value: { center: t("(2,-3)"), radius: t("25") } });
    expect(partial.correct).toBe(false);
    expect(partial.score).toBe(0.5);
  });
  it("plot on curve and exact points", () => {
    const plot: AnswerSpec = { kind: "plot", mode: "on-curve", expr: "2x+1", count: 2, grid: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 } };
    expect(checkAnswer(plot, { kind: "plot", value: [{ x: 0, y: 1 }, { x: 1, y: 3 }] }).correct).toBe(true);
    expect(checkAnswer(plot, { kind: "plot", value: [{ x: 0, y: 1 }, { x: 1, y: 2 }] }).correct).toBe(false);
    const pts: AnswerSpec = { kind: "plot", mode: "points", points: [{ x: 1, y: 0 }, { x: 4, y: 1 }], grid: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 } };
    expect(checkAnswer(pts, { kind: "plot", value: [{ x: 4, y: 1 }, { x: 1, y: 0 }] }).correct).toBe(true);
  });
});

describe("distractor-based misconception diagnosis", () => {
  it("tags a known wrong inverse", () => {
    const r = gradeResponse(
      {
        answer: { kind: "expression", expr: "(x-3)/2", variables: ["x"] },
        distractors: [{ value: "(x+3)/2", misconception: "inverse-procedure", feedback: "Undo +3 by subtracting 3." }],
      },
      t("x/2 + 3/2"),
    );
    expect(r.correct).toBe(false);
    expect(r.misconception).toBe("inverse-procedure");
    expect(r.feedback).toMatch(/subtract/);
  });
  it("tags an extraneous solution distractor on sets", () => {
    const r = gradeResponse(
      {
        answer: { kind: "set", values: [4] },
        distractors: [{ value: "4, -1", misconception: "extraneous-solution", feedback: "x = -1 makes the log undefined." }],
      },
      t("-1, 4"),
    );
    expect(r.misconception).toBe("extraneous-solution");
    expect(r.feedback).toMatch(/undefined/);
  });
});
