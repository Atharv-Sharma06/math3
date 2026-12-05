"use client";

import { useEffect, useState } from "react";
import { useStudy } from "@/lib/store/store";

/** openLesson + last location once the store is ready, and visible-tab time flushed every 30 s. */
export function useLessonTracking(lessonId: string, title: string) {
  const hydrated = useStudy((s) => s.hydrated);

  useEffect(() => {
    if (!hydrated) return;
    const s = useStudy.getState();
    s.openLesson(lessonId);
    s.setLastLocation(`/learn/${lessonId}`, title);
  }, [hydrated, lessonId, title]);

  useEffect(() => {
    if (!hydrated) return;
    let visibleSince: number | null = document.visibilityState === "visible" ? Date.now() : null;
    let acc = 0;
    const flush = () => {
      const now = Date.now();
      if (visibleSince !== null) {
        acc += now - visibleSince;
        visibleSince = now;
      }
      if (acc >= 1000) {
        useStudy.getState().addLessonTime(lessonId, acc);
        acc = 0;
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        flush();
        visibleSince = null;
      } else if (visibleSince === null) {
        visibleSince = Date.now();
      }
    };
    const interval = setInterval(flush, 30_000);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flush);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [hydrated, lessonId]);
}

/** Marks each lesson section as seen once it scrolls into the upper part of the viewport. */
export function useSectionTracking(lessonId: string, sectionIds: string[]) {
  const hydrated = useStudy((s) => s.hydrated);
  const key = sectionIds.join("|");
  useEffect(() => {
    if (!hydrated || typeof IntersectionObserver === "undefined") return;
    const seen = new Set<string>();
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-section-id]"));
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = (e.target as HTMLElement).dataset.sectionId;
          if (!id || seen.has(id)) continue;
          seen.add(id);
          useStudy.getState().markSection(lessonId, id);
          obs.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -35% 0px", threshold: 0 },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [hydrated, lessonId, key]);
}

/** The id of the last anchor whose top has passed the reading line. */
export function useScrollSpy(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    let raf = 0;
    const list = key ? key.split("|") : [];
    const compute = () => {
      raf = 0;
      let cur: string | null = list[0] ?? null;
      for (const id of list) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 150) cur = id;
        else break;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && list.length) cur = list[list.length - 1]!;
      setActive((prev) => (prev === cur ? prev : cur));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [key]);

  return active;
}
