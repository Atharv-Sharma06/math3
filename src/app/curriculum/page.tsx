import type { Metadata } from "next";
import { Suspense } from "react";
import { CurriculumExplorer } from "@/components/curriculum/curriculum-explorer";

export const metadata: Metadata = {
  title: "Curriculum",
  description: "All eight units of NC Math 3 Honors in Mr. Gloade's order, with lessons, skills and your progress.",
};

export default function CurriculumPage() {
  return (
    <Suspense fallback={null}>
      <CurriculumExplorer />
    </Suspense>
  );
}
