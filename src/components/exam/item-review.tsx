"use client";

import { Check, ChevronDown, Flag, Minus, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Tex } from "@/components/math/tex";
import { Badge } from "@/components/ui/badge";
import { FeedbackBanner, QuestionPrompt, SolutionSteps } from "@/components/practice";
import { getSkill } from "@/lib/curriculum";
import { formatDuration, responseToText, type ExamSession } from "@/lib/exams";
import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import { generateQuestion } from "@/lib/questions/registry";
import { gradeResponse } from "@/lib/questions/validate/validate";
import { cn } from "@/lib/utils";

/** One reviewed item: collapsed row, expands to the full question, answers and solution. */
export function ItemReview({ session, index, defaultOpen = false }: { session: ExamSession; index: number; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const item = session.items[index]!;
  const res = session.result?.items[index];
  const response = session.responses[index];
  const answered = !!res?.answered;
  const correct = !!res?.correct;
  const skill = getSkill(item.skillId);
  const panelId = `review-${session.id}-${index}`;

  return (
    <li className="rounded-lg border border-border bg-surface">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-12 w-full items-center gap-3 px-4 py-2.5 text-left"
      >
        <span
          className={cn(
            "flex size-6 shrink-0 items-center justify-center rounded-full",
            correct ? "bg-success-soft text-success" : answered ? "bg-danger-soft text-danger" : "bg-surface-3 text-muted",
          )}
          aria-hidden
        >
          {correct ? <Check className="size-3.5" /> : answered ? <X className="size-3.5" /> : <Minus className="size-3.5" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-fg">
            <span className="tabular-nums">{index + 1}.</span> {skill?.name ?? item.skillId}
          </span>
          <span className="block text-[12.5px] text-muted">
            {correct ? "Correct" : answered ? (res && res.score > 0 ? `Partial credit (${Math.round(res.score * 100)}%)` : "Incorrect") : "Not answered"} ·{" "}
            <span className="tabular-nums">{formatDuration(res?.timeMs ?? 0)}</span>
          </span>
        </span>
        {response?.flagged && (
          <Badge tone="warning">
            <Flag aria-hidden /> Flagged
          </Badge>
        )}
        <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <div id={panelId} className="border-t border-border px-4 py-4">
          <ItemDetail session={session} index={index} />
        </div>
      )}
    </li>
  );
}

function ItemDetail({ session, index }: { session: ExamSession; index: number }) {
  const item = session.items[index]!;
  const q = useMemo(() => generateQuestion(item.templateId, item.difficulty, item.seed), [item.templateId, item.difficulty, item.seed]);
  const resp = session.responses[index]?.response ?? null;
  const graded = useMemo(() => (resp ? gradeResponse(q, resp) : null), [q, resp]);
  const result = session.result?.items[index];
  const mis = result?.misconception ? MISCONCEPTIONS[result.misconception] : undefined;
  return (
    <div className="grid gap-4">
      <QuestionPrompt q={q} size="md" />
      <dl className="grid gap-2 text-[14px] sm:grid-cols-2">
        <div className="rounded-md border border-border bg-surface-2/60 px-3 py-2">
          <dt className="text-[12.5px] text-muted">Your answer</dt>
          <dd className="mt-0.5 break-words text-fg">{result?.answered && resp ? responseToText(q, resp) : "No answer"}</dd>
        </div>
        <div className="rounded-md border border-border bg-surface-2/60 px-3 py-2">
          <dt className="text-[12.5px] text-muted">Correct answer</dt>
          <dd className="mt-0.5 text-fg">
            <Tex>{q.answerDisplay}</Tex>
          </dd>
        </div>
      </dl>
      {graded ? (
        <FeedbackBanner result={graded} answerDisplay={q.answerDisplay} showAnswer={!graded.correct} />
      ) : (
        <p className="rounded-md border border-border bg-surface-2/60 px-3 py-2 text-[14px] text-fg-2">You left this question blank.</p>
      )}
      {mis && !graded?.misconception && (
        <p className="text-[13.5px] text-fg-2">
          <Badge tone="danger" className="mr-1.5">
            {mis.label}
          </Badge>
          {mis.tip}
        </p>
      )}
      <section aria-label="Solution" className="rounded-lg border border-border bg-bg p-4">
        <h4 className="mb-3 text-[13px] font-semibold text-fg">Full solution</h4>
        <SolutionSteps steps={q.solution} initial={q.solution.length} answerDisplay={q.answerDisplay} />
      </section>
    </div>
  );
}
