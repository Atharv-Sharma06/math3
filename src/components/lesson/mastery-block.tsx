"use client";

import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Tex } from "@/components/math/tex";
import { QuestionCard, QuestionPrompt, SolutionSteps, type GradedInfo } from "@/components/practice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import type { LessonContent } from "@/lib/content/types";
import type { Lesson } from "@/lib/curriculum";
import { generateQuestion, getTemplate } from "@/lib/questions/registry";
import type { Difficulty, Question } from "@/lib/questions/types";
import { useStudy } from "@/lib/store/store";
import { cn, pct } from "@/lib/utils";
import { Block } from "./blocks";
import { practiceTemplateIds } from "./practice-block";
import { anchors, attemptFromGraded, recordAttemptSafe, stableSeed } from "./lesson-utils";

export const MASTERY_PASS = 0.8;

interface Outcome {
  score: number;
  correct: boolean;
  responseText: string;
}

export function buildMasteryQuestions(lesson: Lesson, content: LessonContent | undefined, round: number): Question[] {
  const own = (content?.mastery.templateIds ?? []).filter((id) => !!getTemplate(id));
  const ids = own.length ? own : practiceTemplateIds(lesson, content);
  if (!ids.length) return [];
  const count = content?.mastery.count ?? 5;
  const diffs: Difficulty[] = content?.mastery.difficulties?.length ? content.mastery.difficulties : [2, 3];
  return Array.from({ length: count }, (_, i) => generateQuestion(ids[i % ids.length]!, diffs[i % diffs.length]!, stableSeed(lesson.id, "mastery", round, i)));
}

export function MasteryBlock({ lesson, content }: { lesson: Lesson; content: LessonContent | undefined }) {
  const best = useStudy((s) => s.lessons[lesson.id]?.masteryBest);
  const hydrated = useStudy((s) => s.hydrated);
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<"intro" | "running" | "done">("intro");
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<Record<number, Outcome>>({});

  const questions = useMemo(() => buildMasteryQuestions(lesson, content, round), [lesson, content, round]);
  const total = questions.length;

  const start = () => {
    setOutcomes({});
    setIndex(0);
    setPhase("running");
  };
  const retake = () => {
    setRound((r) => r + 1);
    start();
  };

  const finish = useCallback(
    (all: Record<number, Outcome>) => {
      const score = total ? Object.values(all).reduce((s, o) => s + o.score, 0) / total : 0;
      const s = useStudy.getState();
      if (s.hydrated) s.recordLessonMastery(lesson.id, score);
      else void s.hydrate().then(() => useStudy.getState().recordLessonMastery(lesson.id, score));
      setPhase("done");
    },
    [lesson.id, total],
  );

  const onGraded = useCallback(
    (i: number, q: Question) => (info: GradedInfo) => {
      if (!info.first) return;
      recordAttemptSafe(attemptFromGraded("mastery", lesson.id, q, info));
      setOutcomes((o) => ({ ...o, [i]: { score: info.result.score, correct: info.result.correct, responseText: info.responseText } }));
    },
    [lesson.id],
  );

  const next = () => {
    if (index + 1 >= total) finish(outcomes);
    else setIndex(index + 1);
  };

  const score = total ? Object.values(outcomes).reduce((s, o) => s + o.score, 0) / total : 0;
  const correctCount = Object.values(outcomes).filter((o) => o.correct).length;

  return (
    <Block
      id={anchors.mastery}
      title="Mastery check"
      description={`${total || 5} questions, one at a time, with no hints or solutions until you finish. Score ${pct(MASTERY_PASS)} or more to complete the lesson.`}
    >
      {total === 0 && <p className="text-[14px] text-muted">No generated questions are available for this lesson yet.</p>}

      {total > 0 && phase === "intro" && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-lg border border-border bg-surface px-4 py-4">
          <div className="min-w-0 flex-1 basis-56">
            <p className="text-[15px] font-medium text-fg">Ready to check yourself?</p>
            <p className="mt-0.5 text-[13px] text-muted" aria-live="polite">
              {!hydrated ? "Loading your progress" : best === undefined ? "You have not taken this check yet." : `Your best score so far: ${pct(best)}.`}
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={start}>
            {best === undefined ? "Start mastery check" : "Take it again"} <ArrowRight />
          </Button>
        </div>
      )}

      {total > 0 && phase === "running" && questions[index] && (
        <div className="rounded-lg border border-border bg-surface px-4 py-4 sm:px-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-[13px] font-medium tabular-nums text-fg-2">
              Question {index + 1} of {total}
            </span>
            <Meter value={index / total} className="flex-1" label="Mastery check progress" />
          </div>
          <QuestionCard
            question={questions[index]!}
            mode="practice"
            assessment
            onGraded={onGraded(index, questions[index]!)}
            onNext={next}
            nextLabel={index + 1 >= total ? "See results" : "Next question"}
          />
        </div>
      )}

      {total > 0 && phase === "done" && (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
          <div className="rounded-lg border border-border bg-surface px-4 py-4 sm:px-5" role="status">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[13px] text-muted">Your score</p>
                <p className="text-[34px] font-semibold leading-none tracking-tight tabular-nums text-fg">{pct(score)}</p>
                <p className="mt-1.5 text-[13px] tabular-nums text-muted">
                  {correctCount} of {total} correct
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                {score >= MASTERY_PASS ? <Badge tone="success"><Check aria-hidden /> Lesson completed</Badge> : <Badge tone="warning">Below {pct(MASTERY_PASS)}</Badge>}
                <Button onClick={retake}>
                  <RotateCcw /> Retake with new questions
                </Button>
              </div>
            </div>
            <p className="mt-3 text-[14px] text-fg-2">
              {score >= MASTERY_PASS
                ? "Nice work. Review anything you missed below, then move on or keep practicing."
                : "Read the solutions below for the ones you missed, then retake. The questions change each time."}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-[15px] font-semibold text-fg">Review</h3>
            <ol className="grid grid-cols-[minmax(0,1fr)] gap-4">
              {questions.map((q, i) => {
                const o = outcomes[i];
                return (
                  <li key={q.id} className="rounded-lg border border-border bg-surface px-4 py-4 sm:px-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="text-[13px] font-medium tabular-nums text-muted">Question {i + 1}</span>
                      {o?.correct ? (
                        <Badge tone="success">
                          <Check aria-hidden /> Correct
                        </Badge>
                      ) : (
                        <Badge tone="danger">
                          <X aria-hidden /> {o ? "Missed" : "Not answered"}
                        </Badge>
                      )}
                    </div>
                    <QuestionPrompt q={q} size="md" />
                    <dl className={cn("mt-3 grid grid-cols-[minmax(0,1fr)] gap-1 text-[14px]")}>
                      {o && (
                        <div className="flex flex-wrap gap-x-2">
                          <dt className="text-muted">Your answer:</dt>
                          <dd className="min-w-0 break-words text-fg-2">{o.responseText || "(blank)"}</dd>
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-x-2">
                        <dt className="text-muted">Correct answer:</dt>
                        <dd className="min-w-0 overflow-x-auto">
                          <Tex>{q.answerDisplay}</Tex>
                        </dd>
                      </div>
                    </dl>
                    <details className="group mt-3">
                      <summary className="inline-flex h-9 cursor-pointer items-center rounded-md px-1 text-[14px] font-medium text-accent-text hover:underline">Step-by-step solution</summary>
                      <div className="mt-2 rounded-md border border-border bg-bg p-3">
                        <SolutionSteps steps={q.solution} initial={q.solution.length} answerDisplay={q.answerDisplay} />
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </Block>
  );
}

