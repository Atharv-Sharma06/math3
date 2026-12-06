"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, CalendarPlus, Flame, Plus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StreakCard } from "@/components/gamify/streak-card";
import { EmptyState, SectionHeader } from "@/components/ui/panel";
import { UNITS } from "@/lib/curriculum";
import { cardCounts } from "@/lib/flashcards";
import {
  READINESS_LABELS,
  courseMastery,
  dailyPlan,
  daysBetween,
  diagnoseStruggles,
  examReadiness,
  recommendNext,
  startOfDay,
} from "@/lib/mastery";
import { useGamification } from "@/lib/gamify/use-gamification";
import { useStudy } from "@/lib/store/store";
import { useMasteries, useNow } from "@/lib/store/hooks";
import { cn, dayKey, formatDuration, pct, relativeDay } from "@/lib/utils";
import { AccuracyChart } from "./accuracy-chart";
import {
  EXAM_KIND_LABELS,
  dailyBuckets,
  hasAnyActivity,
  recentFeed,
  taskDoneToday,
  weakestSkills,
  weekStats,
} from "./derive";
import { ExamDialog } from "./exam-dialog";
import { MasteryBar } from "./mastery-bar";

export function Dashboard() {
  const hydrated = useStudy((s) => s.hydrated);
  if (!hydrated) return <DashboardSkeleton />;
  return <DashboardLoaded />;
}

function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading your progress" className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-64 rounded-md bg-surface-2" />
        <div className="h-4 w-40 rounded-md bg-surface-2" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="h-72 rounded-lg bg-surface-2" />
        <div className="h-72 rounded-lg bg-surface-2" />
      </div>
    </div>
  );
}

function greeting(hour: number) {
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}

