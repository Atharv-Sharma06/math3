"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Coffee,
  Layers,
  PencilLine,
  RefreshCw,
  RotateCcw,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { EmptyState, SectionHeader } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { UNITS } from "@/lib/curriculum";
import type { UnitId } from "@/lib/curriculum";
import { UNIT_IDS } from "@/lib/curriculum/types";
import { addDays, startOfDay } from "@/lib/mastery";
import { adjustPlan, generatePlan, summarizePlan } from "@/lib/planner";
import type { PlanDay, PlanItemKind, PlannerInput, StudyPlan } from "@/lib/planner/types";
import { useMasteries, useNow } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import { cn, dayKey, formatDuration } from "@/lib/utils";

const KIND_ICON: Record<PlanItemKind, LucideIcon> = {
  lesson: BookOpen,
  practice: PencilLine,
  review: RotateCcw,
  flashcards: Layers,
  exam: ClipboardCheck,
  fix: Wrench,
  break: Coffee,
};
const KIND_LABEL: Record<PlanItemKind, string> = {
  lesson: "Lesson",
  practice: "Practice",
  review: "Review",
  flashcards: "Flashcards",
  exam: "Exam",
  fix: "Fix mistakes",
  break: "Break",
};
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const INTENSITY = [
  { value: "review", label: "Review" },
  { value: "standard", label: "Standard" },
  { value: "challenge", label: "Challenge" },
] as const;

function parseDate(v: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime() : null;
}

export function PlannerView() {
  const hydrated = useStudy((s) => s.hydrated);
  return (
    <>
      <PageHeader
        title="Study planner"
        description="Build a day-by-day plan to an exam from what you already know."
        breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Study planner" }]}
      />
      {hydrated ? <PlannerLoaded /> : <div aria-busy="true" aria-label="Loading planner" className="h-64 rounded-lg bg-surface-2" />}
    </>
  );
}

function PlannerLoaded() {
  const plan = useStudy((s) => s.plan);
  const [editing, setEditing] = useState(false);
  const showForm = editing || !plan;
  return (
    <div className="grid items-start gap-x-10 gap-y-8 lg:grid-cols-[320px_minmax(0,1fr)]">
      {showForm ? (
        <PlanForm onDone={() => setEditing(false)} canCancel={!!plan} />
      ) : (
        <PlanSide onEdit={() => setEditing(true)} />
      )}
      <div className="min-w-0">{plan ? <PlanAgenda plan={plan} /> : <EmptyState title="No plan yet" body="Choose an exam, the units it covers and how much time you have. The plan weights your weak skills and reviews what you are about to forget." />}</div>
    </div>
  );
}

