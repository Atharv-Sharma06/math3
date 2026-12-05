import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeRoot, PracticeSkeleton } from "@/components/practice-session/practice-root";

export const metadata: Metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-8 md:py-8">
      <Suspense fallback={<PracticeSkeleton />}>
        <PracticeRoot />
      </Suspense>
    </div>
  );
}
