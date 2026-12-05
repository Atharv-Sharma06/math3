import { describe, expect, it } from "vitest";
import { LESSONS, SKILLS, getLesson } from "@/lib/curriculum";
import type { LessonProgress } from "@/lib/store/types";
import { courseMastery, lessonStatus, unitMastery } from "./aggregate";
import { computeAllMastery } from "./model";
import { NOW, miss, ok, series } from "./testkit";

const lesson = LESSONS.find((l) => l.skillIds.length >= 1 && l.kind === "lesson")!;
const progress = (p: Partial<LessonProgress> = {}): LessonProgress => ({
  lessonId: lesson.id, firstOpened: NOW, lastOpened: NOW, sectionsSeen: [], examplesCompleted: [], checkpointsPassed: [], masteryAttempts: 0, timeMs: 0, ...p,
});

describe("unit and course mastery", () => {
  it("is zero with no data and counts coverage honestly", () => {
    const none = computeAllMastery([], NOW);
    const c = courseMastery(none);
    expect(c.estimate).toBe(0);
    expect(c.coverage).toBe(0);
    expect(c.counts.untested).toBe(SKILLS.length);
    expect(c.total).toBe(SKILLS.length);

    const m = computeAllMastery(series("u1.function-notation", ok(6), { difficulty: 3 }), NOW);
    const u1 = unitMastery("u1", m);
    expect(u1.counts.mastered).toBe(1);
    expect(u1.coverage).toBeCloseTo(1 / u1.total, 10);
    expect(u1.estimate).toBeGreaterThan(0);
    expect(u1.estimate).toBeLessThan(0.2);
    expect(courseMastery(m).units.find((u) => u.unitId === "u1")!.counts.mastered).toBe(1);
    expect(unitMastery("u1", m).strongCount).toBe(1);
  });
});

describe("lessonStatus", () => {
  const ids = lesson.skillIds;
  it("not-started without progress or attempts", () => {
    expect(lessonStatus(lesson, computeAllMastery([], NOW), undefined)).toBe("not-started");
    expect(lessonStatus("missing-lesson", {}, undefined)).toBe("not-started");
  });
  it("learning when opened with < 3 attempts", () => {
    expect(lessonStatus(lesson, computeAllMastery([], NOW), progress())).toBe("learning");
    expect(lessonStatus(lesson, computeAllMastery(series(ids[0]!, ok(2)), NOW), progress())).toBe("learning");
  });
  it("practicing with enough attempts but not solid", () => {
    const m = computeAllMastery(series(ids[0]!, [true, false, true, true], { difficulty: 2 }), NOW);
    expect(lessonStatus(lesson, m, progress())).toBe("practicing");
  });
  it("needs-review when a lesson skill is weak", () => {
    const m = computeAllMastery(series(ids[0]!, miss(6)), NOW);
    expect(lessonStatus(lesson, m, progress())).toBe("needs-review");
  });
  it("mastered only when all skills are solid and the mastery check passed", () => {
    const attempts = ids.flatMap((id) => series(id, ok(6), { difficulty: 3 }));
    const m = computeAllMastery(attempts, NOW);
    expect(lessonStatus(lesson, m, progress())).toBe("mastered");
    expect(lessonStatus(lesson, m, progress({ masteryBest: 0.9 }))).toBe("mastered");
    expect(lessonStatus(lesson, m, progress({ masteryBest: 0.6 }))).toBe("practicing");
    expect(getLesson(lesson.id)).toBeTruthy();
  });
});
