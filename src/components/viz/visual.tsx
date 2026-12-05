"use client";

import type { LessonVisual } from "@/lib/content/types";
import { MathText } from "@/components/math/math-text";
import { Diagram } from "./diagram/diagram";
import { VISUAL_COMPONENTS } from "./registry";

/** Render a lesson visual: either a static Diagram or a registered interactive component. */
export function Visual({ visual }: { visual: LessonVisual }) {
  if (visual.kind === "diagram") return <Diagram diagram={visual.caption ? { ...visual.diagram, caption: visual.caption } : visual.diagram} />;
  const Comp = VISUAL_COMPONENTS[visual.kind];
  return (
    <figure className="@container w-full">
      <Comp {...(visual.props ?? {})} />
      {visual.caption && (
        <figcaption className="mt-2 text-[13px] text-muted">
          <MathText inline>{visual.caption}</MathText>
        </figcaption>
      )}
    </figure>
  );
}
