/**
 * Audit dump (skipped unless AUDIT_UNIT is set).
 *
 *   AUDIT_UNIT=u3 AUDIT_OUT=/tmp/u3.md AUDIT_SEEDS=3 npx vitest run src/lib/questions/audit.test.ts
 *
 * Writes a human-readable Markdown file with sample questions for every template
 * of a unit (or "f" for foundations) at every supported difficulty: prompt,
 * diagram summary, answer, hints, solution and distractors — so a reviewer can
 * check the actual mathematics, not just the code.
 */
import fs from "node:fs";
import { describe, it } from "vitest";
import { createRng, hashString } from "@/lib/math/rng";
import { TEMPLATES, generateQuestion } from "./registry";
import type { AnswerSpec, Difficulty } from "./types";

const UNIT = process.env.AUDIT_UNIT;
const OUT = process.env.AUDIT_OUT;
const SEEDS = Number(process.env.AUDIT_SEEDS ?? 3);

function answerText(a: AnswerSpec): string {
  switch (a.kind) {
    case "choice":
      return `choice → ${a.correct}\n${a.options.map((o) => `  - [${o.id}] ${o.label}${o.misconception ? `  (${o.misconception})` : ""}`).join("\n")}`;
    case "multi":
      return `multi → ${a.correct.join(", ")}\n${a.options.map((o) => `  - [${o.id}] ${o.label}`).join("\n")}`;
    case "match":
      return `match → ${JSON.stringify(a.pairs)}\n  left: ${a.left.map((l) => `[${l.id}] ${l.label}`).join(" | ")}\n  right: ${a.right.map((r) => `[${r.id}] ${r.label}`).join(" | ")}`;
    case "composite":
      return a.parts.map((p) => `part ${p.id} (${p.label}): ${answerText(p.answer)}`).join("\n");
    default:
      return JSON.stringify(a, (_k, v) => (v === Infinity ? "inf" : v === -Infinity ? "-inf" : v));
  }
}

describe.skipIf(!UNIT)("audit dump", () => {
  it(`dumps ${UNIT}`, () => {
    const templates = TEMPLATES.filter((t) => t.skillId.split(".")[0] === UNIT);
    const lines: string[] = [`# Question audit sample — ${UNIT} (${templates.length} templates, ${SEEDS} seeds per level)\n`];
    for (const t of templates) {
      lines.push(`\n## ${t.id} — ${t.title}\n`);
      for (const d of t.difficulties) {
        const rng = createRng(hashString(`audit|${t.id}|${d}`));
        for (let i = 0; i < SEEDS; i++) {
          const seed = rng.int(1, 1_000_000_000);
          const q = generateQuestion(t.id, d as Difficulty, seed);
          lines.push(`### d${d} seed ${seed}`);
          lines.push(`**Prompt:** ${q.prompt}`);
          if (q.diagram) lines.push(`**Diagram:** ${JSON.stringify(q.diagram).slice(0, 600)}`);
          lines.push(`**Answer:** \`${q.answerDisplay}\`\n\n\`\`\`\n${answerText(q.answer)}\n\`\`\``);
          lines.push(`**Hints:**\n${q.hints.map((h, j) => `${j + 1}. ${h}`).join("\n")}`);
          lines.push(`**Solution:**\n${q.solution.map((s, j) => `${j + 1}. ${s.text}${s.math ? `  [$${s.math}$]` : ""}`).join("\n")}`);
          if (q.distractors?.length) lines.push(`**Distractors:** ${q.distractors.map((x) => `\`${x.value}\` (${x.misconception})`).join("; ")}`);
          lines.push("");
        }
      }
    }
    if (OUT) fs.writeFileSync(OUT, lines.join("\n"));
  });
});
