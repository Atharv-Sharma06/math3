"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { NoteUnitId } from "@/lib/content/notes-types";
import { NOTE_GROUPS, noteHref } from "@/lib/notes";
import { cn } from "@/lib/utils";

/** Left rail: every unit and its topics. The current unit starts open. */
export function NotesNav({ activeId, activeUnit, existing, onNavigate }: { activeId?: string; activeUnit?: NoteUnitId; existing: ReadonlySet<string>; onNavigate?: () => void }) {
  const [open, setOpen] = useState<Set<NoteUnitId>>(() => new Set(activeUnit ? [activeUnit] : ["f"]));
  const toggle = (u: NoteUnitId) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(u)) next.delete(u);
      else next.add(u);
      return next;
    });

  return (
    <nav aria-label="All notes" className="flex flex-col gap-1 px-3 py-4 text-[13.5px]">
      <Link href="/notes" onClick={onNavigate} className="mb-2 rounded px-2 py-1 text-[13px] font-medium text-muted hover:text-fg">
        All notes
      </Link>
      {NOTE_GROUPS.map((g) => {
        const items = g.items.filter((i) => existing.has(i.id));
        if (items.length === 0) return null;
        const isOpen = open.has(g.unitId);
        return (
          <div key={g.unitId}>
            <button
              type="button"
              onClick={() => toggle(g.unitId)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-1.5 rounded px-2 py-1.5 text-left text-[12.5px] font-medium text-muted hover:text-fg pointer-coarse:min-h-9"
            >
              <ChevronRight className={cn("size-3.5 shrink-0 transition-transform", isOpen && "rotate-90")} aria-hidden />
              <span className="truncate">
                {g.label}: {g.title}
              </span>
            </button>
            {isOpen && (
              <ul className="mb-2 ml-3 grid gap-px border-l border-border pl-2">
                {items.map((i) => {
                  const active = i.id === activeId;
                  return (
                    <li key={i.id}>
                      <Link
                        href={noteHref(i.id)}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block rounded-md px-2 py-1.5 leading-snug pointer-coarse:min-h-9",
                          active ? "bg-surface-2 font-medium text-fg" : "text-fg-2 hover:bg-surface-2 hover:text-fg",
                        )}
                      >
                        {i.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}
