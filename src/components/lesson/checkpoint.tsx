"use client";

import { CircleCheck, CircleHelp } from "lucide-react";
import { useCallback, useEffect } from "react";
import { QuestionCard, type GradedInfo } from "@/components/practice";
import { Badge } from "@/components/ui/badge";
import type { Response, ValidationResult } from "@/lib/questions/types";
import type { Question } from "@/lib/questions/types";
import { useStudy } from "@/lib/store/store";
import type { Checkpoint } from "@/lib/content/types";
import { anchors, attemptFromGraded, recordAttemptSafe } from "./lesson-utils";

export interface CheckpointReport {
  checkpointId: string;
  question: Question;
  hintsShown: number;
  attempts: { response: Response; result: ValidationResult }[];
}

/** Reports live hint count up to the workspace (tutor + hint context). */
function Probe({ onHints, hintsUsed }: { onHints: (n: number) => void; hintsUsed: number }) {
  useEffect(() => {
    onHints(hintsUsed);
  }, [onHints, hintsUsed]);
  return null;
}

export function CheckpointBlock({
  lessonId,
  checkpoint,
  question,
  index,
  onActivate,
  onGraded,
  onHints,
}: {
  lessonId: string;
  checkpoint: Checkpoint;
  question: Question;
  index: number;
  onActivate: (checkpointId: string) => void;
  onGraded: (checkpointId: string, response: Response, result: ValidationResult) => void;
  onHints: (checkpointId: string, hintsShown: number) => void;
}) {
  const passed = useStudy((s) => !!s.lessons[lessonId]?.checkpointsPassed.includes(checkpoint.id));
  const markCheckpoint = useStudy((s) => s.markCheckpoint);

  const handleGraded = useCallback(
    (info: GradedInfo) => {
      // Only the first graded submission counts as an attempt; retries are practice, not evidence.
      if (info.first) recordAttemptSafe(attemptFromGraded("lesson-check", lessonId, question, info));
      if (info.result.correct) {
        const s = useStudy.getState();
        if (s.hydrated) markCheckpoint(lessonId, checkpoint.id);
        else void s.hydrate().then(() => useStudy.getState().markCheckpoint(lessonId, checkpoint.id));
      }
      onGraded(checkpoint.id, info.response, info.result);
    },
    [lessonId, question, checkpoint.id, markCheckpoint, onGraded],
  );

  const id = anchors.checkpoint(checkpoint.id);
  const hintsCb = useCallback((n: number) => onHints(checkpoint.id, n), [onHints, checkpoint.id]);

  return (
    <section
      id={id}
      data-toc
      aria-labelledby={`${id}-h`}
      onFocusCapture={() => onActivate(checkpoint.id)}
      onPointerDownCapture={() => onActivate(checkpoint.id)}
      className="scroll-mt-28 rounded-lg border border-border-strong bg-surface-2/50 px-4 py-4 sm:px-5"
    >
      <div className="mb-3 flex items-center gap-2">
        <CircleHelp className="size-4 text-accent-text" aria-hidden />
        <h3 id={`${id}-h`} className="text-[15px] font-semibold text-fg">
          Check your understanding {index + 1}
        </h3>
        {passed && (
          <Badge tone="success" className="ml-auto">
            <CircleCheck aria-hidden /> Answered correctly
          </Badge>
        )}
      </div>
      <QuestionCard
        question={question}
        mode="check"
        onGraded={handleGraded}
        renderExtras={({ hintsUsed }) => <Probe onHints={hintsCb} hintsUsed={hintsUsed} />}
      />
    </section>
  );
}
