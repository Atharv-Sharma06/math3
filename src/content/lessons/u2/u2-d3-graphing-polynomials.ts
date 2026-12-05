import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d3-graphing-polynomials",
  objectives: [
    "I can sketch a polynomial from its zeros, multiplicities, end behavior and y-intercept.",
    "I can find the y-intercept by evaluating f(0) and keep every sign.",
    "I can identify local maxima and minima and write intervals of increase and decrease using x-values.",
    "I can state the domain and range, using brackets only when the extreme value is reached.",
    "I can complete the full feature table the way Mr. Gloade grades it.",
  ],
  intuition: r`Sketching a polynomial is like connecting a few anchor points in the right order: start from where the left end comes from, visit each zero with the correct shape (pass, bounce or curve), and exit toward the right end. Between zeros the graph must turn around if it needs to get back to the axis, and those turns are the local maxima and minima. A calculator finds their exact heights; your job is to know where they must exist and to describe the graph in interval notation.`,
  vocabulary: [
    { term: "y-intercept", definition: r`The point $(0,f(0))$ where the graph meets the y-axis. Evaluate every factor at $x=0$.` },
    { term: "Local maximum / minimum", definition: r`A peak or valley: a point higher (or lower) than every nearby point. Together, the local extrema.` },
    { term: "Turning point", definition: r`A point where the graph switches between rising and falling. A degree-$n$ polynomial has at most $n-1$.` },
    { term: "Interval of increase / decrease", definition: r`An interval of **x-values** where the graph rises (or falls) as you move right.` },
    { term: "Domain and range", definition: r`All inputs and all outputs. Every polynomial has domain $(-\infty,\infty)$. The range depends on end behavior and any absolute max or min.` },
  ],
  formulaIds: ["u2.y-intercept", "u2.turning-points", "u2.intercept-form", "u2.multiplicity-behavior", "u2.end-behavior-rule"],
  sections: [
    {
      id: "sketch-plan",
      title: "A four-step sketch plan",
      body: r`1. Read the **end behavior** from the degree and the sign of $a$.
2. Mark every **zero** and decide pass, bounce or curve.
3. Compute the **y-intercept** $(0,f(0))$.
4. Connect the pieces, turning around between zeros when needed.

Try it in the explorer with $f(x)=(x+1)(x-2)(x-4)$: three simple zeros, odd degree, positive $a$.`,
      visual: {
        kind: "polynomial-explorer",
        props: { roots: [-1, 2, 4], multiplicities: [1, 1, 1], leading: 1 },
        caption: r`Left down, passes at $-1$, $2$ and $4$, right up.`,
      },
    },
    {
      id: "y-intercept",
      title: "The y-intercept: substitute 0 everywhere",
      body: r`To find $f(0)$ put $0$ in for $x$ in **every** factor and keep every sign, including signs of odd powers. For $f(x)=-(x+3)(x+2)(x-1)^3$ we get $-(3)(2)(-1)^3=-(6)(-1)=+6$.

The y-intercept is a point on the y-axis: write it as $(0,6)$, not as a zero like $(-3,0)$.`,
      callout: { tone: "warning", text: r`The y-intercept is not read from the first factor alone, and it always has $x=0$. A zero such as $(-6,0)$ is never the y-intercept.` },
    },
    {
      id: "turning-points",
      title: "Turning points and local extrema",
      body: r`A bounce at a zero is itself a local extremum: it touches the axis and turns around. Between two simple zeros the graph must turn around at least once (usually exactly once) to come back to the axis. A flat (odd multiplicity at least 3) zero is **not** a turning point.

A degree-$n$ polynomial has at most $n-1$ turning points. Mr. Gloade uses a graphing calculator to find the extremum coordinates and rounds to 3 decimals.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-3, 6],
          y: [-8, 12],
          curves: [{ kind: "fn", expr: "(x+1)*(x-2)*(x-4)", tone: "accent" }],
          points: [
            { x: 0.214, y: 8.209, label: "local max (0.214, 8.209)", tone: "success" },
            { x: 3.12, y: -4.061, label: "local min (3.120, -4.061)", tone: "danger" },
            { x: 0, y: 8, label: "y-int (0, 8)" },
          ],
          step: 1,
        },
        caption: r`Calculator values for $(x+1)(x-2)(x-4)$.`,
      },
    },
    {
      id: "intervals-domain-range",
      title: "Intervals, domain and range",
      body: r`Read intervals of increase and decrease **left to right in x-values**, with a bracket at each turning point: increasing $(-\infty,0.214]\cup[3.120,\infty)$, decreasing $[0.214,3.120]$.

The domain of a polynomial is always $(-\infty,\infty)$. The range is $(-\infty,\infty)$ for odd degree. For even degree, the range stops at the lowest or highest point: $[\text{min},\infty)$ if both ends go up, $(-\infty,\text{max}]$ if both go down.`,
      callout: { tone: "tip", text: r`Say the y-value only when you give the range. Intervals of increase and decrease are always x-values.` },
    },
  ],
  examples: [
    {
      id: "ex-three-zeros",
      title: "A cubic with three simple zeros",
      difficulty: 1,
      problem: r`Complete the table for $f(x)=(x+1)(x-2)(x-4)$. Use a calculator for the turning points.`,
      steps: [
        { text: "$a=1$, degree $1+1+1=3$. Odd degree and positive $a$: left down, right up.", math: r`x\to-\infty,\ y\to-\infty;\quad x\to+\infty,\ y\to+\infty` },
        { text: "Zeros are $-1,\,2,\,4$, all multiplicity 1, so the graph passes through each.", math: r`(-1,0),\ (2,0),\ (4,0)\ \text{pass}` },
        { text: "Substitute $0$ for $x$ in every factor to get the y-intercept.", math: r`f(0)=(1)(-2)(-4)=8\ \Rightarrow\ (0,8)` },
        { text: "The calculator gives one local max between $-1$ and $2$ and one local min between $2$ and $4$.", math: r`\text{local max }(0.214,\,8.209),\quad\text{local min }(3.120,\,-4.061)` },
        { text: "Use x-values for the intervals, with brackets at the turning points.", math: r`\uparrow\ (-\infty,0.214]\cup[3.120,\infty),\quad\downarrow\ [0.214,3.120]` },
        { text: "Odd degree, so domain and range are both all real numbers.", math: r`D=(-\infty,\infty),\quad R=(-\infty,\infty)` },
      ],
      answer: r`Left down, right up; zeros $-1,2,4$ pass; y-int $(0,8)$; local max $(0.214,8.209)$, local min $(3.120,-4.061)$; domain and range $(-\infty,\infty)$.`,
    },
    {
      id: "ex-quartic-bounce",
      title: "A quartic with a bounce, absolute minimum",
      difficulty: 2,
      problem: r`For $g(x)=x(x-3)^2(x+2)$, find the end behavior, y-intercept, local extrema and range.`,
      steps: [
        { text: "Degree $1+2+1=4$ (even) and $a=1>0$: both ends go up.", math: r`x\to\pm\infty,\ y\to+\infty` },
        { text: "Zeros: $-2$ (pass), $0$ (pass), $3$ (multiplicity 2, bounce).", math: r`(-2,0),\ (0,0),\ (3,0)^2` },
        { text: "The y-intercept is $g(0)=0\cdot9\cdot2=0$, so it is the zero $(0,0)$.", math: r`(0,0)` },
        { text: "The bounce at $3$ is a local minimum. The calculator also finds a local min between $-2$ and $0$ and a local max between $0$ and $3$.", math: r`\text{local min }(-1.225,-16.947),\ \text{local max }(1.225,12.447),\ \text{local min }(3,0)` },
        { text: "Both ends go up, so there is an absolute minimum: the lower of the two local minimums.", math: r`\text{range }[-16.947,\infty)` },
      ],
      answer: r`Both ends up; y-int $(0,0)$; local mins $(-1.225,-16.947)$ and $(3,0)$; local max $(1.225,12.447)$; range $[-16.947,\infty)$.`,
    },
    {
      id: "ex-flat-zero",
      title: "A flat zero is not a turning point",
      difficulty: 3,
      problem: r`For $h(x)=-(x-2)^3(x+1)$, describe the end behavior, the zeros, the y-intercept, and the intervals of increase and decrease.`,
      steps: [
        { text: "Degree $3+1=4$ (even) with $a=-1<0$: both ends go down.", math: r`x\to\pm\infty,\ y\to-\infty` },
        { text: "Zero $2$ has multiplicity 3 (curve) and zero $-1$ has multiplicity 1 (pass).", math: r`(2,0)^3\ \text{curve},\quad(-1,0)\ \text{pass}` },
        { text: "Keep the odd power's sign when substituting: $(0-2)^3=-8$.", math: r`h(0)=-(-8)(1)=8\ \Rightarrow\ (0,8)` },
        { text: "Only one turning point: a local max between $-1$ and $2$. The curve at $2$ flattens but does not turn.", math: r`\text{local max }(-0.25,\ 8.543)` },
        { text: "Rising up to the maximum, falling forever afterward, even through the flat spot at $2$.", math: r`\uparrow\ (-\infty,-0.25],\quad\downarrow\ [-0.25,\infty)` },
        { text: "Both ends down with a single peak: the range stops at the maximum.", math: r`R=(-\infty,\ 8.543]` },
      ],
      answer: r`Both ends down; zeros $-1$ (pass), $2$ (curve); y-int $(0,8)$; one local max $(-0.25,8.543)$; increasing $(-\infty,-0.25]$, decreasing $[-0.25,\infty)$; range $(-\infty,8.543]$.`,
    },
    {
      id: "ex-negative-fraction",
      title: "Full table with a fractional a",
      difficulty: 4,
      problem: r`Complete the feature table for $k(x)=-\tfrac14(x+3)^2(x-1)(x-4)$.`,
      steps: [
        { text: "$a=-\tfrac14$, degree $2+1+1=4$ (even), $a<0$: both ends down.", math: r`x\to\pm\infty,\ y\to-\infty` },
        { text: "Zeros: $-3$ (multiplicity 2, bounce), $1$ and $4$ (pass).", math: r`(-3,0)^2,\ (1,0),\ (4,0)` },
        { text: "Evaluate at $0$ carefully: $(3)^2=9$, $(0-1)=-1$, $(0-4)=-4$.", math: r`k(0)=-\tfrac14(9)(-1)(-4)=-9\ \Rightarrow\ (0,-9)` },
        { text: "The bounce at $-3$ touches the axis from below, so it is a local max. The graph then dips below the axis between $-3$ and $1$, then rises above it between $1$ and $4$.", math: r`\text{local max }(-3,0),\ \text{local min }(-0.612,-10.599),\ \text{local max }(2.862,18.203)` },
        { text: "Increasing and decreasing in x-values, brackets at all three turning points.", math: r`\uparrow\ (-\infty,-3]\cup[-0.612,2.862],\quad\downarrow\ [-3,-0.612]\cup[2.862,\infty)` },
        { text: "The absolute maximum is the larger peak, $18.203$; both ends go down.", math: r`R=(-\infty,\ 18.203]` },
      ],
      answer: r`Both ends down; y-int $(0,-9)$; local maxes $(-3,0)$ and $(2.862,18.203)$, local min $(-0.612,-10.599)$; range $(-\infty,18.203]$; $k(x)>0$ only on $(1,4)$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-y-int",
      afterSection: "y-intercept",
      question: {
        prompt: r`What is the y-value of the y-intercept of $f(x)=-2(x+3)(x-1)(x-4)$?`,
        answer: { kind: "numeric", value: -24, exact: "-24" },
        answerDisplay: "-24",
        hints: [r`Substitute $x=0$ in every factor.`, r`The three factors become $3$, $-1$ and $-4$.`],
        solution: [
          { text: "Evaluate each factor at $0$.", math: r`f(0)=-2(3)(-1)(-4)` },
          { text: "Multiply, tracking signs: $(3)(-1)(-4)=12$, then $-2\cdot12$.", math: r`f(0)=-24` },
        ],
        distractors: [
          { value: "24", misconception: "sign-error", feedback: "The leading $-2$ must be multiplied in. Check the sign of the product." },
          { value: "-12", misconception: "arithmetic", feedback: "You left out the $-2$ out front." },
        ],
      },
    },
    { id: "cp-match-graph", afterSection: "turning-points", question: { templateId: "u2.poly-graph.match-graph", difficulty: 2 } },
    {
      id: "cp-decreasing",
      afterSection: "intervals-domain-range",
      question: {
        prompt: r`The graph of $f(x)=x^3-3x$ has a local max at $(-1,2)$ and a local min at $(1,-2)$. On which interval is $f$ decreasing?`,
        diagram: {
          type: "graph",
          x: [-3, 3],
          y: [-5, 5],
          curves: [{ kind: "fn", expr: "x^3-3*x", tone: "accent" }],
          points: [{ x: -1, y: 2, label: "(-1, 2)" }, { x: 1, y: -2, label: "(1, -2)" }],
        },
        answer: { kind: "interval", parts: [{ lo: -1, hi: 1, loClosed: true, hiClosed: true }], display: "[-1, 1]", variable: "x" },
        answerDisplay: "[-1,\\ 1]",
        hints: [r`A function is decreasing where the graph falls as you move right.`, r`Use the x-values of the turning points, not the y-values.`],
        solution: [
          { text: "The graph falls between the local max and the local min.", math: r`x=-1\ \text{to}\ x=1` },
          { text: "Use brackets at the turning points and x-values only.", math: r`[-1,\,1]` },
        ],
        distractors: [
          { value: "[-2, 2]", misconception: "interval-notation", feedback: "Those are the y-values of the extrema. Intervals of decrease use x-values." },
        ],
        inputHint: "Interval notation, like [-1, 1].",
      },
    },
    { id: "cp-intervals-template", afterSection: "intervals-domain-range", question: { templateId: "u2.poly-extrema-intervals.increasing-intervals", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Writing intervals of increase or decrease with y-values, such as 'decreasing on $[-4.061,8.209]$'.`,
      why: r`Increasing and decreasing describe what happens as $x$ moves from left to right, so the interval must be a set of x-values.`,
      fix: r`Read the x-coordinates of the turning points, put them in order, and use brackets at the turning points.`,
      id: "interval-notation",
    },
    {
      mistake: r`Treating a flat odd-multiplicity zero, like the curve at $x=2$ in $-(x-2)^3(x+1)$, as a turning point.`,
      why: r`The graph flattens there but keeps falling on both sides. A turning point needs the graph to switch from rising to falling or the reverse.`,
      fix: r`Only bounces (even multiplicity) and the peaks and valleys between zeros are turning points.`,
      id: "multiplicity-behavior",
    },
    {
      mistake: r`Giving the range of an even-degree polynomial as $(-\infty,\infty)$.`,
      why: r`If both ends go up (or down) the graph never gets below its lowest point (or above its highest). The range stops there.`,
      fix: r`Even degree: use $[\text{min},\infty)$ or $(-\infty,\text{max}]$ with the absolute extreme value. Odd degree: all real numbers.`,
      id: "end-behavior",
    },
    {
      mistake: r`Computing $-(0+3)(0+2)(0-1)^3=-6$.`,
      why: r`The odd power turns $(-1)^3$ into $-1$, and the leading negative then makes the product positive: $-(6)(-1)=+6$.`,
      fix: r`Evaluate each factor first, then multiply and track the sign of the whole product.`,
      id: "sign-error",
    },
    {
      mistake: r`Putting a local max or min at a simple zero.`,
      why: r`At a simple zero the graph passes straight through the axis. Between two simple zeros the graph must turn around at least once (usually exactly once).`,
      fix: r`Look for extrema between zeros, and at bounce zeros.`,
    },
  ],
  practice: {
    templateIds: [
      "u2.poly-graph.match-graph",
      "u2.poly-graph.plot-intercepts",
      "u2.poly-graph.plot-on-curve",
      "u2.poly-extrema-intervals.increasing-intervals",
      "u2.poly-extrema-intervals.range-from-graph",
      "u2.poly-extrema-intervals.sign-intervals",
      "u2.end-behavior.statements",
      "u2.zeros-multiplicity.list-zeros",
    ],
  },
  mastery: {
    templateIds: [
      "u2.poly-graph.match-graph",
      "u2.poly-graph.plot-intercepts",
      "u2.poly-extrema-intervals.increasing-intervals",
      "u2.poly-extrema-intervals.range-from-graph",
      "u2.poly-extrema-intervals.sign-intervals",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Every graphing task uses the same 12-row table in this order: $a$, overall degree, end behavior, zeros and multiplicities, what happens, y-int, local max, local min, intervals of increase, intervals of decrease, domain, range. Zeros are written $(r,0)^m$ with the multiplicity as a superscript. The y-intercept is found by substituting $0$ into the factored form. Local extrema come from the graphing calculator, rounded to **3 decimals**, and a bounce zero is also listed as a local max or min. Intervals use x-values with brackets at turning points and a union sign; range uses a bracket only when the extreme value is reached, like $[-32,\infty)$ or $(-\infty,5.710]$. The graph is hand-drawn with the extrema labelled and arrows for the ends. Homework 2 repeats the table for four polynomials with fractional or decimal $a$.`,
  corrections: [
    {
      source: "Day 3 Graphing Polynomials Notes key.pdf, p. 2, item 4",
      issue: r`The intervals of decrease are written $(-2,-0.137]\cup[3.637,\infty)$ with an open bracket at $-2$, while the matching increase interval has a closed bracket at $-2$.`,
      correction: r`A turning point belongs to both the increasing and the decreasing interval, so use a closed bracket on both sides, as in items 1 to 3: $[-2,-0.137]\cup[3.637,\infty)$.`,
    },
  ],
};
