import { describe, expect, it } from "vitest";
import { LESSONS, UNITS, lessonsForUnit } from "@/lib/curriculum";
import { computeAllMastery } from "@/lib/mastery";
import { DAY, NOW, att, resetIds } from "@/lib/mastery/testkit";
import { emptyState, type LessonProgress, type StudyState } from "@/lib/store/types";
import {
  ALL_LEVELS,
  BADGE_FAMILIES,
  BADGE_TOTAL,
  LEVEL_META,
  TIERS,
  activeDays,
  attemptPoints,
  badgeKey,
  basePoints,
  computeBadgeStats,
  computePoints,
  computeStreak,
  describeBadge,
  earnedKeys,
  evaluateBadges,
  levelCounts,
  levelOf,
  recentWeeks,
} from ".";

const SKILL = "u1.linear-forms";

function stateWith(patch: Partial<StudyState>): StudyState {
  return { ...emptyState(NOW), ...patch };
}
const dayStart = (daysAgo: number) => {
  const d = new Date(NOW - daysAgo * DAY);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};
const lesson = (id: string, o: Partial<LessonProgress> = {}): LessonProgress => ({
  lessonId: id,
  firstOpened: NOW - DAY,
  lastOpened: NOW,
  sectionsSeen: [],
  examplesCompleted: [],
  checkpointsPassed: [],
  masteryAttempts: 0,
  timeMs: 0,
  ...o,
});

describe("mastery levels", () => {
  it("maps every skill status onto a level", () => {
    expect(levelOf("untested")).toBe("not-started");
    expect(levelOf("insufficient")).toBe("attempted");
    expect(levelOf("weak")).toBe("attempted");
    expect(levelOf("developing")).toBe("familiar");
    expect(levelOf("proficient")).toBe("proficient");
    expect(levelOf("mastered")).toBe("mastered");
    expect(levelOf("review-due")).toBe("review");
  });

  it("has a label and description for every level", () => {
    for (const l of ALL_LEVELS) {
      expect(LEVEL_META[l].label.length).toBeGreaterThan(2);
      expect(LEVEL_META[l].description.length).toBeGreaterThan(20);
    }
    expect(["attempted", "familiar", "proficient", "mastered"].map((l) => LEVEL_META[l as keyof typeof LEVEL_META].label)).toEqual(["Attempted", "Familiar", "Proficient", "Mastered"]);
  });

  it("counts skills by level from real attempts", () => {
    resetIds();
    const attempts = [att({ skillId: SKILL, correct: false }), att({ skillId: SKILL, correct: false })];
    const m = computeAllMastery(attempts, NOW);
    const counts = levelCounts(m, [SKILL, "u1.inverse-algebraic"]);
    expect(counts.attempted + counts.familiar).toBe(1);
    expect(counts["not-started"]).toBe(1);
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(2);
  });
});

describe("points", () => {
  it("pays more for harder questions, half after a hint, nothing after the solution", () => {
    expect(basePoints(1)).toBe(10);
    expect(basePoints(5)).toBe(18);
    resetIds();
    expect(attemptPoints(att({ skillId: SKILL, difficulty: 3 }))).toBe(14);
    expect(attemptPoints(att({ skillId: SKILL, difficulty: 3, hints: 1 }))).toBe(7);
    expect(attemptPoints(att({ skillId: SKILL, difficulty: 3, revealed: true }))).toBe(0);
    expect(attemptPoints(att({ skillId: SKILL, difficulty: 3, correct: false }))).toBe(0);
    expect(attemptPoints({ difficulty: 2, correct: false, score: 0.5, hintsUsed: 0, revealed: false })).toBe(6);
  });

  it("adds lessons, flashcards, fixed mistakes and exams, by day", () => {
    resetIds();
    const state = stateWith({
      attempts: [att({ skillId: SKILL, daysAgo: 0 }), att({ skillId: SKILL, daysAgo: 1 })],
      lessons: { a: lesson("a", { sectionsSeen: ["s1", "s2"], examplesCompleted: ["e1"], completedAt: NOW }) },
      reviewLog: [
        { cardId: "c1", grade: "good", ts: NOW, prevIntervalDays: 0, nextIntervalDays: 1 },
        { cardId: "c2", grade: "again", ts: NOW, prevIntervalDays: 0, nextIntervalDays: 0 },
      ],
      mistakes: {
        m1: { id: "m1", attemptId: "x", questionId: "q", templateId: "t", skillId: SKILL, unitId: "u1", difficulty: 2, seed: 1, ts: NOW, response: "", mode: "practice", resolveProgress: 2, resolved: true, resolvedAt: NOW, count: 1 },
      },
    });
    const p = computePoints(state);
    expect(p.parts).toEqual({ answers: 24, lessons: 2 * 3 + 5 + 50, flashcards: 2, mistakes: 15, exams: 0 });
    expect(p.total).toBe(24 + 61 + 2 + 15);
    expect(p.byDay.get(dayStart(0))).toBe(12 + 50 + 2 + 15);
    expect(p.byDay.get(dayStart(1))).toBe(12);
  });

  it("is zero for a new student", () => {
    expect(computePoints(emptyState(NOW)).total).toBe(0);
  });
});

