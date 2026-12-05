import { cn } from "@/lib/utils";
import type { SkillStatus } from "@/lib/mastery";
import { STATUS_LABEL } from "./config";

const DOT: Record<SkillStatus, string> = {
  untested: "bg-m-untested",
  insufficient: "bg-m-untested",
  weak: "bg-m-weak",
  developing: "bg-m-developing",
  proficient: "bg-m-proficient",
  mastered: "bg-m-mastered",
  "review-due": "bg-warning",
};

/** Mastery status: a colored dot plus its label (color is never the only signal). */
export function StatusChip({ status, className }: { status: SkillStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[12px] font-medium text-fg-2", className)}>
      <span className={cn("size-2 rounded-full", DOT[status])} aria-hidden />
      {STATUS_LABEL[status]}
    </span>
  );
}
