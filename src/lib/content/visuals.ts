/**
 * Registry of interactive visual components that lessons and the Math Lab can
 * embed. The props documented here are the contract between content authors
 * and the visualization components (src/components/viz/interactive/*).
 * Every component must work with NO props (sensible defaults).
 */

export const VISUALS = {
  /* Functions & algebra (Unit 1) */
  "graphing-calculator": { title: "Function graphing calculator", file: "graphing-calculator", lab: true, props: "{ initial?: string[] } — plain-math expressions in x" },
  "transformation-explorer": { title: "Function transformation explorer", file: "transformation-explorer", lab: true, props: "{ parent?: 'x^2'|'abs'|'sqrt'|'x^3'|'linear'|'exp'|'log'|'recip' }" },
  "inverse-visualizer": { title: "Inverse-function visualizer", file: "inverse-visualizer", lab: true, props: "{ preset?: 'linear'|'quadratic'|'cubic'|'sqrt'|'exp' }" },
  "interval-number-line": { title: "Inequalities, number lines & intervals", file: "interval-number-line", lab: false, props: "{ }" },
  "abs-value-explorer": { title: "Absolute value equations & inequalities", file: "abs-value-explorer", lab: false, props: "{ mode?: 'equation'|'inequality' }" },
  "piecewise-explorer": { title: "Piecewise function builder", file: "piecewise-explorer", lab: false, props: "{ }" },
  "systems-explorer": { title: "Systems of equations by graphing", file: "systems-explorer", lab: false, props: "{ mode?: 'linear'|'linear-quadratic' }" },
  "vertical-line-test": { title: "Vertical & horizontal line test", file: "vertical-line-test", lab: false, props: "{ test?: 'vertical'|'horizontal' }" },

  /* Polynomials (Unit 2) */
  "polynomial-explorer": { title: "Polynomial root & multiplicity explorer", file: "polynomial-explorer", lab: true, props: "{ roots?: number[]; multiplicities?: number[]; leading?: number }" },
  "end-behavior-explorer": { title: "End behavior", file: "end-behavior-explorer", lab: false, props: "{ }" },
  "synthetic-division-stepper": { title: "Synthetic division stepper", file: "synthetic-division-stepper", lab: true, props: "{ coefficients?: number[]; k?: number }" },
  "long-division-stepper": { title: "Polynomial long division stepper", file: "long-division-stepper", lab: false, props: "{ dividend?: number[]; divisor?: number[] } (highest degree first)" },

  /* Exponentials & logs (Unit 3) */
  "exp-log-explorer": { title: "Exponential & logarithmic graph explorer", file: "exp-log-explorer", lab: true, props: "{ mode?: 'exp'|'log'|'both' }" },
  "log-meaning": { title: "What a logarithm counts", file: "log-meaning", lab: false, props: "{ base?: number }" },
  "compound-interest-explorer": { title: "Compound vs. continuous interest", file: "compound-interest-explorer", lab: false, props: "{ }" },
  "growth-decay-explorer": { title: "Growth, decay & half-life", file: "growth-decay-explorer", lab: false, props: "{ }" },

  /* Circles, solids (Unit 4) */
  "circle-equation-explorer": { title: "Circle equation & completing the square", file: "circle-equation-explorer", lab: false, props: "{ }" },
  "solid-3d": { title: "Interactive 3D solids", file: "solid-3d", lab: true, props: "{ solid?: 'cylinder'|'cone'|'sphere'|'rect-prism'|'square-pyramid'|'tri-prism'|'hemisphere'; crossSection?: boolean }" },
  "cross-section-explorer": { title: "Cross sections & solids of revolution", file: "cross-section-explorer", lab: false, props: "{ }" },

  /* Circles & triangles (Unit 5) */
  "triangle-concurrency": { title: "Triangle concurrency visualizer", file: "triangle-concurrency", lab: true, props: "{ center?: 'circumcenter'|'incenter'|'centroid'|'orthocenter'|'all' }" },
  "circle-theorems": { title: "Circle theorem explorer", file: "circle-theorems", lab: true, props: "{ theorem?: 'central-inscribed'|'inscribed-quadrilateral'|'chords-inside'|'secants-outside'|'tangent-chord'|'tangent-secant'|'two-tangents' }" },
  "circle-segments": { title: "Segment lengths in circles", file: "circle-segments", lab: false, props: "{ case?: 'chord-chord'|'secant-secant'|'tangent-secant' }" },
  "arc-sector-explorer": { title: "Arc length & sector area", file: "arc-sector-explorer", lab: false, props: "{ units?: 'degrees'|'radians' }" },
  "quadrilateral-classifier": { title: "Quadrilateral classifier", file: "quadrilateral-classifier", lab: false, props: "{ }" },
  "parallelogram-properties": { title: "Parallelogram properties", file: "parallelogram-properties", lab: false, props: "{ }" },
  "density-explorer": { title: "Density (per area / per volume)", file: "density-explorer", lab: false, props: "{ mode?: 'population'|'mass' }" },

  /* Rational functions (Unit 6) */
  "rational-explorer": { title: "Rational function explorer", file: "rational-explorer", lab: true, props: "{ numeratorRoots?: number[]; denominatorRoots?: number[]; leading?: number }" },
  "work-rate-visual": { title: "Work-rate problems", file: "work-rate-visual", lab: false, props: "{ }" },

  /* Trig (Unit 7) */
  "unit-circle": { title: "Interactive unit circle", file: "unit-circle", lab: true, props: "{ units?: 'degrees'|'radians'; showGraphs?: boolean }" },
  "radian-explorer": { title: "What is a radian?", file: "radian-explorer", lab: false, props: "{ }" },
  "sinusoid-builder": { title: "Sine & cosine graph builder", file: "sinusoid-builder", lab: true, props: "{ fn?: 'sin'|'cos' }" },
  "ferris-wheel": { title: "Ferris wheel simulator", file: "ferris-wheel", lab: true, props: "{ radius?: number; center?: number; period?: number }" },

  /* Statistics (Unit 8) */
  "sampling-simulator": { title: "Statistical sampling simulator", file: "sampling-simulator", lab: true, props: "{ method?: 'srs'|'stratified'|'cluster'|'systematic'|'convenience' }" },
  "margin-of-error-simulator": { title: "Margin-of-error simulator", file: "margin-of-error-simulator", lab: true, props: "{ p?: number; n?: number }" },
  "random-assignment": { title: "Random assignment in experiments", file: "random-assignment", lab: false, props: "{ }" },
} as const satisfies Record<string, { title: string; file: string; lab: boolean; props: string }>;

export type VisualKind = keyof typeof VISUALS;

export const VISUAL_KINDS = Object.keys(VISUALS) as VisualKind[];

/** The 15 Math Laboratory tools, in display order. */
export const LAB_TOOLS: VisualKind[] = [
  "graphing-calculator",
  "transformation-explorer",
  "inverse-visualizer",
  "polynomial-explorer",
  "synthetic-division-stepper",
  "exp-log-explorer",
  "solid-3d",
  "circle-theorems",
  "triangle-concurrency",
  "rational-explorer",
  "unit-circle",
  "sinusoid-builder",
  "ferris-wheel",
  "sampling-simulator",
  "margin-of-error-simulator",
];
