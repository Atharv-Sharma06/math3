/**
 * Shared verification harness for question templates (used by every
 * templates/<unit>/*.test.ts). For each template × supported difficulty ×
 * many seeds it checks that the generated question is internally consistent.
 */
import katex from "katex";
import { expect } from "vitest";
import { createRng, hashString } from "@/lib/math/rng";
import { getSkill } from "@/lib/curriculum";
import { MISCONCEPTIONS } from "./misconceptions";
import { checkAnswer } from "./validate/validate";
import { parseExpression } from "./validate/parse";
import type { AnswerSpec, Difficulty, Diagram, Question, QuestionTemplate, Response } from "./types";
import { generateQuestion } from "./registry";

/** The response a student would give if they typed the canonical answer. */
export function canonicalResponse(spec: AnswerSpec): Response {
  switch (spec.kind) {
    case "numeric":
      return { kind: "text", value: spec.exact ?? String(spec.value) };
    case "expression":
      return { kind: "text", value: spec.expr };
    case "equation":
      return { kind: "text", value: `${spec.lhs} = ${spec.rhs}` };
    case "set": {
      if (spec.values.length === 0) return { kind: "text", value: "no solution" };
      const vals = spec.exact ?? spec.values.map((v) => (typeof v === "number" ? String(v) : `${v.re} + ${v.im}i`));
      return { kind: "text", value: vals.join(", ") };
    }
    case "interval": {
      if (spec.parts.length === 0) return { kind: "text", value: "no solution" };
      const f = (v: number) => (v === Infinity ? "inf" : v === -Infinity ? "-inf" : String(v));
      return {
        kind: "text",
        value: spec.parts
          .map((p) =>
            p.lo === p.hi ? `[${f(p.lo)}, ${f(p.hi)}]` : `${p.loClosed ? "[" : "("}${f(p.lo)}, ${f(p.hi)}${p.hiClosed ? "]" : ")"}`,
          )
          .join(" U "),
      };
    }
    case "point":
      return { kind: "text", value: `(${spec.x}, ${spec.y})` };
    case "points":
      return { kind: "text", value: spec.points.map((p) => `(${p.x}, ${p.y})`).join(", ") };
    case "choice":
      return { kind: "choice", value: spec.correct };
    case "multi":
      return { kind: "multi", value: spec.correct };
    case "match":
      return { kind: "match", value: spec.pairs };
    case "plot":
      if (spec.mode === "points") return { kind: "plot", value: spec.points ?? [] };
      return { kind: "plot", value: [] };
    case "text":
      return { kind: "text", value: spec.accept[0] ?? "" };
    case "composite":
      return { kind: "composite", value: Object.fromEntries(spec.parts.map((p) => [p.id, canonicalResponse(p.answer)])) };
  }
}

