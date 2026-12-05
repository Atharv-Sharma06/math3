import { describe, expect, it } from "vitest";
import { createRng, hashString } from "@/lib/math/rng";
import { generateQuestion } from "../../registry";
import type { Difficulty, Question } from "../../types";
import { verifyTemplates } from "../../testing";
import { TEMPLATES } from "./index";

/** Every student-visible string of a question (prompt, hints, solution text and math, shown answer). */
function visibleText(q: Question): string[] {
  const out: string[] = [q.prompt, q.answerDisplay ?? "", ...q.hints];
  for (const s of q.solution) out.push(s.text, s.math ?? "");
  return out;
}

/** Formatting slips a teacher would circle: "1(5)", "+ -3", "- -", "1x", "x^{1}", "0x", "\frac{..}{1}", stray double spaces, unrounded decimals. */
const FORMAT_BUGS: [RegExp, string][] = [
  [/(?:^|[=+\-(,\s])1\(\d/, "coefficient 1 written as 1(...)"],
  [/\+ -/, "'+ -'"],
  [/- -(?!\d*\s*\\)/, "'- -'"],
  [/(?<![0-9a-zA-Z.\\{^_])1[xy](?![a-zA-Z0-9])/, "coefficient 1 written as 1x"],
  [/\^\{1\}(?!\d)/, "exponent {1}"],
  [/(?<![0-9a-zA-Z.\\{^_])0[xy](?![a-zA-Z0-9])/, "0x term"],
  [/\\frac\{[^{}]*\}\{1\}(?!\d)/, "fraction over 1"],
  [/\S {2,}\S/, "double space inside a sentence"],
  [/\d\.\d{6,}/, "unrounded decimal"],
  [/\+ \(\d+\)/, "positive number in needless parentheses"],
];

describe("Unit 5 question templates", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });

    it(`${t.id} reads naturally (no formatting slips)`, () => {
      const rng = createRng(hashString(`${t.id}#format`));
      const problems: string[] = [];
      for (const d of t.difficulties) {
        for (let i = 0; i < 60; i++) {
          const seed = rng.int(1, 2_000_000_000);
          const q = generateQuestion(t.id, d as Difficulty, seed);
          for (const text of visibleText(q)) {
            // solution math pairs "step text  [math]" are separate fields here, so a single spaced run is a real slip
            for (const [re, label] of FORMAT_BUGS) if (re.test(text)) problems.push(`d${d} seed ${seed}: ${label} in "${text.slice(0, 120)}"`);
          }
        }
      }
      expect(problems.slice(0, 5)).toEqual([]);
    });
  }
});
