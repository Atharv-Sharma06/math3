// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import UnitCircle from "../interactive/unit-circle";
import RadianExplorer from "../interactive/radian-explorer";
import SinusoidBuilder from "../interactive/sinusoid-builder";
import FerrisWheel from "../interactive/ferris-wheel";
import SamplingSimulator from "../interactive/sampling-simulator";
import MarginOfErrorSimulator from "../interactive/margin-of-error-simulator";
import RandomAssignment from "../interactive/random-assignment";
import { UnitCircleDiagram } from "../diagram/unit-circle-diagram";
import { StatDiagram } from "../diagram/stat-diagram";
import { Diagram } from "../diagram/diagram";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", RO);
  vi.stubGlobal(
    "matchMedia",
    (query: string) => ({
      matches: query.includes("reduce"),
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent: () => false,
    }),
  );
});

afterEach(() => cleanup());

const errors: unknown[][] = [];
const origError = console.error;
beforeAll(() => {
  console.error = (...a: unknown[]) => {
    errors.push(a);
    origError(...a);
  };
});

describe("interactive visualizations render with no props", () => {
  it("unit circle shows exact values, sign rules and graphs, and reacts to the keyboard", () => {
    const { container } = render(<UnitCircle />);
    expect(screen.getByText("Terminal point (exact)")).toBeTruthy();
    expect(screen.getByText("Quadrant I")).toBeTruthy();
    expect(screen.getAllByRole("figure").length).toBeGreaterThanOrEqual(3); // circle + sin + cos
    const handle = screen.getByRole("slider", { name: "Angle on the unit circle" });
    expect(handle.getAttribute("aria-valuenow")).toBe("30");
    fireEvent.keyDown(handle, { key: "ArrowRight" });
    expect(handle.getAttribute("aria-valuenow")).toBe("45");
    fireEvent.keyDown(handle, { key: "ArrowRight" });
    fireEvent.keyDown(handle, { key: "ArrowRight" });
    expect(handle.getAttribute("aria-valuenow")).toBe("75");
    fireEvent.keyDown(handle, { key: "ArrowRight" });
    expect(handle.getAttribute("aria-valuenow")).toBe("90");
    expect(screen.getByText("On the positive y-axis")).toBeTruthy();
    expect(container.textContent).toContain("is undefined");
    // click a standard-angle chip (radians) -> 150 degrees
    fireEvent.click(screen.getByRole("radio", { name: "Radians" }));
    fireEvent.click(screen.getByRole("button", { name: "5π/6" }));
    expect(screen.getByRole("slider", { name: "Angle on the unit circle" }).getAttribute("aria-valuenow")).toBe("150");
    expect(screen.getByText("Quadrant II")).toBeTruthy();
    expect(container.textContent).toContain("30");
  });

  it("unit circle respects showGraphs=false", () => {
    render(<UnitCircle showGraphs={false} units="radians" />);
    expect(screen.getAllByRole("figure")).toHaveLength(1);
  });

  it("radian explorer", () => {
    const { container } = render(<RadianExplorer />);
    expect(screen.getByText("One radian")).toBeTruthy();
    expect(container.textContent).toContain("Arc length");
    fireEvent.click(screen.getByRole("button", { name: "Half turn (π)" }));
    expect(container.textContent).toContain("3.1416");
    expect(container.textContent).toContain("180");
  });

  it("sinusoid builder", () => {
    const { container } = render(<SinusoidBuilder />);
    expect(screen.getByText("Equation")).toBeTruthy();
    expect(container.textContent).toContain("amplitude");
    expect(screen.getByText("Key points of one cycle")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Cosine" }));
    expect(screen.getByText("Same graph as a sine")).toBeTruthy();
  });

  it("ferris wheel does not autoplay under reduced motion and can be played", () => {
    vi.useFakeTimers();
    try {
      const { container } = render(<FerrisWheel />);
      expect(screen.getByRole("button", { name: "Play the wheel" })).toBeTruthy();
      expect(container.textContent).toContain("Model for this start");
      expect(container.textContent).toContain("When is the rider at height y?");
      expect(container.textContent).toMatch(/2 times in one period/);
      fireEvent.click(screen.getByRole("button", { name: "Play the wheel" }));
      expect(screen.getByRole("button", { name: "Pause the wheel" })).toBeTruthy();
      act(() => {
        vi.advanceTimersByTime(200);
      });
      fireEvent.click(screen.getByRole("button", { name: "Pause the wheel" }));
    } finally {
      vi.useRealTimers();
    }
  });

  it("sampling simulator runs samples", () => {
    const { container } = render(<SamplingSimulator />);
    expect(container.textContent).toContain("Parameter (whole school)");
    expect(container.textContent).toContain("Across 1 sample");
    fireEvent.click(screen.getByRole("button", { name: "Run 100 samples" }));
    expect(container.textContent).toContain("Across 101 samples");
    expect(container.textContent).toContain("bias");
    fireEvent.change(screen.getByLabelText("Sampling method"), { target: { value: "convenience" } });
    expect(container.textContent).toContain("Across 1 sample");
    fireEvent.click(screen.getByRole("button", { name: "Run 100 samples" }));
    expect(container.textContent).toContain("this method is biased");
  });

  it("margin-of-error simulator", () => {
    const { container } = render(<MarginOfErrorSimulator />);
    expect(container.textContent).toContain("Capture rate");
    expect(container.textContent).toContain("Assumptions behind these intervals");
    fireEvent.click(screen.getByRole("button", { name: "Draw 100" }));
    expect(container.textContent).toContain("Sampling distribution");
    expect(container.textContent).toMatch(/of 140\)?/);
    expect(within(container).getByText("1/√n")).toBeTruthy();
  });

  it("random assignment", () => {
    const { container } = render(<RandomAssignment />);
    expect(container.textContent).toContain("Random assignment");
    expect(container.textContent).toContain("Self-selection");
    fireEvent.click(screen.getByRole("button", { name: /Re-randomize/ }));
    fireEvent.click(screen.getByRole("button", { name: /Repeat 200 times/ }));
    expect(container.textContent).toContain("mean difference in motivated share");
  });
});

