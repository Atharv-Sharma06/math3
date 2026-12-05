import { describe, expect, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { TEMPLATES } from "./index";
import { lintTemplate } from "./lint";

describe("Unit 1 question templates", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
    it(`${t.id} text reads cleanly (no 1x, + -, x^{1}, glued coefficients ...)`, () => {
      expect(lintTemplate(t).slice(0, 5)).toEqual([]);
    });
  }
});
