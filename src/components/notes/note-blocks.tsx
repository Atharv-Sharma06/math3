"use client";

import { AlertTriangle, BookMarked, Eye, HelpCircle, Lightbulb, Sparkles, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { Visual } from "@/components/viz/visual";
import type { NoteBlock } from "@/lib/content/notes-types";
import type { EquationBlock } from "@/lib/notes";
import { cn } from "@/lib/utils";

export function NoteText({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("notes-prose", className)}>
      <MathText>{children}</MathText>
    </div>
  );
}

export function NoteBlocks({ blocks }: { blocks: NoteBlock[] }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      {blocks.map((b, i) => (
        <NoteBlockView key={i} block={b} />
      ))}
    </div>
  );
}

function NoteBlockView({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case "text":
      return <NoteText>{block.text}</NoteText>;
    case "list":
      return <NoteList ordered={block.ordered} items={block.items} />;
    case "term":
      return <TermBlock term={block.term} meaning={block.meaning} example={block.example} />;
    case "equation":
      return <EquationCard eq={block} />;
    case "example":
      return <ExampleBlock block={block} />;
    case "table":
      return <NoteTable headers={block.headers} rows={block.rows} caption={block.caption} />;
    case "callout":
      return <NoteCallout tone={block.tone} text={block.text} />;
    case "visual":
      return (
        <div className="rounded-lg border border-border bg-surface p-3 sm:p-4">
          <Visual visual={block.visual} />
        </div>
      );
    case "try":
      return <TryBlock prompt={block.prompt} answer={block.answer} hint={block.hint} />;
  }
}

function NoteList({ ordered, items }: { ordered?: boolean; items: Extract<NoteBlock, { type: "list" }>["items"] }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={cn("notes-prose notes-list", ordered ? "list-decimal" : "list-disc")}>
      {items.map((item, i) =>
        typeof item === "string" ? (
          <li key={i}>
            <MathText inline>{item}</MathText>
          </li>
        ) : (
          <li key={i}>
            <MathText inline>{item.text}</MathText>
            <ul className="notes-list list-[circle]">
              {item.sub.map((s, j) => (
                <li key={j}>
                  <MathText inline>{s}</MathText>
                </li>
              ))}
            </ul>
          </li>
        ),
      )}
    </Tag>
  );
}

function TermBlock({ term, meaning, example }: { term: string; meaning: string; example?: string }) {
  return (
    <div className="rounded-r-md border-l-2 border-accent/70 bg-surface py-2.5 pl-4 pr-3">
      <p className="notes-prose">
        <dfn className="font-semibold not-italic text-fg">
          <MathText inline>{term}</MathText>
        </dfn>
        <span className="text-muted"> — </span>
        <MathText inline>{meaning}</MathText>
      </p>
      {example && (
        <p className="notes-prose mt-1 text-[15px] text-fg-2">
          <span className="font-medium text-muted">Example: </span>
          <MathText inline>{example}</MathText>
        </p>
      )}
    </div>
  );
}

/** True when a symbol is long enough (counting visible characters) to crowd a phone-width list. */
function hasLongSymbol(eq: EquationBlock): boolean {
  return eq.symbols.some(
    (s) =>
      s.symbol
        .replace(/\\(?:text|mathrm|operatorname)\{([^}]*)\}/g, "$1")
        .replace(/\\[a-zA-Z]+/g, "x")
        .replace(/[{}^_\\ ]/g, "").length > 12,
  );
}

/** An equation with its name, the equation read in words, and what every symbol means. */
export function EquationCard({ eq, compact }: { eq: EquationBlock; compact?: boolean }) {
  const nameId = useId();
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-surface" aria-labelledby={nameId}>
      <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-2">
        <figcaption id={nameId} className="min-w-0 text-[13.5px] font-medium leading-snug text-fg-2">
          <MathText inline>{eq.name}</MathText>
        </figcaption>
        {eq.formulaId && (
          <Link
            href={`/formulas?f=${encodeURIComponent(eq.formulaId)}`}
            className="no-print inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[12px] text-accent-text hover:underline pointer-coarse:min-h-9"
          >
            <BookMarked className="size-3" aria-hidden /> Formula Library
          </Link>
        )}
      </div>
      <div className="px-4 py-4 text-center text-[1.15rem] text-fg">
        <Tex display wrap>{eq.latex}</Tex>
      </div>
      <div className={cn("grid gap-3 border-t border-border bg-surface-2/50 px-4 py-3", compact && "py-2.5")}>
        <p className="notes-prose text-[15.5px]">
          <span className="font-medium text-muted">In words: </span>
          <MathText inline>{eq.inWords}</MathText>
        </p>
        {!compact && eq.symbols.length > 0 && (
          <dl
            className={cn(
              "grid gap-x-4 gap-y-1.5 text-[15px]",
              // A long symbol (a phrase such as "trials with the event") would squeeze the
              // meanings into a narrow strip on a phone, so those lists stack there instead.
              hasLongSymbol(eq) ? "grid-cols-1 sm:grid-cols-[fit-content(40%)_minmax(0,1fr)]" : "grid-cols-[minmax(3.5rem,fit-content(40%))_minmax(0,1fr)]",
            )}
          >
            {eq.symbols.map((s, i) => (
              <div key={i} className="contents">
                <dt className={cn("min-w-0 overflow-x-auto text-fg", hasLongSymbol(eq) ? "text-left sm:text-right" : "text-right")}>
                  <Tex>{s.symbol}</Tex>
                </dt>
                <dd className={cn("notes-prose text-[15px] text-fg-2", hasLongSymbol(eq) && "max-sm:mb-1.5 max-sm:pl-4")}>
                  <MathText inline>{s.meaning}</MathText>
                </dd>
              </div>
            ))}
          </dl>
        )}
        {!compact && eq.use && (
          <p className="notes-prose text-[15px] text-fg-2">
            <span className="font-medium text-muted">When to use it: </span>
            <MathText inline>{eq.use}</MathText>
          </p>
        )}
        {!compact && eq.example && (
          <p className="notes-prose text-[15px] text-fg-2">
            <span className="font-medium text-muted">Example: </span>
            <MathText inline>{eq.example}</MathText>
          </p>
        )}
      </div>
    </figure>
  );
}

