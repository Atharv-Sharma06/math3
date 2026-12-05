"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/panel";
import { useStudy } from "@/lib/store/store";
import { PageSkeleton } from "./common";
import { ExamRunner } from "./exam-runner";
import { sessionHref } from "./session";

export function ExamTakeView() {
  const id = useSearchParams()?.get("id") ?? "";
  const router = useRouter();
  const hydrated = useStudy((s) => s.hydrated);
  const session = useStudy((s) => s.exams.find((e) => e.id === id));
  const isDiagnostic = session?.config.kind === "diagnostic";

  useEffect(() => {
    if (isDiagnostic && session) router.replace(sessionHref(session));
  }, [isDiagnostic, session, router]);

  if (!hydrated) return <PageSkeleton label="Loading exam" />;
  if (!session) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-12">
        <EmptyState
          title="Exam not found"
          body="This exam is not saved in this browser. Start a new one from the exams page."
          action={
            <Button asChild variant="primary">
              <Link href="/exams">Back to exams</Link>
            </Button>
          }
        />
      </div>
    );
  }
  if (isDiagnostic) return <PageSkeleton label="Opening diagnostic" />;
  if (session.status !== "in-progress") {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-12">
        <EmptyState
          title="This exam was already submitted"
          body="Open the results to review it."
          action={
            <Button asChild variant="primary">
              <Link href={sessionHref(session)}>View results</Link>
            </Button>
          }
        />
      </div>
    );
  }
  return (
    <ExamRunner
      session={session}
      onSubmitted={(done) => router.push(sessionHref(done))}
      onExit={() => router.push("/exams")}
    />
  );
}
