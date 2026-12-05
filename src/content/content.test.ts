/**
 * Content integrity. Run for one unit with:  CONTENT_UNIT=u3 npx vitest run src/content
 * Without CONTENT_UNIT it checks every unit (and requires every lesson to exist).
 */
import katex from "katex";
import { describe, expect, it } from "vitest";
import { LESSONS, SKILLS, UNITS, getLesson, getSkill } from "@/lib/curriculum";
import { VISUALS } from "@/lib/content/visuals";
import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import { getTemplate } from "@/lib/questions/registry";
import { checkAnswer } from "@/lib/questions/validate/validate";
import { canonicalResponse } from "@/lib/questions/testing";
import { LESSON_CONTENT } from "./lessons";
import { FORMULAS } from "./formulas";
import { BUILTIN_CARDS } from "./flashcards";

const ONLY = process.env.CONTENT_UNIT;
const inScope = (unitId: string) => !ONLY || ONLY === unitId;

function tex(s: string, where: string) {
  try {
    katex.renderToString(s, { throwOnError: true, strict: "ignore" });
  } catch (e) {
    throw new Error(`Invalid LaTeX in ${where}: ${s}\n${(e as Error).message}`);
  }
}

function rich(s: string | undefined, where: string) {
  expect(s, `${where} missing`).toBeTruthy();
  const text = s!;
  for (const bad of ["NaN", "undefined", "[object Object]", "TODO", "Lorem"]) expect(text.includes(bad), `${where} contains ${bad}`).toBe(false);
  const clean = text.replace(/\\\$/g, "");
  expect((clean.match(/\$/g) ?? []).length % 2, `${where}: unbalanced $`).toBe(0);
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean))) tex((m[1] ?? m[2])!, where);
}

describe("lesson content", () => {
  const lessons = LESSONS.filter((l) => inScope(l.unitId));

  it("every lesson in scope has content", () => {
    const missing = lessons.filter((l) => !LESSON_CONTENT.some((c) => c.lessonId === l.id)).map((l) => l.id);
    expect(missing, `missing lesson content`).toEqual([]);
  });

  for (const c of LESSON_CONTENT) {
    const lesson = getLesson(c.lessonId);
    if (lesson && !inScope(lesson.unitId)) continue;
    it(`${c.lessonId} is complete and valid`, () => {
      expect(lesson, `unknown lesson ${c.lessonId}`).toBeDefined();
      const w = c.lessonId;
      expect(c.objectives.length, `${w} objectives`).toBeGreaterThanOrEqual(3);
      rich(c.intuition, `${w} intuition`);
      expect(c.vocabulary.length, `${w} vocabulary`).toBeGreaterThanOrEqual(lesson!.kind === "review" ? 0 : 2);
      c.vocabulary.forEach((v, i) => rich(v.definition, `${w} vocab ${i}`));
      expect(c.sections.length, `${w} sections`).toBeGreaterThanOrEqual(lesson!.kind === "review" ? 2 : 3);
      const sectionIds = new Set(c.sections.map((s) => s.id));
      expect(sectionIds.size, `${w} duplicate section ids`).toBe(c.sections.length);
      c.sections.forEach((s, i) => {
        rich(s.body, `${w} section ${i}`);
        if (s.callout) rich(s.callout.text, `${w} section ${i} callout`);
        if (s.visual && s.visual.kind !== "diagram") expect(VISUALS[s.visual.kind], `${w}: unknown visual ${s.visual.kind}`).toBeDefined();
        if (s.visual?.caption) rich(s.visual.caption, `${w} section ${i} caption`);
      });
      expect(c.sections.some((s) => s.visual), `${w} needs at least one visual`).toBe(true);
      expect(c.examples.length, `${w} needs >= 3 worked examples`).toBeGreaterThanOrEqual(3);
      const diffs = c.examples.map((e) => e.difficulty);
      expect(Math.max(...diffs) > Math.min(...diffs), `${w}: examples must increase in difficulty`).toBe(true);
      c.examples.forEach((e, i) => {
        rich(e.problem, `${w} example ${i} problem`);
        rich(e.answer, `${w} example ${i} answer`);
        expect(e.steps.length, `${w} example ${i} steps`).toBeGreaterThanOrEqual(2);
        e.steps.forEach((s, j) => {
          rich(s.text, `${w} example ${i} step ${j}`);
          if (s.math) tex(s.math, `${w} example ${i} step ${j} math`);
        });
      });
      expect(c.checkpoints.length, `${w} checkpoints`).toBeGreaterThanOrEqual(2);
      for (const cp of c.checkpoints) {
        expect(sectionIds.has(cp.afterSection), `${w}: checkpoint ${cp.id} afterSection ${cp.afterSection}`).toBe(true);
        if ("templateId" in cp.question) {
          expect(getTemplate(cp.question.templateId), `${w}: unknown template ${cp.question.templateId}`).toBeDefined();
        } else {
          const q = cp.question;
          rich(q.prompt, `${w} checkpoint ${cp.id}`);
          tex(q.answerDisplay, `${w} checkpoint ${cp.id} answerDisplay`);
          expect(q.hints.length).toBeGreaterThanOrEqual(1);
          q.hints.forEach((h, i) => rich(h, `${w} checkpoint ${cp.id} hint ${i}`));
          expect(q.solution.length).toBeGreaterThanOrEqual(1);
          const r = checkAnswer(q.answer, canonicalResponse(q.answer));
          expect(r.correct, `${w}: checkpoint ${cp.id} canonical answer rejected`).toBe(true);
          for (const d of q.distractors ?? []) {
            if (["choice", "multi", "match", "composite"].includes(q.answer.kind)) continue;
            expect(checkAnswer(q.answer, { kind: "text", value: d.value }).correct, `${w}: checkpoint distractor accepted`).toBe(false);
          }
        }
      }
      expect(c.misconceptions.length, `${w} misconceptions`).toBeGreaterThanOrEqual(2);
      c.misconceptions.forEach((m, i) => {
        rich(m.mistake, `${w} misconception ${i}`);
        rich(m.why, `${w} misconception ${i} why`);
        rich(m.fix, `${w} misconception ${i} fix`);
        if (m.id) expect(MISCONCEPTIONS[m.id]).toBeDefined();
      });
      expect(c.practice.templateIds.length, `${w} practice templates`).toBeGreaterThanOrEqual(1);
      for (const t of [...c.practice.templateIds, ...c.mastery.templateIds]) expect(getTemplate(t), `${w}: unknown template ${t}`).toBeDefined();
      expect(c.mastery.count).toBeGreaterThanOrEqual(3);
      expect(c.mastery.templateIds.length).toBeGreaterThanOrEqual(1);
      for (const f of c.formulaIds) expect(FORMULAS.some((x) => x.id === f), `${w}: unknown formula ${f}`).toBe(true);
      if (c.teacherNotes) rich(c.teacherNotes, `${w} teacherNotes`);
      c.supplemental?.forEach((s, i) => rich(s.body, `${w} supplemental ${i}`));
      c.corrections?.forEach((s, i) => {
        rich(s.issue, `${w} correction ${i}`);
        rich(s.correction, `${w} correction ${i} fix`);
      });
      // Practice must cover the lesson's skills where templates exist.
      const practiced = new Set(c.practice.templateIds.map((t) => getTemplate(t)?.skillId));
      const lessonSkills = lesson!.skillIds.filter((s) => getSkill(s));
      expect(lessonSkills.some((s) => practiced.has(s)), `${w}: practice doesn't touch any lesson skill`).toBe(true);
    });
  }
});