function ExampleBlock({ block }: { block: Extract<NoteBlock, { type: "example" }> }) {
  // Labelled by the visible title, so screen readers hear the math, not raw LaTeX.
  const kindId = useId();
  const titleId = useId();
  return (
    <section className="rounded-lg border border-border bg-surface" aria-labelledby={`${kindId} ${titleId}`}>
      <div className="border-b border-border px-4 py-3">
        <p id={kindId} className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted">Example</p>
        <p id={titleId} className="mt-0.5 font-semibold text-fg">
          <MathText inline>{block.title}</MathText>
        </p>
        <NoteText className="mt-1.5">{block.problem}</NoteText>
      </div>
      <ol className="grid gap-3 px-4 py-3">
        {block.steps.map((s, i) => (
          <li key={i} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2">
            <span className="mt-[3px] flex size-6 items-center justify-center rounded-full bg-surface-3 text-[12px] font-medium tabular-nums text-fg-2" aria-hidden>
              {i + 1}
            </span>
            <div className="min-w-0">
              <span className="sr-only">Step {i + 1}: </span>
              <NoteText>{s.text}</NoteText>
              {s.math && <Tex display wrap className="mt-1.5 text-left text-fg">{s.math}</Tex>}
            </div>
          </li>
        ))}
      </ol>
      <div className="rounded-b-lg border-t border-success/30 bg-success-soft px-4 py-2.5">
        <p className="notes-prose">
          <span className="font-semibold text-success">Answer: </span>
          <MathText inline>{block.answer}</MathText>
        </p>
      </div>
    </section>
  );
}

export function NoteTable({ headers, rows, caption }: { headers: string[]; rows: string[][]; caption?: string }) {
  return (
    <figure className="min-w-0">
      <div className="notes-table overflow-x-auto rounded-lg border border-border">
        <table className={cn("w-full border-collapse text-left text-[15px]", headers.length >= 3 && "min-w-[34rem]", headers.length >= 5 && "min-w-[44rem]")}>
          <thead className="bg-surface-2">
            <tr>
              {headers.map((h, i) => (
                <th key={i} scope="col" className="border-b border-border px-3 py-2 align-bottom text-[13.5px] font-semibold text-fg">
                  <MathText inline>{h}</MathText>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                {r.map((c, j) => {
                  const Cell = j === 0 ? "th" : "td";
                  return (
                    <Cell key={j} scope={j === 0 ? "row" : undefined} className={cn("px-3 py-2 align-top leading-snug text-fg-2", j === 0 && "font-medium text-fg")}>
                      <MathText inline>{c}</MathText>
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-2 text-[13px] text-muted">
          <MathText inline>{caption}</MathText>
        </figcaption>
      )}
    </figure>
  );
}

const CALLOUTS: Record<Extract<NoteBlock, { type: "callout" }>["tone"], { label: string; Icon: LucideIcon; box: string; text: string }> = {
  remember: { label: "Remember", Icon: Sparkles, box: "border-accent/40 bg-accent-soft/60", text: "text-accent-text" },
  tip: { label: "Tip", Icon: Lightbulb, box: "border-success/40 bg-success-soft", text: "text-success" },
  warning: { label: "Watch out", Icon: AlertTriangle, box: "border-warning/50 bg-warning-soft", text: "text-warning" },
  why: { label: "Why this works", Icon: HelpCircle, box: "border-border-strong bg-surface-2", text: "text-fg-2" },
};

function NoteCallout({ tone, text }: { tone: keyof typeof CALLOUTS; text: string }) {
  const c = CALLOUTS[tone];
  return (
    <aside className={cn("rounded-lg border-y border-r border-l-[3px] px-4 py-3", c.box)} aria-label={c.label}>
      <p className={cn("mb-1 flex items-center gap-1.5 text-[13px] font-semibold", c.text)}>
        <c.Icon className="size-3.5" aria-hidden /> {c.label}
      </p>
      <NoteText>{text}</NoteText>
    </aside>
  );
}

function TryBlock({ prompt, answer, hint }: { prompt: string; answer: string; hint?: string }) {
  const [showHint, setShowHint] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <section className="rounded-lg border border-dashed border-border-strong bg-surface px-4 py-3" aria-label="Try it">
      <p className="mb-1 font-mono text-[11.5px] uppercase tracking-[0.06em] text-muted">Try it</p>
      <NoteText>{prompt}</NoteText>
      <div className="no-print mt-2.5 flex flex-wrap gap-2">
        {hint && !showHint && (
          <Button size="sm" variant="ghost" onClick={() => setShowHint(true)}>
            <Lightbulb /> Hint
          </Button>
        )}
        {!shown && (
          <Button size="sm" variant="secondary" onClick={() => setShown(true)}>
            <Eye /> Show answer
          </Button>
        )}
      </div>
      {hint && showHint && (
        <div className="mt-2.5 text-[15px] text-fg-2">
          <NoteText>{`**Hint:** ${hint}`}</NoteText>
        </div>
      )}
      <div className={cn("mt-2.5 rounded-md bg-success-soft px-3 py-2", !shown && "hidden print:block")}>
        <NoteText>{`**Answer:** ${answer}`}</NoteText>
      </div>
    </section>
  );
}
