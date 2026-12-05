"use client";

import { ArrowRight, ClipboardCheck, Play, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label, Select } from "@/components/ui/input";
import { EmptyState, SectionHeader } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { UNITS } from "@/lib/curriculum";
import { UNIT_IDS, type UnitId } from "@/lib/curriculum/types";
import {
  EOC_DOMAINS,
  EOC_DOMAIN_LABELS,
  EOC_DOMAIN_RANGES,
  formatDuration,
  formatPercent,
  getPreset,
  listPresets,
  type ExamConfig,
  type ExamPreset,
  type ExamSession,
} from "@/lib/exams";
import { DIFFICULTY_LEVELS, type Difficulty } from "@/lib/questions/types";
import { randomSeed } from "@/lib/math/rng";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import { ConfirmDialog, PageSkeleton, UnofficialNote } from "./common";
import { answeredCount, createSession, formatDate, sessionHref, shortTitle } from "./session";

const PRESET_SEED = 1;
const PRESET_LIST = listPresets(PRESET_SEED);

function editableFields(kind: ExamConfig["kind"]) {
  return {
    units: kind === "midterm" || kind === "final" || kind === "custom",
    other: kind !== "eoc",
  };
}

function presetMeta(p: ExamPreset): string {
  const c = p.config;
  return `${c.questionCount} questions · ${c.timeLimitMin ? `${c.timeLimitMin} min` : "untimed"} · ${c.calculator === "allowed" ? "calculator" : "no calculator"}`;
}

export function ExamsHub() {
  return <HubInner />;
}