describe("formula library", () => {
  const formulas = FORMULAS.filter((f) => inScope(f.unitId));
  it("ids are unique", () => {
    expect(new Set(FORMULAS.map((f) => f.id)).size).toBe(FORMULAS.length);
  });
  for (const f of formulas) {
    it(`${f.id} is complete`, () => {
      tex(f.latex, `${f.id} latex`);
      expect(f.variables.length, `${f.id} variables`).toBeGreaterThanOrEqual(1);
      f.variables.forEach((v) => tex(v.symbol, `${f.id} variable symbol`));
      rich(f.whenToUse, `${f.id} whenToUse`);
      rich(f.example.problem, `${f.id} example`);
      rich(f.example.solution, `${f.id} example solution`);
      expect(f.mistakes.length, `${f.id} mistakes`).toBeGreaterThanOrEqual(1);
      f.mistakes.forEach((m) => rich(m, `${f.id} mistake`));
      for (const r of f.related) expect(FORMULAS.some((x) => x.id === r), `${f.id}: unknown related ${r}`).toBe(true);
      for (const s of f.skillIds) expect(getSkill(s), `${f.id}: unknown skill ${s}`).toBeDefined();
    });
  }
});

describe("flashcards", () => {
  it("ids are unique", () => {
    expect(new Set(BUILTIN_CARDS.map((c) => c.id)).size).toBe(BUILTIN_CARDS.length);
  });
  for (const c of BUILTIN_CARDS.filter((c) => inScope(c.unitId))) {
    it(`${c.id} is valid`, () => {
      rich(c.front, `${c.id} front`);
      rich(c.back, `${c.id} back`);
      if (c.why) rich(c.why, `${c.id} why`);
      for (const s of c.skillIds) expect(getSkill(s), `${c.id}: unknown skill ${s}`).toBeDefined();
    });
  }
});

describe("coverage", () => {
  it("units and skills exist", () => {
    expect(UNITS.length).toBe(8);
    expect(SKILLS.length).toBeGreaterThan(100);
  });
});
