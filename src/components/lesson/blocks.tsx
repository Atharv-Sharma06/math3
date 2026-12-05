"use client";

import { AlertTriangle, ExternalLink, GraduationCap, Info, Lightbulb, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { MathText } from "@/components/math/math-text";
import { Badge } from "@/components/ui/badge";
import { Visual } from "@/components/viz/visual";
import type { LessonContent, LessonSection, Misconception } from "@/lib/content/types";
import type { Lesson, SourceResource } from "@/lib/curriculum";
import { cn } from "@/lib/utils";
import { anchors } from "./lesson-utils";

/** Major block heading with a hairline above it for section rhythm. */
export function Block({ id, title, description, children, first }: { id: string; title: string; description?: ReactNode; children: ReactNode; first?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} data-toc className={cn("scroll-mt-28", (first ? "mt-8" : "mt-14 border-t border-border pt-9"))}>
      <h2 id={`${id}-h`} className="text-[20px] font-semibold leading-tight tracking-tight text-fg">
        {title}
      </h2>
      {description && <p className="mt-1 max-w-[60ch] text-[14px] text-muted">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function Prose({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("prose-math text-[18px] leading-[1.7]", className)}>
      <MathText>{children}</MathText>
    </div>
  );
}

export function Objectives({ items }: { items: string[] }) {
  return (
    <Block id={anchors.objectives} title="What you will learn" description="By the end of this lesson, I can:" first>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5">
        {items.map((o, i) => (
          <li key={i} className="grid grid-cols-[18px_minmax(0,1fr)] gap-3 font-serif text-[17.5px] leading-snug text-fg">
            <span className="mt-[7px] size-[9px] rounded-full border-[1.5px] border-accent" aria-hidden />
            <MathText inline>{o}</MathText>
          </li>
        ))}
      </ul>
    </Block>
  );
}

export function Intuition({ text }: { text: string }) {
  return (
    <section id={anchors.intuition} aria-label="The idea" data-toc className="mt-10 scroll-mt-28 rounded-r-lg border-l-2 border-accent bg-accent-soft/50 py-4 pl-5 pr-4">
      <p className="mb-1.5 text-[13px] font-medium text-accent-text">The idea</p>
      <div className="prose-math text-[20px] leading-[1.6]">
        <MathText>{text}</MathText>
      </div>
    </section>
  );
}

export function Vocabulary({ items }: { items: LessonContent["vocabulary"] }) {
  return (
    <Block id={anchors.vocabulary} title="Vocabulary">
      <dl className="divide-y divide-border rounded-lg border border-border bg-surface">
        {items.map((v) => (
          <div key={v.term} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-5">
            <dt className="font-serif text-[16.5px] font-semibold text-fg">
              <MathText inline>{v.term}</MathText>
            </dt>
            <dd className="font-serif text-[16.5px] leading-relaxed text-fg-2">
              <MathText>{v.definition}</MathText>
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}

const CALLOUT: Record<NonNullable<LessonSection["callout"]>["tone"], { label: string; Icon: LucideIcon; box: string; text: string }> = {
  note: { label: "Note", Icon: Info, box: "border-accent/40 bg-accent-soft/60", text: "text-accent-text" },
  tip: { label: "Tip", Icon: Lightbulb, box: "border-success/40 bg-success-soft", text: "text-success" },
  warning: { label: "Watch out", Icon: AlertTriangle, box: "border-warning/50 bg-warning-soft", text: "text-warning" },
  teacher: { label: "How Mr. Gloade does it", Icon: GraduationCap, box: "border-border-strong bg-surface-2", text: "text-fg-2" },
};

export function Callout({ tone, text }: { tone: keyof typeof CALLOUT; text: string }) {
  const c = CALLOUT[tone];
  return (
    <aside className={cn("rounded-lg border-l-[3px] border-y border-r px-4 py-3", c.box)} aria-label={c.label}>
      <p className={cn("mb-1 flex items-center gap-1.5 text-[13px] font-semibold", c.text)}>
        <c.Icon className="size-3.5" aria-hidden /> {c.label}
      </p>
      <div className="prose-math text-[16.5px] leading-[1.6]">
        <MathText>{text}</MathText>
      </div>
    </aside>
  );
}

export function SectionBlock({ section, index }: { section: LessonSection; index: number }) {
  const id = anchors.section(section.id);
  return (
    <section id={id} data-toc data-section-id={section.id} aria-labelledby={`${id}-h`} className="scroll-mt-28">
      <h3 id={`${id}-h`} className="mb-3 flex items-baseline gap-3 font-serif text-[24px] font-semibold leading-snug tracking-tight text-fg">
        <span className="font-sans text-[13px] font-medium tabular-nums text-faint" aria-hidden>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span><MathText inline>{section.title}</MathText></span>
      </h3>
      <Prose>{section.body}</Prose>
      {section.visual && (
        <div className="mt-5 rounded-lg border border-border bg-surface p-3 sm:p-4">
          <Visual visual={section.visual} />
        </div>
      )}
      {section.callout && (
        <div className="mt-5">
          <Callout tone={section.callout.tone} text={section.callout.text} />
        </div>
      )}
    </section>
  );
}

export function MistakesBlock({ items }: { items: Misconception[] }) {
  return (
    <Block id={anchors.mistakes} title="Common mistakes" description="Each one looks reasonable until you check why it fails.">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4">
        {items.map((m, i) => (
          <li key={i} className="rounded-lg border border-border bg-surface">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-lg bg-border">
              <MistakeRow label="The mistake" tone="danger">
                {m.mistake}
              </MistakeRow>
              <MistakeRow label="Why it fails" tone="neutral">
                {m.why}
              </MistakeRow>
              <MistakeRow label="Do this instead" tone="success">
                {m.fix}
              </MistakeRow>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  );
}

function MistakeRow({ label, tone, children }: { label: string; tone: "danger" | "neutral" | "success"; children: string }) {
  return (
    <div className="grid gap-1 bg-surface px-4 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4">
      <div>
        <Badge tone={tone === "neutral" ? "neutral" : tone}>{label}</Badge>
      </div>
      <div className="prose-math text-[16.5px] leading-[1.6]">
        <MathText>{children}</MathText>
      </div>
    </div>
  );
}

export function TeacherNotes({ text }: { text: string }) {
  return (
    <Block id={anchors.teacher} title="How Mr. Gloade does it" description="Notation and method as presented in class, so your work matches what he expects.">
      <div className="rounded-lg border border-border-strong bg-surface-2 px-5 py-4">
        <Prose className="text-[17px]">{text}</Prose>
      </div>
    </Block>
  );
}

export function SupplementalBlock({ items }: { items: NonNullable<LessonContent["supplemental"]> }) {
  return (
    <Block id={anchors.beyond} title="Beyond the class notes" description="Added by this platform. Not from Mr. Gloade's materials, and not required unless he covers it.">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4">
        {items.map((s, i) => (
          <li key={i} className="rounded-lg border border-dashed border-border-strong px-4 py-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-serif text-[19px] font-semibold text-fg"><MathText inline>{s.title}</MathText></h3>
              <Badge tone="outline">Supplemental</Badge>
            </div>
            <div className="mt-1.5">
              <Prose className="text-[17px]">{s.body}</Prose>
            </div>
            <p className="mt-2 text-[13px] text-muted">Why it is here: <MathText inline>{s.reason}</MathText></p>
          </li>
        ))}
      </ul>
    </Block>
  );
}

export function CorrectionsBlock({ items }: { items: NonNullable<LessonContent["corrections"]> }) {
  return (
    <Block id={anchors.corrections} title="Correction to source material" description="Where the source materials were wrong or incomplete, shown openly rather than silently fixed.">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4">
        {items.map((c, i) => (
          <li key={i} className="rounded-lg border border-warning/40 bg-warning-soft/60 px-4 py-3.5">
            <p className="text-[13px] font-medium text-warning">Source: <MathText inline>{c.source}</MathText></p>
            <div className="mt-2 grid grid-cols-[minmax(0,1fr)] gap-2">
              <div>
                <p className="text-[12px] font-medium text-muted">What the source says</p>
                <Prose className="text-[16.5px]">{c.issue}</Prose>
              </div>
              <div>
                <p className="text-[12px] font-medium text-muted">Correction</p>
                <Prose className="text-[16.5px]">{c.correction}</Prose>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  );
}

const RESOURCE_LABEL: Record<SourceResource["type"], string> = {
  notes: "Teacher notes",
  "notes-key": "Notes key",
  homework: "Homework",
  "homework-key": "Homework key",
  slides: "Slides",
  video: "Video",
  practice: "Practice sheet",
  "practice-key": "Practice key",
  review: "Review sheet",
  "review-key": "Review key",
  hints: "Hints",
  other: "Resource",
};

export function SourcesBlock({ lesson }: { lesson: Lesson }) {
  return (
    <Block id={anchors.sources} title="Sources" description="Where this lesson comes from. Open the teacher's page to see the original.">
      <a
        href={lesson.sourceUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-[14px] font-medium text-fg hover:border-border-strong hover:bg-surface-2"
      >
        Teacher page <ExternalLink className="size-3.5" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {lesson.resources.length > 0 && (
        <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-surface">
          {lesson.resources.map((r, i) => (
            <li key={`${r.url}-${i}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 text-[14px]">
              <a href={r.url} target="_blank" rel="noreferrer" className="inline-block min-w-0 py-2 font-medium text-fg underline-offset-2 hover:text-accent-text hover:underline">
                {RESOURCE_LABEL[r.type]} <span aria-hidden>↗</span>
                <span className="sr-only">(opens in a new tab)</span>
                <span className="ml-1.5 font-normal text-muted">{r.name}</span>
              </a>
              <span className="ml-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-x-2 gap-y-1">
                {r.inspected ? (
                  <Badge tone="success">Read{r.method === "visual" ? " (scan)" : ""}</Badge>
                ) : (
                  <>
                    <Badge tone="outline">Not read</Badge>
                    {r.reason && <span className="min-w-0 text-[12.5px] text-muted [overflow-wrap:anywhere]">{r.reason}</span>}
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Block>
  );
}
