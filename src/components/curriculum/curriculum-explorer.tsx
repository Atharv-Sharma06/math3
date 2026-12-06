"use client";

import { Bookmark, ChevronDown, ExternalLink, Search, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { LevelIcon } from "@/components/gamify/level-icon";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { Meter } from "@/components/ui/meter";
import { EmptyState } from "@/components/ui/panel";
import { COURSE_SOURCES, UNITS, getSkill, lessonsForUnit, UNIT_IDS } from "@/lib/curriculum";
import type { Lesson, LessonKind, Unit, UnitId } from "@/lib/curriculum";
import { LEVEL_META, skillLevel, type MasteryLevel } from "@/lib/gamify";
import { lessonStatus, unitMastery, type LessonStatus } from "@/lib/mastery";
import { useMasteries } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import { cn, pct } from "@/lib/utils";
import { useLocalPref } from "./local-pref";
import { lessonIndex, matchesFilters, usedFormulas } from "./search";
import { KIND_LABEL, STATUS_META, STATUS_ORDER, StatusLabel } from "./status";

const EXPANDED_KEY = "m3-curriculum-expanded";
const KINDS: LessonKind[] = ["lesson", "practice", "investigation", "review", "quiz-review"];

/* ---- URL hash (#u3) as an external store ------------------------------------------------ */
function subscribeHash(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
const hashListeners = new Set<() => void>();
function useHashUnit(): UnitId | null {
  const raw = useSyncExternalStore(
    (cb) => {
      hashListeners.add(cb);
      const off = subscribeHash(cb);
      return () => {
        hashListeners.delete(cb);
        off();
      };
    },
    () => window.location.hash,
    () => "",
  );
  const id = raw.replace(/^#/, "");
  return (UNIT_IDS as readonly string[]).includes(id) ? (id as UnitId) : null;
}

function parseExpanded(raw: string): Set<string> {
  try {
    const v: unknown = JSON.parse(raw);
    if (Array.isArray(v)) return new Set(v.filter((x): x is string => typeof x === "string"));
  } catch {}
  return new Set(["u1"]);
}

/* ---------------------------------------------------------------------------------------- */

export function CurriculumExplorer() {
  const hydrated = useStudy((s) => s.hydrated);
  const lessonsProgress = useStudy((s) => s.lessons);
  const bookmarks = useStudy((s) => s.bookmarks.lessons);
  const toggleBookmark = useStudy((s) => s.toggleLessonBookmark);
  const masteries = useMasteries();

  const [query, setQuery] = useState("");
  const [unit, setUnit] = useState<UnitId | "all">("all");
  const [status, setStatus] = useState<LessonStatus | "all">("all");
  const [kind, setKind] = useState<LessonKind | "all">("all");
  const [formula, setFormula] = useState<string>("all");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const [expandedRaw, setExpandedRaw] = useLocalPref(EXPANDED_KEY, '["u1"]');
  const expanded = useMemo(() => parseExpanded(expandedRaw), [expandedRaw]);
  const hashUnit = useHashUnit();

  const statuses = useMemo(() => {
    const out: Record<string, LessonStatus> = {};
    if (!hydrated) return out;
    for (const e of lessonIndex()) out[e.lesson.id] = lessonStatus(e.lesson, masteries, lessonsProgress[e.lesson.id]);
    return out;
  }, [hydrated, masteries, lessonsProgress]);

  const formulas = useMemo(() => usedFormulas(), []);
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const filtering = query.trim() !== "" || unit !== "all" || kind !== "all" || formula !== "all" || (hydrated && status !== "all") || onlyBookmarked;

  const matches = useMemo(() => {
    const set = new Set<string>();
    for (const e of lessonIndex()) {
      if (!matchesFilters(e, { query, unit, kind, formula })) continue;
      if (hydrated && status !== "all" && statuses[e.lesson.id] !== status) continue;
      if (onlyBookmarked && !bookmarkSet.has(e.lesson.id)) continue;
      set.add(e.lesson.id);
    }
    return set;
  }, [query, unit, kind, formula, status, hydrated, statuses, onlyBookmarked, bookmarkSet]);

  const isOpen = useCallback(
    (id: UnitId) => (filtering ? true : expanded.has(id) || hashUnit === id),
    [filtering, expanded, hashUnit],
  );

  const toggleUnit = useCallback(
    (id: UnitId) => {
      const next = new Set(expanded);
      const open = next.has(id) || hashUnit === id;
      if (open) next.delete(id);
      else next.add(id);
      if (open && hashUnit === id) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
        hashListeners.forEach((l) => l());
      }
      setExpandedRaw(JSON.stringify([...next]));
    },
    [expanded, hashUnit, setExpandedRaw],
  );

  // Scroll to a unit named in the URL hash once it has rendered expanded.
  useEffect(() => {
    if (!hashUnit) return;
    const id = requestAnimationFrame(() => document.getElementById(hashUnit)?.scrollIntoView?.({ block: "start" }));
    return () => cancelAnimationFrame(id);
  }, [hashUnit]);

  const clearFilters = () => {
    setQuery("");
    setUnit("all");
    setStatus("all");
    setKind("all");
    setFormula("all");
    setOnlyBookmarked(false);
  };

  const visibleUnits = UNITS.filter((u) => !filtering || lessonsForUnit(u.id).some((l) => matches.has(l.id)));
  const shownCount = matches.size;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8 md:py-8">
      <PageHeader
        title="Curriculum"
        breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Curriculum" }]}
        description="Eight units in Mr. Gloade's order, with the midterm after Unit 3 and the final at the end. Open any lesson to read it, practice it and check your mastery."
      />

      <section aria-label="Find lessons" className="mb-6 grid grid-cols-[minmax(0,1fr)] gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons, objectives, topics, skills or formulas"
            aria-label="Search lessons"
            className="h-10 pl-9 pr-10 text-[15px] [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex size-7 pointer-coarse:size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          <FilterSelect label="Unit" value={unit} onChange={(v) => setUnit(v as UnitId | "all")}>
            <option value="all">All units</option>
            {UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                Unit {u.number}: {u.shortTitle}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Status" value={status} onChange={(v) => setStatus(v as LessonStatus | "all")} disabled={!hydrated}>
            <option value="all">Any status</option>
            {STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Kind" value={kind} onChange={(v) => setKind(v as LessonKind | "all")}>
            <option value="all">Any kind</option>
            {KINDS.map((k) => (
              <option key={k} value={k}>
                {KIND_LABEL[k]}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Formula" value={formula} onChange={setFormula}>
            <option value="all">Any formula</option>
            {formulas.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </FilterSelect>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            aria-pressed={onlyBookmarked}
            onClick={() => setOnlyBookmarked((v) => !v)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-md border px-2.5 text-[13px] font-medium transition-colors",
              onlyBookmarked ? "border-accent/50 bg-accent-soft text-accent-text" : "border-border bg-surface text-fg-2 hover:border-border-strong",
            )}
          >
            <Bookmark className={cn("size-3.5", onlyBookmarked && "fill-current")} aria-hidden />
            Bookmarked
          </button>
          <p className="text-[13px] tabular-nums text-muted" role="status" aria-live="polite">
            {filtering ? `${shownCount} of ${UNITS.reduce((n, u) => n + u.lessonIds.length, 0)} lessons` : `${UNITS.reduce((n, u) => n + u.lessonIds.length, 0)} lessons in ${UNITS.length} units`}
            {filtering && (
              <button type="button" onClick={clearFilters} className="ml-3 text-accent-text underline-offset-2 hover:underline">
                Clear filters
              </button>
            )}
          </p>
        </div>
      </section>

      {filtering && visibleUnits.length === 0 ? (
        <EmptyState
          title="No lessons match"
          body="Try fewer words, a different unit, or clear the filters. Search covers titles, objectives, topics, skills and formula names."
          action={
            <Button onClick={clearFilters} size="sm">
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
          {visibleUnits.map((u) => (
            <div key={u.id} className="grid grid-cols-[minmax(0,1fr)] gap-3">
              <UnitSection
                unit={u}
                open={isOpen(u.id)}
                onToggle={() => toggleUnit(u.id)}
                filtering={filtering}
                matches={matches}
                statuses={statuses}
                hydrated={hydrated}
                bookmarkSet={bookmarkSet}
                onBookmark={toggleBookmark}
                masteries={masteries}
                completed={hydrated ? lessonsForUnit(u.id).filter((l) => lessonsProgress[l.id]?.completedAt || statuses[l.id] === "mastered").length : null}
              />
              {u.id === "u3" && !filtering && (
                <ExamMarker
                  title="Midterm"
                  detail="Covers Units 1 to 3."
                  practiceHref="/exams?preset=midterm"
                  sourceHref={COURSE_SOURCES.midtermReview}
                />
              )}
              {u.id === UNITS[UNITS.length - 1]!.id && !filtering && (
                <ExamMarker
                  title="Final exam"
                  detail="Mr. Gloade's review packet emphasizes Units 1 to 7."
                  practiceHref="/exams?preset=final"
                  sourceHref={COURSE_SOURCES.finalReview}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  children,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const id = `filter-${label.toLowerCase()}`;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-1">
      <Label htmlFor={id} className="text-[12px] text-muted">
        {label}
      </Label>
      <Select id={id} value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled} className="h-9 min-w-0">
        {children}
      </Select>
    </div>
  );
}

function ExamMarker({ title, detail, practiceHref, sourceHref }: { title: string; detail: string; practiceHref: string; sourceHref: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-dashed border-border-strong px-1 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-fg">{title}</p>
        <p className="text-[13px] text-muted">{detail}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button asChild size="sm">
          <Link href={practiceHref}>Practice {title.toLowerCase()}</Link>
        </Button>
        <a
          href={sourceHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center gap-1 rounded-md px-2 text-[13px] text-muted hover:text-fg"
        >
          Teacher review <ExternalLink className="size-3" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

function UnitSection({
  unit,
  open,
  onToggle,
  filtering,
  matches,
  statuses,
  hydrated,
  bookmarkSet,
  onBookmark,
  masteries,
  completed,
}: {
  unit: Unit;
  open: boolean;
  onToggle: () => void;
  filtering: boolean;
  matches: Set<string>;
  statuses: Record<string, LessonStatus>;
  hydrated: boolean;
  bookmarkSet: Set<string>;
  onBookmark: (id: string) => void;
  masteries: ReturnType<typeof useMasteries>;
  completed: number | null;
}) {
  const all = lessonsForUnit(unit.id);
  const lessons = filtering ? all.filter((l) => matches.has(l.id)) : all;
  const um = hydrated ? unitMastery(unit.id, masteries) : null;
  const panelId = `${unit.id}-lessons`;
  return (
    <section id={unit.id} aria-labelledby={`${unit.id}-title`} className="scroll-mt-20 overflow-hidden rounded-lg border border-border bg-surface shadow-card">
      <div className="flex flex-wrap items-start gap-x-4 gap-y-3 border-l-[6px] border-l-accent px-4 py-4">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex min-w-0 flex-1 basis-64 items-start gap-2.5 rounded-md text-left"
        >
          <ChevronDown className={cn("mt-1 size-4 shrink-0 text-muted transition-transform", !open && "-rotate-90")} aria-hidden />
          <span className="min-w-0">
            <span className="block text-[12px] font-black uppercase tracking-[0.08em] text-accent-text">Unit {unit.number}</span>
            <span id={`${unit.id}-title`} className="block text-[21px] font-bold leading-snug tracking-tight text-fg">
              {unit.title}
            </span>
            <span className="mt-0.5 block text-[14px] leading-relaxed text-muted">{unit.description}</span>
          </span>
        </button>
        <div className="flex w-full items-center gap-x-5 gap-y-2 pl-6.5 sm:w-auto sm:pl-0">
          <div className="w-32" aria-live="polite">
            {um ? (
              <>
                <div className="mb-1 flex items-baseline justify-between text-[12.5px] font-bold text-muted">
                  <span>Unit mastery</span>
                  <span className="tabular-nums text-fg">{pct(um.estimate)}</span>
                </div>
                <Meter value={um.estimate} label={`Unit ${unit.number} mastery`} />
                <p className="mt-1 text-[12px] tabular-nums text-muted">
                  {completed} of {unit.lessonIds.length} completed
                </p>
              </>
            ) : (
              <div className="grid grid-cols-[minmax(0,1fr)] gap-1.5" aria-hidden>
                <div className="h-3 w-20 animate-pulse rounded bg-surface-3" />
                <div className="h-1.5 rounded-full bg-surface-3" />
                <div className="h-3 w-24 animate-pulse rounded bg-surface-3" />
              </div>
            )}
          </div>
          <div className="flex flex-col items-start gap-1">
            <Link
              href={`/exams?preset=unit-${unit.id}`}
              className="inline-flex h-8 items-center rounded-md border border-border-strong px-3 pointer-coarse:h-9 text-[13.5px] font-bold text-accent-text hover:border-accent hover:bg-accent-soft"
            >
              Unit test
            </Link>
            <a href={unit.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[12px] text-muted hover:text-fg pointer-coarse:min-h-9">
              Teacher page <ExternalLink className="size-3" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
      {open && (
        <ol id={panelId} aria-label={`Unit ${unit.number} lessons`} className="border-t border-border">
          {lessons.map((l) => (
            <LessonRow
              key={l.id}
              lesson={l}
              status={hydrated ? statuses[l.id] : undefined}
              masteries={hydrated ? masteries : undefined}
              bookmarked={bookmarkSet.has(l.id)}
              onBookmark={() => onBookmark(l.id)}
            />
          ))}
        </ol>
      )}
    </section>
  );
}

/** A skill's level as an icon, with its name for screen readers. */
function SkillLevelMark({ level }: { level: MasteryLevel }) {
  return (
    <>
      <LevelIcon level={level} size={14} />
      <span className="sr-only">{LEVEL_META[level].label}: </span>
    </>
  );
}

function LessonRow({
  lesson,
  status,
  masteries,
  bookmarked,
  onBookmark,
}: {
  lesson: Lesson;
  status: LessonStatus | undefined;
  masteries: ReturnType<typeof useMasteries> | undefined;
  bookmarked: boolean;
  onBookmark: () => void;
}) {
  const skills = lesson.skillIds.map((id) => getSkill(id)).filter((s): s is NonNullable<typeof s> => !!s);
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 border-t border-border px-4 py-3 first:border-t-0 sm:grid-cols-[72px_minmax(0,1fr)_auto] sm:gap-x-4">
      <span className="col-span-2 text-[13px] tabular-nums text-muted sm:col-span-1 sm:pt-0.5">{lesson.day}</span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link href={`/learn/${lesson.id}`} className="-my-2 inline-block py-2 text-[16px] font-bold leading-snug text-accent-text underline-offset-2 hover:underline">
            {lesson.title}
          </Link>
          {lesson.kind !== "lesson" && <Badge tone="outline">{KIND_LABEL[lesson.kind]}</Badge>}
        </div>
        {skills.length > 0 && (
          <ul className="mt-1.5 flex flex-wrap gap-1" aria-label="Skills">
            {skills.map((s) => (
              <li key={s.id}>
                <Badge tone="neutral" className="gap-1.5 font-normal">
                  {masteries && <SkillLevelMark level={skillLevel(masteries, s.id)} />}
                  {s.name}
                </Badge>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex flex-col items-end gap-1.5">
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={onBookmark}
            aria-pressed={bookmarked}
            aria-label={bookmarked ? `Remove bookmark: ${lesson.title}` : `Bookmark: ${lesson.title}`}
            className={cn("flex size-9 items-center justify-center rounded-md hover:bg-surface-2", bookmarked ? "text-accent-text" : "text-muted hover:text-fg")}
          >
            <Bookmark className={cn("size-4", bookmarked && "fill-current")} aria-hidden />
          </button>
          <a
            href={lesson.sourceUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Teacher page for ${lesson.title} (opens in a new tab)`}
            className="flex size-9 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-fg"
          >
            <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
        {status ? <StatusLabel status={status} /> : <span className="h-4 w-16 animate-pulse rounded bg-surface-3" aria-hidden />}
      </div>
    </li>
  );
}
