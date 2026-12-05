/**
 * Audit of the student's "NC Math 3 Honors: Full Study Guide"
 * (research/study-guide/nc-math-3-honors-study-guide.txt).
 *
 * The guide itself is never changed. Each finding records where it is, a short
 * quote, what is wrong or missing, and the correction the app teaches instead.
 * Every numeric worked example and practice answer in the guide was recomputed;
 * all of them are correct — the findings are about definitions, conditions and
 * alignment with Mr. Gloade's materials.
 */

export type GuideSeverity = "error" | "missing-qualification" | "ambiguity" | "alignment" | "typo";

export interface GuideFinding {
  id: string;
  /** Unit the finding belongs to ("all" for the shared skills/glossary sections). */
  unitId: "u1" | "u2" | "u3" | "u4" | "u5" | "u6" | "u7" | "u8" | "all";
  /** Where in the guide (section / table / card). */
  location: string;
  /** Short quote of what the guide says. */
  quote: string;
  issue: string;
  correction: string;
  severity: GuideSeverity;
  /** Lessons in the app where the corrected idea is taught. */
  lessonIds: string[];
}

export const STUDY_GUIDE = {
  title: "NC Math 3 Honors: Full Study Guide",
  file: "research/study-guide/nc-math-3-honors-study-guide.txt",
  /** Numeric worked examples and practice answers recomputed during the audit. */
  numericChecks: { checked: 22, correct: 22 },
  summary:
    "All arithmetic in the guide checks out. The issues are mostly missing conditions (when a rule applies), two statements that are wrong as written (asymptotes never crossed, slant asymptotes), and a few places where the guide differs from Mr. Gloade's materials.",
};

