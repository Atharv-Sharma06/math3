import { describe, expect, it } from "vitest";
import { computeAllMastery } from "@/lib/mastery/model";
import { DAY, NOW, miss, ok, series, stateWith } from "@/lib/mastery/testkit";
import { addDays, daysBetween, startOfDay } from "@/lib/mastery/dates";
import { SKILLS } from "@/lib/curriculum";
import { adjustPlan, generatePlan, summarizePlan } from "./generate";
import type { PlannerInput } from "./types";

const today = startOfDay(NOW);
const input = (p: Partial<PlannerInput> = {}): PlannerInput => ({
  title: "Unit 1 test",
  examDate: addDays(today, 14),
  unitIds: ["u1"],
  minutesPerDay: 45,
  studyDays: [0, 1, 2, 3, 4, 5, 6],
  intensity: "standard",
  startDate: today,
  ...p,
});
const attempts = [...series("f.solve-linear", miss(6), { daysAgo: 2 }), ...series("u1.function-notation", ok(4), { difficulty: 2, daysAgo: 2 })];
const state = stateWith(attempts);
const masteries = computeAllMastery(attempts, NOW);

describe("generatePlan", () => {
  it("fits minutes per day, sums correctly, and is deterministic", () => {
    const a = generatePlan(input(), state, masteries, NOW);
    const b = generatePlan(input(), state, masteries, NOW);
    expect(a).toEqual(b);
    expect(a.days).toHaveLength(15);
    for (const d of a.days) {
      expect(d.totalMin).toBeLessThanOrEqual(45);
      expect(d.totalMin).toBe(d.items.reduce((s, i) => s + i.minutes, 0));
      for (const it of d.items) {
        expect(it.minutes).toBeGreaterThan(0);
        expect(it.href.startsWith("/")).toBe(true);
        expect(it.reason.length).toBeGreaterThan(0);
      }
    }
    const ids = a.days.flatMap((d) => d.items.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("uses only the chosen weekdays", () => {
    const p = generatePlan(input({ studyDays: [1, 3], examDate: addDays(today, 20) }), state, masteries, NOW);
    for (const d of p.days) {
      const wd = new Date(d.date).getDay();
      if (![1, 3].includes(wd)) {
        expect(d.items).toEqual([]);
        expect(d.rest).toBe(true);
      }
    }
    expect(p.days.some((d) => d.items.length > 0)).toBe(true);
  });

  it("schedules a practice exam 2-3 days out, a lighter eve, and prerequisites before dependents", () => {
    const p = generatePlan(input(), state, masteries, NOW);
    const examIdx = p.days.length - 1;
    const mock = p.days.findIndex((d) => d.items.some((i) => i.kind === "exam"));
    expect([examIdx - 3, examIdx - 2]).toContain(mock);
    const eve = p.days[examIdx - 1]!;
    expect(eve.totalMin).toBeLessThan(45);
    expect(eve.items.some((i) => i.kind === "lesson")).toBe(false);
    const firstPrereq = p.days.findIndex((d) => d.items.some((i) => i.skillIds.includes("f.solve-linear")));
    const firstDependent = p.days.findIndex((d) => d.items.some((i) => i.skillIds.includes("u1.inverse-algebraic")));
    expect(firstPrereq).toBeGreaterThanOrEqual(0);
    if (firstDependent >= 0) expect(firstPrereq).toBeLessThanOrEqual(firstDependent);
  });

  it("inserts breaks on long days and a weekly rest day with 6+ study days", () => {
    const p = generatePlan(input({ minutesPerDay: 90, examDate: addDays(today, 20) }), state, masteries, NOW);
    expect(p.days.some((d) => d.items.some((i) => i.kind === "break"))).toBe(true);
    for (const d of p.days) expect(d.totalMin).toBeLessThanOrEqual(90);
    const first = p.days.slice(0, 7);
    expect(first.filter((d) => d.rest).length).toBe(1);
  });

  it("handles edge cases", () => {
    expect(generatePlan(input({ examDate: today }), state, masteries, NOW).days).toHaveLength(1);
    const tomorrow = generatePlan(input({ examDate: addDays(today, 1) }), state, masteries, NOW);
    expect(tomorrow.days).toHaveLength(2);
    expect(tomorrow.days[0]!.totalMin).toBeLessThan(45);
    expect(generatePlan(input({ examDate: addDays(today, -3) }), state, masteries, NOW).days).toEqual([]);
    const none = generatePlan(input({ studyDays: [] }), state, masteries, NOW);
    expect(none.days.every((d) => d.items.length === 0 && d.rest)).toBe(true);
    expect(summarizePlan(none).warnings.length).toBeGreaterThan(0);
    const zero = generatePlan(input({ minutesPerDay: 0 }), state, masteries, NOW);
    expect(zero.days.every((d) => d.items.length === 0)).toBe(true);
  });

  it("does not overfill when everything is mastered", () => {
    const all = SKILLS.filter((s) => s.group === "u1" || s.group === "f").flatMap((s) => series(s.id, ok(8), { difficulty: 4, daysAgo: 1 }));
    const m = computeAllMastery(all, NOW);
    const p = generatePlan(input({ examDate: addDays(today, 8) }), stateWith(all), m, NOW);
    expect(p.days.some((d) => d.items.some((i) => i.kind === "lesson"))).toBe(false);
    for (const d of p.days.slice(0, 5)) expect(d.totalMin).toBeLessThan(45);
  });

  it("intensity changes difficulty", () => {
    const diff = (i: PlannerInput["intensity"]) =>
      generatePlan(input({ intensity: i }), state, masteries, NOW).days.flatMap((d) => d.items).find((x) => x.skillIds[0] === "f.solve-linear" && x.difficulty)!.difficulty!;
    expect(diff("review")).toBeLessThanOrEqual(diff("standard"));
    expect(diff("challenge")).toBeGreaterThanOrEqual(diff("standard"));
  });
});

describe("adjustPlan", () => {
  it("keeps past days and completed items, regenerates the rest within budget", () => {
    const plan = generatePlan(input({ startDate: addDays(today, -2), examDate: addDays(today, 12) }), state, masteries, NOW);
    const pastBefore = plan.days.filter((d) => d.date < today);
    const todayDay = plan.days.find((d) => d.date === today)!;
    const doneItem = todayDay.items.find((i) => i.kind !== "break")!;
    doneItem.done = true;
    const adj = adjustPlan(plan, state, masteries, NOW);
    expect(adj.days.filter((d) => d.date < today)).toEqual(pastBefore);
    const t = adj.days.find((d) => d.date === today)!;
    expect(t.items.find((i) => i.id === doneItem.id)?.done).toBe(true);
    for (const d of adj.days) expect(d.totalMin).toBeLessThanOrEqual(45);
    expect(daysBetween(adj.days[0]!.date, adj.days[adj.days.length - 1]!.date) + 1).toBe(adj.days.length);
    expect(adj.updatedAt).toBe(NOW);
  });

  it("returns only past days once the exam has passed", () => {
    const plan = generatePlan(input({ startDate: addDays(today, -10), examDate: addDays(today, -1) }), state, masteries, NOW);
    expect(adjustPlan(plan, state, masteries, NOW).days.every((d) => d.date < today)).toBe(true);
    expect(DAY).toBeGreaterThan(0);
  });
});
