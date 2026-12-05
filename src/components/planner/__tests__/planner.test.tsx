// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PlannerView } from "../planner-view";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";
import { dayKey } from "@/lib/utils";

vi.mock("next/navigation", () => ({
  usePathname: () => "/planner",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

beforeEach(() => useStudy.setState({ ...emptyState(), hydrated: true }));
afterEach(() => cleanup());

describe("planner", () => {
  it("shows empty state, generates a plan, toggles an item and deletes it", () => {
    render(<PlannerView />);
    expect(screen.getByText("No plan yet")).toBeTruthy();
    const exam = new Date(Date.now() + 10 * 86_400_000);
    fireEvent.change(screen.getByLabelText("Exam title"), { target: { value: "Midterm" } });
    fireEvent.change(screen.getByLabelText("Exam date"), { target: { value: dayKey(exam.getTime()) } });
    fireEvent.click(screen.getByRole("button", { name: "Generate plan" }));

    const plan = useStudy.getState().plan;
    expect(plan).not.toBeNull();
    expect(plan!.input.title).toBe("Midterm");
    expect(plan!.days.length).toBeGreaterThan(5);
    expect(screen.getByRole("button", { name: /adjust plan to my progress/i })).toBeTruthy();

    const boxes = screen.getAllByRole("checkbox", { name: /mark done/i });
    fireEvent.click(boxes[0]!);
    expect(useStudy.getState().plan!.days.flatMap((d) => d.items).some((i) => i.done)).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Delete plan" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm delete" }));
    expect(useStudy.getState().plan).toBeNull();
  });

  it("validates a missing date", () => {
    render(<PlannerView />);
    fireEvent.click(screen.getByRole("button", { name: "Generate plan" }));
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(useStudy.getState().plan).toBeNull();
  });
});
