import { describe, expect, it } from "vitest";
import { createRng } from "@/lib/math/rng";
import {
  GRADES,
  GRADE_RATES,
  buildPopulation,
  buildSubjects,
  captures,
  confidenceInterval,
  conservativeMoE,
  dotStacks,
  drawProportion,
  drawSample,
  fiveNumber,
  groupBalance,
  groupMeans,
  histogram,
  largeCounts,
  largestRemainder,
  marginOfError,
  mean,
  niceStep,
  niceTicks,
  randomAssignment,
  sampleProportion,
  sampleProportionAt,
  sampleSizeForMoE,
  sd,
  selfSelection,
  simulateIntervals,
  standardError,
  summarizeRuns,
} from "./stats";

describe("descriptive", () => {
  it("mean and sample sd", () => {
    expect(mean([2, 4, 6])).toBe(4);
    expect(sd([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(2.13809, 4);
    expect(sd([5])).toBe(0);
    expect(mean([])).toBeNaN();
  });

  it("five-number summary: odd and even n (median of halves)", () => {
    const odd = fiveNumber([1, 3, 5, 7, 9, 11, 13])!;
    expect([odd.min, odd.q1, odd.median, odd.q3, odd.max]).toEqual([1, 3, 7, 11, 13]);
    const even = fiveNumber([1, 2, 3, 4, 5, 6, 7, 8])!;
    expect([even.min, even.q1, even.median, even.q3, even.max]).toEqual([1, 2.5, 4.5, 6.5, 8]);
    expect(even.iqr).toBe(4);
    expect(fiveNumber([])).toBeNull();
    expect(fiveNumber([4])!.median).toBe(4);
  });

  it("flags outliers with the 1.5 IQR rule and shortens the whisker", () => {
    const f = fiveNumber([1, 2, 3, 4, 5, 6, 7, 8, 30])!;
    expect(f.outliers).toEqual([30]);
    expect(f.highWhisker).toBe(8);
    expect(f.max).toBe(30);
  });

  it("nice steps and ticks", () => {
    expect(niceStep(0.7)).toBe(1);
    expect(niceStep(1.3)).toBe(2);
    expect(niceStep(2.2)).toBe(2.5);
    expect(niceStep(3.1)).toBe(5);
    expect(niceStep(7)).toBe(10);
    expect(niceTicks(0, 10, 6)).toEqual([0, 2, 4, 6, 8, 10]);
    expect(niceTicks(0, 1, 5)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    expect(niceTicks(3, 3)).toEqual([3]);
  });

  it("histogram counts sum to n and respect bin edges", () => {
    const data = [1, 2, 2, 3, 3, 3, 4, 4, 5, 9];
    const h = histogram(data);
    expect(h.counts.reduce((a, b) => a + b, 0)).toBe(data.length);
    expect(h.start).toBeLessThanOrEqual(1);
    expect(h.start + h.width * h.counts.length).toBeGreaterThan(9);
    expect(histogram([5, 5, 5]).counts).toEqual([3]);
    expect(histogram([]).counts).toEqual([]);
  });

  it("dot stacks group equal values", () => {
    const { stacks } = dotStacks([1, 2, 2, 3, 3, 3]);
    expect(stacks).toEqual([
      { x: 1, count: 1 },
      { x: 2, count: 2 },
      { x: 3, count: 3 },
    ]);
    const binned = dotStacks([0.01, 0.012, 0.03, 0.031], 0.01);
    expect(binned.stacks.reduce((a, s) => a + s.count, 0)).toBe(4);
  });
});

describe("population and sampling methods", () => {
  const pop = buildPopulation(2024);

  it("is deterministic and has the documented structure", () => {
    expect(buildPopulation(2024).students.map((s) => s.supports)).toEqual(pop.students.map((s) => s.supports));
    expect(pop.N).toBe(400);
    for (const g of GRADES) {
      expect(pop.students.filter((s) => s.grade === g)).toHaveLength(100);
      expect(pop.truthByGrade[g]).toBeCloseTo(GRADE_RATES[g], 12);
    }
    expect(pop.truth).toBeCloseTo((0.35 + 0.5 + 0.65 + 0.8) / 4, 12);
    for (let h = 0; h < 20; h++) expect(pop.students.filter((s) => s.homeroom === h)).toHaveLength(20);
    expect(pop.students.filter((s) => s.club)).toHaveLength(100);
  });

  it("largest remainder sums to the total", () => {
    expect(largestRemainder(10, [1, 1, 1])).toEqual([4, 3, 3]);
    expect(largestRemainder(40, [100, 100, 100, 100])).toEqual([10, 10, 10, 10]);
    expect(largestRemainder(7, [100, 100, 100, 100]).reduce((a, b) => a + b, 0)).toBe(7);
    expect(largestRemainder(5, [0, 0])).toEqual([0, 0]);
  });

  it("simple random: n distinct students", () => {
    const ids = drawSample(pop, "srs", 40, createRng(1));
    expect(ids).toHaveLength(40);
    expect(new Set(ids).size).toBe(40);
  });

  it("stratified: proportional counts per grade", () => {
    const ids = drawSample(pop, "stratified", 42, createRng(2));
    expect(ids).toHaveLength(42);
    const perGrade = GRADES.map((g) => ids.filter((id) => pop.students[id]!.grade === g).length).sort();
    expect(perGrade).toEqual([10, 10, 11, 11]);
  });

  it("cluster: whole homerooms only", () => {
    const ids = drawSample(pop, "cluster", 40, createRng(3));
    expect(ids).toHaveLength(40);
    const rooms = new Set(ids.map((id) => pop.students[id]!.homeroom));
    expect(rooms.size).toBe(2);
    rooms.forEach((r) => expect(ids.filter((id) => pop.students[id]!.homeroom === r)).toHaveLength(20));
  });

  it("systematic: every k-th student from a random start", () => {
    const ids = drawSample(pop, "systematic", 40, createRng(4));
    expect(ids[1]! - ids[0]!).toBe(10);
    expect(ids.length).toBe(40);
    expect(ids[0]!).toBeLessThan(10);
    ids.slice(1).forEach((id, i) => expect(id - ids[i]!).toBe(10));
  });

  it("convenience samples are drawn only from the front rows or the club", () => {
    const front = drawSample(pop, "convenience", 30, createRng(5), "front");
    expect(Math.max(...front)).toBeLessThan(100);
    const club = drawSample(pop, "convenience", 30, createRng(5), "club");
    club.forEach((id) => expect(pop.students[id]!.club).toBe(true));
  });

  it("random methods are unbiased and convenience is biased (100 runs, fixed seeds)", () => {
    const run = (method: Parameters<typeof drawSample>[1], src?: "front" | "club") => {
      const phats = Array.from({ length: 300 }, (_, i) => sampleProportion(pop, drawSample(pop, method, 40, createRng(1000 + i), src)));
      return summarizeRuns(phats, pop.truth);
    };
    expect(Math.abs(run("srs").bias)).toBeLessThan(0.02);
    expect(Math.abs(run("stratified").bias)).toBeLessThan(0.02);
    expect(Math.abs(run("cluster").bias)).toBeLessThan(0.04);
    expect(Math.abs(run("systematic").bias)).toBeLessThan(0.02);
    expect(run("convenience", "front").bias).toBeLessThan(-0.15);
    expect(run("convenience", "club").bias).toBeGreaterThan(0.08);
    // stratifying on the attribute's driver reduces variability
    expect(run("stratified").sd).toBeLessThan(run("srs").sd);
  });

  it("sample proportion", () => {
    expect(sampleProportion(pop, [])).toBeNaN();
    const all = pop.students.map((s) => s.id);
    expect(sampleProportion(pop, all)).toBeCloseTo(pop.truth, 12);
  });
});

describe("margin of error", () => {
  it("formulas", () => {
    expect(standardError(0.5, 100)).toBeCloseTo(0.05, 12);
    expect(marginOfError(0.5, 100)).toBeCloseTo(0.1, 12);
    expect(conservativeMoE(100)).toBeCloseTo(0.1, 12);
    expect(conservativeMoE(400)).toBeCloseTo(0.05, 12);
    expect(conservativeMoE(1600) * 2).toBeCloseTo(conservativeMoE(400), 12);
    expect(marginOfError(0.3, 100)).toBeLessThan(conservativeMoE(100));
    expect(sampleSizeForMoE(0.03)).toBe(1112);
    // poll from the notes: p-hat 0.69, n = 1003 -> about 2.9%
    expect(marginOfError(0.69, 1003) * 100).toBeCloseTo(2.92, 1);
  });

  it("large counts condition", () => {
    expect(largeCounts(0.5, 20)).toBe(true);
    expect(largeCounts(0.05, 100)).toBe(false);
    expect(largeCounts(0.95, 100)).toBe(false);
  });

  it("interval and capture", () => {
    const ci = confidenceInterval(0.5, 100);
    expect(ci.lo).toBeCloseTo(0.4, 12);
    expect(ci.hi).toBeCloseTo(0.6, 12);
    expect(captures(ci, 0.55)).toBe(true);
    expect(captures(ci, 0.62)).toBe(false);
    expect(captures(ci, 0.6)).toBe(true);
  });

  it("simulated proportions are deterministic, centered on p, with sd = sqrt(p(1-p)/n)", () => {
    expect(sampleProportionAt(0.4, 50, 3)).toBe(sampleProportionAt(0.4, 50, 3));
    const ps = Array.from({ length: 600 }, (_, i) => sampleProportionAt(0.4, 100, i));
    expect(mean(ps)).toBeCloseTo(0.4, 1);
    expect(sd(ps)).toBeCloseTo(standardError(0.4, 100), 2);
    expect(drawProportion(0, 10, createRng(1))).toBe(0);
    expect(drawProportion(1, 10, createRng(1))).toBe(1);
  });

  it("about 95% of 2-SE intervals capture p", () => {
    const cis = simulateIntervals(0.5, 200, 0, 600);
    const rate = cis.filter((c) => captures(c, 0.5)).length / cis.length;
    expect(rate).toBeGreaterThan(0.92);
    expect(rate).toBeLessThan(0.98);
    expect(simulateIntervals(0.5, 200, 10, 3)).toEqual(simulateIntervals(0.5, 200, 0, 13).slice(10));
  });
});

describe("random assignment", () => {
  const subjects = buildSubjects(40, 77);
  it("has half lurking", () => {
    expect(subjects.filter((s) => s.lurking)).toHaveLength(20);
  });
  it("random assignment makes equal halves and balances the trait on average", () => {
    const diffs = Array.from({ length: 400 }, (_, i) => groupBalance(subjects, randomAssignment(subjects, createRng(i + 1))).diff);
    expect(mean(diffs)).toBeCloseTo(0, 1);
    const g = groupBalance(subjects, randomAssignment(subjects, createRng(5)));
    expect(g.nT).toBe(20);
    expect(g.nC).toBe(20);
  });
  it("self-selection is unbalanced and fakes an effect when the true effect is zero", () => {
    const diffs = Array.from({ length: 300 }, (_, i) => groupBalance(subjects, selfSelection(subjects, createRng(i + 1))).diff).filter(Number.isFinite);
    expect(mean(diffs)).toBeGreaterThan(0.5);
    const fake = Array.from({ length: 300 }, (_, i) => groupMeans(subjects, selfSelection(subjects, createRng(i + 1)), 0).diff).filter(Number.isFinite);
    expect(mean(fake)).toBeGreaterThan(6);
    const fairRuns = Array.from({ length: 300 }, (_, i) => groupMeans(subjects, randomAssignment(subjects, createRng(i + 1)), 0).diff);
    expect(Math.abs(mean(fairRuns))).toBeLessThan(1);
  });
  it("recovers a true effect under random assignment", () => {
    const fairRuns = Array.from({ length: 300 }, (_, i) => groupMeans(subjects, randomAssignment(subjects, createRng(i + 1)), 8).diff);
    expect(mean(fairRuns)).toBeCloseTo(8, 0);
  });
  it("handles empty groups", () => {
    const g = groupBalance(subjects, new Set());
    expect(g.nT).toBe(0);
    expect(g.propT).toBeNaN();
  });
});
