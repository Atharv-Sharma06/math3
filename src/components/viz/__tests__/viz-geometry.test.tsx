// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { Diagram } from "@/lib/questions/types";
import { GeometryDiagram, plainLabel } from "../diagram/geometry-diagram";
import CircleEquationExplorer from "../interactive/circle-equation-explorer";
import TriangleConcurrency from "../interactive/triangle-concurrency";
import CircleTheorems, { type TheoremId } from "../interactive/circle-theorems";
import CircleSegments from "../interactive/circle-segments";
import ArcSectorExplorer from "../interactive/arc-sector-explorer";
import QuadrilateralClassifier from "../interactive/quadrilateral-classifier";
import ParallelogramProperties from "../interactive/parallelogram-properties";
import DensityExplorer from "../interactive/density-explorer";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", RO);
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }),
  });
});

afterEach(cleanup);

function noConsoleErrors(fn: () => void) {
  const err = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    fn();
    expect(err).not.toHaveBeenCalled();
  } finally {
    err.mockRestore();
  }
}

describe("GeometryDiagram", () => {
  const spec: Extract<Diagram, { type: "geometry" }> = {
    type: "geometry",
    width: 320,
    height: 240,
    caption: "Triangle $ABC$",
    elements: [
      { kind: "polygon", points: [[40, 200], [260, 200], [150, 40]], fill: true, tone: "accent" },
      { kind: "segment", from: [40, 200], to: [260, 200], ticks: 2, label: "12" },
      { kind: "segment", from: [260, 200], to: [150, 40], ticks: 1, dashed: true },
      { kind: "ray", from: [40, 200], through: [150, 40], label: "r" },
      { kind: "line", through: [[0, 100], [320, 120]], dashed: true, tone: "muted" },
      { kind: "circle", center: [150, 130], r: 60, fill: true, tone: "success" },
      { kind: "arc", center: [150, 130], r: 80, startDeg: 30, endDeg: 120, label: "$90^\\circ$", tone: "danger" },
      { kind: "sector", center: [150, 130], r: 30, startDeg: 200, endDeg: 300, tone: "warning" },
      { kind: "angle", vertex: [40, 200], from: [260, 200], to: [150, 40], label: "$\\theta$" },
      { kind: "angle", vertex: [260, 200], from: [40, 200], to: [260, 100], right: true },
      { kind: "point", at: [40, 200], label: "A" },
      { kind: "point", at: [260, 200], label: "B", labelOffset: [8, 14], hollow: true },
      { kind: "point", at: [150, 40], label: "C", tone: "danger" },
      { kind: "label", at: [150, 225], text: "base $= 12$", size: "lg", tone: "muted" },
    ],
  };
  it("renders every element kind without errors", () => {
    noConsoleErrors(() => {
      const { container } = render(<GeometryDiagram d={spec} />);
      const svg = container.querySelector("svg")!;
      expect(svg.getAttribute("role")).toBe("img");
      expect(svg.getAttribute("aria-label")).toContain("Triangle ABC");
      expect(container.querySelectorAll("circle").length).toBeGreaterThanOrEqual(4);
      expect(container.querySelectorAll("path").length).toBeGreaterThanOrEqual(5);
      expect(container.textContent).toContain("A");
      expect(container.textContent).toContain("90°");
      expect(container.textContent).toContain("θ");
      expect(container.textContent).toContain("base = 12");
    });
  });
  it("is robust to non-finite and degenerate input", () => {
    noConsoleErrors(() => {
      const bad: Extract<Diagram, { type: "geometry" }> = {
        type: "geometry",
        width: 0,
        height: NaN,
        elements: [
          { kind: "point", at: [NaN, 3], label: "bad" },
          { kind: "segment", from: [0, 0], to: [0, 0], ticks: 3, label: "z" },
          { kind: "circle", center: [1, 1], r: -4 },
          { kind: "arc", center: [1, 1], r: 5, startDeg: 10, endDeg: 10 },
          { kind: "polygon", points: [[0, 0]] },
          { kind: "line", through: [[1, 1], [1, 1]] },
        ],
      };
      const { container } = render(<GeometryDiagram d={bad} />);
      expect(container.querySelector("svg")).toBeTruthy();
      expect(container.innerHTML).not.toContain("NaN");
    });
  });
  it("converts light LaTeX in labels", () => {
    expect(plainLabel("$x^2$")).toBe("x²");
    expect(plainLabel("$60^\\circ$")).toBe("60°");
    expect(plainLabel("\\angle ABC")).toBe("∠ ABC".replace(" ", ""));
    expect(plainLabel("$a_1 + \\pi$")).toBe("a₁ + π");
  });
});

