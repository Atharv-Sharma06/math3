// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QuestionCard } from "../question-card";
import type { QuestionLike } from "../question-card";

afterEach(cleanup);

const numeric: QuestionLike = {
  prompt: "What is $\\frac{1}{2} + \\frac{1}{4}$?",
  answer: { kind: "numeric", value: 0.75 },
  answerDisplay: "\\frac{3}{4}",
  hints: ["Find a common denominator.", "Rewrite $\\frac12$ as $\\frac24$."],
  solution: [{ text: "Common denominator 4.", math: "\\frac{2}{4}+\\frac{1}{4}" }, { text: "Add.", math: "\\frac{3}{4}" }],
  distractors: [{ value: "2/6", misconception: "fraction-arithmetic", feedback: "Don't add the denominators." }],
};

describe("QuestionCard", () => {
  it("grades an equivalent answer as correct and reports it once", () => {
    const onGraded = vi.fn();
    render(<QuestionCard question={numeric} onGraded={onGraded} />);
    fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: "3/4" } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(screen.getByText("Correct")).toBeTruthy();
    expect(onGraded).toHaveBeenCalledTimes(1);
    expect(onGraded.mock.calls[0]![0].result.correct).toBe(true);
    expect(onGraded.mock.calls[0]![0].first).toBe(true);
  });

  it("diagnoses a misconception from a distractor", () => {
    const onGraded = vi.fn();
    render(<QuestionCard question={numeric} onGraded={onGraded} />);
    fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: "1/3" } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(screen.getByText("Not quite")).toBeTruthy();
    expect(onGraded.mock.calls[0]![0].result.misconception).toBe("fraction-arithmetic");
    expect(screen.getByText(/Fraction arithmetic/)).toBeTruthy();
  });

  it("shows parse errors without grading", () => {
    const onGraded = vi.fn();
    render(<QuestionCard question={numeric} onGraded={onGraded} />);
    fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: "3/" } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(onGraded).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toBeTruthy();
  });

  it("reveals hints progressively and marks solution views as non-independent", () => {
    const onGraded = vi.fn();
    render(<QuestionCard question={numeric} onGraded={onGraded} />);
    fireEvent.click(screen.getByRole("button", { name: /^hint/i }));
    expect(screen.getByText(/common denominator/i)).toBeTruthy();
    expect(screen.queryByText(/Rewrite/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /show solution/i }));
    fireEvent.change(screen.getByRole("textbox", { name: /your answer/i }), { target: { value: "0.75" } });
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(onGraded.mock.calls[0]![0].hintsUsed).toBe(1);
    expect(onGraded.mock.calls[0]![0].revealed).toBe(true);
  });

  it("multiple choice", () => {
    const onGraded = vi.fn();
    render(
      <QuestionCard
        question={{
          prompt: "Pick B",
          answer: { kind: "choice", correct: "b", options: [{ id: "a", label: "A", misconception: "sign-error" }, { id: "b", label: "B" }] },
          answerDisplay: "B",
          hints: ["h1", "h2"],
          solution: [{ text: "s1" }, { text: "s2" }],
        }}
        onGraded={onGraded}
      />,
    );
    fireEvent.click(screen.getAllByRole("radio")[0]!);
    fireEvent.click(screen.getByRole("button", { name: /check answer/i }));
    expect(onGraded.mock.calls[0]![0].result.correct).toBe(false);
    expect(onGraded.mock.calls[0]![0].result.misconception).toBe("sign-error");
  });
});
