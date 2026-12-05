"use client";

import katex from "katex";
import { memo, useMemo } from "react";
import { cn } from "@/lib/utils";

const cache = new Map<string, string>();

export function renderTex(tex: string, display = false): string {
  const key = `${display ? "D" : "I"}${tex}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  let html: string;
  try {
    html = katex.renderToString(tex, {
      displayMode: display,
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
  className,
}: {
  children: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => renderTex(children, display), [children, display]);
  const Tag = display ? "div" : "span";
  return <Tag className={cn(display && "overflow-x-auto", className)} dangerouslySetInnerHTML={{ __html: html }} />;
});
