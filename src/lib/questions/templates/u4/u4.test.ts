import { describe, expect, it } from "vitest";
import { verifyTemplates } from "../../testing";
import { getSkill } from "@/lib/curriculum";
import { TEMPLATES } from "./index";
import { lintTemplates } from "./u4-lint";

describe("Unit 4 question templates", () => {
  for (const t of TEMPLATES) {
    it(`${t.id} generates valid, self-consistent questions`, () => {
      verifyTemplates([t], { seeds: 150 });
    });
  }

  for (const t of TEMPLATES) {
    it(`${t.id} has clean formatting and diagrams that fit their windows`, () => {
      lintTemplates([t]);
    });
  }

  it("covers every unit 4 skill and every difficulty level", () => {
    const skills = [
      "u4.circle-measures",
      "u4.circle-equation",
      "u4.circle-from-conditions",
      "u4.circle-complete-square",
      "u4.sphere",
      "u4.prism-cylinder",
      "u4.slant-height",
      "u4.pyramid-cone",
      "u4.composite-solids",
      "u4.poly-geometry",
      "u4.cross-sections",
    ];
    for (const s of skills) {
      expect(getSkill(s), s).toBeDefined();
      expect(TEMPLATES.some((t) => t.skillId === s), `no template for ${s}`).toBe(true);
    }
    for (const d of [1, 2, 3, 4, 5] as const) {
      expect(TEMPLATES.some((t) => t.difficulties.includes(d)), `difficulty ${d} uncovered`).toBe(true);
    }
    const ids = TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
