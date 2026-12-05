"use client";

/**
 * The focused exam runner, shared by exams and the diagnostic. No hints,
 * solutions, tutor or feedback are shown while a session is in progress.
 */
import { AlertTriangle, Calculator, ChevronLeft, ChevronRight, Flag, LayoutGrid, LogOut, Timer } from "lucide-react";
import { useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { useFocusMode } from "@/components/shell/focus-mode";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { AnswerInput, QuestionPrompt, emptyResponse, hasResponse, plotGuide } from "@/components/practice";
import { generateQuestion } from "@/lib/questions/registry";
import type { Response } from "@/lib/questions/types";
import type { ExamSession } from "@/lib/exams";
import { useStudy } from "@/lib/store/store";
import { cn } from "@/lib/utils";
import { ConfirmDialog, UnofficialNote } from "./common";
import { addTime, formatClock, patchResponse, sessionActiveMs, setStoredResponse, shortTitle, submitSession } from "./session";

const FIVE_MIN = 5 * 60_000;
const ONE_MIN = 60_000;
const FLUSH_MS = 5000;

function isTyping(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable || el.tagName === "MATH-FIELD");
}

export interface ExamRunnerProps {
  session: ExamSession;
  /** Where to go after submitting. */
  onSubmitted: (session: ExamSession) => void;
  /** Where to go when leaving early. */
  onExit: () => void;
}

