// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const webgl = vi.hoisted(() => ({ on: true }));

vi.mock("@/components/viz/three/webgl", () => ({
  webglAvailable: () => webgl.on,
  useWebgl: () => webgl.on,
}));
// The three.js scene needs a real GPU; replace the canvases with light stand-ins that expose their props.
vi.mock("@/components/viz/three/solid-canvas", () => ({
  default: (p: { kind: string; ariaLabel: string; section?: { name: string } | null }) => (
    <div data-testid="solid-canvas" data-kind={p.kind} data-section={p.section?.name ?? ""} aria-label={p.ariaLabel} />
  ),
}));
vi.mock("@/components/viz/three/revolution-canvas", () => ({
  default: (p: { shape: string; sweepDeg: number }) => <div data-testid="rev-canvas" data-shape={p.shape} data-sweep={p.sweepDeg} />,
}));

import Solid3d from "@/components/viz/interactive/solid-3d";
import CrossSectionExplorer from "@/components/viz/interactive/cross-section-explorer";
import { SolidDiagram } from "@/components/viz/diagram/solid-diagram";
import { SOLID_KINDS } from "@/lib/viz-math/solids";

beforeAll(() => {
  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver = RO;
  window.matchMedia = ((q: string) => ({
    matches: false,
    media: q,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

let root: Root | null = null;
let host: HTMLElement | null = null;
function mount(node: React.ReactElement): HTMLElement {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  act(() => root!.render(node));
  return host;
}
afterEach(() => {
  act(() => root?.unmount());
  host?.remove();
  root = null;
  host = null;
  webgl.on = true;
  vi.restoreAllMocks();
});

const text = (el: HTMLElement) => el.textContent ?? "";

describe("Solid3d", () => {
  it("renders with no props: canvas, controls and exact readouts for the default cylinder", () => {
    const errors = vi.spyOn(console, "error");
    const el = mount(createElement(Solid3d, {}));
    expect(el.querySelector('[data-testid="solid-canvas"]')?.getAttribute("data-kind")).toBe("cylinder");
    const t = text(el);
    expect(t).toContain("Lateral area");
    expect(t).toContain("Total surface area");
    expect(t).toContain("Volume");
    // Default cylinder r=3, h=5: V = 45π ≈ 141.37 (KaTeX output also contains the MathML text).
    expect(t).toContain("45π");
    expect(t).toContain("141.37");
    expect(el.querySelector("select")).not.toBeNull();
    expect(el.querySelectorAll('[role="slider"]').length).toBe(2);
    expect(errors).not.toHaveBeenCalled();
  });

  it("shows the slant-height right triangle for a cone and slices when asked", () => {
    const el = mount(createElement(Solid3d, { solid: "cone" as const, crossSection: true }));
    const t = text(el);
    expect(t).toContain("slant height");
    expect(t).toContain("l=5"); // default cone r=3, h=4
    expect(t).toContain("Slicing plane");
    expect(el.querySelector('[data-testid="solid-canvas"]')?.getAttribute("data-section")).toBe("circle");
    expect(el.querySelector('[data-testid="section-name"]')?.textContent).toBe("Circle");
  });

  it("changing the solid updates the readout", () => {
    const el = mount(createElement(Solid3d, {}));
    const select = el.querySelector("select") as HTMLSelectElement;
    act(() => {
      const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")!.set!;
      setter.call(select, "sphere");
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(el.querySelector('[data-testid="solid-canvas"]')?.getAttribute("data-kind")).toBe("sphere");
    expect(text(el)).toContain("36π"); // 4π(3)² surface area
  });

  it("falls back to the flat drawing when WebGL is unavailable", () => {
    webgl.on = false;
    const el = mount(createElement(Solid3d, { solid: "square-pyramid" as const }));
    expect(el.querySelector('[data-testid="solid-canvas"]')).toBeNull();
    expect(el.querySelector("svg[role='img']")).not.toBeNull();
    expect(text(el)).toContain("WebGL is off");
  });
});

describe("CrossSectionExplorer", () => {
  it("renders with no props and names the cross section", () => {
    const errors = vi.spyOn(console, "error");
    const el = mount(createElement(CrossSectionExplorer));
    expect(text(el)).toContain("The cross section is");
    expect(el.querySelector('[data-testid="section-name"]')?.textContent).toBeTruthy();
    expect(el.querySelectorAll("[aria-label='Possible cross sections'] li").length).toBeGreaterThan(2);
    expect(errors).not.toHaveBeenCalled();
  });

  it("switches to solids of revolution and shows the washer / disk volume", () => {
    const el = mount(createElement(CrossSectionExplorer));
    const radios = [...el.querySelectorAll('[role="radio"]')] as HTMLButtonElement[];
    const rev = radios.find((b) => b.textContent === "Solids of revolution")!;
    act(() => rev.click());
    expect(el.querySelector('[data-testid="rev-canvas"]')?.getAttribute("data-shape")).toBe("triangle");
    const t = text(el);
    expect(t).toContain("Cone");
    expect(t).toContain("12π"); // right triangle r=3, h=4 -> V = 1/3 π 9 4
    expect(t).toContain("Play sweep");
  });

  it("hides the play button when reduced motion is on", () => {
    document.documentElement.classList.add("reduce-motion");
    try {
      const el = mount(createElement(CrossSectionExplorer));
      const rev = ([...el.querySelectorAll('[role="radio"]')] as HTMLButtonElement[]).find((b) => b.textContent === "Solids of revolution")!;
      act(() => rev.click());
      expect(text(el)).not.toContain("Play sweep");
      expect(el.querySelector('[role="slider"]')).not.toBeNull();
    } finally {
      document.documentElement.classList.remove("reduce-motion");
    }
  });
});

describe("SolidDiagram", () => {
  const labelSets: Record<string, Record<string, string>> = {
    "rect-prism": { l: "8 cm", w: "5 cm", h: "$x$ cm" },
    "tri-prism": { a: "3", b: "4", c: "?", h: "10" },
    cylinder: { r: "4 cm", h: "10 cm" },
    cone: { r: "6", h: "8", l: "?" },
    "square-pyramid": { s: "10", h: "12", l: "?" },
    "rect-pyramid": { l: "10", w: "6", h: "12" },
    sphere: { r: "5" },
    hemisphere: { r: "7", d: "14" },
  };
  for (const [solid, labels] of Object.entries(labelSets)) {
    it(`renders every label for ${solid}`, () => {
      const el = mount(createElement(SolidDiagram, { d: { type: "solid", solid: solid as never, labels } }));
      expect(el.querySelector("svg")).not.toBeNull();
      for (const v of Object.values(labels)) expect(text(el)).toContain(v.replace(/\$/g, ""));
    });
  }
  it("renders with no labels and lists unplaceable labels instead of dropping them", () => {
    const empty = mount(createElement(SolidDiagram, { d: { type: "solid", solid: "cone", labels: {} } }));
    expect(empty.querySelector("svg")).not.toBeNull();
    act(() => root?.unmount());
    const odd = mount(createElement(SolidDiagram, { d: { type: "solid", solid: "sphere", labels: { r: "3", volume: "36π" } } }));
    expect(text(odd)).toContain("volume");
  });
  it("covers every solid kind used by the 3-D tool", () => {
    for (const k of SOLID_KINDS) expect(Object.keys(labelSets)).toContain(k);
  });
});
