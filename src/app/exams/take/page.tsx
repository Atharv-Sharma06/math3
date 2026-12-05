import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamTakeView } from "@/components/exam/exam-take-view";
import { PageSkeleton } from "@/components/exam/common";

export const metadata: Metadata = { title: "Taking exam" };

export default function ExamTakePage() {
  return (
    <Suspense fallback={<PageSkeleton label="Loading exam" />}>
      <ExamTakeView />
    </Suspense>
  );
}
