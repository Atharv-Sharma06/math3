import { describe, expect, it } from "vitest";
import { LESSONS, LESSON_ORDER, getSkill } from "@/lib/curriculum";
import type { MistakeEntry } from "@/lib/store/types";
import { dailyPlan, recommendNext, weakPrerequisite } from "./recommend";
import { computeAllMastery } from "./model";
import { DAY, NOW, miss, ok, series, stateWith } from "./testkit";

const run = (attempts: ReturnType<typeof series>, patch = {}) => {
  const state = stateWith(attempts, patch);
  const masteries = computeAllMastery(state.attempts, NOW);
  return { state, masteries, recs: recommendNext(state, masteries, NOW, { limit: 30 }) };
};

const firstLesson = LESSONS.filter((l) => l.kind === "lesson" && l.skillIds.length).sort((a, b) => (LESSON_ORDER.get(a.id) ?? 0) - (LESSON_ORDER.get(b.id) ?? 0))[0]!;

describe("recommendNext", () => {
  it("a brand-new student gets the diagnostic first, then the first lesson", () => {
    const { recs } = run([]);
    expect(recs[0]!.kind).toBe("diagnostic");
    expect(recs[0]!.href).toBe("/diagnostic");
    const start = recs.find((r) => r.kind === "start-lesson")!;
    expect(start.lessonId).toBe(firstLesson.id);
    expect(start.href).toBe(`/learn/${firstLesson.id}`);
  });

  it("does not push a skill whose prerequisite is weak: it pushes the prerequisite", () => {
    const attempts = [...series("f.solve-linear", miss(6), { daysAgo: 1 }), ...series("u1.inverse-algebraic", miss(5), { daysAgo: 1 })];
    const { recs, masteries } = run(attempts, { diagnostics: [{ id: "d", ts: NOW, examSessionId: "e", estimates: {}, recommendedLessonIds: [], gaps: [] }] });
    expect(weakPrerequisite("u1.inverse-algebraic", masteries)).toBe("f.solve-linear");
    expect(recs.find((r) => r.id === "practice-weak:u1.inverse-algebraic")).toBeUndefined();
    const pre = recs.find((r) => r.kind === "prerequisite" && r.skillIds[0] === "f.solve-linear")!;
    expect(pre).toBeTruthy();
    expect(pre.href).toBe("/practice?skill=f.solve-linear");
    expect(pre.reason).toContain("Finding inverses algebraically");
  });

  it("weak skills are recommended for practice with the right href", () => {
    const { recs } = run(series("u3.log-properties", miss(5), { daysAgo: 1 }));
    const r = recs.find((x) => x.id === "practice-weak:u3.log-properties")!;
    expect(r.kind).toBe("practice-weak");
    expect(r.href).toBe("/practice?skill=u3.log-properties");
  });

  it("units in the next exam get priority", () => {
    const attempts = [...series("u3.log-properties", miss(5), { daysAgo: 1 }), ...series("u6.rational-domain", miss(5), { daysAgo: 1 })];
    const base = run(attempts);
    const a = base.recs.find((r) => r.id === "practice-weak:u3.log-properties")!;
    const b = base.recs.find((r) => r.id === "practice-weak:u6.rational-domain")!;
    expect(Math.abs(a.priority - b.priority)).toBeLessThan(0.5);

    const exam = run(attempts, { examDates: [{ id: "x", title: "Unit 6 test", date: NOW + 3 * DAY, unitIds: ["u6"], kind: "unit-test" }] });
    const a2 = exam.recs.find((r) => r.id === "practice-weak:u3.log-properties")!;
    const b2 = exam.recs.find((r) => r.id === "practice-weak:u6.rational-domain")!;
    expect(b2.priority).toBeGreaterThan(a2.priority);
    expect(b2.reason).toContain("Unit 6 test");
    expect(exam.recs.some((r) => r.kind === "exam-prep" && r.href === "/exams")).toBe(true);
    expect(exam.recs.some((r) => r.href === "/practice?unit=u6")).toBe(true);
  });

  it("recommends reviews that are due, open mistakes and flashcards", () => {
    const attempts = series("u1.function-notation", ok(8), { difficulty: 3, daysAgo: 40 });
    const mistake: MistakeEntry = {
      id: "m1", attemptId: "a", questionId: "q1", templateId: "t", skillId: "u1.composition", unitId: "u1", difficulty: 2, seed: 1, ts: NOW - DAY, response: "x", mode: "practice", resolveProgress: 0, resolved: false, count: 1,
    };
    const { recs } = run(attempts, {
      mistakes: { m1: mistake },
      cards: { c1: { cardId: "c1", phase: "review", ease: 2.5, intervalDays: 3, step: 0, due: NOW - DAY, reps: 3, lapses: 0 } },
    });
    expect(recs.find((r) => r.kind === "review-due")!.href).toBe("/practice?skill=u1.function-notation&mode=review");
    expect(recs.find((r) => r.kind === "fix-mistakes")!.href).toBe("/mistakes");
    expect(recs.find((r) => r.kind === "flashcards")!.href).toBe("/flashcards");
  });

  it("continues a started lesson", () => {
    const l = firstLesson;
    const { recs } = run([], {
      lessons: { [l.id]: { lessonId: l.id, firstOpened: NOW - DAY, lastOpened: NOW - 1000, sectionsSeen: [], examplesCompleted: [], checkpointsPassed: [], masteryAttempts: 0, timeMs: 0 } },
    });
    const c = recs.find((r) => r.kind === "continue-lesson")!;
    expect(c.lessonId).toBe(l.id);
    expect(recs.find((r) => r.kind === "start-lesson")?.lessonId).not.toBe(l.id);
  });

  it("is sorted by priority and always non-empty and finite", () => {
    const { recs } = run([]);
    expect(recs.length).toBeGreaterThan(0);
    for (let i = 1; i < recs.length; i++) expect(recs[i - 1]!.priority).toBeGreaterThanOrEqual(recs[i]!.priority);
    for (const r of recs) {
      expect(Number.isFinite(r.priority)).toBe(true);
      expect(r.minutes).toBeGreaterThan(0);
      expect(r.href.startsWith("/")).toBe(true);
      for (const s of r.skillIds) expect(getSkill(s)).toBeTruthy();
    }
  });
});

