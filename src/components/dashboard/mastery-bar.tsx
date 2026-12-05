import type { StatusCounts } from "@/lib/mastery";
import { cn } from "@/lib/utils";

/** Stacked bar over the mastery colour scale; segments are skill counts by status. */
export function MasteryBar({ counts, total, className, label }: { counts: StatusCounts; total: number; className?: string; label: string }) {
  const mastered = counts.mastered + counts["review-due"];
  const segs = [
    { key: "mastered", n: mastered, cls: "bg-m-mastered" },
    { key: "proficient", n: counts.proficient, cls: "bg-m-proficient" },
    { key: "developing", n: counts.developing, cls: "bg-m-developing" },
    { key: "weak", n: counts.weak, cls: "bg-m-weak" },
  ];
  return (
    <div role="img" aria-label={label} className={cn("flex h-1.5 w-full overflow-hidden rounded-full bg-m-untested/50", className)}>
      {segs.map((s) =>
        s.n > 0 && total > 0 ? <div key={s.key} className={s.cls} style={{ width: `${(s.n / total) * 100}%` }} /> : null,
      )}
    </div>
  );
}
