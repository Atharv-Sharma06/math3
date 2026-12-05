"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/shell/page-header";
import { useFocusMode } from "@/components/shell/focus-mode";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Meter } from "@/components/ui/meter";
import { EmptyState } from "@/components/ui/panel";
import { UNIT_IDS, type SkillGroup } from "@/lib/curriculum";
import {
  CARD_TYPES,
  CARD_TYPE_LABELS,
  allCards,
  cardCounts,
  decks,
  dueCards,
  forecast,
  getCard,
  inCourseOrder,
  reviewStats,
  type CardType,
  type FilterOpts,
} from "@/lib/flashcards";
import { useStudy } from "@/lib/store/store";
import { useNow } from "@/lib/store/hooks";
import { cn } from "@/lib/utils";
import { BrowseCards } from "./browse-cards";
import { ReviewSession } from "./review-session";

interface SessionSpec {
  key: number;
  mode: "review" | "cram";
  ids: string[];
  scope: FilterOpts;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-8 rounded-md border px-2.5 text-[13px] font-medium transition-colors",
        active ? "border-accent bg-accent-soft text-accent-text" : "border-border text-muted hover:border-border-strong hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

function toggle<T>(list: T[], v: T): T[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Stat({ label, value, hint }: { label: string; value: number | string; hint?: string }) {
  return (
    <div className="px-4 py-3">
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="mt-0.5 text-2xl font-semibold tabular-nums text-fg">{value}</dd>
      {hint && <p className="text-[12px] text-faint">{hint}</p>}
    </div>
  );
}

function Skeleton() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 md:px-8" aria-busy="true">
      <div className="mb-6 h-8 w-48 animate-pulse rounded bg-surface-2" />
      <div className="h-24 animate-pulse rounded-lg bg-surface-2" />
    </div>
  );
}

const WEEKDAY = new Intl.DateTimeFormat("en-US", { weekday: "short" });

