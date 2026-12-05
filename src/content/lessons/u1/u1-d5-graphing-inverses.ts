import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d5-graphing-inverses",
  objectives: [
    "I can find the inverse of a table or set of ordered pairs by swapping coordinates.",
    "I can swap the domain and range to get the domain and range of the inverse.",
    "I can sketch the inverse by reflecting the graph over the line y = x.",
    "I can use the horizontal line test to decide whether an inverse is a function, and restrict a domain to make it one.",
  ],
  intuition: r`An inverse function undoes the original. If $f$ turns an input $3$ into the output $8$, then $f^{-1}$ turns $8$ back into $3$. So every point $(a, b)$ on $f$ becomes the point $(b, a)$ on the inverse, and the whole graph is reflected over the line $y = x$. This only gives a *function* when each output of $f$ came from just one input.`,
  vocabulary: [
    { term: "Inverse function", definition: r`$f^{-1}$ undoes $f$: $f^{-1}(f(x)) = x$. It swaps the roles of inputs and outputs.` },
    { term: "One-to-one", definition: "Every output comes from exactly one input. Only one-to-one functions have inverses that are functions." },
    { term: "Horizontal line test", definition: "If every horizontal line crosses the graph at most once, the function is one-to-one and its inverse is a function." },
    { term: "Line of reflection y = x", definition: r`The diagonal through the origin. Reflecting over it swaps $x$- and $y$-coordinates.` },
    { term: "Domain restriction", definition: r`Limiting the domain (for example $x \ge 0$) so a function becomes one-to-one and gains an inverse function.` },
  ],
  formulaIds: ["u1.inverse-swap-point", "u1.inverse-composition"],
  sections: [
    {
      id: "swap",
      title: "Swap the coordinates",
      body: r`To find the inverse of a table or list of ordered pairs, **swap every $x$ and $y$**. The old outputs become the new inputs.

This also means the domain and range trade places: the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: [r`$f$: $x$`, "$-2$", "$0$", "$3$", "$6$"],
          rows: [
            [r`$f$: $y$`, "$5$", "$1$", "$-4$", "$7$"],
            [r`$f^{-1}$: $x$`, "$5$", "$1$", "$-4$", "$7$"],
            [r`$f^{-1}$: $y$`, "$-2$", "$0$", "$3$", "$6$"],
          ],
          caption: "The last two rows are the first two rows with inputs and outputs traded.",
        },
      },
    },
    {
      id: "reflect",
      title: "Reflect over y = x",
      body: r`Plot 4 or 5 points of $f$, swap each one, plot the swapped points, and connect them. Draw the dashed line $y = x$ to check: each point and its swapped partner are the same distance from it, on opposite sides.

For a line like $f(x) = 2x - 3$, the inverse is also a line, and the two cross on $y = x$ at $(3, 3)$.`,
      visual: { kind: "inverse-visualizer", props: { preset: "linear" }, caption: "Move along the original graph and watch the mirror point on the inverse." },
    },
    {
      id: "hlt",
      title: "Does the inverse exist as a function?",
      body: r`The inverse of a function is always a *relation*. It is a **function** only when the original passes the **horizontal line test**. If a horizontal line hits the graph twice, two inputs share one output, and reversing it would give one input two outputs.

$f(x) = x^2$ fails the test (both $2$ and $-2$ give 4), so its inverse is a sideways parabola, not a function.`,
      visual: { kind: "vertical-line-test", props: { test: "horizontal" }, caption: "The line y = c hits the parabola twice, so x^2 is not one-to-one." },
    },
    {
      id: "restrict",
      title: "Restricting the domain",
      body: r`If $f$ fails the horizontal line test, cut it down to one branch. Restricting $y = x^2$ to $x \ge 0$ makes it one-to-one, and its inverse is $y = \sqrt{x}$ with domain $[0, \infty)$.

Always state the restriction. The inverse of $y = x^2$ is **not** just $y = \sqrt{x}$ unless you say which branch you kept.`,
      callout: { tone: "teacher", text: r`Mr. Gloade sketches only the half-branch (for example the square root) when the original is restricted, and a full sideways parabola, labeled "not a function", when it is not.` },
    },
  ],
  examples: [
    {
      id: "ex-swap-pairs",
      title: "Inverse of ordered pairs",
      difficulty: 1,
      problem: r`Find the inverse of $f = \{(-2, 5), (0, 1), (3, -4), (6, 7)\}$. State the domain and range of $f$ and $f^{-1}$. Is $f^{-1}$ a function?`,
      steps: [
        { text: "Swap each pair.", math: r`f^{-1} = \{(5, -2), (1, 0), (-4, 3), (7, 6)\}` },
        { text: "The domain of f is the set of first coordinates; its range is the set of second coordinates.", math: r`D_f = \{-2, 0, 3, 6\},\quad R_f = \{-4, 1, 5, 7\}` },
        { text: "The inverse trades them.", math: r`D_{f^{-1}} = \{-4, 1, 5, 7\},\quad R_{f^{-1}} = \{-2, 0, 3, 6\}` },
        { text: "The inverse's inputs 5, 1, -4, 7 are all different, so each has one output." },
      ],
      answer: r`$f^{-1} = \{(5,-2), (1,0), (-4,3), (7,6)\}$ and it is a function.`,
    },
    {
      id: "ex-line-inverse",
      title: "Inverse of a line by reflection",
      difficulty: 2,
      problem: r`Graph $f(x) = 2x - 3$ and its inverse using points.`,
      diagram: {
        type: "graph",
        x: [-6, 6],
        y: [-6, 6],
        curves: [
          { kind: "fn", expr: "2*x-3", tone: "accent", label: "f" },
          { kind: "fn", expr: "(x+3)/2", tone: "success", label: "f^-1" },
          { kind: "fn", expr: "x", tone: "muted", dashed: true },
        ],
        points: [{ x: 3, y: 3 }],
      },
      steps: [
        { text: "Make a table of points on f.", math: r`(0, -3),\ (1, -1),\ (2, 1),\ (3, 3)` },
        { text: "Swap each point to get points on the inverse.", math: r`(-3, 0),\ (-1, 1),\ (1, 2),\ (3, 3)` },
        { text: "The line through the swapped points has slope 1/2, and passes through (-3, 0), so it is y = (x + 3)/2.", math: r`f^{-1}(x) = \frac{x + 3}{2}` },
        { text: "Check: (3, 3) lies on y = x, so it is its own mirror image." },
      ],
      answer: r`$f^{-1}(x) = \dfrac{x + 3}{2}$, the reflection of $f$ over $y = x$. It is a function, since $f$ is a non-vertical, non-horizontal line.`,
    },
    {
      id: "ex-parabola",
      title: "Inverse of a parabola and a restriction",
      difficulty: 3,
      problem: r`For $f(x) = x^2 - 4$: find the domain and range of $f$, the domain and range of the inverse relation, and decide whether it is a function. Then restrict $f$ to $x \ge 0$ and write its inverse.`,
      steps: [
        { text: r`$f$ has domain all reals and range $[-4, \infty)$ (the vertex is $(0, -4)$ and it opens up).`, math: r`D_f = (-\infty, \infty),\quad R_f = [-4, \infty)` },
        { text: "Swap domain and range for the inverse relation.", math: r`D = [-4, \infty),\quad R = (-\infty, \infty)` },
        { text: r`The horizontal line $y = 0$ meets $f$ at $x = -2$ and $x = 2$, so $f$ fails the HLT and the inverse is **not** a function.` },
        { text: r`Restrict to $x \ge 0$. Swap and solve: $x = y^2 - 4$ gives $y = \sqrt{x + 4}$ (the branch with $y \ge 0$).`, math: r`f^{-1}(x) = \sqrt{x + 4},\quad x \ge -4` },
      ],
      answer: r`The inverse relation (domain $[-4, \infty)$, range all reals) is not a function. With $x \ge 0$, $f^{-1}(x) = \sqrt{x + 4}$ with domain $[-4, \infty)$ and range $[0, \infty)$.`,
    },
    {
      id: "ex-restricted-quad",
      title: "Inverse of a restricted downward parabola",
      difficulty: 4,
      problem: r`Let $f(x) = -x^2 + 1$ for $x \ge 0$. Find $f^{-1}$, its domain and range.`,
      steps: [
        { text: r`For $x \ge 0$ the outputs start at 1 (at $x = 0$) and decrease without bound.`, math: r`D_f = [0, \infty),\quad R_f = (-\infty, 1]` },
        { text: "The inverse swaps these.", math: r`D_{f^{-1}} = (-\infty, 1],\quad R_{f^{-1}} = [0, \infty)` },
        { text: "Swap x and y, then solve for y.", math: r`x = -y^2 + 1 \;\Rightarrow\; y^2 = 1 - x` },
        { text: r`Take the root. The original had $x \ge 0$, so the inverse outputs must be $y \ge 0$: use the positive root.`, math: r`f^{-1}(x) = \sqrt{1 - x}` },
        { text: r`Check: $f(2) = -3$, and $f^{-1}(-3) = \sqrt{4} = 2$.`, math: r`f^{-1}(f(2)) = 2 \checkmark` },
      ],
      answer: r`$f^{-1}(x) = \sqrt{1 - x}$ with domain $(-\infty, 1]$ and range $[0, \infty)$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-swap-point",
      afterSection: "swap",
      question: {
        prompt: r`The point $(-3, 8)$ is on the graph of $f$. Give a point that must be on the graph of $f^{-1}$.`,
        answer: { kind: "point", x: 8, y: -3, display: "(8, -3)" },
        answerDisplay: "(8, -3)",
        hints: ["An inverse swaps inputs and outputs.", "Swap the two coordinates."],
        solution: [
          { text: "Swap x and y.", math: r`(a, b) \to (b, a)` },
          { text: "Apply to the given point.", math: r`(-3, 8) \to (8, -3)` },
        ],
        distractors: [
          { value: "(3, -8)", misconception: "inverse-procedure", feedback: "That negates both coordinates (reflection through the origin). The inverse swaps them." },
          { value: "(-3, -8)", misconception: "inverse-procedure", feedback: "That flips over the x-axis, not y = x." },
        ],
        inputHint: "Enter a point like (2, 5)",
      },
    },
    { id: "cp-reflect", afterSection: "reflect", question: { templateId: "u1.inverse-graph.reflect-plot", difficulty: 2 } },
    { id: "cp-hlt", afterSection: "hlt", question: { templateId: "u1.inverse-graph.horizontal-line-test", difficulty: 2 } },
    { id: "cp-dr-swap", afterSection: "restrict", question: { templateId: "u1.inverse-graph.domain-range-swap", difficulty: 3 } },
  ],
  misconceptions: [
    { mistake: r`Reading $f^{-1}(x)$ as $\dfrac{1}{f(x)}$.`, why: r`The $-1$ in $f^{-1}$ names an inverse function, not a reciprocal. $f^{-1}(x)$ undoes $f$.`, fix: r`Compare: if $f(x) = 2x$, then $f^{-1}(x) = \frac{x}{2}$, but $\frac{1}{f(x)} = \frac{1}{2x}$.`, id: "inverse-procedure" },
    { mistake: "Forgetting to swap the domain and range for the inverse.", why: "Inputs and outputs trade roles, so the sets do too.", fix: "Write D and R for f, then swap them for f^-1.", id: "inverse-procedure" },
    { mistake: "Reflecting over the x-axis or y-axis instead of the line y = x.", why: r`Those reflections flip only one coordinate's sign. The inverse swaps the two coordinates.`, fix: "Plot the dashed line y = x first and reflect each point across it." },
    { mistake: r`Saying the inverse of $y = x^2$ is $y = \sqrt{x}$ with no restriction.`, why: r`$\sqrt{x}$ only reverses the right half of the parabola. The left half would give $y = -\sqrt{x}$.`, fix: r`Say which branch you kept: $x \ge 0$ gives $\sqrt{x}$; $x \le 0$ gives $-\sqrt{x}$.`, id: "domain-restriction" },
    { mistake: "Assuming every function has an inverse function.", why: "Only one-to-one functions do. Others have inverse relations.", fix: "Run the horizontal line test first." },
  ],
  practice: {
    templateIds: [
      "u1.inverse-graph.swap-points",
      "u1.inverse-graph.reflect-plot",
      "u1.inverse-graph.horizontal-line-test",
      "u1.inverse-graph.domain-range-swap",
      "u1.domain-range.graph",
      "u1.interval-notation.convert",
    ],
  },
  mastery: { templateIds: ["u1.inverse-graph.swap-points", "u1.inverse-graph.reflect-plot", "u1.inverse-graph.horizontal-line-test", "u1.inverse-graph.domain-range-swap"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade starts with ordered pairs written in set notation and a table of 5 rows, then has students complete the table for $f^{-1}$. The key questions are "What is the purpose of an inverse?" (undo) and "What happens to domain and range?" (they swap). He labels the inverse's sets as "new domain" and "new range", reflects over a dashed $y = x$ using 4-5 plotted points, and answers "Is the inverse a function?" yes or no. For a square root or a restricted piece he sketches only the half-branch; a full parabola's inverse is drawn as a sideways parabola. The Day 5 homework (#2-4 of the shared Day 5-6 sheet) covers $x^2$, $\sqrt{x}$, $-x^2 + 1$ and $2x - 4$ with domain and range of $f$ and $f^{-1}$.`,
  corrections: [
    {
      source: "Your study guide — Unit 1, Days 5–6 “Check”",
      issue: "Days 5 and 6 check only $f(f^{-1}(x))=x$.",
      correction: "Check both $f(f^{-1}(x))=x$ and $f^{-1}(f(x))=x$. With $f(x)=x^2$ and $g(x)=\\sqrt{x}$, $f(g(x))=x$ for $x\\ge0$ but $g(f(x))=|x|$, so they are inverses only when $f$ is restricted to $x\\ge0$.",
    },
    {
      source: "Day 5 notes (docx) and Day 5-6 homework / U1D5 homework key",
      issue: r`The notes say "if the original function passes the horizontal line test then the inverse exists and is a function". The homework key then leaves "Is the inverse a function?" blank for $y = x^2$ and never discusses restricting the domain.`,
      correction: r`State it explicitly: $x^2$ fails the horizontal line test, so its inverse is not a function unless $x$ is restricted to $x \ge 0$ or $x \le 0$. In general, an inverse **function** needs the original to be one-to-one (or a domain restriction that makes it so).`,
    },
  ],
};
