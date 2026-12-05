import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NOTES } from "@/content/notes";
import { NOTE_GROUPS, noteHref } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes",
  description: "Notes for every NC Math 3 topic written from scratch, with every equation explained and a video for each topic.",
};

const FEATURES = [
  { n: "01", title: "Starts from zero", text: "Every word is defined the first time it shows up. If you need a skill from earlier math, the notes link you to it." },
  { n: "02", title: "Every equation explained", text: "Each equation is read out in plain English with what every letter means, then used in a worked example." },
  { n: "03", title: "A video for every topic", text: "Watch The Organic Chemistry Tutor explain it, then read the notes and check yourself with the summary table." },
];

export default function NotesIndexPage() {
  const existing = new Set(NOTES.map((n) => n.id));
  const groups = NOTE_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => existing.has(i.id)) })).filter((g) => g.items.length > 0);
  const first = groups[0]?.items[0];
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 pb-24 pt-10 sm:px-8 sm:pt-16">
      <section className="max-w-[44rem]">
        <h1 className="font-serif text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-fg sm:text-[3.6rem]">
          Math 3 notes, starting from zero
        </h1>
        <p className="mt-5 max-w-[38rem] text-[17px] leading-relaxed text-fg-2">
          Notes for every topic in Mr. Gloade&apos;s course, written for someone who has never been good at math. Each page has a video, plain-language
          notes with every equation explained, worked examples and a summary table to review from.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          {first && (
            <Link
              href={noteHref(first.id)}
              className="inline-flex h-10 items-center gap-1.5 rounded-md bg-accent px-4 text-[15px] font-medium text-accent-fg hover:bg-accent-hover"
            >
              Start from zero <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
          <a href="#units" className="inline-flex h-10 items-center rounded-md border border-border bg-surface px-4 text-[15px] font-medium text-fg hover:bg-surface-2">
            Browse all topics
          </a>
        </div>
      </section>

      <section aria-labelledby="how-h" className="mt-20 border-t border-border pt-12">
        <h2 id="how-h" className="font-serif text-[2rem] font-medium leading-tight tracking-[-0.01em] text-fg">
          Notes built to be understood, not memorized
        </h2>
        <ol className="mt-8 border-t border-border">
          {FEATURES.map((f) => (
            <li key={f.n} className="grid gap-1 border-b border-border py-5 sm:grid-cols-[4rem_14rem_minmax(0,1fr)] sm:gap-4">
              <span className="font-mono text-[12px] text-faint">{f.n}</span>
              <span className="font-medium text-fg">{f.title}</span>
              <span className="text-[15px] text-fg-2">{f.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="units" aria-labelledby="units-h" className="mt-20 scroll-mt-16">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="units-h" className="font-serif text-[2rem] font-medium leading-tight tracking-[-0.01em] text-fg">
            Topics
          </h2>
          <span className="font-mono text-[12px] text-muted">{total} topics</span>
        </div>
        <div className="mt-6 border-t border-border">
          {groups.map((g) => (
            <div key={g.unitId} className="grid gap-3 border-b border-border py-5 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-6">
              <div>
                <p className="font-mono text-[12px] text-muted">{g.label}</p>
                <p className="mt-0.5 text-[14px] font-medium text-fg">{g.title}</p>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {g.items.map((i) => (
                  <li key={i.id}>
                    <Link href={noteHref(i.id)} className="text-[15px] text-fg-2 underline-offset-4 hover:text-fg hover:underline pointer-coarse:inline-block pointer-coarse:py-1">
                      {i.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[13px] text-muted">
          Videos are by The Organic Chemistry Tutor on YouTube and play from YouTube when you press play. The &ldquo;Math from zero&rdquo; topics are extra material, not part of
          Mr. Gloade&apos;s course.
        </p>
      </section>
    </div>
  );
}
