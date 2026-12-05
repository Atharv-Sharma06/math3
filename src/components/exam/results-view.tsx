"use client";

import { ArrowDown, ArrowUp, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import { EmptyState, SectionHeader } from "@/components/ui/panel";
import { Segmented } from "@/components/ui/segmented";
import { getSkill, primaryLessonForSkill } from "@/lib/curriculum";
import {
  accuracy,
  buildRetake,
  formatDuration,
  formatPercent,
  paceSummary,
  unitBreakdown,
  type ExamSession,
} from "@/lib/exams";
import { masteryOf, type SkillStatus } from "@/lib/mastery";
import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import { getTemplate } from "@/lib/questions/registry";
import { useStudy } from "@/lib/store/store";
import { useMasteries } from "@/lib/store/hooks";
import { cn } from "@/lib/utils";
import { PageSkeleton, UnofficialNote } from "./common";
import { ItemReview } from "./item-review";
import { createSession, formatDate, sessionHref, shortTitle } from "./session";

export const STATUS_LABEL: Record<SkillStatus, string> = {
  untested: "Not practiced",
  insufficient: "Early evidence",
  weak: "Weak",
  developing: "Developing",
  proficient: "Proficient",
  mastered: "Mastered",
  "review-due": "Review due",
};
export const STATUS_DOT: Record<SkillStatus, string> = {
  untested: "bg-m-untested",
  insufficient: "bg-m-untested",
  weak: "bg-m-weak",
  developing: "bg-m-developing",
  proficient: "bg-m-proficient",
  mastered: "bg-m-mastered",
  "review-due": "bg-m-developing",
};

export function toneFor(acc: number): "success" | "warning" | "danger" {
  return acc >= 0.75 ? "success" : acc >= 0.5 ? "warning" : "danger";
}

export function ExamResultsView() {
  const id = useSearchParams()?.get("id") ?? "";
  const router = useRouter();
  const hydrated = useStudy((s) => s.hydrated);
  const session = useStudy((s) => s.exams.find((e) => e.id === id));

  if (!hydrated) return <PageSkeleton label="Loading results" />;
  if (!session) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-12">
        <EmptyState
          title="Result not found"
          body="This exam is not saved in this browser."
          action={
            <Button asChild variant="primary">
              <Link href="/exams">Back to exams</Link>
            </Button>
          }
        />
      </div>
    );
  }
  if (session.status === "in-progress" || !session.result) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-12">
        <EmptyState
          title="This exam is not submitted yet"
          body="Finish and submit it to see your results."
          action={
            <Button asChild variant="primary">
              <Link href={sessionHref(session)}>Resume exam</Link>
            </Button>
          }
        />
      </div>
    );
  }
  return <Results session={session} onRetake={(sid) => router.push(`/exams/take?id=${encodeURIComponent(sid)}`)} />;
}

type SortKey = "skill" | "accuracy" | "mastery";

