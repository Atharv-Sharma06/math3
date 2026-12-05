// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ notFound: () => { throw new Error("NEXT_NOT_FOUND"); }, useRouter: () => ({ push: () => {} }), usePathname: () => "/notes" }));

import { NOTES } from "@/content/notes";
import type { TopicNotes } from "@/lib/content/notes-types";
import { collectEquations } from "@/lib/notes";
import { useOffline } from "@/lib/offline/sw-client";
import { NotesView } from "./notes-view";
import { formatDuration, youtubeEmbedUrl, youtubeWatchUrl } from "./video";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false }),
  });
  useOffline.setState({ online: true });
});
afterEach(cleanup);

const SAMPLE: TopicNotes = {
  id: "f-numbers",
  unitId: "f",
  title: "Numbers and the Number Line",
  subtitle: "Where numbers live.",
  bigIdea: "Every number has a place on the number line.",
  before: [],
  videos: [{ youtubeId: "saTBf8AO4Ok", title: "Order of Operations - Made Easy!", seconds: 952, why: "A sample video." }],
  sections: [
    {
      id: "words",
      title: "The words you need",
      blocks: [
        { type: "term", term: "Integer", meaning: "A whole number or its opposite." },
        { type: "equation", name: "Absolute value", latex: "|x|", inWords: "the distance from $x$ to zero", symbols: [{ symbol: "x", meaning: "any number" }] },
        { type: "try", prompt: "What is $|-4|$?", answer: "$4$", hint: "Count the steps to zero." },
      ],
      subsections: [{ id: "more", title: "More", blocks: [{ type: "text", text: "Some **bold** text." }] }],
    },
  ],
  summary: { headers: ["Idea", "Meaning"], rows: [["Integer", "Whole number or opposite"]] },
};

describe("notes view", () => {
  it("renders the title, video, sections, equation sheet and summary", () => {
    render(<NotesView note={SAMPLE} existingIds={["f-numbers"]} hasLesson={false} />);
    expect(screen.getByRole("heading", { level: 1, name: "Numbers and the Number Line" })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Play video: Order of Operations/ })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "The words you need" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "More" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Every equation on this page" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Summary review table" })).toBeTruthy();
    // No interactive lesson for a foundation topic.
    expect(screen.queryByRole("link", { name: /Interactive lesson/ })).toBeNull();
  });

  it("loads YouTube only after pressing play", () => {
    const { container } = render(<NotesView note={SAMPLE} existingIds={["f-numbers"]} hasLesson={false} />);
    expect(container.querySelector("iframe")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Play video/ }));
    const frame = container.querySelector("iframe")!;
    expect(frame.getAttribute("src")).toBe(youtubeEmbedUrl(SAMPLE.videos[0]!));
    expect(frame.getAttribute("src")).toContain("youtube-nocookie.com");
  });

  it("explains that videos need a connection when offline", () => {
    useOffline.setState({ online: false });
    render(<NotesView note={SAMPLE} existingIds={["f-numbers"]} hasLesson={false} />);
    const btn = screen.getByRole("button", { name: /Video needs an internet connection/ });
    expect((btn as HTMLButtonElement).disabled).toBe(true);
  });

  it("keeps try-it answers hidden until revealed", () => {
    render(<NotesView note={SAMPLE} existingIds={["f-numbers"]} hasLesson={false} />);
    const box = screen.getByRole("region", { name: "Try it" });
    expect(within(box).getByText(/Answer:/).closest("div.hidden")).toBeTruthy();
    fireEvent.click(within(box).getByRole("button", { name: /Show answer/ }));
    expect(within(box).getByText(/Answer:/).closest("div.hidden")).toBeNull();
  });

  it("formats video times and links", () => {
    expect(formatDuration(952)).toBe("15:52");
    expect(formatDuration(3725)).toBe("1:02:05");
    expect(youtubeWatchUrl({ youtubeId: "abcdefghijk", start: 90 })).toBe("https://www.youtube.com/watch?v=abcdefghijk&t=90s");
  });
});

describe.runIf(NOTES.length > 0)("every notes page renders", () => {
  const ids = NOTES.map((n) => n.id);
  it.each(NOTES.map((n) => [n.id, n] as const))("%s", (_id, note) => {
    const { unmount, container } = render(<NotesView note={note} existingIds={ids} hasLesson={note.unitId !== "f"} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(note.title);
    // Anchors must be unique, or the table of contents jumps to the wrong place.
    const domIds = [...container.querySelectorAll("[id]")].map((el) => el.id);
    expect(domIds.filter((id, i) => domIds.indexOf(id) !== i), "duplicate element ids").toEqual([]);
    expect(screen.getAllByRole("heading", { level: 2 }).length).toBeGreaterThanOrEqual(note.sections.length + 2);
    if (collectEquations(note).length) expect(screen.getByRole("heading", { level: 2, name: "Every equation on this page" })).toBeTruthy();
    unmount();
  });
});
