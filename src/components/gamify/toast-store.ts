"use client";

import { create } from "zustand";
import type { BadgeIcon, BadgeTier } from "@/lib/gamify";

export interface Toast {
  id: number;
  title: string;
  body: string;
  /** A badge to show a medal for. */
  badge?: { icon: BadgeIcon; tier: BadgeTier };
  href?: string;
}

interface ToastState {
  toasts: Toast[];
  push: (t: Omit<Toast, "id">) => void;
  dismiss: (id: number) => void;
}

let nextId = 1;

export const useToasts = create<ToastState>((set) => ({
  toasts: [],
  // Keep at most three on screen; the oldest goes first.
  push: (t) => set((s) => ({ toasts: [...s.toasts, { ...t, id: nextId++ }].slice(-3) })),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) })),
}));