function PlanForm({ onDone, canCancel }: { onDone: () => void; canCancel: boolean }) {
  const params = useSearchParams();
  const examDates = useStudy((s) => s.examDates);
  const goal = useStudy((s) => s.settings.dailyGoalMinutes);
  const stateAll = useStudy();
  const setPlan = useStudy((s) => s.setPlan);
  const masteries = useMasteries();
  const now = useNow();

  const [examId, setExamId] = useState(() => {
    const q = params.get("exam");
    return q && examDates.some((e) => e.id === q) ? q : (examDates.find((e) => e.date >= startOfDay(Date.now()))?.id ?? "");
  });
  const exam = examDates.find((e) => e.id === examId);
  const [titleOv, setTitleOv] = useState<string | null>(null);
  const [dateOv, setDateOv] = useState<string | null>(null);
  const [unitsOv, setUnitsOv] = useState<UnitId[] | null>(null);
  const [minutes, setMinutes] = useState(String(Math.max(15, goal)));
  const [days, setDays] = useState<number[]>([1, 2, 3, 4, 5, 6]);
  const [intensity, setIntensity] = useState<PlannerInput["intensity"]>("standard");
  const [error, setError] = useState("");

  const title = titleOv ?? exam?.title ?? "";
  const dateStr = dateOv ?? (exam ? dayKey(exam.date) : "");
  const units = unitsOv ?? exam?.unitIds ?? [...UNIT_IDS];
  const today = dayKey(now);

  function pickExam(id: string) {
    setExamId(id);
    setTitleOv(null);
    setDateOv(null);
    setUnitsOv(null);
  }
  function toggleUnit(id: UnitId) {
    setUnitsOv(units.includes(id) ? units.filter((u) => u !== id) : UNIT_IDS.filter((u) => u === id || units.includes(u)));
  }
  function toggleDay(d: number) {
    setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d].sort((a, b) => a - b));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const examDate = parseDate(dateStr);
    const min = Number(minutes);
    if (!title.trim()) return setError("Give the plan a title.");
    if (examDate === null) return setError("Pick the exam date.");
    if (examDate < startOfDay(now)) return setError("The exam date is in the past.");
    if (units.length === 0) return setError("Select at least one unit.");
    if (!Number.isFinite(min) || min < 10 || min > 240) return setError("Minutes per day must be between 10 and 240.");
    if (days.length === 0) return setError("Select at least one study day.");
    const input: PlannerInput = {
      title: title.trim(),
      examDate,
      unitIds: units,
      minutesPerDay: Math.round(min),
      studyDays: days,
      intensity,
      startDate: startOfDay(now),
    };
    setPlan(generatePlan(input, stateAll, masteries, now));
    onDone();
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4" aria-label="Plan settings">
      <SectionHeader title="Plan settings" />
      {examDates.length > 0 && (
        <div className="space-y-1">
          <Label htmlFor="pl-exam">Start from an exam date</Label>
          <Select id="pl-exam" value={examId} onChange={(e) => pickExam(e.target.value)}>
            <option value="">None, enter manually</option>
            {examDates.map((e) => (
              <option key={e.id} value={e.id}>
                {e.title} ({new Date(e.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })})
              </option>
            ))}
          </Select>
        </div>
      )}
      <div className="space-y-1">
        <Label htmlFor="pl-title">Exam title</Label>
        <Input id="pl-title" value={title} onChange={(e) => setTitleOv(e.target.value)} placeholder="Midterm" />
      </div>
      <div className="space-y-1">
        <Label htmlFor="pl-date">Exam date</Label>
        <Input id="pl-date" type="date" min={today} value={dateStr} onChange={(e) => setDateOv(e.target.value)} />
      </div>
      <fieldset className="space-y-1.5">
        <legend className="text-[13px] font-medium text-fg-2">Units</legend>
        <div className="grid grid-cols-8 gap-1.5">
          {UNITS.map((u) => {
            const on = units.includes(u.id);
            return (
              <button
                key={u.id}
                type="button"
                role="checkbox"
                aria-checked={on}
                title={u.title}
                onClick={() => toggleUnit(u.id)}
                className={cn(
                  "h-9 min-w-0 rounded-md border px-0 text-[13px] font-medium tabular-nums transition-colors",
                  on ? "border-accent bg-accent-soft text-accent-text" : "border-border-strong text-muted hover:text-fg",
                )}
              >
                {u.number}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="space-y-1">
        <Label htmlFor="pl-min">Minutes per day</Label>
        <Input id="pl-min" type="number" inputMode="numeric" min={10} max={240} step={5} value={minutes} onChange={(e) => setMinutes(e.target.value)} className="tabular-nums" />
      </div>
      <fieldset className="space-y-1.5">
        <legend className="text-[13px] font-medium text-fg-2">Available days</legend>
        <div className="grid grid-cols-7 gap-1.5">
          {WEEKDAYS.map((w, i) => {
            const on = days.includes(i);
            return (
              <button
                key={w}
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggleDay(i)}
                className={cn(
                  "h-9 min-w-0 rounded-md border px-0 text-[13px] font-medium transition-colors",
                  on ? "border-accent bg-accent-soft text-accent-text" : "border-border-strong text-muted hover:text-fg",
                )}
              >
                {w}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="space-y-1.5">
        <Label>Intensity</Label>
        <Segmented ariaLabel="Intensity" value={intensity} onChange={setIntensity} options={INTENSITY} className="flex w-full [&>button]:flex-1" />
      </div>
      {error && (
        <p role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      )}
      <div className="flex gap-2">
        <Button type="submit" variant="primary">
          Generate plan
        </Button>
        {canCancel && (
          <Button type="button" variant="ghost" onClick={onDone}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

function PlanSide({ onEdit }: { onEdit: () => void }) {
  const plan = useStudy((s) => s.plan)!;
  const setPlan = useStudy((s) => s.setPlan);
  const state = useStudy();
  const masteries = useMasteries();
  const now = useNow();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const summary = useMemo(() => summarizePlan(plan), [plan]);
  const since = useMemo(() => state.attempts.filter((a) => a.ts > plan.updatedAt).length, [state.attempts, plan.updatedAt]);
  const pctDone = summary.itemCount ? Math.round((summary.doneCount / summary.itemCount) * 100) : 0;

  return (
    <aside className="space-y-5">
      <div>
        <SectionHeader title={plan.input.title} description={`Exam ${new Date(plan.input.examDate).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}`} />
        <dl className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border text-sm">
          {[
            ["Progress", `${summary.doneCount} of ${summary.itemCount} (${pctDone}%)`],
            ["Total time", formatDuration(summary.totalMin * 60_000)],
            ["Study days", String(summary.studyDays)],
            ["Rest days", String(summary.restDays)],
          ].map(([k, v]) => (
            <div key={k} className="bg-surface p-3">
              <dt className="text-[12px] text-muted">{k}</dt>
              <dd className="mt-0.5 font-semibold tabular-nums text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        {summary.warnings.map((w) => (
          <p key={w} className="mt-2 text-[13px] text-warning">
            {w}
          </p>
        ))}
      </div>
      {since >= 5 && (
        <div role="status" className="rounded-lg border border-border-strong bg-accent-soft p-3 text-[13px] text-fg-2">
          You answered {since} questions since this plan was last updated, so your mastery has changed. Adjust the plan to
          match.
          <div className="mt-2">
            <Button variant="primary" size="sm" onClick={() => setPlan(adjustPlan(plan, state, masteries, now))}>
              <RefreshCw /> Adjust now
            </Button>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setPlan(adjustPlan(plan, state, masteries, now))}>
          <RefreshCw /> Adjust plan to my progress
        </Button>
        <Button variant="ghost" onClick={onEdit}>
          Change settings
        </Button>
        {confirmDelete ? (
          <>
            <Button variant="danger" onClick={() => setPlan(null)}>
              Confirm delete
            </Button>
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              Keep
            </Button>
          </>
        ) : (
          <Button variant="ghost" onClick={() => setConfirmDelete(true)}>
            Delete plan
          </Button>
        )}
      </div>
      <p className="text-[12px] text-muted">Updated {new Date(plan.updatedAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}. Adjusting keeps past days and completed items.</p>
    </aside>
  );
}

function weekStart(ts: number): number {
  const d = startOfDay(ts);
  const dow = new Date(d).getDay();
  return addDays(d, -((dow + 6) % 7));
}

function PlanAgenda({ plan }: { plan: StudyPlan }) {
  const now = useNow();
  const today = startOfDay(now);
  const toggle = useStudy((s) => s.togglePlanItem);

  const weeks = useMemo(() => {
    const map = new Map<number, { day: PlanDay; index: number }[]>();
    plan.days.forEach((day, index) => {
      const k = weekStart(day.date);
      const arr = map.get(k) ?? [];
      arr.push({ day, index });
      map.set(k, arr);
    });
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [plan.days]);

  if (plan.days.length === 0) return <EmptyState title="This plan has no days" body="The exam date has passed. Change the settings to plan toward a later date." />;

  return (
    <div className="space-y-8">
      {weeks.map(([ws, entries]) => (
        <section key={ws} aria-label={`Week of ${new Date(ws).toLocaleDateString(undefined, { month: "long", day: "numeric" })}`}>
          <h2 className="text-[13px] font-medium text-muted">
            Week of {new Date(ws).toLocaleDateString(undefined, { month: "long", day: "numeric" })}
          </h2>
          <ol className="mt-2 divide-y divide-border border-y border-border">
            {entries.map(({ day, index }) => {
              const isToday = day.date === today;
              const past = day.date < today;
              const real = day.items.filter((i) => i.kind !== "break");
              return (
                <li key={day.date} aria-current={isToday ? "date" : undefined} className={cn("grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[96px_minmax(0,1fr)] sm:px-2", isToday && "bg-accent-soft/50", past && "opacity-70")}>
                  <div>
                    <p className={cn("text-sm font-medium", isToday ? "text-accent-text" : "text-fg")}>
                      {new Date(day.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                    </p>
                    <p className="text-[12px] tabular-nums text-muted">{isToday ? "Today" : day.totalMin > 0 ? `${day.totalMin} min` : ""}</p>
                  </div>
                  {real.length === 0 && day.items.length === 0 ? (
                    <p className="flex items-center gap-1.5 text-[13px] text-muted">
                      <CalendarDays className="size-3.5" aria-hidden /> Rest day
                    </p>
                  ) : (
                    <ul className="min-w-0 space-y-1">
                      {day.items.map((it) => {
                        const Icon = KIND_ICON[it.kind];
                        if (it.kind === "break") {
                          return (
                            <li key={it.id} className="flex items-center gap-2 py-1 text-[13px] text-muted">
                              <Icon className="size-4 shrink-0" aria-hidden />
                              <span className="flex-1">{it.title}</span>
                              <span className="tabular-nums">{it.minutes} min</span>
                            </li>
                          );
                        }
                        return (
                          <li key={it.id} className="flex items-start gap-2.5 py-1">
                            <label className="-m-2 -mr-1 mt-[-0.25rem] flex shrink-0 cursor-pointer p-2.5">
                              <input
                                type="checkbox"
                                checked={!!it.done}
                                onChange={() => toggle(index, it.id)}
                                aria-label={`Mark done: ${it.title}`}
                                className="size-4 shrink-0 accent-[var(--accent)]"
                              />
                            </label>
                            <Icon className="mt-1 size-4 shrink-0 text-muted" aria-hidden />
                            <div className="min-w-0 flex-1">
                              <Link href={it.href} className={cn("block text-sm font-medium hover:underline", it.done ? "text-muted line-through" : "text-fg")}>
                                {it.title}
                              </Link>
                              <p className="text-[13px] text-muted">{it.reason}</p>
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-1">
                              <span className="text-[13px] tabular-nums text-muted">{it.minutes} min</span>
                              <Badge tone="outline">{KIND_LABEL[it.kind]}</Badge>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
