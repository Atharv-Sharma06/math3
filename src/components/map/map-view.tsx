"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Select } from "@/components/ui/input";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { GROUP_LABELS, getSkill, getUnit } from "@/lib/curriculum";
import type { SkillGroup } from "@/lib/curriculum";
import { isStrong, knowledgeGraph } from "@/lib/mastery";
import { useMasteries, useNow } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import { GraphCanvas, type CenterRequest } from "./graph-canvas";
import { layoutGraph, visibleForGroup } from "./graph-utils";
import { Legend } from "./legend";
import { ListView } from "./list-view";
import { SkillDetail } from "./skill-detail";
import { SkillSearch } from "./skill-search";
import { StudyNext } from "./study-next";

const DESKTOP_QUERY = "(min-width: 1024px)";
function subscribeDesktop(cb: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribeDesktop,
    () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia(DESKTOP_QUERY).matches : true),
    () => true,
  );
}

type Mode = "map" | "list";
const GROUPS = Object.keys(GROUP_LABELS) as SkillGroup[];

const CANVAS_H = "h-[68dvh] min-h-[420px] lg:h-[calc(100dvh-8.5rem)] lg:min-h-[540px]";

export function MapSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1680px] px-4 py-5 md:px-6" aria-busy="true">
      <div className="mb-6 h-14 w-64 animate-pulse rounded bg-surface-3" />
      <div className={cn("rounded-lg border border-border bg-surface", CANVAS_H)} />
    </div>
  );
}

