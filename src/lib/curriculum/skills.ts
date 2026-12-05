import type { Skill } from "./types";

type S = Omit<Skill, "related" | "lessonIds"> & { related?: string[]; lessonIds?: string[] };

const s = (x: S): Skill => ({ related: [], lessonIds: [], ...x });

/**
 * The skill graph. Prerequisite edges drive the knowledge map and the
 * "study this first" recommendations; `related` edges are softer connections
 * (e.g. transformations ↔ trig graphs). `lessonIds` are filled from the
 * lesson manifest (see lessons.ts) so the two never drift apart.
 */
export const SKILLS: Skill[] = [
  /* ---------------- Foundations (supplemental) ---------------- */
  s({ id: "f.integer-signs", group: "f", name: "Signed numbers & order of operations", description: "Add, subtract, multiply and divide positive and negative numbers; apply order of operations (including −3² vs (−3)²).", prerequisites: [], supplemental: true }),
  s({ id: "f.distribute-combine", group: "f", name: "Distributing & combining like terms", description: "Distribute (including negatives) and combine like terms without sign slips.", prerequisites: ["f.integer-signs"], supplemental: true }),
  s({ id: "f.fractions", group: "f", name: "Fraction arithmetic", description: "Add, subtract, multiply, divide and simplify fractions.", prerequisites: ["f.integer-signs"], supplemental: true }),
  s({ id: "f.exponent-rules", group: "f", name: "Exponent rules", description: "Product, quotient, power, zero and negative exponent rules; rational exponents.", prerequisites: ["f.integer-signs"], supplemental: true }),
  s({ id: "f.solve-linear", group: "f", name: "Solving linear equations", description: "Solve multi-step linear equations and literal equations for a variable.", prerequisites: ["f.distribute-combine", "f.fractions"], supplemental: true }),
  s({ id: "f.factoring-basics", group: "f", name: "Factoring basics", description: "Factor out a GCF and factor trinomials x² + bx + c and ax² + bx + c.", prerequisites: ["f.distribute-combine"], supplemental: true }),
  s({ id: "f.radicals", group: "f", name: "Simplifying radicals", description: "Simplify square roots and rationalize simple denominators.", prerequisites: ["f.exponent-rules"], supplemental: true }),
  s({ id: "f.pythagorean", group: "f", name: "Pythagorean theorem & distance", description: "Use a² + b² = c² and the distance formula.", prerequisites: ["f.radicals"], supplemental: true }),
  s({ id: "f.right-triangle-trig", group: "f", name: "Right-triangle trigonometry", description: "Use sine, cosine and tangent (SOH-CAH-TOA) to find missing sides and angles of right triangles; review from NC Math 2 that the study guide includes.", prerequisites: ["f.pythagorean", "f.solve-linear"], related: ["u7.unit-circle-values", "u7.trig-applications"], supplemental: true }),

  /* ---------------- Unit 1 ---------------- */
  s({ id: "u1.linear-forms", group: "u1", name: "Linear equations & forms", description: "Find slope, write lines in slope-intercept, point-slope and standard form, parallel and perpendicular lines.", prerequisites: ["f.solve-linear", "f.fractions"], related: ["u1.systems-substitution"] }),
  s({ id: "u1.quadratic-solve", group: "u1", name: "Solving quadratics", description: "Solve quadratic equations by factoring, square roots and the quadratic formula.", prerequisites: ["f.factoring-basics", "f.radicals"], related: ["u2.find-all-zeros", "u2.complex-solutions"] }),
  s({ id: "u1.quadratic-features", group: "u1", name: "Quadratic features", description: "Vertex, axis of symmetry, intercepts, max/min and vertex form of a parabola.", prerequisites: ["u1.quadratic-solve"], related: ["u1.transformations", "u4.circle-complete-square"] }),
  s({ id: "u1.function-notation", group: "u1", name: "Function notation", description: "Evaluate f(a), f(expression), and interpret function notation in context.", prerequisites: ["f.integer-signs", "f.distribute-combine"] }),
  s({ id: "u1.function-test", group: "u1", name: "Is it a function?", description: "Decide whether a relation is a function from ordered pairs, mappings, tables, equations and graphs (vertical line test).", prerequisites: [] }),
  s({ id: "u1.domain-range", group: "u1", name: "Domain & range", description: "Find the domain and range of a function from its graph or equation.", prerequisites: ["u1.function-test", "u1.interval-notation"], related: ["u6.rational-domain", "u3.log-graphs"] }),
  s({ id: "u1.interval-notation", group: "u1", name: "Interval & set notation", description: "Translate between inequalities, number lines, interval notation and set-builder notation.", prerequisites: [] }),
  s({ id: "u1.transformations", group: "u1", name: "Function transformations", description: "Shifts, reflections and stretches/compressions of parent functions: g(x) = a·f(b(x − h)) + k.", prerequisites: ["u1.function-notation"], related: ["u3.exp-graphs", "u3.log-graphs", "u6.rational-graph", "u7.sinusoid-features", "u1.abs-graphs", "u4.circle-equation"] }),
  s({ id: "u1.inverse-graph", group: "u1", name: "Graphing inverses", description: "Reflect over y = x, swap coordinates, and use the horizontal line test / domain restrictions to decide if an inverse is a function.", prerequisites: ["u1.function-test", "u1.transformations"], related: ["u3.exp-log-inverse"] }),
  s({ id: "u1.inverse-algebraic", group: "u1", name: "Finding inverses algebraically", description: "Swap x and y and solve for y; restrict domains when needed.", prerequisites: ["f.solve-linear", "u1.function-notation"], related: ["u3.exp-log-inverse", "u1.inverse-graph"] }),
  s({ id: "u1.composition", group: "u1", name: "Function operations & composition", description: "Add, subtract, multiply and divide functions (with domain restrictions) and evaluate or simplify f(g(x)) and (f ∘ g)(a).", prerequisites: ["u1.function-notation", "f.distribute-combine"], related: ["u1.inverse-verify"] }),
  s({ id: "u1.inverse-verify", group: "u1", name: "Verifying inverses", description: "Show f(g(x)) = g(f(x)) = x to confirm two functions are inverses.", prerequisites: ["u1.composition", "u1.inverse-algebraic"] }),
  s({ id: "u1.abs-equations", group: "u1", name: "Absolute value equations", description: "Isolate the absolute value, split into two cases, and check for no-solution cases.", prerequisites: ["f.solve-linear"], related: ["u1.abs-inequalities"] }),
  s({ id: "u1.abs-graphs", group: "u1", name: "Absolute value graphs", description: "Graph y = a|x − h| + k: vertex, direction, slope of the arms.", prerequisites: ["u1.transformations"], related: ["u1.piecewise-graph"] }),
  s({ id: "u1.abs-inequalities", group: "u1", name: "Absolute value inequalities", description: "Solve |A| < b as an AND (between) and |A| > b as an OR (outside); graph and write in interval notation.", prerequisites: ["u1.abs-equations", "u1.interval-notation"] }),
  s({ id: "u1.piecewise-eval", group: "u1", name: "Evaluating piecewise functions", description: "Pick the correct piece for an input and evaluate.", prerequisites: ["u1.function-notation", "u1.interval-notation"] }),
  s({ id: "u1.piecewise-graph", group: "u1", name: "Graphing piecewise functions", description: "Graph and read piecewise functions with open and closed endpoints; write a piecewise rule from a graph.", prerequisites: ["u1.piecewise-eval", "u1.linear-forms"], related: ["u1.abs-graphs"] }),
  s({ id: "u1.systems-substitution", group: "u1", name: "Systems by substitution", description: "Solve systems of equations by substitution, including linear–quadratic systems.", prerequisites: ["f.solve-linear", "u1.linear-forms"], related: ["u1.systems-elimination"] , supplemental: true }),
  s({ id: "u1.systems-graphing", group: "u1", name: "Systems by graphing", description: "Solve a system by graphing both equations and reading the intersection; recognize parallel lines (no solution) and coincident lines (infinitely many).", prerequisites: ["u1.linear-forms"], related: ["u1.systems-substitution", "u1.systems-elimination"] }),
  s({ id: "u1.systems-elimination", group: "u1", name: "Systems by elimination", description: "Solve linear systems by elimination; recognize no-solution and infinitely-many cases.", prerequisites: ["f.solve-linear", "u1.linear-forms"] , supplemental: true }),

  /* ---------------- Unit 2 ---------------- */
  s({ id: "u2.poly-operations", group: "u2", name: "Polynomial operations", description: "Add, subtract and multiply polynomials; write in standard form.", prerequisites: ["f.distribute-combine", "f.exponent-rules"] }),
  s({ id: "u2.poly-classify", group: "u2", name: "Degree & leading coefficient", description: "Classify polynomials by degree and number of terms; identify the leading coefficient and constant term.", prerequisites: ["u2.poly-operations"] }),
  s({ id: "u2.end-behavior", group: "u2", name: "End behavior", description: "Describe end behavior from the degree and the sign of the leading coefficient.", prerequisites: ["u2.poly-classify"], related: ["u6.horizontal-asymptotes"] }),
  s({ id: "u2.zeros-multiplicity", group: "u2", name: "Zeros & multiplicity", description: "Find zeros from factored form and use multiplicity to decide cross vs. touch.", prerequisites: ["u1.quadratic-solve", "f.factoring-basics"] }),
  s({ id: "u2.poly-graph", group: "u2", name: "Graphing polynomials", description: "Sketch or match polynomial graphs from zeros, multiplicity, end behavior and y-intercept; count turning points.", prerequisites: ["u2.end-behavior", "u2.zeros-multiplicity"], related: ["u6.rational-graph"] }),
  s({ id: "u2.solve-for-a", group: "u2", name: "Finding the leading coefficient", description: "Use a given point (often the y-intercept) to solve for a in f(x) = a(x − r₁)(x − r₂)…", prerequisites: ["u2.write-from-roots", "f.solve-linear"] }),
  s({ id: "u2.poly-extrema-intervals", group: "u2", name: "Extrema & intervals of increase", description: "Read relative maxima/minima and intervals where a polynomial increases, decreases, is positive or negative.", prerequisites: ["u2.poly-graph", "u1.interval-notation"] }),
  s({ id: "u2.write-from-roots", group: "u2", name: "Writing polynomials from zeros", description: "Write a polynomial in factored and standard form from its zeros and multiplicities.", prerequisites: ["u2.poly-operations", "u2.zeros-multiplicity"] }),
  s({ id: "u2.complex-solutions", group: "u2", name: "Complex solutions", description: "Use i = √−1 to solve quadratics with negative discriminants; add and multiply complex numbers.", prerequisites: ["u1.quadratic-solve", "f.radicals"] }),
  s({ id: "u2.complex-conjugates", group: "u2", name: "Complex & irrational conjugates", description: "Complex (and irrational) roots come in conjugate pairs; write polynomials with real coefficients from such roots.", prerequisites: ["u2.write-from-roots", "u2.complex-solutions"] }),
  s({ id: "u2.build-from-graph", group: "u2", name: "Building polynomials from graphs", description: "Write the equation of a polynomial from its graph, using a point to find the leading coefficient.", prerequisites: ["u2.write-from-roots", "u2.poly-graph"] }),
  s({ id: "u2.long-division", group: "u2", name: "Polynomial long division", description: "Divide polynomials using long division (with placeholder zeros) and write quotient and remainder.", prerequisites: ["u2.poly-operations"] }),
  s({ id: "u2.synthetic-division", group: "u2", name: "Synthetic division", description: "Divide by a linear factor x − k using synthetic division.", prerequisites: ["u2.poly-operations", "f.integer-signs"], related: ["u2.long-division"] }),
  s({ id: "u2.remainder-factor-theorem", group: "u2", name: "Remainder & Factor Theorems", description: "f(k) equals the remainder after dividing by x − k; x − k is a factor exactly when f(k) = 0.", prerequisites: ["u2.synthetic-division", "u1.function-notation"] }),
  s({ id: "u2.rational-root-theorem", group: "u2", name: "Rational Root Theorem", description: "List possible rational zeros ±p/q and test them.", prerequisites: ["u2.remainder-factor-theorem", "f.fractions"] , supplemental: true }),
  s({ id: "u2.special-factoring", group: "u2", name: "Special factoring patterns", description: "Difference of squares, sum/difference of cubes, grouping and quadratic-form factoring.", prerequisites: ["f.factoring-basics"], related: ["u6.simplify-rational"] }),
  s({ id: "u2.find-all-zeros", group: "u2", name: "Finding all zeros", description: "Combine the Rational Root Theorem, division and the quadratic formula to find every real and complex zero.", prerequisites: ["u2.rational-root-theorem", "u2.special-factoring", "u2.complex-solutions"] }),

  /* ---------------- Unit 3 ---------------- */
  s({ id: "u3.exp-log-convert", group: "u3", name: "Exponential ↔ log form", description: "Rewrite b^y = x as log_b(x) = y and back.", prerequisites: ["f.exponent-rules"], related: ["u3.exp-log-inverse"] }),
  s({ id: "u3.log-evaluate", group: "u3", name: "Evaluating logarithms", description: "Evaluate logs by asking 'what power?', including common (log) and natural (ln) logs.", prerequisites: ["u3.exp-log-convert"] }),
  s({ id: "u3.exp-log-inverse", group: "u3", name: "Exponentials & logs are inverses", description: "Find inverses of exponential and logarithmic functions; use log_b(b^x) = x and b^(log_b x) = x.", prerequisites: ["u3.exp-log-convert", "u1.inverse-algebraic"] }),
  s({ id: "u3.log-properties", group: "u3", name: "Log properties", description: "Expand and condense with the product, quotient and power rules.", prerequisites: ["u3.log-evaluate", "f.exponent-rules"] }),
  s({ id: "u3.change-of-base", group: "u3", name: "Change of base", description: "log_b(x) = log(x)/log(b) = ln(x)/ln(b).", prerequisites: ["u3.log-evaluate"] }),
  s({ id: "u3.solve-exp", group: "u3", name: "Solving exponential equations", description: "Isolate the exponential, then take a log of both sides (or convert to log form).", prerequisites: ["u3.exp-log-convert", "u3.change-of-base", "f.solve-linear"] }),
  s({ id: "u3.like-bases", group: "u3", name: "Equations with like bases", description: "Rewrite both sides with a common base and set exponents equal.", prerequisites: ["f.exponent-rules", "f.solve-linear"], related: ["u3.solve-exp"] }),
  s({ id: "u3.solve-log", group: "u3", name: "Solving logarithmic equations", description: "Condense, convert to exponential form and solve; reject extraneous solutions where an argument would be ≤ 0.", prerequisites: ["u3.log-properties", "u3.exp-log-convert", "u1.quadratic-solve"], related: ["u6.extraneous-rational"] }),
  s({ id: "u3.compound-interest", group: "u3", name: "Compound interest", description: "A = P(1 + r/n)^(nt): compute balances and solve for time.", prerequisites: ["f.exponent-rules"], related: ["u3.continuous-growth"] }),
  s({ id: "u3.continuous-growth", group: "u3", name: "Continuous growth", description: "A = Pe^(rt) and comparing compounding frequencies.", prerequisites: ["u3.compound-interest"] }),
  s({ id: "u3.growth-decay", group: "u3", name: "Growth & decay models", description: "Write and use y = a(1 ± r)^t and half-life / doubling models.", prerequisites: ["f.exponent-rules"] }),
  s({ id: "u3.exp-applications", group: "u3", name: "Exponential applications", description: "Solve real-world exponential problems for time or rate using logarithms.", prerequisites: ["u3.growth-decay", "u3.solve-exp"] }),
  s({ id: "u3.exp-graphs", group: "u3", name: "Graphing exponentials", description: "Graph y = a·b^(x−h) + k: asymptote, intercept, domain/range, growth vs decay.", prerequisites: ["u1.transformations", "u1.domain-range"] }),
  s({ id: "u3.log-domain-asymptote", group: "u3", name: "Log domain & asymptotes", description: "The argument of a log must be positive: find the domain and vertical asymptote of y = log_b(x − h) + k.", prerequisites: ["u3.log-graphs", "u1.domain-range"] }),
  s({ id: "u3.log-graphs", group: "u3", name: "Graphing logarithms", description: "Graph y = a·log_b(x − h) + k: vertical asymptote, domain, key points from the inverse.", prerequisites: ["u3.exp-graphs", "u3.exp-log-inverse", "u1.inverse-graph"] }),

  /* ---------------- Unit 4 ---------------- */
  s({ id: "u4.circle-measures", group: "u4", name: "Circle basics", description: "Radius, diameter, circumference and area of circles.", prerequisites: [] }),
  s({ id: "u4.circle-equation", group: "u4", name: "Equation of a circle", description: "Write and read (x − h)² + (y − k)² = r²; find center and radius; use the distance formula.", prerequisites: ["f.pythagorean", "u1.transformations"] }),
  s({ id: "u4.circle-from-conditions", group: "u4", name: "Circles from conditions", description: "Write a circle's equation from a center and a point, the endpoints of a diameter, or a tangent line.", prerequisites: ["u4.circle-equation", "f.pythagorean"] }),
  s({ id: "u4.circle-complete-square", group: "u4", name: "Completing the square for circles", description: "Convert general form x² + y² + Dx + Ey + F = 0 to standard form.", prerequisites: ["u4.circle-equation", "u1.quadratic-features"] }),
  s({ id: "u4.sphere", group: "u4", name: "Spheres", description: "Surface area 4πr² and volume (4/3)πr³ of spheres and hemispheres.", prerequisites: ["u4.circle-measures"] }),
  s({ id: "u4.prism-cylinder", group: "u4", name: "Prisms & cylinders", description: "Lateral area, surface area and volume (V = Bh) of prisms and cylinders.", prerequisites: ["u4.circle-measures"] }),
  s({ id: "u4.slant-height", group: "u4", name: "Slant height", description: "Relate height, slant height and radius (or apothem/half-base) with the Pythagorean theorem.", prerequisites: ["f.pythagorean"] }),
  s({ id: "u4.pyramid-cone", group: "u4", name: "Pyramids & cones", description: "Lateral area, surface area and volume (V = ⅓Bh) of pyramids and cones.", prerequisites: ["u4.prism-cylinder", "u4.slant-height"] }),
  s({ id: "u4.composite-solids", group: "u4", name: "Composite solids", description: "Volume and surface area of solids made of simpler solids.", prerequisites: ["u4.prism-cylinder", "u4.pyramid-cone", "u4.sphere"] }),
  s({ id: "u4.poly-geometry", group: "u4", name: "Geometric formulas with polynomials", description: "Write area, surface-area and volume expressions when dimensions are polynomials.", prerequisites: ["u2.poly-operations", "u4.prism-cylinder"] }),
  s({ id: "u4.cross-sections", group: "u4", name: "Cross sections & rotations", description: "Identify the 2-D shapes formed by slicing solids and the solids formed by rotating 2-D shapes.", prerequisites: [] }),

  /* ---------------- Unit 5 ---------------- */
  s({ id: "u5.concurrency-identify", group: "u5", name: "Points of concurrency", description: "Circumcenter, incenter, centroid and orthocenter: which segments meet where.", prerequisites: [] }),
  s({ id: "u5.concurrency-properties", group: "u5", name: "Using concurrency properties", description: "Circumcenter is equidistant from vertices, incenter from sides; centroid divides medians 2:1.", prerequisites: ["u5.concurrency-identify", "f.solve-linear"] }),
  s({ id: "u5.central-inscribed-angles", group: "u5", name: "Central & inscribed angles", description: "Central angle = arc; inscribed angle = ½ arc; angles in a semicircle; inscribed quadrilaterals.", prerequisites: ["f.solve-linear"] }),
  s({ id: "u5.arcs-chords", group: "u5", name: "Arcs & chords", description: "Arc addition, congruent chords and arcs, and a diameter perpendicular to a chord bisects it.", prerequisites: ["u5.central-inscribed-angles"] }),
  s({ id: "u5.tangent-properties", group: "u5", name: "Tangent properties", description: "A tangent is perpendicular to the radius at the point of tangency; two tangents from a point are congruent.", prerequisites: ["f.pythagorean"] }),
  s({ id: "u5.angles-in-circles", group: "u5", name: "Angles from chords, secants & tangents", description: "Vertex inside: ½(sum of arcs); on the circle: ½ arc; outside: ½(difference of arcs).", prerequisites: ["u5.central-inscribed-angles", "u5.tangent-properties"] }),
  s({ id: "u5.segments-in-circles", group: "u5", name: "Segment lengths in circles", description: "Chord–chord, secant–secant and tangent–secant products (power of a point).", prerequisites: ["u5.tangent-properties", "u1.quadratic-solve"] }),
  s({ id: "u5.arc-length", group: "u5", name: "Arc length (degrees)", description: "Arc length = (θ/360)·2πr.", prerequisites: ["u4.circle-measures"], related: ["u7.arc-length-radians"] }),
  s({ id: "u5.sector-area", group: "u5", name: "Sector area (degrees)", description: "Sector area = (θ/360)·πr².", prerequisites: ["u4.circle-measures"], related: ["u7.sector-area-radians"] }),
  s({ id: "u5.classify-quadrilaterals", group: "u5", name: "Classifying quadrilaterals", description: "Use slopes and distances on the coordinate plane to classify quadrilaterals.", prerequisites: ["u1.linear-forms", "f.pythagorean"] }),
  s({ id: "u5.parallelogram-properties", group: "u5", name: "Parallelogram properties", description: "Opposite sides/angles congruent, consecutive angles supplementary, diagonals bisect each other; special parallelograms.", prerequisites: ["f.solve-linear"] }),
  s({ id: "u5.parallelogram-proofs", group: "u5", name: "Proving parallelograms", description: "Prove a quadrilateral is a parallelogram (or rectangle, rhombus, square) with the converse theorems.", prerequisites: ["u5.parallelogram-properties", "u5.classify-quadrilaterals"] }),
  s({ id: "u5.triangle-congruence-proofs", group: "u5", name: "Triangle congruence in proofs", description: "Use SSS, SAS, ASA, AAS and CPCTC inside parallelogram proofs.", prerequisites: ["u5.parallelogram-properties"] }),
  s({ id: "u5.density", group: "u5", name: "Density", description: "Population density (per area) and mass density (per volume) models.", prerequisites: ["u4.prism-cylinder", "u4.circle-measures"] }),

  /* ---------------- Unit 6 ---------------- */
  s({ id: "u6.rational-domain", group: "u6", name: "Rational domain restrictions", description: "Find excluded values: every value that makes ANY denominator zero (before cancelling).", prerequisites: ["f.factoring-basics", "u1.domain-range"] }),
  s({ id: "u6.simplify-rational", group: "u6", name: "Simplifying rational expressions", description: "Factor completely and cancel common factors, keeping the restrictions.", prerequisites: ["f.factoring-basics", "u2.special-factoring", "u6.rational-domain"] }),
  s({ id: "u6.multiply-divide-rational", group: "u6", name: "Multiplying & dividing rational expressions", description: "Factor, multiply by the reciprocal, cancel, and state restrictions.", prerequisites: ["u6.simplify-rational", "f.fractions"] }),
  s({ id: "u6.add-subtract-rational", group: "u6", name: "Adding & subtracting rational expressions", description: "Find the LCD, rewrite, combine numerators (distributing negatives) and simplify.", prerequisites: ["u6.simplify-rational", "f.fractions", "f.distribute-combine"] }),
  s({ id: "u6.complex-fractions", group: "u6", name: "Complex fractions", description: "Simplify fractions whose numerator or denominator contains fractions.", prerequisites: ["u6.add-subtract-rational"] }),
  s({ id: "u6.solve-rational", group: "u6", name: "Solving rational equations", description: "Multiply by the LCD to clear denominators and solve.", prerequisites: ["u6.add-subtract-rational", "u1.quadratic-solve"] }),
  s({ id: "u6.extraneous-rational", group: "u6", name: "Extraneous solutions", description: "Reject solutions that make an original denominator zero.", prerequisites: ["u6.solve-rational", "u6.rational-domain"] }),
  s({ id: "u6.work-problems", group: "u6", name: "Work & rate problems", description: "Combined-work problems: 1/a + 1/b = 1/t.", prerequisites: ["u6.solve-rational"] }),
  s({ id: "u6.holes-va", group: "u6", name: "Holes & vertical asymptotes", description: "Factors that cancel completely give holes; factors left in the denominator give vertical asymptotes.", prerequisites: ["u6.simplify-rational"] }),
  s({ id: "u6.horizontal-asymptotes", group: "u6", name: "Horizontal asymptotes", description: "Compare degrees: bottom-heavy → y = 0; equal → ratio of leading coefficients; top-heavy → none (end behavior).", prerequisites: ["u2.end-behavior", "u2.poly-classify"] }),
  s({ id: "u6.slant-asymptote", group: "u6", name: "Slant asymptotes", description: "When the numerator's degree is exactly one more than the denominator's, the graph has a slant (oblique) asymptote found by division.", prerequisites: ["u6.horizontal-asymptotes", "u2.long-division"] }),
  s({ id: "u6.rational-intercepts", group: "u6", name: "Rational intercepts", description: "x-intercepts from the simplified numerator; y-intercept f(0).", prerequisites: ["u6.simplify-rational", "u1.function-notation"] }),
  s({ id: "u6.rational-graph", group: "u6", name: "Graphing rational functions", description: "Put holes, asymptotes, intercepts and end behavior together to sketch or match a graph.", prerequisites: ["u6.holes-va", "u6.horizontal-asymptotes", "u6.rational-intercepts"] }),

  /* ---------------- Unit 7 ---------------- */
  s({ id: "u7.deg-rad", group: "u7", name: "Degrees & radians", description: "Convert between degrees and radians; understand a radian as one radius of arc.", prerequisites: ["f.fractions"] }),
  s({ id: "u7.arc-length-radians", group: "u7", name: "Arc length (radians)", description: "s = rθ with θ in radians.", prerequisites: ["u7.deg-rad", "u5.arc-length"] }),
  s({ id: "u7.sector-area-radians", group: "u7", name: "Sector area (radians)", description: "A = ½r²θ with θ in radians.", prerequisites: ["u7.deg-rad", "u5.sector-area"] }),
  s({ id: "u7.coterminal", group: "u7", name: "Coterminal angles", description: "Add or subtract full rotations (360° or 2π) to find coterminal angles.", prerequisites: ["u7.deg-rad"] , supplemental: true }),
  s({ id: "u7.reference-angles", group: "u7", name: "Reference angles", description: "The acute angle to the x-axis, in degrees and radians.", prerequisites: ["u7.deg-rad", "u7.coterminal"] , supplemental: true }),
  s({ id: "u7.quadrant-signs", group: "u7", name: "Quadrant signs", description: "Signs of sin, cos and tan in each quadrant.", prerequisites: ["u7.reference-angles"] , supplemental: true }),
  s({ id: "u7.unit-circle-values", group: "u7", name: "Exact unit-circle values", description: "Exact sin, cos and tan of multiples of 30°, 45°, 60° (π/6, π/4, π/3) and quadrantal angles.", prerequisites: ["u7.reference-angles", "u7.quadrant-signs", "f.radicals"] }),
  s({ id: "u7.pythagorean-identity", group: "u7", name: "Pythagorean identity", description: "sin²θ + cos²θ = 1 and tan θ = sin θ / cos θ.", prerequisites: ["u7.unit-circle-values", "f.pythagorean"] , supplemental: true }),
  s({ id: "u7.trig-from-point", group: "u7", name: "Trig values from a point or ratio", description: "Given a point on the terminal side or one ratio and a quadrant, find the others.", prerequisites: ["u7.pythagorean-identity", "u7.quadrant-signs"] }),
  s({ id: "u7.sinusoid-features", group: "u7", name: "Amplitude, period, midline & shifts", description: "Read A, period 2π/|B|, midline D and phase shift C from y = A sin(B(x − C)) + D.", prerequisites: ["u1.transformations", "u7.unit-circle-values"] }),
  s({ id: "u7.sinusoid-graph", group: "u7", name: "Graphing & writing sinusoids", description: "Graph sine and cosine functions and write an equation from a graph.", prerequisites: ["u7.sinusoid-features"] }),
  s({ id: "u7.sinusoid-equation", group: "u7", name: "Writing sinusoid equations", description: "Write y = A sin(B(x − C)) + D or a cosine model from a graph, table or description.", prerequisites: ["u7.sinusoid-features"] }),
  s({ id: "u7.ferris-wheel", group: "u7", name: "Ferris wheel models", description: "Model a rider's height with a sinusoid from the wheel's radius, center height and period.", prerequisites: ["u7.sinusoid-graph"] }),
  s({ id: "u7.trig-applications", group: "u7", name: "Trig applications", description: "Model periodic phenomena (tides, temperature, springs) and answer questions with the model.", prerequisites: ["u7.sinusoid-graph"] }),

  /* ---------------- Unit 8 ---------------- */
  s({ id: "u8.population-sample", group: "u8", name: "Population, sample, parameter & statistic", description: "Identify the population, sample, parameter and statistic in a study.", prerequisites: [] }),
  s({ id: "u8.sampling-methods", group: "u8", name: "Sampling methods", description: "Simple random, stratified, cluster, systematic, convenience and voluntary response samples.", prerequisites: ["u8.population-sample"] }),
  s({ id: "u8.bias", group: "u8", name: "Sources of bias", description: "Undercoverage, nonresponse, response/wording bias and voluntary response bias.", prerequisites: ["u8.sampling-methods"] }),
  s({ id: "u8.study-types", group: "u8", name: "Surveys, observational studies & experiments", description: "Distinguish study types and what conclusions each supports.", prerequisites: ["u8.population-sample"] }),
  s({ id: "u8.experiment-design", group: "u8", name: "Designing experiments", description: "Treatments, control groups, random assignment, blinding and replication.", prerequisites: ["u8.study-types"] }),
  s({ id: "u8.data-analysis", group: "u8", name: "Analyzing data displays", description: "Read graphs and summaries: center, spread, shape, outliers; choose appropriate displays.", prerequisites: [] }),
  s({ id: "u8.margin-of-error", group: "u8", name: "Margin of error", description: "Estimate margin of error (≈ 1/√n, or 2·√(p̂(1−p̂)/n)) and how sample size affects it.", prerequisites: ["u8.sampling-methods", "f.radicals"] }),
  s({ id: "u8.confidence-interval", group: "u8", name: "Confidence intervals", description: "Build and interpret p̂ ± ME; know the conditions (random sample, large enough sample).", prerequisites: ["u8.margin-of-error"] }),
  s({ id: "u8.simulations", group: "u8", name: "Simulations", description: "Design and interpret simulations to decide whether a result is unusual.", prerequisites: ["u8.population-sample"] }),
  s({ id: "u8.correlation-causation", group: "u8", name: "Correlation vs. causation", description: "Association does not imply causation; lurking variables.", prerequisites: ["u8.study-types"] }),
  s({ id: "u8.statistical-articles", group: "u8", name: "Evaluating statistical claims", description: "Critique how data was collected and whether an article's conclusion is justified.", prerequisites: ["u8.bias", "u8.correlation-causation", "u8.confidence-interval"] }),
];
