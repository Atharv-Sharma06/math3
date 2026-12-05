/**
 * Plain-language description of a question diagram: what it shows and what to
 * look for. Deliberately never states coordinates, equations or values that
 * might be the answer.
 */
import type { Diagram, RichText } from "@/lib/questions/types";

export interface DiagramDescription {
  summary: RichText;
  lookFor: RichText[];
}

const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;

export function describeDiagram(d: Diagram): DiagramDescription {
  switch (d.type) {
    case "graph": {
      const curves = d.curves ?? [];
      const pts = (d.points ?? []).filter((p) => p.label);
      const lines = (d.vlines?.length ?? 0) + (d.hlines?.length ?? 0);
      const dashedCurves = curves.filter((c) => "dashed" in c && c.dashed).length;
      const parts = [
        `This is a coordinate graph. The horizontal axis runs from $${d.x[0]}$ to $${d.x[1]}$ and the vertical axis from $${d.y[0]}$ to $${d.y[1]}$.`,
      ];
      if (curves.length > 0) parts.push(`It draws ${plural(curves.length, "curve")}${dashedCurves > 0 ? ` (${dashedCurves} dashed)` : ""}.`);
      if (pts.length > 0) parts.push(`Labeled points: ${pts.map((p) => `**${p.label}**`).join(", ")}.`);
      if ((d.points ?? []).some((p) => p.open)) parts.push("Some points are open circles, meaning that exact value is not included.");
      if (lines > 0)
        parts.push(
          `There ${lines === 1 ? "is 1 dashed reference line" : `are ${lines} dashed reference lines`}; these usually mark asymptotes or boundaries the curve approaches but may not touch.`,
        );
      return {
        summary: parts.join(" "),
        lookFor: [
          "Where the graph crosses each axis (the intercepts).",
          "Whether it rises or falls as you move right, and where that changes (peaks and valleys).",
          "What happens at the far left and far right edges (end behavior).",
          "Open versus closed dots, and any gaps or breaks.",
          "How the horizontal and vertical scales are labeled, because they may not be equal.",
        ],
      };
    }
    case "geometry":
      return {
        summary:
          "This is a diagram of a figure. Marks on it, such as tick marks, small squares for right angles, arcs for angles and labels on points, carry the given information.",
        lookFor: [
          "Which lengths and angles are labeled, and which are marked equal with matching tick marks.",
          "Right-angle squares, and anything that says a line is a tangent, diameter or radius.",
          "Which quantity the question wants, and which labeled parts connect to it.",
          "Whether you can split the figure into a right triangle, a sector or a familiar shape.",
        ],
      };
    case "table":
      return {
        summary: `This is a table with ${plural(d.headers.length, "column")} and ${plural(d.rows.length, "row")}.`,
        lookFor: [
          "How the output changes when the input increases by a steady amount: constant differences suggest a linear pattern, constant ratios suggest an exponential one.",
          "Any input where the output is zero, or where values repeat.",
          "Whether the inputs are evenly spaced before you compare changes.",
        ],
      };
    case "number-line":
      return {
        summary: `This is a number line from $${d.min}$ to $${d.max}$ with shaded parts.`,
        lookFor: [
          "Where each shaded piece starts and ends.",
          "Whether each endpoint is an open or closed circle (open means not included).",
          "How many separate pieces there are: one piece suggests AND, two pieces suggest OR.",
        ],
      };
    case "mapping":
      return {
        summary: `This is a mapping diagram with ${plural(d.domain.length, "input")} on the left, ${plural(d.range.length, "output")} on the right, and ${plural(d.arrows.length, "arrow")}.`,
        lookFor: [
          "Whether every input has exactly one arrow leaving it (function) or some have two.",
          "Whether any output receives more than one arrow (not one-to-one, so no inverse function).",
          "Inputs with no arrow at all.",
        ],
      };
    case "solid":
      return {
        summary: "This is a drawing of a three-dimensional solid with some measurements labeled on it.",
        lookFor: [
          "Which measurements are labeled and which one is the unknown.",
          "Whether a labeled length is the height, a slant height or a radius. They are different.",
          "Which formula fits this solid, and which right triangle (height, radius, slant) links the labels.",
        ],
      };
    case "unit-circle":
      return {
        summary: "This is a unit circle (radius $1$) with an angle drawn from the positive $x$-axis.",
        lookFor: [
          "Which quadrant the terminal side is in, and what that says about the signs of $x$ and $y$.",
          "The reference angle: the acute angle between the terminal side and the $x$-axis.",
          "The $x$-coordinate is the cosine and the $y$-coordinate is the sine.",
        ],
      };
    case "stat": {
      const kind =
        d.chart === "dot" ? "dot plot" : d.chart === "box" ? "box plot" : d.chart === "scatter" ? "scatter plot" : d.chart === "bar" ? "bar chart" : "histogram";
      return {
        summary: `This is a ${kind} of the data.`,
        lookFor: [
          "The overall shape: symmetric, skewed, or with outliers.",
          "The center and the spread.",
          "For a scatter plot, the direction and strength of the trend, and whether it shows association only or could show cause.",
        ],
      };
    }
    case "synthetic":
      return {
        summary:
          "This is a synthetic division layout: the divisor's zero on the left, the coefficients on top, the products in the middle row and the sums in the bottom row.",
        lookFor: [
          "Each bottom-row entry is the sum of the number above it and the middle-row entry.",
          "Each middle-row entry is the previous bottom-row entry times the number at the left.",
          "The last bottom-row number is the remainder; the others are the quotient's coefficients.",
        ],
      };
  }
}
