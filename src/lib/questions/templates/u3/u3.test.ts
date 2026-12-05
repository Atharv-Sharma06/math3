import { describe, expect, it } from "vitest";
import { createRng, hashString } from "@/lib/math/rng";
import { generateQuestion } from "../../registry";
import type { Difficulty } from "../../types";
import { verifyTemplates } from "../../testing";
import { TEMPLATES } from "./index";

describe("Unit 3 question templates", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }
});

/**
 * Formatting lint: every string a student can read (prompt, answer display, hints,
 * solution text and math) must read like a teacher wrote it.
 */
const BAD: { re: RegExp; why: string }[] = [
  { re: /(^|[^0-9A-Za-z.\\{^_])1(?:[a-zA-Z]|\\(?:ln|log|sqrt|cdot))/, why: "coefficient 1 written (1x, 1\\ln)" },
  { re: /(^|[^0-9A-Za-z.\\{^_])0(?:[a-zA-Z]|\\(?:ln|log|sqrt))/, why: "coefficient 0 written (0x)" },
  { re: /\+ -|- -|\+ \+|-\s*\+|\+\s*-(?!\d*\\)/, why: "doubled sign" },
  { re: /[a-df-z]\^\{1\}/, why: "variable exponent 1 written (x^{1})" },
  { re: /\\frac\{-?\d+\}\{1\}/, why: "fraction over 1" },
  { re: /[A-Za-z0-9)}] {2,}[A-Za-z0-9\\(]/, why: "double space" },
  { re: /NaN|undefined|Infinity|\[object|e[+-]\d{2}/, why: "NaN / undefined / scientific-notation leak" },
  { re: /\(\s*\)|\\left\(\s*\\right\)/, why: "empty parentheses" },
  { re: /(^|[^0-9.])-0(?![.\d])/, why: "negative zero" },
  { re: /\bA (8\d*|11|18)-/, why: "'A' before a vowel sound" },
  { re: /divide by \$?1\$?(?![\d.])/i, why: "divide by 1" },
  { re: /\d\.\d{7,}/, why: "unrounded decimal" },
];

describe("Unit 3 formatting lint", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} text reads naturally`, () => {
      const problems: string[] = [];
      for (const d of t.difficulties) {
        const rng = createRng(hashString(`lint|${t.id}|${d}`));
        for (let i = 0; i < 120; i++) {
          const seed = rng.int(1, 1_000_000_000);
          const q = generateQuestion(t.id, d as Difficulty, seed);
          const texts = [q.prompt, q.answerDisplay, ...q.hints, ...q.solution.flatMap((s) => [s.text, s.math ?? ""])];
          if (q.answer.kind === "choice" || q.answer.kind === "multi") texts.push(...q.answer.options.map((o) => o.label));
          for (const text of texts) {
            for (const line of text.split("\n")) {
              if (line.includes("$$") && !(line.trim().startsWith("$$") && line.trim().endsWith("$$"))) {
                problems.push(`d${d} seed ${seed}: display math ($$) shares a line with prose (breaks hydration): ${line.slice(0, 60)}`);
              }
            }
            for (const b of BAD) {
              const m = b.re.exec(text);
              if (m) problems.push(`d${d} seed ${seed}: ${b.why}: …${text.slice(Math.max(0, m.index - 25), m.index + 35)}…`);
            }
          }
        }
      }
      expect([...new Set(problems)].slice(0, 12)).toEqual([]);
    });
  }
});
