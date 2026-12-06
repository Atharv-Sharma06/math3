"use client";

/**
 * The interactive problem surface used by practice, lesson checkpoints, the
 * mistake notebook and post-exam review. Exams use QuestionPrompt +
 * AnswerInput directly (no feedback until submission).
 */
import { AlertTriangle, ArrowRight, Check, ChevronDown, Lightbulb, ListOrdered, RotateCcw, Star, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Question, QuestionBody, Response, SolutionStep, ValidationResult } from "@/lib/questions/types";
import { gradeResponse } from "@/lib/questions/validate/validate";
import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { Diagram } from "@/components/viz/diagram/diagram";
import { attemptPoints } from "@/lib/gamify/points";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import { AnswerInput, emptyResponse, hasResponse, serializeResponse } from "./answer-input";

export type QuestionLike = Pick<QuestionBody, "prompt" | "diagram" | "answer" | "answerDisplay" | "hints" | "solution" | "distractors" | "inputHint"> &
  Partial<Pick<Question, "id" | "title" | "difficulty" | "calculator" | "skillId" | "templateId">>;

export interface GradedInfo {
  result: ValidationResult;
  response: Response;
  responseText: string;
  hintsUsed: number;
  revealed: boolean;
  timeMs: number;
  /** First graded submission for this question instance. */
  first: boolean;
}

/**
 * Plot questions draw their graph's guides (asymptotes, given curves) on the
 * interactive grid, so the prompt shouldn't repeat the same graph above it.
 */
export function plotGuide(q: Pick<QuestionLike, "answer" | "diagram">): QuestionLike["diagram"] | undefined {
  return q.answer.kind === "plot" && q.diagram?.type === "graph" ? q.diagram : undefined;
}

/** Prompt + optional diagram, typeset for reading. */
export function QuestionPrompt({ q, size = "lg" }: { q: Pick<QuestionLike, "prompt" | "diagram">; size?: "lg" | "md" }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <div className={cn("math-stage font-serif text-fg", size === "lg" ? "text-[19px] leading-[1.6]" : "text-[17px] leading-[1.6]")}>
        <MathText>{q.prompt}</MathText>
      </div>
      {q.diagram && <Diagram diagram={q.diagram} />}
    </div>
  );
}

