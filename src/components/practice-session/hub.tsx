"use client";

import { ChevronRight, Search, Wrench, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Input, Label, Select } from "@/components/ui/input";
import { Segmented } from "@/components/ui/segmented";
import { SectionHeader } from "@/components/ui/panel";
import { Meter } from "@/components/ui/meter";
import { GROUP_LABELS, SKILLS, UNITS, skillsForUnit } from "@/lib/curriculum";
import type { SkillGroup } from "@/lib/curriculum/types";
import { diagnoseStruggles, masteryOf, unitMastery } from "@/lib/mastery";
import { templatesForSkill } from "@/lib/questions/registry";
import { difficultyLabel, type Difficulty } from "@/lib/questions/types";
import { useMasteries, useNow, useOpenMistakeCount } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import { cn, pct, relativeDay } from "@/lib/utils";
import { DIFFICULTY_OPTIONS, practiceHref, unitLabel } from "./config";
import { StatusChip } from "./status";

type LengthChoice = "10" | "20" | "0";

export function PracticeHub() {
  const hydrated = useStudy((s) => s.hydrated);
  return (
    <div className="mx-auto w-full max-w-4xl">
      <PageHeader title="Practice" description="Unlimited questions with fresh numbers every time. Pick a skill, or let the app choose." breadcrumbs={[{ label: "Practice" }]} />
      {hydrated ? <HubBody /> : <HubSkeleton />}
    </div>
  );
}

function HubSkeleton() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3" aria-busy="true" aria-label="Loading practice options">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="h-12 animate-pulse rounded-md bg-surface-2" />
      ))}
    </div>
  );
}

