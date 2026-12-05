// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND"); }, useRouter: () => ({ push: () => {} }) }));

import { LESSON_CONTENT } from "@/content/lessons";
import { LESSONS, UNITS } from "@/lib/curriculum";
import { emptyState } from "@/lib/store/types";
import { useStudy } from "@/lib/store/store";
import { CurriculumExplorer } from "./curriculum-explorer";

beforeEach(() => {
  localStorage.clear();
  window.location.hash = "";
  useStudy.setState({ ...emptyState(), hydrated: true });
});
afterEach(cleanup);

function visibleLessonLinks(): string[] {
  return screen.queryAllByRole("link").map((a) => a.getAttribute("href") ?? "").filter((h) => h.startsWith("/learn/"));
}

describe("curriculum explorer", () => {
  it("lists all 8 units in order with the midterm and final markers", () => {
    render(<CurriculumExplorer />);
    const sections = UNITS.map((u) => document.getElementById(u.id));
    expect(sections.every(Boolean)).toBe(true);
    const order = Array.from(document.querySelectorAll("main section[id], section[id]")).map((e) => e.id).filter((id) => /^u\d$/.test(id));
    expect(order).toEqual(UNITS.map((u) => u.id));
    expect(screen.getByText("Midterm")).toBeTruthy();
    expect(screen.getByText("Final exam")).toBeTruthy();
    // First unit is open by default, the rest are collapsed.
    expect(visibleLessonLinks().length).toBe(UNITS[0]!.lessonIds.length);
    const test = screen.getAllByRole("link", { name: "Unit test" });
    expect(test[2]!.getAttribute("href")).toBe("/exams?preset=unit-u3");
  });

  it("shows a glyph and label for every lesson status, never color alone", () => {
    render(<CurriculumExplorer />);
    expect(screen.getAllByText("Not started", { selector: "li span" }).length).toBe(UNITS[0]!.lessonIds.length);
  });

  it("searches titles, objectives and skills", () => {
    render(<CurriculumExplorer />);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search lessons" }), { target: { value: "synthetic division" } });
    const links = visibleLessonLinks();
    expect(links.length).toBeGreaterThan(0);
    expect(links.length).toBeLessThan(10);
    expect(links).toContain("/learn/u2-d7-long-synthetic-division");
    // Units without a match are hidden.
    expect(document.getElementById("u8")).toBeNull();
  });

  it("shows an empty state when nothing matches and clears filters", () => {
    render(<CurriculumExplorer />);
    fireEvent.change(screen.getByRole("searchbox", { name: "Search lessons" }), { target: { value: "zzzzqqq" } });
    expect(screen.getByText("No lessons match")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: "Clear filters" })[0]!);
    expect(screen.queryByText("No lessons match")).toBeNull();
  });

  it("filters by kind and unit", () => {
    render(<CurriculumExplorer />);
    fireEvent.change(screen.getByLabelText("Kind"), { target: { value: "review" } });
    const expected = LESSONS.filter((l) => l.kind === "review").map((l) => `/learn/${l.id}`);
    expect(visibleLessonLinks().sort()).toEqual(expected.sort());
    fireEvent.change(screen.getByLabelText("Kind"), { target: { value: "all" } });
    fireEvent.change(screen.getByLabelText("Unit"), { target: { value: "u4" } });
    expect(visibleLessonLinks().sort()).toEqual(UNITS.find((u) => u.id === "u4")!.lessonIds.map((id) => `/learn/${id}`).sort());
  });

  it("filters to lessons that use a formula", () => {
    render(<CurriculumExplorer />);
    const used = LESSON_CONTENT.find((c) => c.formulaIds.length > 0)!;
    const fid = used.formulaIds[0]!;
    fireEvent.change(screen.getByLabelText("Formula"), { target: { value: fid } });
    const expected = LESSON_CONTENT.filter((c) => c.formulaIds.includes(fid)).map((c) => `/learn/${c.lessonId}`);
    expect(visibleLessonLinks().sort()).toEqual(expected.sort());
  });

  it("filters by status once progress has loaded", () => {
    render(<CurriculumExplorer />);
    fireEvent.change(screen.getByLabelText("Status"), { target: { value: "mastered" } });
    expect(screen.getByText("No lessons match")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Status"), { target: { value: "not-started" } });
    expect(visibleLessonLinks().length).toBe(LESSONS.length);
  });

  it("expands a unit from the URL hash and persists expansion", () => {
    window.location.hash = "#u5";
    render(<CurriculumExplorer />);
    const u5 = document.getElementById("u5")!;
    expect(within(u5).getByRole("button", { expanded: true })).toBeTruthy();
    // Toggle Unit 2 open; it is remembered.
    const u2 = document.getElementById("u2")!;
    fireEvent.click(within(u2).getByRole("button", { expanded: false }));
    expect(JSON.parse(localStorage.getItem("m3-curriculum-expanded")!)).toContain("u2");
  });

  it("bookmarks a lesson", () => {
    render(<CurriculumExplorer />);
    fireEvent.click(screen.getAllByRole("button", { name: /^Bookmark: / })[0]!);
    expect(useStudy.getState().bookmarks.lessons).toEqual([UNITS[0]!.lessonIds[0]]);
    act(() => {});
    expect(screen.getAllByRole("button", { name: /^Remove bookmark: / }).length).toBe(1);
  });

  it("shows neutral placeholders before progress has loaded", () => {
    useStudy.setState({ hydrated: false });
    render(<CurriculumExplorer />);
    expect(screen.queryByText("Not started", { selector: "li span" })).toBeNull();
    expect(screen.queryByText(/% mastery/)).toBeNull();
  });
});
