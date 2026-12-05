"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Textarea } from "@/components/ui/input";
import { Meter } from "@/components/ui/meter";
import { MathText } from "@/components/math/math-text";
import { useStudy } from "@/lib/store/store";
import { CARD_TYPE_LABELS, getCard, type Flashcard } from "@/lib/flashcards";
import { formatInterval, newCard, previewIntervals } from "@/lib/srs/scheduler";
import type { Grade } from "@/lib/srs/types";
import { cn } from "@/lib/utils";
import { CardSide } from "./card-face";

const GRADES: { grade: Grade; label: string; key: string }[] = [
  { grade: "again", label: "Again", key: "1" },
  { grade: "hard", label: "Hard", key: "2" },
  { grade: "good", label: "Good", key: "3" },
  { grade: "easy", label: "Easy", key: "4" },
];

function isEditable(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  if (!el) return false;
  return el.tagName === "TEXTAREA" || el.tagName === "INPUT" || el.tagName === "SELECT" || el.isContentEditable;
}

interface Tally {
  again: number;
  hard: number;
  good: number;
  easy: number;
  ms: number;
  seen: string[];
}
const EMPTY: Tally = { again: 0, hard: 0, good: 0, easy: 0, ms: 0, seen: [] };

/**
 * Review (schedule-affecting) or cram (practice only) session over a fixed list
 * of card ids. Learning cards are re-queued within the session.
 */
