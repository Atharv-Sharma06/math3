/**
 * Text / diagram lint shared by the unit 4 test files. It catches the class of
 * formatting and drawing slips that a mathematics teacher would circle in red:
 * "x - -1", "+ -", "1x", "x^{1}", asterisks in prose, a distractor like
 * "sqrt(1)", and circles that run off their graph window.
 */
import { expect } from "vitest";
import { createRng, hashString } from "@/lib/math/rng";
import { evaluate, parseExpression } from "../../validate/parse";
import { generateQuestion } from "../../registry";
import type { Difficulty, Question, QuestionTemplate } from "../../types";

const BAD_PATTERNS: [RegExp, string][] = [
  [/[+-]\s+-\s?\d/, 'a doubled sign such as "- -3" or "+ -3"'],
  [/\(x\s*[-+]\s*-/, 'a doubled sign inside "(x - -3)"'],
  [/(?<![0-9.\\{a-zA-Z^_])1[xyzs](?![a-zA-Z])/, 'a coefficient of 1 such as "1x"'],
  [/(?<![0-9.])0[xyz](?![a-zA-Z])/, 'a zero coefficient such as "0x"'],
  [/\^\{1\}|\^1(?![0-9])/, 'an exponent of 1 such as "x^{1}"'],
  [/\\frac\{[^}]*\}\{1\}/, 'a fraction over 1 such as "\\frac{x}{1}"'],
  [/sqrt\(1\)|\\sqrt\{1\}/, "a square root of 1"],
  [/,\s*,|\(\s*,|,\s*\)/, "a stray comma"],
];

/** Strip $...$ math so prose can be checked separately. */
function prose(s: string): string {
  return s.replace(/\\\$/g, "USD").replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, "M");
}

function strings(q: Question): { where: string; text: string; isProse: boolean }[] {
  const out: { where: string; text: string; isProse: boolean }[] = [];
  const add = (where: string, text: string | undefined, isProse = true) => {
    if (text) out.push({ where, text, isProse });
  };
  add("prompt", q.prompt);
  add("answerDisplay", q.answerDisplay, false);
  q.hints.forEach((h, i) => add(`hint ${i + 1}`, h));
  q.solution.forEach((s, i) => {
    add(`solution ${i + 1}`, s.text);
    add(`solution ${i + 1} math`, s.math, false);
  });
  for (const d of q.distractors ?? []) {
    add("distractor value", d.value, false);
    add("distractor feedback", d.feedback);
  }
  if (q.answer.kind === "choice" || q.answer.kind === "multi") {
    for (const o of q.answer.options) {
      add("option", o.label, false);
      add("option feedback", o.feedback);
    }
  }
  const d = q.diagram;
  if (d?.type === "geometry") for (const e of d.elements) if (e.kind === "label") add("diagram label", e.text, false);
  if (d?.type === "solid") for (const v of Object.values(d.labels ?? {})) add("diagram label", String(v), false);
  return out;
}

function checkGraphWindow(q: Question, where: string) {
  const d = q.diagram;
  if (!d || d.type !== "graph") return;
  const [x0, x1] = d.x;
  const [y0, y1] = d.y;
  for (const c of d.curves ?? []) {
    if (c.kind !== "parametric") continue;
    const fx = parseExpression(c.x, ["t"]);
    const fy = parseExpression(c.y, ["t"]);
    for (let i = 0; i <= 64; i++) {
      const t = c.t[0] + ((c.t[1] - c.t[0]) * i) / 64;
      const px = Number(evaluate(fx, { t }));
      const py = Number(evaluate(fy, { t }));
      expect(px >= x0 - 1e-6 && px <= x1 + 1e-6 && py >= y0 - 1e-6 && py <= y1 + 1e-6, `${where}: curve leaves the graph window at (${px}, ${py})`).toBe(true);
    }
  }
  for (const p of d.points ?? []) expect(p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1, `${where}: point (${p.x}, ${p.y}) is off the graph`).toBe(true);
  for (const v of d.vlines ?? []) expect(v.x >= x0 && v.x <= x1, `${where}: vertical line x=${v.x} is off the graph`).toBe(true);
  for (const h of d.hlines ?? []) expect(h.y >= y0 && h.y <= y1, `${where}: horizontal line y=${h.y} is off the graph`).toBe(true);
}

export function lintTemplates(templates: readonly QuestionTemplate[], seeds = 80) {
  for (const t of templates) {
    for (const d of t.difficulties) {
      const rng = createRng(hashString(`lint|${t.id}|${d}`));
      for (let i = 0; i < seeds; i++) {
        const seed = rng.int(1, 2_000_000_000);
        const where = `${t.id} d${d} seed ${seed}`;
        const q = generateQuestion(t.id, d as Difficulty, seed);
        for (const s of strings(q)) {
          for (const [re, label] of BAD_PATTERNS) {
            expect(re.test(s.text), `${where}: ${s.where} contains ${label}: ${s.text}`).toBe(false);
          }
          if (s.isProse) {
            const p = prose(s.text);
            expect(/\*/.test(s.text.replace(/\\\*/g, "")), `${where}: ${s.where} shows a raw "*": ${s.text}`).toBe(false);
            expect(/\S {2,}\S/.test(p), `${where}: ${s.where} has a double space: ${s.text}`).toBe(false);
          } else if (s.where === "diagram label") {
            expect(/\*/.test(s.text), `${where}: diagram label shows a raw "*": ${s.text}`).toBe(false);
          }
        }
        checkGraphWindow(q, where);
      }
    }
  }
}
