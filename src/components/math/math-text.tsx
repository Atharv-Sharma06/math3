"use client";

import { Fragment, memo, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Tex } from "./tex";

/**
 * Renders RichText (see lib/questions/types.ts): markdown-lite with
 * $inline$ and $$display$$ KaTeX math, **bold**, *italic*, `code`,
 * paragraphs and "- " / "1. " lists.
 */

type Inline = { t: "text"; v: string } | { t: "math"; v: string } | { t: "dmath"; v: string };

function splitMath(src: string): Inline[] {
  const out: Inline[] = [];
  let i = 0;
  let buf = "";
  while (i < src.length) {
    const ch = src[i]!;
    if (ch === "\\" && src[i + 1] === "$") {
      buf += "$";
      i += 2;
      continue;
    }
    if (ch === "$") {
      const display = src[i + 1] === "$";
      const open = display ? 2 : 1;
      let j = i + open;
      let found = -1;
      while (j < src.length) {
        if (src[j] === "\\" && src[j + 1] === "$") {
          j += 2;
          continue;
        }
        if (src[j] === "$" && (!display || src[j + 1] === "$")) {
          found = j;
          break;
        }
        j++;
      }
      if (found === -1) {
        buf += ch;
        i++;
        continue;
      }
      if (buf) out.push({ t: "text", v: buf });
      buf = "";
      const body = src.slice(i + open, found);
      out.push({ t: display ? "dmath" : "math", v: body });
      i = found + open;
      continue;
    }
    buf += ch;
    i++;
  }
  if (buf) out.push({ t: "text", v: buf });
  return out;
}

function renderEmphasis(text: string, keyBase: string): ReactNode[] {
  // **bold**, *italic*, `code`
  const nodes: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*\s][^*]*?)\*|`([^`]+)`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    if (m[2] !== undefined) nodes.push(<strong key={`${keyBase}b${k++}`}>{m[2]}</strong>);
    else if (m[3] !== undefined) nodes.push(<em key={`${keyBase}i${k++}`}>{m[3]}</em>);
    else if (m[4] !== undefined) nodes.push(<code key={`${keyBase}c${k++}`}>{m[4]}</code>);
    last = m.index + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function renderInline(src: string, keyBase: string): ReactNode[] {
  return splitMath(src).map((part, idx) => {
    const key = `${keyBase}-${idx}`;
    if (part.t === "math") return <Tex key={key}>{part.v}</Tex>;
    if (part.t === "dmath") return <Tex key={key} display>{part.v}</Tex>;
    return <Fragment key={key}>{renderEmphasis(part.v, key)}</Fragment>;
  });
}

type Block = { t: "p"; lines: string[] } | { t: "ul"; items: string[] } | { t: "ol"; items: string[] } | { t: "display"; v: string };

function parseBlocks(src: string): Block[] {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let cur: Block | null = null;
  const flush = () => {
    if (cur) blocks.push(cur);
    cur = null;
  };
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i]!;
    const line = raw.trim();
    if (line === "") {
      flush();
      continue;
    }
    // Stand-alone display math block (may span lines).
    if (line.startsWith("$$")) {
      let body = line;
      while (!(body.length > 3 && body.trim().endsWith("$$")) && i + 1 < lines.length) {
        i++;
        body += "\n" + lines[i]!;
      }
      if (body.trim().endsWith("$$") && body.trim().startsWith("$$") && body.trim().length >= 4) {
        flush();
        blocks.push({ t: "display", v: body.trim().slice(2, -2) });
        continue;
      }
    }
    const ul = /^[-•]\s+(.*)$/.exec(line);
    const ol = /^\d+[.)]\s+(.*)$/.exec(line);
    if (ul) {
      if (!cur || cur.t !== "ul") {
        flush();
        cur = { t: "ul", items: [] };
      }
      (cur as { t: "ul"; items: string[] }).items.push(ul[1]!);
    } else if (ol) {
      if (!cur || cur.t !== "ol") {
        flush();
        cur = { t: "ol", items: [] };
      }
      (cur as { t: "ol"; items: string[] }).items.push(ol[1]!);
    } else {
      if (!cur || cur.t !== "p") {
        flush();
        cur = { t: "p", lines: [] };
      }
      (cur as { t: "p"; lines: string[] }).lines.push(line);
    }
  }
  flush();
  return blocks;
}

export const MathText = memo(function MathText({
  children,
  className,
  inline = false,
}: {
  children: string;
  className?: string;
  /** Render without block wrappers (for buttons, labels, options). */
  inline?: boolean;
}) {
  if (inline) return <span className={className}>{renderInline(children.replace(/\n+/g, " "), "in")}</span>;
  const blocks = parseBlocks(children);
  return (
    <div className={cn("[&>*+*]:mt-[0.8em]", className)}>
      {blocks.map((b, i) => {
        if (b.t === "display") return <Tex key={i} display>{b.v}</Tex>;
        if (b.t === "ul")
          return (
            <ul key={i} className="ml-5 list-disc space-y-1">
              {b.items.map((it, j) => (
                <li key={j}>{renderInline(it, `${i}-${j}`)}</li>
              ))}
            </ul>
          );
        if (b.t === "ol")
          return (
            <ol key={i} className="ml-5 list-decimal space-y-1">
              {b.items.map((it, j) => (
                <li key={j}>{renderInline(it, `${i}-${j}`)}</li>
              ))}
            </ol>
          );
        return <p key={i}>{renderInline(b.lines.join(" "), `${i}`)}</p>;
      })}
    </div>
  );
});
