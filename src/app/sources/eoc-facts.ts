/**
 * Official NC Math 3 EOC and standards facts, copied from research/nc-standards-and-eoc.md
 * (research date 2026-11-29). "verified" means it was read in an NCDPI document; "likely"
 * means a secondary source or a sample report that was not independently confirmed.
 */

export type FactStatus = "verified" | "likely";

export interface EocFact {
  status: FactStatus;
  text: string;
  url: string;
}

export interface StandardRow {
  code: string;
  domain: string;
  summary: string;
  /** Units where this standard is addressed (our mapping, not NCDPI's). */
  units: string[];
}

export const SPEC_URL = "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open";
export const RELEASED_FORM_URL = "https://www.dpi.nc.gov/index%2Ephp/documents/accountability/testing/eoc/eoc-nc-math-3-released-form/open";

export const EOC_FACTS: EocFact[] = [
  { status: "verified", text: "NC Math 3 EOC has 50 operational items + 10 embedded field-test items = 60 total; field-test items do not count toward score.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Specification document is dated April 2026 (NCDPI Office of Accountability and Testing, Test Development); first operational admin of Edition 5 tests was 2018-19; assesses NCSCOS Mathematics adopted June 2016.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "NC Math 3 test includes ONLY calculator-active items (50 of 50); NC Math 1 by contrast has 15 inactive + 35 active.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Students in NC Math 1 and NC Math 3 must be provided a graphing calculator; the online test has an online graphing calculator option. Spec points to the separate 'NC Testing Program Calculator Requirements Assessment Brief' for allowed models - that brief was NOT retrieved.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Item types: four-response-option multiple choice, gridded response/numeric entry, and technology-enhanced items; every item is worth 1 point.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Timing: NCDPI estimates ~3 hours (180 min) for most students; maximum allowed is 4 hours (240 min) except for documented accommodations (e.g., Scheduled Extended Time).", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Domain weights: Number & Quantity and Algebra 32-36%, Functions 32-36%, Geometry 20-24%, Statistics & Probability 8-12%.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "DOK distribution: DOK1 20-30%, DOK2 60-65%, DOK3 8-12%.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Test is online (NCTest) and required online; paper form only for students with disabilities needing paper mode. Graph paper, scratch paper and writing utensil must be provided on request. English only.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Test must be given in last 5 days (4x4/semester/summer) or last 10 days (yearlong) of instruction; EOC counts as at least 20% of final course grade (State Board policy TEST-003).", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Released NC Math 3 form (published August 2026 per cover) has 50 items: 33 MC, 13 gridded response, 2 multiselect, 1 drag-and-drop, 1 targeted drop; DOK 11 / 31 / 4 for DOK1/2/3 (my tally of the answer table; released form is one form and may not mirror full spec). Domain tally: Algebra 17, Functions 18, Geometry 11, Stats 4.", url: "https://www.dpi.nc.gov/index%2Ephp/documents/accountability/testing/eoc/eoc-nc-math-3-released-form/open" },
  { status: "verified", text: "Gridded-response rule on released form: only digits 0-9, '.', '-', '/' allowed; mixed numbers entered with a space after the whole number.", url: "https://www.dpi.nc.gov/index%2Ephp/documents/accountability/testing/eoc/eoc-nc-math-3-released-form/open" },
  { status: "likely", text: "Achievement levels reported: Not Proficient, Level 3, Level 4, Level 5 (Level 3 = on grade level; 4 and 5 = on track for career-and-college readiness). Scale score ranges on NCDPI sample ISR (2020-21 norms): Not Proficient <550; L3 550-555; L4 556-562; L5 563-575. This is a SAMPLE report PDF; current-year cut ranges not independently confirmed.", url: "https://www.dpi.nc.gov/eoc-nc-math-3-individual-student-report-sample/download" },
  { status: "verified", text: "ALDs for Edition 5 EOC math adopted by State Board August 2019 (per spec); the ALD document itself was not retrievable (page 404'd).", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "The spec says some standards are not directly assessed (cannot be assessed by MC/gridded/TE in limited time, or covered by a more inclusive standard). Which ones is not listed in the spec.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "verified", text: "Per-standard or per-cluster percentage weights: NOT published in the spec; only domain-level ranges.", url: "https://www.dpi.nc.gov/documents/accountability/testing/eoc/eoc-nc-math-1-and-nc-math-3-test-specifications/open" },
  { status: "likely", text: "Standards list below: codes confirmed partly via released-form answer table (A-SSE.1a/2/3, A-APR.2/3/6/7a, A-CED.1/2, A-REI.2/11, F-IF.2/4/7, F-BF.1a/3/4c, F-LE.3/4, F-TF.1, G-C.2/5, G-CO.14, G-GPE.1, G-GMD.3, G-MG.1, S-IC.1/3/5); full code list and paraphrased descriptions come from a third-party page (not NCDPI) and are marked likely; the official DPI standards/unpacking PDF URLs returned 404 or couldn't be fetched.", url: "https://goblins.com/standards/math/north-carolina/nc-m3/print" },
];

/** Domain weights from the test specification (percent of operational items). */
export const DOMAIN_WEIGHTS: { domain: string; range: string }[] = [
  { domain: "Number and Quantity and Algebra", range: "32\u201336%" },
  { domain: "Functions", range: "32\u201336%" },
  { domain: "Geometry", range: "20\u201324%" },
  { domain: "Statistics and Probability", range: "8\u201312%" },
];

export const CALCULATOR_NOTE =
  "All 50 operational NC Math 3 items are calculator active (no calculator-inactive section). A graphing calculator must be provided, and the online test has a built-in online graphing calculator. Which physical calculator models are allowed was not verified.";

/** Standards (descriptions paraphrased from a third-party list, not NCDPI text). */
export const STANDARDS: StandardRow[] = [
  { code: "NC.M3.A-APR.2", domain: "Algebra", summary: "Apply the Remainder Theorem", units: ["u2"] },
  { code: "NC.M3.A-APR.3", domain: "Algebra", summary: "Connect polynomial factors, solutions of polynomial equations, and zeros", units: ["u2"] },
  { code: "NC.M3.A-APR.6", domain: "Algebra", summary: "Rewrite simple rational expressions in equivalent forms", units: ["u6"] },
  { code: "NC.M3.A-APR.7", domain: "Algebra", summary: "Compare rational expression arithmetic to rational number arithmetic", units: ["u6"] },
  { code: "NC.M3.A-APR.7a", domain: "Algebra", summary: "Add and subtract rational expressions with linear denominators", units: ["u6"] },
  { code: "NC.M3.A-APR.7b", domain: "Algebra", summary: "Multiply and divide rational expressions", units: ["u6"] },
  { code: "NC.M3.A-CED.1", domain: "Algebra", summary: "Create one-variable equations/inequalities (absolute value, polynomial, exponential, rational)", units: ["u1", "u2", "u3", "u6"] },
  { code: "NC.M3.A-CED.2", domain: "Algebra", summary: "Create and graph two-variable equations for these relationship types", units: ["u1", "u2", "u3", "u6"] },
  { code: "NC.M3.A-CED.3", domain: "Algebra", summary: "Create systems of equations or inequalities to model situations", units: ["u1"] },
  { code: "NC.M3.A-REI.1", domain: "Algebra", summary: "Justify solution methods and explain solving steps", units: ["u1", "u2", "u3", "u6"] },
  { code: "NC.M3.A-REI.2", domain: "Algebra", summary: "Solve and interpret rational equations from context, including extraneous solutions", units: ["u6"] },
  { code: "NC.M3.A-REI.11", domain: "Algebra", summary: "Relate intersections of graphs to solutions of f(x)=g(x); approximate them", units: ["u1", "u2", "u3", "u6"] },
  { code: "NC.M3.A-SSE.1", domain: "Algebra", summary: "Interpret expressions in terms of their context", units: ["u2", "u3", "u6"] },
  { code: "NC.M3.A-SSE.1a", domain: "Algebra", summary: "Identify and interpret parts of piecewise, absolute value, polynomial, exponential, rational expressions", units: ["u1", "u2", "u3", "u6"] },
  { code: "NC.M3.A-SSE.1b", domain: "Algebra", summary: "Interpret expressions by treating parts as single entities", units: ["u2", "u3"] },
  { code: "NC.M3.A-SSE.2", domain: "Algebra", summary: "Use expression structure to write equivalent expressions", units: ["u2", "u6"] },
  { code: "NC.M3.A-SSE.3c", domain: "Algebra", summary: "Rewrite exponential expressions to reveal rates over different intervals", units: ["u3"] },
  { code: "NC.M3.F-BF.1", domain: "Functions", summary: "Write a function describing a relationship between two quantities", units: ["u1", "u2", "u3"] },
  { code: "NC.M3.F-BF.1a", domain: "Functions", summary: "Build polynomial and exponential functions from graphs, descriptions, ordered pairs", units: ["u2", "u3"] },
  { code: "NC.M3.F-BF.1b", domain: "Functions", summary: "Combine standard function types using arithmetic operations (and composition)", units: ["u1"] },
  { code: "NC.M3.F-BF.3", domain: "Functions", summary: "Explain how transformations affect graphs and tables, incl. f(kx)", units: ["u1"] },
  { code: "NC.M3.F-BF.4", domain: "Functions", summary: "Find an inverse function", units: ["u1"] },
  { code: "NC.M3.F-BF.4a", domain: "Functions", summary: "Understand inverse relationships: exponential/logarithmic, quadratic/square root, linear", units: ["u1", "u3"] },
  { code: "NC.M3.F-BF.4b", domain: "Functions", summary: "Determine whether an inverse function exists", units: ["u1"] },
  { code: "NC.M3.F-BF.4c", domain: "Functions", summary: "Represent and use inverses of linear, quadratic, exponential functions", units: ["u1", "u3"] },
  { code: "NC.M3.F-IF.1", domain: "Functions", summary: "Treat trigonometric ratios as functions of angle measure", units: ["u7"] },
  { code: "NC.M3.F-IF.2", domain: "Functions", summary: "Evaluate piecewise functions; interpret function notation in context", units: ["u1"] },
  { code: "NC.M3.F-IF.4", domain: "Functions", summary: "Interpret key features of graphs, tables, descriptions incl. periodicity, discontinuities", units: ["u1", "u2", "u3", "u6", "u7"] },
  { code: "NC.M3.F-IF.7", domain: "Functions", summary: "Analyze key features of piecewise, absolute value, polynomial, exponential, rational, sine/cosine functions in multiple representations", units: ["u1", "u2", "u3", "u6", "u7"] },
  { code: "NC.M3.F-IF.9", domain: "Functions", summary: "Compare key features of two functions in different representations", units: ["u1", "u2", "u3", "u6"] },
  { code: "NC.M3.F-LE.3", domain: "Functions", summary: "Compare end behavior: exponential growth eventually exceeds polynomial growth", units: ["u3"] },
  { code: "NC.M3.F-LE.4", domain: "Functions", summary: "Use logarithms to solve equations of form ab^(ct)=d", units: ["u3"] },
  { code: "NC.M3.F-TF.1", domain: "Functions", summary: "Understand radian measure (1a arc/radius ratio, 1b dimensionless, 1c domain of trig functions)", units: ["u7"] },
  { code: "NC.M3.F-TF.1a", domain: "Functions", summary: "Radian measure as ratio of arc length to radius", units: ["u7"] },
  { code: "NC.M3.F-TF.1b", domain: "Functions", summary: "Radian measure as a dimensionless real number", units: ["u7"] },
  { code: "NC.M3.F-TF.1c", domain: "Functions", summary: "The domain of trigonometric functions", units: ["u7"] },
  { code: "NC.M3.F-TF.2", domain: "Functions", summary: "Use tables, graphs, technology to represent sine and cosine", units: ["u7"] },
  { code: "NC.M3.F-TF.2a", domain: "Functions", summary: "Sine as y-coordinate on the unit circle", units: ["u7"] },
  { code: "NC.M3.F-TF.2b", domain: "Functions", summary: "Cosine as x-coordinate on the unit circle", units: ["u7"] },
  { code: "NC.M3.F-TF.5", domain: "Functions", summary: "Investigate parameters of y=a sin(bx)+h to model periodic phenomena", units: ["u7"] },
  { code: "NC.M3.G-C.2", domain: "Geometry", summary: "Apply circle theorems", units: ["u5"] },
  { code: "NC.M3.G-C.2a", domain: "Geometry", summary: "Theorems on central, inscribed, circumscribed angles", units: ["u5"] },
  { code: "NC.M3.G-C.2b", domain: "Geometry", summary: "Theorems on radii, diameters, secants, tangents, chords", units: ["u5"] },
  { code: "NC.M3.G-C.5", domain: "Geometry", summary: "Arc length proportional to radius; radian measure; arc lengths and sector areas", units: ["u4", "u7"] },
  { code: "NC.M3.G-CO.10", domain: "Geometry", summary: "Verify experimentally properties of triangle centers (centroid, incenter, circumcenter)", units: ["u5"] },
  { code: "NC.M3.G-CO.11", domain: "Geometry", summary: "Prove parallelogram theorems", units: ["u5"] },
  { code: "NC.M3.G-CO.11a", domain: "Geometry", summary: "Opposite sides of a parallelogram are congruent", units: ["u5"] },
  { code: "NC.M3.G-CO.11b", domain: "Geometry", summary: "Opposite angles of a parallelogram are congruent", units: ["u5"] },
  { code: "NC.M3.G-CO.11c", domain: "Geometry", summary: "Diagonals of a parallelogram bisect each other", units: ["u5"] },
  { code: "NC.M3.G-CO.11d", domain: "Geometry", summary: "Congruent diagonals in a parallelogram make it a rectangle", units: ["u5"] },
  { code: "NC.M3.G-CO.14", domain: "Geometry", summary: "Apply properties of 2D figures to prove theorems and solve problems", units: ["u5"] },
  { code: "NC.M3.G-GMD.3", domain: "Geometry", summary: "Use volume formulas for prisms, cylinders, pyramids, cones, spheres", units: ["u4"] },
  { code: "NC.M3.G-GMD.4", domain: "Geometry", summary: "Identify cross-sections of solids and solids formed by rotation", units: ["u4"] },
  { code: "NC.M3.G-GPE.1", domain: "Geometry", summary: "Derive circle equations; complete the square to find center and radius", units: ["u5"] },
  { code: "NC.M3.G-MG.1", domain: "Geometry", summary: "Apply geometric concepts in modeling", units: ["u4"] },
  { code: "NC.M3.G-MG.1a", domain: "Geometry", summary: "Use geometric and algebraic concepts to solve modeling problems", units: ["u4"] },
  { code: "NC.M3.G-MG.1b", domain: "Geometry", summary: "Use shapes and properties to model real objects", units: ["u4"] },
  { code: "NC.M3.G-MG.1c", domain: "Geometry", summary: "Use geometric formulas and algebraic functions to model relationships", units: ["u4"] },
  { code: "NC.M3.G-MG.1d", domain: "Geometry", summary: "Apply density concepts based on area and volume", units: ["u4"] },
  { code: "NC.M3.G-MG.1e", domain: "Geometry", summary: "Apply geometric concepts to design and optimization problems", units: ["u4"] },
  { code: "NC.M3.N-CN.9", domain: "Number and Quantity", summary: "Use the Fundamental Theorem of Algebra to determine number and types of polynomial solutions", units: ["u2"] },
  { code: "NC.M3.S-IC.1", domain: "Statistics and Probability", summary: "Understand inference about a population from a random sample", units: ["u8"] },
  { code: "NC.M3.S-IC.3", domain: "Statistics and Probability", summary: "Distinguish sample surveys, experiments, observational studies; role of randomization", units: ["u8"] },
  { code: "NC.M3.S-IC.4", domain: "Statistics and Probability", summary: "Use simulation to estimate population parameters and margins of error", units: ["u8"] },
  { code: "NC.M3.S-IC.5", domain: "Statistics and Probability", summary: "Use simulation to decide if differences between samples are real", units: ["u8"] },
  { code: "NC.M3.S-IC.6", domain: "Statistics and Probability", summary: "Evaluate data reports by source, study design, graphical display", units: ["u8"] },
];

export const STANDARDS_SOURCE_URL = "https://goblins.com/standards/math/north-carolina/nc-m3/print";

export const NOT_VERIFIED: string[] = [
  "Allowed calculator models",
  "Current-year achievement-level cut scores",
  "Official verbatim standard text",
  "Per-standard weights (the specification publishes domain-level ranges only)",
  "Which standards are not directly assessed",
  "Achievement level descriptor text",
];
