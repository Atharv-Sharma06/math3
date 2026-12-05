"use client";

import { CalendarPlus, Play } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import { EmptyState, SectionHeader } from "@/components/ui/panel";
import { UNITS, getLesson, getSkill } from "@/lib/curriculum";
import { UNIT_IDS } from "@/lib/curriculum/types";
import { analyzeDiagnostic, formatDuration, formatPercent, type DiagnosticAnalysis, type ExamSession } from "@/lib/exams";
import { computeAllMastery } from "@/lib/mastery";
import { randomSeed } from "@/lib/math/rng";
import { generatePlan } from "@/lib/planner";
import { useStudy } from "@/lib/store/store";
import type { StudyState } from "@/lib/store/types";
import { cn } from "@/lib/utils";
import { ConfirmDialog, PageSkeleton, UnofficialNote } from "./common";
import { ExamRunner } from "./exam-runner";
import { ItemReview } from "./item-review";
import { answeredCount, createDiagnosticSession, formatDate } from "./session";

const DAY_MS = 86_400_000;

export function DiagnosticView() {
  const id = useSearchParams()?.get("id") ?? "";
  const router = useRouter();
  const hydrated = useStudy((s) => s.hydrated);
  const exams = useStudy((s) => s.exams);
  if (!hydrated) return <PageSkeleton label="Loading diagnostic" />;

  const session = id ? exams.find((e) => e.id === id && e.config.kind === "diagnostic") : undefined;
  if (id && !session) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-12">
        <EmptyState
          title="Diagnostic not found"
          body="This diagnostic is not saved in this browser."
          action={
            <Button asChild variant="primary">
              <Link href="/diagnostic">Back to the diagnostic</Link>
            </Button>
          }
        />
      </div>
    );
  }
  if (session?.status === "in-progress") {
    return <ExamRunner session={session} onSubmitted={(d) => router.push(`/diagnostic?id=${encodeURIComponent(d.id)}`)} onExit={() => router.push("/diagnostic")} />;
  }
  if (session?.result) return <DiagnosticResults session={session} />;
  return <Intro exams={exams.filter((e) => e.config.kind === "diagnostic")} />;
}


/** Wall-clock time for event handlers (kept out of render). */
function currentTime(): number {
  return Date.now();
}