export const GUIDE_FINDINGS: GuideFinding[] = [
  {
    id: "g-period-abs",
    unitId: "u7",
    location: "Unit 7, Day 3 table; Mistakes to avoid; Rule flashcard “Period of sin(bx)”; Formula sheet “Sine/cosine period”",
    quote: "2π/b — period (length of one cycle)",
    issue: "The formula 2π/b is the usual form for b > 0 and every practice answer in the guide is right, but it never says to use |b|. Read literally, a negative b would give a negative “period”.",
    correction: "Period = 2π/|b|; the guide implicitly assumes b > 0. For y = sin(−2x) the period is π; the negative sign reflects the graph, it does not change the period.",
    severity: "missing-qualification",
    lessonIds: ["u7-d3-graphing-sine-cosine", "u7-ferris-wheel", "u7-trig-applications"],
  },
  {
    id: "g-asymptote-cross",
    unitId: "all",
    location: "Vocabulary glossary, “Asymptote”",
    quote: "line the graph approaches but never reaches",
    issue: "Graphs can cross horizontal (and slant) asymptotes. A horizontal asymptote only describes end behavior.",
    correction:
      "An asymptote is a line the graph approaches as x or y grows without bound. A function's graph never touches a vertical asymptote, but it can cross a horizontal one: f(x) = x/(x² + 1) crosses y = 0 at x = 0.",
    severity: "error",
    lessonIds: ["u6-d6-graphing-rational", "u3-d7-graphing-logs"],
  },
  {
    id: "g-slant-degree",
    unitId: "u6",
    location: "Unit 6, Day 6 table, Horizontal asymptote row",
    quote: "Top bigger: none (slant)",
    issue: "A slant asymptote happens only when the top's degree is exactly one more than the bottom's. When it is two or more higher there is neither a horizontal nor a slant asymptote.",
    correction: "deg(top) < deg(bottom): y = 0. Equal: y = ratio of leading coefficients. Exactly one more: slant asymptote (divide to find it). Two or more more: no horizontal or slant asymptote; the ends behave like a polynomial. If the top divides evenly, as in (x² − 1)/(x − 1) = x + 1, the graph is that line with a hole, not an asymptote.",
    severity: "error",
    lessonIds: ["u6-d6-graphing-rational"],
  },
  {
    id: "g-x-intercept-cancel",
    unitId: "u6",
    location: "Unit 6, Day 6 table, x-intercept row",
    quote: "x-intercept: numerator = 0",
    issue: "Only zeros of the numerator that survive cancelling are x-intercepts. A numerator zero that cancels is a hole.",
    correction:
      "Simplify first; x-intercepts are zeros of the simplified numerator that are in the domain. In the guide's own example (x² − 1)/(x − 1), x = 1 makes the numerator 0 but is a hole at (1, 2); only x = −1 is an x-intercept.",
    severity: "missing-qualification",
    lessonIds: ["u6-d6-graphing-rational"],
  },
  {
    id: "g-hole-completely",
    unitId: "u6",
    location: "Vocabulary glossary “Hole”; Rule flashcard “Hole in a rational graph”",
    quote: "point missing from a graph because a factor canceled",
    issue: "A factor must cancel completely. If it still appears in the denominator after cancelling, the graph has a vertical asymptote there, not a hole. (The Day 6 table correctly says “canceled completely”.)",
    correction:
      "Compare multiplicities: (x − a) gives a hole only if it appears in the numerator at least as many times as in the denominator. Example: (x − 1)/(x − 1)² simplifies to 1/(x − 1), so x = 1 is a vertical asymptote.",
    severity: "missing-qualification",
    lessonIds: ["u6-d6-graphing-rational"],
  },
  {
    id: "g-abs-zero-case",
    unitId: "u1",
    location: "Unit 1, Days 7–8 rules",
    quote: "|A| = k (k > 0): A = k or A = -k. If k < 0, no solution.",
    issue: "The k = 0 case is missing. The inequality templates still give the right answers if applied literally, but the guide does not say what k ≤ 0 means.",
    correction: "|A| = 0 has one solution (A = 0). |A| < k has no solution when k ≤ 0; |A| ≤ 0 means A = 0. |A| > k is true for all real numbers when k < 0 (and for every A ≠ 0 when k = 0); |A| ≥ k is all reals when k ≤ 0. Always isolate the absolute value first.",
    severity: "missing-qualification",
    lessonIds: ["u1-d7-abs-value-equations-graphs", "u1-d8-abs-value-inequalities"],
  },
  {
    id: "g-dilations",
    unitId: "u1",
    location: "Unit 1, Day 4 transformations table",
    quote: "a·f(x): vertical stretch by a — f(bx): horizontal shrink by 1/b",
    issue: "Whether it is a stretch or a shrink depends on the size of a and b, and negative values also reflect.",
    correction:
      "a·f(x): stretch if |a| > 1, shrink if 0 < |a| < 1, and a < 0 also reflects over the x-axis. f(bx): horizontal scale factor 1/|b| — a shrink if |b| > 1, a stretch if 0 < |b| < 1 — and b < 0 also reflects over the y-axis.",
    severity: "missing-qualification",
    lessonIds: ["u1-d4-transformations"],
  },
  {
    id: "g-inverse-both-ways",
    unitId: "u1",
    location: "Unit 1, Days 5–6 “Check”",
    quote: "Check: f(f⁻¹(x)) = x.",
    issue: "Both compositions should be checked. With a restricted domain one can hold while the other fails. (The guide's Skills section does check both ways.)",
    correction:
      "Check f(f⁻¹(x)) = x and f⁻¹(f(x)) = x on the right domains. Example: f(x) = x² and g(x) = √x give f(g(x)) = x for x ≥ 0 but g(f(x)) = |x|, so they are inverses only when f is restricted to x ≥ 0.",
    severity: "missing-qualification",
    lessonIds: ["u1-d6-inverses-algebraic", "u1-d5-graphing-inverses"],
  },
  {
    id: "g-conjugate-hypothesis",
    unitId: "u2",
    location: "Unit 2, Days 4–6",
    quote: "Complex zeros come in pairs… Irrational zeros come in pairs too",
    issue: "These pairing rules need a hypothesis about the coefficients.",
    correction:
      "Complex zeros come in conjugate pairs when the polynomial has real coefficients. Zeros a ± √b come in pairs when the coefficients are rational. Without those conditions there is no pairing — for example, x − (3 + 2i) has the single zero 3 + 2i.",
    severity: "missing-qualification",
    lessonIds: ["u2-d5-building-polynomials", "u2-d8-finding-zeroes"],
  },
  {
    id: "g-rrt-hypothesis",
    unitId: "u2",
    location: "Unit 2, Day 8 step 1; Formula sheet “Rational Root Theorem”",
    quote: "possible rational zeros = ±(factors of the constant) ÷ (factors of the leading coefficient)",
    issue: "The theorem needs integer coefficients (clear fractions first) and a nonzero constant term; the guide states neither.",
    correction: "Clear fractions so all coefficients are integers, and if the constant is 0 factor out x first. Then list ±p/q in lowest terms (p from the constant, q from the leading coefficient). These are candidates for rational zeros; irrational and complex zeros are found afterwards from the quotient.",
    severity: "missing-qualification",
    lessonIds: ["u2-d8-finding-zeroes"],
  },
  {
    id: "g-log-conditions",
    unitId: "u3",
    location: "Unit 3, Log rules table and Expand example",
    quote: "log(ab) = log a + log b … log(x²y/z) = 2 log x + log y − log z",
    issue: "The rules hold only for positive inputs and a valid base, and the table's Inverse row b^(log_b x) = x needs x > 0. (The guide does already say a log's input must be positive when solving equations.)",
    correction: "Product and quotient rules need positive arguments and a base c > 0, c ≠ 1. log(x²) = 2 log x needs x > 0 (in general log(x²) = 2 log|x|). b^(log_b x) = x holds for x > 0. Check every solution in the original equation.",
    severity: "missing-qualification",
    lessonIds: ["u3-d2-solving-exp-log", "u3-d1-exp-log-inverses"],
  },
  {
    id: "g-pyramid-regular",
    unitId: "u4",
    location: "Unit 4, Days 2–4 table and pyramid example; glossary “Slant height”",
    quote: "Pyramid SA = B + ½Pl … The slant height uses half the base … Slant height: length along the side",
    issue: "B + ½Pl is for regular pyramids. “Half the base” works for a square base. A pyramid's slant height is the height of a face, not the length of an edge.",
    correction:
      "Slant height depends on the solid. Right circular cone: l² = r² + h². Regular pyramid: l is the height of a triangular face (apex to the midpoint of a base edge), l² = h² + (apothem)²; for a square base the apothem is s/2. The lateral edge is longer than l.",
    severity: "missing-qualification",
    lessonIds: ["u4-d4-pyramids-cones"],
  },
  {
    id: "g-sinusoid-start",
    unitId: "u7",
    location: "Unit 7, Day 3 bullet",
    quote: "sin starts at the midline going up. cos starts at its maximum.",
    issue: "True only when a > 0 and b > 0 (and the cycle starts at x = h).",
    correction: "If a < 0, or b < 0 for sine, the graph is reflected: sine starts at the midline going down, and cosine with a < 0 starts at its minimum — exactly what the guide's own Ferris wheel model h(t) = −20cos(πt/2) + 25 does (it starts at the bottom).",
    severity: "missing-qualification",
    lessonIds: ["u7-d3-graphing-sine-cosine", "u7-ferris-wheel"],
  },
  {
    id: "g-tan-undefined",
    unitId: "u7",
    location: "Unit 7, Day 2",
    quote: "cos = x, sin = y, tan = y/x",
    issue: "tan θ = y/x does not exist when x = 0.",
    correction: "tan θ = sin θ/cos θ is not defined at 90°, 270° (π/2, 3π/2) and their coterminal angles, where the point is (0, ±1).",
    severity: "missing-qualification",
    lessonIds: ["u7-d2-unit-circle"],
  },
  {
    id: "g-trig-applications",
    unitId: "u7",
    location: "Unit 7, “Trig applications”",
    quote: "SOH-CAH-TOA: sin = opp/hyp…",
    issue: "On Mr. Gloade's site, Trig Applications is about modeling periodic situations with sine and cosine (Ferris wheels, daylength over a year, jump-rope height). Right-triangle trigonometry is not part of his materials.",
    correction:
      "The app keeps the teacher's lesson (sinusoidal models) and adds right-triangle trig as a clearly labeled supplemental review with its own practice.",
    severity: "alignment",
    lessonIds: ["u7-trig-applications"],
  },
  {
    id: "g-srs-definition",
    unitId: "u8",
    location: "Unit 8, Sampling methods table",
    quote: "Simple random — everyone has an equal chance",
    issue: "Equal individual chances are not enough: proportional stratified, cluster and systematic samples can also give everyone the same chance.",
    correction:
      "A simple random sample of size n is one where every possible group of n individuals is equally likely to be the sample. Systematic sampling should start from a random point.",
    severity: "ambiguity",
    lessonIds: ["u8-d1-data-collection-sampling"],
  },
  {
    id: "g-moe-conditions",
    unitId: "u8",
    location: "Unit 8, Margin of error; Rule flashcard and Formula sheet “Rough margin of error”",
    quote: "Rough rule for a proportion: margin ≈ 1/√n … Population size barely matters.",
    issue: "The rule has conditions and a meaning that the guide doesn't state.",
    correction: "1/√n approximates the 95% margin of error for a proportion (it is the p = 0.5 case of 2√(p̂(1 − p̂)/n), so it is conservative when p̂ is far from 0.5). It assumes a random sample, independent observations (population at least about 10 times the sample — that is why population size barely matters), and a large enough sample (about 10 or more successes and failures). It measures random sampling error only — it says nothing about bias.",
    severity: "missing-qualification",
    lessonIds: ["u8-d2-margin-of-error"],
  },
  {
    id: "g-ci-interpretation",
    unitId: "u8",
    location: "Unit 8, Margin of error",
    quote: "60% ± 4% means likely 56% to 64%.",
    issue: "The guide's wording matches Mr. Gloade's (“the true percent likely lies in…”). It is fine for class; it just leaves out the confidence level and the bias caveat.",
    correction: "Optional sharpening: “We are about 95% confident that the true population proportion is between 56% and 64%.” A biased sampling method can miss the truth no matter how small the margin is.",
    severity: "ambiguity",
    lessonIds: ["u8-d2-margin-of-error"],
  },
  {
    id: "g-systems-method",
    unitId: "u1",
    location: "Unit 1, Day 10",
    quote: "Substitution… Elimination… Line and parabola…",
    issue: "Mr. Gloade's Day 10 notes solve systems by graphing; substitution and elimination are not in his materials.",
    correction: "The app teaches graphing (as in class) and substitution and elimination as labeled supplemental sections with their own practice.",
    severity: "alignment",
    lessonIds: ["u1-d10-systems-of-equations"],
  },
  {
    id: "g-restrictions-in-examples",
    unitId: "u6",
    location: "Unit 6, Day 1 multiply example; Day 2 add and subtract examples; Day 6 practice answer 2",
    quote: "x/(x + 2) · (x² − 4)/x² = (x − 2)/x",
    issue: "The examples drop the restrictions that the guide's own step 3 asks for.",
    correction: "x/(x + 2) · (x² − 4)/x² = (x − 2)/x with x ≠ 0, −2. In the subtract example x ≠ −3, and in the add example 1/x + 2/(x + 1) = (3x + 1)/(x(x + 1)), x ≠ 0, −1. Restrictions come from every original denominator, including ones that cancel.",
    severity: "missing-qualification",
    lessonIds: ["u6-d1-simplify-multiply-divide", "u6-d2-add-subtract"],
  },
  {
    id: "g-exponent-conditions",
    unitId: "all",
    location: "Skills You Need All Year, exponent and radical rules",
    quote: "a⁰ = 1 … a^(m/n) = ⁿ√(aᵐ)",
    issue: "Several rules need conditions the guide does not state.",
    correction: "a⁰ = 1 for a ≠ 0 (0⁰ is left undefined), and a⁻ⁿ = 1/aⁿ and aᵐ/aⁿ = aᵐ⁻ⁿ also need a ≠ 0. a^(m/n) = ⁿ√(aᵐ) needs a ≥ 0 when n is even, with m/n in lowest terms.",
    severity: "missing-qualification",
    lessonIds: ["u3-d1-exp-log-inverses"],
  },
  {
    id: "g-model-table-spacing",
    unitId: "all",
    location: "Skills You Need All Year, “Picking the right model from a table”",
    quote: "constant difference — linear … constant ratio — exponential",
    issue: "The difference/ratio tests only work when the x-values are equally spaced.",
    correction: "Check that x increases by the same step first; otherwise compare slopes or ratios per unit of x.",
    severity: "missing-qualification",
    lessonIds: ["u3-d6-applications", "u1-d1-linear-review"],
  },
  {
    id: "g-final-scope",
    unitId: "all",
    location: "Unit map and Test Strategy",
    quote: "Final covers everything.",
    issue: "Mr. Gloade's Final Exam Review packet and Unit 1–7 mastery checks appear to have no Unit 8 items (inferred from the packet; not confirmed).",
    correction: "The app's final defaults to all 8 units, as the guide says, and notes the teacher's packet scope (Units 1–7) so you can switch. Confirm with Mr. Gloade whether Unit 8 is on the final.",
    severity: "alignment",
    lessonIds: [],
  },
  {
    id: "g-unit-map-days",
    unitId: "all",
    location: "Unit map",
    quote: "Unit 7 — about 4; Unit 8 — 5",
    issue: "The site lists 5 entries for Unit 7 (three days, the Ferris Wheel Investigation and Trig Applications) and 6 for Unit 8 (including the Data Analysis page and the Day 5 review).",
    correction: "The curriculum explorer follows the site's navigation exactly.",
    severity: "typo",
    lessonIds: [],
  },
  {
    id: "g-mixed-8",
    unitId: "u3",
    location: "20 Mixed Practice Problems, answer 8",
    quote: "8. / 4.",
    issue: "In the text copy of the guide, answer 8 is split into “8.” and “4.” on separate lines, most likely a formatting or extraction artifact rather than a mistake in your guide.",
    correction: "ln(e⁴) = 4.",
    severity: "typo",
    lessonIds: [],
  },
  {
    id: "g-zeros-nonreal",
    unitId: "u2",
    location: "Unit 2, Days 2–3 bullets",
    quote: "Zeros = x-intercepts.",
    issue: "Only real zeros are x-intercepts. Non-real (complex) zeros, which the guide discusses later, have no x-intercept.",
    correction: "Real zeros are x-intercepts; non-real zeros are not on the graph at all. A degree-n polynomial has n zeros counting multiplicity and complex ones.",
    severity: "missing-qualification",
    lessonIds: ["u2-d2-poly-features", "u2-d8-finding-zeroes"],
  },
  {
    id: "g-sphere-plane",
    unitId: "u4",
    location: "Unit 4, Day 6 cross-section table, Sphere",
    quote: "Sphere — any plane — circle",
    issue: "A plane tangent to the sphere meets it in a single point, and a plane that misses it gives nothing.",
    correction: "Any plane that cuts through a sphere gives a circle; the largest one, through the center, is a great circle.",
    severity: "missing-qualification",
    lessonIds: ["u4-d6-cross-sections"],
  },
  {
    id: "g-overlap-intervals",
    unitId: "u8",
    location: "Unit 8, Margin of error",
    quote: "If two intervals overlap, the groups may not truly differ.",
    issue: "Easy to misread: overlapping intervals do not prove there is no difference.",
    correction: "If the intervals overlap, the data do not clearly show a difference. Intervals that do not overlap are strong evidence of a difference.",
    severity: "ambiguity",
    lessonIds: ["u8-d2-margin-of-error"],
  },
  {
    id: "g-moe-class-method",
    unitId: "u8",
    location: "Unit 8, Margin of error; flashcard and Formula sheet",
    quote: "margin ≈ 1/√n",
    issue: "Mr. Gloade's Unit 8 notes write the margin of error as 2 × SD (mean ± 2 SD, from simulated sample proportions). The 1/√n shortcut is not in his materials.",
    correction: "Use the class method for class work: margin of error = 2 × SD of the simulated results, interval = mean ± margin. Treat 1/√n as an optional shortcut.",
    severity: "alignment",
    lessonIds: ["u8-d2-margin-of-error"],
  },
  {
    id: "g-log-rules-alignment",
    unitId: "u3",
    location: "Unit 3, Log rules table",
    quote: "log(ab) = log a + log b",
    issue: "Mr. Gloade's Unit 3 notes use the power rule and solving; the product and quotient rules are extra in this course.",
    correction: "Learn the power rule first; the product and quotient rules are supplemental (and need positive arguments).",
    severity: "alignment",
    lessonIds: ["u3-d2-solving-exp-log"],
  },
  {
    id: "g-y-intercept-domain",
    unitId: "u6",
    location: "Unit 6, Day 6 table, y-intercept row",
    quote: "y-intercept: plug in x = 0",
    issue: "This fails when x = 0 is not in the domain: a vertical asymptote at x = 0 (as in 1/x) or a hole at x = 0.",
    correction: "Plug in x = 0 only if 0 is in the domain. If x = 0 is a vertical asymptote there is no y-intercept; if it is a hole, the simplified function gives the hole's coordinates instead.",
    severity: "missing-qualification",
    lessonIds: ["u6-d6-graphing-rational"],
  },
  {
    id: "g-radian-definition",
    unitId: "u7",
    location: "Vocabulary glossary, “Radian”",
    quote: "angle measure where π = 180°",
    issue: "Loose: it is π radians = 180°, and the definition never says what a radian is.",
    correction: "A radian is the measure of a central angle whose arc length equals the radius; π radians = 180°.",
    severity: "ambiguity",
    lessonIds: ["u7-d1-arc-measure-length-sector-area"],
  },
  {
    id: "g-ferris-a-radius",
    unitId: "u7",
    location: "Unit 7, Ferris wheel investigation",
    quote: "a = radius",
    issue: "For a ride that starts at the bottom, a is negative, which conflicts with the guide's own model h(t) = −20cos(πt/2) + 25. Only |a| equals the radius.",
    correction: "|a| = radius. For a cosine model, a is negative when the ride starts at the bottom.",
    severity: "missing-qualification",
    lessonIds: ["u7-ferris-wheel"],
  },
  {
    id: "g-discriminant-wording",
    unitId: "all",
    location: "Skills toolkit, discriminant bullet",
    quote: "zero means 1 real solution … negative means 2 complex solutions",
    issue: "Loose wording: zero gives one repeated real solution, and negative gives two non-real complex conjugate solutions.",
    correction: "Discriminant zero: one repeated real solution. Negative: two non-real complex conjugate solutions.",
    severity: "ambiguity",
    lessonIds: ["u1-d2-quadratic-review"],
  },
];

/** Topics from the guide that the app added practice for (supplemental where not in the teacher's materials). */
export const GUIDE_ADDED_COVERAGE = [
  { topic: "Right-triangle trigonometry (SOH-CAH-TOA)", skillId: "f.right-triangle-trig", lessonId: "u7-trig-applications" },
  { topic: "Quadratic inequalities", skillId: "u1.quadratic-solve", lessonId: "u1-d2-quadratic-review" },
  { topic: "Function operations (f + g, fg, f/g)", skillId: "u1.composition", lessonId: "u1-d6-inverses-algebraic" },
  { topic: "Choosing a linear, quadratic or exponential model from a table", skillId: "u3.growth-decay", lessonId: "u3-d6-applications" },
  { topic: "Linear inequalities (flip when multiplying or dividing by a negative)", skillId: "f.solve-linear", lessonId: "u1-d8-abs-value-inequalities" },
] as const;
