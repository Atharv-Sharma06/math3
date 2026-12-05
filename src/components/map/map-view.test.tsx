// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

let search = "";
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(search),
  usePathname: () => "/map",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
}));

import { GROUP_LABELS, SKILLS, getSkill } from "@/lib/curriculum";
import { useStudy } from "@/lib/store/store";
import { NOW, miss, series } from "@/lib/mastery/testkit";
import { MapView } from "./map-view";
import { ancestorsOf, descendantsOf, layoutGraph, nearestInDirection, searchSkills, wrapLabel } from "./graph-utils";
import { knowledgeGraph } from "@/lib/mastery";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  Element.prototype.scrollIntoView ??= () => {};
  window.matchMedia ??= ((q: string) => ({
    matches: q.includes("min-width"),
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
  search = "";
  useStudy.setState({ hydrated: true, attempts: [] });
});
afterEach(() => cleanup());

const nodeEls = () => document.querySelectorAll("[data-node-id]");
const withPrereq = SKILLS.find((s) => s.prerequisites.length >= 2 && s.group !== "f")!;

describe("knowledge map", () => {
  it("renders every skill as a node inside labeled unit bands, with a legend", () => {
    render(<MapView />);
    expect(nodeEls().length).toBe(SKILLS.length);
    for (const g of Object.keys(GROUP_LABELS)) expect(document.querySelector(`[data-band="${g}"]`)).not.toBeNull();
    const legend = screen.getByRole("list", { name: "Legend" });
    expect(within(legend).getAllByRole("listitem").length).toBe(7);
  });

  it("shows no fabricated progress before hydration", () => {
    useStudy.setState({ hydrated: false });
    render(<MapView />);
    for (const n of nodeEls()) expect(n.getAttribute("data-status")).toBe("pending");
  });

  it("opens details with prerequisites when a node is selected", () => {
    render(<MapView />);
    const node = document.querySelector(`[data-node-id="${withPrereq.id}"]`)!;
    fireEvent.click(node);
    const panel = screen.getByTestId("skill-detail");
    expect(panel.getAttribute("data-skill-id")).toBe(withPrereq.id);
    expect(within(panel).getByRole("heading", { name: "What you need first" })).toBeTruthy();
    for (const p of withPrereq.prerequisites) expect(within(panel).getAllByText(getSkill(p)!.name).length).toBeGreaterThan(0);
    const practice = within(panel).getByRole("link", { name: /Practice this skill/ });
    expect(practice.getAttribute("href")).toBe(`/practice?skill=${withPrereq.id}`);
  });

  it("makes the primary action practicing the weak prerequisite first", () => {
    const weak = withPrereq.prerequisites[0]!;
    const shift = Date.now() - NOW;
    useStudy.setState({ attempts: series(weak, miss(6)).map((a) => ({ ...a, ts: a.ts + shift })) });
    render(<MapView />);
    fireEvent.click(document.querySelector(`[data-node-id="${withPrereq.id}"]`)!);
    const panel = screen.getByTestId("skill-detail");
    const cta = within(panel).getByRole("link", { name: new RegExp(`Practice ${getSkill(weak)!.name} first`) });
    expect(cta.getAttribute("href")).toBe(`/practice?skill=${weak}`);
    expect(within(panel).getAllByText("Study this first").length).toBeGreaterThan(0);
  });

  it("search centers the chosen skill and opens it", () => {
    render(<MapView />);
    const target = SKILLS.find((s) => s.group === "u6" && s.name.length > 12)!;
    const canvas = screen.getByTestId("map-canvas");
    const before = screen.getByTestId("map-viewport").style.transform;
    const box = screen.getByRole("combobox", { name: "Find a skill" });
    fireEvent.change(box, { target: { value: target.name } });
    expect(screen.getByRole("listbox")).toBeTruthy();
    fireEvent.keyDown(box, { key: "Enter" });
    expect(canvas.getAttribute("data-center-id")).toBe(target.id);
    expect(screen.getByTestId("map-viewport").style.transform).not.toBe(before);
    expect(screen.getByTestId("skill-detail").getAttribute("data-skill-id")).toBe(target.id);
    expect(document.querySelector(`[data-node-id="${target.id}"]`)!.getAttribute("aria-pressed")).toBe("true");
  });

  it("filters to one unit plus its cross-unit prerequisites", () => {
    render(<MapView />);
    fireEvent.change(screen.getByLabelText("Show one unit and its prerequisites"), { target: { value: "u4" } });
    const ids = [...nodeEls()].map((n) => n.getAttribute("data-node-id")!);
    expect(ids.length).toBeLessThan(SKILLS.length);
    for (const s of SKILLS.filter((s) => s.group === "u4")) expect(ids).toContain(s.id);
    expect(ids.some((id) => getSkill(id)!.group !== "u4")).toBe(true);
  });

  it("toggles related links", () => {
    render(<MapView />);
    const count = () => document.querySelectorAll("path[stroke-dasharray='1 5']").length;
    expect(count()).toBe(0);
    fireEvent.click(screen.getByRole("switch"));
    expect(count()).toBeGreaterThan(0);
  });

  it("moves between nodes with the arrow keys and opens with Enter", () => {
    render(<MapView />);
    const g = knowledgeGraph({});
    const layout = layoutGraph(g, null);
    const from = layout.nodes.find((n) => descendantsOf(n.id).size > 0 && layout.nodes.some((m) => m.x > n.x))!;
    const expected = nearestInDirection(from, layout.nodes, "right")!;
    const el = document.querySelector<SVGGElement>(`[data-node-id="${from.id}"]`)!;
    el.focus();
    fireEvent.keyDown(el, { key: "ArrowRight" });
    expect(document.activeElement?.getAttribute("data-node-id")).toBe(expected.id);
    fireEvent.keyDown(document.activeElement!, { key: "Enter" });
    expect(screen.getByTestId("skill-detail").getAttribute("data-skill-id")).toBe(expected.id);
  });

  it("list view shows the same skills grouped by unit", () => {
    render(<MapView />);
    fireEvent.click(screen.getByRole("radio", { name: "List" }));
    const list = screen.getByTestId("map-list");
    expect(within(list).getAllByRole("heading", { level: 2 }).length).toBe(Object.keys(GROUP_LABELS).length);
    expect(list.querySelectorAll("button[data-skill-id]").length).toBe(SKILLS.length);
    expect(document.querySelector("[data-node-id]")).toBeNull();
    fireEvent.click(list.querySelector(`button[data-skill-id="${withPrereq.id}"]`)!);
    expect(screen.getByTestId("skill-detail").getAttribute("data-skill-id")).toBe(withPrereq.id);
  });

  it("selects the skill from the ?skill= link", () => {
    search = `skill=${withPrereq.id}`;
    render(<MapView />);
    expect(screen.getByTestId("skill-detail").getAttribute("data-skill-id")).toBe(withPrereq.id);
  });

  it("study next lists ready skills and weak blockers from real data", () => {
    const weak = withPrereq.prerequisites[0]!;
    const shift = Date.now() - NOW;
    useStudy.setState({ attempts: series(weak, miss(6)).map((a) => ({ ...a, ts: a.ts + shift })) });
    render(<MapView />);
    const strip = screen.getByRole("region", { name: "Study next" });
    expect(within(strip).getByText(/Fix first/)).toBeTruthy();
    expect(within(strip).getAllByText(getSkill(weak)!.name).length).toBeGreaterThan(0);
    act(() => {});
  });
});

describe("graph utils", () => {
  it("computes ancestors and descendants consistently", () => {
    const s = withPrereq;
    for (const a of ancestorsOf(s.id)) expect(descendantsOf(a).has(s.id)).toBe(true);
  });
  it("searches by name and wraps labels to two lines", () => {
    expect(searchSkills("zzzzqq")).toEqual([]);
    const s = SKILLS[10]!;
    expect(searchSkills(s.name)[0]).toBe(s.id);
    const [a, b] = wrapLabel("A very long skill name that keeps going and going well past two lines of text", 21);
    expect(a.length).toBeLessThanOrEqual(21);
    expect(b!.length).toBeLessThanOrEqual(21);
  });
});
