"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { PageHeader } from "@/components/shell/page-header";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/panel";
import { computeAllMastery } from "@/lib/mastery";
import { useStudy } from "@/lib/store/store";
import { buildConfig, hasSessionParams, readParams, parseDifficulty, parseLength, type RawParams, type SessionConfig } from "./config";
import { FixIntro } from "./fix-intro";
import { PracticeHub } from "./hub";
import { ActiveSession } from "./session";

export function PracticeSkeleton() {
  return (
    <div className="mx-auto max-w-4xl" aria-busy="true" aria-label="Loading practice">
      <div className="mb-6 h-8 w-48 animate-pulse rounded-md bg-surface-2" />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-12 animate-pulse rounded-md bg-surface-2" />
        ))}
      </div>
    </div>
  );
}

export function PracticeRoot() {
  const sp = useSearchParams();
  const raw = readParams((k) => sp.get(k));
  const key = sp.toString();
  const hydrated = useStudy((s) => s.hydrated);
  if (!hasSessionParams(raw)) return <PracticeHub />;
  if (!hydrated) return <PracticeSkeleton />;
  return <SessionHost key={key} raw={raw} urlKey={key} />;
}

function SessionHost({ raw, urlKey }: { raw: RawParams; urlKey: string }) {
  const [run, setRun] = useState(0);
  return <SessionHostRun key={run} raw={raw} urlKey={`${urlKey}#${run}`} onRestart={() => setRun((r) => r + 1)} />;
}

function SessionHostRun({ raw, urlKey, onRestart }: { raw: RawParams; urlKey: string; onRestart: () => void }) {
  const [built] = useState(() => {
    const st = useStudy.getState();
    return { result: buildConfig(raw, { masteries: computeAllMastery(st.attempts, Date.now()), settings: st.settings }, urlKey), settings: st.settings };
  });
  const [started, setStarted] = useState<SessionConfig | null>(null);
  const r = built.result;

  if (started) return <ActiveSession config={started} onRestart={onRestart} />;

  if (!r.ok && r.error === "fix-needs-plan") {
    return (
      <FixIntro
        focus={raw.focus}
        difficulty={parseDifficulty(raw.difficulty, built.settings)}
        length={parseLength(raw.length)}
        urlKey={urlKey}
        onStart={setStarted}
      />
    );
  }
  if (!r.ok) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title="Practice" breadcrumbs={[{ label: "Practice", href: "/practice" }]} />
        <EmptyState title={r.error} body="Choose a skill from the practice list." action={<Button asChild><Link href="/practice">Back to practice</Link></Button>} />
      </div>
    );
  }
  if (r.config.skillIds.length === 0) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title={r.config.title} breadcrumbs={[{ label: "Practice", href: "/practice" }, { label: r.config.title }]} />
        <EmptyState
          title={r.config.kind === "review" ? "Nothing is due for review" : "No questions available"}
          body={
            r.config.kind === "review"
              ? "Skills show up here when your predicted retention drops. Practice a few skills first and they will appear after some time."
              : "There are no question types for this selection."
          }
          action={<Button asChild variant="primary"><Link href="/practice">Choose a skill</Link></Button>}
        />
      </div>
    );
  }
  return <ActiveSession config={r.config} onRestart={onRestart} />;
}
