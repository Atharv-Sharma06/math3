"use client";

import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/panel";
import { getSkill } from "@/lib/curriculum";
import { computeAllMastery, diagnoseStruggles } from "@/lib/mastery";
import { useStudy } from "@/lib/store/store";
import type { Difficulty } from "@/lib/questions/types";
import { cn } from "@/lib/utils";
import { configFromFixPlan, fixPlanFromDiagnosis, type FixPlan, type SessionConfig } from "./config";

function buildPlans(): { plans: FixPlan[]; openCount: number } {
  const st = useStudy.getState();
  const now = Date.now();
  const masteries = computeAllMastery(st.attempts, now);
  const plans = diagnoseStruggles(st.attempts, masteries, now)
    .map(fixPlanFromDiagnosis)
    .filter((p) => p.foundationSkillIds.length > 0)
    .slice(0, 3);
  const open = Object.values(st.mistakes).filter((m) => !m.resolved);
  const bySkill = new Map<string, number>();
  for (const m of open) bySkill.set(m.skillId, (bySkill.get(m.skillId) ?? 0) + 1);
  const covered = new Set(plans.flatMap((p) => [...p.foundationSkillIds, ...p.originalSkillIds]));
  for (const [skillId, n] of [...bySkill.entries()].sort((a, b) => b[1] - a[1])) {
    if (plans.length >= 4) break;
    if (covered.has(skillId) || !getSkill(skillId)) continue;
    const name = getSkill(skillId)!.name;
    plans.push({
      diagnosisId: `mistakes:${skillId}`,
      title: `Open mistakes in ${name}`,
      explanation: `You have ${n} open mistake${n === 1 ? "" : "s"} in "${name}". A short drill that starts a level easier will help you resolve ${n === 1 ? "it" : "them"}.`,
      foundationSkillIds: [skillId],
      originalSkillIds: [],
    });
  }
  return { plans, openCount: open.length };
}

export function FixIntro({
  focus,
  difficulty,
  length,
  urlKey,
  onStart,
}: {
  focus?: string;
  difficulty?: Difficulty;
  length: number | null;
  urlKey: string;
  onStart: (c: SessionConfig) => void;
}) {
  const [{ plans, openCount }] = useState(buildPlans);
  const [selected, setSelected] = useState(() => (plans.find((p) => p.diagnosisId === focus) ?? plans[0])?.diagnosisId);
  const crumbs = [{ label: "Practice", href: "/practice" }, { label: "Fix my weaknesses" }];

  if (plans.length === 0) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title="Fix my weaknesses" breadcrumbs={crumbs} />
        <EmptyState
          title="No weak spots found yet"
          body="This mode is driven by your wrong answers and open mistakes. Practice a few skills, and recurring errors will show up here with a plan to fix them."
          action={
            <Button asChild variant="primary">
              <Link href="/practice">Choose a skill to practice</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const plan = plans.find((p) => p.diagnosisId === selected) ?? plans[0]!;
  const names = (ids: string[]) => ids.map((i) => getSkill(i)?.name ?? i);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Fix my weaknesses"
        description={`Based on your recent mistakes. You have ${openCount} open mistake${openCount === 1 ? "" : "s"}.`}
        breadcrumbs={crumbs}
      />
      <fieldset className="grid grid-cols-[minmax(0,1fr)] gap-2">
        <legend className="mb-2 text-sm font-semibold text-fg">What we found</legend>
        {plans.map((p) => {
          const active = p.diagnosisId === plan.diagnosisId;
          return (
            <label
              key={p.diagnosisId}
              className={cn(
                "flex cursor-pointer gap-3 rounded-lg border p-3.5 transition-colors focus-within:ring-2 focus-within:ring-accent/40",
                active ? "border-accent bg-accent-soft/40" : "border-border hover:bg-surface-2",
              )}
            >
              <input type="radio" name="diagnosis" className="mt-1 accent-[var(--accent)]" checked={active} onChange={() => setSelected(p.diagnosisId)} />
              <span className="grid grid-cols-[minmax(0,1fr)] gap-1">
                <span className="text-sm font-medium text-fg">{p.title}</span>
                <span className="text-[13px] leading-relaxed text-fg-2">{p.explanation}</span>
                {p.tip && <span className="text-[13px] text-muted">Tip: {p.tip}</span>}
              </span>
            </label>
          );
        })}
      </fieldset>

      <section className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-1.5 border-t border-border pt-5 text-[13px] text-fg-2" aria-label="Drill plan">
        <h2 className="text-sm font-semibold text-fg">The drill</h2>
        <p>
          <span className="text-muted">1. Foundation drills: </span>
          {names(plan.foundationSkillIds).join(", ")}
        </p>
        {plan.originalSkillIds.length > 0 && (
          <p>
            <span className="text-muted">2. Back to the original skill: </span>
            {names(plan.originalSkillIds).join(", ")}
          </p>
        )}
        <p className="text-muted">Questions start one level easier than usual. Each independent correct answer moves your open mistakes toward resolved.</p>
      </section>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => onStart(configFromFixPlan(plan, { key: urlKey, difficulty, length }))}>
          Start targeted drill
        </Button>
        <Button asChild variant="ghost">
          <Link href="/mistakes">View mistake notebook</Link>
        </Button>
      </div>
    </div>
  );
}
