import type { Metadata } from "next";
import { Suspense } from "react";
import { DiagnosticView } from "@/components/exam/diagnostic-view";
import { PageSkeleton } from "@/components/exam/common";

export const metadata: Metadata = { title: "Diagnostic" };

export default function DiagnosticPage() {
  return (
    <Suspense fallback={<PageSkeleton label="Loading diagnostic" />}>
      <DiagnosticView />
    </Suspense>
  );
}
