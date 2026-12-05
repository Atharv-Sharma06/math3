import { describe, expect, it } from "vitest";
import { SKILLS } from "@/lib/curriculum";
import { computeAllMastery, computeSkillMastery } from "./model";
import { DAY, NOW, att, miss, ok, series } from "./testkit";

const S = "u1.function-notation";

describe("skill mastery thresholds", () => {
  it("is untested with no attempts", () => {
    const m = computeSkillMastery(S, [], NOW);
    expect(m.status).toBe("untested");
    expect(m.attempts).toBe(0);
    expect(m.estimate).toBe(0);
    expect(m.lastPracticed).toBeNull();
  });

  it("one correct answer is never mastered (insufficient evidence)", () => {
    const m = computeSkillMastery(S, series(S, ok(1), { difficulty: 5 }), NOW);
    expect(m.status).toBe("insufficient");
    expect(m.status).not.toBe("mastered");
  });

  it("separates insufficient from weak", () => {
    const few = computeSkillMastery(S, series(S, miss(2)), NOW);
    expect(few.status).toBe("insufficient");
    const enough = computeSkillMastery(S, series(S, miss(5)), NOW);
    expect(enough.status).toBe("weak");
    expect(enough.estimate).toBeLessThan(0.45);
    expect(enough.confidence).toBeGreaterThan(few.confidence);
  });

  it("requires >= 5 attempts, 3 independent correct at difficulty >= 2, recent accuracy and estimate", () => {
    const four = computeSkillMastery(S, series(S, ok(4), { difficulty: 4 }), NOW);
    expect(four.status).not.toBe("mastered");
    const easyOnly = computeSkillMastery(S, series(S, ok(12), { difficulty: 1 }), NOW);
    expect(easyOnly.status).not.toBe("mastered");
    expect(easyOnly.estimate).toBeLessThan(0.85);
    const solid = computeSkillMastery(S, series(S, ok(6), { difficulty: 3 }), NOW);
    expect(solid.status).toBe("mastered");
    expect(solid.estimate).toBeGreaterThanOrEqual(0.85);
    expect(solid.independentCorrect).toBe(6);
    expect(solid.maxDifficultyMastered).toBe(3);
  });

  it("does not master a skill answered only with hints", () => {
    const m = computeSkillMastery(S, series(S, ok(10), { difficulty: 4, hints: 2 }), NOW);
    expect(m.independentCorrect).toBe(0);
    expect(m.status).not.toBe("mastered");
    expect(m.hintRate).toBe(1);
  });

  it("gives partial credit for hinted answers and none for revealed ones", () => {
    const clean = computeSkillMastery(S, series(S, ok(5), { difficulty: 3 }), NOW);
    const hinted = computeSkillMastery(S, series(S, ok(5), { difficulty: 3, hints: 1 }), NOW);
    const revealed = computeSkillMastery(S, series(S, ok(5), { difficulty: 3, revealed: true }), NOW);
    expect(hinted.estimate).toBeLessThan(clean.estimate);
    expect(hinted.estimate).toBeGreaterThan(revealed.estimate);
    expect(revealed.estimate).toBeLessThanOrEqual(0.3);
    expect(revealed.independentCorrect).toBe(0);
  });

  it("counts exam and diagnostic attempts fully", () => {
    const p = computeSkillMastery(S, series(S, ok(5), { difficulty: 3, mode: "practice" }), NOW);
    const e = computeSkillMastery(S, series(S, ok(5), { difficulty: 3, mode: "exam" }), NOW);
    const d = computeSkillMastery(S, series(S, ok(5), { difficulty: 3, mode: "diagnostic" }), NOW);
    expect(e.estimate).toBeCloseTo(p.estimate, 10);
    expect(d.estimate).toBeCloseTo(p.estimate, 10);
  });

  it("weights recent attempts more than old ones", () => {
    const improving = computeSkillMastery(S, series(S, [...miss(6), ...ok(6)], { difficulty: 3 }), NOW);
    const declining = computeSkillMastery(S, series(S, [...ok(6), ...miss(6)], { difficulty: 3 }), NOW);
    expect(improving.estimate).toBeGreaterThan(declining.estimate);
    expect(improving.recentAccuracy).toBeGreaterThan(declining.recentAccuracy);
  });

  it("decays with time and becomes review-due after being mastered", () => {
    const base = series(S, ok(8), { difficulty: 3, daysAgo: 0 });
    const fresh = computeSkillMastery(S, base, NOW);
    expect(fresh.status).toBe("mastered");
    expect(fresh.reviewDue).toBe(false);

    const later = computeSkillMastery(S, base, NOW + 20 * DAY);
    expect(later.estimate).toBeLessThan(fresh.estimate);
    expect(later.status).toBe("review-due");
    expect(later.reviewDue).toBe(true);
    expect(later.nextReviewAt!).toBeLessThan(NOW + 20 * DAY);

    // Retention half-life grows with mastery: a mastered skill is reviewed later than a shaky one.
    const shaky = computeSkillMastery(S, series(S, [true, false, true, false, true], { difficulty: 2 }), NOW);
    expect(fresh.nextReviewAt! - NOW).toBeGreaterThan(shaky.nextReviewAt! - NOW);
  });

  it("estimates never leave 0..1 and handle messy input", () => {
    const messy = [att({ skillId: S, correct: true, difficulty: 5 }), att({ skillId: S, correct: false, difficulty: 1, revealed: true, hints: 3 })];
    const m = computeSkillMastery(S, messy, NOW);
    expect(m.estimate).toBeGreaterThanOrEqual(0);
    expect(m.estimate).toBeLessThanOrEqual(1);
    expect(Number.isFinite(m.reviewPriority)).toBe(true);
  });

  it("tracks time, misconceptions and last practiced", () => {
    const attempts = [
      ...series(S, [false, false, false], { misconception: "sign-error", daysAgo: 3 }),
      ...series(S, [false], { misconception: "distribution", daysAgo: 2 }),
      ...series(S, [true], { daysAgo: 1 }),
    ];
    const m = computeSkillMastery(S, attempts, NOW);
    expect(m.topMisconceptions[0]).toEqual({ id: "sign-error", count: 3 });
    expect(m.timeMs).toBe(5 * 20_000);
    expect(m.avgTimeMs).toBe(20_000);
    expect(m.lastPracticed).toBe(Math.max(...attempts.map((a) => a.ts)));
  });
});

