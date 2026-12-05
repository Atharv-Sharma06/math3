"use client";

import { ArrowLeft, ArrowRight, BookOpen, ListTree, PencilLine, PlayCircle, Printer } from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { MathText } from "@/components/math/math-text";
import { Sheet } from "@/components/lesson/sheet";
import { useScrollSpy } from "@/components/lesson/use-lesson-tracking";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/components/viz/use-reduced-motion";
import type { TopicNotes } from "@/lib/content/notes-types";
import { getFoundationTopic } from "@/lib/curriculum/foundations";
import { adjacentNotes, collectEquations, noteAnchors, noteGroup, noteHref, noteOutline, type NoteOutlineItem } from "@/lib/notes";
import { cn } from "@/lib/utils";
import { EquationCard, NoteBlocks, NoteTable, NoteText } from "./note-blocks";
import { NotesNav } from "./notes-nav";
import { VideoCard } from "./video";

interface TocItem {
  id: string;
  title: string;
  depth: 0 | 1;
}

export function NotesView({ note, existingIds, hasLesson }: { note: TopicNotes; existingIds: string[]; hasLesson: boolean }) {
  const existing = useMemo(() => new Set(existingIds), [existingIds]);
  const reduced = useReducedMotion();
  const [navOpen, setNavOpen] = useState(false);
  const group = noteGroup(note.unitId);
  const outline = noteOutline(note.id);
  const equations = useMemo(() => collectEquations(note), [note]);
  const { prev, next } = adjacentNotes(note.id, existing);
  const before = note.before.map((id) => noteOutline(id)).filter((n): n is NoteOutlineItem => !!n && existing.has(n.id));

  const practiceHref = useMemo(() => {
    if (note.unitId === "f") {
      const skill = getFoundationTopic(note.id)?.skillIds[0];
      return skill ? `/practice?skill=${encodeURIComponent(skill)}` : null;
    }
    return hasLesson ? `/learn/${note.id}#l-practice` : null;
  }, [note, hasLesson]);

  const toc: TocItem[] = useMemo(
    () => [
      { id: noteAnchors.video, title: note.videos.length > 1 ? "Videos" : "Video", depth: 0 },
      ...note.sections.flatMap((s) => [
        { id: noteAnchors.section(s.id), title: s.title, depth: 0 as const },
        ...(s.subsections ?? []).map((sub) => ({ id: noteAnchors.subsection(s.id, sub.id), title: sub.title, depth: 1 as const })),
      ]),
      ...(equations.length ? [{ id: noteAnchors.equations, title: "Every equation on this page", depth: 0 as const }] : []),
      { id: noteAnchors.summary, title: "Summary review table", depth: 0 },
    ],
    [note, equations.length],
  );
  const tocIds = useMemo(() => toc.map((t) => t.id), [toc]);
  const activeId = useScrollSpy(tocIds);

  const jump = useCallback(
    (id: string) => {
      document.getElementById(id)?.scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    },
    [reduced],
  );

  return (
    <div className="mx-auto flex w-full max-w-[1560px] items-start">
      <aside aria-label="Notes navigation" className="no-print sticky top-12 hidden h-[calc(100dvh-3rem)] w-[256px] shrink-0 overflow-y-auto border-r border-border xl:block">
        <NotesNav activeId={note.id} activeUnit={note.unitId} existing={existing} />
      </aside>

      <article className="min-w-0 flex-1 px-4 pb-24 pt-6 sm:px-8 lg:px-12" aria-labelledby="note-title">
        <div className="mx-auto max-w-[46rem]">
          <div className="no-print mb-6 flex items-center gap-2 xl:hidden">
            <Button variant="secondary" onClick={() => setNavOpen(true)}>
              <ListTree /> All topics
            </Button>
          </div>

          <nav aria-label="Breadcrumb" className="no-print mb-5 text-[13px] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/notes" className="hover:text-fg">
                  Notes
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                {group?.label}: {group?.title}
              </li>
              {outline?.day && (
                <>
                  <li aria-hidden>/</li>
                  <li>{outline.day}</li>
                </>
              )}
            </ol>
          </nav>

          <h1 id="note-title" className="font-serif text-[2.5rem] font-medium leading-[1.06] tracking-[-0.015em] text-fg sm:text-[3.1rem]">
            {note.title}
          </h1>
          <div className="mt-3 text-[18px] leading-snug text-muted">
            <MathText inline>{note.subtitle}</MathText>
          </div>

          <div className="no-print mt-6 flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => jump(noteAnchors.video)}>
              <PlayCircle /> Watch the video
            </Button>
            {hasLesson && (
              <Button asChild variant="secondary">
                <Link href={`/learn/${note.id}`}>
                  <BookOpen /> Interactive lesson
                </Link>
              </Button>
            )}
            {practiceHref && (
              <Button asChild variant="secondary">
                <Link href={practiceHref}>
                  <PencilLine /> Practice
                </Link>
              </Button>
            )}
            <Button variant="secondary" onClick={() => window.print()}>
              <Printer /> Save as PDF
            </Button>
          </div>

          <section aria-label="The big idea" className="mt-8 rounded-r-lg border-l-2 border-accent bg-accent-soft/50 py-4 pl-5 pr-4">
            <p className="mb-1.5 text-[13px] font-medium text-accent-text">The big idea</p>
            <NoteText className="text-[18px]">{note.bigIdea}</NoteText>
          </section>

          {before.length > 0 && (
            <section id={noteAnchors.before} aria-labelledby={noteAnchors.heading(noteAnchors.before)} className="mt-6 scroll-mt-20">
              <h2 id={noteAnchors.heading(noteAnchors.before)} className="text-[13px] font-medium text-muted">
                Read these first if they are new to you
              </h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {before.map((b) => (
                  <li key={b.id}>
                    <Link
                      href={noteHref(b.id)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1 text-[13.5px] text-fg-2 hover:border-border-strong hover:text-fg pointer-coarse:min-h-9"
                    >
                      {b.title} <ArrowRight className="size-3" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <NoteSectionShell id={noteAnchors.video} title={note.videos.length > 1 ? "Videos" : "Video"}>
            <div className="grid gap-4">
              <VideoCard video={note.videos[0]!} featured />
              {note.videos.length > 1 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {note.videos.slice(1).map((v) => (
                    <VideoCard key={v.youtubeId} video={v} />
                  ))}
                </div>
              )}
            </div>
          </NoteSectionShell>

          {note.sections.map((s) => (
            <NoteSectionShell key={s.id} id={noteAnchors.section(s.id)} title={s.title}>
              <NoteBlocks blocks={s.blocks} />
              {(s.subsections ?? []).map((sub) => {
                const id = noteAnchors.subsection(s.id, sub.id);
                return (
                  <section key={sub.id} id={id} aria-labelledby={noteAnchors.heading(id)} className="mt-9 scroll-mt-20">
                    <h3 id={noteAnchors.heading(id)} className="mb-4 text-[20px] font-semibold leading-snug tracking-tight text-fg">
                      <MathText inline>{sub.title}</MathText>
                    </h3>
                    <NoteBlocks blocks={sub.blocks} />
                  </section>
                );
              })}
            </NoteSectionShell>
          ))}

          {equations.length > 0 && (
            <NoteSectionShell id={noteAnchors.equations} title="Every equation on this page">
              <p className="notes-prose mb-5 text-muted">All the equations from these notes in one place, each read out in plain words. Open a section above for the full explanation of every symbol.</p>
              <div className="grid gap-3">
                {equations.map((eq, i) => (
                  <EquationCard key={i} eq={eq} compact />
                ))}
              </div>
            </NoteSectionShell>
          )}

          <NoteSectionShell id={noteAnchors.summary} title="Summary review table">
            <NoteTable headers={note.summary.headers} rows={note.summary.rows} caption={note.summary.caption} />
          </NoteSectionShell>

          <nav aria-label="Previous and next topic" className="no-print mt-16 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
            <Pager item={prev} dir="prev" />
            <Pager item={next} dir="next" />
          </nav>
        </div>
      </article>

      <aside aria-label="On this page" className="no-print sticky top-12 hidden h-[calc(100dvh-3rem)] w-[240px] shrink-0 overflow-y-auto py-6 pr-4 2xl:block">
        <p className="mb-2 px-2 text-[12.5px] font-medium text-muted">On this page</p>
        <ul className="grid gap-px text-[13px]">
          {toc.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  jump(t.id);
                }}
                aria-current={activeId === t.id ? "location" : undefined}
                className={cn(
                  "block rounded px-2 py-1 leading-snug",
                  t.depth === 1 && "pl-5",
                  activeId === t.id ? "font-medium text-fg" : "text-muted hover:text-fg",
                )}
              >
                <MathText inline>{t.title}</MathText>
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <div className="xl:hidden">
        <Sheet open={navOpen} onOpenChange={setNavOpen} side="left" title="All notes">
          <NotesNav activeId={note.id} activeUnit={note.unitId} existing={existing} onNavigate={() => setNavOpen(false)} />
        </Sheet>
      </div>
    </div>
  );
}

function NoteSectionShell({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={noteAnchors.heading(id)} className="mt-14 scroll-mt-20">
      <h2 id={noteAnchors.heading(id)} className="mb-6 border-b border-border pb-3 font-serif text-[1.9rem] font-medium leading-tight tracking-[-0.01em] text-fg">
        <MathText inline>{title}</MathText>
      </h2>
      {children}
    </section>
  );
}

function Pager({ item, dir }: { item?: NoteOutlineItem; dir: "prev" | "next" }) {
  if (!item) return <span className="hidden sm:block" />;
  const group = noteGroup(item.unitId);
  return (
    <Link
      href={noteHref(item.id)}
      rel={dir}
      className={cn(
        "group flex min-h-16 flex-col justify-center gap-0.5 rounded-lg border border-border bg-surface px-4 py-3 transition-colors hover:border-border-strong hover:bg-surface-2",
        dir === "next" && "items-end text-right sm:col-start-2",
      )}
    >
      <span className="flex items-center gap-1.5 text-[12px] text-muted">
        {dir === "prev" && <ArrowLeft className="size-3.5" aria-hidden />}
        {dir === "prev" ? "Previous" : "Next"}: {group?.label}
        {dir === "next" && <ArrowRight className="size-3.5" aria-hidden />}
      </span>
      <span className="text-[15px] font-medium leading-snug text-fg group-hover:text-accent-text">{item.title}</span>
    </Link>
  );
}
