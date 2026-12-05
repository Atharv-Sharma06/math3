import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamResultsView } from "@/components/exam/results-view";
import { PageSkeleton } from "@/components/exam/common";

export const metadata: Metadata = { title: "Exam results" };

export default function ExamResultsPage() {
  return (
    <Suspense fallback={<PageSkeleton label="Loading results" />}>
      <ExamResultsView />
    </Suspense>
  );
}
