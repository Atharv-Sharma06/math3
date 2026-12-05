"use client";

import { ArrowRight, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { QuestionCard, type GradedInfo } from "@/components/practice";
import { Button } from "@/components/ui/button";
import type { LessonContent } from "@/lib/content/types";
import type { Lesson } from "@/lib/curriculum";
import { generateQuestion, getTemplate, templatesForSkills } from "@/lib/questions/registry";
import type { Difficulty, Question } from "@/lib/questions/types";
import { Block } from "./blocks";
import { anchors, attemptFromGraded, recordAttemptSafe, stableSeed } from "./lesson-utils";

const QUICK_DIFFICULTIES: Difficulty[] = [2, 2, 3];

/** Template ids usable for practice: the lesson's own list, else any template for its skills. */
export function practiceTemplateIds(lesson: Lesson, content: LessonContent | undefined): string[] {
  const own = (content?.practice.templateIds ?? []).filter((id) => !!getTemplate(id));
  if (own.length) return own;
  return templatesForSkills(lesson.skillIds).map((t) => t.id);
}

export function PracticeBlock({ lesson, content }: { lesson: Lesson; content: LessonContent | undefined }) {
  const ids = useMemo(() => practiceTemplateIds(lesson, content), [lesson, content]);
  const [round, setRound] = useState(0);

  const questions = useMemo<Question[]>(() => {
    if (!ids.length) return [];
    return QUICK_DIFFICULTIES.map((d, i) => generateQuestion(ids[i % ids.length]!, d, stableSeed(lesson.id, "quick", round, i)));
  }, [ids, lesson.id, round]);

  const onGraded = useCallback(
    (q: Question) => (info: GradedInfo) => {
      if (info.first) recordAttemptSafe(attemptFromGraded("practice", lesson.id, q, info));
    },
    [lesson.id],
  );

  return (
    <Block
      id={anchors.practice}
      title="Independent practice"
      description="Three quick questions here, or open the full practice session for this lesson with adaptive difficulty."
    >
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Button asChild variant="primary" size="lg">
          <Link href={`/practice?lesson=${encodeURIComponent(lesson.id)}`}>
            Start practice session <ArrowRight />
          </Link>
        </Button>
        {questions.length > 0 && (
          <Button variant="secondary" size="lg" onClick={() => setRound((r) => r + 1)}>
            <RefreshCw /> New quick questions
          </Button>
        )}
      </div>
      {questions.length === 0 ? (
        <p className="text-[14px] text-muted">There are no generated questions for this lesson yet. The practice session draws on the lesson&apos;s skills.</p>
      ) : (
        <ol className="grid grid-cols-[minmax(0,1fr)] gap-5">
          {questions.map((q, i) => (
            <li key={q.id} className="rounded-lg border border-border bg-surface px-4 py-4 sm:px-5">
              <p className="mb-3 text-[13px] font-medium text-muted">Quick question {i + 1} of {questions.length}</p>
              <QuestionCard question={q} mode="practice" onGraded={onGraded(q)} />
            </li>
          ))}
        </ol>
      )}
    </Block>
  );
}
