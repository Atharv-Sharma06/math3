"use client";

import { ChevronDown, Expand, Flag, Keyboard } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { Tex } from "@/components/math/tex";
import { QuestionCard, type GradedInfo } from "@/components/practice";
import { PageHeader } from "@/components/shell/page-header";
import { useFocusMode } from "@/components/shell/focus-mode";
import { TutorPanel } from "@/components/tutor";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Meter } from "@/components/ui/meter";
import { FORMULAS } from "@/content/formulas";
import { getLesson, getSkill, primaryLessonForSkill } from "@/lib/curriculum";
import { computeAllMastery, masteryOf, recommendNext, type MasteryMap, type Recommendation } from "@/lib/mastery";
import type { MisconceptionId } from "@/lib/questions/misconceptions";
import { generateQuestion } from "@/lib/questions/registry";
import { difficultyLabel, type Difficulty, type Question } from "@/lib/questions/types";
import { useMasteries, useNow } from "@/lib/store/hooks";
import { useStudy } from "@/lib/store/store";
import type { TutorAttempt } from "@/lib/tutor";
import { cn, pct, uid } from "@/lib/utils";
import { fixPhase, pickNext, unitLabel, type SessionConfig } from "./config";
import { SessionSummary } from "./summary";
import { StatusChip } from "./status";
import { whySeeing } from "./why";

export interface AnswerRec {
  questionId: string;
  skillId: string;
  templateId: string;
  difficulty: Difficulty;
  correct: boolean;
  hintsUsed: number;
  revealed: boolean;
  timeMs: number;
  misconception?: MisconceptionId;
}

interface Current {
  question: Question;
  note?: string;
  attempts: TutorAttempt[];
  graded: boolean;
}

export interface SummaryData {
  finishedAt: number;
  recommendation?: Recommendation;
}