export function HintList({ hints, shown }: { hints: string[]; shown: number }) {
  if (shown === 0) return null;
  return (
    <ol className="grid grid-cols-[minmax(0,1fr)] gap-2" aria-live="polite">
      {hints.slice(0, shown).map((h, i) => (
        <li key={i} className="flex gap-2.5 rounded-md border border-border bg-surface-2/60 px-3 py-2">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
          <div className="min-w-0 font-serif text-[16px] leading-relaxed">
            <span className="sr-only">Hint {i + 1}: </span>
            <MathText>{h}</MathText>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Step-by-step solution with progressive reveal. */
export function SolutionSteps({ steps, initial = 1, answerDisplay }: { steps: SolutionStep[]; initial?: number; answerDisplay?: string }) {
  const [shown, setShown] = useState(Math.min(initial, steps.length));
  const done = shown >= steps.length;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-3">
        {steps.slice(0, shown).map((s, i) => (
          <li key={i} className="grid grid-cols-[24px_minmax(0,1fr)] gap-3">
            <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-surface-3 text-[12px] font-semibold text-fg-2">{i + 1}</span>
            <div className="min-w-0 font-serif text-[16px] leading-relaxed">
              <MathText>{s.text}</MathText>
              {s.math && (
                <div className="mt-1.5 overflow-x-auto">
                  <Tex display>{s.math}</Tex>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
      {done && answerDisplay && (
        <div className="flex flex-wrap items-center gap-2 rounded-md border border-success/40 bg-success-soft px-3 py-2">
          <span className="text-[13px] font-medium text-success">Answer</span>
          <Tex>{answerDisplay}</Tex>
        </div>
      )}
      {!done && (
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setShown((n) => n + 1)}>
            Show next step
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setShown(steps.length)}>
            Show all steps
          </Button>
        </div>
      )}
    </div>
  );
}

export function FeedbackBanner({ result, answerDisplay, showAnswer, points }: { result: ValidationResult; answerDisplay: string; showAnswer: boolean; points?: number }) {
  const mis = result.misconception ? MISCONCEPTIONS[result.misconception] : undefined;
  if (result.correct) {
    return (
      <div role="status" className="flex items-start gap-2.5 rounded-md border border-success/40 bg-success-soft px-3 py-2.5">
        <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
        <div className="text-[14px]">
          <p className="font-bold text-success">
            Correct
            {points !== undefined && points > 0 && (
              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 align-middle text-[12px] font-bold tabular-nums text-fg">
                <Star className="size-3 fill-gold text-gold" aria-hidden />+{points} points
              </span>
            )}
          </p>
          {result.interpreted && (
            <p className="mt-0.5 text-muted">
              Your answer: <Tex>{result.interpreted}</Tex>
            </p>
          )}
        </div>
      </div>
    );
  }
  if (result.formIssue) {
    return (
      <div role="status" className="flex items-start gap-2.5 rounded-md border border-warning/40 bg-warning-soft px-3 py-2.5">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
        <div className="text-[14px]">
          <p className="font-medium text-warning">Equivalent, but not in the required form</p>
          <p className="mt-0.5 text-fg-2">
            <MathText inline>{result.formIssue}</MathText>
          </p>
          {showAnswer && (
            <p className="mt-1 text-fg-2">
              Expected: <Tex>{answerDisplay}</Tex>
            </p>
          )}
        </div>
      </div>
    );
  }
  return (
    <div role="status" className="flex items-start gap-2.5 rounded-md border border-danger/40 bg-danger-soft px-3 py-2.5">
      <X className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
      <div className="min-w-0 text-[14px]">
        <p className="font-medium text-danger">Not quite</p>
        {result.feedback && (
          <div className="mt-0.5 text-fg-2">
            <MathText>{result.feedback}</MathText>
          </div>
        )}
        {mis && (
          <p className="mt-1 text-fg-2">
            <Badge tone="danger" className="mr-1.5">
              {mis.label}
            </Badge>
            {mis.tip}
          </p>
        )}
        {showAnswer && (
          <p className="mt-1.5 text-fg-2">
            Correct answer: <Tex>{answerDisplay}</Tex>
          </p>
        )}
      </div>
    </div>
  );
}

export interface QuestionCardProps {
  question: QuestionLike;
  /** practice = full surface; check = compact lesson checkpoint. */
  mode?: "practice" | "check";
  onGraded?: (info: GradedInfo) => void;
  onNext?: () => void;
  nextLabel?: string;
  /** Enable page-level keyboard shortcuts (Enter, H, S, N). Only one card per page. */
  shortcuts?: boolean;
  /** Extra content shown under the card (e.g. tutor), receives live state. */
  renderExtras?: (s: { response: Response; result: ValidationResult | null; hintsUsed: number; revealed: boolean }) => ReactNode;
  /** Header row content (skill, difficulty …). */
  header?: ReactNode;
  autoFocus?: boolean;
  className?: string;
  /** Hide hints/solution controls (e.g. diagnostic). */
  assessment?: boolean;
}

/** Keyed wrapper: a new question instance gets completely fresh state. */
export function QuestionCard(props: QuestionCardProps) {
  const key = props.question.id ?? props.question.prompt;
  return <QuestionCardInner key={key} {...props} />;
}

function QuestionCardInner({
  question: q,
  mode = "practice",
  onGraded,
  onNext,
  nextLabel = "Next question",
  shortcuts = false,
  renderExtras,
  header,
  autoFocus,
  className,
  assessment = false,
}: QuestionCardProps) {
  const mathEditor = useStudy((s) => s.settings.mathEditor);
  const [response, setResponse] = useState<Response>(() => emptyResponse(q.answer));
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [graded, setGraded] = useState(false);
  const startRef = useRef<number>(0);
  useEffect(() => {
    startRef.current = Date.now();
  }, []);

  const canSubmit = hasResponse(response) && (!result || (!result.correct && mode === "check"));
  const submit = useCallback(() => {
    if (!hasResponse(response)) {
      setParseError("Enter an answer first.");
      return;
    }
    if (result && (result.correct || mode === "practice")) return;
    const r = gradeResponse({ answer: q.answer, distractors: q.distractors }, response);
    if (r.parseError) {
      setParseError(r.parseError);
      return;
    }
    setParseError(null);
    setResult(r);
    const first = !graded;
    setGraded(true);
    onGraded?.({
      result: r,
      response,
      responseText: serializeResponse(response, q.answer),
      hintsUsed,
      revealed,
      timeMs: Date.now() - startRef.current,
      first,
    });
  }, [response, result, mode, q.answer, q.distractors, graded, onGraded, hintsUsed, revealed]);

  const showHint = useCallback(() => setHintsUsed((n) => Math.min(q.hints.length, n + 1)), [q.hints.length]);
  const toggleSolution = useCallback(() => {
    setShowSolution((v) => !v);
    if (!result) setRevealed(true);
  }, [result]);

  const retry = () => {
    setResult(null);
    setResponse(emptyResponse(q.answer));
  };

  useEffect(() => {
    if (!shortcuts) return;
    const h = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable || t.tagName === "MATH-FIELD");
      if (e.key === "Enter" && !typing) {
        if (result && (result.correct || mode === "practice") && onNext) {
          e.preventDefault();
          onNext();
        } else if (hasResponse(response)) {
          e.preventDefault();
          submit();
        }
        return;
      }
      if (typing) return;
      if (e.key.toLowerCase() === "h" && !assessment) {
        e.preventDefault();
        showHint();
      } else if (e.key.toLowerCase() === "s" && !assessment) {
        e.preventDefault();
        toggleSolution();
      } else if (e.key.toLowerCase() === "n" && onNext) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [shortcuts, result, mode, onNext, response, submit, showHint, toggleSolution, assessment]);

  const finished = !!result && (result.correct || mode === "practice");
  const solutionAvailable = q.solution.length > 0;
  const hintsLeft = q.hints.length - hintsUsed;

  const extras = useMemo(
    () => renderExtras?.({ response, result, hintsUsed, revealed }),
    [renderExtras, response, result, hintsUsed, revealed],
  );

  return (
    <div className={cn("grid gap-5", className)}>
      {header}
      <QuestionPrompt q={plotGuide(q) ? { prompt: q.prompt } : q} size={mode === "check" ? "md" : "lg"} />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
        <AnswerInput
          spec={q.answer}
          value={response}
          onChange={(r) => {
            setResponse(r);
            if (parseError) setParseError(null);
          }}
          onSubmit={submit}
          disabled={finished}
          result={result}
          revealCorrect={finished}
          inputHint={q.inputHint}
          autoFocus={autoFocus}
          mathEditor={mathEditor}
          shortcuts={shortcuts}
          guide={plotGuide(q)}
        />
        {parseError && (
          <p role="alert" className="text-[13px] text-warning">
            {parseError}
          </p>
        )}
      </div>

      {result && (
        <FeedbackBanner
          result={result}
          answerDisplay={q.answerDisplay}
          showAnswer={finished && !result.correct}
          points={result.correct && q.difficulty && !assessment ? attemptPoints({ difficulty: q.difficulty, correct: true, score: 1, hintsUsed, revealed }) : undefined}
        />
      )}

      <div className="flex flex-wrap items-center gap-2">
        {!finished && (
          <Button variant="primary" onClick={submit} disabled={!canSubmit && !hasResponse(response)}>
            Check answer {shortcuts && <Kbd className="ml-1 border-white/20 bg-white/10 text-accent-fg">↵</Kbd>}
          </Button>
        )}
        {result && !result.correct && mode === "check" && (
          <Button onClick={retry}>
            <RotateCcw /> Try again
          </Button>
        )}
        {finished && onNext && (
          <Button variant="primary" onClick={onNext} autoFocus>
            {nextLabel} <ArrowRight />
          </Button>
        )}
        {!assessment && q.hints.length > 0 && !finished && (
          <Button variant="ghost" onClick={showHint} disabled={hintsLeft === 0}>
            <Lightbulb /> {hintsUsed === 0 ? "Hint" : hintsLeft > 0 ? `Next hint (${hintsUsed}/${q.hints.length})` : "No more hints"}
            {shortcuts && <Kbd className="ml-1">H</Kbd>}
          </Button>
        )}
        {!assessment && solutionAvailable && (
          <Button variant="ghost" onClick={toggleSolution} aria-expanded={showSolution}>
            <ListOrdered /> {showSolution ? "Hide solution" : finished ? "Step-by-step solution" : "Show solution"}
            <ChevronDown className={cn("transition-transform", showSolution && "rotate-180")} />
            {shortcuts && <Kbd className="ml-1">S</Kbd>}
          </Button>
        )}
        {revealed && !result && <span className="text-[12px] text-muted">Viewing the solution first means this one won&apos;t count as independent.</span>}
      </div>

      {!finished && <HintList hints={q.hints} shown={hintsUsed} />}
      {finished && hintsUsed > 0 && <HintList hints={q.hints} shown={hintsUsed} />}

      {showSolution && (
        <section aria-label="Solution" className="rounded-lg border border-border bg-surface p-4">
          <SolutionSteps key={finished ? "all" : "stepwise"} steps={q.solution} initial={finished ? q.solution.length : 1} answerDisplay={q.answerDisplay} />
        </section>
      )}
      {extras}
    </div>
  );
}
