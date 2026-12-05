import type { Metadata } from "next";
import { Suspense } from "react";
import { PlannerView } from "@/components/planner/planner-view";

export const metadata: Metadata = { title: "Study planner" };

export default function PlannerPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-8 md:py-8">
      <Suspense fallback={null}>
        <PlannerView />
      </Suspense>
    </div>
  );
}