export function ExamRunner({ session, onSubmitted, onExit }: ExamRunnerProps) {
  const { setFocus } = useFocusMode();
  const mathEditor = useStudy((s) => s.settings.mathEditor);
  const sessionId = session.id;
  const total = session.items.length;

  const [index, setIndex] = useState(() => {
    const first = session.responses.findIndex((r) => !hasResponse(r.response));
    return first < 0 ? 0 : first;
  });
  const [seg, setSeg] = useState(() => Date.now());
  const [now, setNow] = useState(seg);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [dismissedLevel, setDismissedLevel] = useState<0 | 5 | 1>(0);
  const submittedRef = useRef(false);

  // Focus mode for the duration of the exam.
  useEffect(() => {
    setFocus(true);
    return () => setFocus(false);
  }, [setFocus]);

  // Mutate the live session in the store.
  const mutate = (fn: (s: ExamSession) => ExamSession) => {
    const cur = useStudy.getState().exams.find((e) => e.id === sessionId);
    if (!cur || cur.status !== "in-progress") return;
    useStudy.getState().saveExam(fn(cur));
  };

  const latest = useRef({ index, seg });
  useEffect(() => {
    latest.current = { index, seg };
  });
  const flush = useEffectEvent((t: number) => {
    const { index: i, seg: s0 } = latest.current;
    mutate((s) => addTime(s, i, t - s0));
    setSeg(t);
  });
  useEffect(() => {
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t - latest.current.seg >= FLUSH_MS) flush(t);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Persist the open time segment when the tab is hidden or closed.
  useEffect(() => {
    const save = () => flush(Date.now());
    const vis = () => {
      if (document.visibilityState === "hidden") save();
    };
    window.addEventListener("pagehide", save);
    document.addEventListener("visibilitychange", vis);
    return () => {
      window.removeEventListener("pagehide", save);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const limitMs = session.config.timeLimitMin == null ? null : session.config.timeLimitMin * 60_000;
  const elapsed = sessionActiveMs(session) + Math.max(0, now - seg);
  const remaining = limitMs == null ? null : limitMs - elapsed;
  const timeUp = remaining != null && remaining <= 0;

  const doSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const done = submitSession(sessionId, index, Math.max(0, Date.now() - seg));
    if (done) onSubmitted(done);
    else submittedRef.current = false;
  };
  const onTimeUp = useEffectEvent(() => doSubmit());
  useEffect(() => {
    if (timeUp) onTimeUp();
  }, [timeUp]);

  const goTo = (i: number) => {
    if (i < 0 || i >= total || i === index) return;
    const t = Date.now();
    mutate((s) => patchResponse(addTime(s, index, t - seg), i, { visited: true }));
    setSeg(t);
    setNow(t);
    setIndex(i);
  };

  const item = session.items[index]!;
  const q = useMemo(() => generateQuestion(item.templateId, item.difficulty, item.seed), [item.templateId, item.difficulty, item.seed]);
  const resp = session.responses[index]!;
  const value: Response = resp.response ?? emptyResponse(q.answer);

  const toggleFlag = () => mutate((s) => patchResponse(s, index, { flagged: !s.responses[index]!.flagged }));

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
    if (document.querySelector('[role="dialog"]')) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    } else if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      toggleFlag();
    }
  });
  useEffect(() => {
    const h = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  const answered = session.responses.filter((r) => hasResponse(r.response)).length;
  const unanswered = session.responses.map((r, i) => (hasResponse(r.response) ? -1 : i)).filter((i) => i >= 0);
  const flagged = session.responses.map((r, i) => (r.flagged ? i : -1)).filter((i) => i >= 0);

  const level: 0 | 5 | 1 =
    remaining != null && limitMs != null
      ? remaining <= ONE_MIN && limitMs > ONE_MIN
        ? 1
        : remaining <= FIVE_MIN && limitMs > FIVE_MIN
          ? 5
          : 0
      : 0;
  const showWarning = level !== 0 && dismissedLevel !== level && !timeUp;
  const isDiagnostic = session.config.kind === "diagnostic";

  const navigator = (
    <Navigator
      session={session}
      current={index}
      onGo={(i) => {
        goTo(i);
        setNavOpen(false);
      }}
    />
  );

  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      <header className="sticky top-0 z-20 border-b border-border bg-bg/95 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-4 md:px-6">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-fg">{shortTitle(session.config.title)}</p>
            <p className="hidden truncate text-[12px] text-muted sm:block">
              {answered} of {total} answered{session.exitedEarly ? " · unofficial" : ""}
            </p>
          </div>
          <Badge tone="outline" className="hidden sm:inline-flex">
            <Calculator aria-hidden /> {session.config.calculator === "allowed" ? "Calculator allowed" : "No calculator"}
          </Badge>
          <div
            className={cn(
              "flex h-8.5 items-center gap-1.5 rounded-md border px-2.5 text-sm font-medium tabular-nums",
              level === 1 ? "border-danger/50 bg-danger-soft text-danger" : level === 5 ? "border-warning/50 bg-warning-soft text-warning" : "border-border bg-surface text-fg",
            )}
            role="timer"
            aria-label={remaining != null ? `Time remaining ${formatClock(remaining)}` : `Time elapsed ${formatClock(elapsed)}`}
          >
            <Timer className="size-4" aria-hidden />
            <span>{remaining != null ? formatClock(remaining) : formatClock(elapsed)}</span>
            <span className="sr-only">{remaining != null ? "remaining" : "elapsed"}</span>
          </div>
          <Button variant="ghost" onClick={() => setExitOpen(true)} aria-label="Exit exam">
            <LogOut /> <span className="hidden sm:inline">Exit</span>
          </Button>
          <Button variant="primary" onClick={() => setSubmitOpen(true)}>
            Submit
          </Button>
        </div>
      </header>

      <div role="status" aria-live="polite" className={cn(!showWarning && "sr-only")}>
        {level !== 0 && (
          <div className={cn(showWarning ? "border-b" : "", level === 1 ? "border-danger/40 bg-danger-soft text-danger" : "border-warning/40 bg-warning-soft text-warning")}>
            <div className={cn("mx-auto flex max-w-6xl items-center gap-2 px-4 py-2 text-[13.5px] md:px-6", !showWarning && "hidden")}>
              <AlertTriangle className="size-4 shrink-0" aria-hidden />
              <span className="font-medium">{level === 1 ? "1 minute left. The exam submits automatically at 0:00." : "5 minutes left."}</span>
              <button type="button" className="ml-auto rounded px-1 text-[13px] underline underline-offset-2" onClick={() => setDismissedLevel(level)}>
                Dismiss
              </button>
            </div>
            <span className="sr-only">{level === 1 ? "One minute remaining" : "Five minutes remaining"}</span>
          </div>
        )}
      </div>

      <div className="mx-auto grid w-full max-w-6xl flex-1 gap-8 px-4 py-6 md:px-6 lg:grid-cols-[minmax(0,1fr)_260px]">
        <section aria-label={`Question ${index + 1} of ${total}`} className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-[15px] font-semibold text-fg">
              Question <span className="tabular-nums">{index + 1}</span> of <span className="tabular-nums">{total}</span>
            </h1>
            <div className="flex items-center gap-2">
              <Button variant={resp.flagged ? "subtle" : "ghost"} onClick={toggleFlag} aria-pressed={resp.flagged}>
                <Flag className={cn(resp.flagged && "fill-warning text-warning")} />
                {resp.flagged ? "Flagged" : "Flag for review"}
                <Kbd className="ml-1 hidden sm:inline-flex">F</Kbd>
              </Button>
              <Button className="lg:hidden" onClick={() => setNavOpen(true)}>
                <LayoutGrid /> Questions
              </Button>
            </div>
          </div>

          <article key={index} className="grid gap-5 rounded-lg border border-border bg-surface p-4 sm:p-6">
            <QuestionPrompt q={plotGuide(q) ? { prompt: q.prompt } : q} />
            <AnswerInput
              spec={q.answer}
              value={value}
              onChange={(r) => mutate((s) => setStoredResponse(s, index, r))}
              inputHint={q.inputHint}
              mathEditor={mathEditor}
              shortcuts
              label="Your answer"
              guide={plotGuide(q)}
            />
          </article>

          <div className="mt-4 flex items-center justify-between gap-3">
            <Button onClick={() => goTo(index - 1)} disabled={index === 0}>
              <ChevronLeft /> Previous
            </Button>
            {index < total - 1 ? (
              <Button variant="primary" onClick={() => goTo(index + 1)}>
                Next <ChevronRight />
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setSubmitOpen(true)}>
                Review and submit
              </Button>
            )}
          </div>
          <p className="mt-4 hidden text-[12.5px] text-muted sm:block">
            Arrow keys move between questions. Hints, solutions and feedback are hidden until you submit.
          </p>
          <UnofficialNote className="mt-2" />
        </section>

        <aside aria-label="Question navigator" className="hidden lg:block">
          <div className="sticky top-20 rounded-lg border border-border bg-surface p-4">{navigator}</div>
        </aside>
      </div>

      <Dialog open={navOpen} onOpenChange={setNavOpen}>
        <DialogContent title="Questions" description="Jump to any question.">
          {navigator}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={submitOpen}
        onOpenChange={setSubmitOpen}
        title={isDiagnostic ? "Submit the diagnostic?" : "Submit exam?"}
        description={`${answered} of ${total} answered. You cannot change answers after submitting.`}
        confirmLabel="Submit"
        cancelLabel="Keep working"
        onConfirm={() => {
          setSubmitOpen(false);
          doSubmit();
        }}
      >
        <JumpList label="Unanswered" indices={unanswered} onGo={(i) => { setSubmitOpen(false); goTo(i); }} />
        <JumpList label="Flagged for review" indices={flagged} onGo={(i) => { setSubmitOpen(false); goTo(i); }} />
        {unanswered.length === 0 && flagged.length === 0 && <p>Every question is answered and none are flagged.</p>}
      </ConfirmDialog>

      <ConfirmDialog
        open={exitOpen}
        onOpenChange={setExitOpen}
        title="Exit the exam?"
        description="You can leave to look something up, then resume later."
        confirmLabel="Exit exam"
        cancelLabel="Stay"
        tone="danger"
        onConfirm={() => {
          const t = Date.now();
          mutate((s) => ({ ...addTime(s, index, t - seg), exitedEarly: true }));
          setExitOpen(false);
          onExit();
        }}
      >
        <p>
          Leaving to see help or solutions marks this attempt <strong className="text-fg">unofficial</strong>. Your answers are saved and the timer pauses while you are away.
        </p>
      </ConfirmDialog>
    </div>
  );
}

