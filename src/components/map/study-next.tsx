"use client";

import { useMemo, useState } from "react";
import { getSkill } from "@/lib/curriculum";
import { masteryOf, type MasteryMap } from "@/lib/mastery";
import { cn } from "@/lib/utils";
import { descendantsOf, studyNext } from "./graph-utils";
import { StatusIcon } from "./status";

const COLLAPSED = 6;

function Chip({ id, masteries, active, onPick, hint }: { id: string; masteries: MasteryMap; active: boolean; onPick: (id: string) => void; hint?: string }) {
  const s = getSkill(id);
  if (!s) return null;
  return (
    <li>
      <button
        type="button"
        onClick={() => onPick(id)}
        aria-pressed={active}
        className={cn(
          "inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-md border px-2.5 py-1 text-left text-[13px] text-fg transition-colors hover:bg-surface-2",
          active ? "border-accent bg-accent-soft" : "border-border bg-surface hover:border-border-strong",
        )}
      >
        <StatusIcon status={masteryOf(masteries, id).status} size={15} className="shrink-0" />
        <span className="min-w-0 truncate">{s.name}</span>
        {hint && <span className="shrink-0 text-[12px] text-muted tabular-nums">{hint}</span>}
      </button>
    </li>
  );
}

/** What to study next: skills whose prerequisites are solid, and weak skills that hold others back. */
export function StudyNext({
  masteries,
  hydrated,
  selectedId,
  hasActivity,
  onPick,
}: {
  masteries: MasteryMap;
  hydrated: boolean;
  selectedId: string | null;
  hasActivity: boolean;
  onPick: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const next = useMemo(() => studyNext(masteries), [masteries]);

  if (!hydrated) {
    return (
      <div className="rounded-lg border border-border bg-surface p-4" aria-busy="true" aria-label="Loading study suggestions">
        <div className="h-4 w-24 animate-pulse rounded bg-surface-3" />
        <div className="mt-3 flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-9 w-36 animate-pulse rounded-md bg-surface-3" />
          ))}
        </div>
      </div>
    );
  }

  const shown = expanded ? next.frontier : next.frontier.slice(0, COLLAPSED);
  const hidden = next.frontier.length - shown.length;

  return (
    <section aria-labelledby="study-next-title" className="rounded-lg border border-border bg-surface px-4 py-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="study-next-title" className="text-[14px] font-semibold text-fg">
          Study next
        </h2>
        <p className="text-[12px] text-muted">
          {hasActivity
            ? "Ready skills have solid prerequisites but are not mastered yet."
            : "No practice yet, so these are the skills with no prerequisites. Practice one to start your map."}
        </p>
      </div>

      {next.blockers.length > 0 && (
        <div className="mt-3">
          <p className="mb-1.5 text-[12px] font-medium text-danger">Fix first: weak skills holding others back</p>
          <ul className="flex flex-wrap gap-1.5">
            {next.blockers.slice(0, 5).map((id) => (
              <Chip key={id} id={id} masteries={masteries} active={id === selectedId} onPick={onPick} hint={`unlocks ${descendantsOf(id).size}`} />
            ))}
          </ul>
        </div>
      )}

      <div className="mt-3">
        <p className="mb-1.5 text-[12px] font-medium text-muted">Ready to learn</p>
        {next.frontier.length === 0 ? (
          <p className="text-[13px] text-muted">
            {next.blockers.length > 0
              ? "Nothing is ready until the weak skills above are repaired."
              : "Every skill with solid prerequisites is mastered. Review the ones marked due."}
          </p>
        ) : (
          <ul className="flex flex-wrap gap-1.5">
            {shown.map((id) => (
              <Chip key={id} id={id} masteries={masteries} active={id === selectedId} onPick={onPick} />
            ))}
            {(hidden > 0 || expanded) && next.frontier.length > COLLAPSED && (
              <li>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((e) => !e)}
                  className="inline-flex min-h-9 items-center rounded-md px-2.5 text-[13px] text-accent-text hover:underline"
                >
                  {expanded ? "Show fewer" : `Show ${hidden} more`}
                </button>
              </li>
            )}
          </ul>
        )}
      </div>
    </section>
  );
}
