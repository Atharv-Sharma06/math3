"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Button } from "@/components/ui/button";
import { Label, Select } from "@/components/ui/input";
import { EmptyState, SectionHeader } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { GROUP_LABELS, getSkill } from "@/lib/curriculum";
import { MISCONCEPTIONS, type MisconceptionId } from "@/lib/questions/misconceptions";
import { useNow } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import type { MistakeEntry } from "@/lib/store/types";
import { cn } from "@/lib/utils";
import { MODE_LABEL, MistakeRow } from "./mistake-entry";

type Status = "open" | "resolved" | "all";
type GroupBy = "none" | "unit" | "skill" | "misconception";
const DAY = 86_400_000;

export function MistakesView() {
  const hydrated = useStudy((s) => s.hydrated);
  return (
    <div className="mx-auto w-full max-w-4xl">
      <PageHeader
        title="Mistake notebook"
        description="Every wrong answer is saved here automatically. Retry similar problems until it sticks."
        breadcrumbs={[{ label: "Mistake notebook" }]}
        actions={
          <Button asChild variant="primary">
            <Link href="/practice?mode=fix">Fix my weaknesses</Link>
          </Button>
        }
      />
      {hydrated ? (
        <Body />
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3" aria-busy="true" aria-label="Loading mistakes">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-12 animate-pulse rounded-md bg-surface-2" />
          ))}
        </div>
      )}
    </div>
  );
}

