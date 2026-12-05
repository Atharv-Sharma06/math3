"use client";

import Link from "next/link";
import { MathText } from "@/components/math/math-text";
import { StatusLabel } from "@/components/curriculum/status";
import type { Lesson } from "@/lib/curriculum";
import { getUnit, lessonsForUnit } from "@/lib/curriculum";
import type { LessonStatus } from "@/lib/mastery";
import { cn } from "@/lib/utils";
import type { TocEntry } from "./lesson-utils";

/** Left rail: unit lesson navigation plus an in-page table of contents with scroll-spy. */
export function LessonRail({
  lesson,
  toc,
  activeId,
  onJump,
  statuses,
  onNavigate,
}: {
  lesson: Lesson;
  toc: TocEntry[];
  activeId: string | null;
  onJump: (id: string) => void;
  statuses: Record<string, LessonStatus> | null;
  onNavigate?: () => void;
}) {
  const unit = getUnit(lesson.unitId);
  const siblings = lessonsForUnit(lesson.unitId);
  return (
    <nav aria-label="Lesson navigation" className="flex min-h-full flex-col gap-6 px-3 py-4 text-[13.5px]">
      <div>
        <Link
          href={`/curriculum#${lesson.unitId}`}
          onClick={onNavigate}
          className="mb-1.5 block rounded px-2 text-[13px] font-medium text-muted hover:text-fg"
        >
          Unit {unit?.number}: {unit?.shortTitle}
        </Link>
        <ol className="grid grid-cols-[minmax(0,1fr)] gap-px">
          {siblings.map((l) => {
            const current = l.id === lesson.id;
            const status = statuses?.[l.id];
            return (
              <li key={l.id}>
                <Link
                  href={`/learn/${l.id}`}
                  aria-current={current ? "page" : undefined}
                  onClick={onNavigate}
                  className={cn(
                    "flex min-h-9 items-start gap-2 rounded-md px-2 py-1.5 leading-snug transition-colors",
                    current ? "bg-surface-3 font-medium text-fg" : "text-fg-2 hover:bg-surface-2 hover:text-fg",
                  )}
                >
                  <span className="mt-px w-4 shrink-0">{status ? <StatusLabel status={status} glyphOnly /> : <span className="mt-1 block size-3 rounded-full bg-surface-3" aria-hidden />}</span>
                  <span className="min-w-0 flex-1">
                    <span className="mr-1.5 tabular-nums text-faint">{l.day.replace(/^Day\s+/i, "")}</span>
                    {l.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>

      <div>
        <p className="mb-1.5 px-2 text-[13px] font-medium text-muted">On this page</p>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-px">
          {toc.map((t, i) =>
            t.type === "group" ? (
              <li key={`g-${i}`} className="mt-2 px-2 pb-0.5 text-[12px] font-medium text-faint">
                {t.label}
              </li>
            ) : (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  aria-current={activeId === t.id ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onJump(t.id);
                    onNavigate?.();
                  }}
                  className={cn(
                    "flex min-h-9 items-center rounded-md border-l-2 py-1 pr-2 leading-snug transition-colors",
                    t.level === 1 ? "pl-4" : "pl-2",
                    activeId === t.id ? "border-accent bg-accent-soft/60 font-medium text-fg" : "border-transparent text-fg-2 hover:bg-surface-2 hover:text-fg",
                  )}
                >
                  <MathText inline>{t.label}</MathText>
                </a>
              </li>
            ),
          )}
        </ul>
      </div>
    </nav>
  );
}
