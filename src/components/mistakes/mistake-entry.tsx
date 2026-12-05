"use client";

import { Check, ChevronRight, Layers, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Tex } from "@/components/math/tex";
import { QuestionCard, QuestionPrompt, SolutionSteps, type GradedInfo } from "@/components/practice";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import { getSkill, primaryLessonForSkill } from "@/lib/curriculum";
import { createRng, hashString } from "@/lib/math/rng";
import { MISCONCEPTIONS } from "@/lib/questions/misconceptions";
import { generateQuestion, getTemplate } from "@/lib/questions/registry";
import { isLessonCheckId, resolveQuestion, resolveQuestionSync } from "@/lib/questions/resolve";
import type { Question } from "@/lib/questions/types";
import { difficultyLabel } from "@/lib/questions/types";
import { RESOLVE_TARGET } from "@/lib/store/reducers";
import { useStudy } from "@/lib/store/store";
import type { MistakeEntry } from "@/lib/store/types";
import { cn } from "@/lib/utils";

export const MODE_LABEL: Record<string, string> = {
  practice: "Practice",
  "lesson-check": "Lesson check",
  mastery: "Lesson mastery",
  exam: "Exam",
  diagnostic: "Diagnostic",
  fix: "Fix mode",
  review: "Review",
};

export function remainingText(m: Pick<MistakeEntry, "resolved" | "resolveProgress">): string {
  if (m.resolved) return "Resolved";
  const left = Math.max(1, Math.ceil(RESOLVE_TARGET - m.resolveProgress));
  return `${left} more independent correct answer${left === 1 ? "" : "s"} to resolve`;
}

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export function MistakeRow({ entryId }: { entryId: string }) {
  const m = useStudy((s) => s.mistakes[entryId]);
  const [open, setOpen] = useState(false);
  if (!m) return null;
  const skill = getSkill(m.skillId);
  const mis = m.misconception ? MISCONCEPTIONS[m.misconception] : undefined;
  return (
    <li className="border-b border-border last:border-b-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`mistake-${m.id}`}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-12 w-full flex-wrap items-center gap-x-3 gap-y-1 px-1 py-2.5 text-left hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent"
      >
        <ChevronRight className={cn("size-4 shrink-0 text-muted transition-transform", open && "rotate-90")} aria-hidden />
        <span className="min-w-0 flex-1 basis-52 text-sm text-fg">{skill?.name ?? m.skillId}</span>
        {mis && <Badge tone="danger">{mis.label}</Badge>}
        <Badge tone="outline">{MODE_LABEL[m.mode] ?? m.mode}</Badge>
        <Badge tone={m.resolved ? "success" : "warning"}>{m.resolved ? "Resolved" : "Open"}</Badge>
        <span className="w-24 text-right text-[12px] tabular-nums text-muted">{formatDate(m.ts)}</span>
      </button>
      {open && <MistakeDetails id={`mistake-${m.id}`} m={m} />}
    </li>
  );
}

