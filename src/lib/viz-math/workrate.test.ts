import { describe, expect, it } from "vitest";
import { combinedTime, hoursMinutes, jobDone, netTimeAgainst, soloTimeFromTogether } from "./workrate";

describe("work rate", () => {
  it("combined time is exact", () => {
    expect(combinedTime(6, 3).toString()).toBe("2");
    expect(combinedTime(4, 6).toString()).toBe("12/5");
    expect(combinedTime(5, 7).toString()).toBe("35/12");
  });
  it("rates add: 1/a + 1/b = 1/t", () => {
    const t = combinedTime(9, 12);
    expect(1 / 9 + 1 / 12).toBeCloseTo(1 / t.toNumber(), 12);
  });
  it("drain / working against", () => {
    expect(netTimeAgainst(3, 6)?.toString()).toBe("6");
    expect(netTimeAgainst(4, 6)?.toString()).toBe("12");
    expect(netTimeAgainst(6, 6)).toBeNull();
    expect(netTimeAgainst(6, 4)).toBeNull();
  });
  it("solve for the other worker", () => {
    expect(soloTimeFromTogether(6, 2)?.toString()).toBe("3");
    expect(soloTimeFromTogether(10, 4)?.toString()).toBe("20/3");
    expect(soloTimeFromTogether(5, 5)).toBeNull();
    expect(soloTimeFromTogether(5, 7)).toBeNull();
    expect(soloTimeFromTogether(5, 0)).toBeNull();
    // round trip
    const b = soloTimeFromTogether(8, 3)!;
    expect(combinedTime(8, b).toString()).toBe("3");
  });
  it("job done reaches exactly 1 at the combined time", () => {
    const t = combinedTime(4, 6).toNumber();
    expect(jobDone(t, 4, 6, "together").total).toBeCloseTo(1, 12);
    const n = netTimeAgainst(4, 6)!.toNumber();
    expect(jobDone(n, 4, 6, "against").total).toBeCloseTo(1, 12);
  });
  it("hoursMinutes", () => {
    expect(hoursMinutes(2.4)).toBe("2 h 24 min");
    expect(hoursMinutes(3)).toBe("3 h");
    expect(hoursMinutes(0.5)).toBe("30 min");
  });
});
