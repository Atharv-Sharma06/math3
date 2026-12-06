import { LEVEL_META, type MasteryLevel } from "@/lib/gamify";
import { cn } from "@/lib/utils";

const STAR = "M12 6.3l1.65 3.4 3.75.5-2.75 2.6.7 3.7L12 14.7l-3.35 1.8.7-3.7L6.6 10.2l3.75-.5z";
const HEXAGON = "M12 1.8l8.8 5.1v10.2L12 22.2l-8.8-5.1V6.9z";

/**
 * Each level has its own shape as well as its own color, so it can be told apart
 * without color: empty ring, quarter ring, half ring, filled check, star badge, clock.
 */
export function LevelIcon({ level, size = 20, className, label }: { level: MasteryLevel; size?: number; className?: string; label?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      focusable="false"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {level === "not-started" && <circle cx={12} cy={12} r={8.5} fill="none" stroke="var(--faint)" strokeWidth={2} />}
      {level === "attempted" && (
        <>
          <circle cx={12} cy={12} r={8.5} fill="none" stroke="var(--gold)" strokeWidth={2} />
          <path d="M12 12V3.5A8.5 8.5 0 0 1 20.5 12z" fill="var(--gold)" />
        </>
      )}
      {level === "familiar" && (
        <>
          <circle cx={12} cy={12} r={8.5} fill="none" stroke="var(--accent)" strokeWidth={2} />
          <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="var(--accent)" />
        </>
      )}
      {level === "proficient" && (
        <>
          <circle cx={12} cy={12} r={9.5} fill="var(--accent)" />
          <path d="M7.6 12.3l3 3 5.9-6.3" fill="none" stroke="var(--accent-fg)" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {level === "mastered" && (
        <>
          <path d={HEXAGON} fill="var(--m-mastered)" stroke="var(--m-mastered)" strokeWidth={1.2} strokeLinejoin="round" />
          <path d={STAR} fill="var(--accent-fg)" />
        </>
      )}
      {level === "review" && (
        <>
          <circle cx={12} cy={12} r={8.5} fill="none" stroke="var(--accent)" strokeWidth={2} />
          <path d="M12 7v5.2l3.2 2" fill="none" stroke="var(--accent)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

/** Icon plus the level's name. */
export function LevelLabel({ level, size = 18, className }: { level: MasteryLevel; size?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 font-bold", className)}>
      <LevelIcon level={level} size={size} />
      {LEVEL_META[level].label}
    </span>
  );
}
