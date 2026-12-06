import { BookOpenCheck, CalendarCheck, ClipboardCheck, Flame, Gem, Layers, Lock, Medal as MedalIcon, Star, Target, Trophy, Wrench, Zap, type LucideIcon } from "lucide-react";
import type { BadgeIcon, BadgeTier } from "@/lib/gamify";
import { cn } from "@/lib/utils";

const ICONS: Record<BadgeIcon, LucideIcon> = {
  target: Target,
  zap: Zap,
  flame: Flame,
  star: Star,
  book: BookOpenCheck,
  trophy: Trophy,
  layers: Layers,
  wrench: Wrench,
  clipboard: ClipboardCheck,
  medal: MedalIcon,
  gem: Gem,
  calendar: CalendarCheck,
};

const TIER_RING: Record<BadgeTier, string> = {
  bronze: "border-tier-bronze text-tier-bronze",
  silver: "border-tier-silver text-tier-silver",
  gold: "border-tier-gold text-tier-gold",
  platinum: "border-tier-platinum text-tier-platinum",
};
const TIER_FILL: Record<BadgeTier, string> = {
  bronze: "bg-tier-bronze/15",
  silver: "bg-tier-silver/20",
  gold: "bg-tier-gold/20",
  platinum: "bg-tier-platinum/15",
};

/** A round badge. Earned ones are colored by tier; locked ones are grey with a small lock. */
export function Medal({ icon, tier, earned, size = "md", className }: { icon: BadgeIcon; tier: BadgeTier; earned: boolean; size?: "sm" | "md" | "lg"; className?: string }) {
  const Icon = ICONS[icon];
  const dim = size === "lg" ? "size-16 border-[5px]" : size === "sm" ? "size-9 border-[3px]" : "size-12 border-4";
  const glyph = size === "lg" ? "size-7" : size === "sm" ? "size-4" : "size-5";
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full",
        dim,
        earned ? cn(TIER_RING[tier], TIER_FILL[tier]) : "border-border bg-surface-2 text-faint",
        className,
      )}
    >
      <Icon className={glyph} strokeWidth={earned ? 2.4 : 2} />
      {!earned && (
        <span className="absolute -bottom-1 -right-1 flex size-4 items-center justify-center rounded-full border border-border bg-surface text-muted">
          <Lock className="size-2.5" />
        </span>
      )}
    </span>
  );
}
