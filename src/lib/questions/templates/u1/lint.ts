/**
 * Text-quality lint shared by the Unit 1 template tests. It scans every learner-facing
 * string a question produces (prompt, hints, solution steps, choices, feedback) for the
 * formatting defects a reviewing teacher would flag: a coefficient glued to a value
 * ("-34"), "+ -", "x^{1}", "(x - 0)", "-1\sqrt", "\frac{x}{1}", wrong "a"/"an", doubled spaces.
 */
import { createRng, hashString } from "@/lib/math/rng";
import { generateQuestion } from "../../registry";
import type { Difficulty, Question, QuestionTemplate } from "../../types";

interface Rule {
  name: string;
  /** Applied to TeX segments (text between $ ... $). */
  tex?: RegExp;
  /** Applied to the plain string as a whole. */
  text?: RegExp;
}

const RULES: Rule[] = [
  { name: "double sign (+ - / - -)", tex: /(?:\+|-) -(?=[\dA-Za-z\\])/ },
  { name: "exponent of 1 (x^{1})", tex: /\^\{1\}(?!\d)/ },
  { name: "shift by zero ((x - 0))", tex: /\((?:x|t|y|u) [-+] 0\)/ },
  { name: "coefficient 1 written out (1x, 1y, 1\\sqrt)", tex: /(?:^|[^\d.\\{^_A-Za-z}])-?1(?:[a-z](?![a-z])|\\sqrt|\\left\(\\?[a-z])/ },
  { name: "fraction over 1 (\\frac{a}{1}) outside a slope listing", tex: /\\frac\{[^{}]*\}\{1\}(?!\s*=)/ },
  { name: "bare \\cdot before a fraction", tex: /\\cdot\\frac/ },
  { name: "a/an: 'a 8', 'a 11', 'a 18'", text: /\ba (?:8|11|18)(?![\d,.])/ },
  { name: "doubled space in prose", text: /[A-Za-z.,;:]  +[A-Za-z]/ },
  { name: "dangling operator before closing $", tex: /[+\-=,]\s*$/ },
];

function segments(s: string): string[] {
  const out: string[] = [];
  const cleaned = s.replace(/\\\$/g, "");
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(cleaned))) out.push((m[1] ?? m[2])!);
  return out;
}

/** Every learner-facing string of a question, paired with whether it is raw TeX. */
function strings(q: Question): { s: string; tex: boolean }[] {
  const out: { s: string; tex: boolean }[] = [{ s: q.prompt, tex: false }, { s: q.answerDisplay, tex: true }];
  q.hints.forEach((h) => out.push({ s: h, tex: false }));
  q.solution.forEach((st) => {
    out.push({ s: st.text, tex: false });
    if (st.math) out.push({ s: st.math, tex: true });
  });
  if (q.diagram?.caption) out.push({ s: q.diagram.caption, tex: false });
  if (q.answer.kind === "choice" || q.answer.kind === "multi") q.answer.options.forEach((o) => out.push({ s: o.label, tex: false }));
  for (const d of q.distractors ?? []) out.push({ s: d.feedback, tex: false });
  return out;
}

/** Returns a list of human-readable problems (empty when the text reads cleanly). */
export function lintQuestionText(q: Question): string[] {
  const problems: string[] = [];
  for (const { s, tex } of strings(q)) {
    const segs = tex ? [s] : segments(s);
    for (const r of RULES) {
      if (r.tex) for (const seg of segs) if (r.tex.test(seg)) problems.push(`${r.name}: ${seg}`);
      if (r.text && !tex && r.text.test(s)) problems.push(`${r.name}: ${s}`);
    }
  }
  return problems;
}

/** Generate many questions per level of a template and collect every lint problem. */
export function lintTemplate(t: QuestionTemplate, seeds = 60): string[] {
  const out: string[] = [];
  for (const d of t.difficulties) {
    const rng = createRng(hashString(`lint:${t.id}`));
    for (let i = 0; i < seeds; i++) {
      const seed = rng.int(1, 2_000_000_000);
      for (const p of lintQuestionText(generateQuestion(t.id, d as Difficulty, seed))) out.push(`${t.id} d${d} seed ${seed}: ${p}`);
    }
  }
  return out;
}
