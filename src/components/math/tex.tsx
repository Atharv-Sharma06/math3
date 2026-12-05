"use client";

import katex from "katex";
import { memo, useMemo } from "react";
import { cn } from "@/lib/utils";

const cache = new Map<string, string>();

/**
 * Adds break points to a top-level expression: \allowbreak after each \quad,
 * \qquad and list gap ",\ ", and between the words of a plain \text{...}. Nothing inside braces
 * changes, so a list of equations or a phrase can wrap onto the next line.
 */
export function addLineBreaks(tex: string): string {
  let depth = 0;
  let out = "";
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    if (c === "\\") {
      const m = /^\\(?:[A-Za-z]+|.)/.exec(tex.slice(i));
      const cmd = m ? m[0] : c;
      if (depth === 0 && cmd === "\\text") {
        // \text{plain words} -> \text{plain}\allowbreak\text{ words}
        const body = /^\{([^{}$\\]*)\}/.exec(tex.slice(i + cmd.length));
        if (body && /\S\s+\S/.test(body[1])) {
          out += body[1]
            .split(/(?=\s)/)
            .map((w) => `\\text{${w}}`)
            .join("\\allowbreak ");
          i += cmd.length + body[0].length - 1;
          continue;
        }
      }
      out += cmd;
      i += cmd.length - 1;
      const listGap = cmd === "\\ " && /[,;]\s*\\ $/.test(out);
      if (depth === 0 && (cmd === "\\quad" || cmd === "\\qquad" || listGap)) out += "\\allowbreak ";
      continue;
    }
    if (c === "{") depth++;
    else if (c === "}") depth = Math.max(0, depth - 1);
    out += c;
  }
  return out;
}

/**
 * display: a centered block that never wraps (KaTeX display mode).
 * "wrap": the same look, but long lines may break after =, +, − and similar
 * signs and after \quad, the way inline math does. Used for the notes, where
 * equations must stay readable on a phone.
 */
export function renderTex(tex: string, display: boolean | "wrap" = false): string {
  const key = `${display === "wrap" ? "W" : display ? "D" : "I"}${tex}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  let html: string;
  try {
    html = katex.renderToString(display === "wrap" ? `\\displaystyle ${addLineBreaks(tex)}` : tex, {
      displayMode: display === true,
      throwOnError: false,
      strict: "ignore",
      trust: false,
      output: "htmlAndMathml",
      macros: { "\\R": "\\mathbb{R}" },
    });
  } catch {
    html = `<span class="text-danger">${tex.replace(/</g, "&lt;")}</span>`;
  }
  if (cache.size > 4000) cache.clear();
  cache.set(key, html);
  return html;
}

/** Render a LaTeX string with KaTeX. */
export const Tex = memo(function Tex({
  children,
  display = false,
  wrap = false,
  className,
}: {
  children: string;
  display?: boolean;
  /** With display: let a long equation break onto more lines instead of scrolling sideways. */
  wrap?: boolean;
  className?: string;
}) {
  const mode = display && wrap ? "wrap" : display;
  const html = useMemo(() => renderTex(children, mode), [children, mode]);
  const Tag = display ? "div" : "span";
  return <Tag className={cn(display && "overflow-x-auto", mode === "wrap" && "tex-wrap", className)} dangerouslySetInnerHTML={{ __html: html }} />;
});
