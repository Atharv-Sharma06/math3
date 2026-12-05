"use client";

import { Check, Eye } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Diagram } from "@/components/viz/diagram/diagram";
import { useReducedMotion } from "@/components/viz/use-reduced-motion";
import type { WorkedExample } from "@/lib/content/types";
import { difficultyLabel } from "@/lib/questions/types";
import { useStudy } from "@/lib/store/store";
import { Block } from "./blocks";
import { anchors } from "./lesson-utils";

export function ExamplesBlock({ lessonId, examples }: { lessonId: string; examples: WorkedExample[] }) {
  return (
    <Block
      id="l-examples"
      title="Worked examples"
      description="Read the problem and try the first move on paper. Then reveal one step at a time and compare."
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
        {examples.map((ex, i) => (
          <ExampleCard key={ex.id} lessonId={lessonId} example={ex} index={i} />
        ))}
      </div>
    </Block>
  );
}

function ExampleCard({ lessonId, example: ex, index }: { lessonId: string; example: WorkedExample; index: number }) {
  const reduced = useReducedMotion();
  const hydrated = useStudy((s) => s.hydrated);
  const markExample = useStudy((s) => s.markExample);
  const alreadyDone = useStudy((s) => !!s.lessons[lessonId]?.examplesCompleted.includes(ex.id));
  const [shown, setShown] = useState(0);
  const total = ex.steps.length;
  const done = shown >= total;

  useEffect(() => {
    if (done && hydrated && !alreadyDone) markExample(lessonId, ex.id);
  }, [done, hydrated, alreadyDone, markExample, lessonId, ex.id]);

  const id = anchors.example(ex.id);
  return (
    <article id={id} data-toc aria-labelledby={`${id}-h`} className="scroll-mt-28 rounded-lg border border-border bg-surface">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border px-4 py-3 sm:px-5">
        <span className="text-[13px] font-medium tabular-nums text-muted">Example {index + 1}</span>
        <h3 id={`${id}-h`} className="min-w-0 flex-1 font-serif text-[19px] font-semibold leading-snug text-fg">
          <MathText inline>{ex.title}</MathText>
        </h3>
        <Badge tone="outline">{difficultyLabel(ex.difficulty)}</Badge>
        {(done || alreadyDone) && (
          <Badge tone="success">
            <Check aria-hidden /> {done ? "Reviewed" : "Completed"}
          </Badge>
        )}
      </header>

      <div className="px-4 py-4 sm:px-5">
        <div className="prose-math text-[18px] leading-[1.65]">
          <MathText>{ex.problem}</MathText>
        </div>
        {ex.diagram && (
          <div className="mt-4">
            <Diagram diagram={ex.diagram} />
          </div>
        )}

        {shown === 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md bg-surface-2 px-3.5 py-3">
            <p className="min-w-0 flex-1 basis-56 text-[14px] text-fg-2">Try it first. What would your first move be? Reveal the steps when you are ready to compare.</p>
            <Button variant="primary" size="md" onClick={() => setShown(1)}>
              <Eye /> Show first step
            </Button>
          </div>
        )}

        {shown > 0 && (
          <ol className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4" aria-label="Solution steps" aria-live="polite">
            {ex.steps.slice(0, shown).map((s, i) => (
              <motion.li
                key={i}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="grid grid-cols-[26px_minmax(0,1fr)] gap-3"
              >
                <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-surface-3 text-[12px] font-semibold tabular-nums text-fg-2">{i + 1}</span>
                <div className="min-w-0 font-serif text-[17px] leading-relaxed">
                  <MathText>{s.text}</MathText>
                  {s.math && (
                    <div className="mt-1 overflow-x-auto">
                      <Tex display>{s.math}</Tex>
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        )}

        {shown > 0 && !done && (
          <div className="mt-4 flex flex-wrap items-center gap-2 pl-[38px]">
            <Button size="md" variant="secondary" onClick={() => setShown((n) => Math.min(total, n + 1))}>
              Show next step
            </Button>
            <Button size="md" variant="ghost" onClick={() => setShown(total)}>
              Show all
            </Button>
            <span className="text-[13px] tabular-nums text-muted">
              {shown} of {total}
            </span>
          </div>
        )}

        {done && (
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-success/40 bg-success-soft px-3.5 py-2.5">
            <span className="text-[13px] font-semibold text-success">Answer</span>
            <div className="min-w-0 font-serif text-[17px]">
              <MathText inline>{ex.answer}</MathText>
            </div>
            <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setShown(0)}>
              Hide steps
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}
