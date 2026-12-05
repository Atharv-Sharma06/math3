// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND"); } }));

import SourcesPage from "./page";
import LabIndexPage from "../lab/page";
import { generateStaticParams } from "../lab/[tool]/page";
import { TOOL_INFO } from "../lab/tool-info";
import { VISUALS, LAB_TOOLS } from "@/lib/content/visuals";
import { SOURCE_DISCREPANCIES } from "@/lib/curriculum/source-notes.generated";
import { GUIDE_FINDINGS } from "@/lib/curriculum/study-guide-audit";

describe("sources page", () => {
  const html = renderToStaticMarkup(<SourcesPage />);
  it("renders sections, every discrepancy and the study-guide audit", () => {
    expect(html).toContain("Audit of your study guide");
    expect((html.match(/What to use instead\. /g) ?? []).length).toBe(GUIDE_FINDINGS.length);
    expect(html).toContain("Corrections to the teacher&#x27;s materials");
    expect((html.match(/Correction\. /g) ?? []).length).toBe(SOURCE_DISCREPANCIES.length);
    expect(html).toContain("50 operational items");
  });
});

describe("lab", () => {
  it("has usage notes for all 35 visuals and a static param each", () => {
    const keys = Object.keys(VISUALS);
    expect(keys.length).toBe(35);
    expect(Object.keys(TOOL_INFO).sort()).toEqual([...keys].sort());
    for (const k of keys) expect(TOOL_INFO[k as keyof typeof TOOL_INFO].howTo.length).toBeGreaterThan(0);
    expect(generateStaticParams().map((p) => p.tool).sort()).toEqual([...keys].sort());
  });
  it("index lists the 15 lab tools", () => {
    const html = renderToStaticMarkup(<LabIndexPage />);
    for (const k of LAB_TOOLS) expect(html).toContain(`href="/lab/${k}"`);
    expect((html.match(/href="\/lab\//g) ?? []).length).toBe(35);
  });
});