describe("adaptive difficulty", () => {
  it("starts at 2, raises after 3 independent correct, lowers after 2 misses in 3", () => {
    expect(computeSkillMastery(S, [], NOW).recommendedDifficulty).toBe(2);
    expect(computeSkillMastery(S, series(S, ok(2), { difficulty: 2 }), NOW).recommendedDifficulty).toBe(2);
    expect(computeSkillMastery(S, series(S, ok(3), { difficulty: 2 }), NOW).recommendedDifficulty).toBe(3);

    const ramp = [...series(S, ok(3), { difficulty: 2, daysAgo: 2 }), ...series(S, ok(3), { difficulty: 3, daysAgo: 1 })];
    expect(computeSkillMastery(S, ramp, NOW).recommendedDifficulty).toBe(4);

    const drop = [...ramp, ...series(S, [false, true, false], { difficulty: 4 })];
    expect(computeSkillMastery(S, drop, NOW).recommendedDifficulty).toBe(3);
  });

  it("hinted successes do not raise the level, and it stays within 1..5", () => {
    expect(computeSkillMastery(S, series(S, ok(6), { difficulty: 2, hints: 1 }), NOW).recommendedDifficulty).toBe(2);
    expect(computeSkillMastery(S, series(S, ok(40), { difficulty: 5 }), NOW).recommendedDifficulty).toBe(5);
    expect(computeSkillMastery(S, series(S, miss(40), { difficulty: 1 }), NOW).recommendedDifficulty).toBe(1);
  });
});

describe("computeAllMastery", () => {
  it("returns an entry for every skill and ignores unknown skills", () => {
    const all = computeAllMastery([...series(S, ok(3)), att({ skillId: "nope.skill" })], NOW);
    expect(Object.keys(all).sort()).toEqual(SKILLS.map((s) => s.id).sort());
    expect(all[S]!.attempts).toBe(3);
    expect(all["u1.linear-forms"]!.status).toBe("untested");
  });
});
