import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/questions/registry", () => {
  const mk = (id: string, skillId: string, d: number[]) => ({ id, skillId, title: id, difficulties: d, formats: ["numeric"] });
  const TEMPLATES = [
    mk("f.integer-signs.a", "f.integer-signs", [1, 2]),
    mk("f.distribute-combine.a", "f.distribute-combine", [1, 2, 3]),
    mk("u1.inverse-algebraic.linear", "u1.inverse-algebraic", [1, 2, 3]),
  ];
  return {
    TEMPLATES,
    templatesForSkill: (id: string) => TEMPLATES.filter((t) => t.skillId === id),
  };
});

import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import { diagnoseStruggles } from "./diagnosis";
import { computeAllMastery } from "./model";
import { NOW, ok, series } from "./testkit";

describe("diagnoseStruggles", () => {
  const inv = "u1.inverse-algebraic";

  it("maps repeated sign errors on inverses to foundation drills, not the whole unit", () => {
    const attempts = [
      ...series(inv, [true, false, false, true, false, false], { misconception: "sign-error", daysAgo: 1, difficulty: 2 }),
    ];
    const m = computeAllMastery(attempts, NOW);
    const out = diagnoseStruggles(attempts, m, NOW);
    const d = out.find((x) => x.kind === "misconception" && x.evidence.misconception === "sign-error")!;
    expect(d).toBeTruthy();
    expect(d.evidence.count).toBe(4);
    expect(d.title).toBe(MISCONCEPTIONS["sign-error"].label);
    expect(d.targetSkillIds).toEqual(expect.arrayContaining(["f.integer-signs", "f.distribute-combine"]));
    expect(d.targetSkillIds).not.toContain(inv);
    expect(d.templateIds).toEqual(expect.arrayContaining(["f.integer-signs.a", "f.distribute-combine.a"]));
    expect(d.explanation).toContain("4 questions");
    expect(d.explanation).toContain("Finding inverses algebraically");
    expect(d.tip).toBeTruthy();
    // ranked first
    expect(out[0]!.id).toBe(d.id);
  });

  it("ignores one-off mistakes and resolved patterns", () => {
    const once = series(inv, [false], { misconception: "sign-error", daysAgo: 1 });
    expect(diagnoseStruggles(once, computeAllMastery(once, NOW), NOW).filter((x) => x.kind === "misconception")).toHaveLength(0);

    const resolved = [
      ...series(inv, [false, false, false], { misconception: "sign-error", daysAgo: 20 }),
      ...series(inv, ok(4), { daysAgo: 1, difficulty: 2 }),
    ];
    expect(diagnoseStruggles(resolved, computeAllMastery(resolved, NOW), NOW).filter((x) => x.kind === "misconception")).toHaveLength(0);
  });

  it("falls back to the affected skill when foundations are already solid", () => {
    const attempts = [
      ...series("f.integer-signs", ok(7), { difficulty: 3, daysAgo: 2 }),
      ...series("f.distribute-combine", ok(7), { difficulty: 3, daysAgo: 2 }),
      ...series(inv, [false, false, false], { misconception: "sign-error", daysAgo: 1 }),
    ];
    const d = diagnoseStruggles(attempts, computeAllMastery(attempts, NOW), NOW).find((x) => x.kind === "misconception")!;
    expect(d.targetSkillIds).toEqual([inv]);
  });

  it("finds weak prerequisites of weak skills (root cause) and plain weak skills", () => {
    const attempts = [
      ...series("f.solve-linear", [false, false, false, true, false, false], { daysAgo: 2 }),
      ...series(inv, [false, false, false, false, false], { daysAgo: 1 }),
    ];
    const m = computeAllMastery(attempts, NOW);
    expect(m["f.solve-linear"]!.status).toBe("weak");
    expect(m[inv]!.status).toBe("weak");
    const out = diagnoseStruggles(attempts, m, NOW);
    const pre = out.find((x) => x.kind === "prerequisite")!;
    expect(pre.targetSkillIds).toEqual(["f.solve-linear"]);
    expect(pre.explanation).toContain("Finding inverses algebraically");
    expect(out.some((x) => x.kind === "skill" && x.targetSkillIds[0] === inv)).toBe(true);
  });

  it("returns nothing for a student with no struggles", () => {
    const attempts = series(inv, ok(6), { difficulty: 3 });
    expect(diagnoseStruggles(attempts, computeAllMastery(attempts, NOW), NOW)).toEqual([]);
  });
});