describe("streaks", () => {
  const days = (...ago: number[]) => new Set(ago.map(dayStart));

  it("counts days in a row ending today", () => {
    const s = computeStreak(days(0, 1, 2, 4), NOW);
    expect(s).toMatchObject({ current: 3, longest: 3, todayDone: true, atRisk: false, daysActive: 4 });
  });

  it("keeps the streak alive until the end of today, and flags it at risk", () => {
    const s = computeStreak(days(1, 2, 3), NOW);
    expect(s).toMatchObject({ current: 3, todayDone: false, atRisk: true });
  });

  it("breaks after a missed day but remembers the longest run", () => {
    const s = computeStreak(days(2, 3, 4, 5, 6, 10), NOW);
    expect(s.current).toBe(0);
    expect(s.longest).toBe(5);
    expect(s.atRisk).toBe(false);
  });

  it("is zero with no activity", () => {
    expect(computeStreak(new Set(), NOW)).toMatchObject({ current: 0, longest: 0, todayDone: false, atRisk: false, daysActive: 0 });
  });

  it("works across a daylight-saving change", () => {
    const set = new Set<number>();
    for (let d = new Date(2026, 2, 5); d <= new Date(2026, 2, 15); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) set.add(d.getTime());
    expect(computeStreak(set, new Date(2026, 2, 15, 9).getTime()).current).toBe(11);
  });

  it("collects active days from every kind of activity", () => {
    resetIds();
    const state = stateWith({
      attempts: [att({ skillId: SKILL, daysAgo: 0 })],
      lessons: { a: lesson("a", { firstOpened: NOW - 5 * DAY, lastOpened: NOW - 4 * DAY }) },
      reviewLog: [{ cardId: "c", grade: "good", ts: NOW - 2 * DAY, prevIntervalDays: 0, nextIntervalDays: 1 }],
      activity: { [`${new Date(NOW - 3 * DAY).getFullYear()}-${String(new Date(NOW - 3 * DAY).getMonth() + 1).padStart(2, "0")}-${String(new Date(NOW - 3 * DAY).getDate()).padStart(2, "0")}`]: 60_000, "2026-01-01": 0 },
    });
    const set = activeDays(state);
    for (const ago of [0, 2, 3, 4, 5]) expect(set.has(dayStart(ago))).toBe(true);
    expect(set.size).toBe(5);
  });

  it("lays out the last weeks Monday to Sunday", () => {
    const weeks = recentWeeks(new Set([dayStart(0)]), NOW, 5);
    expect(weeks).toHaveLength(5);
    expect(weeks.every((w) => w.length === 7)).toBe(true);
    expect(new Date(weeks[0][0].ts).getDay()).toBe(1);
    const flat = weeks.flat();
    expect(flat.filter((d) => d.isToday)).toHaveLength(1);
    expect(flat.find((d) => d.isToday)?.active).toBe(true);
    expect(flat.filter((d) => d.isFuture).length).toBeLessThan(7);
  });
});

