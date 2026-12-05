"use client";

import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { MathText } from "@/components/math/math-text";
import { Tex } from "@/components/math/tex";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Meter } from "@/components/ui/meter";
import { getLessonContent } from "@/content/lessons";
import { FORMULAS } from "@/content/formulas";
import { dependentsOf, getLesson, getSkill, getUnit, primaryLessonForSkill } from "@/lib/curriculum";
import { masteryOf, type MasteryMap, type SkillStatus } from "@/lib/mastery";
import { difficultyLabel } from "@/lib/questions/types";
import { misconceptionInfo } from "@/lib/questions/misconceptions";
import { cn, pct, relativeDay } from "@/lib/utils";
import { ancestorsOf, descendantsOf, weakestBlockingPrerequisite } from "./graph-utils";
import { STATUS_HINT, STATUS_LABEL, StatusIcon } from "./status";

function Section({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("border-t border-border px-4 py-3.5", className)}>
      <h3 className="mb-2 text-[13px] font-semibold text-fg">{title}</h3>
      {children}
    </section>
  );
}

function SkillRow({
  id,
  masteries,
  hydrated,
  onSelect,
  flag,
}: {
  id: string;
  masteries: MasteryMap;
  hydrated: boolean;
  onSelect: (id: string) => void;
  flag?: ReactNode;
}) {
  const s = getSkill(id);
  if (!s) return null;
  const m = masteryOf(masteries, id);
  const status: SkillStatus = hydrated ? m.status : "untested";
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(id)}
        className="flex min-h-9 w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-[13px] text-fg transition-colors hover:bg-surface-2"
      >
        <StatusIcon status={status} size={16} />
        <span className="min-w-0 flex-1 leading-snug">{s.name}</span>
        {flag}
        {hydrated && <span className="shrink-0 text-[12px] text-muted">{STATUS_LABEL[status]}</span>}
      </button>
    </li>
  );
}

function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-[12px] text-muted">{label}</dt>
      <dd className="mt-0.5 text-[13px] font-medium tabular-nums text-fg">{value}</dd>
    </div>
  );
}

export interface SkillDetailProps {
  skillId: string;
  masteries: MasteryMap;
  hydrated: boolean;
  now: number;
  onSelect: (id: string) => void;
  onClose: () => void;
  /** Increment to move focus to the heading (after keyboard activation). */
  focusToken?: number;
}

