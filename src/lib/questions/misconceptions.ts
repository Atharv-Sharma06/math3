/**
 * Misconception taxonomy. Wrong answers are tagged with one of these ids
 * (via distractors or wrong multiple-choice options). The mastery engine
 * aggregates them across skills so it can say WHY a student is struggling and
 * recommend targeted foundation practice instead of repeating a whole unit.
 */

export const MISCONCEPTIONS = {
  "sign-error": {
    label: "Sign errors",
    description: "Dropping or flipping a negative sign, especially when subtracting or distributing a negative.",
    remediation: ["f.integer-signs", "f.distribute-combine"],
    tip: "Rewrite subtraction as adding the opposite, and distribute the negative to EVERY term inside the parentheses.",
  },
  distribution: {
    label: "Distributing / expanding",
    description: "Multiplying only the first term, or squaring a binomial as a² + b².",
    remediation: ["f.distribute-combine", "u2.poly-operations"],
    tip: "(a + b)² = a² + 2ab + b². Every term in the first factor multiplies every term in the second.",
  },
  "order-of-operations": {
    label: "Order of operations",
    description: "Evaluating in the wrong order, e.g. -3² treated as 9.",
    remediation: ["f.integer-signs"],
    tip: "Exponents act before the negative sign unless parentheses say otherwise: -3² = -9 but (-3)² = 9.",
  },
  "fraction-arithmetic": {
    label: "Fraction arithmetic",
    description: "Adding numerators and denominators, or cancelling terms instead of factors.",
    remediation: ["f.fractions"],
    tip: "Only cancel common FACTORS, never terms joined by + or −.",
  },
  "exponent-rules": {
    label: "Exponent rules",
    description: "Multiplying exponents when they should be added (or vice versa), negative exponents.",
    remediation: ["f.exponent-rules"],
    tip: "Same base multiplied → add exponents; power of a power → multiply exponents.",
  },
  "log-rules": {
    label: "Logarithm properties",
    description: "Treating log(a + b) as log a + log b, or mixing up the product/quotient/power rules.",
    remediation: ["u3.log-properties", "u3.exp-log-convert"],
    tip: "log(ab) = log a + log b, but there is NO rule for log(a + b).",
  },
  "inverse-procedure": {
    label: "Inverse functions",
    description: "Forgetting to swap x and y, confusing f⁻¹(x) with 1/f(x), or undoing steps in the wrong order.",
    remediation: ["u1.inverse-algebraic", "f.solve-linear"],
    tip: "Swap x and y, then solve for y by undoing operations in REVERSE order.",
  },
  "transformation-direction": {
    label: "Transformation direction",
    description: "Shifting the wrong way for f(x − h), or confusing horizontal and vertical changes.",
    remediation: ["u1.transformations"],
    tip: "Changes INSIDE the function act on x and go the opposite way: f(x − 3) moves RIGHT 3.",
  },
  "domain-restriction": {
    label: "Domain restrictions",
    description: "Ignoring values that make a denominator zero, a log argument ≤ 0, or a square root negative.",
    remediation: ["u1.domain-range", "u6.rational-domain"],
    tip: "Before simplifying, list what x cannot be: denominators ≠ 0, log arguments > 0, even-root radicands ≥ 0.",
  },
  "extraneous-solution": {
    label: "Extraneous solutions",
    description: "Keeping a solution that makes the original equation undefined or false.",
    remediation: ["u6.extraneous-rational", "u3.solve-log"],
    tip: "Always check answers in the ORIGINAL equation, especially for rational, log, absolute value and radical equations.",
  },
  "missed-solution": {
    label: "Missing solutions",
    description: "Finding only one case: forgetting ± when taking a square root or the negative case of |x|.",
    remediation: ["u1.abs-equations", "u1.quadratic-solve"],
    tip: "√ both sides gives ±. |A| = b means A = b OR A = −b.",
  },
  "inequality-direction": {
    label: "Inequality direction",
    description: "Not flipping the sign when multiplying/dividing by a negative, or mixing up AND/OR cases.",
    remediation: ["u1.abs-inequalities", "f.solve-linear"],
    tip: "|A| < b → AND (between); |A| > b → OR (outside). Flip the inequality when you divide by a negative.",
  },
  "interval-notation": {
    label: "Interval notation",
    description: "Using brackets with infinity, or the wrong bracket for included/excluded endpoints.",
    remediation: ["u1.interval-notation"],
    tip: "[ ] = included (≤, ≥), ( ) = excluded (<, >). Infinity always gets a parenthesis.",
  },
  "formula-confusion": {
    label: "Choosing the formula",
    description: "Using the wrong formula, e.g. lateral vs total surface area, or volume of a cylinder for a cone.",
    remediation: ["u4.prism-cylinder", "u4.pyramid-cone"],
    tip: "Pointed solids (cones, pyramids) have the ⅓. Surface area = lateral area + base(s).",
  },
  "radius-diameter": {
    label: "Radius vs diameter",
    description: "Using the diameter where the radius belongs (or vice versa).",
    remediation: ["u4.circle-measures"],
    tip: "Most formulas use the radius: r = d ÷ 2.",
  },
  "slant-vs-height": {
    label: "Slant height vs height",
    description: "Using the slant height in a volume formula, or the height in a lateral-area formula.",
    remediation: ["u4.slant-height"],
    tip: "Volume uses the perpendicular height h; lateral area uses the slant height l. They form a right triangle with r (or half the base).",
  },
  "completing-square": {
    label: "Completing the square",
    description: "Forgetting to add the same amount to both sides, or halving/squaring incorrectly.",
    remediation: ["u4.circle-complete-square", "u1.quadratic-features"],
    tip: "Take half the x-coefficient, square it, and add it to BOTH sides.",
  },
  "angle-relationships": {
    label: "Circle angle relationships",
    description: "Mixing up central (= arc) and inscribed (= ½ arc) angles, or sums vs differences of arcs.",
    remediation: ["u5.central-inscribed-angles", "u5.angles-in-circles"],
    tip: "Vertex ON the circle → ½ arc. Inside → ½ (sum). Outside → ½ (difference).",
  },
  "concurrency-confusion": {
    label: "Points of concurrency",
    description: "Mixing up which segments meet at the circumcenter, incenter, centroid and orthocenter.",
    remediation: ["u5.concurrency-identify"],
    tip: "Perpendicular bisectors → circumcenter; angle bisectors → incenter; medians → centroid; altitudes → orthocenter.",
  },
  "asymptote-hole": {
    label: "Holes vs asymptotes",
    description: "Calling every zero of the denominator an asymptote, or misreading horizontal asymptotes.",
    remediation: ["u6.holes-va", "u6.horizontal-asymptotes"],
    tip: "Factor and cancel first. A factor that cancels completely gives a hole; one left in the denominator gives a vertical asymptote.",
  },
  "multiplicity-behavior": {
    label: "Multiplicity",
    description: "Misreading whether a graph crosses or touches at a zero.",
    remediation: ["u2.zeros-multiplicity"],
    tip: "Odd multiplicity → crosses; even multiplicity → touches and turns.",
  },
  "end-behavior": {
    label: "End behavior",
    description: "Ignoring the leading coefficient's sign or the degree's parity.",
    remediation: ["u2.end-behavior"],
    tip: "Even degree: both ends match. Odd degree: ends opposite. Negative leading coefficient flips the picture.",
  },
  "degree-radian": {
    label: "Degrees vs radians",
    description: "Using the wrong conversion factor or the wrong calculator mode.",
    remediation: ["u7.deg-rad"],
    tip: "Multiply by π/180 to get radians, by 180/π to get degrees. Arc length s = rθ needs θ in radians.",
  },
  "quadrant-sign": {
    label: "Quadrant signs",
    description: "Wrong sign for sine, cosine or tangent in a given quadrant.",
    remediation: ["u7.quadrant-signs", "u7.reference-angles"],
    tip: "On the unit circle, cos = x-coordinate and sin = y-coordinate. Read the signs off the quadrant.",
  },
  "trig-values": {
    label: "Exact trig values",
    description: "Swapping sin and cos values for 30° and 60°, or mixing up √3/2 with 1/2.",
    remediation: ["u7.unit-circle-values"],
    tip: "At 30° the point is (√3/2, 1/2): cos is the long leg, sin is the short leg.",
  },
  "period-frequency": {
    label: "Period vs frequency",
    description: "Using b as the period instead of 2π/|b|.",
    remediation: ["u7.sinusoid-features"],
    tip: "Period = 2π / |b|. A larger b squeezes the graph and makes the period SHORTER.",
  },
  "amplitude-midline": {
    label: "Amplitude & midline",
    description: "Using max − min as the amplitude, or forgetting the vertical shift.",
    remediation: ["u7.sinusoid-features"],
    tip: "Amplitude = (max − min)/2. Midline y = (max + min)/2.",
  },
  "sampling-method": {
    label: "Sampling methods",
    description: "Confusing stratified (sample from every group) with cluster (sample whole groups).",
    remediation: ["u8.sampling-methods"],
    tip: "Stratified: split into groups, randomly sample FROM EACH. Cluster: randomly choose SOME groups, take everyone in them.",
  },
  "bias-type": {
    label: "Bias",
    description: "Not recognizing how a sampling or survey method produces a non-representative sample.",
    remediation: ["u8.bias"],
    tip: "Ask: who is more likely to be included, and how might they differ from the population?",
  },
  "causation-claim": {
    label: "Causation claims",
    description: "Concluding cause and effect from an observational study or a correlation.",
    remediation: ["u8.correlation-causation", "u8.study-types"],
    tip: "Only a randomized experiment can support a cause-and-effect conclusion.",
  },
  "margin-of-error": {
    label: "Margin of error",
    description: "Thinking a bigger sample makes the margin of error larger, or misreading a confidence interval.",
    remediation: ["u8.margin-of-error", "u8.confidence-interval"],
    tip: "Margin of error ≈ 1/√n: quadrupling the sample size halves it. It says nothing about bias.",
  },
  rounding: {
    label: "Rounding",
    description: "Rounding too early or to the wrong place.",
    remediation: [],
    tip: "Keep full precision until the final step, then round as instructed.",
  },
  arithmetic: {
    label: "Arithmetic slip",
    description: "A computation error in an otherwise correct method.",
    remediation: ["f.integer-signs", "f.fractions"],
    tip: "Re-check each computation; estimate the answer to catch slips.",
  },
  "factoring-error": {
    label: "Factoring",
    description: "Choosing factors with the wrong signs or missing a GCF / special pattern.",
    remediation: ["f.factoring-basics", "u2.special-factoring"],
    tip: "Always factor out the GCF first, then check your factors by multiplying back.",
  },
  "concept-misread": {
    label: "Reading the question",
    description: "Answering a different question than the one asked (e.g. giving x when y was asked).",
    remediation: [],
    tip: "Underline what the question asks for before you start.",
  },
} as const satisfies Record<string, { label: string; description: string; remediation: readonly string[]; tip: string }>;

export type MisconceptionId = keyof typeof MISCONCEPTIONS;

export const MISCONCEPTION_IDS = Object.keys(MISCONCEPTIONS) as MisconceptionId[];

export function misconceptionInfo(id: MisconceptionId) {
  return MISCONCEPTIONS[id];
}
