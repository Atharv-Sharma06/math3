import { useStudy } from "@/lib/store/store";

/** Suspend / unsuspend any card (including never-reviewed ones). */
export function setCardSuspended(cardId: string, suspended: boolean): void {
  useStudy.getState().suspendCard(cardId, suspended);
}