export function SkillDetail({ skillId, masteries, hydrated, now, onSelect, onClose, focusToken = 0 }: SkillDetailProps) {
  const skill = getSkill(skillId);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focusToken > 0) headingRef.current?.focus();
  }, [focusToken, skillId]);

  const m = masteryOf(masteries, skillId);
  const primary = primaryLessonForSkill(skillId);
  const intuition = primary ? getLessonContent(primary.id)?.intuition : undefined;
  const formulas = useMemo(() => FORMULAS.filter((f) => f.skillIds.includes(skillId)), [skillId]);
  const unlocks = useMemo(() => dependentsOf(skillId), [skillId]);
  const weakPrereq = hydrated ? weakestBlockingPrerequisite(skillId, masteries) : undefined;
  const weakPrereqSkill = weakPrereq ? getSkill(weakPrereq) : undefined;
  if (!skill) return null;

  const unit = getUnit(skill.group);
  const unitLabel = skill.group === "f" ? "Foundations" : `Unit ${unit?.number} · ${unit?.shortTitle}`;
  const status: SkillStatus = m.status;
  const related = skill.related.filter((r) => getSkill(r) && !unlocks.some((u) => u.id === r));
  const lessons = skill.lessonIds.map((id) => getLesson(id)).filter((l): l is NonNullable<typeof l> => !!l);
  const allPrereqs = ancestorsOf(skillId).size;
  const allUnlocks = descendantsOf(skillId).size;

  return (
    <div className="flex min-h-0 flex-col" data-testid="skill-detail" data-skill-id={skillId}>
      <header className="flex items-start justify-between gap-3 px-4 pb-3 pt-4">
        <div className="min-w-0">
          <p className="text-[12px] text-muted">{unitLabel}</p>
          <h2 ref={headingRef} tabIndex={-1} className="mt-0.5 text-[17px] font-semibold leading-snug tracking-tight text-fg outline-none">
            {skill.name}
          </h2>
          {skill.supplemental && <p className="mt-1 text-[12px] text-muted">Added beyond class materials</p>}
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Close details" onClick={onClose} className="-mr-1 -mt-1 size-9 sm:size-8">
          <X />
        </Button>
      </header>

      <div className="flex flex-col gap-2 px-4 pb-4">
        {weakPrereqSkill ? (
          <>
            <Button asChild variant="primary" size="lg" className="h-auto min-h-10 justify-between py-2 text-left">
              <Link href={`/practice?skill=${encodeURIComponent(weakPrereqSkill.id)}`}>
                <span className="whitespace-normal">Practice {weakPrereqSkill.name} first</span>
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="md">
              <Link href={`/practice?skill=${encodeURIComponent(skillId)}`}>Practice this skill anyway</Link>
            </Button>
          </>
        ) : (
          <Button asChild variant="primary" size="lg" className="justify-between">
            <Link href={`/practice?skill=${encodeURIComponent(skillId)}`}>
              <span>Practice this skill</span>
              <ArrowRight />
            </Link>
          </Button>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <Section title="Concept">
          <MathText className="text-[14px] leading-relaxed text-fg-2">{skill.description}</MathText>
          {(intuition || primary) && (
            <div className="mt-3 rounded-md bg-surface-2 px-3 py-2.5">
              <p className="mb-1 text-[12px] text-muted">
                The idea, from {primary ? `“${primary.title}”` : "the lesson"}
              </p>
              <MathText className="font-serif text-[15px] leading-relaxed text-fg">{intuition ?? primary?.summary ?? ""}</MathText>
            </div>
          )}
        </Section>

        <Section title="Your mastery">
          {!hydrated ? (
            <div className="space-y-2" aria-busy="true" aria-label="Loading your progress">
              <div className="h-4 w-40 animate-pulse rounded bg-surface-3" />
              <div className="h-1.5 w-full animate-pulse rounded-full bg-surface-3" />
              <div className="h-4 w-56 animate-pulse rounded bg-surface-3" />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <StatusIcon status={status} size={18} />
                <span className="text-[14px] font-medium text-fg">{STATUS_LABEL[status]}</span>
                <span className="text-[13px] text-muted">{STATUS_HINT[status]}</span>
              </div>
              {m.attempts > 0 ? (
                <div className="mt-2.5 flex items-center gap-3">
                  <Meter
                    value={m.estimate}
                    label={`Mastery estimate ${pct(m.estimate)}`}
                    tone={status === "weak" ? "danger" : status === "insufficient" || status === "developing" ? "muted" : "accent"}
                  />
                  <span className="w-10 shrink-0 text-right text-[14px] font-semibold tabular-nums text-fg">{pct(m.estimate)}</span>
                </div>
              ) : (
                <p className="mt-2 text-[13px] text-muted">No answers yet. Practice this skill to start your estimate.</p>
              )}
              {m.attempts > 0 && (
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  <Stat label="Answers" value={`${m.attempts} (${m.correct} right, ${m.incorrect} wrong)`} />
                  <Stat label="Without hints" value={m.independentCorrect} />
                  <Stat label="Last practiced" value={m.lastPracticed ? relativeDay(m.lastPracticed, now) : "Never"} />
                  <Stat label="Recommended level" value={difficultyLabel(m.recommendedDifficulty)} />
                  <Stat label="Evidence" value={pct(m.confidence)} />
                  <Stat
                    label="Review"
                    value={m.reviewDue ? "Due now" : m.nextReviewAt ? relativeDay(m.nextReviewAt, now) : "Not scheduled"}
                  />
                </dl>
              )}
              {m.topMisconceptions.length > 0 && (
                <div className="mt-3">
                  <p className="text-[12px] text-muted">Mistakes to watch</p>
                  <ul className="mt-1 space-y-0.5">
                    {m.topMisconceptions.slice(0, 2).map((t) => (
                      <li key={t.id} className="text-[13px] text-fg-2">
                        {misconceptionInfo(t.id).label}
                        <span className="text-muted tabular-nums"> ({t.count})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </Section>

        <Section title="What you need first">
          {skill.prerequisites.length === 0 ? (
            <p className="text-[13px] text-muted">No prerequisites. You can start here.</p>
          ) : (
            <>
              <ul className="-mx-1.5">
                {skill.prerequisites.map((p) => {
                  const weak = hydrated && masteryOf(masteries, p).status === "weak";
                  return (
                    <SkillRow
                      key={p}
                      id={p}
                      masteries={masteries}
                      hydrated={hydrated}
                      onSelect={onSelect}
                      flag={weak ? <Badge tone="danger">Study this first</Badge> : undefined}
                    />
                  );
                })}
              </ul>
              {allPrereqs > skill.prerequisites.length && (
                <p className="mt-1.5 text-[12px] text-muted">
                  {allPrereqs} skills lead up to this one. Hover or focus the node to see the whole chain.
                </p>
              )}
            </>
          )}
        </Section>

        {(unlocks.length > 0 || related.length > 0) && (
          <Section title="Related concepts">
            {unlocks.length > 0 && (
              <div>
                <p className="text-[12px] text-muted">
                  Unlocks{allUnlocks > unlocks.length ? ` (${allUnlocks} skills build on this in total)` : ""}
                </p>
                <ul className="-mx-1.5 mt-0.5">
                  {unlocks.map((u) => (
                    <SkillRow key={u.id} id={u.id} masteries={masteries} hydrated={hydrated} onSelect={onSelect} />
                  ))}
                </ul>
              </div>
            )}
            {related.length > 0 && (
              <div className={unlocks.length ? "mt-2.5" : undefined}>
                <p className="text-[12px] text-muted">Connected</p>
                <ul className="-mx-1.5 mt-0.5">
                  {related.map((r) => (
                    <SkillRow key={r} id={r} masteries={masteries} hydrated={hydrated} onSelect={onSelect} />
                  ))}
                </ul>
              </div>
            )}
          </Section>
        )}

        {lessons.length > 0 && (
          <Section title="Lessons">
            <ul className="-mx-1.5">
              {lessons.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/learn/${l.id}`}
                    className="flex min-h-9 items-center gap-2 rounded-md px-1.5 py-1 text-[13px] text-fg transition-colors hover:bg-surface-2"
                  >
                    <span className="min-w-0 flex-1 leading-snug">{l.title}</span>
                    <span className="shrink-0 text-[12px] text-muted">
                      {getUnit(l.unitId)?.shortTitle ? `Unit ${getUnit(l.unitId)?.number} · ` : ""}
                      {l.day}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {formulas.length > 0 && (
          <Section title="Formulas">
            <ul className="space-y-2">
              {formulas.map((f) => (
                <li key={f.id}>
                  <Link
                    href={`/formulas?f=${encodeURIComponent(f.id)}`}
                    className="block rounded-md border border-border px-3 py-2 transition-colors hover:border-border-strong hover:bg-surface-2"
                  >
                    <span className="block text-[13px] font-medium text-fg">{f.name}</span>
                    <span className="mt-1 block overflow-x-auto text-[14px] text-fg-2">
                      <Tex>{f.latex}</Tex>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </div>
  );
}