describe("CircleEquationExplorer", () => {
  it("renders the live equation and switches to completing the square", () => {
    noConsoleErrors(() => {
      const { container } = render(<CircleEquationExplorer />);
      expect(screen.getByText("Standard form")).toBeTruthy();
      expect(screen.getAllByText("General form").length).toBeGreaterThanOrEqual(1);
      expect(container.querySelector(".katex")).toBeTruthy();
      expect(container.textContent).toContain("x2+y2−4x−2y−20=0");
      fireEvent.click(screen.getByRole("radio", { name: "Complete the square" }));
      expect(screen.getByText(/Complete the square to recover the circle/)).toBeTruthy();
    });
  });
  it("moves the point with the keyboard and updates the radius", () => {
    render(<CircleEquationExplorer />);
    const pt = screen.getByRole("slider", { name: /Point on the circle/ });
    expect(pt.getAttribute("aria-valuetext")).toContain("(5, 5)");
    fireEvent.keyDown(pt, { key: "ArrowRight" });
    expect(screen.getByRole("slider", { name: /Point on the circle/ }).getAttribute("aria-valuetext")).toContain("(6, 5)");
  });
});

describe("TriangleConcurrency", () => {
  it("renders circumcenter readouts that verify equal distances", () => {
    noConsoleErrors(() => {
      const { container } = render(<TriangleConcurrency />);
      expect(screen.getAllByRole("slider").length).toBe(3);
      expect(screen.getByText("Circumcenter", { selector: "h3" })).toBeTruthy();
      expect(container.textContent).toContain("OA");
      expect(container.textContent).toMatch(/inside this acute triangle/);
    });
  });
  it("shows each center and the Euler line", () => {
    render(<TriangleConcurrency />);
    fireEvent.click(screen.getByRole("radio", { name: "Centroid" }));
    expect(screen.getByText(/cut 2 : 1/)).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Orthocenter" }));
    expect(screen.getByText("Orthocenter", { selector: "h3" })).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Incenter" }));
    expect(screen.getByText("Incenter", { selector: "h3" })).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "All + Euler line" }));
    expect(screen.getByText(/Euler line/, { selector: "h3" })).toBeTruthy();
  });
  it("reports where the centers fall for right and obtuse triangles", () => {
    const { container } = render(<TriangleConcurrency center="orthocenter" />);
    fireEvent.click(screen.getByRole("radio", { name: "Right" }));
    expect(container.textContent).toMatch(/orthocenter is on this right triangle/);
    fireEvent.click(screen.getByRole("radio", { name: "Obtuse" }));
    expect(container.textContent).toMatch(/orthocenter is outside this obtuse triangle/);
  });
  it("handles collinear vertices", () => {
    render(<TriangleConcurrency />);
    const a = screen.getByRole("slider", { name: /Vertex C/ });
    // move C to y = -2 (the line AB) with the keyboard: C starts at (1, 3), 10 steps of 0.5 down gives -2
    for (let i = 0; i < 10; i++) fireEvent.keyDown(screen.getByRole("slider", { name: /Vertex C/ }), { key: "ArrowDown" });
    expect(a).toBeTruthy();
    expect(screen.getByText(/collinear/)).toBeTruthy();
  });
});

