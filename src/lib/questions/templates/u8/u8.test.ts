import { describe, expect, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { generateQuestion } from "../../registry";
import type { AnswerSpec, Difficulty } from "../../types";
import { TEMPLATES } from "./index";

describe("Unit 8 question templates", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }
});

function answerStrings(a: AnswerSpec): string[] {
  switch (a.kind) {
    case "choice":
    case "multi":
      return a.options.map((o) => o.label);
    case "match":
      return [...a.left.map((l) => l.label), ...a.right.map((r) => r.label)];
    case "composite":
      return a.parts.flatMap((p) => [p.label, ...answerStrings(p.answer)]);
    default:
      return [];
  }
}

/** Phrasing and formatting slips that a student would notice, checked across many seeds. */
const BAD_TEXT: [RegExp, string][] = [
  [/\ball all\b/i, "doubled word 'all all'"],
  [/\b(?!causes\b)(\w+) \1\b(?! of)/i, "doubled word"],
  [/ {2,}/, "double space"],
  [/\+ -|- -|\+-|--/, "sign clash like '+ -' or '- -'"],
  [/\^\{1\}|\^1(?!\d)/, "exponent of 1"],
  [/(^|[^\d.a-z$\\])1x\b|\b0x\b/, "1x or 0x"],
  [/\b1 (percentage points|numbers|members|voters)\b/, "singular/plural mismatch"],
  [/\b(a|an|each) (person|member|voter|nurse|student|customer|resident|household|employee) (favor|support|prefer|own|ride|recycle|work|usually)\b/, "verb disagrees with singular subject"],
  [/\b(bean counter|brightwater|piedmont|hillcrest|granville|riverton|summit fitness|maple grove)\b/, "lowercased proper noun"],
  [/\b\w+ is compared\b/, "singular verb after plural quantity"],
  [/\b(freshmen|sophomores|juniors|seniors|basic|standard|premium) (students|members|employees|voters)\b.*should be in the sample/, "group name awkwardly used as adjective"],
  [/undefined|NaN|\[object/, "unformatted value"],
];

describe("Unit 8 prompt and solution wording", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} has no formatting or grammar slips`, () => {
      const problems = new Set<string>();
      for (const d of t.difficulties) {
        for (let seed = 1; seed <= 60; seed++) {
          const q = generateQuestion(t.id, d as Difficulty, seed * 7919 + d);
          const chunks = [q.prompt, ...q.hints, ...q.solution.map((s) => s.text), ...answerStrings(q.answer)];
          for (const text of chunks) {
            // LaTeX is checked separately; prose checks ignore math spans
            const prose = text.replace(/\$[^$]*\$/g, "M");
            for (const [re, why] of BAD_TEXT) if (re.test(prose)) problems.add(`d${d}: ${why}: ${prose.slice(0, 140)}`);
          }
        }
      }
      expect([...problems].slice(0, 5)).toEqual([]);
    });
  }
});