function mmss(ms: number): string {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function independentRun(answers: AnswerRec[], skillId: string): number {
  let n = 0;
  for (let i = answers.length - 1; i >= 0; i--) {
    const a = answers[i]!;
    if (a.skillId !== skillId) continue;
    if (a.correct && a.hintsUsed === 0 && !a.revealed) n++;
    else break;
  }
  return n;
}

function adaptiveNote(config: SessionConfig, answers: AnswerRec[], skillId: string, next: Difficulty): string | undefined {
  if (config.difficulty) return undefined;
  const prev = [...answers].reverse().find((a) => a.skillId === skillId);
  if (!prev || prev.difficulty === next) return undefined;
  if (next > prev.difficulty) {
    const run = independentRun(answers, skillId);
    return run >= 2 ? `Difficulty up. ${run} in a row without hints.` : "Difficulty up. Your mastery of this skill improved.";
  }
  return "Difficulty down. Recent misses on this skill, so rebuilding first.";
}

export function ActiveSession({ config, onRestart, exitHref = "/practice" }: { config: SessionConfig; onRestart: () => void; exitHref?: string }) {
  const { toggleFocus, focus } = useFocusMode();
  const showTimer = useStudy((s) => s.settings.showTimer);
  const mistakes = useStudy((s) => s.mistakes);
  const masteries = useMasteries();
  const now = useNow(1000);

  const [boot] = useState(() => {
    const st = useStudy.getState();
    const t = Date.now();
    const baseline = computeAllMastery(st.attempts, t);
    const sessionId = uid("s_");
    const chosen = pickNext({ config, phase: 1, masteries: baseline, attempts: st.attempts, seedKey: sessionId });
    const question = chosen ? generateQuestion(chosen.templateId, chosen.difficulty, chosen.seed) : null;
    return { sessionId, startedAt: t, baseline, question };
  });
  const [current, setCurrent] = useState<Current | null>(() => (boot.question ? { question: boot.question, attempts: [], graded: false } : null));
  const [answers, setAnswers] = useState<AnswerRec[]>([]);
  const [shown, setShown] = useState<{ templateId: string; seed: number }[]>(() => (boot.question ? [{ templateId: boot.question.templateId, seed: boot.question.seed }] : []));
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);

  const phase = fixPhase(config, answers);
  const limitReached = config.length != null && answers.length >= config.length;

  const advance = useCallback(() => {
    const st = useStudy.getState();
    const t = Date.now();
    const m = computeAllMastery(st.attempts, t);
    const chosen = pickNext({
      config,
      phase: fixPhase(config, answers),
      masteries: m,
      attempts: st.attempts,
      seedKey: `${boot.sessionId}:${shown.length}`,
      avoid: shown,
    });
    if (!chosen) return;
    const question = generateQuestion(chosen.templateId, chosen.difficulty, chosen.seed);
    setShown((s) => [...s, { templateId: question.templateId, seed: question.seed }]);
    setCurrent({ question, attempts: [], graded: false, note: adaptiveNote(config, answers, question.skillId, question.difficulty) });
  }, [config, answers, shown, boot.sessionId]);

  const finish = useCallback(() => {
    const st = useStudy.getState();
    const t = Date.now();
    let recommendation: Recommendation | undefined;
    try {
      recommendation = recommendNext(st, computeAllMastery(st.attempts, t), t, { limit: 1 })[0];
    } catch {
      recommendation = undefined;
    }
    setSummary({ finishedAt: t, recommendation });
  }, []);

  const onNext = useCallback(() => {
    if (limitReached) finish();
    else advance();
  }, [limitReached, finish, advance]);

  const onGraded = useCallback(
    (info: GradedInfo) => {
      if (!current) return;
      const q = current.question;
      setCurrent((c) => (c ? { ...c, graded: true, attempts: [...c.attempts, { response: info.response, result: info.result }] } : c));
      if (!info.first) return;
      useStudy.getState().recordAttempt({
        questionId: q.id,
        templateId: q.templateId,
        skillId: q.skillId,
        unitId: q.unitId as never,
        difficulty: q.difficulty,
        seed: q.seed,
        mode: config.attemptMode,
        correct: info.result.correct,
        score: info.result.score,
        response: info.responseText,
        hintsUsed: info.hintsUsed,
        revealed: info.revealed,
        timeMs: info.timeMs,
        misconception: info.result.misconception,
        formIssue: info.result.formIssue ? true : undefined,
        sessionId: boot.sessionId,
        lessonId: config.lessonId,
      });
      setAnswers((a) => [
        ...a,
        {
          questionId: q.id,
          skillId: q.skillId,
          templateId: q.templateId,
          difficulty: q.difficulty,
          correct: info.result.correct,
          hintsUsed: info.hintsUsed,
          revealed: info.revealed,
          timeMs: info.timeMs,
          misconception: info.result.misconception,
        },
      ]);
    },
    [current, config, boot.sessionId],
  );

  const loadGenerated = useCallback((g: { templateId: string; difficulty: Difficulty; seed: number }) => {
    const question = generateQuestion(g.templateId, g.difficulty, g.seed);
    setShown((s) => [...s, { templateId: g.templateId, seed: g.seed }]);
    setCurrent({ question, attempts: [], graded: false, note: "Loaded from the tutor." });
  }, []);

  const lesson = current ? getLesson(config.lessonId ?? "") ?? primaryLessonForSkill(current.question.skillId) : undefined;

  const renderExtras = useCallback(
    ({ hintsUsed }: { hintsUsed: number }) =>
      slot && current
        ? createPortal(
            <TutorPanel question={current.question} attempts={current.attempts} hintsShown={hintsUsed} lesson={lesson} onLoadQuestion={loadGenerated} />,
            slot,
          )
        : null,
    [slot, current, lesson, loadGenerated],
  );

  if (summary) {
    return <SessionSummary config={config} answers={answers} baseline={boot.baseline} startedAt={boot.startedAt} data={summary} onRestart={onRestart} exitHref={exitHref} />;
  }

  if (!current) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title={config.title} breadcrumbs={[{ label: "Practice", href: "/practice" }, { label: config.title }]} />
        <p className="text-sm text-muted">No questions are available for this selection yet.</p>
      </div>
    );
  }

  const q = current.question;
  const skill = getSkill(q.skillId);
  const m = masteryOf(masteries, q.skillId);
  const correctCount = answers.filter((a) => a.correct).length;
  let streak = 0;
  for (let i = answers.length - 1; i >= 0 && answers[i]!.correct; i--) streak++;
  const reasons = whySeeing(config, q.skillId, q.difficulty, m, phase, now);
  const formulas = FORMULAS.filter((f) => f.skillIds.includes(q.skillId)).slice(0, 3);

  const related = config.fix ? new Set(config.skillIds) : null;
  let fixProgress: { resolved: number; total: number } | null = null;
  if (related) {
    const rel = Object.values(mistakes).filter((x) => related.has(x.skillId));
    const resolved = rel.filter((x) => x.resolved && (x.resolvedAt ?? 0) >= boot.startedAt).length;
    const total = resolved + rel.filter((x) => !x.resolved).length;
    if (total > 0) fixProgress = { resolved, total };
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <PageHeader
        title={config.title}
        description={config.fix ? config.fix.title : undefined}
        breadcrumbs={[{ label: "Practice", href: "/practice" }, { label: config.title }]}
        actions={
          <>
            <Button variant="ghost" size="sm" onClick={toggleFocus} aria-pressed={focus}>
              <Expand /> Focus
            </Button>
            <Button size="sm" onClick={finish}>
              <Flag /> End session
            </Button>
          </>
        }
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid min-w-0 content-start gap-5">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="text-[15px] font-semibold text-fg">{skill?.name ?? q.title}</span>
              <Badge tone="accent">{difficultyLabel(q.difficulty)}</Badge>
              {config.unitId && config.kind === "unit" && <Badge tone="outline">{unitLabel(q.unitId)}</Badge>}
              {config.fix && <Badge tone="outline">{phase === 1 ? "Foundation drill" : "Original skill"}</Badge>}
              {lesson && (
                <Link href={`/learn/${lesson.id}`} className="text-[13px] text-muted underline-offset-2 hover:text-fg hover:underline">
                  Lesson: {lesson.title}
                </Link>
              )}
            </div>
            {current.note && (
              <p role="status" className="text-[13px] text-accent-text">
                {current.note}
              </p>
            )}
            <dl className="grid grid-cols-4 gap-x-3 gap-y-3 text-[13px] sm:gap-x-6 sm:grid-cols-[repeat(4,auto)_minmax(0,1fr)] sm:items-end">
              <Stat label="Answered" value={config.length ? `${answers.length} of ${config.length}` : String(answers.length)} />
              <Stat label="Accuracy" value={answers.length ? pct(correctCount / answers.length) : "-"} />
              <Stat label="Streak" value={String(streak)} />
              {showTimer ? <Stat label="Time" value={mmss(Math.max(0, now - boot.startedAt))} /> : <span className="hidden sm:block" />}
              <div className="col-span-4 min-w-[140px] sm:col-span-1">
                <dt className="mb-1 flex items-center justify-between text-muted">
                  <span>Skill mastery</span>
                  <StatusChip status={m.status} />
                </dt>
                <dd>
                  <Meter value={m.estimate} label={`Mastery of ${skill?.name ?? "this skill"}`} />
                  <span className="mt-0.5 block text-[12px] tabular-nums text-muted">{m.attempts ? pct(m.estimate) : "No estimate yet"}</span>
                </dd>
              </div>
            </dl>
            {fixProgress && (
              <div className="grid grid-cols-[minmax(0,1fr)] gap-1">
                <div className="flex justify-between text-[13px] text-muted">
                  <span>Mistakes resolved this session</span>
                  <span className="tabular-nums">
                    {fixProgress.resolved} of {fixProgress.total}
                  </span>
                </div>
                <Meter value={fixProgress.resolved / fixProgress.total} tone="success" label="Mistakes resolved" />
              </div>
            )}
          </div>

          <QuestionCard
            question={q}
            shortcuts
            autoFocus
            onGraded={onGraded}
            onNext={onNext}
            nextLabel={limitReached ? "Finish session" : "Next question"}
            renderExtras={renderExtras}
          />

          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted" aria-label="Keyboard shortcuts">
            <Keyboard className="size-3.5" aria-hidden />
            <span>
              <Kbd>Enter</Kbd> check or next
            </span>
            <span>
              <Kbd>H</Kbd> hint
            </span>
            <span>
              <Kbd>S</Kbd> solution
            </span>
            <span>
              <Kbd>N</Kbd> skip to next
            </span>
          </p>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start" aria-label="Help and reference">
          <Button
            variant="secondary"
            className="w-full justify-between lg:hidden"
            aria-expanded={panelOpen}
            aria-controls="session-aside"
            onClick={() => setPanelOpen((v) => !v)}
          >
            Tutor, formulas and reasoning
            <ChevronDown className={cn("transition-transform", panelOpen && "rotate-180")} />
          </Button>
          <div id="session-aside" className={cn("mt-3 gap-6 lg:mt-0 lg:grid", panelOpen ? "grid" : "hidden lg:grid")}>
            <div ref={setSlot} />
            {formulas.length > 0 && (
              <section aria-label="Key formulas" className="grid grid-cols-[minmax(0,1fr)] gap-2 border-t border-border pt-4">
                <h3 className="text-sm font-semibold text-fg">Key formulas</h3>
                <ul className="grid grid-cols-[minmax(0,1fr)] gap-3">
                  {formulas.map((f) => (
                    <li key={f.id} className="grid grid-cols-[minmax(0,1fr)] gap-1">
                      <a href={`/formulas?f=${encodeURIComponent(f.id)}`} className="text-[13px] text-muted hover:text-accent-text">
                        {f.name}
                      </a>
                      {/* Inline (not display) math so long formulas can wrap in the narrow panel. */}
                      <div className="text-[0.95em] leading-relaxed text-fg [overflow-wrap:anywhere]">
                        <Tex>{f.latex}</Tex>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section aria-label="Why am I seeing this" className="grid grid-cols-[minmax(0,1fr)] gap-2 border-t border-border pt-4">
              <h3 className="text-sm font-semibold text-fg">Why am I seeing this?</h3>
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-1.5 text-[13px] leading-relaxed text-fg-2">
                {reasons.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </section>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="text-[15px] font-semibold tabular-nums text-fg">{value}</dd>
    </div>
  );
}

export type { MasteryMap };
