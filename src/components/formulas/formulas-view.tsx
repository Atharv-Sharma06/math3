"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Printer } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/shell/page-header";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/panel";
import { Switch } from "@/components/ui/switch";
import { FORMULAS } from "@/content/formulas";
import { UNIT_IDS, getUnit } from "@/lib/curriculum";
import { formulaCardId } from "@/lib/flashcards";
import { useStudy } from "@/lib/store/store";
import { useNow } from "@/lib/store/hooks";
import { cn } from "@/lib/utils";
import { FormulaEntry } from "./formula-entry";
import { searchFormulas } from "./search";

const SECTIONS = [...UNIT_IDS] as string[];

function List({ initialOpen }: { initialOpen: string | null }) {
  const hydrated = useStudy((s) => s.hydrated);
  const bookmarks = useStudy((s) => s.bookmarks.formulas);
  const cards = useStudy((s) => s.cards);
  const toggleBookmark = useStudy((s) => s.toggleFormulaBookmark);
  const now = useNow(60_000);

  const [q, setQ] = useState("");
  const [unit, setUnit] = useState("all");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [onlySupplemental, setOnlySupplemental] = useState(false);
  const [open, setOpen] = useState<Set<string>>(() => new Set(initialOpen ? [initialOpen] : []));

  useEffect(() => {
    if (!initialOpen) return;
    const el = document.getElementById(`f-${initialOpen}`);
    el?.scrollIntoView({ block: "start" });
  }, [initialOpen]);

  const results = useMemo(() => {
    const hits = searchFormulas(FORMULAS, q);
    return hits.filter((f) => (unit === "all" || f.unitId === unit) && (!onlyBookmarked || bookmarks.includes(f.id)) && (!onlySupplemental || f.supplemental));
  }, [q, unit, onlyBookmarked, onlySupplemental, bookmarks]);

  const groups = useMemo(() => {
    const out: { unit: string; items: typeof results }[] = [];
    for (const u of SECTIONS) {
      const items = results.filter((f) => f.unitId === u);
      if (items.length) out.push({ unit: u, items });
    }
    return out;
  }, [results]);

  const allOpen = results.length > 0 && results.every((f) => open.has(f.id));

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8 md:py-8">
      <PageHeader
        title="Formula library"
        description="Every formula from the course with its variables, conditions, a worked example and the mistakes to avoid."
        breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Formula library" }]}
        actions={
          <Button asChild>
            <Link href="/formulas/print">
              <Printer /> Printable sheet
            </Link>
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Input type="search" aria-label="Search formulas" placeholder="Search name, notation, variable, tag or skill" value={q} onChange={(e) => setQ(e.target.value)} className="w-full sm:max-w-sm" />
        <Select aria-label="Unit" value={unit} onChange={(e) => setUnit(e.target.value)} className="w-auto">
          <option value="all">All units</option>
          {SECTIONS.map((u) => (
            <option key={u} value={u}>
              Unit {u.slice(1)}: {getUnit(u)?.shortTitle}
            </option>
          ))}
        </Select>
        <Switch checked={onlyBookmarked} onChange={setOnlyBookmarked} label="Bookmarked" />
        <Switch checked={onlySupplemental} onChange={setOnlySupplemental} label="Supplemental" />
        <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setOpen(allOpen ? new Set() : new Set(results.map((f) => f.id)))}>
          {allOpen ? "Collapse all" : "Expand all"}
        </Button>
      </div>
      <p className="mb-4 text-[13px] tabular-nums text-muted" aria-live="polite">
        {results.length} of {FORMULAS.length} formulas
      </p>

      {groups.length === 0 ? (
        <EmptyState
          title="No formulas match"
          body={onlyBookmarked && bookmarks.length === 0 ? "You have not bookmarked any formulas yet. Use the bookmark button on a formula to save it here." : "Try a different search or clear the filters."}
        />
      ) : (
        <div className="lg:grid lg:grid-cols-[11rem_1fr] lg:gap-8">
          <nav aria-label="Units" className="mb-4 lg:sticky lg:top-16 lg:mb-0 lg:self-start">
            <ul className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {groups.map((g) => (
                <li key={g.unit} className="shrink-0">
                  <a href={`#unit-${g.unit}`} className="flex h-9 items-center justify-between gap-2 rounded-md px-2.5 text-[13px] text-muted hover:bg-surface-2 hover:text-fg">
                    <span>Unit {g.unit.slice(1)}</span>
                    <span className="tabular-nums text-faint">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0 space-y-8">
            {groups.map((g) => (
              <section key={g.unit} id={`unit-${g.unit}`} aria-labelledby={`h-${g.unit}`} className="scroll-mt-20">
                <h2 id={`h-${g.unit}`} className="mb-2 text-[15px] font-semibold text-fg">
                  Unit {g.unit.slice(1)}: {getUnit(g.unit)?.title}
                </h2>
                <div className={cn("rounded-lg border border-border bg-surface")}>
                  {g.items.map((f) => (
                    <FormulaEntry
                      key={f.id}
                      formula={f}
                      expanded={open.has(f.id)}
                      onToggle={() =>
                        setOpen((s) => {
                          const n = new Set(s);
                          if (n.has(f.id)) n.delete(f.id);
                          else n.add(f.id);
                          return n;
                        })
                      }
                      ready={hydrated}
                      bookmarked={hydrated && bookmarks.includes(f.id)}
                      onBookmark={() => toggleBookmark(f.id)}
                      cardState={hydrated ? cards[formulaCardId(f.id)] : undefined}
                      now={now}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Inner() {
  const f = useSearchParams().get("f");
  return <List key={f ?? ""} initialOpen={f} />;
}

export function FormulasView() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-8" aria-busy="true"><div className="h-8 w-48 animate-pulse rounded bg-surface-2" /></div>}>
      <Inner />
    </Suspense>
  );
}
