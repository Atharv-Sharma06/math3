"use client";

/**
 * The study store (zustand). Pages read state with `useStudy(selector)` and
 * call actions from `useStudy.getState()` or the hook. Until `hydrated` is
 * true, pages must show a neutral loading state — never "0% mastery" — so we
 * don't flash fabricated progress before IndexedDB loads.
 */
import { create } from "zustand";
import { uid } from "@/lib/utils";
import { newCard } from "@/lib/srs/scheduler";
import type { Grade } from "@/lib/srs/types";
import type { Flashcard } from "@/lib/flashcards/types";
import type { ExamSession } from "@/lib/exams/types";
import type { StudyPlan } from "@/lib/planner/types";
import { clearState, loadState, saveState } from "./persist";
import { applyAttempt, lessonMark, lessonMastery, lessonTime, reviewCard, touchLesson, type NewAttempt } from "./reducers";
import { parseImport, serializeState } from "./schema";
import { emptyState, type Attempt, type DiagnosticRecord, type ExamDate, type Settings, type StudyState } from "./types";

export interface StudyActions {
  hydrate(): Promise<void>;
  recordAttempt(a: NewAttempt): Attempt;
  openLesson(lessonId: string): void;
  markSection(lessonId: string, sectionId: string): void;
  markExample(lessonId: string, exampleId: string): void;
  markCheckpoint(lessonId: string, checkpointId: string): void;
  recordLessonMastery(lessonId: string, score: number): void;
  addLessonTime(lessonId: string, ms: number): void;
  addStudyTime(ms: number): void;
  reviewCard(cardId: string, grade: Grade, ms?: number): void;
  suspendCard(cardId: string, suspended: boolean): void;
  addCustomCard(card: Omit<Flashcard, "id" | "source"> & { id?: string }): string;
  deleteCustomCard(cardId: string): void;
  toggleFormulaBookmark(formulaId: string): void;
  toggleLessonBookmark(lessonId: string): void;
  saveExam(session: ExamSession): void;
  deleteExam(sessionId: string): void;
  addExamDate(d: Omit<ExamDate, "id">): void;
  removeExamDate(id: string): void;
  saveDiagnostic(d: Omit<DiagnosticRecord, "id">): void;
  setPlan(plan: StudyPlan | null): void;
  togglePlanItem(dayIndex: number, itemId: string): void;
  updateSettings(patch: Partial<Settings>): void;
  setLastLocation(href: string, title: string): void;
  exportJson(): string;
  importJson(text: string): { ok: true } | { ok: false; error: string };
  resetAll(): Promise<void>;
}

export type StudyStore = StudyState &
  StudyActions & {
    hydrated: boolean;
    /** Saved progress exists but couldn't be read: nothing is saved until a reload succeeds (protects the data). */
    storageError: "read" | "newer-version" | null;
  };

let saveTimer: ReturnType<typeof setTimeout> | null = null;
let pending: StudyState | null = null;

function pickState(s: StudyStore): StudyState {
  const { hydrated: _h, storageError: _e, ...rest } = s;
  void _h;
  void _e;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(rest)) if (typeof v !== "function") out[k] = v;
  return out as unknown as StudyState;
}

/** Debounced write (coalesces bursts like dragging); `immediate` writes now. */
function scheduleSave(state: StudyState, immediate = false) {
  pending = state;
  if (saveTimer) clearTimeout(saveTimer);
  if (immediate) {
    void flushSave();
    return;
  }
  saveTimer = setTimeout(() => {
    saveTimer = null;
    const p = pending;
    pending = null;
    if (p) void saveState(p);
  }, 60);
}

/** Theme + motion are mirrored synchronously to localStorage: the pre-paint
 *  script reads them, and they survive even an immediate reload. */
const LS_THEME = "m3-theme";
const LS_MOTION = "m3-reduced-motion";

function mirrorDisplaySettings(settings: Settings) {
  try {
    localStorage.setItem(LS_THEME, settings.theme);
    localStorage.setItem(LS_MOTION, settings.reducedMotion);
  } catch {
    /* storage unavailable (private mode) — IndexedDB copy still applies */
  }
}

function readDisplaySettings(): Partial<Pick<Settings, "theme" | "reducedMotion">> {
  try {
    const theme = localStorage.getItem(LS_THEME);
    const motion = localStorage.getItem(LS_MOTION);
    return {
      ...(theme === "system" || theme === "light" || theme === "dark" ? { theme } : {}),
      ...(motion === "system" || motion === "on" || motion === "off" ? { reducedMotion: motion } : {}),
    };
  } catch {
    return {};
  }
}

export function flushSave(): Promise<void> {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  const p = pending;
  pending = null;
  return p ? saveState(p) : Promise.resolve();
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", () => void flushSave());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flushSave();
  });
}

