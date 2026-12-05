import { describe, expect, it } from "vitest";
import { SKILLS, getLesson } from "@/lib/curriculum";
import { UNIT_IDS } from "@/lib/curriculum/types";
import { DIAGNOSTIC_FOUNDATION_SKILLS, DIAGNOSTIC_KEY_SKILLS, analyzeDiagnostic, buildDiagnostic } from "./diagnostic";
import { scoreExam } from "./score";
import { makeFakeEnv } from "./test-env";
import { verifyExamItems } from "./build";
import type { ExamResponse, ExamSession } from "./types";

const env = makeFakeEnv();

function run(seed: number, wrong: (skillId: string) => boolean) {
  const { config, items } = buildDiagnostic(seed, env);
  const responses: ExamResponse[] = items.map((it) => {
    const q = env.generate(it.templateId, it.difficulty, it.seed);
    const value = q.answer.kind === "numeric" ? String(q.answer.value) : "";
    return { response: { kind: "text", value: wrong(it.skillId) ? "-1" : value }, flagged: false, timeMs: 20_000, visited: true };
  });
  const session: ExamSession = { id: "d", config, items, responses, startedAt: 0, status: "submitted" };
  const result = scoreExam(session, env);
  return { session, result, analysis: analyzeDiagnostic(session, result, env) };
}

describe("diagnostic: skipped questions", () => {
  it("treats unanswered items as not assessed, never as weak", () => {
    const { config, items } = buildDiagnostic(11, env);
    // Answer only the first 5 items correctly; skip the rest.
    const responses: ExamResponse[] = items.map((it, i) => {
      if (i >= 5) return { response: null, flagged: false, timeMs: 0, visited: false };
      const q = env.generate(it.templateId, it.difficulty, it.seed);
      const value = q.answer.kind === "numeric" ? String(q.answer.value) : "";
      return { response: { kind: "text", value }, flagged: false, timeMs: 20_000, visited: true };
    });
    const session: ExamSession = { id: "skip", config, items, responses, startedAt: 0, status: "submitted" };
    const result = scoreExam(session, env);
    const analysis = analyzeDiagnostic(session, result, env);
    const answeredSkills = new Set(items.slice(0, 5).map((it) => it.skillId));
    for (const id of analysis.tested) expect(answeredSkills.has(id), `${id} was estimated without an answer`).toBe(true);
    expect(analysis.gaps).toEqual([]);
    expect(analysis.explanations).toEqual([]);
  });
});

describe("diagnostic", () => {
  it("curated skills exist", () => {
    const ids = new Set(SKILLS.map((s) => s.id));
    for (const id of DIAGNOSTIC_FOUNDATION_SKILLS) expect(ids.has(id)).toBe(true);
    for (const u of UNIT_IDS) for (const id of DIAGNOSTIC_KEY_SKILLS[u]) expect(ids.has(id), id).toBe(true);
  });

  it("builds ~32 deterministic items covering all 8 units and foundations", () => {
    const a = buildDiagnostic(5, env);
    expect(a).toEqual(buildDiagnostic(5, env));
    expect(a.items).toHaveLength(32);
    for (const u of UNIT_IDS) {
      const n = a.items.filter((i) => i.unitId === u).length;
      expect(n).toBeGreaterThanOrEqual(2);
      expect(n).toBeLessThanOrEqual(4);
    }
    expect(a.items.filter((i) => i.unitId === "f").length).toBeGreaterThanOrEqual(4);
    const d = a.items.map((i) => i.difficulty);
    expect(d.filter((x) => x === 2).length).toBeGreaterThan(d.length / 2);
    expect(d.some((x) => x === 1) && d.some((x) => x === 3)).toBe(true);
    expect(verifyExamItems(a.items, env)).toEqual([]);
    expect(a.config.kind).toBe("diagnostic");
    expect(a.config.title).toContain("not affiliated with NCDPI");
    expect(buildDiagnostic(6, env).items).not.toEqual(a.items);
  });

  it("estimates only tested skills and marks the rest untested", () => {
    const { analysis, session } = run(1, () => false);
    expect(Object.keys(analysis.estimates).sort()).toEqual([...new Set(session.items.map((i) => i.skillId))].sort());
    expect(analysis.untested.length).toBe(SKILLS.length - analysis.tested.length);
    for (const v of Object.values(analysis.estimates)) expect(v).toBeGreaterThan(0.5);
    expect(analysis.gaps).toEqual([]);
    expect(analysis.explanations).toEqual([]);
  });

  it("finds prerequisite gaps, lessons, a 14-day schedule and explanations when skills are missed", () => {
    const { analysis, result } = run(2, (id) => id.startsWith("f.") || id.startsWith("u2.") || id === "u1.inverse-algebraic");
    expect(analysis.gaps.length).toBeGreaterThan(0);
    expect(analysis.gaps[0]!.foundation).toBe(true);
    for (const g of analysis.gaps) {
      expect(g.estimate).toBeLessThan(0.5);
      expect(g.blocks.length).toBeGreaterThan(0);
    }
    expect(analysis.recommendedLessonIds.length).toBeGreaterThan(0);
    for (const id of analysis.recommendedLessonIds) expect(getLesson(id)).toBeDefined();
    expect(new Set(analysis.recommendedLessonIds).size).toBe(analysis.recommendedLessonIds.length);
    expect(analysis.schedule).toHaveLength(14);
    expect(analysis.schedule.map((s) => s.day)).toEqual(Array.from({ length: 14 }, (_, i) => i + 1));
    expect(analysis.schedule[0]!.unitId).toBe("f");
    expect(analysis.explanations).toHaveLength(result.total - result.correct);
    for (const ex of analysis.explanations) {
      expect(ex.explanation).toMatch(/^1\./m);
      expect(ex.correctAnswer).toBeTruthy();
    }
  });

  it("schedules a stretch plan when nothing is weak", () => {
    const { analysis } = run(3, () => false);
    expect(analysis.schedule).toHaveLength(14);
  });
});
