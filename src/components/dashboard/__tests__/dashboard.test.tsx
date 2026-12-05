// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { Dashboard } from "../dashboard";
import { computeStreak, dailyBuckets } from "../derive";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";
import { att, resetIds } from "@/lib/mastery/testkit";
import { dayKey } from "@/lib/utils";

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
  window.matchMedia ??= ((q: string) => ({
    matches: false,
    media: q,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

beforeEach(() => {
  resetIds();
  useStudy.setState({ ...emptyState(), hydrated: true });
});
afterEach(() => cleanup());

describe("dashboard", () => {
  it("shows a skeleton before hydration", () => {
    useStudy.setState({ hydrated: false });
    render(<Dashboard />);
    expect(screen.getByLabelText("Loading your progress")).toBeTruthy();
  });

  it("first run: welcome options, no fake stats", () => {
    render(<Dashboard />);
    expect(screen.getByText("Your progress will appear here")).toBeTruthy();
    expect(screen.getByRole("link", { name: /take the diagnostic/i }).getAttribute("href")).toBe("/diagnostic");
    expect(screen.getByRole("link", { name: /start unit 1/i })).toBeTruthy();
    expect(screen.getByRole("link", { name: /start from zero/i }).getAttribute("href")).toBe("/notes");
    expect(screen.getByRole("button", { name: /set an exam date/i })).toBeTruthy();
    expect(screen.queryByText("Course mastery")).toBeNull();
    expect(screen.queryByText("Questions answered")).toBeNull();
  });

  it("seeded: stats, units, up next and weak skills come from attempts", () => {
    const now = Date.now();
    const attempts = [
      ...Array.from({ length: 8 }, (_, i) => att({ skillId: "u1-linear-equations", correct: false, ts: now - i * 60_000 })),
      ...Array.from({ length: 4 }, (_, i) => att({ skillId: "u1-function-notation", correct: true, ts: now - (i + 10) * 60_000 })),
    ];
    useStudy.setState({ attempts, activity: { [dayKey(now)]: 600_000 } });
    render(<Dashboard />);
    expect(screen.getByText("Course mastery")).toBeTruthy();
    expect(screen.getByText("Up next")).toBeTruthy();
    const stats = screen.getByRole("region", { name: "Statistics" });
    expect(within(stats).getByText("12")).toBeTruthy();
    expect(screen.getAllByRole("link").some((l) => l.getAttribute("href") === "/curriculum#u1")).toBe(true);
    expect(screen.getAllByRole("link").some((l) => l.getAttribute("href") === "/curriculum#u8")).toBe(true);
    expect(screen.getByText("1 day")).toBeTruthy();
  });
});

describe("derive", () => {
  it("buckets and streak", () => {
    const now = new Date(2026, 10, 30, 12).getTime();
    const day = 86_400_000;
    const s = emptyState(now);
    s.attempts = [att({ skillId: "u1-linear-equations", ts: now }), att({ skillId: "u1-linear-equations", correct: false, ts: now - day })];
    const b = dailyBuckets(s.attempts, now, 30);
    expect(b).toHaveLength(30);
    expect(b[29]!.questions).toBe(1);
    expect(b[28]!.accuracy).toBe(0);
    expect(b[0]!.accuracy).toBeNull();
    expect(computeStreak(s, now)).toEqual({ days: 2, activeToday: true });
    expect(computeStreak(emptyState(now), now).days).toBe(0);
  });
});
