import { formatInterval } from "@/lib/srs/scheduler";
import type { CardState } from "@/lib/srs/types";

/** Short, honest description of a card's schedule state. */
export function scheduleLabel(cs: CardState | undefined, now: number): { text: string; tone: "neutral" | "accent" | "warning" | "success" } {
  if (!cs || (cs.phase === "new" && !cs.suspended)) return { text: "New", tone: "accent" };
  if (cs.suspended) return { text: "Suspended", tone: "neutral" };
  if (cs.due <= now) return { text: cs.phase === "review" ? "Due now" : "Learning, due now", tone: "warning" };
  return { text: `Due in ${formatInterval(cs.due - now)}`, tone: cs.phase === "review" ? "success" : "neutral" };
}
