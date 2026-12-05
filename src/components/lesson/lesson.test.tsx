// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND"); }, useRouter: () => ({ push: () => {} }) }));

import { getLessonContent } from "@/content/lessons";
import { LESSONS, getLesson } from "@/lib/curriculum";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";
import { LessonView } from "./lesson-view";
import { buildToc, checkpointQuestion, stableSeed } from "./lesson-utils";
import { buildMasteryQuestions } from "./mastery-block";

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }),
  });
  useStudy.setState({ ...emptyState(), hydrated: true });
});
afterEach(cleanup);

const L1 = "u1-d1-linear-review"; // first checkpoint: numeric slope, answer -2
const L2 = "u1-d6-inverses-algebraic"; // first checkpoint: numeric f^-1(a), answer 2

function answerInput(checkpointId: string): HTMLInputElement {
  const sec = document.getElementById(`l-chk-${checkpointId}`)!;
  return sec.querySelector("input") as HTMLInputElement;
}
function submit(checkpointId: string, value: string) {
  fireEvent.change(answerInput(checkpointId), { target: { value } });
  const sec = document.getElementById(`l-chk-${checkpointId}`)!;
  fireEvent.click(within(sec).getByRole("button", { name: /Check answer/ }));
}

describe("lesson view", () => {
  it.each([L1, L2])("renders the structure of %s in order", (id) => {
    const lesson = getLesson(id)!;
    const content = getLessonContent(id)!;
    render(<LessonView lessonId={id} />);
    expect(screen.getByRole("heading", { level: 1, name: lesson.title })).toBeTruthy();
    for (const o of content.objectives.slice(0, 1)) expect(document.body.textContent).toContain(o.replace(/\$/g, "").slice(0, 12));
    // Every table-of-contents anchor exists in the document, in order.
    const ids = buildToc(lesson, content).flatMap((t) => (t.type === "link" ? [t.id] : []));
    const els = ids.map((i) => document.getElementById(i));
    expect(els.every(Boolean)).toBe(true);
    for (let i = 1; i < els.length; i++) expect(els[i - 1]!.compareDocumentPosition(els[i]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(content.examples.length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByRole("article").length).toBeGreaterThanOrEqual(3);
    expect(screen.getByRole("link", { name: /Start practice session/ }).getAttribute("href")).toBe(`/practice?lesson=${id}`);
  });

  it("records one attempt on the first graded submission and marks the checkpoint when correct", async () => {
    render(<LessonView lessonId={L1} />);
    const cp = getLessonContent(L1)!.checkpoints[0]!;
    expect(cp.id).toBe("cp-slope");
    submit(cp.id, "5"); // wrong first
    let s = useStudy.getState();
    expect(s.attempts).toHaveLength(1);
    expect(s.attempts[0]).toMatchObject({ mode: "lesson-check", lessonId: L1, correct: false, hintsUsed: 0 });
    expect(s.lessons[L1]?.checkpointsPassed ?? []).not.toContain(cp.id);

    // Retry: second submission is not another attempt, but marks the checkpoint.
    fireEvent.click(within(document.getElementById(`l-chk-${cp.id}`)!).getByRole("button", { name: /Try again/ }));
    submit(cp.id, "-2");
    s = useStudy.getState();
    expect(s.attempts).toHaveLength(1);
    expect(s.lessons[L1]?.checkpointsPassed).toContain(cp.id);
    expect(within(document.getElementById(`l-chk-${cp.id}`)!).getByText("Answered correctly")).toBeTruthy();
  });

  it("records the first attempt for a second lesson with the right skill", () => {
    render(<LessonView lessonId={L2} />);
    const cp = getLessonContent(L2)!.checkpoints[0]!;
    submit(cp.id, "2");
    const a = useStudy.getState().attempts;
    expect(a).toHaveLength(1);
    expect(a[0]).toMatchObject({ mode: "lesson-check", lessonId: L2, correct: true });
    expect(getLesson(L2)!.skillIds).toContain(a[0]!.skillId);
  });

  it("reveals worked-example steps one at a time and marks the example when complete", async () => {
    render(<LessonView lessonId={L1} />);
    const ex = getLessonContent(L1)!.examples[0]!;
    const card = document.getElementById(`l-ex-${ex.id}`)!;
    expect(within(card).queryByRole("list", { name: "Solution steps" })).toBeNull();
    expect(within(card).queryByText("Answer")).toBeNull();
    fireEvent.click(within(card).getByRole("button", { name: /Show first step/ }));
    expect(within(card).getByRole("list", { name: "Solution steps" }).children).toHaveLength(1);
    fireEvent.click(within(card).getByRole("button", { name: "Show next step" }));
    expect(within(card).getByRole("list", { name: "Solution steps" }).children).toHaveLength(Math.min(2, ex.steps.length));
    expect(useStudy.getState().lessons[L1]?.examplesCompleted ?? []).not.toContain(ex.id);
    if (ex.steps.length > 2) fireEvent.click(within(card).getByRole("button", { name: "Show all" }));
    else fireEvent.click(within(card).queryByRole("button", { name: "Show next step" }) ?? document.body);
    expect(within(card).getByRole("list", { name: "Solution steps" }).children).toHaveLength(ex.steps.length);
    expect(within(card).getByText("Answer")).toBeTruthy();
    await waitFor(() => expect(useStudy.getState().lessons[L1]?.examplesCompleted).toContain(ex.id));
  });

  it("runs the mastery check, records mastery attempts and the lesson score, and allows a retake", async () => {
    render(<LessonView lessonId={L1} />);
    const mastery = document.getElementById("l-mastery")!;
    fireEvent.click(within(mastery).getByRole("button", { name: /Start mastery check/ }));
    expect(within(mastery).getByText(/Question 1 of 5/)).toBeTruthy();
    const first = buildMasteryQuestions(getLesson(L1)!, getLessonContent(L1)!, 0);
    expect(first).toHaveLength(5);
    // Answer the first question wrongly with a blank-safe value, then continue through all five.
    for (let i = 0; i < 5; i++) {
      if (first[i]!.answer.kind === "choice") {
        fireEvent.click(mastery.querySelector("[role=radio], input[type=radio]") as HTMLElement);
      } else {
        const input = mastery.querySelector("input") as HTMLInputElement;
        fireEvent.change(input, { target: { value: first[i]!.answer.kind === "equation" ? "y=0" : "0" } });
      }
      fireEvent.click(within(mastery).getByRole("button", { name: /Check answer/ }));
      fireEvent.click(await within(mastery).findByRole("button", { name: i === 4 ? "See results" : "Next question" }));
    }
    const s = useStudy.getState();
    expect(s.attempts.filter((a) => a.mode === "mastery")).toHaveLength(5);
    expect(s.lessons[L1]?.masteryAttempts).toBe(1);
    expect(within(mastery).getByText("Your score")).toBeTruthy();
    expect(within(mastery).getAllByText(/Step-by-step solution/)).toHaveLength(5);
    fireEvent.click(within(mastery).getByRole("button", { name: /Retake/ }));
    expect(within(mastery).getByText(/Question 1 of 5/)).toBeTruthy();
    const retake = buildMasteryQuestions(getLesson(L1)!, getLessonContent(L1)!, 1);
    expect(retake.map((q) => q.seed)).not.toEqual(first.map((q) => q.seed));
  });

  it("bookmarks and marks the lesson reviewed", () => {
    render(<LessonView lessonId={L2} />);
    fireEvent.click(screen.getByRole("button", { name: /^Bookmark$/ }));
    expect(useStudy.getState().bookmarks.lessons).toContain(L2);
    fireEvent.click(screen.getByRole("button", { name: /Mark as reviewed/ }));
    const seen = useStudy.getState().lessons[L2]!.sectionsSeen;
    expect(seen).toEqual(getLessonContent(L2)!.sections.map((x) => x.id));
    expect(screen.getByRole("button", { name: /Reviewed/ })).toBeTruthy();
  });

  it("opens the lesson and accrues no fabricated progress before hydration", () => {
    useStudy.setState({ hydrated: false });
    render(<LessonView lessonId={L1} />);
    expect(useStudy.getState().lessons[L1]).toBeUndefined();
    expect(screen.queryByText(/sections read/)).toBeNull();
  });

  it("tracks the opened lesson once hydrated", () => {
    render(<LessonView lessonId={L1} />);
    expect(useStudy.getState().lessons[L1]).toBeDefined();
    expect(useStudy.getState().lastLocation?.href).toBe(`/learn/${L1}`);
  });
});

describe("lesson utilities", () => {
  it("builds stable seeds and checkpoint questions for every lesson", () => {
    expect(stableSeed("a", "b")).toBe(stableSeed("a", "b"));
    expect(stableSeed("a", "b")).not.toBe(stableSeed("a", "c"));
    for (const l of LESSONS) {
      const c = getLessonContent(l.id)!;
      for (const cp of c.checkpoints) {
        const q = checkpointQuestion(l, cp);
        expect(q, `${l.id}/${cp.id}`).not.toBeNull();
        expect(q!.skillId).toBeTruthy();
        expect(c.sections.some((s) => s.id === cp.afterSection), `${l.id}/${cp.id} afterSection`).toBe(true);
      }
      expect(buildMasteryQuestions(l, c, 0)).toHaveLength(c.mastery.count);
    }
  });
});
