import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { Visual } from "@/components/viz/visual";
import { LESSON_CONTENT } from "@/content/lessons";
import { getLesson, getUnit } from "@/lib/curriculum";
import { VISUALS, type VisualKind } from "@/lib/content/visuals";
import { TOOL_INFO } from "../tool-info";

export function generateStaticParams() {
  return Object.keys(VISUALS).map((tool) => ({ tool }));
}

export const dynamicParams = false;

function isKind(s: string): s is VisualKind {
  return Object.prototype.hasOwnProperty.call(VISUALS, s);
}

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }): Promise<Metadata> {
  const { tool } = await params;
  if (!isKind(tool)) return { title: "Tool not found" };
  return { title: VISUALS[tool].title, description: TOOL_INFO[tool].blurb };
}

export default async function LabToolPage({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  if (!isKind(tool)) notFound();
  const info = TOOL_INFO[tool];
  const unit = getUnit(info.unit);

  const related = LESSON_CONTENT.filter((c) => c.sections.some((s) => s.visual?.kind === tool))
    .map((c) => getLesson(c.lessonId))
    .filter((l): l is NonNullable<typeof l> => !!l);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        breadcrumbs={[{ label: "Math Laboratory", href: "/lab" }, { label: VISUALS[tool].title }]}
        title={VISUALS[tool].title}
        description={info.blurb}
        actions={unit ? <Badge tone="outline">Unit {unit.number}: {unit.shortTitle}</Badge> : undefined}
      />

      <div className="min-w-0">
        <Visual visual={{ kind: tool }} />
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section aria-labelledby="how-to">
          <h2 id="how-to" className="text-[15px] font-semibold text-fg">
            How to use it
          </h2>
          <ul className="mt-2 grid gap-2 text-sm leading-relaxed text-fg-2">
            {info.howTo.map((line) => (
              <li key={line} className="flex gap-2.5">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-faint" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="related">
          <h2 id="related" className="text-[15px] font-semibold text-fg">
            Related lessons
          </h2>
          {related.length === 0 ? (
            <p className="mt-2 text-sm text-muted">No lesson embeds this tool yet. Use it on its own to explore.</p>
          ) : (
            <ul className="mt-2 grid gap-1">
              {related.map((l) => (
                <li key={l.id}>
                  <Link
                    href={`/learn/${l.id}`}
                    className="flex items-baseline justify-between gap-3 rounded-md px-2 py-1.5 -mx-2 text-sm pointer-coarse:min-h-9 text-fg-2 hover:bg-surface-2 hover:text-fg"
                  >
                    <span>{l.title}</span>
                    <span className="shrink-0 text-[12px] text-faint">
                      Unit {getUnit(l.unitId)?.number} · {l.day}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <p className="mt-10 text-sm">
        <Link href="/lab" className="inline-flex min-h-6 items-center pointer-coarse:min-h-9 text-accent-text underline-offset-2 hover:underline">
          Back to all lab tools
        </Link>
      </p>
    </div>
  );
}
