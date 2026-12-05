import { describe, expect, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { FROM_U4 } from "./from-u4";
import { lintTemplates } from "../u4/u4-lint";

describe("Foundation templates owned by unit 4", () => {
  for (const t of FROM_U4) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }

  for (const t of FROM_U4) {
    it(`${t.id} has clean formatting`, () => {
      lintTemplates([t]);
    });
  }

  it("covers f.pythagorean with unique ids", () => {
    expect(FROM_U4.length).toBeGreaterThanOrEqual(3);
    expect(FROM_U4.every((t) => t.skillId === "f.pythagorean")).toBe(true);
    expect(new Set(FROM_U4.map((t) => t.id)).size).toBe(FROM_U4.length);
  });
});
