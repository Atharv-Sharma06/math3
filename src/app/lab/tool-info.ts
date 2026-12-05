import type { UnitId } from "@/lib/curriculum/types";
import type { VisualKind } from "@/lib/content/visuals";

/** Student-facing description and usage notes for every registered visual. */
export interface ToolInfo {
  unit: UnitId;
  /** One line shown in lists. */
  blurb: string;
  /** Short "how to use" guidance (plain text, sentences). */
  howTo: string[];
}

export const TOOL_INFO: Record<VisualKind, ToolInfo> = {
  "graphing-calculator": {
    unit: "u1",
    blurb: "Plot several functions at once, trace them, and find intersections.",
    howTo: [
      "Type an expression in x, such as x^2 - 4 or abs(x - 1), and it plots as you type.",
      "Add more expressions to compare graphs, and look for where they cross to solve f(x) = g(x).",
      "Zoom and pan to find intercepts, maximums and minimums, then check them against your algebra.",
    ],
  },
  "transformation-explorer": {
    unit: "u1",
    blurb: "Shift, stretch and reflect a parent function and watch the equation change.",
    howTo: [
      "Pick a parent function, then drag the sliders for the vertical stretch, horizontal shift and vertical shift.",
      "Watch which direction the graph moves and compare it with the sign inside or outside the function.",
      "Try a negative stretch to see a reflection, and a stretch between 0 and 1 to see a compression.",
    ],
  },
  "inverse-visualizer": {
    unit: "u1",
    blurb: "See a function, its inverse and the line y = x as mirror images.",
    howTo: [
      "Choose a function type and look at how the graph of the inverse is the reflection over y = x.",
      "Notice that every input and output swap places: points (a, b) become (b, a).",
      "For quadratics, observe that the whole parabola has no inverse function until the domain is restricted.",
    ],
  },
  "interval-number-line": {
    unit: "u1",
    blurb: "Connect inequalities, number lines, interval notation and set notation.",
    howTo: [
      "Enter an inequality or build one on the number line, and read it in every notation.",
      "Open circles and parentheses mean the endpoint is not included; closed circles and brackets mean it is.",
      "Check that compound inequalities joined by and, or give the intervals you expect.",
    ],
  },
  "abs-value-explorer": {
    unit: "u1",
    blurb: "Solve absolute value equations and inequalities as distance on a number line.",
    howTo: [
      "Adjust the parameters of the absolute value expression and compare the graph with the line you are solving against.",
      "Read solutions as the x-values where the graph meets, is below, or is above the line.",
      "Notice the cases with no solution, and the cases where every real number works.",
    ],
  },
  "piecewise-explorer": {
    unit: "u1",
    blurb: "Build a piecewise function piece by piece and read its domain and range.",
    howTo: [
      "Edit each piece and its interval, then check the graph for open and closed endpoints.",
      "Evaluate the function at a chosen x and see which piece is used.",
      "Look for jumps: a function is still a function as long as no x belongs to two pieces with different outputs.",
    ],
  },
  "systems-explorer": {
    unit: "u1",
    blurb: "Solve a system by graphing and read the solution as an intersection.",
    howTo: [
      "Change the equations and see where the graphs cross. Each crossing point is a solution of the system.",
      "Switch between linear systems and linear-quadratic systems to see zero, one or two solutions.",
      "Substitute the intersection back into both equations to confirm it.",
    ],
  },
  "vertical-line-test": {
    unit: "u1",
    blurb: "Sweep a line across a graph to test whether it is a function, or one-to-one.",
    howTo: [
      "Drag the vertical line across the graph. If it ever touches two points at once, the graph is not a function.",
      "Switch to the horizontal line test to check whether the function is one-to-one and so has an inverse function.",
      "Compare several graphs to see what failing each test looks like.",
    ],
  },
  "polynomial-explorer": {
    unit: "u2",
    blurb: "Place zeros and multiplicities and see how the graph crosses or bounces.",
    howTo: [
      "Set the zeros, their multiplicities and the leading coefficient.",
      "An odd multiplicity crosses the axis; an even multiplicity touches and turns around.",
      "Compare the left and right end behavior with the degree and the sign of the leading coefficient.",
    ],
  },
  "end-behavior-explorer": {
    unit: "u2",
    blurb: "Connect degree and leading coefficient to how a graph ends on the left and right.",
    howTo: [
      "Change the degree and the sign of the leading coefficient and read the arrows on each side.",
      "Zoom out far enough that only the highest-degree term matters.",
      "Predict the behavior first, then check it.",
    ],
  },
  "synthetic-division-stepper": {
    unit: "u2",
    blurb: "Step through synthetic division one column at a time.",
    howTo: [
      "Enter the coefficients (include 0 for any missing term) and the value k you divide by, for a divisor x - k.",
      "Step forward to see each number brought down, multiplied and added.",
      "The last number is the remainder, and it equals f(k). The others are the coefficients of the quotient.",
    ],
  },
  "long-division-stepper": {
    unit: "u2",
    blurb: "Step through polynomial long division with every subtraction shown.",
    howTo: [
      "Enter the dividend and divisor coefficients, highest degree first.",
      "Step through: divide the leading terms, multiply back, subtract, bring down the next term.",
      "Stop when the remainder has a lower degree than the divisor.",
    ],
  },
  "exp-log-explorer": {
    unit: "u3",
    blurb: "Graph exponentials and logarithms together and see them as inverses.",
    howTo: [
      "Change the base and the parameters and watch the exponential and logarithmic graphs move.",
      "Find the asymptotes: horizontal for the exponential, vertical for the logarithm.",
      "Check that the two graphs are reflections of each other over y = x when they share the same base.",
    ],
  },
  "log-meaning": {
    unit: "u3",
    blurb: "See a logarithm as the exponent that gets you from the base to a number.",
    howTo: [
      "Pick a base and a number and see how many times the base is multiplied to reach it.",
      "Read log_b(x) = y and b^y = x as two ways of saying the same thing.",
      "Try numbers that are not powers of the base to see why the answer is not a whole number.",
    ],
  },
  "compound-interest-explorer": {
    unit: "u3",
    blurb: "Compare compounding at different frequencies with continuous growth.",
    howTo: [
      "Set the principal, rate and time, then change how often interest compounds.",
      "Notice the balance rises with more compounding periods, but by smaller and smaller amounts.",
      "Compare with continuous compounding, A = Pe^(rt), as the limit.",
    ],
  },
  "growth-decay-explorer": {
    unit: "u3",
    blurb: "Explore exponential growth, decay and half-life with a table and graph.",
    howTo: [
      "Change the starting amount and the growth or decay factor per period.",
      "Read off how long it takes to double or to halve, and compare with the graph.",
      "Match the factor to a percent change: a factor of 0.9 is a 10% decrease each period.",
    ],
  },
  "circle-equation-explorer": {
    unit: "u4",
    blurb: "Connect a circle's equation, its center and radius, and completing the square.",
    howTo: [
      "Move the center and change the radius and watch the standard form (x - h)^2 + (y - k)^2 = r^2 update.",
      "Expand the equation to general form, then complete the square to get back to the center and radius.",
      "Check that the radius squared, not the radius, appears on the right side.",
    ],
  },
  "solid-3d": {
    unit: "u4",
    blurb: "Rotate cylinders, cones, spheres, prisms and pyramids and slice them.",
    howTo: [
      "Drag to rotate the solid and scroll or pinch to zoom.",
      "Choose a solid and change its dimensions to see volume and surface area change.",
      "Turn on the cross-section to see the shape you get from a slice.",
    ],
  },
  "cross-section-explorer": {
    unit: "u4",
    blurb: "Slice solids in different directions and see solids made by rotating a shape.",
    howTo: [
      "Move the cutting plane and see which shape the slice makes.",
      "Compare horizontal, vertical and slanted slices of the same solid.",
      "Rotate a flat shape about an axis to see the solid of revolution it traces out.",
    ],
  },
  "triangle-concurrency": {
    unit: "u5",
    blurb: "Drag a triangle's vertices and see its four special points move.",
    howTo: [
      "Drag any vertex. The circumcenter, incenter, centroid and orthocenter update.",
      "The circumcenter can fall outside an obtuse triangle; the centroid and incenter always stay inside.",
      "Show the circle for the circumcenter or incenter to see why each point is the center of that circle.",
    ],
  },
  "circle-theorems": {
    unit: "u5",
    blurb: "Test the angle, chord, secant and tangent theorems on a circle you can drag.",
    howTo: [
      "Choose a theorem and drag the points around the circle.",
      "Watch the measures update and check the relationship, such as inscribed angle = half the intercepted arc.",
      "Notice that the relationship holds in every position, which is what makes it a theorem.",
    ],
  },
  "circle-segments": {
    unit: "u5",
    blurb: "Check the chord-chord, secant-secant and tangent-secant length relationships.",
    howTo: [
      "Pick a case and drag the points, then compare the products of the segment lengths.",
      "For secants, use the whole secant (outside part plus inside part) times its outside part.",
      "Use the relationship to solve for a missing length.",
    ],
  },
  "arc-sector-explorer": {
    unit: "u5",
    blurb: "See arc length and sector area as fractions of the circle.",
    howTo: [
      "Change the central angle and the radius, in degrees or radians.",
      "The arc is the same fraction of the circumference as the angle is of a full turn.",
      "The sector is the same fraction of the area. In radians, s = rθ and A = ½r²θ.",
    ],
  },
  "quadrilateral-classifier": {
    unit: "u5",
    blurb: "Drag a quadrilateral's corners and see which names it earns.",
    howTo: [
      "Move the vertices and read the properties that hold: parallel sides, equal sides, right angles, diagonals.",
      "Notice that one shape can have several names, for example a square is also a rhombus and a rectangle.",
      "Try to construct a shape with a given name, then check which properties you can break without losing it.",
    ],
  },
  "parallelogram-properties": {
    unit: "u5",
    blurb: "Test the properties of a parallelogram as you reshape it.",
    howTo: [
      "Drag a vertex while the shape stays a parallelogram.",
      "Check that opposite sides and opposite angles stay equal and the diagonals bisect each other.",
      "Make the diagonals equal to see a rectangle, or perpendicular to see a rhombus.",
    ],
  },
  "density-explorer": {
    unit: "u5",
    blurb: "Compute density as an amount per unit of area or volume.",
    howTo: [
      "Choose population per area or mass per volume and change the amount and the size.",
      "Density is amount divided by area (or volume), so doubling the area halves the density.",
      "Watch the units, since they tell you which quantity divides which.",
    ],
  },
  "rational-explorer": {
    unit: "u6",
    blurb: "Build a rational function and read its asymptotes, holes and intercepts.",
    howTo: [
      "Set the roots of the numerator and denominator and the leading coefficient.",
      "A root shared by both becomes a hole; a root left only in the denominator becomes a vertical asymptote.",
      "Compare the degrees to find the horizontal or slant asymptote.",
    ],
  },
  "work-rate-visual": {
    unit: "u6",
    blurb: "Combine rates of work to find how long a job takes together.",
    howTo: [
      "Set how long each worker takes alone and see the share of the job each does per hour.",
      "Add the rates, then take the reciprocal to get the time together.",
      "The combined time is always shorter than the fastest worker alone.",
    ],
  },
  "unit-circle": {
    unit: "u7",
    blurb: "Drag a point around the unit circle and read the cosine and sine.",
    howTo: [
      "Drag the point or type an angle, in degrees or radians.",
      "The x-coordinate is cos θ and the y-coordinate is sin θ. Check the signs in each quadrant.",
      "Turn on the graphs to see the point's height trace out the sine curve.",
    ],
  },
  "radian-explorer": {
    unit: "u7",
    blurb: "See a radian as one radius of arc length wrapped around the circle.",
    howTo: [
      "Lay the radius along the circle and count how many radii fit around it.",
      "One full turn is 2π radians, a little over six radii.",
      "Convert between degrees and radians with 180° = π radians.",
    ],
  },
  "sinusoid-builder": {
    unit: "u7",
    blurb: "Change amplitude, period and shifts and see the sine or cosine graph respond.",
    howTo: [
      "Adjust the amplitude, the frequency factor, the phase shift and the midline.",
      "The period is 2π divided by the absolute value of b. The amplitude is the absolute value of a.",
      "Read the equation off the graph: midline, amplitude, period, then the shift.",
    ],
  },
  "ferris-wheel": {
    unit: "u7",
    blurb: "Model the height of a rider on a Ferris wheel with a sinusoid.",
    howTo: [
      "Set the radius, the height of the center and the time for one revolution.",
      "Watch the rider's height trace a sine or cosine curve against time.",
      "Match each part of the equation: radius is amplitude, center height is the midline, and the revolution time is the period.",
    ],
  },
  "sampling-simulator": {
    unit: "u8",
    blurb: "Draw samples from a population using different methods and compare bias.",
    howTo: [
      "Choose a sampling method: simple random, stratified, cluster, systematic or convenience.",
      "Draw many samples and compare the sample proportion with the true population value.",
      "Notice which methods are biased, and that more data from a biased method does not remove the bias.",
    ],
  },
  "margin-of-error-simulator": {
    unit: "u8",
    blurb: "See how sample size and variation set the margin of error.",
    howTo: [
      "Set the true proportion and the sample size, then run many simulated samples.",
      "Look at how far the sample results spread around the true value.",
      "Increase the sample size and see the spread shrink, but only slowly: four times the sample size halves it.",
    ],
  },
  "random-assignment": {
    unit: "u8",
    blurb: "Randomly assign subjects to treatment groups and check the groups are alike.",
    howTo: [
      "Randomly split the subjects into groups and compare their characteristics.",
      "Random assignment tends to balance traits, including ones you did not measure.",
      "Remember that only an experiment with random assignment can support a cause-and-effect conclusion.",
    ],
  },
};
