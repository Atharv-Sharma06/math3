/**
 * Best-effort LaTeX preview of what a student typed, so they can see how the
 * engine reads "1/2x" or "sqrt3/2" before submitting.
 */
import type { AnswerSpec } from "@/lib/questions/types";
import { normalizeText, parseExpression, splitTopLevel } from "@/lib/questions/validate/parse";

function exprTex(s: string, vars: string[]): string | null {
  try {
    return parseExpression(s, vars).node.toTex({ parenthesis: "keep", implicit: "hide" });
  } catch {
    return null;
  }
}

function variablesFor(spec: AnswerSpec): string[] {
  if (spec.kind === "expression" || spec.kind === "equation") return spec.variables;
  return [];
}

export function previewTex(spec: AnswerSpec, raw: string): string | null {
  const text = raw.trim();
  if (!text) return null;
  const vars = variablesFor(spec);
  switch (spec.kind) {
    case "numeric":
      return exprTex(text.replace(/^[a-z]\s*=\s*/i, "").replace(/[$,%°]/g, ""), []);
    case "expression": {
      const sides = splitTopLevel(normalizeText(text), /^=(?!=)/);
      const body = sides.length === 2 ? sides[1]! : text;
      const t = exprTex(body, vars);
      return t && sides.length === 2 ? `${sides[0]!.trim().replace(/\^-1/g, "^{-1}")} = ${t}` : t;
    }
    case "equation": {
      const sides = splitTopLevel(normalizeText(text), /^=(?!=)/);
      if (sides.length !== 2) return exprTex(text, vars);
      const a = exprTex(sides[0]!, vars);
      const b = exprTex(sides[1]!, vars);
      return a && b ? `${a} = ${b}` : null;
    }
    case "set": {
      const n = normalizeText(text);
      if (/no solution|none|∅/i.test(n)) return "\\varnothing";
      const items = splitTopLevel(n.replace(/^\{|\}$/g, ""), /^(\s*,\s*|\s*;\s*|\s+or\s+|\s+and\s+)/i);
      const parts = items.map((it) => {
        const cleaned = it.replace(/^\s*[a-z]\s*=\s*/i, "");
        if (cleaned.includes("±")) {
          const [a, b] = cleaned.split("±");
          const ta = a && a.trim() ? exprTex(a.trim().replace(/^\(/, ""), []) : "";
          const tb = exprTex((b ?? "").trim().replace(/\)\s*(\/.*)?$/, ""), []);
          return tb !== null ? `${ta ?? ""}\\pm ${tb}` : null;
        }
        return exprTex(cleaned, []);
      });
      return parts.every((p) => p !== null) ? parts.join(",\\ ") : null;
    }
    case "interval":
      return normalizeText(text)
        .replace(/-inf/g, "-\\infty")
        .replace(/\binf\b/g, "\\infty")
        .replace(/<=/g, "\\le ")
        .replace(/>=/g, "\\ge ")
        .replace(/!=/g, "\\ne ")
        .replace(/\s+[uU]\s+|∪/g, " \\cup ")
        .replace(/\bor\b/g, "\\text{ or }")
        .replace(/\band\b/g, "\\text{ and }");
    case "point":
    case "points": {
      const n = normalizeText(text);
      return n.replace(/sqrt\(([^()]*)\)/g, "\\sqrt{$1}").replace(/pi/g, "\\pi");
    }
    default:
      return null;
  }
}
