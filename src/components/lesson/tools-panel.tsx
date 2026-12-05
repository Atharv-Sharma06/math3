"use client";

import { Lightbulb } from "lucide-react";
import Link from "next/link";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { HintList } from "@/components/practice";
import { TutorPanel } from "@/components/tutor";
import { getFormula } from "@/content/formulas";
import type { LessonContent } from "@/lib/content/types";
import type { Lesson } from "@/lib/curriculum";
import type { Question } from "@/lib/questions/types";
import type { CheckpointReport } from "./checkpoint";

/** Right panel: formulas used, key vocabulary, current hint context and the tutor. */
export function ToolsPanel({
  lesson,
  content,
  active,
}: {
  lesson: Lesson;
  content: LessonContent | undefined;
  active: CheckpointReport | null;
}) {
  const formulas = (content?.formulaIds ?? []).map((id) => getFormula(id)).filter((f): f is NonNullable<typeof f> => !!f);
  const vocab = content?.vocabulary ?? [];
  const q: Question | undefined = active?.question;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-7 px-4 py-4 text-[14px]">
      <section aria-label="Tutor">
        <h2 className="mb-2 text-[13px] font-semibold text-fg">Tutor</h2>
        {active && q ? (
          <TutorPanel
            question={q}
            attempts={active.attempts}
            hintsShown={active.hintsShown}
            lesson={{ id: lesson.id, title: lesson.title, summary: lesson.summary, objectives: lesson.objectives, topics: lesson.topics }}
          />
        ) : (
          <p className="rounded-md border border-dashed border-border-strong px-3 py-3 text-[13px] text-muted">
            Open a check-your-understanding question in the lesson and the tutor will work on that exact problem with you.
          </p>
        )}
      </section>

      <section aria-label="Hint context">
        <h2 className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-fg">
          <Lightbulb className="size-3.5 text-muted" aria-hidden /> Hints for this check
        </h2>
        {active && active.hintsShown > 0 ? (
          <HintList hints={q!.hints} shown={active.hintsShown} />
        ) : (
          <p className="text-[13px] text-muted">{active ? "No hints used on this question yet." : "Hints you open on a check question appear here too."}</p>
        )}
      </section>

      {formulas.length > 0 && (
        <section aria-label="Formulas used">
          <h2 className="mb-2 text-[13px] font-semibold text-fg">Formulas used</h2>
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-3">
            {formulas.map((f) => (
              <li key={f.id} className="rounded-lg border border-border bg-surface px-3 py-2.5">
                <p className="text-[13.5px] font-medium text-fg">{f.name}</p>
                <div className="my-1 overflow-x-auto text-[14px]">
                  <Tex display>{f.latex}</Tex>
                </div>
                <div className="font-serif text-[14px] leading-snug text-fg-2">
                  <MathText inline>{f.whenToUse}</MathText>
                </div>
                <Link href={`/formulas?f=${encodeURIComponent(f.id)}`} className="mt-1.5 inline-block text-[13px] text-accent-text hover:underline">
                  Open in formula library
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {vocab.length > 0 && (
        <section aria-label="Key vocabulary">
          <h2 className="mb-2 text-[13px] font-semibold text-fg">Key vocabulary</h2>
          <dl className="grid grid-cols-[minmax(0,1fr)] gap-2.5">
            {vocab.map((v) => (
              <div key={v.term}>
                <dt className="font-serif text-[14.5px] font-semibold text-fg">
                  <MathText inline>{v.term}</MathText>
                </dt>
                <dd className="font-serif text-[14px] leading-snug text-fg-2">
                  <MathText inline>{v.definition}</MathText>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
