import { describe, expect, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { lintTemplate } from "../u1/lint";
import { FROM_U1 } from "./from-u1";

describe("Foundation question templates (from Unit 1)", () => {
  for (const t of FROM_U1) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
    it(`${t.id} text reads cleanly`, () => {
      expect(lintTemplate(t).slice(0, 5)).toEqual([]);
    });
  }
});
