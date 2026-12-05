import { describe, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { FROM_U2 } from "./from-u2";

describe("Foundation templates from Unit 2", () => {
  for (const t of FROM_U2) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }
});
