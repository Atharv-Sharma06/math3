import { describe, expect, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { FROM_GUIDE } from "./from-guide";

describe("Foundation templates from the study guide", () => {
  for (const t of FROM_GUIDE) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }

  it("has the expected template ids", () => {
    expect(FROM_GUIDE.map((t) => t.id).sort()).toEqual([
      "f.right-triangle-trig.find-angle",
      "f.right-triangle-trig.find-side",
      "f.right-triangle-trig.word-problem",
      "f.solve-linear.inequality",
    ]);
  });
});
