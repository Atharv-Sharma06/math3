import type { Metadata } from "next";
import { AchievementsView } from "@/components/gamify/achievements-view";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Your points, study streak, badges and skill levels.",
};

export default function AchievementsPage() {
  return <AchievementsView />;
}
