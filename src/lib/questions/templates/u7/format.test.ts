/**
 * Formatting smells for the Unit 7 templates: the kind of thing a teacher would circle in red even
 * though the mathematics is right ("+ -3", "1x", "x - 0", "x^{1}", "\frac{x}{1}", "1 hours", ...).
 * Every generated prompt, hint, solution step, answer display and option label is scanned.
 */
import { describe, expect, it } from "vitest";
import { createRng } from "@/lib/math/rng";
import { generateQuestion } from "../../registry";
import type { Difficulty, Question } from "../../types";
import { TEMPLATES } from "./index";

const SMELLS: { name: string; re: RegExp; texOnly?: boolean }[] = [
  { name: "plus-minus sign pair (+ -)", re: /\+\s*-/, texOnly: true },
  { name: "double minus (- -)", re: /-\s+-/, texOnly: true },
  { name: "times a bare negative (\\cdot -)", re: /\\cdot\s*-/, texOnly: true },
  { name: "exponent 1", re: /\^\{?1\}?(?![\d.])/, texOnly: true },
  { name: "coefficient 1", re: /(^|[^\d.{_^\\a-zA-Z])1\s*(x|t|\\pi|\\theta|\\sin|\\cos)(?![a-zA-Z])/, texOnly: true },
  { name: "coefficient 0", re: /(^|[^\d.{_^\\a-zA-Z])0\s*(x|t|\\pi|\\theta)(?![a-zA-Z])/, texOnly: true },
  { name: "fraction over 1", re: /\\frac\{[^{}]*\}\{1\}/, texOnly: true },
  { name: "shift by zero (x - 0)", re: /\b[xt]\s*[-+]\s*0(?![\d.])/, texOnly: true },
  { name: "empty parentheses", re: /\(\s*\)/, texOnly: true },
  { name: "singular/plural (1 hours)", re: /(^|[^\d.])1 (hours|minutes|seconds|days|feet|inches)\b/ },
  { name: "double space", re: /\S {2,}\S/ },
];

function texOf(s: string): string[] {
  const out: string[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) out.push((m[1] ?? m[2])!);
  return out;
}

function fields(q: Question): { where: string; text: string; tex: string[] }[] {
  const f: { where: string; text: string; tex: string[] }[] = [];
  const add = (where: string, text: string) => f.push({ where, text, tex: texOf(text) });
  add("prompt", q.prompt);
  add("answerDisplay", `$${q.answerDisplay}$`);
  q.hints.forEach((h, i) => add(`hint ${i + 1}`, h));
  q.solution.forEach((s, i) => {
    add(`solution ${i + 1} text`, s.text);
    if (s.math) add(`solution ${i + 1} math`, `$${s.math}$`);
  });
  if (q.answer.kind === "choice" || q.answer.kind === "multi") q.answer.options.forEach((o) => add(`option ${o.id}`, o.label));
  return f;
}

describe("Unit 7 formatting", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} reads naturally`, () => {
      const problems = new Set<string>();
      for (const d of t.difficulties) {
        const rng = createRng(0x7007 + d);
        for (let i = 0; i < 80; i++) {
          const q = generateQuestion(t.id, d as Difficulty, rng.int(1, 1_000_000_000));
          for (const { where, text, tex } of fields(q)) {
            for (const sm of SMELLS) {
              const hit = sm.texOnly ? tex.some((x) => sm.re.test(x)) : sm.re.test(text);
              if (hit) problems.add(`d${d} ${where}: ${sm.name}: ${text.slice(0, 160)}`);
            }
          }
        }
      }
      expect([...problems].slice(0, 8), "formatting smells").toEqual([]);
    });
  }
});
