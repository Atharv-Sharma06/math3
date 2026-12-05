"use client";

/**
 * Contextual tutor for one question. Deterministic by default; uses the AI
 * route only when the student enabled it and consented (askTutor decides).
 * Every action is a button, replies are short RichText paragraphs, and each
 * reply ends with one Socratic question. Before the first attempt the actions
 * that walk through the solution or a mistake are unavailable, so the final
 * answer is never shown first.
 */
import { Bot, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { masteryOf } from "@/lib/mastery";
import type { Lesson } from "@/lib/curriculum/types";
import type { Question } from "@/lib/questions/types";
import { useStudy } from "@/lib/store/store";
import { useMasteries } from "@/lib/store/hooks";
import { askTutor, TUTOR_ACTION_LABELS, TUTOR_ACTIONS, type TutorAction, type TutorAttempt, type TutorReply } from "@/lib/tutor";
import { cn } from "@/lib/utils";

export type GeneratedQuestionRef = NonNullable<TutorReply["generated"]>;

export interface TutorPanelProps {
  question: Question;
  attempts: TutorAttempt[];
  hintsShown: number;
  lesson?: Pick<Lesson, "id" | "title" | "summary" | "objectives" | "topics">;
  onLoadQuestion?: (generated: GeneratedQuestionRef) => void;
  className?: string;
}

/** Actions that reveal solution steps or analyse a mistake need an attempt first. */
const NEEDS_ATTEMPT: ReadonlySet<TutorAction> = new Set<TutorAction>(["explain-differently", "explain-mistake"]);

type Turn =
  | { id: number; role: "student"; text: string }
  | { id: number; role: "tutor"; reply: TutorReply; action: TutorAction }
  | { id: number; role: "error"; text: string };

export function TutorPanel(props: TutorPanelProps) {
  // A new question starts a fresh conversation.
  return <TutorPanelInner key={props.question.id} {...props} />;
}

function TutorPanelInner({ question, attempts, hintsShown, lesson, onLoadQuestion, className }: TutorPanelProps) {
  const hydrated = useStudy((s) => s.hydrated);
  const tutorSettings = useStudy((s) => s.settings.tutor);
  const masteries = useMasteries();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState<TutorAction | null>(null);
  const counters = useRef({ id: 0, hints: 0, steps: 0, variant: 0 });

  const usingAi = tutorSettings.aiEnabled && tutorSettings.consent;
  const attempted = attempts.length > 0;
  const skillMastery = hydrated ? masteryOf(masteries, question.skillId).estimate : undefined;

  const ask = useCallback(
    async (action: TutorAction) => {
      if (pending) return;
      const c = counters.current;
      setPending(action);
      setTurns((t) => [...t, { id: ++c.id, role: "student", text: TUTOR_ACTION_LABELS[action] }]);
      try {
        const reply = await askTutor({
          action,
          settings: { tutor: tutorSettings },
          ctx: {
            question,
            attempts,
            hintsShown: Math.max(hintsShown, c.hints),
            stepsShown: c.steps,
            variant: c.variant,
            lesson,
            mastery: skillMastery != null && skillMastery > 0 ? { skill: skillMastery } : undefined,
          },
        });
        if (action === "hint" && reply.hintIndex != null) c.hints = Math.max(c.hints, reply.hintIndex + 1);
        if (reply.stepsShown != null) c.steps = reply.stepsShown;
        if (action === "simpler-example" || action === "similar-question") c.variant += 1;
        setTurns((t) => [...t, { id: ++c.id, role: "tutor", reply, action }]);
      } catch {
        setTurns((t) => [...t, { id: ++c.id, role: "error", text: "The tutor could not answer just now. Try again, or use the hints under the question." }]);
      } finally {
        setPending(null);
      }
    },
    [pending, tutorSettings, question, attempts, hintsShown, lesson, skillMastery],
  );

  const visible = useMemo(() => turns.slice(-8), [turns]);
  const scroller = useRef<HTMLDivElement>(null);
  // Keep the newest reply in view inside the capped conversation area.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, pending]);
  const lastTutor = [...turns].reverse().find((t): t is Extract<Turn, { role: "tutor" }> => t.role === "tutor");

  return (
    <section aria-label="Tutor" className={cn("grid gap-3", className)}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-fg">
          <Bot className="size-4 text-muted" aria-hidden /> Tutor
        </h3>
        <Badge tone={usingAi ? "accent" : "neutral"}>{usingAi ? "AI tutor" : "Built-in tutor"}</Badge>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Ask the tutor">
        {TUTOR_ACTIONS.map((a) => {
          const locked = NEEDS_ATTEMPT.has(a) && !attempted;
          return (
            <Button
              key={a}
              size="sm"
              variant="secondary"
              className="h-8 max-w-full"
              disabled={!!pending || locked}
              onClick={() => void ask(a)}
              title={locked ? "Enter and check an answer first" : undefined}
            >
              {pending === a && <Loader2 className="animate-spin" aria-hidden />}
              {TUTOR_ACTION_LABELS[a]}
            </Button>
          );
        })}
      </div>
      {!attempted && <p className="text-[12px] text-muted">Step-by-step help and mistake analysis unlock after you check an answer.</p>}

      <div ref={scroller} className="max-h-80 overflow-y-auto pr-1" aria-live="polite" aria-busy={!!pending}>
        {visible.length === 0 && !pending && (
          <p className="text-[13px] text-muted">Ask for a hint, a different explanation or a simpler example. I will guide you without giving the answer away.</p>
        )}
        <ol className="grid grid-cols-[minmax(0,1fr)] gap-2.5">
          {visible.map((t) => (
            <li key={t.id}>
              {t.role === "student" && (
                <p className="ml-auto w-fit max-w-full rounded-md bg-accent-soft px-2.5 py-1.5 text-[13px] text-accent-text">{t.text}</p>
              )}
              {t.role === "error" && (
                <p role="alert" className="rounded-md border border-danger/40 bg-danger-soft px-2.5 py-2 text-[13px] text-danger">
                  {t.text}
                </p>
              )}
              {t.role === "tutor" && (
                <TutorBubble turn={t} isLast={lastTutor?.id === t.id} onLoadQuestion={onLoadQuestion} />
              )}
            </li>
          ))}
          {pending && (
            <li className="flex items-center gap-2 text-[13px] text-muted" role="status">
              <Loader2 className="size-3.5 animate-spin" aria-hidden /> Thinking
            </li>
          )}
        </ol>
      </div>
    </section>
  );
}

function TutorBubble({
  turn,
  isLast,
  onLoadQuestion,
}: {
  turn: Extract<Turn, { role: "tutor" }>;
  isLast: boolean;
  onLoadQuestion?: (g: GeneratedQuestionRef) => void;
}) {
  const { reply } = turn;
  const gen = reply.generated;
  const href = gen ? `/practice?template=${encodeURIComponent(gen.templateId)}&difficulty=${gen.difficulty}` : null;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2 rounded-md border border-border bg-surface-2/50 px-3 py-2.5">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2 font-serif text-[15px] leading-relaxed text-fg [&_p]:m-0">
        {reply.messages.map((m, i) => (
          <MathText key={i}>{m}</MathText>
        ))}
      </div>
      {reply.followUp && (
        <div className="flex gap-2 border-t border-border pt-2 text-[14px] text-fg-2">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-accent-text" aria-hidden />
          <div className="min-w-0 font-serif italic">
            <MathText>{reply.followUp}</MathText>
          </div>
        </div>
      )}
      {gen && isLast && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {onLoadQuestion ? (
            <Button size="sm" variant="primary" onClick={() => onLoadQuestion(gen)}>
              {turn.action === "simpler-example" ? "Try the warm-up question" : "Load this question"}
            </Button>
          ) : (
            href && (
              <Button size="sm" variant="primary" asChild>
                <Link href={href}>Practice this in a new session</Link>
              </Button>
            )
          )}
        </div>
      )}
      <p className="text-[11px] text-faint">{reply.source === "ai" ? "AI tutor" : "Built-in tutor"}</p>
    </div>
  );
}
