"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import { SectionHeader } from "@/components/ui/panel";
import { getSkill } from "@/lib/curriculum";
import { masteryOf, type MasteryMap } from "@/lib/mastery";
import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import { useMasteries } from "@/lib/store/hooks";
import { formatDuration, pct } from "@/lib/utils";
import type { SessionConfig } from "./config";
import type { AnswerRec, SummaryData } from "./session";

export function SessionSummary({
  config,
  answers,
  baseline,
  startedAt,
  data,
  onRestart,
  exitHref,
}: {
  config: SessionConfig;
  answers: AnswerRec[];
  baseline: MasteryMap;
  startedAt: number;
  data: SummaryData;
  onRestart: () => void;
  exitHref: string;
}) {
  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, []);
  const masteries = useMasteries();
  const correct = answers.filter((a) => a.correct).length;
  const independent = answers.filter((a) => a.correct && a.hintsUsed === 0 && !a.revealed).length;

  const misconceptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of answers) if (a.misconception && a.misconception in MISCONCEPTIONS) counts.set(a.misconception, (counts.get(a.misconception) ?? 0) + 1);
    return [...counts.entries()].sort((x, y) => y[1] - x[1]).map(([id, n]) => ({ id: id as keyof typeof MISCONCEPTIONS, n }));
  }, [answers]);

  const improved = useMemo(() => {
    // Only skills where something was actually answered correctly: a prior-smoothed estimate can tick up after wrong answers.
    const ids = [...new Set(answers.filter((a) => a.correct).map((a) => a.skillId))];
    return ids
      .map((id) => ({ id, before: masteryOf(baseline, id), after: masteryOf(masteries, id) }))
      .filter((x) => x.after.estimate - (x.before.attempts ? x.before.estimate : 0) > 0.005)
      .sort((a, b) => b.after.estimate - b.before.estimate - (a.after.estimate - a.before.estimate));
  }, [answers, baseline, masteries]);

  const rec = data.recommendation;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <PageHeader title="Session summary" description={config.title} breadcrumbs={[{ label: "Practice", href: "/practice" }, { label: "Summary" }]} />

      {answers.length === 0 ? (
        <p className="text-sm text-muted">You ended the session before answering any questions, so there is nothing to summarize.</p>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-border pb-6 sm:grid-cols-4">
            <Fig label="Accuracy" value={pct(correct / answers.length)} sub={`${correct} of ${answers.length} correct`} />
            <Fig label="Independent" value={String(independent)} sub="correct with no hints" />
            <Fig label="Time" value={formatDuration(data.finishedAt - startedAt)} sub={`${formatDuration(answers.reduce((s, a) => s + a.timeMs, 0))} on questions`} />
            <Fig label="Questions" value={String(answers.length)} sub={config.length ? `of ${config.length} planned` : "unlimited session"} />
          </dl>

          <section className="grid grid-cols-[minmax(0,1fr)] gap-3" aria-label="Skills improved">
            <SectionHeader title="Skills improved" />
            {improved.length === 0 ? (
              <p className="text-[13px] text-muted">No skill estimate moved up this time. A few more questions on the same skill usually shows progress.</p>
            ) : (
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-3">
                {improved.map((x) => (
                  <li key={x.id} className="grid grid-cols-[minmax(0,1fr)] gap-1">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="text-fg">{getSkill(x.id)?.name ?? x.id}</span>
                      <span className="tabular-nums text-muted">
                        {x.before.attempts ? pct(x.before.estimate) : "new"} to {pct(x.after.estimate)}
                      </span>
                    </div>
                    <Meter value={x.after.estimate} label={`Mastery of ${getSkill(x.id)?.name ?? x.id}`} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="grid grid-cols-[minmax(0,1fr)] gap-3" aria-label="Misconceptions seen">
            <SectionHeader title="Misconceptions seen" />
            {misconceptions.length === 0 ? (
              <p className="text-[13px] text-muted">No specific misconception was detected in your wrong answers.</p>
            ) : (
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-3">
                {misconceptions.map(({ id, n }) => (
                  <li key={id} className="grid grid-cols-[minmax(0,1fr)] gap-0.5 text-sm">
                    <span className="font-medium text-fg">
                      {MISCONCEPTIONS[id].label} <span className="font-normal tabular-nums text-muted">({n})</span>
                    </span>
                    <span className="text-[13px] text-fg-2">{MISCONCEPTIONS[id].tip}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}

      <section className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-3 border-t border-border pt-6" aria-label="Next">
        <SectionHeader title="What next" />
        {rec && (
          <p className="text-sm text-fg-2">
            <Link href={rec.href} className="font-medium text-accent-text underline-offset-2 hover:underline">
              {rec.title}
            </Link>
            <span className="text-muted"> — {rec.reason}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={onRestart}>
            Practice again
          </Button>
          <Button asChild>
            <Link href={exitHref}>Back to practice</Link>
          </Button>
          {answers.some((a) => !a.correct) && (
            <Button asChild variant="ghost">
              <Link href="/mistakes">Review mistakes</Link>
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

function Fig({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="text-[24px] font-semibold tabular-nums leading-tight text-fg">{value}</dd>
      <dd className="text-[12px] text-muted">{sub}</dd>
    </div>
  );
}