describe("diagrams", () => {
  it("unit circle diagram hides the terminal point's coordinates by default (they are often the answer)", () => {
    const { container } = render(<UnitCircleDiagram d={{ type: "unit-circle", angleDeg: 150, showPoint: true, showReference: true }} />);
    const label = container.querySelector("svg")?.getAttribute("aria-label") ?? "";
    expect(label).toContain("150");
    expect(label).not.toContain("√3/2");
    expect(container.textContent).toContain("ref 30");
    expect(container.textContent).not.toContain("√3/2");
  });

  it("unit circle diagram shows coordinates when asked (e.g. on a flashcard's answer side)", () => {
    const { container } = render(<UnitCircleDiagram d={{ type: "unit-circle", angleDeg: 150, showPoint: true, showCoordinates: true }} />);
    expect(container.textContent).toContain("√3/2");
    expect(container.querySelector("svg")?.getAttribute("aria-label")).toContain("√3/2");
  });

  it("unit circle diagram without an angle labels the standard angles", () => {
    const { container } = render(<UnitCircleDiagram d={{ type: "unit-circle" }} />);
    expect(container.textContent).toContain("330°");
  });

  const cases: [string, Parameters<typeof StatDiagram>[0]["d"], string][] = [
    ["dot", { type: "stat", chart: "dot", data: [1, 2, 2, 3, 3, 3, 4], xLabel: "Score" }, "Dot plot of 7 values"],
    ["histogram", { type: "stat", chart: "histogram", data: [1, 2, 2, 3, 3, 3, 4, 8, 9, 9], xLabel: "Hours" }, "Histogram of 10 values"],
    ["box", { type: "stat", chart: "box", data: [1, 2, 3, 4, 5, 6, 7, 8, 40] }, "median 5"],
    ["scatter", { type: "stat", chart: "scatter", data: [[1, 2], [2, 4], [3, 5]], xLabel: "x", yLabel: "y" }, "Scatter plot of 3 points"],
    ["bar", { type: "stat", chart: "bar", data: [{ label: "A", value: 3 }, { label: "B", value: 5 }] }, "Bar chart: A 3, B 5"],
  ];
  for (const [name, d, label] of cases) {
    it(`stat diagram: ${name}`, () => {
      const { container } = render(<StatDiagram d={d} />);
      expect(container.querySelector("svg")?.getAttribute("aria-label")).toContain(label);
    });
  }

  it("stat diagram handles empty data", () => {
    render(<StatDiagram d={{ type: "stat", chart: "histogram", data: [] }} />);
    expect(screen.getByText(/No data to display/)).toBeTruthy();
  });

  it("box plot shows the computed five-number summary and an outlier", () => {
    const { container } = render(<StatDiagram d={{ type: "stat", chart: "box", data: [1, 2, 3, 4, 5, 6, 7, 8, 30] }} />);
    expect(container.textContent).toContain("Q1 2.5");
    expect(container.textContent).toContain("Q3 7.5");
    expect(container.textContent).toContain("max 30");
  });

  it("Diagram dispatches the new types", () => {
    const { container } = render(<Diagram diagram={{ type: "stat", chart: "bar", data: [{ label: "x", value: 1 }], caption: "A bar chart" }} />);
    expect(container.querySelector("svg")).toBeTruthy();
    expect(container.textContent).toContain("A bar chart");
  });
});

describe("console hygiene", () => {
  it("logged no React errors or warnings", () => {
    const bad = errors.filter((e) => String(e[0]).match(/key|Warning|act\(/));
    expect(bad).toEqual([]);
  });
});
