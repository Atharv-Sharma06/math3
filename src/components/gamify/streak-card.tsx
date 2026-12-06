"use client";

import { Check, Flame } from "lucide-react";
import Link from "next/link";
import { addDays, startOfDay } from "@/lib/mastery/dates";
import { useGamification } from "@/lib/gamify/use-gamification";
import { useNow } from "@/lib/store/hooks";
import { cn } from "@/lib/utils";

const WEEKDAY = ["S", "M", "T", "W", "T", "F", "S"];

/** Dashboard card: streak, the last seven days, points today and badges earned. */
export function StreakCard() {
  const { streak, days, points, pointsToday, earnedTotal, badgeTotal } = useGamification();
  const now = useNow();
  const today = startOfDay(now);
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const ts = addDays(today, i - 6);
    return { ts, active: days.has(ts), isToday: ts === today, letter: WEEKDAY[new Date(ts).getDay()] };
  });
  const lit = streak.current > 0;
  const headline =
    streak.current === 0
      ? "Start a streak today"
      : `${streak.current}-day streak`;
  const sub =
    streak.current === 0
      ? "Answer a question, open a lesson or review a card to begin."
      : streak.todayDone
        ? streak.current >= streak.longest
          ? "That is your longest yet. Keep going."
          : `Nice work today. Your best is ${streak.longest} days.`
        : "Do one thing today to keep it going.";
  return (
    <section aria-label="Streak and points" className="rounded-lg border border-border bg-surface p-4 shadow-card sm:p-5">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-full", lit ? "bg-flame/15 text-flame" : "bg-surface-2 text-faint")}>
            <Flame className={cn("size-8", lit && streak.todayDone && "fill-current")} aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-[22px] font-black leading-tight text-fg">{headline}</p>
            <p className="text-[14px] text-muted">{sub}</p>
          </div>
        </div>

        <ol aria-label="The last seven days" className="flex items-center gap-1.5">
          {last7.map((d) => (
            <li key={d.ts} className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border-2",
                  d.active ? "border-flame bg-flame text-white" : d.isToday ? "border-dashed border-flame/60 text-flame" : "border-border text-transparent",
                )}
              >
                {d.active ? <Check className="size-4" strokeWidth={3} aria-hidden /> : <span className="size-4" />}
                <span className="sr-only">
                  {new Date(d.ts).toLocaleDateString(undefined, { weekday: "long" })}: {d.active ? "studied" : d.isToday ? "not yet" : "no activity"}
                </span>
              </span>
              <span className={cn("text-[11.5px] font-bold", d.isToday ? "text-fg" : "text-muted")} aria-hidden>
                {d.letter}
              </span>
            </li>
          ))}
        </ol>

        <dl className="ml-auto flex items-center gap-6">
          <div>
            <dt className="text-[12px] font-bold text-muted">Points</dt>
            <dd className="text-[20px] font-black leading-tight tabular-nums text-fg">
              {points.total.toLocaleString("en-US")}
              {pointsToday > 0 && <span className="ml-1.5 text-[13px] font-bold text-success">+{pointsToday.toLocaleString("en-US")} today</span>}
            </dd>
          </div>
          <div>
            <dt className="text-[12px] font-bold text-muted">Badges</dt>
            <dd className="text-[20px] font-black leading-tight tabular-nums text-fg">
              <Link href="/achievements" className="hover:text-accent-text hover:underline">
                {earnedTotal} <span className="text-[13px] font-bold text-muted">of {badgeTotal}</span>
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
