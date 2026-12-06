// @vitest-environment jsdom
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { FeedbackBanner } from "@/components/practice";
import { ALL_LEVELS, BADGE_FAMILIES, BADGE_TOTAL, LEVEL_META } from "@/lib/gamify";
import { att, resetIds } from "@/lib/mastery/testkit";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";
import { AchievementsView } from "../achievements-view";
import { BadgeWatcher } from "../badge-watcher";
import { LevelIcon, LevelLabel } from "../level-icon";
import { Medal } from "../medal";
import { ProgressChips } from "../progress-chips";
import { StreakCard } from "../streak-card";
import { useToasts } from "../toast-store";
import { Toaster } from "../toaster";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const SKILL = "u1.linear-forms";

function seed(n: number) {
  const now = Date.now();
  const s = emptyState(now);
  s.attempts = Array.from({ length: n }, () => att({ skillId: SKILL, ts: now - 1000, difficulty: 3 }));
  useStudy.setState({ ...s, hydrated: true });
}

beforeEach(() => {
  resetIds();
  localStorage.clear();
  useToasts.setState({ toasts: [] });
  useStudy.setState({ ...emptyState(), hydrated: true });
});
afterEach(() => cleanup());

describe("level icons", () => {
  it("has a different drawing for every level", () => {
    const drawings = ALL_LEVELS.map((l) => render(<LevelIcon level={l} />).container.innerHTML);
    expect(new Set(drawings).size).toBe(ALL_LEVELS.length);
  });

  it("is hidden from screen readers unless it has a label, and LevelLabel names the level", () => {
    const { container } = render(<LevelIcon level="mastered" />);
    expect(container.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
    cleanup();
    render(<LevelIcon level="mastered" label="Mastered" />);
    expect(screen.getByRole("img", { name: "Mastered" })).toBeTruthy();
    cleanup();
    render(<LevelLabel level="familiar" />);
    expect(screen.getByText(LEVEL_META.familiar.label)).toBeTruthy();
  });

  it("names the four levels the way Khan Academy does", () => {
    expect(["attempted", "familiar", "proficient", "mastered"].map((l) => LEVEL_META[l as keyof typeof LEVEL_META].label)).toEqual(["Attempted", "Familiar", "Proficient", "Mastered"]);
  });
});

describe("medal", () => {
  it("looks different when locked, and is decoration only", () => {
    const earned = render(<Medal icon="flame" tier="gold" earned />).container;
    const locked = render(<Medal icon="flame" tier="gold" earned={false} />).container;
    expect(earned.innerHTML).not.toBe(locked.innerHTML);
    expect(earned.firstElementChild?.getAttribute("aria-hidden")).toBe("true");
  });
});

describe("progress chips", () => {
  it("shows nothing but a placeholder until the saved progress is loaded", () => {
    useStudy.setState({ hydrated: false });
    render(<ProgressChips />);
    expect(screen.queryByRole("link")).toBeNull();
  });

  it("says there is no streak yet for a new student", () => {
    render(<ProgressChips />);
    expect(screen.getByRole("link", { name: /no streak yet/i }).getAttribute("href")).toBe("/achievements");
    expect(screen.getByRole("link", { name: "0 points" })).toBeTruthy();
  });

  it("shows the streak and points after answering", () => {
    seed(3);
    render(<ProgressChips />);
    expect(screen.getByRole("link", { name: /1 day streak\. Nice work today/i })).toBeTruthy();
    // difficulty 3 earns 14 points each
    expect(screen.getByRole("link", { name: "42 points" })).toBeTruthy();
  });
});

describe("streak card", () => {
  it("invites a new student to start, and celebrates a streak", () => {
    render(<StreakCard />);
    expect(screen.getByText("Start a streak today")).toBeTruthy();
    cleanup();
    seed(1);
    render(<StreakCard />);
    expect(screen.getByText("1-day streak")).toBeTruthy();
    expect(screen.getByRole("region", { name: "Streak and points" }).textContent).toContain("14");
  });
});

describe("achievements page", () => {
  it("lists the skill levels and every badge family, all locked at the start", () => {
    render(<AchievementsView />);
    expect(screen.getByRole("heading", { level: 1, name: "Achievements" })).toBeTruthy();
    const levels = screen.getByRole("heading", { name: "Skill levels" }).closest("section")!;
    for (const l of ALL_LEVELS) expect(within(levels).getByText(LEVEL_META[l].label, { exact: false })).toBeTruthy();
    for (const f of BADGE_FAMILIES) expect(screen.getByRole("heading", { level: 3, name: f.name })).toBeTruthy();
    expect(screen.getByText(`0 of ${BADGE_TOTAL}`)).toBeTruthy();
    expect(screen.getByText("How points work")).toBeTruthy();
  });

  it("counts points and earned badges once the student has answered", () => {
    seed(12);
    render(<AchievementsView />);
    // 12 correct answers at difficulty 3 = 168 points; the first tiers of "answers" are earned
    const summary = screen.getByRole("region", { name: "Summary" });
    expect(within(summary).getByText("168")).toBeTruthy();
    expect(screen.queryByText(`0 of ${BADGE_TOTAL}`)).toBeNull();
    expect(screen.getByText("Study calendar")).toBeTruthy();
  });

  it("shows a loading state before the saved progress is read", () => {
    useStudy.setState({ hydrated: false });
    render(<AchievementsView />);
    expect(screen.getByLabelText("Loading your progress")).toBeTruthy();
  });
});

describe("new-badge pop-ups", () => {
  it("does not announce badges that were already earned the first time it runs", () => {
    seed(12);
    render(
      <>
        <BadgeWatcher />
        <Toaster />
      </>,
    );
    expect(useToasts.getState().toasts).toHaveLength(0);
    expect(JSON.parse(localStorage.getItem("m3-badges-seen") ?? "null")).not.toBeNull();
  });

  it("announces a newly earned badge once", () => {
    render(
      <>
        <BadgeWatcher />
        <Toaster />
      </>,
    );
    expect(useToasts.getState().toasts).toHaveLength(0);
    act(() => seed(12));
    const region = screen.getByRole("region", { name: "Notifications" });
    expect(within(region).getAllByText(/new badge/i).length).toBeGreaterThan(0);
    const count = useToasts.getState().toasts.length;
    // Doing more without crossing a new tier does not announce again.
    act(() => seed(12));
    expect(useToasts.getState().toasts).toHaveLength(count);
  });

  it("can be dismissed", () => {
    useToasts.getState().push({ title: "Test", body: "A thing happened" });
    render(<Toaster />);
    act(() => screen.getByRole("button", { name: "Dismiss" }).click());
    expect(screen.queryByText("A thing happened")).toBeNull();
  });
});

describe("answer feedback", () => {
  const ok = { correct: true, score: 1 } as Parameters<typeof FeedbackBanner>[0]["result"];

  it("shows the points a correct answer earned", () => {
    render(<FeedbackBanner result={ok} answerDisplay="x" showAnswer={false} points={14} />);
    expect(screen.getByText("+14 points")).toBeTruthy();
  });

  it("shows no points badge when nothing was earned", () => {
    render(<FeedbackBanner result={ok} answerDisplay="x" showAnswer={false} points={0} />);
    expect(screen.queryByText(/points/)).toBeNull();
    expect(screen.getByText("Correct")).toBeTruthy();
  });
});
