"use client";

import { useEffect } from "react";
import { describeBadge } from "@/lib/gamify";
import { useGamification } from "@/lib/gamify/use-gamification";
import { useToasts } from "./toast-store";

const SEEN_KEY = "m3-badges-seen";

function readSeen(): string[] | null {
  try {
    const raw = localStorage.getItem(SEEN_KEY);
    if (raw === null) return null;
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : null;
  } catch {
    return null;
  }
}

function writeSeen(keys: string[]) {
  try {
    localStorage.setItem(SEEN_KEY, JSON.stringify(keys));
  } catch {
    /* private window or storage full: badges still show on the Achievements page */
  }
}

/**
 * Pops up a notice when a new badge is earned. The first time it runs, the badges
 * already earned are treated as seen, so nobody gets a flood of old badges.
 */
export function BadgeWatcher() {
  const { hydrated, earned } = useGamification();
  const push = useToasts((s) => s.push);

  useEffect(() => {
    if (!hydrated) return;
    const seen = readSeen();
    if (seen === null) {
      writeSeen(earned);
      return;
    }
    const fresh = earned.filter((k) => !seen.includes(k));
    if (fresh.length === 0) return;
    writeSeen([...seen, ...fresh]);
    const described = fresh.map(describeBadge).filter((d): d is NonNullable<typeof d> => d !== null);
    if (described.length === 0) return;
    if (described.length > 2) {
      push({ title: "New badges", body: `You earned ${described.length} new badges`, badge: { icon: described[0].family.icon, tier: described[0].tier }, href: "/achievements" });
      return;
    }
    for (const d of described) {
      push({ title: `${d.family.name}: new badge`, body: `${d.name}. ${d.description}.`, badge: { icon: d.family.icon, tier: d.tier }, href: "/achievements" });
    }
  }, [hydrated, earned, push]);

  return null;
}
