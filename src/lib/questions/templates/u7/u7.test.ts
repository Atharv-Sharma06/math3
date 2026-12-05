import { describe, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { TEMPLATES } from "./index";

describe("Unit 7 question templates", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }
});