export function ReviewSession({
  cardIds,
  mode,
  onExit,
  onMore,
}: {
  cardIds: string[];
  mode: "review" | "cram";
  onExit: () => void;
  onMore?: () => void;
}) {
  const reviewCard = useStudy((s) => s.reviewCard);
  const customCards = useStudy((s) => s.customCards);
  const cardStates = useStudy((s) => s.cards);
  const cram = mode === "cram";

  const [queue, setQueue] = useState<string[]>(cardIds);
  const [total] = useState(cardIds.length);
  const [revealed, setRevealed] = useState<number | null>(null); // timestamp of reveal
  const [typed, setTyped] = useState("");
  const [tally, setTally] = useState<Tally>(EMPTY);
  const [startedAt] = useState(() => Date.now());
  const shownAt = useRef(startedAt);

  const currentId = queue[0];
  const card: Flashcard | undefined = useMemo(
    () => (currentId ? getCard({ customCards } as Parameters<typeof getCard>[0], currentId) : undefined),
    [currentId, customCards],
  );
  const state = currentId ? cardStates[currentId] : undefined;
  const previews = useMemo(
    () => (revealed !== null && currentId && !cram ? previewIntervals(state ?? newCard(currentId, revealed), revealed) : null),
    [revealed, currentId, state, cram],
  );

  const reveal = useCallback(() => setRevealed((r) => r ?? Date.now()), []);

  const grade = useCallback(
    (g: Grade) => {
      if (!currentId || revealed === null) return;
      const now = Date.now();
      const ms = now - shownAt.current;
      let requeue = false;
      if (cram) {
        requeue = g === "again";
      } else {
        reviewCard(currentId, g, ms);
        const after = useStudy.getState().cards[currentId];
        requeue = !!after && (after.phase === "learning" || after.phase === "relearning");
      }
      setTally((t) => ({ ...t, [g]: t[g] + 1, ms: t.ms + ms, seen: t.seen.includes(currentId) ? t.seen : [...t.seen, currentId] }));
      setQueue((q) => {
        const [head, ...rest] = q;
        if (!requeue || !head) return rest;
        const at = Math.min(rest.length, 4);
        return [...rest.slice(0, at), head, ...rest.slice(at)];
      });
      setRevealed(null);
      setTyped("");
      shownAt.current = now;
    },
    [currentId, revealed, cram, reviewCard],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.altKey) return;
      const editable = isEditable(e.target);
      if (revealed === null) {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey || !editable) ) {
          if (!editable && (e.target as HTMLElement)?.tagName === "BUTTON") return;
          e.preventDefault();
          reveal();
        } else if (e.key === " " && !editable && (e.target as HTMLElement)?.tagName !== "BUTTON") {
          e.preventDefault();
          reveal();
        }
        return;
      }
      if (editable) return;
      const g = GRADES.find((x) => x.key === e.key);
      if (g) {
        e.preventDefault();
        grade(g.grade);
      } else if (e.key === " " && (e.target as HTMLElement)?.tagName !== "BUTTON") {
        e.preventDefault();
        grade("good");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, reveal, grade]);

  const done = queue.length === 0 || !card;
  const doneCount = Math.max(0, total - new Set(queue).size);

  if (done) {
    const answered = tally.again + tally.hard + tally.good + tally.easy;
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-10" data-testid="session-summary">
        <h1 className="text-[22px] font-semibold tracking-tight text-fg">{answered ? "Session complete" : "Nothing to review"}</h1>
        <p className="mt-1 text-sm text-muted">
          {answered
            ? `${tally.seen.length} ${tally.seen.length === 1 ? "card" : "cards"}, ${answered} ${answered === 1 ? "answer" : "answers"}, ${Math.max(1, Math.round(tally.ms / 60000))} min.${cram ? " Cram mode: your schedule was not changed." : ""}`
            : "There are no cards due in this selection."}
        </p>
        {answered > 0 && (
          <dl className="mt-6 grid grid-cols-4 divide-x divide-border rounded-lg border border-border bg-surface">
            {GRADES.map((g) => (
              <div key={g.grade} className="px-3 py-3">
                <dt className="text-[13px] text-muted">{g.label}</dt>
                <dd className="mt-0.5 text-xl font-semibold tabular-nums text-fg">{tally[g.grade]}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          {onMore && !cram && (
            <Button variant="primary" onClick={onMore}>
              Study more
            </Button>
          )}
          <Button variant={onMore && !cram ? "secondary" : "primary"} onClick={onExit}>
            Back to flashcards
          </Button>
        </div>
      </div>
    );
  }

  const label = scheduleBadge(card, state, cram);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 py-4 sm:py-6">
      <div className="mb-4 flex items-center gap-3">
        <Button variant="ghost" size="icon" aria-label="End session" onClick={onExit}>
          <X />
        </Button>
        <div className="min-w-0 flex-1">
          <Meter value={doneCount / Math.max(1, total)} label="Session progress" />
        </div>
        <span className="text-[13px] tabular-nums text-muted">
          {Math.min(doneCount + 1, total)} / {total}
        </span>
      </div>

      {cram && (
        <p className="mb-3 rounded-md border border-warning/40 bg-warning-soft px-3 py-2 text-[13px] text-fg-2" role="note">
          Cram mode: grades here do not change your review schedule.
        </p>
      )}

      <div className="flex flex-1 flex-col">
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <Badge tone="neutral">{CARD_TYPE_LABELS[card.type]}</Badge>
          {label && <Badge tone={label.tone}>{label.text}</Badge>}
        </div>

        <section aria-label="Card front" className="rounded-lg border border-border bg-surface p-5 sm:p-7">
          <CardSide text={card.front} diagram={card.frontDiagram} />
        </section>

        {revealed === null ? (
          <div className="mt-4 space-y-3">
            <p className="text-[13px] text-muted">Answer in your head first, or type it below, then reveal. Retrieval is what makes the card stick.</p>
            <Textarea
              aria-label="Type your answer (optional)"
              placeholder="Type your answer (optional)"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className="min-h-16"
            />
            <Button variant="primary" size="lg" className="w-full" onClick={reveal}>
              Show answer
              <Kbd className="ml-1 border-white/30 bg-white/15 text-accent-fg">Space</Kbd>
            </Button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <section aria-label="Card back" className="rounded-lg border border-border-strong bg-surface-2 p-5 sm:p-7">
              {typed.trim() && (
                <div className="mb-4 border-b border-border pb-3">
                  <p className="text-[13px] font-medium text-muted">Your answer</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-fg-2">{typed}</p>
                </div>
              )}
              <CardSide text={card.back} diagram={card.backDiagram} />
              {card.why && (
                <div className="mt-4 border-t border-border pt-3 text-[15px] text-fg-2">
                  <MathText>{card.why}</MathText>
                </div>
              )}
            </section>
            <div role="group" aria-label="How well did you recall it" className="grid grid-cols-4 gap-2">
              {GRADES.map((g) => (
                <button
                  key={g.grade}
                  type="button"
                  onClick={() => grade(g.grade)}
                  className={cn(
                    "flex min-h-14 flex-col items-center justify-center rounded-md border px-1 py-1.5 text-sm font-medium transition-colors",
                    g.grade === "again"
                      ? "border-danger/40 text-danger hover:bg-danger-soft"
                      : g.grade === "easy"
                        ? "border-success/40 text-success hover:bg-success-soft"
                        : "border-border-strong text-fg hover:bg-surface-2",
                  )}
                >
                  <span>
                    {g.label} <Kbd className="ml-0.5 hidden sm:inline-flex">{g.key}</Kbd>
                  </span>
                  <span className="text-[12px] font-normal tabular-nums text-muted">
                    {previews ? previews[g.grade] : g.grade === "again" ? "repeat" : "done"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function scheduleBadge(card: Flashcard, cs: ReturnType<typeof useStudy.getState>["cards"][string] | undefined, cram: boolean) {
  if (cram) return { text: "Cram", tone: "warning" as const };
  if (!cs || cs.phase === "new") return { text: "New", tone: "accent" as const };
  if (cs.phase === "review") return { text: `Interval ${formatInterval(cs.intervalDays * 86_400_000)}`, tone: "neutral" as const };
  return { text: cs.phase === "relearning" ? "Relearning" : "Learning", tone: "warning" as const };
}
