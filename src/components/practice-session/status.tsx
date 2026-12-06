import { LevelIcon } from "@/components/gamify/level-icon";
import { LEVEL_META, levelOf } from "@/lib/gamify";
import type { SkillStatus } from "@/lib/mastery";
import { cn } from "@/lib/utils";

/** A skill's level: its icon plus its name (color is never the only signal). */
export function StatusChip({ status, className }: { status: SkillStatus; className?: string }) {
  const level = levelOf(status);
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[12px] font-bold text-fg-2", className)}>
      <LevelIcon level={level} size={16} />
      {LEVEL_META[level].label}
    </span>
  );
}
