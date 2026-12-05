"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { GO_CHORDS } from "./nav";

export function isTypingTarget(t: EventTarget | null): boolean {
  if (!(t instanceof HTMLElement)) return false;
  const tag = t.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    tag === "MATH-FIELD" ||
    t.isContentEditable ||
    t.closest("math-field") !== null
  );
}

interface Options {
  onTogglePalette: () => void;
  onOpenShortcuts: () => void;
}

/** Cmd/Ctrl+K, "/" and "?" plus "g then <letter>" navigation chords. */
export function useGlobalShortcuts({ onTogglePalette, onOpenShortcuts }: Options) {
  const router = useRouter();
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);
  const armed = useRef(false);
  const cb = useRef({ onTogglePalette, onOpenShortcuts });
  useEffect(() => {
    cb.current = { onTogglePalette, onOpenShortcuts };
  });

  useEffect(() => {
    const disarm = () => {
      armed.current = false;
      if (pending.current) clearTimeout(pending.current);
      pending.current = null;
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        disarm();
        cb.current.onTogglePalette();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
      if (isTypingTarget(e.target)) return;
      if (document.querySelector('[role="dialog"]')) return;

      if (armed.current) {
        const dest = GO_CHORDS[e.key.toLowerCase()];
        disarm();
        if (dest) {
          e.preventDefault();
          router.push(dest.href);
        }
        return;
      }
      if (e.key === "/") {
        e.preventDefault();
        cb.current.onTogglePalette();
      } else if (e.key === "?") {
        e.preventDefault();
        cb.current.onOpenShortcuts();
      } else if (e.key.toLowerCase() === "g" && !e.shiftKey) {
        armed.current = true;
        pending.current = setTimeout(disarm, 1200);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      disarm();
    };
  }, [router]);
}
