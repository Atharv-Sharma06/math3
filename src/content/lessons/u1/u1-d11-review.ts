import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d11-review",
  objectives: [
    "I can recall the key idea, method and common trap for each Unit 1 skill.",
    "I can decide which method a mixed problem needs before I start.",
    "I can check my work with a quick substitution, a symmetry check or a graph.",
    "I can pace myself on the Unit 1 test and choose which review packet problems to practice.",
  ],
  intuition: r`Unit 1 is one story told in many ways: a function takes inputs to outputs, and almost every skill is about either **describing** a function (forms, features, domain and range), **changing** it (transformations, inverses, absolute value, piecewise) or **solving** with it (equations, inequalities, systems). When a problem looks new, ask which of those three jobs it is, then use the matching check.`,
  vocabulary: [
    { term: "Vertex form / intercept form / standard form", definition: r`$a(x - h)^2 + k$, $a(x - p)(x - q)$ and $ax^2 + bx + c$: three views of the same parabola.` },
    { term: "Inverse", definition: r`Swap $x$ and $y$ and solve; a function only if the original is one-to-one (or restricted).` },
    { term: "Extraneous solution", definition: "A candidate that fails when checked in the original equation." },
    { term: "Piece / boundary", definition: "One rule of a piecewise function and the x-value where it hands off to the next." },
  ],
  formulaIds: ["u1.slope", "u1.vertex-form", "u1.intercept-form", "u1.quadratic-formula", "u1.transformation-general", "u1.inverse-steps", "u1.abs-equation", "u1.abs-less-than", "u1.abs-greater-than", "u1.piecewise-def", "u1.system-cases"],
  sections: [
    {
      id: "test-map",
      title: "What the Unit 1 test covers",
      body: r`The Unit 1 review packet (and test) has 13 kinds of problems:

1. Slope-intercept form from a point, slope or table.
2. Write a quadratic in intercept, vertex and standard form.
3. Convert to intercept form. 4. Convert to vertex form.
5. Quadratic feature table.
6. Inverse of each equation and whether it is a function.
7. Function or not, with domain and range (table, points, graph).
8. Parent function and transformations. 9. Write equations from a description or graph.
10. Absolute value equations and inequalities.
11. Systems by graphing. 12. Evaluate piecewise functions. 13. Graph piecewise functions with domain and range.`,
      callout: { tone: "teacher", text: "The packet lets you choose how many to do in some groups (2 of 3, 3 of 4, 4 of 6). Use the key to self-check, and spend extra time on the groups you miss." },
    },
    {
      id: "recap-forms",
      title: "Recap: lines, parabolas and functions",
      body: r`**Lines:** $m = \frac{y_2 - y_1}{x_2 - x_1}$, then $b$ from a point. **Parabolas:** vertex $(h, k)$ is the midpoint of the intercepts, $h = -\frac{b}{2a}$; use the extra point to find $a$. **Domain/range:** list the $x$- and $y$-values the graph reaches; parentheses for open or infinite ends. **Function test:** one output per input; a vertical line must hit the graph at most once.`,
      visual: { kind: "graphing-calculator", props: { initial: ["2*(x-1)^2-3", "abs(x-2)+1"] }, caption: "Use the calculator to check features you computed by hand." },
    },
    {
      id: "recap-change",
      title: "Recap: transformations and inverses",
      body: r`**Transformations:** outside changes (up, down, flip, stretch) behave as written; inside changes move the other way. **Inverses:** swap $x$ and $y$, solve, restrict. Domain and range of $f^{-1}$ are the range and domain of $f$. If a horizontal line hits $f$ twice, $f^{-1}$ is not a function until you restrict the domain.`,
      visual: { kind: "inverse-visualizer", props: { preset: "quadratic" }, caption: "The parabola is not one-to-one, so its inverse is not a function unless restricted." },
    },
    {
      id: "recap-solve",
      title: "Recap: absolute value, piecewise and systems",
      body: r`**Absolute value:** isolate first. $|A| = b$ splits into two cases and needs a check. Less-than is AND (between); greater-than is OR (outside). A negative right-hand side means no solution for $<$ and all reals for $>$. **Piecewise:** choose the piece whose domain includes the input, watch the boundary symbol, and combine the ranges of all pieces. **Systems:** graph both lines; parallel means none, same line means infinitely many; always check in both equations.`,
    },
    {
      id: "strategy",
      title: "Test strategy",
      body: r`- Start with the sure points: evaluation, slope, domain and range.
- Say the form being asked for out loud ("vertex form") and leave the answer **only** in that form.
- Check cheaply: substitute a point, compare symmetry, test one value inside and one outside an interval.
- For anything with absolute value, a square root or a denominator, ask "what could be extraneous or excluded?"
- Show the inverse test ("is it a function?") with the horizontal line test, not a guess.`,
      callout: { tone: "tip", text: "If you run out of time, write the setup (the two cases, the substitution, the key points). Partial credit follows the method." },
    },
  ],
  examples: [
    {
      id: "ex-vertex-from-point",
      title: "Vertex form from a vertex and a point",
      difficulty: 2,
      problem: r`A parabola has vertex $(-2, 3)$ and passes through $(0, -5)$. Write it in vertex form and in standard form.`,
      steps: [
        { text: "Put the vertex into vertex form.", math: r`y = a(x + 2)^2 + 3` },
        { text: "Use the point (0, -5) to find a.", math: r`-5 = a(2)^2 + 3 \;\Rightarrow\; 4a = -8 \;\Rightarrow\; a = -2` },
        { text: "Write the vertex form, then expand for standard form.", math: r`y = -2(x + 2)^2 + 3 = -2x^2 - 8x - 5` },
        { text: "Check: the y-intercept (0, c) should be (0, -5).", math: r`c = -5 \checkmark` },
      ],
      answer: r`$y = -2(x + 2)^2 + 3 = -2x^2 - 8x - 5$`,
    },
    {
      id: "ex-system-review",
      title: "A system by graphing",
      difficulty: 2,
      problem: r`Solve by graphing: $y = -\tfrac{1}{2}x + 3$ and $y = \tfrac{3}{2}x - 1$.`,
      steps: [
        { text: "Both lines are in slope-intercept form. Graph from (0, 3) with slope -1/2 and from (0, -1) with slope 3/2." },
        { text: "Set the right sides equal to confirm the intersection precisely.", math: r`-\tfrac{1}{2}x + 3 = \tfrac{3}{2}x - 1 \;\Rightarrow\; 4 = 2x \;\Rightarrow\; x = 2` },
        { text: "Find y and check in both equations.", math: r`y = -1 + 3 = 2,\qquad \tfrac{3}{2}(2) - 1 = 2 \checkmark` },
      ],
      answer: r`$(2, 2)$`,
    },
    {
      id: "ex-quad-inverse-review",
      title: "Inverse of a quadratic: is it a function?",
      difficulty: 3,
      problem: r`For $f(x) = x^2 - 12x + 32$, find the inverse. Is it a function? How can you restrict $f$ so that it is?`,
      steps: [
        { text: "Complete the square to write f in vertex form.", math: r`f(x) = (x - 6)^2 - 4` },
        { text: "Switch x and y, add 4, and take the square root of both sides.", math: r`x + 4 = (y - 6)^2 \;\Rightarrow\; y = 6 \pm \sqrt{x + 4}` },
        { text: "The inverse has two outputs for each x greater than -4, so it is a relation but **not a function**. (The original fails the horizontal line test, e.g. f(4) = f(8) = 0.)" },
        { text: r`Restricting $f$ to $x \ge 6$ keeps the right branch, so $f^{-1}(x) = 6 + \sqrt{x + 4}$ with $x \ge -4$. Check: $f(8) = 0$ and $f^{-1}(0) = 6 + 2 = 8$.`, math: r`f^{-1}(0) = 8 \checkmark` },
      ],
      answer: r`$y = 6 \pm \sqrt{x + 4}$ is not a function. With $x \ge 6$, $f^{-1}(x) = 6 + \sqrt{x + 4}$, domain $[-4, \infty)$.`,
    },
    {
      id: "ex-abs-no-solution",
      title: "Absolute value with x on both sides",
      difficulty: 4,
      problem: r`Solve $|2x - 1| = x - 4$.`,
      steps: [
        { text: "Positive case.", math: r`2x - 1 = x - 4 \;\Rightarrow\; x = -3` },
        { text: "Negative case: negate the whole right side.", math: r`2x - 1 = -(x - 4) = -x + 4 \;\Rightarrow\; 3x = 5 \;\Rightarrow\; x = \tfrac{5}{3}` },
        { text: r`Check $x = -3$: the left side is $|-7| = 7$ but the right side is $-3 - 4 = -7$. Fails.`, math: r`7 \ne -7` },
        { text: r`Check $x = \tfrac{5}{3}$: the left side is $\left|\tfrac{10}{3} - 1\right| = \tfrac{7}{3}$ and the right side is $\tfrac{5}{3} - 4 = -\tfrac{7}{3}$. Fails.`, math: r`\tfrac{7}{3} \ne -\tfrac{7}{3}` },
        { text: "The right side must be non-negative (x >= 4) for an absolute value to equal it, and neither candidate satisfies that." },
      ],
      answer: r`No solution ($\emptyset$): both candidates are extraneous.`,
    },
    {
      id: "ex-abs-ineq-review",
      title: "An absolute value inequality",
      difficulty: 4,
      problem: r`Solve $4|n - 1| + 3 \ge 19$ and write the answer in interval notation.`,
      steps: [
        { text: "Isolate the absolute value.", math: r`4|n - 1| \ge 16 \;\Rightarrow\; |n - 1| \ge 4` },
        { text: "Greater-than-or-equal is OR.", math: r`n - 1 \ge 4 \;\text{ or }\; n - 1 \le -4` },
        { text: "Solve each.", math: r`n \ge 5 \;\text{ or }\; n \le -3` },
        { text: "Check n = 6 (inside the solution) and n = 0 (in the gap).", math: r`4|5| + 3 = 23 \ge 19 \checkmark,\quad 4|-1| + 3 = 7 \not\ge 19` },
      ],
      answer: r`$(-\infty, -3] \cup [5, \infty)$`,
    },
  ],
  checkpoints: [
    { id: "cp-linear", afterSection: "recap-forms", question: { templateId: "u1.linear-forms.two-points", difficulty: 3 } },
    { id: "cp-quad", afterSection: "recap-forms", question: { templateId: "u1.quadratic-features.write-vertex-form", difficulty: 3 } },
    { id: "cp-domain", afterSection: "recap-forms", question: { templateId: "u1.domain-range.graph", difficulty: 3 } },
    { id: "cp-transform", afterSection: "recap-change", question: { templateId: "u1.transformations.write-equation", difficulty: 3 } },
    { id: "cp-inverse", afterSection: "recap-change", question: { templateId: "u1.inverse-algebraic.radical-power", difficulty: 3 } },
    { id: "cp-abs", afterSection: "recap-solve", question: { templateId: "u1.abs-equations.variable-right-side", difficulty: 3 } },
    { id: "cp-abs-ineq", afterSection: "recap-solve", question: { templateId: "u1.abs-inequalities.special-and-compound", difficulty: 3 } },
    { id: "cp-pw", afterSection: "recap-solve", question: { templateId: "u1.piecewise-graph.domain-range", difficulty: 3 } },
    {
      id: "cp-quick-check",
      afterSection: "strategy",
      question: {
        prompt: r`Which is the correct inverse relation of $f(x) = (x - 2)^2 + 1$, and is it a function?`,
        answer: {
          kind: "choice",
          correct: "b",
          options: [
            { id: "a", label: r`$y = 2 \pm \sqrt{x - 1}$ is a function.`, misconception: "domain-restriction", feedback: "The plus/minus gives two outputs for most x, so it is not a function." },
            { id: "b", label: r`$y = 2 \pm \sqrt{x - 1}$ is not a function.` },
            { id: "c", label: r`$y = 2 \pm \sqrt{x + 1}$ is not a function.`, misconception: "sign-error", feedback: "Undoing +1 means subtracting 1, so x - 1 is under the root." },
            { id: "d", label: r`$y = \dfrac{1}{(x - 2)^2 + 1}$ is a function.`, misconception: "inverse-procedure", feedback: "That is the reciprocal, not the inverse." },
          ],
        },
        answerDisplay: r`y = 2 \pm \sqrt{x - 1}\text{, not a function}`,
        hints: ["Swap x and y first.", r`Subtract 1, take $\pm\sqrt{\;}$, then add 2.`],
        solution: [
          { text: "Swap and solve.", math: r`x = (y - 2)^2 + 1 \;\Rightarrow\; y = 2 \pm \sqrt{x - 1}` },
          { text: "The parabola fails the horizontal line test, so the inverse is not a function unless you restrict the domain." },
        ],
      },
    },
  ],
  misconceptions: [
    { mistake: "Skipping the domain restriction when asked whether an inverse is a function.", why: "Whether the inverse is a function depends on whether the original is one-to-one.", fix: "Run the horizontal line test, then restrict the domain if needed.", id: "domain-restriction" },
    { mistake: "Not checking extraneous solutions in absolute value equations.", why: r`When the right side contains $x$, one case can make it negative.`, fix: "Substitute every candidate into the original equation.", id: "extraneous-solution" },
    { mistake: "Combining the ranges of the pieces incorrectly (or reading it from one piece).", why: "The range is the union of the outputs of all pieces.", fix: "List each piece's outputs separately, then merge." },
    { mistake: r`Reading the vertex of $y = a(x + 3)^2 + 1$ as $x = 3$.`, why: r`$x + 3 = x - (-3)$.`, fix: "Rewrite with a minus before reading h.", id: "transformation-direction" },
    { mistake: "Using AND for greater-than absolute value inequalities.", why: "Greater-than means far from the center on either side.", fix: "GREATOR: greater-than is OR; less-than is AND.", id: "inequality-direction" },
  ],
  practice: {
    templateIds: [
      "u1.linear-forms.two-points",
      "u1.linear-forms.standard-form",
      "u1.quadratic-solve.factoring",
      "u1.quadratic-solve.quadratic-formula",
      "u1.quadratic-features.features",
      "u1.quadratic-features.write-vertex-form",
      "u1.function-test.graph",
      "u1.domain-range.graph",
      "u1.domain-range.equation",
      "u1.interval-notation.convert",
      "u1.transformations.write-equation",
      "u1.transformations.f-rule",
      "u1.inverse-graph.horizontal-line-test",
      "u1.inverse-algebraic.linear",
      "u1.inverse-algebraic.radical-power",
      "u1.composition.expression",
      "u1.inverse-verify.compose-both",
      "u1.abs-equations.isolate-and-split",
      "u1.abs-equations.variable-right-side",
      "u1.abs-graphs.write-from-graph",
      "u1.abs-inequalities.solve-and-write",
      "u1.abs-inequalities.special-and-compound",
      "u1.piecewise-eval.evaluate",
      "u1.piecewise-graph.domain-range",
      "u1.systems-graphing.read-graph",
      "u1.systems-graphing.classify",
      "u1.systems-substitution.linear",
      "u1.systems-elimination.linear",
    ],
  },
  mastery: {
    templateIds: [
      "u1.linear-forms.two-points",
      "u1.quadratic-features.write-vertex-form",
      "u1.domain-range.graph",
      "u1.transformations.write-equation",
      "u1.inverse-algebraic.radical-power",
      "u1.abs-equations.variable-right-side",
      "u1.abs-inequalities.special-and-compound",
      "u1.piecewise-graph.domain-range",
      "u1.systems-graphing.read-graph",
    ],
    count: 5,
    difficulties: [2, 3, 4],
  },
  teacherNotes: r`Day 11 is the Unit 1 review packet, in which Mr. Gloade lets you choose some problems ("complete 2/3", "3/4", "4/6") and then check them against the test key. Use the forms $y = mx + b$, $a(x - p)(x - q)$, $a(x - h)^2 + k$ and $ax^2 + bx + c$, and write domain and range in interval notation (or set notation for discrete data). The test key is a student-sized scan with handwritten notes. Quadratic conversions in the packet use leading coefficients 1, -1, 4 and 5; absolute value problems include $|2x - 3| = 6x$ (extraneous), $4 - |p - 2| = -9$ and $-9 + 6|-3b + 1| = 33$; inequalities include $2|m - 6| \ge -4$ (all real numbers).`,
  corrections: [
    {
      source: "u1testkey.pdf, p.1 (#2c)",
      issue: r`The key's standard form for the graph through $(-3, 0)$, $(1, 0)$ and $(0, -2)$ is $y = -\tfrac{2}{3}x^2 + \tfrac{8}{3}x - 2$, which opens the wrong way and fails at $x = -3$.`,
      correction: r`Use $y = \tfrac{2}{3}(x + 3)(x - 1) = \tfrac{2}{3}x^2 + \tfrac{4}{3}x - 2$.`,
    },
    {
      source: "u1testkey.pdf, p.2 (#6d, y = x^2 - 12x + 32)",
      issue: r`The inverse $y = \pm\sqrt{x + 4} + 6$ is labeled "not a function (does not exist)".`,
      correction: r`The inverse relation exists but is not a function; restricting to $x \ge 6$ gives $y = \sqrt{x + 4} + 6$. Inverses are functions only for one-to-one originals or after a domain restriction.`,
    },
  ],
};
