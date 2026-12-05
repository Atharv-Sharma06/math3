import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/questions/registry", () => {
  const mk = (id: string, skillId: string, d: number[]) => ({ id, skillId, title: id, difficulties: d, formats: ["numeric"] });
  const TEMPLATES = [
    mk("a.1", "u1.function-notation", [1, 2, 3, 4, 5]),
    mk("a.2", "u1.function-notation", [1, 2, 3, 4, 5]),
    mk("b.1", "u1.composition", [2, 3]),
    mk("c.1", "u1.linear-forms", [1, 2, 3]),
    mk("c.2", "u1.linear-forms", [1, 2, 3]),
  ];
  const supportedDifficulty = (t: { difficulties: number[] }, d: number) => (t.difficulties.includes(d) ? d : t.difficulties.reduce((b, x) => (Math.abs(x - d) < Math.abs(b - d) ? x : b), t.difficulties[0]!));
  return { TEMPLATES, templatesForSkill: (id: string) => TEMPLATES.filter((t) => t.skillId === id), supportedDifficulty };
});

import { chooseNextQuestion } from "./select";
import { computeAllMastery } from "./model";
import { att, miss, NOW, ok, series } from "./testkit";
import type { Attempt } from "@/lib/store/types";

const skills = ["u1.function-notation", "u1.composition", "u1.linear-forms"];

describe("chooseNextQuestion", () => {
  it("is deterministic for the same inputs", () => {
    const m = computeAllMastery([], NOW);
    const a = chooseNextQuestion({ skillIds: skills, masteries: m, attempts: [], rngSeed: 7, mode: "practice" });
    const b = chooseNextQuestion({ skillIds: skills, masteries: m, attempts: [], rngSeed: 7, mode: "practice" });
    expect(a).toEqual(b);
    expect(a).not.toBeNull();
  });

  it("returns null when no skill has templates", () => {
    expect(chooseNextQuestion({ skillIds: ["u8.nothing"], masteries: {}, attempts: [], rngSeed: 1, mode: "practice" })).toBeNull();
  });

  it("never repeats the same template back-to-back and never reuses a seen seed", () => {
    let attempts: Attempt[] = [];
    let prev: string | null = null;
    const seen = new Set<string>();
    for (let i = 0; i < 80; i++) {
      const m = computeAllMastery(attempts, NOW);
      const q = chooseNextQuestion({ skillIds: skills, masteries: m, attempts, rngSeed: `s${i}`, mode: "mixed" })!;
      expect(q.templateId).not.toBe(prev);
      const key = `${q.templateId}|${q.difficulty}|${q.seed}`;
      expect(seen.has(key)).toBe(false);
      seen.add(key);
      prev = q.templateId;
      attempts = [...attempts, att({ skillId: q.skillId, templateId: q.templateId, seed: q.seed, difficulty: q.difficulty, correct: i % 3 !== 0, ts: NOW - (80 - i) * 60_000 })];
    }
  });

  it("weights weaker skills more and interleaves", () => {
    const attempts = [...series("u1.function-notation", miss(6), { daysAgo: 0 }), ...series("u1.composition", ok(8), { difficulty: 3 }), ...series("u1.linear-forms", ok(8), { difficulty: 3 })];
    const m = computeAllMastery(attempts, NOW);
    const counts: Record<string, number> = {};
    for (let i = 0; i < 400; i++) {
      // last attempt belongs to a strong skill so no interleave penalty hits the weak one
      const q = chooseNextQuestion({ skillIds: skills, masteries: m, attempts: [...attempts, att({ skillId: "u1.linear-forms", ts: NOW + 1 })], rngSeed: i, mode: "practice" })!;
      counts[q.skillId] = (counts[q.skillId] ?? 0) + 1;
    }
    expect(counts["u1.function-notation"]).toBeGreaterThan(counts["u1.composition"]!);
    expect(counts["u1.function-notation"]).toBeGreaterThan(counts["u1.linear-forms"]!);
    expect(counts["u1.composition"]).toBeGreaterThan(0); // still interleaved
  });

  it("uses recommendedDifficulty, fixed difficulty override, and snaps to supported levels", () => {
    const attempts = series("u1.composition", ok(3), { difficulty: 2 }); // -> level 3
    const m = computeAllMastery(attempts, NOW);
    expect(m["u1.composition"]!.recommendedDifficulty).toBe(3);
    const q = chooseNextQuestion({ skillIds: ["u1.composition"], masteries: m, attempts, rngSeed: 1, mode: "practice" })!;
    expect(q.difficulty).toBe(3);
    const fixed = chooseNextQuestion({ skillIds: ["u1.composition"], masteries: m, attempts, rngSeed: 1, mode: "practice", difficulty: 5 })!;
    expect(fixed.difficulty).toBe(3); // template supports 2..3
    const easy = chooseNextQuestion({ skillIds: ["u1.function-notation"], masteries: m, attempts: [], rngSeed: 1, mode: "practice", difficulty: 1 })!;
    expect(easy.difficulty).toBe(1);
  });

  it("review mode prefers practiced skills", () => {
    const attempts = series("u1.composition", ok(4), { difficulty: 3 });
    const m = computeAllMastery(attempts, NOW);
    for (let i = 0; i < 20; i++) {
      expect(chooseNextQuestion({ skillIds: skills, masteries: m, attempts: [], rngSeed: i, mode: "review" })).not.toBeNull();
    }
    const q = chooseNextQuestion({ skillIds: skills, masteries: m, attempts, rngSeed: 3, mode: "review" })!;
    expect(q.skillId).toBe("u1.composition");
  });
});