export const useStudy = create<StudyStore>()((set, get) => {
  /** Apply a pure transition and persist. */
  const commit = (fn: (s: StudyState) => StudyState, immediate = false) => {
    const next = fn(pickState(get()));
    set(next);
    // Never write while saved data we couldn't read might be overwritten.
    if (get().hydrated && !get().storageError) scheduleSave(next, immediate);
  };

  return {
    ...emptyState(),
    hydrated: false,
    storageError: null,

    async hydrate() {
      if (get().hydrated) return;
      const result = await loadState();
      if (result.status === "ok") {
        const loaded = result.state;
        const base = emptyState(loaded.createdAt);
        set({
          ...base,
          ...loaded,
          settings: {
            ...base.settings,
            ...loaded.settings,
            ...readDisplaySettings(),
            tutor: { ...base.settings.tutor, ...(loaded.settings?.tutor ?? {}) },
          },
          hydrated: true,
          storageError: null,
        });
      } else if (result.status === "empty") {
        set({ hydrated: true, storageError: null, settings: { ...get().settings, ...readDisplaySettings() } });
        scheduleSave(pickState(get()), true);
      } else {
        // Saved progress exists but can't be read (or came from a newer version):
        // let the student use the app, but don't save anything over it.
        set({ hydrated: true, storageError: result.reason, settings: { ...get().settings, ...readDisplaySettings() } });
      }
    },

    recordAttempt(a) {
      let created: Attempt | null = null;
      commit((s) => {
        const r = applyAttempt(s, a);
        created = r.attempt;
        return r.state;
      });
      return created!;
    },
    openLesson(lessonId) {
      commit((s) => touchLesson(s, lessonId));
    },
    markSection(lessonId, sectionId) {
      commit((s) => lessonMark(s, lessonId, "sectionsSeen", sectionId));
    },
    markExample(lessonId, exampleId) {
      commit((s) => lessonMark(s, lessonId, "examplesCompleted", exampleId));
    },
    markCheckpoint(lessonId, checkpointId) {
      commit((s) => lessonMark(s, lessonId, "checkpointsPassed", checkpointId));
    },
    recordLessonMastery(lessonId, score) {
      commit((s) => lessonMastery(s, lessonId, score));
    },
    addLessonTime(lessonId, ms) {
      commit((s) => lessonTime(s, lessonId, ms));
    },
    addStudyTime(ms) {
      commit((s) => {
        const d = new Date();
        const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        return { ...s, activity: { ...s.activity, [k]: (s.activity[k] ?? 0) + Math.max(0, Math.min(ms, 30 * 60_000)) } };
      });
    },
    reviewCard(cardId, grade, ms) {
      commit((s) => reviewCard(s, cardId, grade, Date.now(), ms));
    },
    suspendCard(cardId, suspended) {
      commit((s) => {
        // A never-reviewed card gets a fresh "new" schedule entry so it can be suspended.
        const c = s.cards[cardId] ?? newCard(cardId, Date.now());
        return { ...s, cards: { ...s.cards, [cardId]: { ...c, suspended } } };
      });
    },
    addCustomCard(card) {
      const id = card.id ?? uid("card_");
      commit((s) => ({ ...s, customCards: [...s.customCards.filter((c) => c.id !== id), { ...card, id, source: "custom" } as Flashcard] }));
      return id;
    },
    deleteCustomCard(cardId) {
      commit((s) => {
        const cards = { ...s.cards };
        delete cards[cardId];
        return { ...s, customCards: s.customCards.filter((c) => c.id !== cardId), cards };
      });
    },
    toggleFormulaBookmark(formulaId) {
      commit((s) => {
        const has = s.bookmarks.formulas.includes(formulaId);
        return { ...s, bookmarks: { ...s.bookmarks, formulas: has ? s.bookmarks.formulas.filter((f) => f !== formulaId) : [...s.bookmarks.formulas, formulaId] } };
      });
    },
    toggleLessonBookmark(lessonId) {
      commit((s) => {
        const has = s.bookmarks.lessons.includes(lessonId);
        return { ...s, bookmarks: { ...s.bookmarks, lessons: has ? s.bookmarks.lessons.filter((f) => f !== lessonId) : [...s.bookmarks.lessons, lessonId] } };
      });
    },
    saveExam(session) {
      commit((s) => {
        const others = s.exams.filter((e) => e.id !== session.id);
        return { ...s, exams: [...others, session].sort((a, b) => a.startedAt - b.startedAt) };
      });
    },
    deleteExam(sessionId) {
      commit((s) => ({ ...s, exams: s.exams.filter((e) => e.id !== sessionId) }));
    },
    addExamDate(d) {
      commit((s) => ({ ...s, examDates: [...s.examDates, { ...d, id: uid("ed_") }].sort((a, b) => a.date - b.date) }));
    },
    removeExamDate(id) {
      commit((s) => ({ ...s, examDates: s.examDates.filter((d) => d.id !== id) }));
    },
    saveDiagnostic(d) {
      commit((s) => ({ ...s, diagnostics: [...s.diagnostics, { ...d, id: uid("dg_") }] }));
    },
    setPlan(plan) {
      commit((s) => ({ ...s, plan }));
    },
    togglePlanItem(dayIndex, itemId) {
      commit((s) => {
        if (!s.plan) return s;
        const days = s.plan.days.map((day, i) =>
          i !== dayIndex ? day : { ...day, items: day.items.map((it) => (it.id === itemId ? { ...it, done: !it.done } : it)) },
        );
        return { ...s, plan: { ...s.plan, days, updatedAt: Date.now() } };
      });
    },
    updateSettings(patch) {
      commit((s) => {
        const settings = { ...s.settings, ...patch, tutor: { ...s.settings.tutor, ...(patch.tutor ?? {}) } };
        mirrorDisplaySettings(settings);
        return { ...s, settings };
      }, true);
    },
    setLastLocation(href, title) {
      commit((s) => ({ ...s, lastLocation: { href, title, ts: Date.now() } }));
    },
    exportJson() {
      return serializeState(pickState(get()));
    },
    importJson(text) {
      const res = parseImport(text);
      if (!res.ok) return res;
      // An explicit import is the student's choice to replace what's stored.
      set({ ...res.state, storageError: null });
      mirrorDisplaySettings(res.state.settings);
      scheduleSave(res.state, true);
      return { ok: true };
    },
    async resetAll() {
      await clearState();
      const fresh = emptyState();
      set({ ...fresh, storageError: null });
      mirrorDisplaySettings(fresh.settings);
      scheduleSave(fresh, true);
    },
  };
});

/** Convenience hook: true once IndexedDB state has loaded. */
export function useHydrated(): boolean {
  return useStudy((s) => s.hydrated);
}