function FlashcardsInner() {
  const hydrated = useStudy((s) => s.hydrated);
  const params = useSearchParams();
  const now = useNow(30_000);
  const { setFocus } = useFocusMode();
  const deepCard = params.get("card");
  const deepUnit = params.get("unit");

  const [tab, setTab] = useState<"study" | "browse">("study");
  const [unitIds, setUnitIds] = useState<SkillGroup[]>(() => (deepUnit && (UNIT_IDS as readonly string[]).includes(deepUnit) ? [deepUnit as SkillGroup] : []));
  const [types, setTypes] = useState<CardType[]>([]);
  const [session, setSession] = useState<SessionSpec | null>(() => (deepCard ? { key: 0, mode: "review", ids: [deepCard], scope: {} } : null));

  // Leave focus mode if the page unmounts mid-session.
  useEffect(() => () => setFocus(false), [setFocus]);
  useEffect(() => {
    if (session) setFocus(true);
    else setFocus(false);
  }, [session, setFocus]);

  const scope: FilterOpts = useMemo(() => ({ unitIds, types }), [unitIds, types]);

  const study = useStudy.getState;
  const startReview = (opts: FilterOpts, limit = 60) => {
    const ids = dueCards(study(), Date.now(), { ...opts, limit }).map((c) => c.id);
    setSession({ key: Date.now(), mode: "review", ids, scope: opts });
  };
  const startCram = (opts: FilterOpts, one?: string) => {
    const st = study();
    const ids = one ? [one] : inCourseOrder(allCards(st).filter((c) => (!opts.unitIds?.length || opts.unitIds.includes(c.unitId)) && (!opts.types?.length || opts.types.includes(c.type)) && (!opts.cardIds || opts.cardIds.includes(c.id)))).map((c) => c.id).slice(0, 80);
    setSession({ key: Date.now(), mode: "cram", ids, scope: opts });
  };

  const cardsState = useStudy((s) => s.cards);
  const reviewLog = useStudy((s) => s.reviewLog);
  const customCards = useStudy((s) => s.customCards);
  const bookmarks = useStudy((s) => s.bookmarks);
  const mistakes = useStudy((s) => s.mistakes);

  const derived = useMemo(() => {
    if (!hydrated) return null;
    const st = { ...study(), cards: cardsState, reviewLog, customCards, bookmarks, mistakes };
    const deckList = decks(st).map((d) => ({ deck: d, counts: cardCounts(st, now, { cardIds: d.cardIds }) }));
    return {
      counts: cardCounts(st, now, scope),
      all: cardCounts(st, now),
      deckList,
      fc: forecast(st, now, 7),
      stats: reviewStats(st, now),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, cardsState, reviewLog, customCards, bookmarks, mistakes, now, scope]);

  if (!hydrated) return <Skeleton />;

  if (session) {
    if (session.ids.length === 1 && session.mode === "review" && !getCard(study(), session.ids[0]!)) {
      return (
        <div className="mx-auto max-w-xl px-4 py-10">
          <EmptyState title="Card not found" body="That card no longer exists." action={<Button onClick={() => setSession(null)}>Back to flashcards</Button>} />
        </div>
      );
    }
    return (
      <ReviewSession
        key={session.key}
        cardIds={session.ids}
        mode={session.mode}
        onExit={() => setSession(null)}
        onMore={session.mode === "review" ? () => startReview(session.scope) : undefined}
      />
    );
  }

  const d = derived!;
  const maxFc = Math.max(1, ...d.fc.map((f) => f.count));
  const filtered = unitIds.length > 0 || types.length > 0;
  const studyCount = d.counts.due + d.counts.new;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 md:px-8 md:py-8">
      <PageHeader
        title="Flashcards"
        description="Spaced repetition: answer from memory, then grade yourself. Cards you miss come back sooner."
        breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Flashcards" }]}
        actions={<Segmented ariaLabel="View" value={tab} onChange={setTab} options={[{ value: "study", label: "Study" }, { value: "browse", label: "Browse" }]} />}
      />

      <section aria-label="Scope" className="mb-6 space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[13px] text-muted">Units</span>
          {UNIT_IDS.map((u) => (
            <Chip key={u} active={unitIds.includes(u)} onClick={() => setUnitIds((l) => toggle(l, u))}>
              U{u.slice(1)}
            </Chip>
          ))}
          <Chip active={unitIds.includes("f")} onClick={() => setUnitIds((l) => toggle<SkillGroup>(l, "f"))}>
            Foundations
          </Chip>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[13px] text-muted">Types</span>
          {CARD_TYPES.map((t) => (
            <Chip key={t} active={types.includes(t)} onClick={() => setTypes((l) => toggle(l, t))}>
              {CARD_TYPE_LABELS[t]}
            </Chip>
          ))}
          {filtered && (
            <Button variant="ghost" size="sm" onClick={() => (setUnitIds([]), setTypes([]))}>
              Clear
            </Button>
          )}
        </div>
      </section>

      {tab === "browse" ? (
        <BrowseCards
          scope={scope}
          now={now}
          onStudyOne={(id) => setSession({ key: Date.now(), mode: "review", ids: [id], scope: {} })}
          onCramOne={(id) => startCram({}, id)}
        />
      ) : (
        <div className="space-y-8">
          <section aria-label="Today">
            <dl className="grid grid-cols-2 divide-x divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface sm:grid-cols-4 sm:divide-y-0">
              <Stat label="Due now" value={d.counts.due} />
              <Stat label="New today" value={d.counts.new} hint="Up to 20 a day" />
              <Stat label="Learning" value={d.counts.learning} />
              <Stat label="Total cards" value={d.counts.total} hint={d.counts.suspended ? `${d.counts.suspended} suspended` : undefined} />
            </dl>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button variant="primary" size="lg" disabled={studyCount === 0} onClick={() => startReview(scope)}>
                Study now{studyCount > 0 ? ` (${Math.min(studyCount, 60)})` : ""}
              </Button>
              <Button size="lg" onClick={() => startCram(scope)} title="Practice without changing your schedule">
                Cram (no schedule)
              </Button>
              <p className="text-[13px] tabular-nums text-muted">
                {d.stats.reviewsToday} {d.stats.reviewsToday === 1 ? "review" : "reviews"} today
                {d.stats.streak > 0 ? ` · ${d.stats.streak}-day streak` : ""}
                {d.stats.retention !== null ? ` · ${Math.round(d.stats.retention * 100)}% recalled (30 days)` : ""}
              </p>
            </div>
            {studyCount === 0 && (
              <p className="mt-2 text-[13px] text-muted">
                {d.all.total === 0 ? "No cards yet." : filtered && d.counts.total === 0 ? "No cards match this filter." : "You are caught up. Cram mode lets you practice anyway without touching the schedule."}
              </p>
            )}
          </section>

          <section aria-label="Forecast">
            <h2 className="mb-2 text-[15px] font-semibold text-fg">Next 7 days</h2>
            <ol className="grid grid-cols-7 gap-1.5" aria-label="Reviews due per day">
              {d.fc.map((f, i) => (
                <li key={f.day} className="flex flex-col items-center gap-1">
                  <span className="text-[12px] tabular-nums text-muted">{f.count}</span>
                  <div className="flex h-16 w-full items-end rounded-sm bg-surface-2">
                    <div className="w-full rounded-sm bg-accent" style={{ height: `${(f.count / maxFc) * 100}%` }} />
                  </div>
                  <span className="text-[12px] text-muted">{i === 0 ? "Today" : WEEKDAY.format(new Date(f.day))}</span>
                </li>
              ))}
            </ol>
            {d.fc.every((f) => f.count === 0) && <p className="mt-2 text-[13px] text-muted">Nothing scheduled yet. Review a few cards and their next dates appear here.</p>}
          </section>

          <section aria-label="Decks">
            <h2 className="mb-2 text-[15px] font-semibold text-fg">Decks</h2>
            <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
              {d.deckList
                .filter((x) => x.deck.cardIds.length > 0 || x.deck.id === "bookmarked")
                .map(({ deck, counts }) => {
                  const mastered = counts.total ? counts.review / counts.total : 0;
                  const opts: FilterOpts = { cardIds: deck.cardIds };
                  return (
                    <li key={deck.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5">
                      <div className="min-w-0 flex-1 basis-48">
                        <p className="truncate text-sm font-medium text-fg">{deck.title}</p>
                        <p className="text-[12px] tabular-nums text-muted">
                          {deck.cardIds.length === 0 ? "Bookmark formulas in the library to fill this deck" : `${counts.due} due · ${counts.new} new · ${counts.total} cards`}
                        </p>
                      </div>
                      <Meter value={mastered} label={`${deck.title} graduated`} className="w-24" />
                      <div className="flex gap-1.5">
                        <Button size="sm" disabled={counts.due + counts.new === 0} onClick={() => startReview(opts)}>
                          Study
                        </Button>
                        <Button size="sm" variant="ghost" disabled={deck.cardIds.length === 0} onClick={() => startCram(opts)}>
                          Cram
                        </Button>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}

export function FlashcardsView() {
  return (
    <Suspense fallback={<Skeleton />}>
      <FlashcardsInner />
    </Suspense>
  );
}
