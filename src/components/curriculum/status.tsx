import { CircleCheck, CircleDashed, CircleDot, CircleDotDashed, RotateCcw, type LucideIcon } from "lucide-react";
import type { LessonStatus } from "@/lib/mastery";
import { cn } from "@/lib/utils";

export const STATUS_ORDER: readonly LessonStatus[] = ["not-started", "learning", "practicing", "needs-review", "mastered"];

export const STATUS_META: Record<LessonStatus, { label: string; Icon: LucideIcon; className: string }> = {
  "not-started": { label: "Not started", Icon: CircleDashed, className: "text-muted" },
  learning: { label: "Learning", Icon: CircleDot, className: "text-accent-text" },
  practicing: { label: "Practicing", Icon: CircleDotDashed, className: "text-accent-text" },
  "needs-review": { label: "Needs review", Icon: RotateCcw, className: "text-warning" },
  mastered: { label: "Mastered", Icon: CircleCheck, className: "text-success" },
};

/** Glyph plus label: status is never conveyed by color alone. */
export function StatusLabel({ status, className, glyphOnly }: { status: LessonStatus; className?: string; glyphOnly?: boolean }) {
  const m = STATUS_META[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[13px] font-medium", m.className, className)}>
      <m.Icon className="size-3.5 shrink-0" aria-hidden />
      <span className={glyphOnly ? "sr-only" : undefined}>{m.label}</span>
    </span>
  );
}

export const KIND_LABEL: Record<string, string> = {
  lesson: "Lesson",
  practice: "Practice",
  review: "Review",
  investigation: "Investigation",
  "quiz-review": "Quiz review",
};