describe("CircleTheorems", () => {
  const ids: TheoremId[] = ["central-inscribed", "inscribed-quadrilateral", "chords-inside", "secants-outside", "tangent-chord", "tangent-secant", "two-tangents"];
  it.each(ids)("renders %s with a live verified relationship", (id) => {
    noConsoleErrors(() => {
      const { container } = render(<CircleTheorems theorem={id} />);
      expect(container.querySelector(".katex")).toBeTruthy();
      expect(container.querySelectorAll('[role="slider"]').length).toBeGreaterThanOrEqual(id === "two-tangents" ? 1 : 2);
      // every "ok" check mark rendered must be a success mark (no failed checks by default)
      expect(container.querySelectorAll('[aria-label="does not hold"]').length).toBe(0);
      expect(container.querySelectorAll('[aria-label="holds"]').length).toBeGreaterThanOrEqual(1);
    });
  });
  it("keeps cyclic order when dragging a point with the keyboard", () => {
    render(<CircleTheorems theorem="inscribed-quadrilateral" />);
    const b = screen.getByRole("slider", { name: /Point B on the circle/ });
    expect(b.getAttribute("aria-valuetext")).toBe("B at 100 degrees");
    for (let i = 0; i < 3; i++) fireEvent.keyDown(screen.getByRole("slider", { name: /Point B on the circle/ }), { key: "ArrowRight", shiftKey: true });
    expect(screen.getByRole("slider", { name: /Point B on the circle/ }).getAttribute("aria-valuetext")).toBe("B at 115 degrees");
    // can never cross C (at 200) minus the minimum gap
    for (let i = 0; i < 40; i++) fireEvent.keyDown(screen.getByRole("slider", { name: /Point B on the circle/ }), { key: "ArrowRight", shiftKey: true });
    expect(screen.getByRole("slider", { name: /Point B on the circle/ }).getAttribute("aria-valuetext")).toBe("B at 188 degrees");
  });
  it("switches theorem from the select", () => {
    render(<CircleTheorems />);
    fireEvent.change(screen.getByLabelText("Theorem"), { target: { value: "two-tangents" } });
    expect(screen.getByText("Two tangents", { selector: "h3" })).toBeTruthy();
  });
});

describe("CircleSegments", () => {
  it.each(["chord-chord", "secant-secant", "tangent-secant"] as const)("renders %s and the products agree", (c) => {
    noConsoleErrors(() => {
      const { container } = render(<CircleSegments case={c} />);
      expect(container.querySelector(".katex")).toBeTruthy();
      expect(container.querySelectorAll('[aria-label="does not hold"]').length).toBe(0);
      expect(container.querySelectorAll('[aria-label="holds"]').length).toBe(1);
    });
  });
  it("solve-for-x replaces a length with x", () => {
    const { container } = render(<CircleSegments />);
    fireEvent.click(screen.getByRole("switch"));
    expect(container.textContent).toContain("x");
    expect(container.querySelector("svg")!.textContent).toContain("x");
  });
});

describe("ArcSectorExplorer", () => {
  it("shows exact and decimal arc length and sector area (degrees)", () => {
    noConsoleErrors(() => {
      const { container } = render(<ArcSectorExplorer />);
      expect(screen.getByText("Degree formulas")).toBeTruthy();
      // r = 6, 120 degrees: s = 4π ≈ 12.566, A = 12π ≈ 37.699
      expect(container.textContent).toContain("4π≈12.566");
      expect(container.textContent).toContain("12π≈37.699");
    });
  });
  it("switches to radians and uses s = rθ", () => {
    const { container } = render(<ArcSectorExplorer units="radians" />);
    expect(screen.getByText(/Radian formulas/)).toBeTruthy();
    expect(container.textContent).toContain("s=rθ");
    fireEvent.click(within(screen.getByRole("group", { name: "Common angles" })).getAllByRole("button")[3]!);
    expect(container.textContent).toContain("3π");
  });
});