function HubBody() {
  const settings = useStudy((s) => s.settings);
  const attempts = useStudy((s) => s.attempts);
  const masteries = useMasteries();
  const now = useNow();
  const openMistakes = useOpenMistakeCount();
  const [diffChoice, setDiffChoice] = useState<string | null>(null);
  const [length, setLength] = useState<LengthChoice>("10");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<string>>(() => new Set(["f"]));

  const difficulty = diffChoice ?? (settings.defaultDifficulty === "adaptive" ? "adaptive" : String(settings.defaultDifficulty));
  const common = { difficulty, length: length === "0" ? undefined : length };

  const dueCount = useMemo(
    () => SKILLS.filter((s) => templatesForSkill(s.id).length > 0 && masteryOf(masteries, s.id).attempts > 0 && masteryOf(masteries, s.id).reviewDue).length,
    [masteries],
  );
  const diagnoses = useMemo(() => diagnoseStruggles(attempts, masteries, Math.floor(now / 60_000) * 60_000), [attempts, masteries, now]);
  const fixCount = diagnoses.length || (openMistakes > 0 ? 1 : 0);

  const groups: SkillGroup[] = ["f", ...UNITS.map((u) => u.id)];
  const q = query.trim().toLowerCase();

  const recent = useMemo(() => {
    const by = new Map<string, typeof attempts>();
    for (const a of attempts) {
      if (!a.sessionId || !["practice", "fix", "review"].includes(a.mode)) continue;
      by.set(a.sessionId, [...(by.get(a.sessionId) ?? []), a]);
    }
    return [...by.values()]
      .map((list) => {
        const skills = [...new Set(list.map((a) => a.skillId))];
        const mode = list[0]!.mode;
        const last = Math.max(...list.map((a) => a.ts));
        const correct = list.filter((a) => a.correct).length;
        const name = SKILLS.find((s) => s.id === skills[0])?.name ?? skills[0]!;
        const label = mode === "fix" ? "Fix my weaknesses" : mode === "review" ? "Review due" : skills.length === 1 ? name : `Mixed practice, ${skills.length} skills`;
        const href =
          mode === "fix" ? practiceHref({ mode: "fix" }) : mode === "review" ? practiceHref({ mode: "review" }) : skills.length === 1 ? practiceHref({ skill: skills[0], ...common }) : practiceHref({ unit: list[0]!.unitId, ...common });
        return { id: list[0]!.sessionId!, label, last, n: list.length, accuracy: correct / list.length, href };
      })
      .sort((a, b) => b.last - a.last)
      .slice(0, 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempts, difficulty, length]);

  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10">
      <section aria-label="Session options" className="grid gap-4 sm:grid-cols-2">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
          <Label htmlFor="difficulty">Difficulty</Label>
          <Select id="difficulty" value={difficulty} onChange={(e) => setDiffChoice(e.target.value)}>
            {DIFFICULTY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
                {o.value === "adaptive" ? " (matches your mastery)" : ""}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
          <span className="text-[13px] font-medium text-fg-2" id="length-label">
            Session length
          </span>
          <Segmented<LengthChoice>
            ariaLabel="Session length"
            value={length}
            onChange={setLength}
            options={[
              { value: "10", label: "10 questions" },
              { value: "20", label: "20 questions" },
              { value: "0", label: "Unlimited" },
            ]}
            className="w-fit max-w-full"
          />
        </div>
      </section>

      <section aria-label="Recommended modes" className="grid divide-y divide-border rounded-lg border border-border">
        <ModeRow
          icon={<Wrench className="size-4" aria-hidden />}
          title="Fix my weaknesses"
          body={
            fixCount > 0
              ? `${diagnoses.length ? `${diagnoses.length} pattern${diagnoses.length === 1 ? "" : "s"} found in your mistakes` : "Open mistakes to resolve"}${openMistakes ? `, ${openMistakes} open mistake${openMistakes === 1 ? "" : "s"}` : ""}.`
              : "Nothing to fix yet. This mode uses your wrong answers to build a targeted drill."
          }
          href={practiceHref({ mode: "fix", ...common })}
        />
        <ModeRow
          icon={<RefreshCw className="size-4" aria-hidden />}
          title="Review due"
          body={dueCount > 0 ? `${dueCount} skill${dueCount === 1 ? "" : "s"} are fading from memory and ready for a refresher.` : "No skills are due. They appear here as time passes after you practice."}
          href={practiceHref({ mode: "review", ...common })}
        />
      </section>

      <section aria-label="Choose a skill" className="grid grid-cols-[minmax(0,1fr)] gap-4">
        <SectionHeader
          title="By skill"
          description="Open a unit to see its skills. The level shown is what adaptive mode would start with."
          actions={
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-faint" aria-hidden />
              <Input aria-label="Search skills" placeholder="Search skills" value={query} onChange={(e) => setQuery(e.target.value)} className="w-52 pl-8" />
            </div>
          }
        />
        <div className="grid divide-y divide-border border-y border-border">
          {groups.map((g) => {
            const skills = skillsForUnit(g).filter((s) => templatesForSkill(s.id).length > 0);
            const shownSkills = q ? skills.filter((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)) : skills;
            if (q && shownSkills.length === 0) return null;
            const expanded = q ? true : open.has(g);
            const um = unitMastery(g, masteries);
            const title = g === "f" ? "Foundations" : `${unitLabel(g)}: ${UNITS.find((u) => u.id === g)?.shortTitle ?? ""}`;
            return (
              <div key={g}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`unit-${g}`}
                    onClick={() => toggle(g)}
                    className="flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-md text-left focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <ChevronRight className={cn("size-4 shrink-0 text-muted transition-transform", expanded && "rotate-90")} aria-hidden />
                    <span className="truncate text-sm font-medium text-fg">{title}</span>
                    <span className="hidden text-[12px] tabular-nums text-muted sm:inline">{skills.length} skills</span>
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-24" aria-hidden={um.coverage === 0}>
                      <Meter value={um.estimate} label={`${GROUP_LABELS[g]} mastery`} />
                    </div>
                    <span className="w-9 text-right text-[12px] tabular-nums text-muted">{um.coverage > 0 ? pct(um.estimate) : "-"}</span>
                    <Link
                      href={practiceHref({ unit: g, ...common })}
                      className="inline-flex h-9 items-center rounded-md px-2 text-[13px] font-medium text-accent-text hover:bg-accent-soft"
                    >
                      Mixed review
                    </Link>
                  </div>
                </div>
                {expanded && (
                  <ul id={`unit-${g}`} className="mb-2 grid">
                    {shownSkills.map((s) => {
                      const m = masteryOf(masteries, s.id);
                      return (
                        <li key={s.id}>
                          <Link
                            href={practiceHref({ skill: s.id, ...common })}
                            className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 rounded-md px-3 py-2 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            <span className="min-w-0 flex-1 basis-56 text-sm text-fg">{s.name}</span>
                            <StatusChip status={m.status} className="w-28" />
                            <span className="w-32 text-[12px] text-muted">
                              {m.attempts > 0 ? `${m.correct} of ${m.attempts} correct` : "No attempts yet"}
                            </span>
                            <span className="w-28 text-[12px] text-muted">Starts at {difficultyLabel(m.recommendedDifficulty as Difficulty)}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section aria-label="Recent sessions" className="grid grid-cols-[minmax(0,1fr)] gap-3">
        <SectionHeader title="Recent sessions" />
        {recent.length === 0 ? (
          <p className="text-[13px] text-muted">Sessions you complete show up here so you can pick up where you left off.</p>
        ) : (
          <ul className="grid divide-y divide-border border-y border-border">
            {recent.map((r) => (
              <li key={r.id}>
                <Link href={r.href} className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 px-1 py-2 hover:bg-surface-2">
                  <span className="min-w-0 flex-1 basis-48 text-sm text-fg">{r.label}</span>
                  <span className="text-[12px] tabular-nums text-muted">
                    {r.n} question{r.n === 1 ? "" : "s"}, {pct(r.accuracy)} correct
                  </span>
                  <span className="w-24 text-right text-[12px] text-muted">{relativeDay(r.last, now)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function ModeRow({ icon, title, body, href }: { icon: React.ReactNode; title: string; body: string; href: string }) {
  return (
    <Link href={href} className="flex min-h-14 items-center gap-3 px-4 py-3 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent">
      <span className="text-muted">{icon}</span>
      <span className="grid min-w-0 flex-1">
        <span className="text-sm font-medium text-fg">{title}</span>
        <span className="text-[13px] text-muted">{body}</span>
      </span>
      <ChevronRight className="size-4 shrink-0 text-faint" aria-hidden />
    </Link>
  );
}
