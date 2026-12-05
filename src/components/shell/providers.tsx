"use client";

import { useEffect, type ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StorageWarning, UpdatePrompt } from "@/components/offline/offline-ui";
import { startOffline } from "@/lib/offline/sw-client";
import { useStudy } from "@/lib/store/store";

/** Loads local progress from IndexedDB and keeps theme / motion classes in sync with settings. */
export function Providers({ children }: { children: ReactNode }) {
  const hydrate = useStudy((s) => s.hydrate);
  const hydrated = useStudy((s) => s.hydrated);
  const theme = useStudy((s) => s.settings.theme);
  const reducedMotion = useStudy((s) => s.settings.reducedMotion);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  // Offline support: service worker registration (production only) + connectivity tracking.
  useEffect(() => {
    startOffline();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      root.classList.toggle("dark", dark);
      root.style.colorScheme = dark ? "dark" : "light";
    };
    apply();
    try {
      localStorage.setItem("m3-theme", theme);
    } catch {}
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.classList.toggle("reduce-motion", reducedMotion === "on");
    try {
      localStorage.setItem("m3-reduced-motion", reducedMotion);
    } catch {}
  }, [reducedMotion, hydrated]);

  return (
    <TooltipProvider>
      {children}
      <UpdatePrompt />
      <StorageWarning />
    </TooltipProvider>
  );
}
