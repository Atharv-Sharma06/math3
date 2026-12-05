import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/shell/page-header";
import { Reconnect } from "./reconnect";

export const metadata: Metadata = { title: "Offline" };

const SAVED = [
  { href: "/", label: "Overview" },
  { href: "/practice", label: "Practice" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/formulas", label: "Formula library" },
  { href: "/exams", label: "Exams" },
  { href: "/curriculum", label: "Curriculum" },
  { href: "/mistakes", label: "Mistake notebook" },
  { href: "/planner", label: "Study planner" },
];

/** Shown by the service worker for a page that isn't saved yet while offline. */
export default function OfflinePage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 md:px-6">
      <PageHeader title="This page isn't saved for offline use yet" description="You're offline, and this page hasn't been opened on this device before." />
      <div className="grid gap-4 text-[15px] leading-relaxed text-fg-2">
        <Reconnect />
        <p>
          Your progress is safe: everything you do is stored on this device. These screens are saved and work without internet — practice questions are
          generated on your device, so practice never needs a connection.
        </p>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SAVED.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="flex min-h-10 items-center rounded-md border border-border bg-surface px-3 text-[14px] text-fg hover:border-border-strong"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-[14px] text-muted">
          To have every lesson and lab tool available without internet, go to Settings → Offline access → Download the whole course next time you&apos;re
          online.
        </p>
      </div>
    </div>
  );
}
