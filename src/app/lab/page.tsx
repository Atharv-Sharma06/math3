import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { Badge } from "@/components/ui/badge";
import { getUnit } from "@/lib/curriculum";
import { LAB_TOOLS, VISUAL_KINDS, VISUALS, type VisualKind } from "@/lib/content/visuals";
import { TOOL_INFO } from "./tool-info";

export const metadata: Metadata = {
  title: "Math Laboratory",
  description: "Interactive tools for exploring functions, polynomials, circles, trigonometry and statistics.",
};

function ToolLink({ kind, compact }: { kind: VisualKind; compact?: boolean }) {
  const info = TOOL_INFO[kind];
  const unit = getUnit(info.unit);
  return (
    <Link
      href={`/lab/${kind}`}
      className="group flex h-full flex-col gap-1.5 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-2"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="text-[15px] font-medium text-fg">{VISUALS[kind].title}</span>
        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-faint transition-colors group-hover:text-accent-text" aria-hidden />
      </span>
      <span className="text-[13px] leading-snug text-muted">{info.blurb}</span>
      {!compact && (
        <span className="mt-auto pt-1.5">
          <Badge tone="outline">Unit {unit?.number}</Badge>
        </span>
      )}
    </Link>
  );
}

export default function LabIndexPage() {
  const labSet = new Set<VisualKind>(LAB_TOOLS);
  const others = VISUAL_KINDS.filter((k) => !labSet.has(k));
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6 md:py-10">
      <PageHeader
        title="Math Laboratory"
        description="Interactive tools for building intuition. Drag, type and slide to see how a graph, a shape or a simulation responds, then go back to the lesson with a clearer picture."
      />
      <section aria-labelledby="lab-tools" className="grid gap-3">
        <h2 id="lab-tools" className="text-[15px] font-semibold text-fg">
          Laboratory tools <span className="font-normal text-muted">({LAB_TOOLS.length})</span>
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LAB_TOOLS.map((k) => (
            <li key={k}>
              <ToolLink kind={k} />
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="lab-more" className="mt-10 grid gap-3">
        <div>
          <h2 id="lab-more" className="text-[15px] font-semibold text-fg">
            Also in lessons <span className="font-normal text-muted">({others.length})</span>
          </h2>
          <p className="mt-0.5 text-[13px] text-muted">Smaller explorers that appear inside lessons. You can open any of them here too.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((k) => (
            <li key={k}>
              <ToolLink kind={k} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
