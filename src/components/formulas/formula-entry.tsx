"use client";

import Link from "next/link";
import { useState } from "react";
import { Bookmark, BookmarkCheck, Check, ChevronDown, Copy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { getSkill, primaryLessonForSkill } from "@/lib/curriculum";
import { getFormula } from "@/content/formulas";
import { formulaCardId } from "@/lib/flashcards";
import { cn } from "@/lib/utils";
import type { Formula } from "@/lib/formulas/types";
import type { CardState } from "@/lib/srs/types";
import { scheduleLabel } from "@/components/flashcards/schedule-label";

export function FormulaEntry({
  formula: f,
  expanded,
  onToggle,
  bookmarked,
  ready,
  onBookmark,
  cardState,
  now,
}: {
  formula: Formula;
  expanded: boolean;
  onToggle: () => void;
  bookmarked: boolean;
  /** Store hydrated: bookmark and card state are real. */
  ready: boolean;
  onBookmark: () => void;
  cardState?: CardState;
  now: number;
}) {
  const [quiz, setQuiz] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const sl = scheduleLabel(cardState, now);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(f.latex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const lessons = new Map<string, { id: string; title: string }>();
  for (const sid of f.skillIds) {
    const l = primaryLessonForSkill(sid);
    if (l) lessons.set(l.id, { id: l.id, title: l.title });
  }
  const hideFormula = quiz && !revealed;

  return (
    <article id={`f-${f.id}`} aria-label={f.name} className="scroll-mt-24 border-t border-border first:border-t-0">
      <div className="flex items-start gap-2 px-3 py-3 sm:px-4">
        <button type="button" aria-expanded={expanded} onClick={onToggle} className="min-w-0 flex-1 rounded-sm text-left">
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-medium text-fg">{f.name}</h3>
            {f.supplemental && <Badge tone="outline">Supplemental</Badge>}
          </div>
          <div className="mt-1 overflow-x-auto text-[17px] text-fg">
            {hideFormula ? <p className="text-[13px] text-muted">Formula hidden. Recall it, then reveal.</p> : <Tex display className="!my-1 text-left [&_.katex-display]:!text-left [&_.katex-display]:!m-0">{f.latex}</Tex>}
          </div>
        </button>
        <Button variant="ghost" size="icon" aria-label={bookmarked ? `Remove bookmark: ${f.name}` : `Bookmark ${f.name}`} aria-pressed={bookmarked} disabled={!ready} onClick={onBookmark}>
          {bookmarked ? <BookmarkCheck className="text-accent-text" /> : <Bookmark />}
        </Button>
        <Button variant="ghost" size="icon" aria-label={expanded ? "Collapse details" : "Expand details"} onClick={onToggle}>
          <ChevronDown className={cn("transition-transform", expanded && "rotate-180")} />
        </Button>
      </div>

      {expanded && (
        <div className="space-y-5 px-3 pb-5 sm:px-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => (setQuiz((q) => !q), setRevealed(false))} aria-pressed={quiz}>
              {quiz ? "Stop quiz" : "Quiz me"}
            </Button>
            {quiz && !revealed && (
              <Button size="sm" variant="primary" onClick={() => setRevealed(true)}>
                Reveal formula
              </Button>
            )}
            <Button size="sm" onClick={copy}>
              {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy LaTeX"}
            </Button>
            <Button size="sm" asChild>
              <Link href={`/flashcards?card=${encodeURIComponent(formulaCardId(f.id))}`}>{!cardState || cardState.phase === "new" ? "Add to flashcards" : "Review flashcard"}</Link>
            </Button>
            {ready && cardState && cardState.phase !== "new" && <Badge tone={sl.tone}>{sl.text}</Badge>}
          </div>

          {quiz && !revealed && <p className="text-[13px] text-muted">Write the formula and what each variable means on paper, then reveal.</p>}

          {!hideFormula && (
            <>
              <section aria-label="Variables">
                <h4 className="mb-1.5 text-[13px] font-semibold text-fg-2">Variables</h4>
                <dl className="grid gap-x-4 gap-y-1.5 sm:grid-cols-[auto_1fr]">
                  {f.variables.map((v) => (
                    <div key={v.symbol} className="contents">
                      <dt className="text-[15px] text-fg">
                        <Tex>{v.symbol}</Tex>
                      </dt>
                      <dd className="text-[14px] text-fg-2">
                        <MathText inline>{v.meaning}</MathText>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-label="When to use">
                <h4 className="mb-1.5 text-[13px] font-semibold text-fg-2">When to use it</h4>
                <MathText className="font-serif text-[16px] text-fg">{f.whenToUse}</MathText>
                {f.conditions && (
                  <p className="mt-2 text-[14px] text-fg-2">
                    <span className="font-medium text-fg">Conditions: </span>
                    <MathText inline>{f.conditions}</MathText>
                  </p>
                )}
              </section>

              <section aria-label="Worked example" className="rounded-md border border-border bg-surface-2 p-3">
                <h4 className="mb-1.5 text-[13px] font-semibold text-fg-2">Worked example</h4>
                <MathText className="font-serif text-[16px] text-fg">{f.example.problem}</MathText>
                <MathText className="mt-2 border-t border-border pt-2 font-serif text-[16px] text-fg-2">{f.example.solution}</MathText>
              </section>

              {f.mistakes.length > 0 && (
                <section aria-label="Common mistakes">
                  <h4 className="mb-1.5 text-[13px] font-semibold text-fg-2">Common mistakes</h4>
                  <ul className="space-y-1.5">
                    {f.mistakes.map((m, i) => (
                      <li key={i} className="flex gap-2 text-[14px] text-fg-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-danger" aria-hidden />
                        <MathText inline>{m}</MathText>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                {f.related.length > 0 && (
                  <section aria-label="Related formulas">
                    <h4 className="mb-1.5 text-[13px] font-semibold text-fg-2">Related formulas</h4>
                    <ul className="space-y-1">
                      {f.related.map((id) => {
                        const r = getFormula(id);
                        if (!r) return null;
                        return (
                          <li key={id}>
                            <Link href={`/formulas?f=${encodeURIComponent(id)}`} className="text-[14px] text-accent-text underline-offset-2 hover:underline">
                              {r.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                )}
                <section aria-label="Used in">
                  <h4 className="mb-1.5 text-[13px] font-semibold text-fg-2">Used in</h4>
                  <ul className="space-y-1">
                    {[...lessons.values()].map((l) => (
                      <li key={l.id}>
                        <Link href={`/learn/${l.id}`} className="text-[14px] text-accent-text underline-offset-2 hover:underline">
                          {l.title}
                        </Link>
                      </li>
                    ))}
                    {f.skillIds.map((sid) => (
                      <li key={sid} className="text-[13px] text-muted">
                        {getSkill(sid)?.name ?? sid}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </>
          )}
        </div>
      )}
    </article>
  );
}
