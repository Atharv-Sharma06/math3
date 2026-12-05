// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { TutorPanel } from "../tutor-panel";
import { TEMPLATES, generateQuestion } from "@/lib/questions/registry";
import { gradeResponse } from "@/lib/questions/validate/validate";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";

function question() {
  const t = TEMPLATES.find((x) => generateQuestion(x.id, 2, 3).hints.length >= 2)!;
  return generateQuestion(t.id, 2, 3);
}

beforeEach(() => {
  useStudy.setState({ ...emptyState(), hydrated: true });
});
afterEach(cleanup);

describe("TutorPanel", () => {
  it("walks the hint ladder deterministically and labels the source", async () => {
    const q = question();
    render(<TutorPanel question={q} attempts={[]} hintsShown={0} />);
    expect(screen.getByText("Built-in tutor", { selector: "span" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Give me a hint" }));
    await waitFor(() => expect(screen.getByText(/Hint 1 of/)).toBeTruthy());
    fireEvent.click(screen.getByRole("button", { name: "Give me a hint" }));
    await waitFor(() => expect(screen.getByText(/Hint 2 of/)).toBeTruthy());
    // Socratic follow-up is shown.
    expect(document.querySelector("section[aria-label='Tutor'] .italic")).toBeTruthy();
  });

  it("does not offer solution walkthroughs before an attempt", () => {
    const q = question();
    render(<TutorPanel question={q} attempts={[]} hintsShown={0} />);
    expect((screen.getByRole("button", { name: "Explain it differently" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Explain my mistake" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("unlocks mistake analysis after a wrong attempt", async () => {
    const q = question();
    const response = { kind: "text", value: "zzz" } as never;
    const result = gradeResponse({ answer: q.answer, distractors: q.distractors }, response);
    render(<TutorPanel question={q} attempts={[{ response, result }]} hintsShown={0} />);
    const b = screen.getByRole("button", { name: "Explain my mistake" }) as HTMLButtonElement;
    expect(b.disabled).toBe(false);
    fireEvent.click(b);
    await waitFor(() => expect(document.querySelectorAll("section[aria-label='Tutor'] li").length).toBeGreaterThan(1));
  });

  it("loads a generated similar question through onLoadQuestion", async () => {
    const q = question();
    const onLoad = vi.fn();
    render(<TutorPanel question={q} attempts={[]} hintsShown={0} onLoadQuestion={onLoad} />);
    fireEvent.click(screen.getByRole("button", { name: "Try a similar question" }));
    const btn = await screen.findByRole("button", { name: "Load this question" });
    fireEvent.click(btn);
    expect(onLoad).toHaveBeenCalledTimes(1);
    expect(onLoad.mock.calls[0]![0].templateId).toBe(q.templateId);
  });

  it("offers a practice link when no loader is provided", async () => {
    const q = question();
    render(<TutorPanel question={q} attempts={[]} hintsShown={0} />);
    fireEvent.click(screen.getByRole("button", { name: "Try a similar question" }));
    const link = await screen.findByRole("link", { name: /Practice this in a new session/ });
    expect(link.getAttribute("href")).toContain("/practice?template=");
  });
});
