"use client";

import { ArrowLeft, ArrowRight, Bookmark, Check, ExternalLink, ListTree, Maximize2, Minimize2, PanelRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocalPref } from "@/components/curriculum/local-pref";
import { KIND_LABEL } from "@/components/curriculum/status";
import { PageHeader } from "@/components/shell/page-header";
import { isTypingTarget } from "@/components/shell/use-global-shortcuts";
import { useFocusMode } from "@/components/shell/focus-mode";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Meter } from "@/components/ui/meter";
import { useReducedMotion } from "@/components/viz/use-reduced-motion";
import { getLessonContent } from "@/content/lessons";
import { getLesson, getSkill, getUnit } from "@/lib/curriculum";
import type { Lesson } from "@/lib/curriculum";
import { lessonStatus, type LessonStatus } from "@/lib/mastery";
import type { Response, ValidationResult } from "@/lib/questions/types";
import { useMasteries } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import {
  Block,
  CorrectionsBlock,
  Intuition,
  MistakesBlock,
  Objectives,
  SectionBlock,
  SourcesBlock,
  SupplementalBlock,
  TeacherNotes,
  Vocabulary,
} from "./blocks";
import { CheckpointBlock, type CheckpointReport } from "./checkpoint";
import { ExamplesBlock } from "./example";
import { anchors, buildToc, checkpointQuestion, courseLessonIds } from "./lesson-utils";
import { MasteryBlock } from "./mastery-block";
import { PracticeBlock } from "./practice-block";
import { LessonRail } from "./rail";
import { Sheet } from "./sheet";
import { StartHere, type LessonNotesLink } from "./start-here";
import { ToolsPanel } from "./tools-panel";
import { useLessonTracking, useScrollSpy, useSectionTracking } from "./use-lesson-tracking";