export function MapView() {
  const params = useSearchParams();
  const hydrated = useStudy((s) => s.hydrated);
  const hasActivity = useStudy((s) => s.attempts.length > 0);
  const masteries = useMasteries();
  const now = useNow();
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();

  const [mode, setMode] = useState<Mode>("map");
  const [unit, setUnit] = useState<SkillGroup | "all">(() => {
    const u = params?.get("unit");
    return u && (GROUPS as string[]).includes(u) ? (u as SkillGroup) : "all";
  });
  const [showRelated, setShowRelated] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const s = params?.get("skill");
    return s && getSkill(s) ? s : null;
  });
  const [request, setRequest] = useState<CenterRequest | null>(() => {
    const s = params?.get("skill");
    return s && getSkill(s) ? { id: s, n: 1, mode: "center" } : null;
  });
  const [focusToken, setFocusToken] = useState(0);

  const graph = useMemo(() => knowledgeGraph(masteries), [masteries]);
  const visible = useMemo(() => visibleForGroup(unit), [unit]);
  const layout = useMemo(() => layoutGraph(graph, visible), [graph, visible]);

  const summaries = useMemo(() => {
    const out: Record<string, string> = {};
    const status = new Map(graph.nodes.map((n) => [n.id, n.status]));
    for (const b of layout.bands) {
      const strong = b.nodeIds.filter((id) => isStrong(status.get(id) ?? "untested")).length;
      out[b.group] = `${strong} of ${b.nodeIds.length} proficient or better`;
    }
    return out;
  }, [graph, layout.bands]);

  const select = useCallback(
    (id: string, how: { center: "center" | "reveal"; keyboard?: boolean }) => {
      if (!getSkill(id)) return;
      setSelectedId(id);
      setUnit((u) => (u !== "all" && !visibleForGroup(u)?.has(id) ? "all" : u));
      setRequest((r) => ({ id, n: (r?.n ?? 0) + 1, mode: how.center }));
      if (how.keyboard) setFocusToken((t) => t + 1);
    },
    [],
  );
  const onNodeActivate = useCallback(
    (id: string, via: "pointer" | "keyboard") => select(id, { center: desktop ? "reveal" : "center", keyboard: via === "keyboard" }),
    [select, desktop],
  );
  const pick = useCallback((id: string) => select(id, { center: "center" }), [select]);
  const close = useCallback(() => setSelectedId(null), []);

  const onUnit = (u: SkillGroup | "all") => {
    setUnit(u);
    const v = visibleForGroup(u);
    if (selectedId && v && !v.has(selectedId)) setSelectedId(null);
  };

  const detail = selectedId ? (
    <SkillDetail
      skillId={selectedId}
      masteries={masteries}
      hydrated={hydrated}
      now={now}
      onSelect={pick}
      onClose={close}
      focusToken={focusToken}
    />
  ) : null;

  const sheetOpen = !desktop && !!selectedId;

  return (
    <div className={cn("mx-auto w-full max-w-[1680px] px-4 py-5 md:px-6", sheetOpen && "pb-[56dvh]")}>
      <PageHeader
        title="Knowledge map"
        description="Every skill in the course and how they depend on each other. Hover or select a skill to trace what it needs and what it unlocks."
        breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Knowledge map" }]}
        actions={
          <Segmented<Mode>
            ariaLabel="View"
            value={mode}
            onChange={setMode}
            options={[
              { value: "map", label: "Map" },
              { value: "list", label: "List" },
            ]}
          />
        }
      />

      <StudyNext masteries={masteries} hydrated={hydrated} selectedId={selectedId} hasActivity={hasActivity} onPick={pick} />

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <SkillSearch onPick={pick} className="w-full sm:w-64" />
        <label className="flex items-center gap-2 text-[13px] text-fg-2">
          <span className="shrink-0">Show</span>
          <Select
            aria-label="Show one unit and its prerequisites"
            value={unit}
            onChange={(e) => onUnit(e.target.value as SkillGroup | "all")}
            className="h-9 w-auto max-w-[15rem] pr-8"
          >
            <option value="all">All units</option>
            {GROUPS.map((g) => (
              <option key={g} value={g}>
                {g === "f" ? "Foundations" : `Unit ${getUnit(g)?.number} · ${getUnit(g)?.shortTitle}`}
              </option>
            ))}
          </Select>
        </label>
        {unit !== "all" && <p className="text-[12px] text-muted">Showing this unit plus every prerequisite it needs from earlier units.</p>}
        {mode === "map" && <Switch checked={showRelated} onChange={setShowRelated} label="Related links" className="ml-auto" />}
      </div>

      <div className="mt-3">
        <Legend />
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          {mode === "map" ? (
            <GraphCanvas
              layout={layout}
              layoutKey={unit}
              pending={!hydrated}
              showRelated={showRelated}
              selectedId={selectedId}
              centerRequest={request}
              insetRatio={sheetOpen ? 0.62 : 0}
              summaries={summaries}
              onActivate={onNodeActivate}
              onEscape={close}
              className={CANVAS_H}
            />
          ) : (
            <ListView
              layout={layout}
              masteries={masteries}
              hydrated={hydrated}
              selectedId={selectedId}
              summaries={summaries}
              onSelect={pick}
            />
          )}
        </div>

        {desktop && (
          <aside
            aria-label="Skill details"
            className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-surface lg:sticky lg:top-16 lg:h-[calc(100dvh-8.5rem)] lg:min-h-[540px] lg:self-start"
          >
            {detail ?? (
              <div className="p-5 text-[13px] leading-relaxed text-muted">
                <p className="text-sm font-medium text-fg">Select a skill</p>
                <p className="mt-1">
                  See what it means, how well you know it, what you need first, what it unlocks and where to practice it.
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-4">
                  <li>Drag to pan, scroll or pinch to zoom.</li>
                  <li>Arrow keys move between skills; Enter opens one.</li>
                  <li>Hover a skill to trace its whole prerequisite chain and everything it unlocks.</li>
                </ul>
              </div>
            )}
          </aside>
        )}
      </div>

      {!desktop && (
        <AnimatePresence>
          {detail && (
            <motion.aside
              key="sheet"
              aria-label="Skill details"
              initial={reduced ? false : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduced ? { opacity: 0 } : { y: "100%" }}
              transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 bottom-0 z-40 flex h-[56dvh] flex-col overflow-hidden rounded-t-xl border-t border-border-strong bg-surface pb-[env(safe-area-inset-bottom)] shadow-pop"
            >
              {detail}
            </motion.aside>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
