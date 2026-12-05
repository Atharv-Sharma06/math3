"use client";

import { MathText } from "@/components/math/math-text";
import { Diagram } from "@/components/viz/diagram/diagram";
import { CARD_TYPE_LABELS, type Flashcard } from "@/lib/flashcards";
import { cn } from "@/lib/utils";
import type { Diagram as DiagramSpec } from "@/lib/questions/types";

export function CardSide({ text, diagram, className }: { text: string; diagram?: DiagramSpec; className?: string }) {
  return (
    <div className={cn("space-y-4", className)}>
      <MathText className="font-serif text-[19px] leading-relaxed text-fg">{text}</MathText>
      {diagram && <Diagram diagram={diagram} maxWidth={440} />}
    </div>
  );
}

export function cardTypeLabel(c: Flashcard): string {
  return CARD_TYPE_LABELS[c.type];
}
