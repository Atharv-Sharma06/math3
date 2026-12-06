import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A bordered region. Use sparingly — prefer whitespace and hairlines over boxes. */
export function Panel({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-lg border border-border bg-surface shadow-card", className)} {...props} />;
}

/** Section heading row with optional right-side actions. */
export function SectionHeader({
  title,
  description,
  actions,
  className,
  as: Tag = "h2",
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-3", className)}>
      <div className="min-w-0">
        <Tag className={cn("font-bold text-fg", Tag === "h1" ? "text-[26px] leading-tight" : Tag === "h2" ? "text-[18px]" : "text-[15px]")}>
          {title}
        </Tag>
        {description && <p className="mt-0.5 text-[14px] text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

/** Empty state: says what to do next. */
export function EmptyState({ title, body, action, className }: { title: string; body?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-start gap-2 rounded-lg border border-dashed border-border-strong p-6", className)}>
      <p className="text-sm font-medium text-fg">{title}</p>
      {body && <div className="text-[13px] text-muted">{body}</div>}
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