function texSegments(s: string): string[] {
  const out: string[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m: RegExpExecArray | null;
  const cleaned = s.replace(/\\\$/g, "");
  while ((m = re.exec(cleaned))) out.push((m[1] ?? m[2])!);
  return out;
}

function checkTex(tex: string, where: string) {
  try {
    katex.renderToString(tex, { throwOnError: true, strict: "ignore" });
  } catch (e) {
    throw new Error(`Invalid LaTeX in ${where}: ${tex}\n${(e as Error).message}`);
  }
}

function checkRich(text: string, where: string) {
  expect(text, `${where} is empty`).toBeTruthy();
  for (const bad of ["NaN", "undefined", "Infinity", "[object Object]", "null"]) {
    expect(text.includes(bad), `${where} contains "${bad}": ${text}`).toBe(false);
  }
  const dollars = (text.replace(/\\\$/g, "").match(/\$/g) ?? []).length;
  expect(dollars % 2, `${where} has unbalanced $ delimiters: ${text}`).toBe(0);
  for (const seg of texSegments(text)) checkTex(seg, where);
}

function diagramExprs(d: Diagram): string[] {
  if (d.type !== "graph") return [];
  const out: string[] = [];
  for (const c of d.curves ?? []) {
    if (c.kind === "fn") out.push(c.expr);
    if (c.kind === "piecewise") out.push(...c.pieces.map((p) => p.expr));
  }
  return out;
}

export interface HarnessOptions {
  seeds?: number;
  /** Minimum distinct prompts over `seeds` seeds for each difficulty (variety check). */
  minDistinct?: number;
}

export function checkQuestion(q: Question, where: string) {
  expect(getSkill(q.skillId), `${where}: unknown skill ${q.skillId}`).toBeDefined();
  checkRich(q.prompt, `${where} prompt`);
  expect(q.answerDisplay, `${where} answerDisplay`).toBeTruthy();
  checkTex(q.answerDisplay, `${where} answerDisplay`);
  expect(q.hints.length, `${where} needs >= 2 hints`).toBeGreaterThanOrEqual(2);
  q.hints.forEach((h, i) => checkRich(h, `${where} hint ${i}`));
  expect(q.solution.length, `${where} needs >= 2 solution steps`).toBeGreaterThanOrEqual(2);
  q.solution.forEach((s, i) => {
    checkRich(s.text, `${where} solution ${i}`);
    if (s.math) checkTex(s.math, `${where} solution ${i} math`);
  });
  for (const m of q.misconceptions ?? []) expect(MISCONCEPTIONS[m], `${where}: unknown misconception ${m}`).toBeDefined();

  // The canonical answer must be accepted by the validator.
  const res = checkAnswer(q.answer, canonicalResponse(q.answer));
  if (q.answer.kind !== "plot" || q.answer.mode === "points") {
    expect(res.correct, `${where}: canonical answer rejected (${JSON.stringify(res)}) spec=${JSON.stringify(q.answer)}`).toBe(true);
  }
  // Choice integrity.
  if (q.answer.kind === "choice" || q.answer.kind === "multi") {
    const ids = q.answer.options.map((o) => o.id);
    expect(new Set(ids).size, `${where}: duplicate option ids`).toBe(ids.length);
    const labels = q.answer.options.map((o) => o.label.trim());
    expect(new Set(labels).size, `${where}: duplicate option labels ${labels.join(" | ")}`).toBe(labels.length);
    const correct = q.answer.kind === "choice" ? [q.answer.correct] : q.answer.correct;
    for (const c of correct) expect(ids, `${where}: correct id missing`).toContain(c);
    q.answer.options.forEach((o, i) => checkRich(o.label, `${where} option ${i}`));
    for (const o of q.answer.options) if (o.misconception) expect(MISCONCEPTIONS[o.misconception]).toBeDefined();
  }
  if (q.answer.kind === "composite") {
    for (const p of q.answer.parts) {
      checkRich(p.label, `${where} part ${p.id} label`);
      const r = checkAnswer(p.answer, canonicalResponse(p.answer));
      expect(r.correct, `${where}: part ${p.id} canonical rejected`).toBe(true);
    }
  }
  // Distractors must be WRONG.
  for (const d of q.distractors ?? []) {
    expect(MISCONCEPTIONS[d.misconception], `${where}: unknown misconception ${d.misconception}`).toBeDefined();
    checkRich(d.feedback, `${where} distractor feedback`);
    if (q.answer.kind === "choice" || q.answer.kind === "multi" || q.answer.kind === "match" || q.answer.kind === "composite") continue;
    const r = checkAnswer(q.answer, { kind: "text", value: d.value });
    expect(r.correct, `${where}: distractor "${d.value}" is accepted as correct`).toBe(false);
  }
  if (q.diagram) {
    if (q.diagram.caption) checkRich(q.diagram.caption, `${where} caption`);
    for (const e of diagramExprs(q.diagram)) {
      expect(() => parseExpression(e, ["x"]), `${where}: diagram expr "${e}" does not parse`).not.toThrow();
    }
  }
}

/** Run the full harness on a list of templates. Call inside a vitest `it`. */
export function verifyTemplates(templates: readonly QuestionTemplate[], opts: HarnessOptions = {}) {
  const seeds = opts.seeds ?? 120;
  for (const t of templates) {
    expect(t.id.startsWith(t.skillId + "."), `${t.id} must start with its skill id ${t.skillId}.`).toBe(true);
    expect(t.difficulties.length, `${t.id} difficulties`).toBeGreaterThan(0);
    for (const d of t.difficulties) {
      const prompts = new Set<string>();
      const rng = createRng(hashString(t.id));
      for (let i = 0; i < seeds; i++) {
        const seed = rng.int(1, 2_000_000_000);
        const where = `${t.id} d${d} seed ${seed}`;
        let q: Question;
        try {
          q = generateQuestion(t.id, d as Difficulty, seed);
        } catch (e) {
          throw new Error(`${where}: generate() threw ${(e as Error).stack}`);
        }
        expect(q.difficulty).toBe(d);
        checkQuestion(q, where);
        if (t.verify) {
          const problems = t.verify(q);
          expect(problems, `${where}: verify() problems ${problems.join("; ")}`).toEqual([]);
        }
        // Determinism
        if (i < 5) expect(JSON.stringify(generateQuestion(t.id, d as Difficulty, seed))).toBe(JSON.stringify(q));
        prompts.add(q.prompt + JSON.stringify(q.diagram ?? null));
      }
      const minDistinct = opts.minDistinct ?? Math.min(8, seeds);
      expect(prompts.size, `${t.id} d${d}: only ${prompts.size} distinct questions in ${seeds} seeds`).toBeGreaterThanOrEqual(minDistinct);
    }
  }
}
