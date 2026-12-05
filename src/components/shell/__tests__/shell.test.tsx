// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const push = vi.fn();
let pathname = "/";
vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => ({ push, replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
}));

import { AppShell } from "../app-shell";
import { FocusModeProvider, useFocusMode } from "../focus-mode";
import { Providers } from "../providers";
import { NAV_ITEMS } from "../nav";
import { useStudy } from "@/lib/store/store";

beforeAll(() => {
  // jsdom lacks these; Radix and cmdk use them.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  Element.prototype.scrollIntoView ??= () => {};
  window.matchMedia ??= ((q: string) => ({
    matches: false,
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
  pathname = "/";
  localStorage.clear();
  push.mockClear();
  useStudy.setState({ hydrated: true });
});
afterEach(() => cleanup());

function renderShell(children: React.ReactNode = <p>page body</p>) {
  return render(
    <Providers>
      <AppShell>{children}</AppShell>
    </Providers>,
  );
}

describe("app shell", () => {
  it("renders every nav item in order with the active one marked", () => {
    pathname = "/curriculum";
    renderShell();
    const nav = screen.getByRole("navigation", { name: "Main" });
    const links = Array.from(nav.querySelectorAll("a")).map((a) => a.textContent?.trim());
    expect(links).toEqual(NAV_ITEMS.map((n) => n.label));
    const current = nav.querySelector('[aria-current="page"]');
    expect(current?.textContent).toContain("Curriculum");
    expect(screen.getByText("Sources & notes")).toBeTruthy();
    expect(screen.getByText("page body")).toBeTruthy();
    expect(screen.getByText("Skip to content")).toBeTruthy();
  });

  it("highlights Curriculum on a lesson route", () => {
    pathname = "/learn/u1-d1-linear-review";
    renderShell();
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav.querySelector('[aria-current="page"]')?.textContent).toContain("Curriculum");
  });

  it("shows the open mistake count only after hydration", () => {
    useStudy.setState({
      hydrated: false,
      mistakes: {
        a: { resolved: false },
        b: { resolved: false },
        c: { resolved: true },
      } as never,
    });
    const { unmount } = renderShell();
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav.textContent).not.toMatch(/\b2\s*open/);
    expect(screen.getByRole("progressbar")).toBeTruthy();
    unmount();
    useStudy.setState({ hydrated: true });
    renderShell();
    expect(screen.getByRole("navigation", { name: "Main" }).textContent).toMatch(/2\s*open/);
    expect(screen.queryByRole("progressbar")).toBeNull();
    useStudy.setState({ mistakes: {} });
  });

  it("collapses to an icon rail and persists the choice", () => {
    renderShell();
    const toggle = screen.getByRole("button", { name: "Collapse sidebar" });
    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Expand sidebar" })).toBeTruthy();
    expect(localStorage.getItem("m3-sidebar-collapsed")).toBe("1");
    expect(document.querySelector("aside")?.getAttribute("data-collapsed")).toBe("true");
  });

  it("opens the mobile drawer from the menu button", () => {
    renderShell();
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(screen.getByRole("dialog", { name: "Navigation" })).toBeTruthy();
  });

  it("hides the sidebar and top bar in focus mode and Escape exits", () => {
    function Toggle() {
      const { toggleFocus } = useFocusMode();
      return <button onClick={toggleFocus}>enter focus</button>;
    }
    renderShell(<Toggle />);
    expect(screen.queryByRole("navigation", { name: "Main" })).toBeTruthy();
    fireEvent.click(screen.getByText("enter focus"));
    expect(screen.queryByRole("navigation", { name: "Main" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Open command palette" })).toBeNull();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("navigation", { name: "Main" })).toBeTruthy();
  });

  it("useFocusMode works without a provider", () => {
    function Probe() {
      return <span>{String(useFocusMode().focus)}</span>;
    }
    render(<Probe />);
    expect(screen.getByText("false")).toBeTruthy();
    render(
      <FocusModeProvider>
        <Probe />
      </FocusModeProvider>,
    );
  });

  it("cycles the theme from the top bar", () => {
    useStudy.setState({ settings: { ...useStudy.getState().settings, theme: "system" } });
    renderShell();
    fireEvent.click(screen.getByRole("button", { name: /Theme: System/ }));
    expect(useStudy.getState().settings.theme).toBe("light");
  });
});

describe("keyboard shortcuts", () => {
  it("navigates with g then a letter", () => {
    renderShell();
    fireEvent.keyDown(window, { key: "g" });
    fireEvent.keyDown(window, { key: "m" });
    expect(push).toHaveBeenCalledWith("/lab");
    fireEvent.keyDown(window, { key: "g" });
    fireEvent.keyDown(window, { key: "s" });
    expect(push).toHaveBeenLastCalledWith("/settings");
  });

  it("ignores chords while typing in a field", () => {
    renderShell(<input aria-label="field" />);
    const input = screen.getByLabelText("field");
    fireEvent.keyDown(input, { key: "g" });
    fireEvent.keyDown(input, { key: "m" });
    expect(push).not.toHaveBeenCalled();
  });

  it("opens the shortcut list with ?", async () => {
    renderShell();
    fireEvent.keyDown(window, { key: "?" });
    expect(await screen.findByRole("dialog", { name: "Keyboard shortcuts" })).toBeTruthy();
  });
});

describe("command palette", () => {
  async function openPalette() {
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    return screen.findByRole("combobox");
  }

  it("opens with Ctrl+K and lists pages and actions", async () => {
    renderShell();
    await openPalette();
    expect(screen.getByRole("dialog", { name: "Command palette" })).toBeTruthy();
    expect(document.querySelector('[cmdk-item][data-value="page:lab"]')).toBeTruthy();
    expect(screen.getByText("Toggle focus mode")).toBeTruthy();
  });

  it("opens with / when not typing", async () => {
    renderShell();
    fireEvent.keyDown(window, { key: "/" });
    expect(await screen.findByRole("combobox")).toBeTruthy();
  });

  it("finds a lesson by topic and navigates on Enter", async () => {
    renderShell();
    const input = await openPalette();
    fireEvent.change(input, { target: { value: "linear review" } });
    await waitFor(() => expect(document.querySelector('[cmdk-item][data-value^="lesson:u1-d1"]')).toBeTruthy());
    const first = document.querySelector("[cmdk-item]") as HTMLElement;
    expect(first.getAttribute("data-value")).toMatch(/^lesson:u1-d1-linear-review/);
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(push).toHaveBeenCalledWith("/learn/u1-d1-linear-review"));
  });

  it("finds lab tools and skills", async () => {
    renderShell();
    const input = await openPalette();
    fireEvent.change(input, { target: { value: "unit circle" } });
    await waitFor(() => expect(document.querySelector('[cmdk-item][data-value="lab:unit-circle"]')).toBeTruthy());
    fireEvent.change(input, { target: { value: "zzzzqq" } });
    await waitFor(() => expect(screen.getByText(/Nothing matches that/)).toBeTruthy());
  });

  it("runs the theme action and remembers recent items", async () => {
    useStudy.setState({ settings: { ...useStudy.getState().settings, theme: "system" } });
    renderShell();
    const input = await openPalette();
    fireEvent.change(input, { target: { value: "toggle theme" } });
    await waitFor(() => expect(document.querySelector('[cmdk-item][data-value="action:theme"]')).toBeTruthy());
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(useStudy.getState().settings.theme).toBe("light"));
    expect(JSON.parse(localStorage.getItem("m3-palette-recent") ?? "[]")).toContain("action:theme");
    // Reopen: recent group shows.
    await act(async () => {
      fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    });
    await waitFor(() => expect(screen.getByText("Recent")).toBeTruthy());
  });
});
