"use client";

import { Flame, Star } from "lucide-react";
import Link from "next/link";
import { useGamification } from "@/lib/gamify/use-gamification";
import { cn } from "@/lib/utils";

const chip =
  "flex h-8 items-center gap-1.5 rounded-md px-2 text-[14px] font-bold tabular-nums transition-colors hover:bg-surface-2 pointer-coarse:min-h-9";

/** Streak and points in the top bar. Each links to the Achievements page. */
export function ProgressChips() {
  const { hydrated, streak, points } = useGamification();
  if (!hydrated) return <div className="h-8 w-20" aria-hidden />;
  const lit = streak.current > 0 && streak.todayDone;
  const days = `${streak.current} ${streak.current === 1 ? "day" : "days"}`;
  const streakLabel =
    streak.current === 0 ? "No streak yet. Study today to start one." : lit ? `${days} streak. Nice work today.` : `${days} streak. Study today to keep it going.`;
  return (
    <div className="flex items-center">
      <Link href="/achievements" aria-label={streakLabel} title={streakLabel} className={cn(chip, lit ? "text-flame" : "text-muted")}>
        <Flame className={cn("size-[18px]", lit && "fill-current")} aria-hidden />
        <span aria-hidden>{streak.current}</span>
      </Link>
      <Link href="/achievements" aria-label={`${points.total.toLocaleString("en-US")} points`} title={`${points.total.toLocaleString("en-US")} points`} className={cn(chip, "text-fg-2")}>
        <Star className={cn("size-[18px]", points.total > 0 && "fill-gold text-gold")} aria-hidden />
        <span aria-hidden>{points.total.toLocaleString("en-US")}</span>
      </Link>
    </div>
  );
}
