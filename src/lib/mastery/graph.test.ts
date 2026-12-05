import { describe, expect, it } from "vitest";
import { SKILLS } from "@/lib/curriculum";
import { computeAllMastery } from "./model";
import { knowledgeGraph, nextFrontier } from "./graph";
import { examReadiness } from "./readiness";
import { NOW, att, miss, ok, series } from "./testkit";

describe("knowledgeGraph", () => {
  const g = knowledgeGraph(computeAllMastery([], NOW));

  it("has every skill exactly once with finite coordinates", () => {
    expect(g.nodes.map((n) => n.id).sort()).toEqual(SKILLS.map((s) => s.id).sort());
    for (const n of g.nodes) {
      expect(Number.isFinite(n.x)).toBe(true);
      expect(Number.isFinite(n.y)).toBe(true);
      expect(Number.isFinite(n.estimate)).toBe(true);
      expect(n.label.length).toBeGreaterThan(0);
    }
    expect(Number.isFinite(g.width) && Number.isFinite(g.height)).toBe(true);
  });

  it("has valid edges, a prerequisite edge for every prerequisite, and prerequisites to the left", () => {
    const ids = new Set(g.nodes.map((n) => n.id));
    const byId = new Map(g.nodes.map((n) => [n.id, n]));
    for (const e of g.edges) {
      expect(ids.has(e.from) && ids.has(e.to)).toBe(true);
      expect(e.from).not.toBe(e.to);
    }
    const pre = g.edges.filter((e) => e.kind === "prerequisite");
    expect(pre.length).toBe(SKILLS.reduce((s, k) => s + k.prerequisites.length, 0));
    for (const e of pre) expect(byId.get(e.from)!.x).toBeLessThan(byId.get(e.to)!.x);
  });

  it("never overlaps two nodes and is deterministic", () => {
    const seen = new Set(g.nodes.map((n) => `${n.x},${n.y}`));
    expect(seen.size).toBe(g.nodes.length);
    expect(knowledgeGraph(computeAllMastery([], NOW))).toEqual(g);
  });

  it("reflects mastery status", () => {
    const m = computeAllMastery(series("f.integer-signs", ok(6), { difficulty: 3 }), NOW);
    const n = knowledgeGraph(m).nodes.find((x) => x.id === "f.integer-signs")!;
    expect(n.status).toBe("mastered");
    expect(n.estimate).toBeGreaterThan(0.85);
  });
});

describe("nextFrontier", () => {
  it("starts with skills that have no prerequisites, then opens up as prerequisites become proficient", () => {
    const start = nextFrontier(computeAllMastery([], NOW));
    const noPre = SKILLS.filter((s) => s.prerequisites.length === 0).map((s) => s.id);
    expect(start.sort()).toEqual(noPre.sort());

    const m = computeAllMastery(series("f.integer-signs", ok(6), { difficulty: 3 }), NOW);
    const next = nextFrontier(m);
    expect(next).toContain("f.distribute-combine");
    expect(next).not.toContain("f.integer-signs"); // mastered
    expect(next).not.toContain("f.solve-linear"); // prerequisites not yet solid
  });
});

describe("examReadiness", () => {
  it("never claims readiness without evidence", () => {
    const r = examReadiness(["u1"], computeAllMastery([], NOW), []);
    expect(r.level).toBe("not-enough-data");
    expect(r.coverage).toBe(0);
    expect(r.untested.length).toBeGreaterThan(0);
    const one = [...series("u1.function-notation", ok(6), { difficulty: 3 })];
    const r1 = examReadiness(["u1"], computeAllMastery(one, NOW), one);
    expect(r1.level).toBe("not-enough-data");
    expect(examReadiness([], {}, []).level).toBe("not-enough-data");
  });

  it("ranks weak vs strong preparation", () => {
    const u1 = SKILLS.filter((s) => s.group === "u1");
    const weak = u1.flatMap((s) => series(s.id, miss(5), { daysAgo: 1 }));
    const rw = examReadiness(["u1"], computeAllMastery(weak, NOW), weak);
    expect(rw.level).toBe("not-ready");
    expect(rw.weakest.length).toBeGreaterThan(0);

    const strong = u1.flatMap((s) => series(s.id, ok(8), { difficulty: 4, daysAgo: 1 }));
    const rs = examReadiness(["u1"], computeAllMastery(strong, NOW), strong);
    expect(rs.level).toBe("strong");
    expect(rs.score).toBeGreaterThan(0.85);
    expect(rs.untested).toEqual([]);

    const half = u1.slice(0, Math.ceil(u1.length * 0.6)).flatMap((s) => series(s.id, ok(8), { difficulty: 4, daysAgo: 1 }));
    const rh = examReadiness(["u1"], computeAllMastery(half, NOW), half);
    expect(["getting-there", "ready"]).toContain(rh.level);
    expect(rh.level).not.toBe("strong");
    expect(att({ skillId: "x" })).toBeTruthy();
  });
});
