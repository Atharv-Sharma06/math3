import { describe, expect, it } from "vitest";
import { createRng, hashString } from "@/lib/math/rng";
import { generateQuestion } from "../../registry";
import type { Difficulty, Question } from "../../types";
import { FROM_U2 } from "../f/from-u2";
import { TEMPLATES } from "./index";

/**
 * Text-quality lint for everything a student reads in Unit 2 (and the foundation
 * templates it owns): catches the typographic bugs that numeric verify() cannot,
 * such as "x^{1}", "+ -3", "(x - -4)", "1x", "\frac{x}{1}", "1 inches".
 */
const BAD: { name: string; re: RegExp }[] = [
  { name: "double sign (+ - / - -)", re: /(\+|-)\s+-(?!\\infty)/ },
  { name: "plus then minus (- +)", re: /-\s+\+(?!\s*\\infty)/ },
  { name: "exponent 1 (x^{1})", re: /x\^\{1\}(?!\d)/ },
  { name: "exponent 0 (x^{0})", re: /x\^\{0\}/ },
  { name: "unit coefficient 1x", re: /(?<![\d.\w{^_])1[xyuk](?![a-z\d])/ },
  { name: "zero coefficient 0x", re: /(?<![\d.\w{^_])0[xyuk](?![a-z\d])/ },
  { name: "fraction over 1", re: /\\[dt]?frac\{[^{}]*\}\{1\}/ },
  { name: "multiplication by a bare negative (\\cdot -)", re: /\\cdot\s*-/ },
  { name: "singular unit with plural (1 inches)", re: /(?:^|\s)1\s+(inches|feet|meters|centimeters|units)\b|\$1\$\s+(inches|feet|meters|centimeters|units)\b/ },
  { name: "NaN / undefined / Infinity token", re: /NaN|undefined|Infinity(?!\b\s*\))/ },
  { name: "empty parentheses", re: /\(\s*\)/ },
  { name: "doubled word", re: /\b(degree degree|the the|of of)\b/i },
  { name: "x - -c", re: /\(x - -/ },
];

function strings(q: Question): { where: string; s: string }[] {
  const out: { where: string; s: string }[] = [
    { where: "prompt", s: q.prompt },
    { where: "answerDisplay", s: q.answerDisplay },
    ...q.hints.map((h, i) => ({ where: `hint ${i + 1}`, s: h })),
    ...q.solution.flatMap((st, i) => [{ where: `solution ${i + 1} text`, s: st.text }, ...(st.math ? [{ where: `solution ${i + 1} math`, s: st.math }] : [])]),
  ];
  if (q.diagram?.type === "table") for (const row of q.diagram.rows) row.forEach((c) => out.push({ where: "table cell", s: String(c) }));
  if (q.answer.kind === "choice" || q.answer.kind === "multi") q.answer.options.forEach((o) => out.push({ where: `option ${o.id}`, s: o.label }));
  return out;
}

/** Math segments of a string (inside $...$ / $$...$$); a whole string when it is already pure math. */
function mathSegments(s: string): string[] {
  const segs = [...s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map((m) => (m[1] ?? m[2])!);
  return segs;
}

describe("Unit 2 text quality lint", () => {
  for (const t of [...TEMPLATES, ...FROM_U2]) {
    it(`${t.id} has no typographic defects`, () => {
      const problems: string[] = [];
      for (const d of t.difficulties) {
        const rng = createRng(hashString(`lint|${t.id}|${d}`));
        for (let i = 0; i < 120; i++) {
          const seed = rng.int(1, 2_000_000_000);
          const q = generateQuestion(t.id, d as Difficulty, seed);
          for (const { where, s } of strings(q)) {
            // Odd dollar count means unbalanced math delimiters (ignore escaped \$ ).
            const dollars = (s.replace(/\\\$/g, "").match(/\$/g) ?? []).length;
            if (dollars % 2 !== 0) problems.push(`d${d} seed ${seed} ${where}: unbalanced $ in "${s.slice(0, 120)}"`);
            const targets = [s, ...mathSegments(s)];
            for (const { name, re } of BAD) {
              if (targets.some((x) => re.test(x))) problems.push(`d${d} seed ${seed} ${where}: ${name} in "${s.slice(0, 160)}"`);
            }
            for (const seg of mathSegments(s)) {
              if (/\S {2,}\S/.test(seg.trim())) problems.push(`d${d} seed ${seed} ${where}: double space inside math "${seg.slice(0, 100)}"`);
            }
          }
        }
      }
      expect(problems.slice(0, 8), `${problems.length} typographic problems`).toEqual([]);
    });
  }
});