function Intro({ exams }: { exams: ExamSession[] }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const resumable = exams.find((e) => e.status === "in-progress");
  const done = exams.filter((e) => e.status === "submitted").sort((a, b) => b.startedAt - a.startedAt);

  const start = () => {
    const s = createDiagnosticSession(randomSeed() % 2_000_000_000);
    if (!s) {
      setError("The diagnostic could not be built.");
      return;
    }
    router.push(`/diagnostic?id=${encodeURIComponent(s.id)}`);
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        title="Diagnostic"
        description="A short placement test that finds where to start."
        breadcrumbs={[{ label: "Exams", href: "/exams" }, { label: "Diagnostic" }]}
      />
      <div className="grid gap-4 text-[15px] leading-relaxed text-fg-2">
        <p>
          The diagnostic asks about 30 to 35 questions across all eight units and the foundation skills they build on. It takes about 40 minutes and has no time limit.
        </p>
        <ul className="grid gap-1.5 pl-5 [&>li]:list-disc">
          <li>It is optional and not graded. There is no score to pass.</li>
          <li>Your answers set an estimated starting level for each tested skill, so recommendations and your study plan fit what you actually need.</li>
          <li>There are no hints, solutions or feedback until you submit. Then you see an explanation for every question you missed.</li>
          <li>A skill is estimated from only a question or two, so treat the results as a starting point, not a verdict.</li>
        </ul>
        <UnofficialNote />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {resumable ? (
          <>
            <Button variant="primary" size="lg" asChild>
              <Link href={`/diagnostic?id=${encodeURIComponent(resumable.id)}`}>
                <Play /> Resume diagnostic
              </Link>
            </Button>
            <span className="text-[13px] text-muted">
              {answeredCount(resumable)} of {resumable.items.length} answered
            </span>
          </>
        ) : (
          <Button variant="primary" size="lg" onClick={start}>
            {done.length > 0 ? "Retake the diagnostic" : "Start the diagnostic"}
          </Button>
        )}
        {error && (
          <p role="alert" className="text-[13px] text-danger">
            {error}
          </p>
        )}
      </div>
      {done.length > 0 && (
        <section aria-label="Previous diagnostics" className="mt-10">
          <SectionHeader title="Previous diagnostics" className="mb-3" />
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
            {done.map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[14px]">
                <span className="text-fg">
                  {formatDate(s.startedAt)} <span className="text-muted">· {s.result?.answered ?? 0} of {s.items.length} answered</span>
                </span>
                <Button size="sm" asChild>
                  <Link href={`/diagnostic?id=${encodeURIComponent(s.id)}`}>View results</Link>
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function readiness(est: number): { label: string; tone: "success" | "warning" | "danger" } {
  return est >= 0.7 ? { label: "Ready", tone: "success" } : est >= 0.5 ? { label: "Partly ready", tone: "warning" } : { label: "Needs work", tone: "danger" };
}

function DiagnosticResults({ session }: { session: ExamSession }) {
  const router = useRouter();
  const result = session.result!;
  const analysis: DiagnosticAnalysis = useMemo(() => analyzeDiagnostic(session, result), [session, result]);
  const [planOpen, setPlanOpen] = useState(false);
  const hasPlan = useStudy((s) => !!s.plan);
  const [showAll, setShowAll] = useState(false);

  const unitRows = UNIT_IDS.map((u) => {
    const unit = UNITS.find((x) => x.id === u)!;
    const ids = analysis.tested.filter((id) => getSkill(id)?.group === u);
    const n = session.items.filter((it, i) => it.unitId === u && result.items[i]?.answered).length;
    const est = ids.length ? ids.reduce((a, id) => a + analysis.estimates[id]!, 0) / ids.length : null;
    return { u, label: `Unit ${unit.number}: ${unit.shortTitle}`, est, n };
  });
  const foundationIds = analysis.tested.filter((id) => getSkill(id)?.group === "f");
  const foundationEst = foundationIds.length ? foundationIds.reduce((a, id) => a + analysis.estimates[id]!, 0) / foundationIds.length : null;

  const createPlan = () => {
    const st = useStudy.getState();
    const now = currentTime();
    const upcoming = st.examDates.find((d) => d.date > now + DAY_MS);
    const weakUnits = unitRows.filter((r) => r.est != null && r.est < 0.7).map((r) => r.u);
    const input = {
      title: "Personalized plan from the diagnostic",
      examDate: upcoming?.date ?? now + 14 * DAY_MS,
      unitIds: weakUnits.length > 0 ? weakUnits : [...UNIT_IDS],
      minutesPerDay: st.settings.dailyGoalMinutes,
      studyDays: [0, 1, 2, 3, 4, 5, 6],
      intensity: "standard" as const,
      startDate: now,
    };
    const state = st as unknown as StudyState;
    st.setPlan(generatePlan(input, state, computeAllMastery(state.attempts, now), now));
    router.push("/planner");
  };

  const wrong = analysis.explanations;
  const visible = showAll ? wrong : wrong.slice(0, 10);
  const nTested = analysis.tested.length;
  const nItems = session.items.length;
  const nAnswered = result.answered;
  const skippedUnits = unitRows.filter((r) => r.est == null).map((r) => `Unit ${UNITS.find((x) => x.id === r.u)?.number}`);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        title="Diagnostic results"
        description={`${formatDate(session.submittedAt ?? session.startedAt)} · ${result.answered} of ${nItems} answered · ${formatDuration(result.totalTimeMs)}`}
        breadcrumbs={[{ label: "Exams", href: "/exams" }, { label: "Diagnostic", href: "/diagnostic" }, { label: "Results" }]}
        actions={
          <>
            <Button asChild>
              <Link href="/diagnostic">Retake later</Link>
            </Button>
            <Button variant="primary" onClick={() => (hasPlan ? setPlanOpen(true) : createPlan())}>
              <CalendarPlus /> Create a study plan
            </Button>
          </>
        }
      />
      <UnofficialNote className="-mt-3 mb-5" />
      {session.exitedEarly && (
        <p role="note" className="mb-5 rounded-md border border-warning/40 bg-warning-soft px-3 py-2 text-[13.5px] text-fg-2">
          <span className="font-medium text-warning">Unofficial result.</span> You left the diagnostic during this session.
        </p>
      )}
      <p className="mb-6 max-w-2xl text-[14px] text-fg-2">
        This diagnostic is not graded. Your answers set an estimated starting level for each skill, so the plan and recommendations match what you need.
      </p>

      <section aria-label="Readiness by unit">
        <SectionHeader
          title="Readiness by unit"
          description={`Estimated from the ${nAnswered} question${nAnswered === 1 ? "" : "s"} you answered (skipped questions are not counted). A unit with few answers is a rough read.`}
          className="mb-3"
        />
        <ul className="grid gap-3">
          {foundationEst != null && (
            <ReadinessRow label="Foundations" est={foundationEst} n={session.items.filter((it, i) => it.unitId === "f" && result.items[i]?.answered).length} />
          )}
          {unitRows.map((r) => (r.est == null ? null : <ReadinessRow key={r.u} label={r.label} est={r.est} n={r.n} />))}
        </ul>
        {skippedUnits.length > 0 && (
          <p className="mt-3 text-[13px] text-muted">Not assessed (no questions answered): {skippedUnits.join(", ")}.</p>
        )}
      </section>

      <section aria-label="Prerequisite gaps" className="mt-10">
        <SectionHeader title="Prerequisite gaps" description="Weak skills that later units depend on." className="mb-3" />
        {analysis.gaps.length === 0 ? (
          <p className="text-[14px] text-muted">No gaps found among the skills tested. That is not proof the untested skills are solid.</p>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
            {analysis.gaps.map((g) => (
              <li key={g.skillId} className="px-4 py-3">
                <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-fg">
                  {g.name}
                  {g.foundation && <Badge>Foundation</Badge>}
                  <span className="text-[12.5px] font-normal tabular-nums text-muted">estimate {formatPercent(g.estimate)}</span>
                </p>
                <p className="mt-0.5 text-[13px] text-muted">
                  {g.blocks.length > 0
                    ? `Builds into ${g.blocks.length} later ${g.blocks.length === 1 ? "skill" : "skills"}${g.blockedUnits.length ? ` in ${g.blockedUnits.map((u) => `Unit ${UNITS.find((x) => x.id === u)?.number}`).join(", ")}` : ""}.`
                    : "No later skills depend on it directly."}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-label="Estimated skill mastery" className="mt-10">
        <SectionHeader
          title="Estimated starting mastery"
          description={`An estimate from ${nAnswered} answered question${nAnswered === 1 ? "" : "s"}, not a measurement. ${nTested} skills were tested; ${analysis.untested.length} were not assessed and are left blank rather than guessed.`}
          className="mb-3"
        />
        <div className="relative overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[420px] text-left text-[13.5px]">
            <thead className="border-b border-border text-[12.5px] text-muted">
              <tr>
                <th className="px-4 py-2 font-medium">Skill</th>
                <th className="px-3 py-2 font-medium">Estimate</th>
                <th className="w-40 px-4 py-2 font-medium">
                  <span className="sr-only">Level</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[...analysis.tested]
                .sort((a, b) => analysis.estimates[a]! - analysis.estimates[b]!)
                .map((id) => (
                  <tr key={id}>
                    <td className="px-4 py-2 text-fg">{getSkill(id)?.name ?? id}</td>
                    <td className="px-3 py-2 tabular-nums">{formatPercent(analysis.estimates[id]!)}</td>
                    <td className="px-4 py-2">
                      <Meter value={analysis.estimates[id]!} tone={readiness(analysis.estimates[id]!).tone} label={`${getSkill(id)?.name ?? id} estimate`} />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="Recommended lessons" className="mt-10">
        <SectionHeader title="Recommended lessons" description="Most useful first: prerequisite gaps, then the weakest areas." className="mb-3" />
        {analysis.recommendedLessonIds.length === 0 ? (
          <p className="text-[14px] text-muted">No lessons are flagged. Practice at a harder difficulty or take a unit test.</p>
        ) : (
          <ol className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
            {analysis.recommendedLessonIds.map((lid, i) => {
              const l = getLesson(lid);
              if (!l) return null;
              return (
                <li key={lid} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="min-w-0 text-sm text-fg">
                    <span className="mr-2 tabular-nums text-muted">{i + 1}.</span>
                    {l.title}
                    <span className="ml-2 text-[12.5px] text-muted">Unit {UNITS.find((u) => u.id === l.unitId)?.number}</span>
                  </span>
                  <Button size="sm" asChild>
                    <Link href={`/learn/${l.id}`}>Open</Link>
                  </Button>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section aria-label="Suggested schedule" className="mt-10">
        <SectionHeader
          title="Suggested two-week schedule"
          description="A starting outline. Creating a study plan builds a dated version from your exam date and daily goal."
          className="mb-3"
          actions={
            <Button onClick={() => (hasPlan ? setPlanOpen(true) : createPlan())}>
              <CalendarPlus /> Create a study plan
            </Button>
          }
        />
        <ol className="grid gap-2">
          {analysis.schedule.map((d) => (
            <li key={d.day} className="grid grid-cols-[56px_minmax(0,1fr)] gap-3 rounded-lg border border-border bg-surface px-4 py-2.5">
              <span className="text-[13px] font-medium tabular-nums text-muted">Day {d.day}</span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-fg">{d.focus}</span>
                <span className="block text-[13px] text-fg-2">{d.activity}</span>
                {d.lessonIds.length > 0 && (
                  <span className="mt-1 flex flex-wrap gap-x-3 text-[13px]">
                    {d.lessonIds.map((lid) => (
                      <Link key={lid} href={`/learn/${lid}`} className="text-accent-text underline-offset-2 hover:underline">
                        {getLesson(lid)?.title ?? lid}
                      </Link>
                    ))}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Explanations" className="mt-10">
        <SectionHeader title="Explanations for missed questions" description={`${wrong.length} of ${nAnswered} answered questions.`} className="mb-3" />
        {wrong.length === 0 ? (
          <p className="text-[14px] text-muted">You answered every question correctly.</p>
        ) : (
          <>
            <ul className="grid gap-2">
              {visible.map((e) => (
                <ItemReview key={e.itemIndex} session={session} index={e.itemIndex} />
              ))}
            </ul>
            {wrong.length > visible.length && (
              <Button className="mt-3" onClick={() => setShowAll(true)}>
                Show all {wrong.length}
              </Button>
            )}
          </>
        )}
      </section>

      <ConfirmDialog
        open={planOpen}
        onOpenChange={setPlanOpen}
        title="Replace your current study plan?"
        description="You already have a plan. Creating a new one replaces it."
        confirmLabel="Replace plan"
        onConfirm={() => {
          setPlanOpen(false);
          createPlan();
        }}
      />
    </div>
  );
}

function ReadinessRow({ label, est, n }: { label: string; est: number; n: number }) {
  const r = readiness(est);
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[220px_minmax(0,1fr)_150px]">
      <span className="truncate text-[14px] text-fg">{label}</span>
      <span className="flex items-center justify-end gap-2 text-[13px] sm:order-3">
        <Badge tone={r.tone}>{r.label}</Badge>
        <span className="tabular-nums text-muted">{n} q</span>
      </span>
      <Meter value={est} tone={r.tone} label={`${label} estimated readiness`} className={cn("col-span-2 sm:order-2 sm:col-span-1")} />
    </li>
  );
}
