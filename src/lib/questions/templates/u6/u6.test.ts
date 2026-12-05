import { describe, expect, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { generateQuestion } from "../../registry";
import type { Difficulty, Question } from "../../types";
import { TEMPLATES } from "./index";

describe("Unit 6 question templates", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }
});

/**
 * Formatting lint: catches the class of display bugs a student would notice
 * ("x - -7", "+ -3", "x^{1}", "1x", "+ 0", "= a = a", "x = no solution",
 * unparenthesised binomials next to a dot) in every prompt, hint, step and answer.
 */
const BAD: [string, RegExp][] = [
  ["double sign (- -)", /- -(?=[\d\\x(])/],
  ["plus-minus (+ -)", /\+ -(?=[\d\\x(])/],
  ["exponent 1", /\^\{1\}|\^1(?![\d])/],
  ["coefficient 1x", /(^|[^0-9a-zA-Z.{])1x/],
  ["coefficient 0x", /(^|[^0-9a-zA-Z.{])0x/],
  ["+ 0 term", /[+-] 0(?![\d.a-zA-Z\\])/],
  // "\\frac{5}{1} = 5" is allowed: it displays a ratio of leading coefficients
  ["fraction over 1", /\\frac\{[^{}]*\}\{1\}(?! = -?\d+$)/],
  ["x = no solution", /x = \\text\{no solution\}/],
  ["double space", /\S {2,}\S/],
  ["binomial next to \\cdot without parentheses", /[+-] \d+\\cdot x/],
  ["NaN / undefined / Infinity", /NaN|undefined|Infinity(?!\\)/],
];

function textsOf(q: Question): string[] {
  const out = [q.prompt, q.answerDisplay, ...q.hints];
  for (const s of q.solution) {
    out.push(String(s.text));
    if (s.math) out.push(s.math);
  }
  return out.filter((s): s is string => typeof s === "string");
}

describe("Unit 6 display lint", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} has no formatting artefacts`, () => {
      const problems: string[] = [];
      for (const d of t.difficulties) {
        for (let seed = 1; seed <= 120; seed++) {
          const q = generateQuestion(t.id, d as Difficulty, seed * 7919);
          for (const text of textsOf(q)) {
            for (const [label, re] of BAD) if (re.test(text)) problems.push(`d${d}/${seed}: ${label}: ${text.slice(0, 120)}`);
          }
          for (const s of q.solution) {
            const parts = (s.math ?? "").split(" = ").map((p) => p.trim());
            for (let i = 1; i < parts.length; i++) {
              if (parts[i] === parts[i - 1]) problems.push(`d${d}/${seed}: repeated "= a = a": ${s.math}`);
            }
          }
        }
      }
      expect(problems.slice(0, 8)).toEqual([]);
    });
  }
});
