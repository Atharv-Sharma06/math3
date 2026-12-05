"use client";

import { getSkill } from "@/lib/curriculum";
import { masteryOf, type MasteryMap } from "@/lib/mastery";
import { cn, pct } from "@/lib/utils";
import type { Layout } from "./graph-utils";
import { STATUS_LABEL, StatusIcon } from "./status";

/**
 * Accessible list alternative to the graph: the same skills, grouped by unit,
 * with status, prerequisites and the same click-to-open behaviour.
 */
export function ListView({
  layout,
  masteries,
  hydrated,
  selectedId,
  summaries,
  onSelect,
}: {
  layout: Layout;
  masteries: MasteryMap;
  hydrated: boolean;
  selectedId: string | null;
  summaries: Record<string, string> | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-6" data-testid="map-list">
      {layout.bands.map((band) => (
        <section key={band.group} aria-labelledby={`list-${band.group}`}>
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4 border-b border-border pb-1.5">
            <h2 id={`list-${band.group}`} className="text-[14px] font-semibold text-fg">
              {band.title} <span className="font-normal text-muted">{band.subtitle}</span>
            </h2>
            {hydrated && summaries?.[band.group] && <p className="text-[12px] tabular-nums text-muted">{summaries[band.group]}</p>}
          </div>
          <ul>
            {band.nodeIds.map((id) => {
              const skill = getSkill(id);
              if (!skill) return null;
              const m = masteryOf(masteries, id);
              const status = hydrated ? m.status : "untested";
              const prereqs = skill.prerequisites.map((p) => getSkill(p)?.name).filter(Boolean);
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onSelect(id)}
                    aria-pressed={id === selectedId}
                    data-skill-id={id}
                    className={cn(
                      "flex min-h-11 w-full items-start gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-surface-2",
                      id === selectedId && "bg-accent-soft hover:bg-accent-soft",
                    )}
                  >
                    <StatusIcon status={status} size={18} className="mt-0.5 shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] leading-snug text-fg">{skill.name}</span>
                      <span className="mt-0.5 block text-[12px] leading-snug text-muted">
                        {prereqs.length ? `Needs: ${prereqs.join(", ")}` : "No prerequisites"}
                      </span>
                    </span>
                    {hydrated && (
                      <span className="shrink-0 text-right text-[12px] text-muted">
                        <span className="block text-fg-2">{STATUS_LABEL[status]}</span>
                        {m.attempts > 0 && <span className="block tabular-nums">{pct(m.estimate)}</span>}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