describe("badges", () => {
  it("has four tiers per family, increasing goals, and unique ids", () => {
    expect(new Set(BADGE_FAMILIES.map((f) => f.id)).size).toBe(BADGE_FAMILIES.length);
    for (const f of BADGE_FAMILIES) {
      expect(f.tiers).toHaveLength(TIERS.length);
      const goals = f.tiers.map((t) => t.goal);
      expect(goals).toEqual([...goals].sort((a, b) => a - b));
      expect(new Set(goals).size).toBe(goals.length);
      expect(new Set(f.tiers.map((t) => t.name)).size).toBe(f.tiers.length);
    }
    expect(BADGE_TOTAL).toBe(BADGE_FAMILIES.length * 4);
  });

  it("earns nothing for a new student", () => {
    const stats = computeBadgeStats(emptyState(NOW), NOW);
    expect(earnedKeys(evaluateBadges(stats))).toEqual([]);
  });

  it("earns badges from real activity and shows progress to the next tier", () => {
    resetIds();
    const attempts = Array.from({ length: 30 }, (_, i) => att({ skillId: SKILL, correct: i !== 12, daysAgo: 0 }));
    const stats = computeBadgeStats(stateWith({ attempts }), NOW);
    expect(stats.correct).toBe(29);
    expect(stats.bestRun).toBe(17);
    const results = evaluateBadges(stats);
    const answers = results.find((r) => r.family.id === "answers")!;
    expect(answers.earnedCount).toBe(2);
    expect(answers.next?.goal).toBe(100);
    expect(answers.progress).toBeCloseTo((29 - 25) / (100 - 25));
    const run = results.find((r) => r.family.id === "run")!;
    expect(run.tiers.map((t) => t.earned)).toEqual([true, true, false, false]);
    expect(earnedKeys(results)).toContain(badgeKey("answers", 0));
    expect(earnedKeys(results)).not.toContain(badgeKey("answers", 2));
  });

  it("does not count answers that used hints toward a run", () => {
    resetIds();
    const attempts = [att({ skillId: SKILL }), att({ skillId: SKILL, hints: 1 }), att({ skillId: SKILL })];
    expect(computeBadgeStats(stateWith({ attempts }), NOW).bestRun).toBe(1);
  });

  it("counts finished lessons and units", () => {
    const u1 = lessonsForUnit(UNITS[0].id);
    const lessons: Record<string, LessonProgress> = {};
    for (const l of u1) lessons[l.id] = lesson(l.id, { completedAt: NOW });
    lessons[LESSONS.find((l) => l.unitId !== UNITS[0].id)!.id] = lesson("x", { completedAt: NOW });
    const stats = computeBadgeStats(stateWith({ lessons }), NOW);
    expect(stats.lessonsCompleted).toBe(u1.length + 1);
    expect(stats.unitsCompleted).toBe(1);
  });

  it("counts skills answered at the top difficulty on their own", () => {
    resetIds();
    const attempts = [
      att({ skillId: SKILL, difficulty: 5 }),
      att({ skillId: SKILL, difficulty: 5 }),
      att({ skillId: "u1.inverse-algebraic", difficulty: 5 }),
      att({ skillId: "u1.inverse-algebraic", difficulty: 5, hints: 1 }),
    ];
    expect(computeBadgeStats(stateWith({ attempts }), NOW).topLevelSkills).toBe(1);
  });

  it("describes a badge by key and rejects bad keys", () => {
    expect(describeBadge("streak:1")).toMatchObject({ tier: "silver", name: "One week", description: "7 days in a row" });
    expect(describeBadge("nope:0")).toBeNull();
    expect(describeBadge("streak:9")).toBeNull();
    expect(describeBadge("streak")).toBeNull();
  });

  it("words a goal of one in the singular", () => {
    expect(describeBadge("answers:0")?.description).toBe("1 correct answer");
    expect(describeBadge("lessons:0")?.description).toBe("1 lesson finished");
    expect(describeBadge("answers:1")?.description).toBe("25 correct answers");
  });

  it("never loses a badge when the same history is evaluated later", () => {
    resetIds();
    const attempts = Array.from({ length: 25 }, () => att({ skillId: SKILL }));
    const state = stateWith({ attempts });
    const early = earnedKeys(evaluateBadges(computeBadgeStats(state, NOW)));
    const late = earnedKeys(evaluateBadges(computeBadgeStats(state, NOW + 90 * DAY)));
    for (const k of early) expect(late).toContain(k);
  });
});
