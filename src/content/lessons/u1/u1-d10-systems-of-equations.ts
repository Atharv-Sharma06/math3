import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d10-systems-of-equations",
  objectives: [
    "I can solve a system of two linear equations by graphing and write the solution as an ordered pair.",
    "I can rewrite equations in slope-intercept form so they are quick to graph.",
    "I can tell from the slopes and intercepts whether a system has one, none or infinitely many solutions.",
    "I can check a solution in both equations.",
    "I can solve systems by substitution and elimination, including a linear-quadratic system (supplemental).",
  ],
  intuition: r`Each equation in a system is a rule that picks out a set of points, and for a line that set is the whole line. A solution to the system must satisfy **both** rules at once, so it must lie on both lines: it is where they cross. Two lines can cross once, never (parallel) or everywhere (the same line).`,
  vocabulary: [
    { term: "System of equations", definition: "Two or more equations considered together." },
    { term: "Solution of a system", definition: "An ordered pair $(x, y)$ that makes every equation true, a point on every graph." },
    { term: "Parallel lines", definition: "Same slope, different y-intercepts: no intersection, so no solution." },
    { term: "Coincident lines", definition: "The same line written two ways: infinitely many solutions." },
    { term: "Substitution", definition: "Replace one variable with an expression from the other equation." },
    { term: "Elimination", definition: "Add or subtract equations (after scaling) so that one variable cancels." },
  ],
  formulaIds: ["u1.system-cases", "u1.substitution", "u1.elimination"],
  sections: [
    {
      id: "graphing-method",
      title: "Solve by graphing",
      body: r`1. Rewrite each equation as $y = mx + b$.
2. Graph both lines (start at the intercept, then use rise over run).
3. Circle the point where they cross and write it as an ordered pair.
4. **Check** the pair in both original equations.

A poorly scaled graph can hide the exact crossing point, so always verify with algebra.`,
      visual: { kind: "systems-explorer", props: { mode: "linear" }, caption: "Move the lines and watch the intersection." },
    },
    {
      id: "three-cases",
      title: "One, none or infinitely many",
      body: r`Compare slopes and intercepts after writing both lines as $y = mx + b$:

- different slopes: exactly **one** solution,
- same slope, different intercepts: **no** solution (parallel; write $\emptyset$),
- same slope and same intercept: **infinitely many** solutions (the same line).`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-5, 5],
          y: [-8, 6],
          curves: [
            { kind: "fn", expr: "3*x-2", tone: "accent" },
            { kind: "fn", expr: "3*x-4", tone: "success" },
          ],
          caption: "y = 3x - 2 and y = 3x - 4 have the same slope and different intercepts: parallel, no solution.",
        },
      },
      callout: { tone: "warning", text: r`Do not say "none" when the equations describe the same line. Coincident lines have **infinitely many** solutions.` },
    },
    {
      id: "substitution",
      title: "Substitution (supplemental)",
      body: r`When one equation is solved for a variable (like $y = 2x - 1$), replace that variable in the other equation. You get a one-variable equation, solve it, then back-substitute for the other variable.

Substitution is the right choice when a variable already has coefficient 1 or is already isolated.`,
      callout: { tone: "note", text: "Supplemental: Mr. Gloade's Day 10 only teaches graphing. This method is added because the exact answer does not depend on reading a graph." },
    },
    {
      id: "elimination",
      title: "Elimination (supplemental)",
      body: r`Line up the equations in standard form. Multiply one or both by numbers so a variable has opposite coefficients, then **add** the equations to cancel it. Solve for the remaining variable and substitute back.

Elimination is best when both equations are in standard form and nothing is isolated.`,
      visual: { kind: "graphing-calculator", props: { initial: ["(10-3*x)/4", "(5*x-8)/2"] }, caption: "The system 3x + 4y = 10 and 5x - 2y = 8: the crossing point is (2, 1)." },
    },
    {
      id: "linear-quadratic",
      title: "A line and a parabola (supplemental)",
      body: r`Set the two expressions for $y$ equal, move everything to one side and solve the resulting quadratic. Each real solution $x$ gives one intersection point (substitute into the **linear** equation to get $y$).

Two solutions: the line cuts the parabola twice. One solution: it is tangent. None: they never meet.`,
      visual: { kind: "systems-explorer", props: { mode: "linear-quadratic" }, caption: "Slide the line and watch the number of intersections change." },
    },
  ],
  examples: [
    {
      id: "ex-graph-system",
      title: "Graph and read the intersection",
      difficulty: 1,
      problem: r`Solve by graphing: $y = \tfrac{1}{2}x + 1$ and $y = -x + 7$.`,
      diagram: {
        type: "graph",
        x: [-2, 10],
        y: [-2, 9],
        curves: [{ kind: "fn", expr: "0.5*x+1", tone: "accent" }, { kind: "fn", expr: "-x+7", tone: "success" }],
        points: [{ x: 4, y: 3, label: "(4, 3)" }],
      },
      steps: [
        { text: r`Line 1: start at $(0, 1)$, then rise 1 and run 2. Line 2: start at $(0, 7)$ and go down 1 for each 1 right.` },
        { text: "They cross at (4, 3). Verify algebraically rather than trusting the picture." },
        { text: "Check the first equation.", math: r`\tfrac{1}{2}(4) + 1 = 3 \checkmark` },
        { text: "Check the second equation.", math: r`-4 + 7 = 3 \checkmark` },
      ],
      answer: r`$(4, 3)$`,
    },
    {
      id: "ex-standard-system",
      title: "Rewrite standard form first",
      difficulty: 2,
      problem: r`Solve by graphing: $2x + 3y = 12$ and $x - y = 1$.`,
      steps: [
        { text: "Solve each for y so you can graph quickly.", math: r`3y = -2x + 12 \Rightarrow y = -\tfrac{2}{3}x + 4,\qquad y = x - 1` },
        { text: "Graph. The first line starts at (0, 4) and goes down 2 for every 3 right; the second starts at (0, -1) with slope 1. They cross at (3, 2)." },
        { text: "Check in the ORIGINAL equations.", math: r`2(3) + 3(2) = 12 \checkmark,\qquad 3 - 2 = 1 \checkmark` },
      ],
      answer: r`$(3, 2)$`,
    },
    {
      id: "ex-parallel-coincident",
      title: "No solution or infinitely many?",
      difficulty: 3,
      problem: r`How many solutions? (a) $y = 3x - 2$ and $6x - 2y = 8$ (b) $y = 3x - 2$ and $6x - 2y = 4$.`,
      steps: [
        { text: "Solve each second equation for y. For (a):", math: r`-2y = -6x + 8 \;\Rightarrow\; y = 3x - 4` },
        { text: "Same slope 3, different intercepts (-2 vs -4): parallel lines, so (a) has no solution, written as the empty set." },
        { text: "For (b):", math: r`-2y = -6x + 4 \;\Rightarrow\; y = 3x - 2` },
        { text: "This is exactly y = 3x - 2, the same line, so every point on it is a solution." },
      ],
      answer: r`(a) no solution, $\emptyset$. (b) infinitely many solutions.`,
    },
    {
      id: "ex-substitution",
      title: "Substitution",
      difficulty: 3,
      problem: r`Solve $y = 2x - 1$ and $3x + 2y = 12$ by substitution.`,
      steps: [
        { text: "y is already isolated, so replace y in the second equation with 2x - 1.", math: r`3x + 2(2x - 1) = 12` },
        { text: "Distribute and combine like terms.", math: r`3x + 4x - 2 = 12 \;\Rightarrow\; 7x = 14 \;\Rightarrow\; x = 2` },
        { text: "Substitute back into the isolated equation.", math: r`y = 2(2) - 1 = 3` },
        { text: "Check in both equations.", math: r`3(2) + 2(3) = 12 \checkmark,\quad 3 = 2(2) - 1 \checkmark` },
      ],
      answer: r`$(2, 3)$`,
    },
    {
      id: "ex-elimination",
      title: "Elimination",
      difficulty: 4,
      problem: r`Solve $3x + 4y = 10$ and $5x - 2y = 8$.`,
      steps: [
        { text: "Multiply the second equation by 2 so the y-terms are +4y and -4y.", math: r`10x - 4y = 16` },
        { text: "Add the equations; the y terms cancel.", math: r`13x = 26 \;\Rightarrow\; x = 2` },
        { text: "Substitute x = 2 into the first equation.", math: r`6 + 4y = 10 \;\Rightarrow\; y = 1` },
        { text: "Check in the other original equation.", math: r`5(2) - 2(1) = 8 \checkmark` },
      ],
      answer: r`$(2, 1)$`,
    },
    {
      id: "ex-linear-quadratic",
      title: "Linear-quadratic system",
      difficulty: 5,
      problem: r`Solve $y = x^2 - 2x - 3$ and $y = x + 1$.`,
      steps: [
        { text: "Both are equal to y, so set the right sides equal.", math: r`x^2 - 2x - 3 = x + 1` },
        { text: "Move everything to one side and factor.", math: r`x^2 - 3x - 4 = 0 \;\Rightarrow\; (x - 4)(x + 1) = 0` },
        { text: "Solve for x.", math: r`x = 4 \quad\text{or}\quad x = -1` },
        { text: "Find each y from the linear equation.", math: r`y = 4 + 1 = 5,\qquad y = -1 + 1 = 0` },
        { text: "Check both points in the parabola.", math: r`4^2 - 8 - 3 = 5 \checkmark,\qquad 1 + 2 - 3 = 0 \checkmark` },
      ],
      answer: r`$(4, 5)$ and $(-1, 0)$`,
    },
  ],
  checkpoints: [
    {
      id: "cp-point",
      afterSection: "graphing-method",
      question: {
        prompt: r`Solve the system $y = x + 2$ and $y = -2x + 8$.`,
        answer: { kind: "point", x: 2, y: 4, display: "(2, 4)" },
        answerDisplay: "(2, 4)",
        hints: ["At the intersection, both y-values are equal.", r`Solve $x + 2 = -2x + 8$ for $x$, then find $y$.`],
        solution: [
          { text: "Set the two expressions for y equal.", math: r`x + 2 = -2x + 8 \;\Rightarrow\; 3x = 6 \;\Rightarrow\; x = 2` },
          { text: "Find y from either equation.", math: r`y = 2 + 2 = 4` },
        ],
        distractors: [
          { value: "(4, 2)", misconception: "concept-misread", feedback: "That swaps the coordinates. A solution is written (x, y)." },
        ],
        inputHint: "Enter a point like (2, 5)",
      },
    },
    { id: "cp-read-graph", afterSection: "graphing-method", question: { templateId: "u1.systems-graphing.read-graph", difficulty: 1 } },
    { id: "cp-classify", afterSection: "three-cases", question: { templateId: "u1.systems-graphing.classify", difficulty: 2 } },
    { id: "cp-sub", afterSection: "substitution", question: { templateId: "u1.systems-substitution.linear", difficulty: 2 } },
    { id: "cp-elim", afterSection: "elimination", question: { templateId: "u1.systems-elimination.linear", difficulty: 2 } },
    { id: "cp-lq", afterSection: "linear-quadratic", question: { templateId: "u1.systems-substitution.linear-quadratic", difficulty: 4 } },
  ],
  misconceptions: [
    { mistake: "Graphing a standard-form equation without converting, and plotting the wrong intercepts.", why: "The numbers in Ax + By = C are not the slope and the y-intercept.", fix: r`Solve for $y$ first (or find both intercepts), and then graph.`, id: "sign-error" },
    { mistake: "Reading the intersection from a poorly scaled graph and writing an approximate point.", why: "A graph can look like it crosses at (4, 3) when it really crosses at (4.2, 3).", fix: "Check the point in both equations, and use substitution or elimination when the graph is unclear." },
    { mistake: "Skipping the check.", why: "A solution must work in BOTH equations; one wrong line or arithmetic slip makes it fail.", fix: "Substitute the ordered pair into both original equations.", id: "arithmetic" },
    { mistake: "Writing 'no solution' for two equations that describe the same line.", why: "Coincident lines share every point.", fix: "Same slope and same intercept means infinitely many solutions." },
    { mistake: "In elimination, multiplying only one side of an equation (or only one term) by a number.", why: "Multiplying must be applied to every term on both sides to keep the equation equivalent.", fix: "Distribute the multiplier to every term, including the constant.", id: "distribution" },
    { mistake: r`Stopping after the first $x$ in a linear-quadratic system.`, why: "A quadratic can have two solutions, and each one is a different intersection point.", fix: r`Solve the quadratic completely, then find a $y$ for every $x$ using the linear equation.`, id: "missed-solution" },
  ],
  practice: {
    templateIds: [
      "u1.systems-graphing.read-graph",
      "u1.systems-graphing.classify",
      "u1.systems-substitution.linear",
      "u1.systems-substitution.linear-quadratic",
      "u1.systems-elimination.linear",
      "u1.systems-elimination.word-problem",
      "u1.linear-forms.standard-form",
      "f.solve-linear.multi-step",
    ],
  },
  mastery: { templateIds: ["u1.systems-graphing.read-graph", "u1.systems-graphing.classify", "u1.systems-substitution.linear", "u1.systems-elimination.linear"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Day 10 is graphing only. Mr. Gloade has students rewrite each equation as $y = mx + b$, graph both lines, circle the intersection and write it as an ordered pair. Parallel lines (same slope, different intercept) give "no solution", written with the empty-set symbol. The solutions are lattice points, sometimes far from the origin (for example $x = 9$ or $12$), and the homework (a 4-page Kuta sheet with 8 systems, the last two pages are answers) mixes slope-intercept, standard form, scrambled forms and fractional slopes. Substitution and elimination are not taught in these materials.`,
  supplemental: [
    {
      title: "Substitution and elimination",
      body: r`Both algebraic methods give exact answers and work even when the intersection is not a neat lattice point. Use **substitution** when one variable is already isolated or has coefficient 1; use **elimination** when both equations are in standard form. For parallel lines the algebra collapses to a false statement like $0 = -6$ (no solution); for the same line it collapses to a true statement like $0 = 0$ (infinitely many solutions).`,
      reason: "The research shows Day 10 teaches graphing only. The student asked for substitution and elimination, and NC Math 3 expects solving linear systems algebraically, so they are taught here and labeled as supplemental.",
    },
    {
      title: "Linear-quadratic systems",
      body: r`To solve a line and a parabola, set the two $y$-expressions equal and solve the quadratic. The number of real solutions of that quadratic (use the discriminant) tells the number of intersection points: 2, 1 (tangent) or 0.`,
      reason: "Nonlinear systems are a research coverage gap; they appear in the NC Math 3 standards and in later units (such as circles and lines).",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 1, Day 10",
      issue: "The guide's Day 10 teaches substitution and elimination.",
      correction: "Mr. Gloade's Day 10 solves systems by graphing. Substitution and elimination are supplemental here.",
    },
  ],
};
