// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let search = "";
vi.mock("next/navigation", () => ({
  usePathname: () => "/formulas",
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
  useSearchParams: () => new URLSearchParams(search),
}));

import { FormulasView } from "../formulas-view";
import { PrintView } from "../print-view";
import { searchFormulas } from "../search";
import { FORMULAS } from "@/content/formulas";
import { useStudy } from "@/lib/store/store";
import { emptyState } from "@/lib/store/types";

beforeEach(() => {
  search = "";
  Element.prototype.scrollIntoView = () => {};
  useStudy.setState({ ...emptyState(), hydrated: true });
});
afterEach(cleanup);

describe("formula search", () => {
  it("matches name, tags and variables, requiring every term", () => {
    expect(searchFormulas(FORMULAS, "").length).toBe(FORMULAS.length);
    const byName = searchFormulas(FORMULAS, "logarithm");
    expect(byName.length).toBeGreaterThan(0);
    expect(byName.length).toBeLessThan(FORMULAS.length);
    expect(searchFormulas(FORMULAS, "logarithm zzzqqq")).toHaveLength(0);
  });
});

describe("FormulasView", () => {
  it("filters by search text and unit", () => {
    render(<FormulasView />);
    const total = screen.getAllByRole("article").length;
    expect(total).toBe(FORMULAS.length);
    fireEvent.change(screen.getByLabelText("Search formulas"), { target: { value: "logarithm" } });
    const filtered = screen.getAllByRole("article").length;
    expect(filtered).toBeLessThan(total);
    fireEvent.change(screen.getByLabelText("Search formulas"), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Unit"), { target: { value: "u3" } });
    expect(screen.getAllByRole("article")).toHaveLength(FORMULAS.filter((f) => f.unitId === "u3").length);
  });

  it("bookmarks a formula and filters to bookmarked", () => {
    render(<FormulasView />);
    const f = FORMULAS[0]!;
    fireEvent.click(screen.getByRole("button", { name: `Bookmark ${f.name}` }));
    expect(useStudy.getState().bookmarks.formulas).toEqual([f.id]);
    fireEvent.click(screen.getByRole("switch", { name: "Bookmarked" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });

  it("deep link ?f= expands that formula with its details", () => {
    const f = FORMULAS.find((x) => x.id === "u3.log-definition")!;
    search = `f=${f.id}`;
    render(<FormulasView />);
    expect(screen.getByText("Worked example")).toBeTruthy();
    expect(screen.getByText("Common mistakes")).toBeTruthy();
  });

  it("Quiz me hides the formula until revealed", () => {
    search = `f=${FORMULAS[0]!.id}`;
    render(<FormulasView />);
    fireEvent.click(screen.getByRole("button", { name: "Quiz me" }));
    expect(screen.queryByText("Worked example")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reveal formula" }));
    expect(screen.getByText("Worked example")).toBeTruthy();
  });
});

describe("PrintView", () => {
  it("renders selected units only", () => {
    search = "units=u2,u4";
    render(<PrintView />);
    const sheet = screen.getByTestId("sheet");
    expect(sheet.querySelectorAll("section")).toHaveLength(2);
    expect(screen.getByLabelText("Unit 2")).toBeTruthy();
    expect(screen.queryByLabelText("Unit 3")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Unit 3" }));
    expect(screen.getByLabelText("Unit 3")).toBeTruthy();
  });

  it("defaults to every unit and calls window.print", () => {
    const print = vi.fn();
    window.print = print;
    render(<PrintView />);
    expect(screen.getByTestId("sheet").querySelectorAll("section")).toHaveLength(8);
    fireEvent.click(screen.getByRole("button", { name: /Print/ }));
    expect(print).toHaveBeenCalled();
  });
});
