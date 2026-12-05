// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let search = "";
vi.mock("next/navigation", () => ({
  usePathname: () => "/flashcards",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
  useSearchParams: () => new URLSearchParams(search),
}));

import { ReviewSession } from "../review-session";
import { FlashcardsView } from "../flashcards-view";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";
import { dueCards } from "@/lib/flashcards";

beforeEach(() => {
  search = "";
  useStudy.setState({ ...emptyState(), hydrated: true });
});
afterEach(cleanup);

describe("ReviewSession", () => {
  it("reveals with Space and grades with 1-4, updating the schedule", () => {
    const ids = dueCards(useStudy.getState(), Date.now(), { limit: 2 }).map((c) => c.id);
    render(<ReviewSession cardIds={ids} mode="review" onExit={() => {}} />);
    expect(screen.queryByLabelText("Card back")).toBeNull();
    fireEvent.keyDown(window, { key: " " });
    expect(screen.getByLabelText("Card back")).toBeTruthy();
    // interval previews are shown on the buttons
    expect(screen.getByRole("button", { name: /Again/ }).textContent).toMatch(/\d+m/);
    fireEvent.keyDown(window, { key: "4" });
    const s = useStudy.getState();
    expect(s.cards[ids[0]!]?.phase).toBe("review");
    expect(s.cards[ids[0]!]?.intervalDays).toBe(4);
    expect(s.reviewLog).toHaveLength(1);
    expect(s.reviewLog[0]!.grade).toBe("easy");
  });

  it("re-queues a card marked Again and shows a summary at the end", () => {
    const ids = dueCards(useStudy.getState(), Date.now(), { limit: 1 }).map((c) => c.id);
    render(<ReviewSession cardIds={ids} mode="review" onExit={() => {}} />);
    fireEvent.keyDown(window, { key: " " });
    fireEvent.keyDown(window, { key: "1" });
    expect(useStudy.getState().cards[ids[0]!]?.phase).toBe("learning");
    expect(screen.queryByTestId("session-summary")).toBeNull(); // comes back
    fireEvent.keyDown(window, { key: " " });
    fireEvent.keyDown(window, { key: "4" });
    expect(screen.getByTestId("session-summary")).toBeTruthy();
    expect(useStudy.getState().reviewLog).toHaveLength(2);
  });

  it("cram mode never writes to the schedule", () => {
    const ids = dueCards(useStudy.getState(), Date.now(), { limit: 1 }).map((c) => c.id);
    render(<ReviewSession cardIds={ids} mode="cram" onExit={() => {}} />);
    expect(screen.getByText(/do not change your review schedule/i)).toBeTruthy();
    fireEvent.keyDown(window, { key: " " });
    fireEvent.keyDown(window, { key: "3" });
    expect(useStudy.getState().reviewLog).toHaveLength(0);
    expect(Object.keys(useStudy.getState().cards)).toHaveLength(0);
  });

  it("shows the typed answer after reveal", () => {
    const ids = dueCards(useStudy.getState(), Date.now(), { limit: 1 }).map((c) => c.id);
    render(<ReviewSession cardIds={ids} mode="review" onExit={() => {}} />);
    fireEvent.change(screen.getByLabelText(/Type your answer/), { target: { value: "my guess" } });
    fireEvent.click(screen.getByRole("button", { name: /Show answer/ }));
    expect(screen.getByText("my guess")).toBeTruthy();
  });
});

describe("FlashcardsView", () => {
  it("shows an overview and starts a session with Study now", () => {
    render(<FlashcardsView />);
    expect(screen.getByText("Due now")).toBeTruthy();
    act(() => {
      fireEvent.click(screen.getByRole("button", { name: /Study now/ }));
    });
    expect(screen.getByLabelText("Card front")).toBeTruthy();
  });

  it("renders a skeleton before hydration instead of zero stats", () => {
    useStudy.setState({ hydrated: false });
    render(<FlashcardsView />);
    expect(screen.queryByText("Due now")).toBeNull();
  });

  it("opens a single-card session from ?card=", () => {
    search = "card=formula:u3.log-definition";
    render(<FlashcardsView />);
    expect(screen.getByLabelText("Card front").textContent).toContain("Definition of a logarithm");
  });
});
