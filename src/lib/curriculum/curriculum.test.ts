import { describe, expect, it } from "vitest";
import { LESSONS, SKILLS, UNITS, getSkill, prerequisiteClosure } from "./index";

describe("curriculum manifest integrity", () => {
  it("has all eight units in teacher order", () => {
    expect(UNITS.map((u) => u.id)).toEqual(["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8"]);
  });

  it("every unit lessonId exists and matches lesson order", () => {
    for (const u of UNITS) {
      const lessons = LESSONS.filter((l) => l.unitId === u.id).sort((a, b) => a.order - b.order);
      expect(lessons.map((l) => l.id)).toEqual(u.lessonIds);
    }
  });

  it("lesson ids are unique", () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
  });

  it("every lesson maps to at least one known skill", () => {
    for (const l of LESSONS) {
      expect(l.skillIds.length, l.id).toBeGreaterThan(0);
      for (const s of l.skillIds) expect(getSkill(s), `${l.id} -> ${s}`).toBeDefined();
    }
  });

  it("every prerequisite and related id exists", () => {
    for (const s of SKILLS) {
      for (const p of [...s.prerequisites, ...s.related]) expect(getSkill(p), `${s.id} -> ${p}`).toBeDefined();
    }
  });

  it("skill ids are unique", () => {
    expect(new Set(SKILLS.map((s) => s.id)).size).toBe(SKILLS.length);
  });

  it("prerequisite graph has no cycles", () => {
    for (const s of SKILLS) expect(prerequisiteClosure(s.id), s.id).not.toContain(s.id);
  });

  it("every non-foundation skill is taught in at least one lesson", () => {
    for (const s of SKILLS.filter((x) => x.group !== "f")) expect(s.lessonIds.length, s.id).toBeGreaterThan(0);
  });

  it("every lesson links to its source page", () => {
    for (const l of LESSONS) expect(l.sourceUrl).toMatch(/^https:\/\/sites\.google\.com\/a\/voyageracademy\.net\/gloade\//);
  });
});
