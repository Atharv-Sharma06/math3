/**
 * "Math from zero": the foundations a student needs before NC Math 3, in the
 * order they build on each other. Supplemental — not part of Mr. Gloade's
 * materials. Each topic gets a notes page (src/content/notes/f/<id>.ts).
 */
export interface FoundationTopic {
  id: string;
  title: string;
  /** One line describing the topic. */
  summary: string;
  /** What the notes must teach, in order. */
  covers: string[];
  /** Foundation skills with practice questions (see skills.ts). */
  skillIds: string[];
}

export const FOUNDATION_TOPICS: FoundationTopic[] = [
  {
    id: "f-numbers",
    title: "Numbers and the Number Line",
    summary: "What the different kinds of numbers are and where they sit on the number line.",
    covers: [
      "Counting (natural) numbers, whole numbers, integers, fractions/decimals (rational), irrational numbers (like √2 and π), real numbers",
      "The number line: zero, positive to the right, negative to the left",
      "Comparing numbers with <, >, ≤, ≥ and =",
      "Opposites and absolute value as distance from zero",
    ],
    skillIds: ["f.integer-signs"],
  },
  {
    id: "f-signed-arithmetic",
    title: "Arithmetic with Negative Numbers",
    summary: "Adding, subtracting, multiplying and dividing positive and negative numbers.",
    covers: [
      "Adding with the number line; same signs vs different signs",
      "Subtracting means adding the opposite (a − b = a + (−b)), including subtracting a negative",
      "Sign rules for multiplying and dividing; powers of negative numbers ((−2)² vs −2²)",
      "Zero: anything times 0 is 0; 0 divided by a number is 0; dividing by 0 is undefined",
    ],
    skillIds: ["f.integer-signs"],
  },
  {
    id: "f-order-of-operations",
    title: "Order of Operations and Number Properties",
    summary: "Which part of a calculation to do first, and the rules that let you rearrange it.",
    covers: [
      "Why an agreed order is needed; PEMDAS/GEMDAS with grouping symbols, fraction bars and roots as grouping",
      "Multiplication and division left to right; addition and subtraction left to right",
      "Commutative, associative, identity and inverse properties",
      "The distributive property a(b + c) = ab + ac, including with negatives",
    ],
    skillIds: ["f.distribute-combine"],
  },
  {
    id: "f-fractions",
    title: "Fractions, Decimals, Percents and Ratios",
    summary: "What a fraction means and how to calculate with fractions, decimals and percents.",
    covers: [
      "Numerator and denominator; a fraction as division; equivalent fractions and simplifying (lowest terms)",
      "Multiplying, dividing (multiply by the reciprocal), adding and subtracting (common denominator) fractions",
      "Mixed numbers and improper fractions",
      "Decimals and percents: converting between fraction, decimal and percent; percent of a number; percent change",
      "Ratios, rates and proportions; cross-multiplying",
    ],
    skillIds: ["f.fractions"],
  },
  {
    id: "f-exponents-roots",
    title: "Exponents and Roots",
    summary: "Repeated multiplication, the exponent rules, and square and cube roots.",
    covers: [
      "Base and exponent; exponent as repeated multiplication; squares and cubes",
      "Exponent rules: product, quotient, power of a power, power of a product/quotient, zero exponent, negative exponents",
      "Square roots and cube roots as undoing powers; principal (positive) root; √(x²) = |x|",
      "Simplifying radicals (√50 = 5√2); multiplying radicals; rationalizing a denominator",
      "Rational exponents: x^(1/n) is the nth root, x^(m/n)",
    ],
    skillIds: ["f.exponent-rules", "f.radicals"],
  },
  {
    id: "f-variables-expressions",
    title: "Variables and Expressions",
    summary: "Using letters for numbers, and simplifying and evaluating expressions.",
    covers: [
      "Variable, constant, coefficient, term, expression vs equation",
      "Writing expressions from words (\"5 more than twice a number\")",
      "Evaluating by substitution, using parentheses around negative values",
      "Like terms and combining them; distributing then combining",
    ],
    skillIds: ["f.distribute-combine"],
  },
  {
    id: "f-solving-equations",
    title: "Solving Equations",
    summary: "Finding the value that makes an equation true by undoing operations.",
    covers: [
      "An equation as a balance; a solution makes both sides equal; checking a solution",
      "Inverse operations; one-step and two-step equations",
      "Distributing and combining first; variables on both sides",
      "Equations with fractions (multiply by the common denominator)",
      "No solution and infinitely many solutions",
      "Literal equations: solving a formula for one letter",
    ],
    skillIds: ["f.solve-linear"],
  },
  {
    id: "f-inequalities",
    title: "Inequalities",
    summary: "Statements with <, >, ≤ or ≥, how to solve them and how to graph the answers.",
    covers: [
      "Inequality symbols and reading them; a solution set has many numbers",
      "Solving like an equation, but flipping the sign when multiplying or dividing by a negative (and why)",
      "Graphing on a number line: open vs closed circles",
      "Compound inequalities: \"and\" (between) and \"or\" (outside)",
      "A first look at interval notation",
    ],
    skillIds: ["f.solve-linear"],
  },
  {
    id: "f-coordinate-plane",
    title: "The Coordinate Plane",
    summary: "Locating points with (x, y), reading graphs, and the distance and midpoint formulas.",
    covers: [
      "x-axis, y-axis, origin and the four quadrants; ordered pairs (x, y)",
      "Plotting points; making a table of values and graphing an equation from it",
      "Reading a graph: what a point on the graph means",
      "Distance formula (from the Pythagorean theorem) and midpoint formula",
    ],
    skillIds: [],
  },
  {
    id: "f-lines",
    title: "Slope and Equations of Lines",
    summary: "How steep a line is, and the different ways to write the equation of a line.",
    covers: [
      "Slope as rise over run and as a rate of change; slope formula",
      "Positive, negative, zero and undefined slope",
      "Slope-intercept form y = mx + b; graphing from it",
      "Point-slope form and standard form Ax + By = C; intercepts",
      "Parallel lines (same slope) and perpendicular lines (negative reciprocal slopes)",
    ],
    skillIds: ["u1.linear-forms"],
  },
  {
    id: "f-functions",
    title: "What Is a Function?",
    summary: "Inputs, outputs, function notation, domain and range.",
    covers: [
      "A function as a machine: each input gives exactly one output",
      "Function notation f(x); evaluating f(3) and f(a + 1)",
      "Tables, mapping diagrams, graphs and the vertical line test",
      "Independent and dependent variables; domain and range",
      "Common parent functions and their shapes (linear, quadratic, absolute value, square root, cubic, exponential)",
    ],
    skillIds: [],
  },
  {
    id: "f-polynomials",
    title: "Polynomials: Words and Operations",
    summary: "What a polynomial is, and how to add, subtract and multiply polynomials.",
    covers: [
      "Monomial, binomial, trinomial, polynomial; degree; standard form; leading coefficient; constant term",
      "Adding and subtracting (distribute the minus sign)",
      "Multiplying: distributing, FOIL / the box method, multiplying longer polynomials",
      "Special products: (a + b)², (a − b)², (a + b)(a − b)",
    ],
    skillIds: ["f.distribute-combine"],
  },
  {
    id: "f-factoring",
    title: "Factoring",
    summary: "Rewriting a polynomial as a product, the reverse of multiplying.",
    covers: [
      "Factors and the greatest common factor (GCF); factoring out the GCF",
      "Trinomials x² + bx + c and ax² + bx + c (AC / grouping method)",
      "Difference of squares and perfect-square trinomials",
      "Sum and difference of cubes",
      "Factoring by grouping; the zero product property to solve equations",
    ],
    skillIds: ["f.factoring-basics"],
  },
  {
    id: "f-quadratics",
    title: "Quadratic Functions and Equations",
    summary: "Parabolas and the ways to solve x² equations, including complex answers.",
    covers: [
      "The parabola: vertex, axis of symmetry, opens up or down, x- and y-intercepts",
      "Standard form, vertex form and factored form, and what each one shows",
      "Solving by factoring, by square roots, by completing the square, and with the quadratic formula",
      "The discriminant b² − 4ac and the number/type of solutions",
      "The imaginary unit i = √−1 and complex solutions a + bi",
    ],
    skillIds: ["f.factoring-basics"],
  },
  {
    id: "f-exponential-growth",
    title: "Exponential Growth and Decay",
    summary: "Quantities that multiply by the same factor over and over.",
    covers: [
      "Linear (add the same amount) vs exponential (multiply by the same factor)",
      "y = a·bˣ: starting value a and growth/decay factor b",
      "Percent growth and decay: b = 1 + r and b = 1 − r",
      "Graphs of growth and decay; horizontal asymptote y = 0",
      "Doubling and half-life as ideas",
    ],
    skillIds: ["f.exponent-rules"],
  },
  {
    id: "f-geometry-basics",
    title: "Geometry Basics",
    summary: "Points, lines, angles, triangles, polygons, circles, area and volume.",
    covers: [
      "Point, line, segment, ray, plane; congruent and similar figures",
      "Angles: acute, right, obtuse, straight; complementary, supplementary and vertical angles; parallel lines cut by a transversal",
      "Triangles: angle sum 180°, types of triangles; polygons and the interior angle sum",
      "Perimeter and area of rectangles, triangles, parallelograms and trapezoids",
      "Circles: radius, diameter, π, circumference and area",
      "Volume as filling space; volume of a rectangular box",
    ],
    skillIds: ["f.pythagorean"],
  },
  {
    id: "f-right-triangles",
    title: "Right Triangles and Trigonometry",
    summary: "The Pythagorean theorem, special right triangles, and sine, cosine and tangent.",
    covers: [
      "Hypotenuse and legs; the Pythagorean theorem a² + b² = c² and its converse",
      "Special right triangles 45-45-90 and 30-60-90",
      "Opposite and adjacent sides; SOH-CAH-TOA",
      "Finding a missing side; finding a missing angle with inverse trig (degree mode on the calculator)",
      "Angles of elevation and depression",
    ],
    skillIds: ["f.pythagorean", "f.right-triangle-trig"],
  },
  {
    id: "f-statistics-basics",
    title: "Data and Statistics Basics",
    summary: "Describing data with center and spread, and the normal curve.",
    covers: [
      "Data, variables, categorical vs numerical; population vs sample",
      "Mean, median, mode and range; outliers and their effect",
      "Dot plots, histograms and box plots; quartiles and IQR",
      "Standard deviation as typical distance from the mean",
      "The normal distribution and the 68-95-99.7 rule",
    ],
    skillIds: [],
  },
];

export function getFoundationTopic(id: string): FoundationTopic | undefined {
  return FOUNDATION_TOPICS.find((t) => t.id === id);
}