describe("dailyPlan", () => {
  it("fits the time budget and orders warm-up, focus, fix, flashcards", () => {
    const attempts = [...series("u1.function-notation", ok(8), { difficulty: 3, daysAgo: 40 }), ...series("u3.log-properties", miss(5), { daysAgo: 1 })];
    const mistake: MistakeEntry = {
      id: "m1", attemptId: "a", questionId: "q1", templateId: "t", skillId: "u3.log-properties", unitId: "u3", difficulty: 2, seed: 1, ts: NOW - DAY, response: "x", mode: "practice", resolveProgress: 0, resolved: false, count: 1,
    };
    const state = stateWith(attempts, {
      mistakes: { m1: mistake },
      cards: { c1: { cardId: "c1", phase: "review", ease: 2.5, intervalDays: 3, step: 0, due: NOW - DAY, reps: 3, lapses: 0 } },
    });
    const m = computeAllMastery(attempts, NOW);
    for (const minutes of [10, 20, 30, 45, 90]) {
      const p = dailyPlan(state, m, NOW, minutes);
      expect(p.totalMin).toBe(minutes);
      expect(p.tasks.reduce((s, t) => s + t.minutes, 0)).toBe(minutes);
      expect(p.tasks.every((t) => t.minutes >= 5)).toBe(true);
    }
    const p = dailyPlan(state, m, NOW, 45);
    expect([...new Set(p.tasks.map((t) => t.kind))]).toEqual(["warm-up", "focus", "fix", "flashcards"]);
    expect(dailyPlan(state, m, NOW, 3).tasks).toEqual([]);
  });
});
