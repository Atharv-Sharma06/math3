import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamsHub } from "@/components/exam/exams-hub";
import { PageSkeleton } from "@/components/exam/common";

export const metadata: Metadata = { title: "Exams" };

export default function ExamsPage() {
  return (
    <Suspense fallback={<PageSkeleton label="Loading exams" />}>
      <ExamsHub />
    </Suspense>
  );
}