function Results({ session, onRetake }: { session: ExamSession; onRetake: (id: string) => void }) {
  const result = session.result!;
  const masteries = useMasteries();
  const [filter, setFilter] = useState<"all" | "incorrect">("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "accuracy", dir: 1 });
  const [retakeError, setRetakeError] = useState<string | null>(null);

  const units = unitBreakdown(result);
  const missedCount = result.items.filter((r) => !r.correct).length;

  const skillRows = useMemo(() => {
    const rows = Object.entries(result.bySkill).map(([skillId, v]) => {
      const m = masteryOf(masteries, skillId);
      return { skillId, name: getSkill(skillId)?.name ?? skillId, correct: v.correct, total: v.total, acc: accuracy(v), status: m.status, estimate: m.estimate };
    });
    rows.sort((a, b) => {
      const c = sort.key === "skill" ? a.name.localeCompare(b.name) : sort.key === "accuracy" ? a.acc - b.acc : a.estimate - b.estimate;
      return (c || a.name.localeCompare(b.name)) * sort.dir;
    });
    return rows;
  }, [result.bySkill, masteries, sort]);

  const retake = () => {
    const config = buildRetake(session, Date.now());
    const created = createSession(config, session.id);
    if (!created) {
      setRetakeError("Could not build a retake with new questions for these skills.");
      return;
    }
    onRetake(created.id);
  };

  const time = result.time;
  const reviewIdx = session.items.map((_, i) => i).filter((i) => filter === "all" || !result.items[i]?.correct);
  const partial = result.items.filter((r) => !r.correct && r.score > 0).length;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        title={shortTitle(session.config.title)}
        description={`${formatDate(session.submittedAt ?? session.startedAt)} · ${session.items.length} questions · ${session.config.calculator === "allowed" ? "calculator allowed" : "no calculator"}`}
        breadcrumbs={[{ label: "Exams", href: "/exams" }, { label: "Results" }]}
        actions={
          <>
            <Button asChild>
              <Link href="/exams">All exams</Link>
            </Button>
            <Button variant="primary" onClick={retake} disabled={missedCount === 0}>
              <RotateCcw /> Targeted retake
            </Button>
          </>
        }
      />
      <UnofficialNote className="-mt-3 mb-5" />
      {session.exitedEarly && (
        <p role="note" className="mb-5 rounded-md border border-warning/40 bg-warning-soft px-3 py-2 text-[13.5px] text-fg-2">
          <span className="font-medium text-warning">Unofficial result.</span> You left the exam during this session, so conditions were not the same as a real test.
        </p>
      )}
      {retakeError && (
        <p role="alert" className="mb-4 text-[13px] text-danger">
          {retakeError}
        </p>
      )}
      {missedCount === 0 && <p className="mb-4 text-[13px] text-muted">A targeted retake needs at least one missed question, so it is unavailable for a perfect score.</p>}

      <section aria-label="Score" className="grid gap-6 border-y border-border py-6 sm:grid-cols-[auto_1fr] sm:gap-10">
        <div>
          <p className="text-[12.5px] text-muted">Score</p>
          <p className="text-[44px] font-semibold leading-none tracking-tight text-fg tabular-nums">{formatPercent(result.score)}</p>
        </div>
        <div className="grid content-center gap-1.5 text-[14px] text-fg-2">
          <p>
            <span className="tabular-nums font-medium text-fg">{result.correct}</span> of <span className="tabular-nums">{result.total}</span> fully correct ·{" "}
            <span className="tabular-nums">{result.answered}</span> answered
          </p>
          <p className="text-[13px] text-muted">
            The score counts partial credit: a question can earn part of a point when some parts of a multi-part answer are right
            {partial > 0 ? ` (${partial} ${partial === 1 ? "question" : "questions"} here)` : ""}. The count of fully correct questions does not include partial credit.
          </p>
          <p className="text-[13px] text-muted">
            Time <span className="tabular-nums">{formatDuration(result.totalTimeMs)}</span>
            {time?.limitMs != null && (
              <>
                {" "}
                of <span className="tabular-nums">{formatDuration(time.limitMs)}</span>
              </>
            )}
          </p>
        </div>
      </section>

      <section aria-label="Accuracy by unit" className="mt-8">
        <SectionHeader title="Accuracy by unit" className="mb-3" />
        <ul className="grid gap-3">
          {units.map((u) => (
            <li key={u.unitId} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[220px_minmax(0,1fr)_88px]">
              <span className="truncate text-[14px] text-fg">{u.label}</span>
              <span className="text-right text-[13px] tabular-nums text-muted sm:order-3">
                {u.correct}/{u.total} · {formatPercent(u.accuracy)}
              </span>
              <Meter value={u.accuracy} tone={toneFor(u.accuracy)} label={`${u.label} accuracy`} className="col-span-2 sm:order-2 sm:col-span-1" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Accuracy by skill" className="mt-10">
        <SectionHeader title="Accuracy by skill" description="Mastery is your current overall estimate, which includes this exam." className="mb-3" />
        <div className="relative overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[560px] text-left text-[13.5px]">
            <thead className="border-b border-border text-[12.5px] text-muted">
              <tr>
                <SortTh label="Skill" k="skill" sort={sort} setSort={setSort} />
                <SortTh label="This exam" k="accuracy" sort={sort} setSort={setSort} />
                <SortTh label="Mastery" k="mastery" sort={sort} setSort={setSort} />
                <th className="px-4 py-2 text-right font-medium">
                  <span className="sr-only">Study</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {skillRows.map((r) => {
                const lesson = primaryLessonForSkill(r.skillId);
                return (
                  <tr key={r.skillId}>
                    <td className="px-4 py-2.5 text-fg">{r.name}</td>
                    <td className="px-3 py-2.5 tabular-nums">
                      <span className={cn(r.correct === r.total ? "text-success" : r.correct === 0 ? "text-danger" : "text-fg")}>
                        {r.correct}/{r.total}
                      </span>{" "}
                      <span className="text-muted">({formatPercent(r.acc)})</span>
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="inline-flex items-center gap-1.5 text-fg-2">
                        <span className={cn("size-2 rounded-full", STATUS_DOT[r.status])} aria-hidden />
                        {STATUS_LABEL[r.status]}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <Link className="text-accent-text underline-offset-2 hover:underline" href={lesson ? `/learn/${lesson.id}` : `/practice?skill=${encodeURIComponent(r.skillId)}`}>
                        {lesson ? "Lesson" : "Practice"}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {time && (
        <section aria-label="Time analysis" className="mt-10">
          <SectionHeader title="Time analysis" description={paceSummary(time, session.items.length)} className="mb-3" />
          <dl className="mb-4 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px] sm:grid-cols-4">
            <Stat label="Total time" value={formatDuration(time.totalMs)} />
            <Stat label="Limit" value={time.limitMs == null ? "None" : formatDuration(time.limitMs)} tone={time.overLimit ? "danger" : undefined} />
            <Stat label="Average per question" value={formatDuration(time.avgMsPerItem)} />
            <Stat label="Never opened" value={String(time.unvisited.length)} />
          </dl>
          <TimeChart session={session} />
          {time.slowItems.length > 0 && (
            <div className="mt-4">
              <p className="mb-1.5 text-[13px] font-medium text-fg">Slow questions (over twice the expected time)</p>
              <ul className="grid gap-1 text-[13.5px] text-fg-2">
                {time.slowItems.slice(0, 8).map((s) => (
                  <li key={s.index} className="tabular-nums">
                    <span className="text-fg">Question {s.index + 1}</span> · {getSkill(s.skillId)?.name ?? s.skillId} · {formatDuration(s.timeMs)} vs {formatDuration(s.expectedMs)} expected
                  </li>
                ))}
              </ul>
            </div>
          )}
          {time.rushedWrong.length > 0 && (
            <p className="mt-3 text-[13.5px] text-fg-2">
              Rushed misses (wrong in under a quarter of the expected time): question{time.rushedWrong.length > 1 ? "s" : ""}{" "}
              {time.rushedWrong.map((i) => i + 1).join(", ")}.
            </p>
          )}
        </section>
      )}

      {result.misconceptions.length > 0 && (
        <section aria-label="Misconceptions" className="mt-10">
          <SectionHeader title="Misconceptions seen" className="mb-3" />
          <ul className="grid gap-3">
            {result.misconceptions.map((m) => {
              const info = MISCONCEPTIONS[m.id];
              return (
                <li key={m.id} className="rounded-lg border border-border bg-surface px-4 py-3">
                  <p className="flex items-center gap-2 text-sm font-medium text-fg">
                    {info.label} <Badge tone="danger">{m.count}×</Badge>
                  </p>
                  <p className="mt-1 text-[13.5px] text-fg-2">{info.description}</p>
                  <p className="mt-1 text-[13.5px] text-muted">{info.tip}</p>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section aria-label="Recommended study" className="mt-10">
        <SectionHeader title="Recommended study" description="Skills you missed, weakest first." className="mb-3" />
        {result.recommendedSkills.length === 0 ? (
          <p className="text-[14px] text-muted">You answered every skill correctly. Try a harder difficulty next.</p>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
            {result.recommendedSkills.slice(0, 10).map((id) => {
              const lesson = primaryLessonForSkill(id);
              const v = result.bySkill[id]!;
              return (
                <li key={id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-fg">{getSkill(id)?.name ?? id}</span>
                    <span className="text-[12.5px] tabular-nums text-muted">
                      {v.correct} of {v.total} correct
                    </span>
                  </span>
                  <span className="flex gap-1.5">
                    {lesson && (
                      <Button size="sm" asChild>
                        <Link href={`/learn/${lesson.id}`}>Lesson</Link>
                      </Button>
                    )}
                    <Button size="sm" variant="subtle" asChild>
                      <Link href={`/practice?skill=${encodeURIComponent(id)}`}>Practice</Link>
                    </Button>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-label="Review" className="mt-10">
        <SectionHeader
          title="Review every question"
          className="mb-3"
          actions={
            <Segmented
              ariaLabel="Filter questions"
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: `All (${session.items.length})` },
                { value: "incorrect", label: `Incorrect (${missedCount})` },
              ]}
            />
          }
        />
        {reviewIdx.length === 0 ? (
          <p className="text-[14px] text-muted">Nothing to show: you got every question right.</p>
        ) : (
          <ul className="grid gap-2">
            {reviewIdx.map((i) => (
              <ItemReview key={`${filter}-${i}`} session={session} index={i} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "danger" }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className={cn("mt-0.5 text-[16px] font-medium tabular-nums", tone === "danger" ? "text-danger" : "text-fg")}>{value}</dd>
    </div>
  );
}

function SortTh({ label, k, sort, setSort }: { label: string; k: SortKey; sort: { key: SortKey; dir: 1 | -1 }; setSort: (s: { key: SortKey; dir: 1 | -1 }) => void }) {
  const active = sort.key === k;
  return (
    <th className="px-3 py-2 font-medium first:px-4" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
      <button
        type="button"
        onClick={() => setSort({ key: k, dir: active ? (sort.dir === 1 ? -1 : 1) : 1 })}
        className="inline-flex h-7 items-center gap-1 rounded hover:text-fg"
      >
        {label}
        {active && (sort.dir === 1 ? <ArrowUp className="size-3" aria-hidden /> : <ArrowDown className="size-3" aria-hidden />)}
      </button>
    </th>
  );
}

function TimeChart({ session }: { session: ExamSession }) {
  const rows = session.items.map((it, i) => {
    const t = session.responses[i]?.timeMs ?? 0;
    const exp = (getTemplate(it.templateId)?.seconds ?? 90) * 1000;
    return { i, t, exp };
  });
  const max = Math.max(1, ...rows.map((r) => Math.max(r.t, r.exp)));
  return (
    <figure>
      <div
        className="relative flex h-28 items-end gap-[3px] overflow-x-auto rounded-lg border border-border bg-surface px-3 pb-2 pt-3"
        role="img"
        aria-label={`Time spent per question. ${rows.filter((r) => r.t > r.exp * 2).length} questions took more than twice the expected time.`}
      >
        {rows.map((r) => (
          <div key={r.i} className="relative flex h-full min-w-[6px] flex-1 items-end" title={`Question ${r.i + 1}: ${formatDuration(r.t)} (expected ${formatDuration(r.exp)})`}>
            <div className={cn("w-full rounded-t-[2px]", r.t > r.exp * 2 ? "bg-warning" : "bg-accent/70")} style={{ height: `${(r.t / max) * 100}%`, minHeight: r.t > 0 ? 2 : 0 }} />
            <div className="absolute inset-x-0 border-t border-dashed border-faint" style={{ bottom: `${(r.exp / max) * 100}%` }} aria-hidden />
          </div>
        ))}
      </div>
      <figcaption className="mt-1.5 text-[12.5px] text-muted">Bars show time per question in order. Dashed ticks mark the expected time; orange bars ran past twice that.</figcaption>
    </figure>
  );
}