function Body() {
  const mistakesMap = useStudy((s) => s.mistakes);
  const now = useNow();
  const all = useMemo(() => Object.values(mistakesMap).sort((a, b) => b.ts - a.ts), [mistakesMap]);
  const [status, setStatus] = useState<Status>("open");
  const [unit, setUnit] = useState("");
  const [skill, setSkill] = useState("");
  const [mis, setMis] = useState("");
  const [mode, setMode] = useState("");
  const [range, setRange] = useState("");
  const [groupBy, setGroupBy] = useState<GroupBy>("none");

  const openCount = all.filter((m) => !m.resolved).length;
  const resolvedCount = all.length - openCount;

  const misBars = useMemo(() => {
    const counts = new Map<MisconceptionId, number>();
    for (const m of all) if (m.misconception && !m.resolved && m.misconception in MISCONCEPTIONS) counts.set(m.misconception, (counts.get(m.misconception) ?? 0) + (m.count || 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [all]);

  const filtered = useMemo(
    () =>
      all.filter(
        (m) =>
          (status === "all" || (status === "open" ? !m.resolved : m.resolved)) &&
          (!unit || m.unitId === unit) &&
          (!skill || m.skillId === skill) &&
          (!mis || m.misconception === mis) &&
          (!mode || m.mode === mode) &&
          (!range || now - m.ts <= Number(range) * DAY),
      ),
    [all, status, unit, skill, mis, mode, range, now],
  );

  const groups = useMemo(() => {
    if (groupBy === "none") return [{ key: "all", label: "", items: filtered }];
    const map = new Map<string, MistakeEntry[]>();
    for (const m of filtered) {
      const k = groupBy === "unit" ? m.unitId : groupBy === "skill" ? m.skillId : (m.misconception ?? "none");
      map.set(k, [...(map.get(k) ?? []), m]);
    }
    const label = (k: string) =>
      groupBy === "unit" ? (GROUP_LABELS[k as keyof typeof GROUP_LABELS] ?? k) : groupBy === "skill" ? (getSkill(k)?.name ?? k) : k === "none" ? "No specific misconception" : MISCONCEPTIONS[k as MisconceptionId]?.label ?? k;
    return [...map.entries()].sort((a, b) => b[1].length - a[1].length).map(([key, items]) => ({ key, label: label(key), items }));
  }, [filtered, groupBy]);

  if (all.length === 0) {
    return (
      <EmptyState
        title="No mistakes yet"
        body="When you answer a question wrong in practice, a lesson check or an exam, it is saved here with the full explanation. Mistakes you fix on new problems are marked resolved."
        action={
          <Button asChild variant="primary">
            <Link href="/practice">Start practicing</Link>
          </Button>
        }
      />
    );
  }

  const skillOptions = [...new Set(all.map((m) => m.skillId))].sort((a, b) => (getSkill(a)?.name ?? a).localeCompare(getSkill(b)?.name ?? b));
  const unitOptions = [...new Set(all.map((m) => m.unitId))].sort();
  const modeOptions = [...new Set(all.map((m) => m.mode))];
  const misOptions = [...new Set(all.map((m) => m.misconception).filter((x): x is MisconceptionId => !!x))];
  const filtersActive = !!(unit || skill || mis || mode || range) || status !== "open";
  const maxBar = misBars[0]?.[1] ?? 1;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <section aria-label="Summary" className="grid gap-6 border-b border-border pb-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
        <dl className="flex gap-8">
          <div>
            <dt className="text-[13px] text-muted">Open</dt>
            <dd className="text-[28px] font-semibold tabular-nums leading-tight text-fg">{openCount}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-muted">Resolved</dt>
            <dd className="text-[28px] font-semibold tabular-nums leading-tight text-fg">{resolvedCount}</dd>
          </div>
        </dl>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
          <h2 className="text-[13px] font-medium text-fg-2">Most common misconceptions in open mistakes</h2>
          {misBars.length === 0 ? (
            <p className="text-[13px] text-muted">No misconceptions are tagged on your open mistakes.</p>
          ) : (
            <ul className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
              {misBars.map(([id, n]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setMis(mis === id ? "" : id)}
                    aria-pressed={mis === id}
                    className="grid min-h-8 w-full grid-cols-[minmax(0,10rem)_minmax(0,1fr)_2rem] items-center gap-3 rounded-sm text-left text-[13px] hover:text-fg"
                  >
                    <span className={cn("truncate", mis === id ? "font-semibold text-fg" : "text-fg-2")}>{MISCONCEPTIONS[id].label}</span>
                    <span className="h-1.5 overflow-hidden rounded-full bg-surface-3" aria-hidden>
                      <span className="block h-full rounded-full bg-accent" style={{ width: `${(n / maxBar) * 100}%` }} />
                    </span>
                    <span className="text-right tabular-nums text-muted">{n}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section aria-label="Filters" className="grid grid-cols-[minmax(0,1fr)] gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Segmented<Status>
            ariaLabel="Status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "open", label: `Open (${openCount})` },
              { value: "resolved", label: `Resolved (${resolvedCount})` },
              { value: "all", label: "All" },
            ]}
          />
          <div className="flex items-center gap-2">
            <Label htmlFor="group-by">Group by</Label>
            <Select id="group-by" value={groupBy} onChange={(e) => setGroupBy(e.target.value as GroupBy)} className="w-48">
              <option value="none">Newest first</option>
              <option value="unit">Unit</option>
              <option value="skill">Skill</option>
              <option value="misconception">Misconception</option>
            </Select>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          <Filter label="Unit" value={unit} onChange={setUnit}>
            {unitOptions.map((u) => (
              <option key={u} value={u}>
                {GROUP_LABELS[u as keyof typeof GROUP_LABELS] ?? u}
              </option>
            ))}
          </Filter>
          <Filter label="Skill" value={skill} onChange={setSkill}>
            {skillOptions.map((s) => (
              <option key={s} value={s}>
                {getSkill(s)?.name ?? s}
              </option>
            ))}
          </Filter>
          <Filter label="Misconception" value={mis} onChange={setMis}>
            {misOptions.map((id) => (
              <option key={id} value={id}>
                {MISCONCEPTIONS[id].label}
              </option>
            ))}
          </Filter>
          <Filter label="Source" value={mode} onChange={setMode}>
            {modeOptions.map((id) => (
              <option key={id} value={id}>
                {MODE_LABEL[id] ?? id}
              </option>
            ))}
          </Filter>
          <Filter label="Date" value={range} onChange={setRange} anyLabel="Any time">
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </Filter>
        </div>
        {filtersActive && (
          <button
            type="button"
            className="w-fit text-[13px] text-accent-text underline-offset-2 hover:underline"
            onClick={() => {
              setStatus("open");
              setUnit("");
              setSkill("");
              setMis("");
              setMode("");
              setRange("");
            }}
          >
            Reset filters
          </button>
        )}
      </section>

      <section aria-label="Mistakes" className="grid grid-cols-[minmax(0,1fr)] gap-6">
        {filtered.length === 0 ? (
          <EmptyState
            title={status === "open" && openCount === 0 ? "No open mistakes" : "No mistakes match these filters"}
            body={status === "open" && openCount === 0 ? "Everything is resolved. Switch to Resolved to see what you fixed." : "Try removing a filter."}
          />
        ) : (
          groups.map((g) => (
            <div key={g.key} className="grid grid-cols-[minmax(0,1fr)] gap-1">
              {g.label && <SectionHeader as="h3" title={`${g.label} (${g.items.length})`} className="mb-1" />}
              <ul className="border-y border-border">
                {g.items.map((m) => (
                  <MistakeRow key={m.id} entryId={m.id} />
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

function Filter({ label, value, onChange, children, anyLabel = "All" }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode; anyLabel?: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-1">
      <Label>{label}</Label>
      <Select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{anyLabel}</option>
        {children}
      </Select>
    </div>
  );
}