export function LessonView({ lessonId, notes }: { lessonId: string; notes?: LessonNotesLink }) {
  const lesson = getLesson(lessonId)!;
  const content = getLessonContent(lessonId);
  const unit = getUnit(lesson.unitId);

  const hydrated = useStudy((s) => s.hydrated);
  const progress = useStudy((s) => s.lessons[lessonId]);
  const allProgress = useStudy((s) => s.lessons);
  const bookmarked = useStudy((s) => s.bookmarks.lessons.includes(lessonId));
  const toggleBookmark = useStudy((s) => s.toggleLessonBookmark);
  const markSection = useStudy((s) => s.markSection);
  const masteries = useMasteries();
  const reduced = useReducedMotion();
  const { focus, toggleFocus, setFocus } = useFocusMode();

  const [railPref, setRailPref] = useLocalPref("m3-lesson-rail", "1");
  const [toolsPref, setToolsPref] = useLocalPref("m3-lesson-tools", "1");
  const [contentsOpen, setContentsOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  useLessonTracking(lessonId, lesson.title);
  const sectionIds = useMemo(() => content?.sections.map((s) => s.id) ?? [], [content]);
  useSectionTracking(lessonId, sectionIds);

  // Leaving the lesson always leaves focus mode.
  useEffect(() => () => setFocus(false), [setFocus]);

  const toc = useMemo(() => buildToc(lesson, content), [lesson, content]);
  const tocIds = useMemo(() => toc.flatMap((t) => (t.type === "link" ? [t.id] : [])), [toc]);
  const activeId = useScrollSpy(tocIds);

  const statuses = useMemo(() => {
    if (!hydrated) return null;
    const out: Record<string, LessonStatus> = {};
    for (const id of getUnit(lesson.unitId)?.lessonIds ?? []) out[id] = lessonStatus(id, masteries, allProgress[id]);
    return out;
  }, [hydrated, masteries, allProgress, lesson.unitId]);

  const jump = useCallback(
    (id: string) => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "start" });
      });
    },
    [reduced],
  );

  /* ---- checkpoints ------------------------------------------------------------------------ */
  const checkpoints = useMemo(() => {
    if (!content) return [];
    return content.checkpoints.flatMap((cp) => {
      const question = checkpointQuestion(lesson, cp);
      return question ? [{ cp, question }] : [];
    });
  }, [content, lesson]);
  const [activeCheckId, setActiveCheckId] = useState<string | null>(null);
  const [hintsBy, setHintsBy] = useState<Record<string, number>>({});
  const [attemptsBy, setAttemptsBy] = useState<Record<string, { response: Response; result: ValidationResult }[]>>({});

  const onActivate = useCallback((id: string) => setActiveCheckId(id), []);
  const onGraded = useCallback((id: string, response: Response, result: ValidationResult) => {
    setActiveCheckId(id);
    setAttemptsBy((p) => ({ ...p, [id]: [...(p[id] ?? []), { response, result }] }));
  }, []);
  const onHints = useCallback((id: string, n: number) => {
    setHintsBy((p) => ((p[id] ?? 0) === n ? p : { ...p, [id]: n }));
    if (n > 0) setActiveCheckId(id);
  }, []);

  // With no explicit interaction, the tutor follows the reader's position.
  const scrollCheckId = useMemo(() => {
    if (!activeId || !content) return null;
    const direct = checkpoints.find((c) => anchors.checkpoint(c.cp.id) === activeId);
    if (direct) return direct.cp.id;
    const sec = content.sections.find((s) => anchors.section(s.id) === activeId);
    return sec ? (checkpoints.find((c) => c.cp.afterSection === sec.id)?.cp.id ?? null) : null;
  }, [activeId, content, checkpoints]);
  const effectiveCheckId = activeCheckId ?? scrollCheckId ?? checkpoints[0]?.cp.id ?? null;
  const active: CheckpointReport | null = useMemo(() => {
    const c = checkpoints.find((x) => x.cp.id === effectiveCheckId);
    if (!c) return null;
    return { checkpointId: c.cp.id, question: c.question, hintsShown: hintsBy[c.cp.id] ?? 0, attempts: attemptsBy[c.cp.id] ?? [] };
  }, [checkpoints, effectiveCheckId, hintsBy, attemptsBy]);

  /* ---- keyboard: j / k move between parts, f toggles focus mode ---------------------------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      if (isTypingTarget(e.target) || document.querySelector('[role="dialog"]')) return;
      const k = e.key.toLowerCase();
      if (k === "f") {
        e.preventDefault();
        toggleFocus();
      } else if (k === "j" || k === "k") {
        e.preventDefault();
        const i = activeId ? tocIds.indexOf(activeId) : -1;
        const target = k === "j" ? tocIds[Math.min(tocIds.length - 1, i + 1)] : tocIds[Math.max(0, i - 1)];
        if (target) jump(target);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, tocIds, jump, toggleFocus]);

  /* ---- layout toggles ---------------------------------------------------------------------- */
  const isWide = (q: string) => typeof window !== "undefined" && window.matchMedia(q).matches;
  const onContents = () => (isWide("(min-width: 1024px)") ? setRailPref(railPref === "1" ? "0" : "1") : setContentsOpen(true));
  const onTools = () => (isWide("(min-width: 1280px)") ? setToolsPref(toolsPref === "1" ? "0" : "1") : setToolsOpen(true));
  const showRail = !focus && railPref === "1";
  const showTools = !focus && toolsPref === "1";

  /* ---- reviewed ---------------------------------------------------------------------------- */
  const reviewIds = content?.sections.length ? content.sections.map((s) => s.id) : ["reviewed"];
  const seenSet = new Set(progress?.sectionsSeen ?? []);
  const reviewed = hydrated && reviewIds.every((id) => seenSet.has(id));
  const markReviewed = () => reviewIds.forEach((id) => markSection(lessonId, id));

  const order = courseLessonIds();
  const pos = order.indexOf(lessonId);
  const prev = pos > 0 ? getLesson(order[pos - 1]!) : undefined;
  const next = pos >= 0 && pos < order.length - 1 ? getLesson(order[pos + 1]!) : undefined;

  const skills = lesson.skillIds.map((id) => getSkill(id)).filter((s): s is NonNullable<typeof s> => !!s);
  const stickyTop = focus ? "top-0" : "top-12";
  const orphanCheckpoints = checkpoints.filter((c) => !content?.sections.some((s) => s.id === c.cp.afterSection));
  const displayOrder = [...(content?.sections.flatMap((s) => checkpoints.filter((c) => c.cp.afterSection === s.id)) ?? []), ...orphanCheckpoints];
  const renderCheckpoint = (c: (typeof checkpoints)[number]) => (
    <CheckpointBlock
      key={c.cp.id}
      lessonId={lessonId}
      checkpoint={c.cp}
      question={c.question}
      index={displayOrder.indexOf(c)}
      onActivate={onActivate}
      onGraded={onGraded}
      onHints={onHints}
    />
  );

  return (
    <div className="mx-auto flex w-full max-w-[1560px] items-start">
      {showRail && (
        <aside aria-label="Lesson contents" className={cn("sticky hidden h-[calc(100dvh-3rem)] w-[272px] shrink-0 overflow-y-auto border-r border-border lg:block", stickyTop, focus && "h-dvh")}>
          <LessonRail lesson={lesson} toc={toc} activeId={activeId} onJump={jump} statuses={statuses} />
        </aside>
      )}

      <div className="min-w-0 flex-1">
        <div className={cn("sticky z-20 flex h-11 items-center gap-1 border-b border-border bg-bg/90 px-3 backdrop-blur sm:px-5", stickyTop)}>
          {!focus && (
            <Button variant="ghost" size="md" onClick={onContents} aria-label="Contents" aria-pressed={showRail}>
              <ListTree /> <span className="hidden sm:inline">Contents</span>
            </Button>
          )}
          {focus && <span className="truncate px-2 text-[13px] text-muted">{lesson.title}</span>}
          <div className="ml-auto flex items-center gap-1">
            {!focus && (
              <Button variant="ghost" size="md" onClick={onTools} aria-label="Tools" aria-pressed={showTools}>
                <PanelRight /> <span className="hidden sm:inline">Tools</span>
              </Button>
            )}
            <Button variant="ghost" size="md" onClick={toggleFocus} aria-pressed={focus} aria-label={focus ? "Exit focus mode" : "Enter focus mode"}>
              {focus ? <Minimize2 /> : <Maximize2 />}
              <span className="hidden sm:inline">{focus ? "Exit focus" : "Focus"}</span>
              <Kbd className="hidden sm:inline-flex">{focus ? "Esc" : "F"}</Kbd>
            </Button>
          </div>
        </div>

        <article className="px-4 pb-24 pt-6 sm:px-8 lg:px-10" aria-label={lesson.title}>
          <div className="mx-auto max-w-[46rem]">
            <PageHeader
              className="mb-4"
              title={lesson.title}
              breadcrumbs={[
                { label: "Curriculum", href: "/curriculum" },
                { label: `Unit ${unit?.number}`, href: `/curriculum#${lesson.unitId}` },
                { label: lesson.day },
              ]}
              actions={
                <>
                  <Button
                    variant="secondary"
                    onClick={() => toggleBookmark(lessonId)}
                    aria-pressed={bookmarked}
                    disabled={!hydrated}
                    className={cn(bookmarked && "border-accent/50 text-accent-text")}
                  >
                    <Bookmark className={cn(bookmarked && "fill-current")} /> {bookmarked ? "Bookmarked" : "Bookmark"}
                  </Button>
                  <Button variant={reviewed ? "subtle" : "secondary"} onClick={markReviewed} disabled={!hydrated || reviewed}>
                    <Check /> {reviewed ? "Reviewed" : "Mark as reviewed"}
                  </Button>
                </>
              }
            />
            <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1.5">
              <Badge tone="outline">{lesson.day}</Badge>
              {lesson.kind !== "lesson" && <Badge tone="neutral">{KIND_LABEL[lesson.kind]}</Badge>}
              {skills.map((s) => (
                <Badge key={s.id} tone="accent" className="font-normal">
                  {s.name}
                </Badge>
              ))}
              <a href={lesson.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-fg pointer-coarse:min-h-9">
                Teacher page <ExternalLink className="size-3" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <LessonProgressLine
              hydrated={hydrated}
              sectionsSeen={content ? content.sections.filter((s) => seenSet.has(s.id)).length : 0}
              sectionTotal={content?.sections.length ?? 0}
              checksPassed={content ? content.checkpoints.filter((c) => progress?.checkpointsPassed.includes(c.id)).length : 0}
              checkTotal={content?.checkpoints.length ?? 0}
            />
            {notes && <StartHere notes={notes} />}

            <Objectives items={content?.objectives.length ? content.objectives : lesson.objectives} />

            {content ? (
              <>
                <Intuition text={content.intuition} />
                {content.vocabulary.length > 0 && <Vocabulary items={content.vocabulary} />}

                <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-12 border-t border-border pt-9">
                  <h2 className="sr-only">Explanation</h2>
                  {content.sections.map((s, i) => (
                    <div key={s.id} className="grid grid-cols-[minmax(0,1fr)] gap-8">
                      <SectionBlock section={s} index={i} />
                      {checkpoints.filter((c) => c.cp.afterSection === s.id).map(renderCheckpoint)}
                    </div>
                  ))}
                  {orphanCheckpoints.length > 0 && (
                    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
                      {orphanCheckpoints.map(renderCheckpoint)}
                    </div>
                  )}
                </div>

                {content.examples.length > 0 && <ExamplesBlock lessonId={lessonId} examples={content.examples} />}
                {content.teacherNotes && <TeacherNotes text={content.teacherNotes} />}
                {content.misconceptions.length > 0 && <MistakesBlock items={content.misconceptions} />}
                {content.supplemental && content.supplemental.length > 0 && <SupplementalBlock items={content.supplemental} />}
                {content.corrections && content.corrections.length > 0 && <CorrectionsBlock items={content.corrections} />}
              </>
            ) : (
              <Block id="l-topics" title="What the teacher's materials cover" description="The written lesson for this day is not available. These are the topics from the source notes, in order.">
                <ol className="ml-5 list-decimal space-y-1.5 font-serif text-[17.5px] leading-snug text-fg">
                  {lesson.topics.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ol>
              </Block>
            )}

            <PracticeBlock lesson={lesson} content={content} />
            <MasteryBlock lesson={lesson} content={content} />
            <SourcesBlock lesson={lesson} />

            <nav aria-label="Previous and next lesson" className="mt-16 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
              <PagerLink lesson={prev} dir="prev" />
              <PagerLink lesson={next} dir="next" />
            </nav>
          </div>
        </article>
      </div>

      {showTools && (
        <aside aria-label="Lesson tools" className={cn("sticky hidden h-[calc(100dvh-3rem)] w-[320px] shrink-0 overflow-y-auto border-l border-border xl:block", stickyTop)}>
          <ToolsPanel lesson={lesson} content={content} active={active} />
        </aside>
      )}

      <div className="lg:hidden">
        <Sheet open={contentsOpen} onOpenChange={setContentsOpen} side="left" title="Lesson contents">
          <LessonRail lesson={lesson} toc={toc} activeId={activeId} onJump={jump} statuses={statuses} onNavigate={() => setContentsOpen(false)} />
        </Sheet>
      </div>
      <div className="xl:hidden">
        <Sheet open={toolsOpen} onOpenChange={setToolsOpen} side="right" title="Lesson tools">
          <ToolsPanel lesson={lesson} content={content} active={active} />
        </Sheet>
      </div>
    </div>
  );
}

function LessonProgressLine({
  hydrated,
  sectionsSeen,
  sectionTotal,
  checksPassed,
  checkTotal,
}: {
  hydrated: boolean;
  sectionsSeen: number;
  sectionTotal: number;
  checksPassed: number;
  checkTotal: number;
}) {
  if (sectionTotal === 0) return null;
  if (!hydrated) return <div className="mt-3 h-4 w-56 animate-pulse rounded bg-surface-3" aria-hidden />;
  return (
    <div className="mt-3 flex max-w-sm items-center gap-3 text-[13px] tabular-nums text-muted">
      <Meter value={sectionsSeen / sectionTotal} className="w-24" label="Sections read" />
      <span>
        {sectionsSeen} of {sectionTotal} sections read{checkTotal > 0 ? `, ${checksPassed} of ${checkTotal} checks passed` : ""}
      </span>
    </div>
  );
}

function PagerLink({ lesson, dir }: { lesson: Lesson | undefined; dir: "prev" | "next" }) {
  if (!lesson) return <span className="hidden sm:block" />;
  const unit = getUnit(lesson.unitId);
  return (
    <Link
      href={`/learn/${lesson.id}`}
      rel={dir}
      className={cn(
        "group flex min-h-16 flex-col justify-center gap-0.5 rounded-lg border border-border bg-surface px-4 py-3 transition-colors hover:border-border-strong hover:bg-surface-2",
        dir === "next" && "items-end text-right sm:col-start-2",
      )}
    >
      <span className="flex items-center gap-1.5 text-[12px] text-muted">
        {dir === "prev" && <ArrowLeft className="size-3.5" aria-hidden />}
        {dir === "prev" ? "Previous" : "Next"}: Unit {unit?.number}, {lesson.day}
        {dir === "next" && <ArrowRight className="size-3.5" aria-hidden />}
      </span>
      <span className="text-[15px] font-medium leading-snug text-fg group-hover:text-accent-text">{lesson.title}</span>
    </Link>
  );
}
