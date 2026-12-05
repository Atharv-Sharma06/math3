import { describe, expect, it } from "vitest";
import { DAY, MINUTE, newCard, previewIntervals, schedule } from "./scheduler";

const T0 = Date.UTC(2026, 10, 1, 12);

describe("SM-2 scheduler", () => {
  it("steps a new card through learning and graduates on Good", () => {
    let c = newCard("c1", T0);
    c = schedule(c, "good", T0);
    expect(c.phase).toBe("learning");
    expect(c.due - T0).toBe(10 * MINUTE);
    c = schedule(c, "good", c.due);
    expect(c.phase).toBe("review");
    expect(c.intervalDays).toBe(1);
  });
  it("Easy graduates immediately with a longer interval", () => {
    const c = schedule(newCard("c2", T0), "easy", T0);
    expect(c.phase).toBe("review");
    expect(c.intervalDays).toBe(4);
    expect(c.ease).toBeCloseTo(2.65);
  });
  it("Again keeps a learning card at the first step", () => {
    const c = schedule(newCard("c3", T0), "again", T0);
    expect(c.due - T0).toBe(MINUTE);
    expect(c.phase).toBe("learning");
  });
  it("review intervals grow roughly by ease and are ordered Again < Hard < Good < Easy", () => {
    let c = newCard("c4", T0);
    c = schedule(c, "easy", T0); // 4 days
    const now = c.due;
    const again = schedule(c, "again", now);
    const hard = schedule(c, "hard", now);
    const good = schedule(c, "good", now);
    const easy = schedule(c, "easy", now);
    expect(again.due).toBeLessThan(hard.due);
    expect(hard.due).toBeLessThan(good.due);
    expect(good.due).toBeLessThan(easy.due);
    expect(good.intervalDays).toBeGreaterThan(8);
    expect(good.intervalDays).toBeLessThan(13);
  });
  it("a lapse reduces ease (never below 1.3) and counts", () => {
    let c = schedule(newCard("c5", T0), "easy", T0);
    for (let i = 0; i < 10; i++) {
      c = schedule(c, "again", c.due);
      c = schedule(c, "good", c.due);
    }
    expect(c.ease).toBeGreaterThanOrEqual(1.3);
    expect(c.lapses).toBe(10);
  });
  it("intervals never exceed a year", () => {
    let c = schedule(newCard("c6", T0), "easy", T0);
    for (let i = 0; i < 20; i++) c = schedule(c, "easy", c.due);
    expect(c.intervalDays).toBeLessThanOrEqual(365);
    expect(c.due - c.lastReviewed!).toBeLessThanOrEqual(365 * DAY + 1);
  });
  it("is deterministic", () => {
    const a = schedule(schedule(newCard("same", T0), "easy", T0), "good", T0 + 4 * DAY);
    const b = schedule(schedule(newCard("same", T0), "easy", T0), "good", T0 + 4 * DAY);
    expect(a).toEqual(b);
  });
  it("previews intervals for buttons", () => {
    const p = previewIntervals(newCard("c7", T0), T0);
    expect(p.again).toBe("1m");
    expect(p.good).toBe("10m");
    expect(p.easy).toBe("4d");
  });
});
