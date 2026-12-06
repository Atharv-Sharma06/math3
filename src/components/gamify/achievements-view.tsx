"use client";

import { Flame, Star } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/shell/page-header";
import { Meter } from "@/components/ui/meter";
import { Panel, SectionHeader } from "@/components/ui/panel";
import { SKILLS } from "@/lib/curriculum";
import { ALL_LEVELS, LEVEL_META, POINT_RULES, TIERS, TIER_LABEL, countWithUnit, levelCounts, recentWeeks, type FamilyResult } from "@/lib/gamify";
import { useGamification } from "@/lib/gamify/use-gamification";
import { useMasteries } from "@/lib/store/hooks";
import { useNow } from "@/lib/store/hooks";
import { cn } from "@/lib/utils";
import { LevelIcon } from "./level-icon";
import { Medal } from "./medal";

const SKILL_IDS = SKILLS.map((s) => s.id);
const WEEKDAYS = ["Mon", "", "Wed", "", "Fri", "", "Sun"];
const WEEKS = 12;

export function AchievementsView() {
  const g = useGamification();
  const masteries = useMasteries();
  const now = useNow();
  const counts = levelCounts(masteries, SKILL_IDS);
  const mastered = counts.mastered;

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 md:px-8 md:py-8">
      <PageHeader
        title="Achievements"
        description="Your points, streak, badges and skill levels. They come from what you actually do in the app, so there is nothing to claim and nothing to fake."
        breadcrumbs={[{ label: "Overview", href: "/" }, { label: "Achievements" }]}
      />

      {!g.hydrated ? (
        <div aria-busy="true" aria-label="Loading your progress" className="h-64 rounded-lg bg-surface-2" />
      ) : (
        <div className="space-y-10">
          <section aria-label="Summary" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Tile label="Points" value={g.points.total.toLocaleString("en-US")} note={g.pointsToday > 0 ? `+${g.pointsToday.toLocaleString("en-US")} today` : "Earn them by answering"} icon={<Star className={cn("size-5", g.points.total > 0 ? "fill-gold text-gold" : "text-faint")} aria-hidden />} />
            <Tile label="Streak" value={`${g.streak.current} ${g.streak.current === 1 ? "day" : "days"}`} note={`Best: ${g.streak.longest} ${g.streak.longest === 1 ? "day" : "days"}`} icon={<Flame className={cn("size-5", g.streak.current > 0 ? "text-flame" : "text-faint", g.streak.todayDone && "fill-current")} aria-hidden />} />
            <Tile label="Badges" value={`${g.earnedTotal} of ${g.badgeTotal}`} note="Four tiers of each" icon={<Medal icon="trophy" tier="gold" earned={g.earnedTotal > 0} size="sm" />} />
            <Tile label="Skills mastered" value={`${mastered} of ${SKILL_IDS.length}`} note="Level: Mastered" icon={<LevelIcon level="mastered" size={22} />} />
          </section>

          <section aria-labelledby="streak-h">
            <SectionHeader title={<span id="streak-h">Study calendar</span>} description={g.streak.atRisk ? "Your streak is still alive. Do one thing today to keep it." : "A day counts when you answer a question, open a lesson, review a card or take an exam."} />
            <Panel className="mt-3 overflow-x-auto p-4">
              <Calendar days={g.days} now={now} />
              <p className="mt-3 text-[13px] text-muted">
                {g.streak.daysActive} {g.streak.daysActive === 1 ? "day" : "days"} studied in all.
              </p>
            </Panel>
          </section>

          <section aria-labelledby="levels-h">
            <SectionHeader title={<span id="levels-h">Skill levels</span>} description="Every skill climbs four levels as you answer questions on your own. Levels can slip if you stop practicing, so come back and review." />
            <Panel className="mt-3 p-4 sm:p-5">
              <div className="flex h-3 overflow-hidden rounded-full bg-surface-3" role="img" aria-label={`Skills by level: ${ALL_LEVELS.map((l) => `${counts[l]} ${LEVEL_META[l].label}`).join(", ")}`}>
                {(["mastered", "proficient", "familiar", "attempted", "review"] as const).map((l) =>
                  counts[l] > 0 ? <span key={l} className={cn("h-full", BAR[l])} style={{ width: `${(counts[l] / SKILL_IDS.length) * 100}%` }} /> : null,
                )}
              </div>
              <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {ALL_LEVELS.map((l) => (
                  <li key={l} className="flex items-start gap-3">
                    <LevelIcon level={l} size={26} className="mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-[15px] font-bold text-fg">
                        {LEVEL_META[l].label} <span className="tabular-nums text-muted">· {counts[l]}</span>
                      </p>
                      <p className="text-[13.5px] leading-snug text-muted">{LEVEL_META[l].description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13.5px] text-muted">
                See each skill on the <Link href="/map" className="font-bold text-accent-text hover:underline">Knowledge Map</Link>, or the levels beside every lesson in the{" "}
                <Link href="/curriculum" className="font-bold text-accent-text hover:underline">Curriculum</Link>.
              </p>
            </Panel>
          </section>

          <section aria-labelledby="badges-h">
            <SectionHeader title={<span id="badges-h">Badges</span>} description="Each badge has four tiers: bronze, silver, gold and platinum. Once you earn one, it is yours to keep." />
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {g.badges.map((r) => (
                <li key={r.family.id}>
                  <FamilyCard result={r} />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="points-h">
            <SectionHeader title={<span id="points-h">How points work</span>} description="Harder questions and doing it on your own earn more." />
            <Panel className="mt-3 grid gap-6 p-4 sm:p-5 md:grid-cols-2">
              <ul className="space-y-1.5 text-[14.5px] text-fg-2">
                <Rule n={`${POINT_RULES.baseAnswer}–${POINT_RULES.baseAnswer + 4 * POINT_RULES.perDifficulty}`} text="for a correct answer on your own (more for harder questions)" />
                <Rule n={`half`} text="if you used a hint, and none if you looked at the solution" />
                <Rule n={POINT_RULES.sectionRead} text="for each lesson section you read" />
                <Rule n={POINT_RULES.exampleDone} text="for each worked example you finish" />
                <Rule n={POINT_RULES.lessonCompleted} text="for finishing a lesson" />
                <Rule n={POINT_RULES.flashcardReview} text="for each flashcard you review (not for “Again”)" />
                <Rule n={POINT_RULES.mistakeFixed} text="for fixing a mistake for good" />
                <Rule n={POINT_RULES.examFinished} text="for finishing an exam" />
              </ul>
              <div>
                <p className="text-[13px] font-bold text-muted">Where your {g.points.total.toLocaleString("en-US")} points came from</p>
                <dl className="mt-2 space-y-2">
                  {(
                    [
                      ["Answers", g.points.parts.answers],
                      ["Lessons", g.points.parts.lessons],
                      ["Flashcards", g.points.parts.flashcards],
                      ["Fixed mistakes", g.points.parts.mistakes],
                      ["Exams", g.points.parts.exams],
                    ] as const
                  ).map(([label, n]) => (
                    <div key={label}>
                      <div className="flex justify-between text-[14px]">
                        <dt className="font-bold text-fg">{label}</dt>
                        <dd className="tabular-nums text-fg-2">{n.toLocaleString("en-US")}</dd>
                      </div>
                      <Meter value={g.points.total ? n / g.points.total : 0} label={`${label} share of points`} className="mt-1 h-1.5" />
                    </div>
                  ))}
                </dl>
              </div>
            </Panel>
          </section>
        </div>
      )}
    </div>
  );
}

const BAR: Record<string, string> = {
  mastered: "bg-m-mastered",
  proficient: "bg-accent",
  familiar: "bg-m-developing",
  attempted: "bg-gold",
  review: "bg-accent/40",
};

function Tile({ label, value, note, icon }: { label: string; value: string; note: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-bold text-muted">{label}</p>
        {icon}
      </div>
      <p className="mt-1 text-[24px] font-black leading-tight tabular-nums text-fg">{value}</p>
      <p className="text-[13px] text-muted">{note}</p>
    </div>
  );
}

function Rule({ n, text }: { n: number | string; text: string }) {
  return (
    <li className="flex gap-2">
      <span className="w-12 shrink-0 text-right font-black tabular-nums text-accent-text">{typeof n === "number" ? `+${n}` : n}</span>
      <span>{text}</span>
    </li>
  );
}

function FamilyCard({ result }: { result: FamilyResult }) {
  const { family, tiers, next, value, progress, earnedCount } = result;
  return (
    <Panel className="h-full p-4">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-bold text-fg">{family.name}</h3>
          <p className="text-[13.5px] leading-snug text-muted">{family.blurb}</p>
        </div>
        <span className="shrink-0 text-[12.5px] font-bold tabular-nums text-muted">{earnedCount} of {tiers.length}</span>
      </div>
      <ol className="mt-3 flex items-start justify-between gap-2" aria-label={`${family.name} tiers`}>
        {tiers.map((t, i) => (
          <li key={t.tier} className="flex w-1/4 min-w-0 flex-col items-center gap-1 text-center">
            <Medal icon={family.icon} tier={TIERS[i]} earned={t.earned} />
            <span className="text-[12px] font-bold leading-tight text-fg">{t.name}</span>
            <span className="text-[11.5px] leading-tight text-muted">
              {TIER_LABEL[t.tier]}
              <span className="sr-only">: {t.earned ? "earned" : "not yet"}, {t.description}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-3 border-t border-border pt-3">
        {next ? (
          <>
            <p className="mb-1 text-[13px] text-fg-2">
              Next: <span className="font-bold">{next.name}</span>. {value.toLocaleString("en-US")} of {countWithUnit(family, next.goal)}.
            </p>
            <Meter value={progress} label={`${family.name}: progress to ${next.name}`} />
          </>
        ) : (
          <p className="text-[13px] font-bold text-success">All four earned.</p>
        )}
      </div>
    </Panel>
  );
}

function Calendar({ days, now }: { days: ReadonlySet<number>; now: number }) {
  const weeks = recentWeeks(days, now, WEEKS);
  return (
    <div className="flex gap-1.5" role="img" aria-label={`Study calendar for the last ${WEEKS} weeks`}>
      <div className="mr-1 grid grid-rows-7 gap-1.5 pt-0.5 text-[11px] font-bold text-muted" aria-hidden>
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="flex h-5 items-center">
            {d}
          </span>
        ))}
      </div>
      {weeks.map((col, i) => (
        <div key={i} className="grid grid-rows-7 gap-1.5">
          {col.map((d) => (
            <span
              key={d.ts}
              title={new Date(d.ts).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }) + (d.active ? ": studied" : "")}
              className={cn(
                "size-5 rounded-[5px]",
                d.isFuture ? "bg-transparent" : d.active ? "bg-flame" : "bg-surface-3",
                d.isToday && "ring-2 ring-fg/60 ring-offset-1 ring-offset-surface",
              )}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
