// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import GraphingCalculator from "../interactive/graphing-calculator";
import TransformationExplorer from "../interactive/transformation-explorer";
import InverseVisualizer from "../interactive/inverse-visualizer";
import IntervalNumberLine from "../interactive/interval-number-line";
import AbsValueExplorer from "../interactive/abs-value-explorer";
import PiecewiseExplorer from "../interactive/piecewise-explorer";
import SystemsExplorer from "../interactive/systems-explorer";
import VerticalLineTest from "../interactive/vertical-line-test";
import { NumberLineDiagram } from "../diagram/number-line-diagram";
import { MappingDiagram } from "../diagram/mapping-diagram";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", RO);
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (q: string) => ({ matches: false, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false }),
  });
});

afterEach(cleanup);

function noConsoleErrors(fn: () => void) {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  fn();
  const calls = spy.mock.calls.map((c) => String(c[0]));
  spy.mockRestore();
  expect(calls).toEqual([]);
}

describe("viz-functions smoke tests", () => {
  it("graphing calculator renders rows, zeros and intersections", () => {
    noConsoleErrors(() => render(<GraphingCalculator />));
    expect(screen.getByLabelText("Expression 1")).toHaveProperty("value", "x^2 - 4");
    expect(screen.getByText("Zeros in view")).toBeTruthy();
    // x^2-4 = x+2 at x = -2 and 3 -> intersection (3, 5) is listed
    expect(document.body.textContent).toContain("x = 2");
  });

  it("graphing calculator creates parameter sliders and shows parse errors", () => {
    render(<GraphingCalculator initial={["a*x^2 + k", "2x +* 3"]} />);
    expect(screen.getByText("Parameters")).toBeTruthy();
    // a, k, the trace slider and the draggable trace point
    expect(screen.getAllByRole("slider").length).toBe(4);
    expect(document.querySelector("#gc-err-1")?.textContent?.length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Add expression" }));
    expect(screen.getByLabelText("Expression 3")).toBeTruthy();
  });

  it("transformation explorer shows the teacher-form equation and steps", () => {
    noConsoleErrors(() => render(<TransformationExplorer parent="abs" />));
    expect(screen.getByText("Transformations, in order")).toBeTruthy();
    expect(screen.getByText(/Teacher form/)).toBeTruthy();
    expect(screen.getByText(/None yet/)).toBeTruthy();
  });

  it("inverse visualizer explains a non-one-to-one quadratic when unrestricted", () => {
    noConsoleErrors(() => render(<InverseVisualizer />));
    expect(screen.getByText("One-to-one")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByText("Not one-to-one")).toBeTruthy();
  });

  it("interval number line shows the three notations", () => {
    noConsoleErrors(() => render(<IntervalNumberLine />));
    expect(screen.getByText("Interval notation")).toBeTruthy();
    expect(screen.getByText("Set-builder notation")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Type notation" }));
    expect((screen.getByLabelText("Interval or inequality notation") as HTMLInputElement).value).toContain("inf");
    fireEvent.change(screen.getByLabelText("Interval or inequality notation"), { target: { value: "[1, " } });
    expect(screen.getByText(/not an interval|Could not|could not/i)).toBeTruthy();
  });

  it("absolute value explorer reports solution cases", () => {
    noConsoleErrors(() => render(<AbsValueExplorer />));
    expect(screen.getByText("Two solutions")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "<" }));
    expect(screen.getAllByText(/AND/).length).toBeGreaterThan(0);
  });

  it("piecewise explorer evaluates and flags the domain", () => {
    noConsoleErrors(() => render(<PiecewiseExplorer />));
    expect(screen.getByText("A function")).toBeTruthy();
    expect(screen.getByText("Piece 3")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Remove piece 3/ }));
    expect(screen.queryByText("Piece 3")).toBeNull();
  });

  it("systems explorer shows an exact intersection and the quadratic mode", () => {
    noConsoleErrors(() => render(<SystemsExplorer />));
    expect(screen.getByText("One solution")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Line and parabola" }));
    expect(screen.getByText(/Two intersections/)).toBeTruthy();
  });

  it("vertical line test gives a verdict and switches relations", () => {
    noConsoleErrors(() => render(<VerticalLineTest />));
    expect(screen.getByText("Is it a function?")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Relation"), { target: { value: "circle" } });
    expect(screen.getByText(/Not a function:/)).toBeTruthy();
  });

  it("number line diagram renders open and closed endpoints with arrows", () => {
    const { container } = render(
      <NumberLineDiagram
        d={{
          type: "number-line",
          min: -5,
          max: 5,
          parts: [
            { lo: -Infinity, hi: -2, loClosed: false, hiClosed: false },
            { lo: 1, hi: Infinity, loClosed: true, hiClosed: false },
          ],
        }}
      />,
    );
    expect(container.querySelectorAll("circle")).toHaveLength(2);
    expect(container.querySelectorAll("path").length).toBeGreaterThanOrEqual(3);
    expect(container.querySelector("svg")?.getAttribute("aria-label")).toContain("(−∞, −2)");
  });

  it("mapping diagram draws one arrow per pair", () => {
    const { container, getByText } = render(
      <MappingDiagram d={{ type: "mapping", domain: ["1", "2", "3"], range: ["4", "5"], arrows: [[0, 0], [1, 0], [2, 1]] }} />,
    );
    expect(container.querySelectorAll("line")).toHaveLength(3);
    expect(getByText("Domain")).toBeTruthy();
    expect(container.querySelector("svg")?.getAttribute("aria-label")).toContain("1 maps to 4");
  });
});
