import { describe, expect, it } from "vitest";
import { SKILLS } from "@/lib/curriculum";
import { UNIT_IDS } from "@/lib/curriculum/types";
import { defaultExamEnv } from "./env";
import { EOC_DOMAINS, EOC_DOMAIN_RANGES, eocDomainCounts, eocDomainOfSkill } from "./domains";
import {
  UNOFFICIAL_DISCLAIMER,
  eocPreset,
  finalPreset,
  listPresets,
  midtermPreset,
  unitPreset,
} from "./presets";
import { buildExam, questionSignature, verifyExamItems, itemsRequiringCalculator } from "./build";
import { analyzeTime, buildRetake, scoreExam } from "./score";
import { formatDuration, formatPercent, formatScoreLine, responseToText, unitBreakdown } from "./format";
import { makeFakeEnv } from "./test-env";
import type { ExamConfig, ExamResponse, ExamSession } from "./types";

const env = makeFakeEnv();

function session(config: ExamConfig, answerFn: (i: number, correctValue: string) => ExamResponse | null, id = "s1"): ExamSession {
  const items = buildExam(config, { env });
  const responses: ExamResponse[] = items.map((it, i) => {
    const q = env.generate(it.templateId, it.difficulty, it.seed);
    const correctValue = q.answer.kind === "numeric" ? String(q.answer.value) : "";
    return (
      answerFn(i, correctValue) ?? { response: null, flagged: false, timeMs: 0, visited: false }
    );
  });
  return { id, config, items, responses, startedAt: 0, status: "submitted" };
}
const ok = (v: string, timeMs = 30_000): ExamResponse => ({ response: { kind: "text", value: v }, flagged: false, timeMs, visited: true });

describe("presets", () => {
  it("every preset is valid and carries the disclaimer", () => {
    const presets = listPresets();
    expect(presets.length).toBe(8 + 4);
    for (const p of presets) {
      expect(p.disclaimer).toBe(UNOFFICIAL_DISCLAIMER);
      expect(p.config.title).toContain(UNOFFICIAL_DISCLAIMER);
      expect(p.config.questionCount).toBeGreaterThan(0);
      expect(p.config.unitIds.length).toBeGreaterThan(0);
      expect(p.config.timeLimitMin).toBeGreaterThan(0);
    }
  });
  it("matches the specified shapes", () => {
    const u = unitPreset("u3");
    expect(u.config).toMatchObject({ kind: "unit", unitIds: ["u3"], questionCount: 20, timeLimitMin: 50, difficulty: "mixed" });
    expect(midtermPreset().config).toMatchObject({ unitIds: ["u1", "u2", "u3"], questionCount: 40, timeLimitMin: 90 });
    expect(finalPreset().config.unitIds).toEqual([...UNIT_IDS]);
    expect(finalPreset().notes.join(" ")).toMatch(/Units 1–7/);
    expect(eocPreset().config).toMatchObject({ questionCount: 50, timeLimitMin: 180, calculator: "allowed", kind: "eoc" });
    expect(midtermPreset(1, ["u1", "u2"]).config.unitIds).toEqual(["u1", "u2"]);
  });
});

