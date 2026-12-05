// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const push = vi.fn();
const replace = vi.fn();
let search = new URLSearchParams();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace }),
  useSearchParams: () => search,
  usePathname: () => "/exams",
}));

import { ExamsHub } from "../exams-hub";
import { ExamTakeView } from "../exam-take-view";
import { ExamResultsView } from "../results-view";
import { DiagnosticView } from "../diagnostic-view";
import { createDiagnosticSession, createSession, submitSession } from "../session";
import { TEMPLATES, generateQuestion } from "@/lib/questions/registry";
import { UNOFFICIAL_DISCLAIMER, buildDiagnostic, analyzeDiagnostic, scoreExam, type ExamConfig, type ExamSession } from "@/lib/exams";
import { emptyState } from "@/lib/store/types";
import { useStudy } from "@/lib/store/store";
import { uid } from "@/lib/utils";

class RO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("ResizeObserver", RO);

function resetStore() {
  useStudy.setState({ ...emptyState(), hydrated: true });
}

/** A session of n numeric-answer questions so the test can type exact answers. */
function numericSession(n: number, timeLimitMin: number | null): ExamSession {
  const items: ExamSession["items"] = [];
  for (const t of TEMPLATES) {
    if (items.length >= n) break;
    const d = (t.difficulties[0] ?? 2) as 1 | 2 | 3 | 4 | 5;
    try {
      const q = generateQuestion(t.id, d, 11);
      if (q.answer.kind === "numeric" && Number.isInteger(q.answer.value)) {
        items.push({ index: items.length, templateId: t.id, skillId: q.skillId, unitId: q.unitId as never, difficulty: q.difficulty, seed: 11 });
      }
    } catch {
      /* skip */
    }
  }
  expect(items.length).toBe(n);
  const config: ExamConfig = { kind: "custom", title: "Mini exam", unitIds: ["u1"], questionCount: n, difficulty: "mixed", timeLimitMin, calculator: "allowed", seed: 1 };
  const session: ExamSession = {
    id: uid("ex_"),
    config,
    items,
    responses: items.map(() => ({ response: null, flagged: false, timeMs: 0, visited: false })),
    startedAt: Date.now(),
    status: "in-progress",
  };
  useStudy.getState().saveExam(session);
  return session;
}

beforeEach(() => {
  push.mockClear();
  replace.mockClear();
  search = new URLSearchParams();
  resetStore();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("exams hub", () => {
  it("renders presets, the disclaimer and an empty history", () => {
    render(<ExamsHub />);
    for (const label of ["Unit 1 test", "Unit 8 test", "Midterm practice", "Final exam practice", "NC Math 3 EOC-style practice", "Custom exam"]) {
      expect(screen.getAllByText(new RegExp(label)).length).toBeGreaterThan(0);
    }
    expect(screen.getAllByText(new RegExp(UNOFFICIAL_DISCLAIMER)).length).toBeGreaterThan(0);
    expect(screen.getByText("No exams yet")).toBeTruthy();
  });

  it("preselects from ?preset= and starts a session", () => {
    search = new URLSearchParams("preset=unit-u3");
    render(<ExamsHub />);
    expect(screen.getByRole("heading", { name: /Unit 3 test/ })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start exam" }));
    expect(useStudy.getState().exams.length).toBe(1);
    expect(useStudy.getState().exams[0]!.config.unitIds).toEqual(["u3"]);
    expect(push).toHaveBeenCalledWith(expect.stringContaining("/exams/take?id="));
  });

  it("shows EOC facts and links to sources", () => {
    search = new URLSearchParams("preset=eoc");
    render(<ExamsHub />);
    expect(screen.getByText(/50 operational items/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "sources page" }).getAttribute("href")).toBe("/sources");
  });
});

describe("exam flow", () => {
  it("answers, submits, records attempts and shows results", async () => {
    const s = numericSession(2, null);
    search = new URLSearchParams(`id=${s.id}`);
    render(<ExamTakeView />);
    for (let i = 0; i < 2; i++) {
      const q = generateQuestion(s.items[i]!.templateId, s.items[i]!.difficulty, s.items[i]!.seed);
      expect(q.answer.kind).toBe("numeric");
      const value = q.answer.kind === "numeric" ? q.answer.value : 0;
      fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: String(value) } });
      if (i === 0) fireEvent.click(screen.getByRole("button", { name: /^Next/ }));
    }
    // No hints or solutions during the exam.
    expect(screen.queryByRole("button", { name: /hint/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /solution/i })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.click(Array.from(dialog.querySelectorAll("button")).find((b) => b.textContent === "Submit")!);
    await waitFor(() => expect(useStudy.getState().exams[0]!.status).toBe("submitted"));
    const done = useStudy.getState().exams[0]!;
    expect(done.result?.correct).toBe(2);
    const attempts = useStudy.getState().attempts;
    expect(attempts.length).toBe(2);
    expect(attempts.every((a) => a.mode === "exam" && a.sessionId === done.id)).toBe(true);
    expect(push).toHaveBeenCalledWith(`/exams/results?id=${done.id}`);

    cleanup();
    search = new URLSearchParams(`id=${done.id}`);
    render(<ExamResultsView />);
    expect(screen.getByText("100%")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Targeted retake/ }).hasAttribute("disabled")).toBe(true);
    expect(screen.getAllByText(new RegExp(UNOFFICIAL_DISCLAIMER)).length).toBeGreaterThan(0);
  });

  it("marks the session unofficial when exiting early", async () => {
    const s = numericSession(2, null);
    search = new URLSearchParams(`id=${s.id}`);
    render(<ExamTakeView />);
    fireEvent.click(screen.getByRole("button", { name: "Exit exam" }));
    fireEvent.click(screen.getAllByRole("button", { name: "Exit exam" }).at(-1)!);
    await waitFor(() => expect(useStudy.getState().exams[0]!.exitedEarly).toBe(true));
    expect(useStudy.getState().exams[0]!.status).toBe("in-progress");
    expect(push).toHaveBeenCalledWith("/exams");
  });

  it("auto-submits when the timer reaches zero", async () => {
    vi.useFakeTimers();
    const s = numericSession(2, 6);
    search = new URLSearchParams(`id=${s.id}`);
    render(<ExamTakeView />);
    expect(screen.getByRole("timer").textContent).toContain("6:00");
    await act(async () => {
      await vi.advanceTimersByTimeAsync(65_000);
    });
    expect(screen.getByRole("timer").textContent).toContain("4:5");
    expect(screen.getAllByText(/5 minutes left/).length).toBeGreaterThan(0);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5 * 60_000);
    });
    expect(useStudy.getState().exams[0]!.status).toBe("submitted");
    expect(useStudy.getState().exams[0]!.result?.answered).toBe(0);
    expect(push).toHaveBeenCalled();
  });

  it("builds a retake from missed skills", () => {
    const s = createSession({ kind: "custom", title: "t", unitIds: ["u1"], questionCount: 5, difficulty: 2, timeLimitMin: null, calculator: "allowed", seed: 7 })!;
    expect(s.items.length).toBe(5);
    const done = submitSession(s.id, 0, 1000)!;
    expect(done.result?.correct).toBe(0);
    search = new URLSearchParams(`id=${s.id}`);
    render(<ExamResultsView />);
    fireEvent.click(screen.getByRole("button", { name: /Targeted retake/ }));
    const exams = useStudy.getState().exams;
    expect(exams.length).toBe(2);
    expect(exams.find((e) => e.retakeOf === s.id)).toBeTruthy();
  });
});

