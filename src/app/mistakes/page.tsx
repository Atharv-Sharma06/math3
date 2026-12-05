import type { Metadata } from "next";
import { MistakesView } from "@/components/mistakes/mistakes-view";

export const metadata: Metadata = { title: "Mistake notebook" };

export default function MistakesPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-8 md:py-8">
      <MistakesView />
    </div>
  );
}
