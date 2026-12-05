// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import PolynomialExplorer from "../interactive/polynomial-explorer";
import EndBehaviorExplorer from "../interactive/end-behavior-explorer";
import SyntheticDivisionStepper from "../interactive/synthetic-division-stepper";
import LongDivisionStepper from "../interactive/long-division-stepper";
import RationalExplorer from "../interactive/rational-explorer";
import WorkRateVisual from "../interactive/work-rate-visual";
import ExpLogExplorer from "../interactive/exp-log-explorer";
import LogMeaning from "../interactive/log-meaning";
import CompoundInterestExplorer from "../interactive/compound-interest-explorer";
import GrowthDecayExplorer from "../interactive/growth-decay-explorer";
import { SyntheticDiagram } from "../diagram/synthetic-diagram";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", RO);
  vi.stubGlobal(
    "matchMedia",
    (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }),
  );
  window.matchMedia = (globalThis as unknown as { matchMedia: typeof window.matchMedia }).matchMedia;
});
afterEach(cleanup);

describe("viz-algebra smoke tests", () => {
  it("polynomial-explorer", () => {
    const err = vi.spyOn(console, "error");
    render(<PolynomialExplorer />);
    expect(screen.getByText("Factored form")).toBeTruthy();
    expect(screen.getByText("Standard form")).toBeTruthy();
    expect(screen.getAllByRole("slider").length).toBeGreaterThan(3);
    expect(err).not.toHaveBeenCalled();
    err.mockRestore();
  });
  it("end-behavior-explorer", () => {
    render(<EndBehaviorExplorer />);
    expect(screen.getByRole("radiogroup", { name: /degree parity/i })).toBeTruthy();
    expect(document.body.textContent).toContain("odd");
  });
  it("synthetic-division-stepper steps to the end", () => {
    render(<SyntheticDivisionStepper />);
    expect(screen.getByText(/Step 0 of 8/)).toBeTruthy();
    const next = screen.getByRole("button", { name: /next/i });
    for (let i = 0; i < 8; i++) fireEvent.click(next);
    expect(screen.getByText(/Step 8 of 8/)).toBeTruthy();
    expect(document.body.textContent).toContain("Factor Theorem");
    fireEvent.click(screen.getByRole("button", { name: /reset/i }));
    expect(screen.getByText(/Step 0 of 8/)).toBeTruthy();
  });
  it("long-division-stepper", () => {
    render(<LongDivisionStepper />);
    expect(screen.getByText(/Step 0 of 7/)).toBeTruthy();
    const next = screen.getByRole("button", { name: /next/i });
    for (let i = 0; i < 7; i++) fireEvent.click(next);
    expect(document.body.textContent).toContain("Quotient and remainder");
  });
  it("rational-explorer", () => {
    render(<RationalExplorer />);
    expect(document.body.textContent).toContain("Holes");
    expect(document.body.textContent).toContain("Vertical asymptotes");
    expect(document.body.textContent).toContain("cancels completely");
  });
  it("work-rate-visual", () => {
    render(<WorkRateVisual />);
    expect(document.body.textContent).toContain("Worker A alone");
    expect(document.body.textContent).toContain("about 2 h");
  });
  it("exp-log-explorer", () => {
    render(<ExpLogExplorer />);
    expect(document.body.textContent).toContain("Key points");
    expect(screen.getByRole("radiogroup", { name: /which graph/i })).toBeTruthy();
  });
  it("log-meaning", () => {
    render(<LogMeaning />);
    expect(document.body.textContent).toContain("exponent");
    expect(screen.getByRole("list", { name: /repeated multiplication/i })).toBeTruthy();
  });
  it("compound-interest-explorer", () => {
    render(<CompoundInterestExplorer />);
    expect(document.body.textContent).toContain("Time to double");
    expect(document.body.textContent).toContain("$1,647.01");
  });
  it("growth-decay-explorer", () => {
    render(<GrowthDecayExplorer />);
    expect(document.body.textContent).toContain("decay");
    expect(document.body.textContent).toContain("When does the amount reach");
  });
  it("SyntheticDiagram shows ? for hidden cells", () => {
    render(
      <SyntheticDiagram
        d={{ type: "synthetic", divisor: "2", top: ["1", "-3", "0", "4"], middle: ["", "2", "-2", "-4"], bottom: ["1", "-1", "-2", "0"], hidden: [{ row: "bottom", index: 2 }, { row: "middle", index: 1 }] }}
      />,
    );
    expect(screen.getAllByText("?").length).toBe(2);
    expect(screen.getByRole("table")).toBeTruthy();
  });
});