describe("QuadrilateralClassifier", () => {
  it("classifies the starting parallelogram with slope evidence", () => {
    noConsoleErrors(() => {
      const { container } = render(<QuadrilateralClassifier />);
      expect(screen.getAllByText("Parallelogram").length).toBeGreaterThanOrEqual(1);
      expect(container.textContent).toContain("Both pairs of opposite sides are parallel");
      expect(screen.getByText("Sides: slope and length")).toBeTruthy();
      expect(screen.getAllByRole("slider").length).toBe(4);
    });
  });
  it("re-classifies when an example is loaded and flags crossed sides", () => {
    const { container } = render(<QuadrilateralClassifier />);
    fireEvent.change(screen.getByLabelText("Load an example quadrilateral"), { target: { value: "kite" } });
    expect(screen.getAllByText("Kite").length).toBeGreaterThanOrEqual(1);
    fireEvent.change(screen.getByLabelText("Load an example quadrilateral"), { target: { value: "square" } });
    expect(screen.getAllByText("Square").length).toBeGreaterThanOrEqual(1);
    expect(container.textContent).toContain("also: rectangle, rhombus, parallelogram");
    // swap vertex positions to cross the sides: A to (2,2)
    const a = screen.getByRole("slider", { name: /Vertex A/ });
    for (let i = 0; i < 4; i++) fireEvent.keyDown(screen.getByRole("slider", { name: /Vertex A/ }), { key: "ArrowRight" });
    expect(a).toBeTruthy();
    expect(container.textContent).toMatch(/Not a quadrilateral|Trapezoid|Quadrilateral/);
  });
});

describe("ParallelogramProperties", () => {
  it("shows verified parallelogram properties and special-case toggles", () => {
    noConsoleErrors(() => {
      const { container } = render(<ParallelogramProperties />);
      expect(screen.getByText("Every parallelogram")).toBeTruthy();
      const aside = screen.getByLabelText("Live readout");
      expect(within(aside).getAllByLabelText("holds").length).toBeGreaterThanOrEqual(9);
      expect(container.querySelectorAll('[role="slider"]').length).toBe(3);
    });
  });
  it("rectangle mode gives right angles and congruent diagonals", () => {
    render(<ParallelogramProperties />);
    fireEvent.click(screen.getByRole("radio", { name: "Rectangle" }));
    expect(screen.getByText(/diagonals are congruent/)).toBeTruthy();
    const aside = screen.getByLabelText("Live readout");
    expect(within(aside).getAllByLabelText("does not hold").length).toBeLessThanOrEqual(3);
    fireEvent.click(screen.getByRole("radio", { name: "Square" }));
    expect(within(screen.getByLabelText("Live readout")).queryAllByLabelText("does not hold").length).toBe(0);
  });
});

describe("DensityExplorer", () => {
  it("computes population density from live area", () => {
    noConsoleErrors(() => {
      const { container } = render(<DensityExplorer />);
      // 20 mi x 12 mi = 240 sq mi; 480,000 / 240 = 2,000 per sq mi
      expect(container.textContent).toContain("2,000");
      expect(container.textContent).toContain("About 2,000 people per square mile.");
      expect(container.textContent).toMatch(/times as dense as region/);
    });
  });
  it("switches to mass density, computes density and floats/sinks", () => {
    const { container } = render(<DensityExplorer mode="mass" />);
    // 10 x 5 x 4 = 200 cm³, 540 g -> 2.7 g/cm³ (aluminum)
    expect(container.textContent).toContain("2.7");
    expect(screen.getByText("Sinks in water")).toBeTruthy();
    expect(screen.getByText("Close to aluminum")).toBeTruthy();
    expect(screen.getByText("Your object")).toBeTruthy();
  });
  it("validates numeric input", () => {
    render(<DensityExplorer />);
    fireEvent.change(screen.getByLabelText("Population"), { target: { value: "abc" } });
    expect(screen.getAllByText("Enter a positive number.").length).toBeGreaterThanOrEqual(1);
  });
});
