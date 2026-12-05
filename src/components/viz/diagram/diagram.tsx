"use client";

import type { Diagram as DiagramSpec } from "@/lib/questions/types";
import { MathText } from "@/components/math/math-text";
import { cn } from "@/lib/utils";
import { GraphDiagram } from "./graph-diagram";
import { TableDiagram } from "./table-diagram";
import { NumberLineDiagram } from "./number-line-diagram";
import { MappingDiagram } from "./mapping-diagram";
import { GeometryDiagram } from "./geometry-diagram";
import { SolidDiagram } from "./solid-diagram";
import { StatDiagram } from "./stat-diagram";
import { UnitCircleDiagram } from "./unit-circle-diagram";
import { SyntheticDiagram } from "./synthetic-diagram";

/**
 * Renders any serializable question/lesson diagram. Each diagram type lives
 * in its own module so it can be developed and tested independently.
 */
export function Diagram({ diagram, className, maxWidth = 520 }: { diagram: DiagramSpec; className?: string; maxWidth?: number }) {
  let body: React.ReactNode;
  switch (diagram.type) {
    case "graph":
      body = <GraphDiagram d={diagram} />;
      break;
    case "table":
      body = <TableDiagram d={diagram} />;
      break;
    case "number-line":
      body = <NumberLineDiagram d={diagram} />;
      break;
    case "mapping":
      body = <MappingDiagram d={diagram} />;
      break;
    case "geometry":
      body = <GeometryDiagram d={diagram} />;
      break;
    case "solid":
      body = <SolidDiagram d={diagram} />;
      break;
    case "stat":
      body = <StatDiagram d={diagram} />;
      break;
    case "unit-circle":
      body = <UnitCircleDiagram d={diagram} />;
      break;
    case "synthetic":
      body = <SyntheticDiagram d={diagram} />;
      break;
  }
  return (
    <figure className={cn("mx-auto w-full", className)} style={{ maxWidth }}>
      {body}
      {diagram.caption && (
        <figcaption className="mt-2 text-center text-[13px] text-muted">
          <MathText inline>{diagram.caption}</MathText>
        </figcaption>
      )}
    </figure>
  );
}