function HubInner() {
  const params = useSearchParams();
  const router = useRouter();
  const hydrated = useStudy((s) => s.hydrated);
  const exams = useStudy((s) => s.exams);
  const inProgress = useMemo(() => exams.filter((e) => e.status === "in-progress"), [exams]);

  const initial = getPreset(params?.get("preset") ?? "")?.id ?? "midterm";
  const [selectedId, setSelectedId] = useState(initial);
  const [drafts, setDrafts] = useState<Record<string, Partial<ExamConfig>>>({});
  const [error, setError] = useState<string | null>(null);

  const preset = PRESET_LIST.find((p) => p.id === selectedId) ?? PRESET_LIST[0]!;
  const config: ExamConfig = { ...preset.config, ...(drafts[preset.id] ?? {}) };
  const editable = editableFields(preset.kind);
  const patch = (p: Partial<ExamConfig>) => {
    setError(null);
    setDrafts((d) => ({ ...d, [preset.id]: { ...(d[preset.id] ?? {}), ...p } }));
  };

  const start = () => {
    if (config.unitIds.length === 0) {
      setError("Choose at least one unit.");
      return;
    }
    const session = createSession({ ...config, seed: randomSeed() % 2_000_000_000 });
    if (!session) {
      setError("No questions could be built for these settings. Try more units or a different difficulty.");
      return;
    }
    router.push(`/exams/take?id=${encodeURIComponent(session.id)}`);
  };

  if (!hydrated) return <PageSkeleton label="Loading exams" />;

  const groups: { title: string; items: ExamPreset[] }[] = [
    { title: "Unit tests", items: PRESET_LIST.filter((p) => p.kind === "unit") },
    { title: "Cumulative and EOC", items: PRESET_LIST.filter((p) => p.kind === "midterm" || p.kind === "final" || p.kind === "eoc") },
    { title: "Build your own", items: PRESET_LIST.filter((p) => p.kind === "custom") },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        title="Exams"
        description="Timed, focused practice exams. Nothing is revealed until you submit."
        breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Exams" }]}
        actions={
          <Button asChild>
            <Link href="/diagnostic">
              <ClipboardCheck /> Diagnostic
            </Link>
          </Button>
        }
      />
      <UnofficialNote className="-mt-3 mb-6" />

      {inProgress.length > 0 && (
        <section aria-label="Exams in progress" className="mb-8 grid gap-2">
          {inProgress.map((s) => (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-accent/40 bg-accent-soft px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-fg">{shortTitle(s.config.title)} in progress</p>
                <p className="text-[13px] text-muted">
                  {answeredCount(s)} of {s.items.length} answered · started {formatDate(s.startedAt)}
                </p>
              </div>
              <Button variant="primary" asChild>
                <Link href={sessionHref(s)}>
                  <Play /> Resume
                </Link>
              </Button>
            </div>
          ))}
        </section>
      )}

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-7">
          {groups.map((g) => (
            <section key={g.title} aria-label={g.title}>
              <SectionHeader title={g.title} className="mb-2" />
              <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
                {g.items.map((p) => {
                  const active = p.id === preset.id;
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(p.id);
                          setError(null);
                        }}
                        aria-pressed={active}
                        className={cn(
                          "flex min-h-12 w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-surface-2",
                          active && "bg-accent-soft hover:bg-accent-soft",
                        )}
                      >
                        <span className="min-w-0">
                          <span className={cn("block text-sm font-medium", active ? "text-accent-text" : "text-fg")}>{p.label}</span>
                          <span className="block truncate text-[13px] text-muted">{p.kind === "custom" ? p.description : presetMeta(p)}</span>
                        </span>
                        <ArrowRight className={cn("size-4 shrink-0", active ? "text-accent-text" : "text-faint")} aria-hidden />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <aside aria-label="Exam setup" className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-lg border border-border bg-surface p-4">
            <h2 className="text-[15px] font-semibold text-fg">{preset.label}</h2>
            <p className="mt-0.5 text-[13px] text-muted">{preset.description}</p>
            {preset.notes.length > 0 && (
              <ul className="mt-3 grid gap-1.5 text-[13px] text-fg-2">
                {preset.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
            {preset.kind === "eoc" && <EocFacts />}

            <div className="mt-4 grid gap-4 border-t border-border pt-4">
              <div className="grid gap-1.5">
                <Label>Units</Label>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Units">
                  {UNIT_IDS.map((u) => {
                    const on = config.unitIds.includes(u);
                    const unit = UNITS.find((x) => x.id === u)!;
                    return (
                      <button
                        key={u}
                        type="button"
                        disabled={!editable.units}
                        aria-pressed={on}
                        title={unit.title}
                        onClick={() => {
                          const next = on ? config.unitIds.filter((x) => x !== u) : [...config.unitIds, u];
                          patch({ unitIds: UNIT_IDS.filter((x) => next.includes(x)) as UnitId[] });
                        }}
                        className={cn(
                          "h-9 min-w-11 rounded-md border px-2.5 text-[13px] font-medium tabular-nums transition-colors disabled:cursor-default",
                          on ? "border-accent bg-accent-soft text-accent-text" : "border-border bg-surface text-muted hover:text-fg",
                          !editable.units && !on && "opacity-40",
                        )}
                      >
                        U{unit.number}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Slider
                label="Questions"
                value={config.questionCount}
                onChange={(v) => patch({ questionCount: v })}
                min={5}
                max={80}
                step={5}
                display={String(config.questionCount)}
                disabled={!editable.other}
              />

              <div className="grid gap-1.5">
                <Label htmlFor="exam-difficulty">Difficulty</Label>
                <Select
                  id="exam-difficulty"
                  value={String(config.difficulty)}
                  disabled={!editable.other}
                  onChange={(e) => patch({ difficulty: e.target.value === "mixed" ? "mixed" : (Number(e.target.value) as Difficulty) })}
                >
                  <option value="mixed">Mixed (mostly Standard and Honors)</option>
                  {DIFFICULTY_LEVELS.map((d) => (
                    <option key={d.level} value={d.level}>
                      {d.label}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="grid gap-2">
                <Label>Time limit</Label>
                <Segmented
                  ariaLabel="Time limit"
                  value={config.timeLimitMin == null ? "none" : "timed"}
                  onChange={(v) => patch({ timeLimitMin: v === "none" ? null : (preset.config.timeLimitMin ?? 60) })}
                  options={[
                    { value: "none", label: "No limit" },
                    { value: "timed", label: "Timed" },
                  ]}
                  className={cn(!editable.other && "pointer-events-none opacity-60")}
                />
                {config.timeLimitMin != null && (
                  <Slider
                    label="Minutes"
                    value={config.timeLimitMin}
                    onChange={(v) => patch({ timeLimitMin: v })}
                    min={5}
                    max={240}
                    step={5}
                    display={`${config.timeLimitMin} min`}
                    disabled={!editable.other}
                  />
                )}
              </div>

              <Switch
                checked={config.calculator === "allowed"}
                onChange={(v) => patch({ calculator: v ? "allowed" : "none" })}
                label="Calculator allowed"
                className={cn(!editable.other && "pointer-events-none opacity-60")}
              />
            </div>

            {error && (
              <p role="alert" className="mt-3 text-[13px] text-danger">
                {error}
              </p>
            )}
            <Button variant="primary" size="lg" className="mt-4 w-full" onClick={start}>
              Start exam
            </Button>
            <UnofficialNote className="mt-3" />
          </div>
        </aside>
      </div>

      <History exams={exams} />
    </div>
  );
}

function EocFacts() {
  return (
    <div className="mt-3 rounded-md border border-border bg-surface-2/60 p-3 text-[13px] text-fg-2">
      <p className="font-medium text-fg">Published NCDPI specification</p>
      <ul className="mt-1.5 grid gap-1">
        <li>50 operational items, all calculator-active, one point each.</li>
        <li>About 180 minutes for most students; 240 maximum.</li>
        {EOC_DOMAINS.map((d) => (
          <li key={d} className="flex justify-between gap-3">
            <span>{EOC_DOMAIN_LABELS[d]}</span>
            <span className="tabular-nums text-muted">
              {EOC_DOMAIN_RANGES[d].min}–{EOC_DOMAIN_RANGES[d].max}%
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2">
        Details and links to the NCDPI documents are on the{" "}
        <Link href="/sources" className="text-accent-text underline underline-offset-2">
          sources page
        </Link>
        .
      </p>
    </div>
  );
}

function sessionScore(s: ExamSession): string {
  if (s.status === "in-progress") return "In progress";
  if (s.config.kind === "diagnostic") return `${s.result?.answered ?? 0} of ${s.items.length} answered`;
  return s.result ? formatPercent(s.result.score) : "—";
}

function History({ exams }: { exams: ExamSession[] }) {
  const [toDelete, setToDelete] = useState<ExamSession | null>(null);
  const rows = useMemo(() => [...exams].sort((a, b) => b.startedAt - a.startedAt), [exams]);
  return (
    <section aria-label="History" className="mt-12">
      <SectionHeader title="History" description="Every exam you have started, newest first." className="mb-3" />
      {rows.length === 0 ? (
        <EmptyState title="No exams yet" body="Pick an exam above and start. Your scores, pacing and missed skills appear here after you submit." />
      ) : (
        <div className="relative overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[560px] text-left text-[13.5px]">
            <thead className="border-b border-border text-[12.5px] text-muted">
              <tr>
                <th className="px-4 py-2 font-medium">Exam</th>
                <th className="px-3 py-2 font-medium">Date</th>
                <th className="px-3 py-2 text-right font-medium">Score</th>
                <th className="px-3 py-2 text-right font-medium">Time</th>
                <th className="px-4 py-2 text-right font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((s) => {
                const time = s.result ? s.result.totalTimeMs : s.responses.reduce((a, r) => a + r.timeMs, 0);
                return (
                  <tr key={s.id}>
                    <td className="px-4 py-2.5">
                      <Link href={sessionHref(s)} className="font-medium text-fg hover:underline underline-offset-2">
                        {shortTitle(s.config.title)}
                      </Link>
                      <span className="ml-2 inline-flex gap-1 align-middle">
                        {s.exitedEarly && <Badge tone="warning">Unofficial</Badge>}
                        {s.retakeOf && <Badge>Retake</Badge>}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-muted">{formatDate(s.startedAt)}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums">{sessionScore(s)}</td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-muted">{formatDuration(time)}</td>
                    <td className="px-4 py-2.5 text-right">
                      <span className="inline-flex items-center gap-1">
                        <Button size="sm" asChild>
                          <Link href={sessionHref(s)}>{s.status === "in-progress" ? "Resume" : "Results"}</Link>
                        </Button>
                        <Button size="icon-sm" variant="ghost" aria-label={`Delete ${shortTitle(s.config.title)} from ${formatDate(s.startedAt)}`} onClick={() => setToDelete(s)}>
                          <Trash2 />
                        </Button>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <ConfirmDialog
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete this exam?"
        description="The session and its result are removed. Attempts already recorded in your mastery stay."
        confirmLabel="Delete"
        tone="danger"
        onConfirm={() => {
          if (toDelete) useStudy.getState().deleteExam(toDelete.id);
          setToDelete(null);
        }}
      />
    </section>
  );
}