describe("diagnostic", () => {
  it("builds and analyzes", () => {
    const b = buildDiagnostic(5);
    expect(b.items.length).toBeGreaterThanOrEqual(28);
    expect(b.items.length).toBeLessThanOrEqual(36);
    const session: ExamSession = {
      id: "d1",
      config: b.config,
      items: b.items,
      responses: b.items.map(() => ({ response: null, flagged: false, timeMs: 0, visited: false })),
      startedAt: 1,
      status: "submitted",
    };
    const a = analyzeDiagnostic(session, scoreExam(session));
    // Nothing was answered, so nothing may be estimated (skips are not evidence of weakness).
    expect(a.tested.length).toBe(0);
    expect(a.untested.length).toBeGreaterThan(100);
    expect(a.gaps).toEqual([]);
    expect(a.explanations.length).toBe(0);
  });

  it("shows the intro, runs, submits and shows results with a plan button", async () => {
    render(<DiagnosticView />);
    expect(screen.getByRole("heading", { name: "Diagnostic" })).toBeTruthy();
    expect(screen.getByText(/about 40 minutes/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start the diagnostic" }));
    const s = useStudy.getState().exams[0]!;
    expect(s.config.kind).toBe("diagnostic");
    expect(s.config.timeLimitMin).toBeNull();
    expect(push).toHaveBeenCalledWith(`/diagnostic?id=${s.id}`);
    cleanup();

    search = new URLSearchParams(`id=${s.id}`);
    render(<DiagnosticView />);
    expect(screen.getByRole("timer")).toBeTruthy();
    act(() => {
      submitSession(s.id, 0, 500);
    });
    expect(useStudy.getState().diagnostics.length).toBe(1);
    expect(await screen.findByRole("heading", { name: "Diagnostic results" })).toBeTruthy();
    expect(screen.getAllByRole("button", { name: /Create a study plan/ }).length).toBeGreaterThan(0);
    expect(screen.getByText(/not graded/)).toBeTruthy();

    fireEvent.click(screen.getAllByRole("button", { name: /Create a study plan/ })[0]!);
    await waitFor(() => expect(useStudy.getState().plan).not.toBeNull());
    expect(push).toHaveBeenCalledWith("/planner");
  });

  it("createDiagnosticSession is untimed", () => {
    const s = createDiagnosticSession(3)!;
    expect(s.config.timeLimitMin).toBeNull();
  });
});
