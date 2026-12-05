import katex from "katex";
import { describe, expect, it } from "vitest";
import { NOTES } from "@/content/notes";
import { allBlocks } from "@/lib/notes";
import { addLineBreaks, renderTex } from "./tex";

describe("addLineBreaks", () => {
  it("adds a break after top-level \\quad and \\qquad only", () => {
    expect(addLineBreaks(String.raw`a=1,\quad b=2\qquad c`)).toBe(String.raw`a=1,\quad\allowbreak  b=2\qquad\allowbreak  c`);
    expect(addLineBreaks(String.raw`\text{a\quad b}\quad x`)).toBe(String.raw`\text{a\quad b}\quad\allowbreak  x`);
    expect(addLineBreaks(String.raw`\left\{ x \quad y \right.`)).toBe(String.raw`\left\{ x \quad\allowbreak  y \right.`);
    expect(addLineBreaks(String.raw`\quadrant`)).toBe(String.raw`\quadrant`);
    expect(addLineBreaks(String.raw`(1,2),\ (3,4);\ (5,6)\ \text{cm}`)).toBe(String.raw`(1,2),\ \allowbreak (3,4);\ \allowbreak (5,6)\ \text{cm}`);
  });

  it("splits a plain top-level \\text into words", () => {
    expect(addLineBreaks(String.raw`x \text{has two zeros} y`)).toBe(String.raw`x \text{has}\allowbreak \text{ two}\allowbreak \text{ zeros} y`);
    expect(addLineBreaks(String.raw`\text{one}`)).toBe(String.raw`\text{one}`);
    expect(addLineBreaks(String.raw`\text{if $x$ is big}`)).toBe(String.raw`\text{if $x$ is big}`);
    expect(addLineBreaks(String.raw`\frac{\text{a b}}{2}`)).toBe(String.raw`\frac{\text{a b}}{2}`);
  });

  it("lets a long equation break into pieces", () => {
    const pieces = (html: string) => (html.match(/class="katex-base"/g) ?? []).length;
    expect(pieces(renderTex(String.raw`a=1,\quad b=2,\quad c=3`, "wrap"))).toBeGreaterThan(pieces(renderTex(String.raw`a=1,\quad b=2,\quad c=3`, false)));
    expect(renderTex("x", "wrap")).not.toContain("katex-display");
  });
});

describe("every notes equation renders in wrap mode", () => {
  it("has no KaTeX errors", () => {
    const bad: string[] = [];
    for (const note of NOTES) {
      for (const b of allBlocks(note)) {
        const texs = b.type === "equation" ? [b.latex] : b.type === "example" ? b.steps.flatMap((s) => (s.math ? [s.math] : [])) : [];
        for (const t of texs) {
          try {
            katex.renderToString(String.raw`\displaystyle ` + addLineBreaks(t), { throwOnError: true, strict: "ignore", macros: { "\\R": "\\mathbb{R}" } });
          } catch (e) {
            bad.push(`${note.id}: ${t} (${(e as Error).message.slice(0, 80)})`);
          }
        }
      }
    }
    expect(bad).toEqual([]);
  });
});