function JumpList({ label, indices, onGo }: { label: string; indices: number[]; onGo: (i: number) => void }) {
  if (indices.length === 0) return null;
  return (
    <div>
      <p className="mb-1.5 text-[13px] font-medium text-fg">
        {label} ({indices.length})
      </p>
      <div className="flex flex-wrap gap-1.5">
        {indices.map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => onGo(i)}
            aria-label={`Go to question ${i + 1}`}
            className="h-8 min-w-9 rounded-md border border-border px-2 text-[13px] tabular-nums text-fg hover:bg-surface-2"
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

function Navigator({ session, current, onGo }: { session: ExamSession; current: number; onGo: (i: number) => void }) {
  return (
    <div>
      <ol className="grid grid-cols-5 gap-1.5 sm:grid-cols-8 lg:grid-cols-5" aria-label="Questions">
        {session.responses.map((r, i) => {
          const done = hasResponse(r.response);
          const isCurrent = i === current;
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => onGo(i)}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`Question ${i + 1}${done ? ", answered" : ", unanswered"}${r.flagged ? ", flagged" : ""}${isCurrent ? ", current" : ""}`}
                className={cn(
                  "relative h-9 w-full rounded-md border text-[13px] font-medium tabular-nums transition-colors",
                  done ? "border-transparent bg-accent-soft text-accent-text" : "border-border bg-surface text-muted hover:text-fg",
                  isCurrent && "ring-2 ring-accent ring-offset-1 ring-offset-surface",
                )}
              >
                {i + 1}
                {r.flagged && <span aria-hidden className="absolute right-0.5 top-0.5 size-1.5 rounded-full bg-warning" />}
              </button>
            </li>
          );
        })}
      </ol>
      <dl className="mt-3 grid gap-1 text-[12px] text-muted">
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-accent-soft" aria-hidden />
          <dt className="sr-only">Answered</dt>
          <dd>Answered</dd>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-3 rounded-sm border border-border" aria-hidden />
          <dd>Unanswered</dd>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-warning" aria-hidden />
          <dd>Flagged for review</dd>
        </div>
      </dl>
    </div>
  );
}