describe("buildExam", () => {
  const cfg = unitPreset("u2", 42).config;

  it("is deterministic and has the requested count", () => {
    const a = buildExam(cfg, { env });
    const b = buildExam(cfg, { env });
    expect(a).toEqual(b);
    expect(a).toHaveLength(20);
    expect(a.map((x) => x.index)).toEqual(a.map((_, i) => i));
    expect(buildExam({ ...cfg, seed: 43 }, { env })).not.toEqual(a);
  });

  it("covers as many distinct skills as the unit has (20 q, 17 skills)", () => {
    const items = buildExam(cfg, { env });
    const unitSkills = SKILLS.filter((s) => s.group === "u2");
    expect(new Set(items.map((i) => i.skillId)).size).toBe(Math.min(20, unitSkills.length));
    expect(items.every((i) => i.unitId === "u2")).toBe(true);
  });

  it("has no duplicate questions and every item regenerates", () => {
    for (const p of [midtermPreset(7), finalPreset(8), eocPreset(9), unitPreset("u5", 3)]) {
      const items = buildExam(p.config, { env });
      expect(items).toHaveLength(p.config.questionCount);
      const sigs = new Set(items.map((i) => questionSignature(env.generate(i.templateId, i.difficulty, i.seed))));
      expect(sigs.size).toBe(items.length);
      expect(verifyExamItems(items, env)).toEqual([]);
    }
  });

  it("splits a multi-unit exam proportionally to unit size and orders by unit", () => {
    const items = buildExam(midtermPreset(5).config, { env });
    const counts = { u1: 0, u2: 0, u3: 0 } as Record<string, number>;
    items.forEach((i) => counts[i.unitId]!++);
    const sizes = { u1: 0, u2: 0, u3: 0 } as Record<string, number>;
    SKILLS.forEach((s) => s.group in sizes && sizes[s.group]!++);
    const total = sizes.u1! + sizes.u2! + sizes.u3!;
    for (const u of ["u1", "u2", "u3"]) expect(Math.abs(counts[u]! - (40 * sizes[u]!) / total)).toBeLessThanOrEqual(1);
    const ranks = items.map((i) => Number(i.unitId.slice(1)));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it("final covers all 8 units; difficulty spread is realistic", () => {
    const items = buildExam(finalPreset(11).config, { env });
    expect(new Set(items.map((i) => i.unitId))).toEqual(new Set(UNIT_IDS));
    const d = [1, 2, 3, 4, 5].map((l) => items.filter((i) => i.difficulty === l).length);
    expect(d[1]! + d[2]!).toBeGreaterThan(items.length * 0.5);
    expect(d[0]).toBeGreaterThan(0);
    expect(d[3]! + d[4]!).toBeGreaterThan(0);
  });

  it("fixed difficulty is respected", () => {
    const items = buildExam({ ...cfg, difficulty: 4 }, { env });
    expect(items.every((i) => i.difficulty === 4)).toBe(true);
  });

  it("EOC: 50 items within the verified domain ranges", () => {
    for (const seed of [1, 2, 3]) {
      const items = buildExam(eocPreset(seed).config, { env });
      expect(items).toHaveLength(50);
      const counts = Object.fromEntries(EOC_DOMAINS.map((d) => [d, 0])) as Record<string, number>;
      items.forEach((i) => counts[eocDomainOfSkill(i.skillId)]!++);
      for (const d of EOC_DOMAINS) {
        const pct = (counts[d]! / 50) * 100;
        expect(pct, d).toBeGreaterThanOrEqual(EOC_DOMAIN_RANGES[d].min);
        expect(pct, d).toBeLessThanOrEqual(EOC_DOMAIN_RANGES[d].max);
      }
    }
  });

  it("eocDomainCounts sums to the total for other sizes", () => {
    for (const n of [10, 25, 33, 60, 100]) {
      const c = eocDomainCounts(n);
      expect(Object.values(c).reduce((a, b) => a + b, 0)).toBe(n);
    }
  });

  it("calculator 'none' avoids templates that require a calculator", () => {
    const items = buildExam({ ...cfg, calculator: "none" }, { env });
    expect(itemsRequiringCalculator(items, env)).toEqual([]);
    const withCalc = buildExam(cfg, { env });
    expect(itemsRequiringCalculator(withCalc, env).length).toBeGreaterThan(0);
  });

  it("varies templates within a skill when it repeats", () => {
    const items = buildExam({ ...cfg, questionCount: 40 }, { env });
    const seen = new Map<string, Set<string>>();
    items.forEach((i) => seen.set(i.skillId, (seen.get(i.skillId) ?? new Set()).add(i.templateId)));
    const repeated = items.filter((i) => items.filter((j) => j.skillId === i.skillId).length > 1);
    expect(repeated.length).toBeGreaterThan(0);
    for (const i of repeated) expect(seen.get(i.skillId)!.size).toBeGreaterThan(1);
  });

  it("restricts to skillIds when given, including foundation skills", () => {
    const items = buildExam({ ...cfg, kind: "custom", skillIds: ["f.fractions", "u2.long-division"], questionCount: 6 }, { env });
    expect(items).toHaveLength(6);
    expect(new Set(items.map((i) => i.skillId))).toEqual(new Set(["f.fractions", "u2.long-division"]));
    expect(items.some((i) => i.unitId === "f")).toBe(true);
  });

  it("skips skills that have no questions and still fills the count", () => {
    const sparse = makeFakeEnv({ skillsWithout: SKILLS.filter((s) => s.group === "u2").slice(0, 10).map((s) => s.id) });
    const items = buildExam(cfg, { env: sparse });
    expect(items).toHaveLength(20);
    expect(verifyExamItems(items, sparse)).toEqual([]);
  });

  it("works against the real registry without throwing", () => {
    const items = buildExam(unitPreset("u1", 4).config);
    expect(verifyExamItems(items, defaultExamEnv)).toEqual([]);
    // The registry may still be growing: only the contract is asserted here.
    expect(items.length).toBeLessThanOrEqual(20);
  });
});

describe("scoreExam", () => {
  const cfg = midtermPreset(21).config;

  it("scores correct, wrong, unanswered and tracks units and skills", () => {
    const s = session(cfg, (i, c) => (i % 4 === 0 ? null : i % 4 === 1 ? ok("999999") : ok(c)));
    const r = scoreExam(s, env);
    const n = s.items.length;
    const unanswered = s.items.filter((_, i) => i % 4 === 0).length;
    const wrong = s.items.filter((_, i) => i % 4 === 1).length;
    expect(r.total).toBe(n);
    expect(r.answered).toBe(n - unanswered);
    expect(r.correct).toBe(n - unanswered - wrong);
    expect(r.score).toBeCloseTo(r.correct / n, 5);
    expect(r.items.filter((x) => !x.answered)).toHaveLength(unanswered);
    expect(Object.values(r.byUnit).reduce((a, v) => a + v!.total, 0)).toBe(n);
    expect(Object.values(r.bySkill).reduce((a, v) => a + v.correct, 0)).toBe(r.correct);
    expect(r.recommendedSkills.length).toBeGreaterThan(0);
    for (const id of r.recommendedSkills) expect(r.bySkill[id]!.correct).toBeLessThan(r.bySkill[id]!.total);
    // weakest first
    const accs = r.recommendedSkills.map((id) => r.bySkill[id]!.correct / r.bySkill[id]!.total);
    expect(accs).toEqual([...accs].sort((a, b) => a - b));
    expect(formatScoreLine(r)).toContain(`${r.correct} of ${n}`);
    expect(unitBreakdown(r).map((u) => u.unitId)).toEqual(["u1", "u2", "u3"]);
  });

  it("treats blank and unparsable input as not correct", () => {
    const s = session(cfg, (i, c) => (i === 0 ? ok("   ") : i === 1 ? ok("(((") : ok(c)));
    const r = scoreExam(s, env);
    expect(r.items[0]).toMatchObject({ correct: false, answered: false });
    expect(r.items[1]).toMatchObject({ correct: false, answered: true, score: 0 });
    expect(r.correct).toBe(s.items.length - 2);
  });

  it("all correct yields 100% and no recommendations", () => {
    const r = scoreExam(session(cfg, (_, c) => ok(c)), env);
    expect(r.score).toBe(1);
    expect(r.recommendedSkills).toEqual([]);
    expect(formatPercent(r.score)).toBe("100%");
  });

  it("flags slow items (> 2x expected) and unvisited items", () => {
    // expected = 60 s per fake template
    const s = session(cfg, (i, c) => (i === 0 ? ok(c, 130_000) : i === 1 ? ok(c, 120_000) : i === 2 ? null : ok("0", 5_000)));
    const r = scoreExam(s, env);
    const slow = r.time!.slowItems.map((x) => x.index);
    expect(slow).toContain(0);
    expect(slow).not.toContain(1); // exactly 2x is not "more than"
    expect(r.time!.unvisited).toEqual([2]);
    expect(r.time!.rushedWrong.length).toBeGreaterThan(0);
    expect(r.totalTimeMs).toBe(130_000 + 120_000 + 5_000 * (s.items.length - 3));
    expect(r.time!.avgMsPerItem).toBeGreaterThan(0);
    expect(r.time!.overLimit).toBe(false);
    expect(Object.keys(r.time!.byUnit).length).toBeGreaterThan(0);
  });

  it("detects going over the time limit", () => {
    const items = buildExam(unitPreset("u1", 2).config, { env });
    const responses = items.map(() => ({ response: null, flagged: false, timeMs: 4 * 60_000, visited: true }));
    expect(analyzeTime(items, responses, null, 50, env).overLimit).toBe(true);
    expect(analyzeTime(items, responses, null, null, env).overLimit).toBe(false);
  });

  it("computes EOC domain accuracy", () => {
    const s = session(eocPreset(3).config, (_, c) => ok(c));
    const r = scoreExam(s, env);
    expect(Object.values(r.byDomain!).reduce((a, v) => a + v!.total, 0)).toBe(50);
  });

  it("formats helpers", () => {
    expect(formatDuration(65_000)).toBe("1m 05s");
    expect(formatDuration(3_900_000)).toBe("1h 05m");
    expect(responseToText({ answer: { kind: "numeric", value: 1 } }, { kind: "text", value: "x" })).toBe("x");
  });
});

describe("buildRetake", () => {
  it("targets missed skills with new seeds and the same size, with all-new questions", () => {
    const cfg = unitPreset("u2", 77).config;
    const s = session(cfg, (i, c) => (i % 2 === 0 ? ok("0") : ok(c)));
    const result = scoreExam(s, env);
    const retake = buildRetake({ ...s, result }, 1_700_000_000_000, env);
    expect(retake.kind).toBe("retake");
    expect(retake.questionCount).toBe(s.items.length);
    expect(retake.seed).not.toBe(cfg.seed);
    expect(retake.title).toContain(UNOFFICIAL_DISCLAIMER);
    const missed = new Set(s.items.filter((_, i) => !result.items[i]!.correct).map((it) => it.skillId));
    expect(new Set(retake.skillIds)).toEqual(missed);
    const items = buildExam(retake, { env });
    expect(items).toHaveLength(s.items.length);
    expect(items.every((it) => missed.has(it.skillId))).toBe(true);
    const originals = new Set(s.items.map((it) => `${it.templateId}#${it.difficulty}#${it.seed}`));
    const originalSigs = new Set(s.items.map((it) => questionSignature(env.generate(it.templateId, it.difficulty, it.seed))));
    for (const it of items) {
      expect(originals.has(`${it.templateId}#${it.difficulty}#${it.seed}`)).toBe(false);
      expect(originalSigs.has(questionSignature(env.generate(it.templateId, it.difficulty, it.seed)))).toBe(false);
    }
    expect(new Set(items.map((it) => it.seed)).size).toBeGreaterThan(items.length / 2);
  });

  it("with nothing missed it still builds a fresh exam of the same size", () => {
    const cfg = unitPreset("u1", 5).config;
    const s = session(cfg, (_, c) => ok(c));
    const retake = buildRetake(s, 5, env);
    expect(retake.skillIds).toBeUndefined();
    expect(buildExam(retake, { env })).toHaveLength(s.items.length);
  });
});