function MistakeDetails({ id, m }: { id: string; m: MistakeEntry }) {
  // Template questions resolve synchronously; hand-written lesson checkpoints
  // are looked up in the (lazily loaded) lesson content.
  const [question, setQuestion] = useState<Question | null>(() => resolveQuestionSync(m.questionId));
  const [loading, setLoading] = useState(() => isLessonCheckId(m.questionId));
  useEffect(() => {
    if (!isLessonCheckId(m.questionId)) return;
    let alive = true;
    void resolveQuestion(m.questionId, m.skillId).then((q) => {
      if (!alive) return;
      setQuestion(q);
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [m.questionId, m.skillId]);
  const [retry, setRetry] = useState<{ question: Question; n: number } | null>(null);
  const cardId = `mistake-${m.id}`;
  const hasCard = useStudy((s) => s.customCards.some((c) => c.id === cardId));
  const skill = getSkill(m.skillId);
  const lesson = primaryLessonForSkill(m.skillId);
  const mis = m.misconception ? MISCONCEPTIONS[m.misconception] : undefined;
  const canRetry = !!getTemplate(m.templateId);

  const startRetry = () => {
    const attempts = useStudy.getState().attempts;
    const n = (retry?.n ?? 0) + 1;
    const taken = new Set<number>([m.seed]);
    for (const a of attempts) if (a.templateId === m.templateId && a.difficulty === m.difficulty) taken.add(a.seed);
    const rng = createRng(hashString(`${m.id}|retry|${n}|${attempts.length}`));
    let seed = rng.int(1, 2_147_483_646);
    for (let i = 0; i < 64 && taken.has(seed); i++) seed = rng.int(1, 2_147_483_646);
    while (taken.has(seed)) seed++;
    setRetry({ question: generateQuestion(m.templateId, m.difficulty, seed), n });
  };

  const onRetryGraded = (q: Question) => (info: GradedInfo) => {
    if (!info.first) return;
    useStudy.getState().recordAttempt({
      questionId: q.id,
      templateId: q.templateId,
      skillId: q.skillId,
      unitId: q.unitId as never,
      difficulty: q.difficulty,
      seed: q.seed,
      mode: "practice",
      correct: info.result.correct,
      score: info.result.score,
      response: info.responseText,
      hintsUsed: info.hintsUsed,
      revealed: info.revealed,
      timeMs: info.timeMs,
      misconception: info.result.misconception,
      formIssue: info.result.formIssue ? true : undefined,
    });
  };

  const toggleCard = () => {
    const st = useStudy.getState();
    if (hasCard) {
      st.deleteCustomCard(cardId);
      return;
    }
    if (!question) return;
    const keyStep = question.solution[Math.max(0, question.solution.length - 2)];
    st.addCustomCard({
      id: cardId,
      type: "mistake",
      unitId: m.unitId,
      skillIds: [m.skillId],
      front: question.prompt,
      frontDiagram: question.diagram,
      back: `**Answer:** $${question.answerDisplay}$${keyStep ? `\n\n**Key step:** ${keyStep.text}${keyStep.math ? ` $${keyStep.math}$` : ""}` : ""}`,
      why: mis?.tip,
      tags: ["mistake"],
    });
  };

  return (
    <div id={id} className="grid grid-cols-[minmax(0,1fr)] gap-6 px-1 pb-6 pt-2 lg:pl-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
        <span>{difficultyLabel(m.difficulty)}</span>
        <span>{formatDate(m.ts)}</span>
        {m.count > 1 && <span>Missed {m.count} times</span>}
        {lesson && (
          <Link href={`/learn/${lesson.id}`} className="text-accent-text underline-offset-2 hover:underline">
            Related lesson: {lesson.title}
          </Link>
        )}
      </div>

      {loading ? (
        <div className="h-24 animate-pulse rounded-md bg-surface-2" aria-busy="true" />
      ) : question ? (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
          <section aria-label="Original problem" className="grid grid-cols-[minmax(0,1fr)] gap-2">
            <h4 className="text-[13px] font-semibold text-fg-2">Original problem</h4>
            <QuestionPrompt q={question} size="md" />
          </section>
          <div className="grid gap-3 sm:grid-cols-2">
            <section aria-label="Your answer" className="grid grid-cols-[minmax(0,1fr)] gap-1 rounded-md border border-danger/40 bg-danger-soft px-3 py-2.5">
              <h4 className="flex items-center gap-1.5 text-[13px] font-semibold text-danger">
                <X className="size-3.5" aria-hidden /> Your answer
              </h4>
              <p className="break-words font-mono text-[14px] text-fg">{m.response || "(blank)"}</p>
            </section>
            <section aria-label="Correct answer" className="grid grid-cols-[minmax(0,1fr)] gap-1 rounded-md border border-success/40 bg-success-soft px-3 py-2.5">
              <h4 className="flex items-center gap-1.5 text-[13px] font-semibold text-success">
                <Check className="size-3.5" aria-hidden /> Correct answer
              </h4>
              <div className="text-[15px]">
                <Tex>{question.answerDisplay}</Tex>
              </div>
            </section>
          </div>
          <section aria-label="Explanation" className="grid grid-cols-[minmax(0,1fr)] gap-2">
            <h4 className="text-[13px] font-semibold text-fg-2">Full explanation</h4>
            <SolutionSteps steps={question.solution} initial={question.solution.length} />
          </section>
        </div>
      ) : (
        <p className="text-[13px] text-muted">This question type is no longer available, so the original problem cannot be shown. Your saved answer was: {m.response || "(blank)"}</p>
      )}

      {mis ? (
        <section aria-label="Likely mistake" className="grid grid-cols-[minmax(0,1fr)] gap-1 border-l-2 border-border-strong pl-3">
          <h4 className="text-[13px] font-semibold text-fg-2">Likely mistake: {mis.label}</h4>
          <p className="text-[13px] text-fg-2">{mis.description}</p>
          <p className="text-[13px] text-muted">Tip: {mis.tip}</p>
        </section>
      ) : (
        <p className="text-[13px] text-muted">No specific misconception was detected for this answer.</p>
      )}

      <section aria-label="Resolve progress" className="grid max-w-md gap-1.5">
        <div className="flex items-baseline justify-between text-[13px]">
          <span className="font-medium text-fg-2">Resolve progress</span>
          <span className="tabular-nums text-muted">
            {Math.min(RESOLVE_TARGET, m.resolveProgress)} of {RESOLVE_TARGET}
          </span>
        </div>
        <Meter value={m.resolved ? 1 : m.resolveProgress / RESOLVE_TARGET} tone="success" label="Resolve progress" />
        <p className="text-[12px] text-muted" role="status">
          {m.resolved ? `Resolved${m.resolvedAt ? ` on ${formatDate(m.resolvedAt)}` : ""}. It stays here for reference.` : remainingText(m)}
        </p>
      </section>

      <div className="flex flex-wrap gap-2">
        {canRetry && (
          <Button variant="primary" onClick={startRetry} disabled={!!retry}>
            Retry a similar problem
          </Button>
        )}
        <Button asChild>
          <Link href={`/practice?skill=${encodeURIComponent(m.skillId)}`}>Practice this skill</Link>
        </Button>
        <Button onClick={toggleCard} disabled={!question && !hasCard} aria-pressed={hasCard}>
          <Layers /> {hasCard ? "Remove flashcard" : "Turn into flashcard"}
        </Button>
      </div>
      {hasCard && (
        <p className="-mt-3 text-[12px] text-muted" role="status">
          Added to your flashcards as a mistake card{skill ? ` for ${skill.name}` : ""}.
        </p>
      )}

      {retry && (
        <section aria-label="Similar problem" className="grid grid-cols-[minmax(0,1fr)] gap-3 rounded-lg border border-border bg-surface p-4">
          <div className="flex items-center justify-between gap-3">
            <h4 className="text-sm font-semibold text-fg">Similar problem</h4>
            <Button size="sm" variant="ghost" onClick={() => setRetry(null)}>
              Close
            </Button>
          </div>
          <QuestionCard
            question={retry.question}
            onGraded={onRetryGraded(retry.question)}
            onNext={startRetry}
            nextLabel="Another similar problem"
          />
        </section>
      )}
    </div>
  );
}
