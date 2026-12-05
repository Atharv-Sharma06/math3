import { cn } from "@/lib/utils";

/** Thin horizontal meter (0..1). Use tone to encode meaning, not decoration. */
export function Meter({
  value,
  className,
  tone = "accent",
  label,
}: {
  value: number;
  className?: string;
  tone?: "accent" | "success" | "danger" | "warning" | "muted";
  label?: string;
}) {
  const v = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  const color = {
    accent: "bg-accent",
    success: "bg-success",
    danger: "bg-danger",
    warning: "bg-warning",
    muted: "bg-faint",
  }[tone];
  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v * 100)}
      aria-label={label}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-3", className)}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-500", color)} style={{ width: `${v * 100}%` }} />
    </div>
  );
}