function DashboardLoaded() {
  const state = useStudy();
  const now = useNow();
  const masteries = useMasteries();
  const [examOpen, setExamOpen] = useState(false);

  const started = hasAnyActivity(state);
  const name = state.settings.name.trim();
  const date = new Date(now);

  const recs = recommendNext(state, masteries, now, { limit: 5 });
  const loc = state.lastLocation;
  const top = recs[0];
  const continueTarget =
    loc && loc.href !== "/" && loc.href !== ""
      ? { href: loc.href, title: loc.title, from: "last" as const }
      : top
        ? { href: top.href, title: top.title, from: "rec" as const }
        : null;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="text-[13px] text-muted">
            {date.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
          </p>
          <h1 className="mt-0.5 text-[24px] font-semibold leading-tight tracking-tight text-fg">
            {greeting(date.getHours())}
            {name ? `, ${name}` : ""}
          </h1>
        </div>
        {started && continueTarget && (
          <Button asChild variant="primary" size="lg" className="max-w-full">
            <Link href={continueTarget.href}>
              <span className="truncate">{continueTarget.from === "last" ? `Continue: ${continueTarget.title}` : continueTarget.title}</span>
              <ArrowRight />
            </Link>
          </Button>
        )}
      </header>

      {!started ? (
        <FirstRun onAddExam={() => setExamOpen(true)} />
      ) : (
        <div className="grid items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 space-y-8">
            <StreakCard />
            <UpNext recs={recs} />
            <TodayPlan />
            <UnitMasteryList />
            <WeakAndInsights />
            <ProgressChart />
          </div>
          <aside className="min-w-0 space-y-8">
            <Stats />
            <FlashcardsDue />
            <Exams onAdd={() => setExamOpen(true)} />
            <ActivityFeed />
          </aside>
        </div>
      )}
      {!started && <Exams onAdd={() => setExamOpen(true)} compactHidden />}
      <ExamDialog open={examOpen} onOpenChange={setExamOpen} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function FirstRun({ onAddExam }: { onAddExam: () => void }) {
  const options = [
    {
      title: "Start from zero",
      body: "New to math, or rusty? Notes and videos that start with numbers and build up to Math 3.",
      href: "/notes",
    },
    {
      title: "Take the diagnostic",
      body: "Optional. A short check across the course to find where to start.",
      href: "/diagnostic",
    },
    {
      title: "Start Unit 1, Lesson 1",
      body: "Linear equations review, the first lesson in Mr. Gloade's order.",
      href: "/learn/u1-d1-linear-review",
    },
  ];
  return (
    <section aria-labelledby="welcome-h" className="max-w-2xl">
      <h2 id="welcome-h" className="text-[20px] font-bold text-fg">
        Your progress will appear here
      </h2>
      <p className="mt-1 text-[15px] text-muted">
        Everything on this page is computed from the questions you answer and the lessons you open. There is nothing to
        show yet, so pick a way to begin.
      </p>
      <ul className="mt-5 divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface shadow-card">
        {options.map((o) => (
          <li key={o.href}>
            <Link href={o.href} className="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-accent-soft">
              <span className="min-w-0">
                <span className="block text-[16px] font-bold text-accent-text group-hover:underline">{o.title}</span>
                <span className="block text-[14px] text-muted">{o.body}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-accent" />
            </Link>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={onAddExam}
            className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-accent-soft"
          >
            <span className="min-w-0">
              <span className="block text-[16px] font-bold text-accent-text group-hover:underline">Set an exam date</span>
              <span className="block text-[14px] text-muted">Get a countdown, and have recommendations and the planner focus on what the exam covers.</span>
            </span>
            <CalendarPlus className="size-5 shrink-0 text-accent" />
          </button>
        </li>
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function UpNext({ recs }: { recs: ReturnType<typeof recommendNext> }) {
  return (
    <section aria-labelledby="upnext-h">
      <SectionHeader title={<span id="upnext-h">Up next</span>} description="Ranked from your mistakes, weak skills, reviews due and upcoming exams." />
      {recs.length === 0 ? (
        <EmptyState className="mt-3" title="Nothing urgent" body="Practice any lesson to keep your skills fresh." action={<Button asChild size="sm"><Link href="/practice">Open practice</Link></Button>} />
      ) : (
        <ol className="mt-3 divide-y divide-border border-y border-border">
          {recs.map((r, i) => (
            <li key={r.id}>
              <Link href={r.href} className="group flex items-start gap-3 py-3 hover:bg-surface-2/60 sm:px-2">
                <span className="mt-0.5 w-4 shrink-0 text-right text-[13px] tabular-nums text-faint">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-fg">{r.title}</span>
                  <span className="mt-0.5 block text-[13px] text-muted">{r.reason}</span>
                </span>
                <span className="shrink-0 pt-0.5 text-[13px] tabular-nums text-muted">{r.minutes} min</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function TodayPlan() {
  const state = useStudy();
  const now = useNow();
  const masteries = useMasteries();
  const goal = state.settings.dailyGoalMinutes;
  const plan = useMemo(() => dailyPlan(state, masteries, now, goal), [state, masteries, now, goal]);
  const todayMs = state.activity[dayKey(now)] ?? 0;
  const done = plan.tasks.filter((t) => taskDoneToday(t, state, now)).length;

  return (
    <section aria-labelledby="today-h">
      <SectionHeader
        title={<span id="today-h">Today&rsquo;s plan</span>}
        description={
          <span className="tabular-nums">
            {formatDuration(todayMs)} studied today, goal {goal} min
            {plan.tasks.length > 0 && ` · ${done} of ${plan.tasks.length} done`}
          </span>
        }
        actions={
          <Button asChild variant="ghost" size="sm">
            <Link href="/planner">Study planner</Link>
          </Button>
        }
      />
      {plan.tasks.length === 0 ? (
        <EmptyState
          className="mt-3"
          title="No tasks for today"
          body="Set a daily goal of at least 5 minutes in Settings to get a plan."
          action={<Button asChild size="sm"><Link href="/settings">Open settings</Link></Button>}
        />
      ) : (
        <ul className="mt-3 divide-y divide-border border-y border-border">
          {plan.tasks.map((t) => {
            const isDone = taskDoneToday(t, state, now);
            return (
              <li key={t.id}>
                <Link href={t.href} className="group flex items-start gap-3 py-3 hover:bg-surface-2/60 sm:px-2">
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full border",
                      isDone ? "border-success bg-success text-white" : "border-border-strong",
                    )}
                  >
                    {isDone && <Check className="size-3" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm font-medium", isDone ? "text-muted line-through" : "text-fg")}>
                      <span className="sr-only">{isDone ? "Done: " : "To do: "}</span>
                      {t.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-muted">{t.reason}</span>
                  </span>
                  <span className="shrink-0 pt-0.5 text-[13px] tabular-nums text-muted">{t.minutes} min</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {plan.tasks.length > 0 && <p className="mt-2 text-[12px] text-faint">Tasks check off on their own as you answer questions and review cards.</p>}
    </section>
  );
}

function UnitMasteryList() {
  const masteries = useMasteries();
  const course = useMemo(() => courseMastery(masteries), [masteries]);
  return (
    <section aria-labelledby="mastery-h">
      <SectionHeader
        title={<span id="mastery-h">Course mastery</span>}
        description="Skills you have not practiced count as zero, so this never overstates progress."
        actions={
          <span className="text-right">
            <span className="block text-xl font-semibold leading-none tabular-nums text-fg">{pct(course.estimate)}</span>
            <span className="text-[12px] tabular-nums text-muted">{pct(course.coverage)} practiced</span>
          </span>
        }
      />
      <MasteryBar className="mt-3 h-2" counts={course.counts} total={course.total} label={`Course mastery ${pct(course.estimate)}`} />
      <Legend />
      <ul className="mt-2 divide-y divide-border border-y border-border">
        {UNITS.map((u) => {
          const um = course.units.find((x) => x.unitId === u.id);
          if (!um) return null;
          const mastered = um.counts.mastered + um.counts["review-due"];
          return (
            <li key={u.id}>
              <Link href={`/curriculum#${u.id}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-2.5 hover:bg-surface-2/60 sm:grid-cols-[minmax(0,1fr)_160px_auto] sm:px-2">
                <span className="min-w-0 truncate text-sm text-fg">
                  <span className="mr-2 tabular-nums text-muted">{u.number}</span>
                  {u.title}
                </span>
                <span className="text-right text-[13px] tabular-nums text-muted sm:order-3 sm:w-28">
                  {mastered}/{um.total} mastered
                </span>
                <MasteryBar
                  className="col-span-2 sm:order-2 sm:col-span-1"
                  counts={um.counts}
                  total={um.total}
                  label={`Unit ${u.number}: ${mastered} of ${um.total} skills mastered, ${pct(um.coverage)} practiced`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Legend() {
  const items = [
    ["bg-m-mastered", "Mastered"],
    ["bg-m-proficient", "Proficient"],
    ["bg-m-developing", "Developing"],
    ["bg-m-weak", "Weak"],
    ["bg-m-untested/50", "Not yet practiced"],
  ];
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted">
      {items.map(([c, l]) => (
        <li key={l} className="flex items-center gap-1.5">
          <span className={cn("size-2 rounded-full", c)} aria-hidden />
          {l}
        </li>
      ))}
    </ul>
  );
}

function WeakAndInsights() {
  const attempts = useStudy((s) => s.attempts);
  const masteries = useMasteries();
  const now = useNow();
  const { weak, insufficient } = useMemo(() => weakestSkills(masteries, 5), [masteries]);
  const insights = useMemo(() => diagnoseStruggles(attempts, masteries, now).slice(0, 2), [attempts, masteries, now]);

  return (
    <section aria-labelledby="weak-h" className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      <div className="min-w-0">
        <SectionHeader title={<span id="weak-h">Weakest concepts</span>} description="Lowest estimates among skills with enough evidence." />
        {weak.length === 0 ? (
          <p className="mt-3 text-[13px] text-muted">
            {insufficient.length > 0 ? "No skill is weak so far." : "Answer a few questions on a skill and weak spots will show up here."}
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {weak.map((w) => (
              <li key={w.skillId} className="flex items-center gap-3 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-fg">{w.name}</span>
                  <span className="block text-[12px] tabular-nums text-muted">
                    {pct(w.estimate)} estimate · {w.attempts} answered
                  </span>
                </span>
                <Button asChild variant="secondary" size="sm">
                  <Link href={`/practice?skill=${w.skillId}`} aria-label={`Practice ${w.name}`}>
                    Practice
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        )}
        {insufficient.length > 0 && (
          <div className="mt-4">
            <h3 className="text-[13px] font-medium text-fg-2">Insufficient data</h3>
            <p className="text-[12px] text-muted">Too few answers to judge. Not counted as weak.</p>
            <ul className="mt-1.5 space-y-1">
              {insufficient.map((w) => (
                <li key={w.skillId} className="flex items-center justify-between gap-3 text-[13px]">
                  <span className="min-w-0 truncate text-fg-2">{w.name}</span>
                  <Link href={`/practice?skill=${w.skillId}`} className="shrink-0 text-accent-text hover:underline">
                    Practice more
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="min-w-0">
        <SectionHeader title="Patterns in your mistakes" description="From the kinds of errors you made recently." />
        {insights.length === 0 ? (
          <p className="mt-3 text-[13px] text-muted">No clear pattern yet. This needs a handful of wrong answers to spot a repeated error.</p>
        ) : (
          <ul className="mt-3 space-y-4">
            {insights.map((d) => {
              const ids = d.templateIds.slice(0, 1);
              const skill = d.targetSkillIds[0] ?? d.evidence.affectedSkillIds[0];
              const href = skill ? `/practice?skill=${skill}${ids.length ? "&mode=fix" : ""}` : "/mistakes";
              return (
                <li key={d.id} className="border-l-2 border-border-strong pl-3">
                  <p className="text-sm font-medium text-fg">{d.title}</p>
                  <p className="mt-0.5 text-[13px] text-muted">{d.explanation}</p>
                  {d.tip && <p className="mt-1 text-[13px] text-fg-2">{d.tip}</p>}
                  <div className="mt-1.5 flex items-center gap-3 text-[12px] text-muted">
                    <span className="tabular-nums">
                      {d.evidence.count} wrong {d.evidence.count === 1 ? "answer" : "answers"}
                    </span>
                    <Link href={href} className="text-[13px] text-accent-text hover:underline">
                      Practice this
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

function ProgressChart() {
  const attempts = useStudy((s) => s.attempts);
  const now = useNow();
  const buckets = useMemo(() => dailyBuckets(attempts, now, 30), [attempts, now]);
  const total = buckets.reduce((s, b) => s + b.questions, 0);
  return (
    <section aria-labelledby="chart-h">
      <SectionHeader
        title={<span id="chart-h">Last 30 days</span>}
        description="Bars are questions per day, the line is the share answered correctly."
      />
      <div className="mt-3">
        {total === 0 ? (
          <EmptyState title="No questions in the last 30 days" body="Answer some practice questions and your daily accuracy will be charted here." action={<Button asChild size="sm"><Link href="/practice">Start practice</Link></Button>} />
        ) : (
          <AccuracyChart buckets={buckets} />
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Stats() {
  const state = useStudy();
  const now = useNow();
  const week = useMemo(() => weekStats(state, now), [state, now]);
  const { streak } = useGamification();
  const total = state.attempts.length;
  const cells: { label: string; value: string; sub: string; icon?: boolean }[] = [
    { label: "Questions answered", value: String(total), sub: `${week.questions} this week` },
    {
      label: "Accuracy this week",
      value: week.questions ? pct(week.correct / week.questions) : "None yet",
      sub: week.questions ? `${week.correct} of ${week.questions} correct` : "No questions this week",
    },
    { label: "Study time this week", value: week.timeMs > 0 ? formatDuration(week.timeMs) : "None yet", sub: `${week.activeDays} active ${week.activeDays === 1 ? "day" : "days"}` },
    {
      label: "Streak",
      value: `${streak.current} ${streak.current === 1 ? "day" : "days"}`,
      sub: streak.todayDone ? "Active today" : streak.current > 0 ? "Study today to keep it" : "Study today to start one",
      icon: streak.current > 0,
    },
  ];
  return (
    <section aria-label="Statistics">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
        {cells.map((c) => (
          <div key={c.label} className="bg-surface p-3.5">
            <dt className="text-[12px] text-muted">{c.label}</dt>
            <dd className="mt-1 flex items-center gap-1 text-lg font-semibold leading-tight tabular-nums text-fg">
              {c.icon && <Flame className="size-4 text-flame" aria-hidden />}
              {c.value}
            </dd>
            <dd className="mt-0.5 text-[12px] tabular-nums text-muted">{c.sub}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function FlashcardsDue() {
  const state = useStudy();
  const now = useNow();
  const counts = useMemo(() => cardCounts(state, now), [state, now]);
  return (
    <section aria-labelledby="fc-h">
      <SectionHeader
        title={<span id="fc-h">Flashcards</span>}
        actions={
          <Button asChild variant={counts.due > 0 ? "primary" : "secondary"} size="sm">
            <Link href="/flashcards">{counts.due > 0 ? "Review now" : "Open"}</Link>
          </Button>
        }
      />
      <p className="mt-1.5 text-sm tabular-nums text-fg-2">
        <span className="font-semibold text-fg">{counts.due}</span> due
        <span className="text-muted">
          {" "}
          · {counts.new} new · {counts.learning} learning · {counts.total} total
        </span>
      </p>
    </section>
  );
}

function Exams({ onAdd, compactHidden }: { onAdd: () => void; compactHidden?: boolean }) {
  const examDates = useStudy((s) => s.examDates);
  const attempts = useStudy((s) => s.attempts);
  const removeExamDate = useStudy((s) => s.removeExamDate);
  const masteries = useMasteries();
  const now = useNow();
  const rows = useMemo(
    () =>
      examDates.slice(0, 20).map((e) => ({
        e,
        days: daysBetween(startOfDay(now), e.date),
        readiness: examReadiness(e.unitIds, masteries, attempts),
      })),
    [examDates, masteries, attempts, now],
  );
  if (compactHidden && rows.length === 0) return null;
  return (
    <section aria-labelledby="exams-h" className={compactHidden ? "max-w-2xl" : undefined}>
      <SectionHeader
        title={<span id="exams-h">Upcoming exams</span>}
        actions={
          <Button variant="secondary" size="sm" onClick={onAdd}>
            <Plus /> Add
          </Button>
        }
      />
      {rows.length === 0 ? (
        <p className="mt-2 text-[13px] text-muted">No exam dates yet. Add one to see a countdown and how ready you are.</p>
      ) : (
        <ul className="mt-2 divide-y divide-border border-y border-border">
          {rows.map(({ e, days, readiness }) => {
            const past = days < 0;
            const hasData = readiness.level !== "not-enough-data";
            return (
              <li key={e.id} className="py-3">
                <div className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-fg">{e.title}</p>
                    <p className="text-[12px] text-muted">
                      {EXAM_KIND_LABELS[e.kind]} · {new Date(e.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })} · {unitRange(e.unitIds)}
                    </p>
                  </div>
                  <span className={cn("shrink-0 text-[13px] font-medium tabular-nums", past ? "text-faint" : days <= 3 ? "text-warning" : "text-fg")}>
                    {past ? "Passed" : days === 0 ? "Today" : days === 1 ? "Tomorrow" : `${days} days`}
                  </span>
                  <Button variant="ghost" size="icon-sm" aria-label={`Remove ${e.title}`} onClick={() => removeExamDate(e.id)}>
                    <X />
                  </Button>
                </div>
                {!past && (
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-[12px]">
                    <Badge tone={!hasData ? "neutral" : readiness.level === "not-ready" ? "danger" : readiness.level === "getting-there" ? "warning" : "success"}>
                      {READINESS_LABELS[readiness.level]}
                      {hasData && <span className="tabular-nums"> {pct(readiness.score)}</span>}
                    </Badge>
                    <Link href={`/planner?exam=${e.id}`} className="text-accent-text hover:underline">
                      Plan
                    </Link>
                  </div>
                )}
                {!past && !hasData && <p className="mt-1 text-[12px] text-muted">Practice these units to see an honest readiness estimate.</p>}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function unitRange(ids: readonly string[]): string {
  const nums = ids.map((i) => Number(i.slice(1))).sort((a, b) => a - b);
  if (nums.length === 0) return "No units";
  if (nums.length === 1) return `Unit ${nums[0]}`;
  const contiguous = nums.every((n, i) => i === 0 || n === nums[i - 1]! + 1);
  return contiguous ? `Units ${nums[0]}–${nums[nums.length - 1]}` : `Units ${nums.join(", ")}`;
}

function ActivityFeed() {
  const state = useStudy();
  const now = useNow();
  const feed = useMemo(() => recentFeed(state, 8), [state]);
  return (
    <section aria-labelledby="feed-h">
      <SectionHeader title={<span id="feed-h">Recent activity</span>} />
      {feed.length === 0 ? (
        <p className="mt-2 text-[13px] text-muted">Nothing yet.</p>
      ) : (
        <ul className="mt-2 divide-y divide-border border-y border-border">
          {feed.map((f) => {
            const inner = (
              <>
                <span className="block text-[13px] text-fg">{f.title}</span>
                <span className="block truncate text-[12px] text-muted">{f.detail}</span>
              </>
            );
            return (
              <li key={f.id} className="flex items-start gap-3 py-2.5">
                <span className="w-16 shrink-0 pt-px text-[12px] text-muted">{relativeDay(f.ts, now)}</span>
                <span className="min-w-0 flex-1">
                  {f.href ? (
                    <Link href={f.href} className="block hover:underline">
                      {inner}
                    </Link>
                  ) : (
                    inner
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
