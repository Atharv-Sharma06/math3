import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d1-linear-review",
  objectives: [
    "I can decide whether a table or an equation is linear by checking for a constant rate of change.",
    "I can find a slope from two points, a table or a graph, and find both intercepts as ordered pairs.",
    "I can write y = mx + b from two points, a table, a graph or a word problem.",
    "I can convert between slope-intercept form and standard form Ax + By = C.",
    "I can evaluate a linear model, solve it for an input, and explain the answer in a sentence with units.",
  ],
  intuition: r`A linear function changes by the same amount every time the input goes up by one. That constant change is the slope: how much the output moves for each 1-unit step in the input. The y-intercept is where the function starts, the value when $x = 0$. Once you know the start and the steady rate, you know the whole line.`,
  vocabulary: [
    { term: "Slope (rate of change)", definition: r`How much $y$ changes for each 1-unit increase in $x$: $m = \dfrac{y_2 - y_1}{x_2 - x_1}$.` },
    { term: "y-intercept", definition: r`The point where the graph crosses the $y$-axis. Plug in $x = 0$. Write it as an ordered pair, such as $(0, -4)$.` },
    { term: "x-intercept", definition: r`The point where the graph crosses the $x$-axis. Plug in $y = 0$. Write it as an ordered pair, such as $\left(\tfrac{8}{3}, 0\right)$.` },
    { term: "Slope-intercept form", definition: r`$y = mx + b$, where $m$ is the slope and $b$ is the $y$-intercept.` },
    { term: "Standard form", definition: r`$Ax + By = C$ with $A$, $B$, $C$ integers (and $A$ normally not negative).` },
    { term: "Linear function", definition: r`A function whose graph is a line: degree 1, with the same slope between every pair of points.` },
  ],
  formulaIds: ["u1.slope", "u1.slope-intercept", "u1.standard-form-line", "u1.point-slope", "u1.parallel-perpendicular"],
  sections: [
    {
      id: "linear-or-not",
      title: "Is it linear? Check every step",
      body: r`A table is linear only if $\dfrac{\Delta y}{\Delta x}$ is the **same for every pair of neighboring rows**. If the $x$-values skip by different amounts, the $y$-values must skip by proportionally different amounts.

An equation is linear when $x$ appears only to the first power (no $x^2$, no $\sqrt{x}$, no $x$ in a denominator). For example, $h(x) = 3 - \tfrac{x}{2}$ is linear, but $x^2 - 4$ is not.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["$x$", "$0$", "$1$", "$3$", "$6$"],
          rows: [
            ["$y$", "$4$", "$6$", "$10$", "$16$"],
            [r`$\Delta y / \Delta x$`, "", r`$\frac{2}{1} = 2$`, r`$\frac{4}{2} = 2$`, r`$\frac{6}{3} = 2$`],
          ],
          caption: "The x-steps are uneven (1, 2, 3), but every ratio is 2, so the table is linear.",
        },
      },
      callout: { tone: "warning", text: r`A constant change in $y$ is not enough. If $y$ goes up by 2 each row while $x$ jumps by 1, then by 3, the slope is changing and the table is **not** linear.` },
    },
    {
      id: "slope-intercepts",
      title: "Slope and intercepts",
      body: r`Slope uses two points: subtract the $y$-values and the $x$-values **in the same order**, then divide: $m = \dfrac{y_2 - y_1}{x_2 - x_1}$.

To find the $y$-intercept, plug zero into $x$. To find the $x$-intercept, plug zero into $y$. Always write intercepts as ordered pairs: $(0, b)$ and $(a, 0)$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-5, 6],
          y: [-7, 9],
          curves: [{ kind: "fn", expr: "-2*x+3", tone: "accent" }],
          points: [
            { x: -2, y: 7, label: "(-2, 7)" },
            { x: 4, y: -5, label: "(4, -5)" },
            { x: 0, y: 3, label: "(0, 3)", tone: "success" },
          ],
          caption: r`Slope = $\frac{-5 - 7}{4 - (-2)} = -2$. The line crosses the y-axis at $(0, 3)$.`,
        },
      },
    },
    {
      id: "write-equation",
      title: "Writing y = mx + b from two points",
      body: r`Find $m$ first. Then substitute **one** of the points into $y = mx + b$ and solve for $b$. Finally write the full equation with $m$ and $b$ filled in.

Check your equation by plugging in the *other* point. It should work too.`,
      visual: { kind: "graphing-calculator", props: { initial: ["0.3*x+12"] }, caption: r`Try changing the slope and intercept and watch the line pivot and slide.` },
    },
    {
      id: "standard-form",
      title: "Standard form and converting",
      body: r`Standard form is $Ax + By = C$. To convert to slope-intercept form, solve for $y$: move the $x$-term to the other side (its sign flips), then divide **every** term by the coefficient of $y$.

Going the other way, multiply by the common denominator to clear fractions so $A$, $B$ and $C$ are integers.`,
      callout: { tone: "teacher", text: r`Mr. Gloade's keys sometimes leave the leading coefficient negative (for example $-3x + 2y = -8$) and then also show the equivalent $3x - 2y = 8$. Both describe the same line.` },
    },
    {
      id: "models",
      title: "Linear models and interpretation",
      body: r`In a model such as $B(t) = 0.3t + 12$, the slope is the rate (bracelets per minute) and the intercept is the starting amount.

When you evaluate or solve, finish with a sentence that names the quantity and its units: "After 40 minutes, 24 bracelets have been made."`,
    },
    {
      id: "parallel-perp",
      title: "Parallel and perpendicular lines (extension)",
      body: r`Parallel lines have equal slopes. Perpendicular lines have slopes that are **negative reciprocals**: $m_1 \cdot m_2 = -1$.

To write a line through a point parallel or perpendicular to a given line, find the needed slope first, then use $y - y_1 = m(x - x_1)$.`,
    },
  ],
  examples: [
    {
      id: "ex-table-linear",
      title: "Linear table to equation",
      difficulty: 1,
      problem: r`The table gives $x = 0, 2, 5, 9$ and $y = 3, 7, 13, 21$. Is it linear? If so, write the equation.`,
      steps: [
        { text: r`Compute $\Delta y / \Delta x$ for each neighboring pair of rows.`, math: r`\frac{7-3}{2-0} = 2,\quad \frac{13-7}{5-2} = 2,\quad \frac{21-13}{9-5} = 2` },
        { text: "All ratios match, so the table is linear with slope 2." },
        { text: r`The row with $x = 0$ gives the $y$-intercept directly: $b = 3$.`, math: r`y = 2x + 3` },
        { text: r`Check with the last row: $2(9) + 3 = 21$.`, math: r`2(9) + 3 = 21 \checkmark` },
      ],
      answer: r`Yes, it is linear: $y = 2x + 3$.`,
    },
    {
      id: "ex-two-points",
      title: "Equation from two points",
      difficulty: 2,
      problem: r`Write the equation of the line through $(-2, 7)$ and $(4, -5)$.`,
      steps: [
        { text: "Find the slope using the same order in the numerator and denominator.", math: r`m = \frac{-5 - 7}{4 - (-2)} = \frac{-12}{6} = -2` },
        { text: r`Substitute $m$ and the point $(-2, 7)$ into $y = mx + b$.`, math: r`7 = -2(-2) + b` },
        { text: "Solve for b.", math: r`7 = 4 + b \;\Rightarrow\; b = 3` },
        { text: "Write the equation and check with the other point.", math: r`y = -2x + 3,\qquad -2(4) + 3 = -5 \checkmark` },
      ],
      answer: r`$y = -2x + 3$`,
    },
    {
      id: "ex-standard-convert",
      title: "Convert from standard form and find intercepts",
      difficulty: 3,
      problem: r`For $5x - 3y = 12$, write the slope-intercept form and both intercepts.`,
      steps: [
        { text: "Subtract 5x from both sides. Moving 5x flips its sign.", math: r`-3y = -5x + 12` },
        { text: r`Divide **every** term by $-3$.`, math: r`y = \frac{5}{3}x - 4` },
        { text: r`$y$-intercept: plug in $x = 0$.`, math: r`(0, -4)` },
        { text: r`$x$-intercept: plug $y = 0$ into the standard form and solve.`, math: r`5x = 12 \;\Rightarrow\; x = \frac{12}{5}, \quad \left(\tfrac{12}{5}, 0\right)` },
      ],
      answer: r`$y = \tfrac{5}{3}x - 4$; intercepts $(0, -4)$ and $\left(\tfrac{12}{5}, 0\right)$.`,
    },
    {
      id: "ex-model",
      title: "A linear model in context",
      difficulty: 4,
      problem: r`A shop already has 12 bracelets made and makes 3 more every 10 minutes. Write $B(t)$, the number of bracelets after $t$ minutes. Find $B(40)$ and the time when $B(t) = 45$.`,
      steps: [
        { text: r`The rate is 3 bracelets per 10 minutes, so the slope is 0.3. The starting amount is 12.`, math: r`B(t) = 0.3t + 12` },
        { text: r`Evaluate at $t = 40$.`, math: r`B(40) = 0.3(40) + 12 = 24` },
        { text: r`Solve $B(t) = 45$ by undoing the addition, then the multiplication.`, math: r`0.3t + 12 = 45 \;\Rightarrow\; 0.3t = 33 \;\Rightarrow\; t = 110` },
        { text: "Interpret with units." },
      ],
      answer: r`$B(t) = 0.3t + 12$. After 40 minutes there are 24 bracelets, and there are 45 bracelets after 110 minutes.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-slope",
      afterSection: "slope-intercepts",
      question: {
        prompt: r`Find the slope of the line through $(1, 5)$ and $(4, -1)$.`,
        answer: { kind: "numeric", value: -2, exact: "-2", display: "-2" },
        answerDisplay: "-2",
        hints: [r`Use $\dfrac{y_2 - y_1}{x_2 - x_1}$ and keep the same point first in both.`, r`The change in $y$ is $-1 - 5$ and the change in $x$ is $4 - 1$.`],
        solution: [
          { text: "Subtract in the same order.", math: r`m = \frac{-1 - 5}{4 - 1} = \frac{-6}{3}` },
          { text: "Simplify.", math: r`m = -2` },
        ],
        distractors: [
          { value: "2", misconception: "sign-error", feedback: "The line goes down as x increases, so the slope is negative." },
          { value: "-1/2", misconception: "formula-confusion", feedback: "That is run over rise. Slope is rise over run." },
        ],
      },
    },
    { id: "cp-two-points", afterSection: "write-equation", question: { templateId: "u1.linear-forms.two-points", difficulty: 2 } },
    {
      id: "cp-standard",
      afterSection: "standard-form",
      question: {
        prompt: r`What is the slope of the line $4x + 2y = 10$?`,
        answer: { kind: "choice", correct: "b", options: [{ id: "a", label: "$2$", misconception: "sign-error" }, { id: "b", label: "$-2$" }, { id: "c", label: "$5$", misconception: "formula-confusion" }, { id: "d", label: "$-4$", misconception: "fraction-arithmetic" }] },
        answerDisplay: "-2",
        hints: [r`Solve for $y$ first.`, r`Divide every term by 2 after moving $4x$.`],
        solution: [
          { text: "Solve for y.", math: r`2y = -4x + 10` },
          { text: "Divide every term by 2.", math: r`y = -2x + 5` },
        ],
      },
    },
    { id: "cp-model", afterSection: "models", question: { templateId: "u1.linear-forms.word-model", difficulty: 3 } },
  ],
  misconceptions: [
    { mistake: r`Calling a table linear because the $y$-values rise by the same amount, even though the $x$-values do not.`, why: r`Slope compares the change in y to the change in x. Uneven x-steps with equal y-steps mean the ratio is changing.`, fix: r`Compute $\Delta y / \Delta x$ for every pair of rows and compare the ratios.`, id: "concept-misread" },
    { mistake: r`Subtracting in one order on top and the other order on the bottom: $\frac{y_2 - y_1}{x_1 - x_2}$.`, why: "That gives the opposite sign for the slope.", fix: "Pick a first point and a second point, then use that same order for both subtractions.", id: "sign-error" },
    { mistake: r`Forgetting the sign change when solving $3x - 2y = 9$ for $y$ and writing $y = \tfrac{3}{2}x + \tfrac{9}{2}$.`, why: "Moving 3x flips its sign, and dividing by -2 flips every sign again.", fix: r`Write $-2y = -3x + 9$, then divide each term: $y = \tfrac{3}{2}x - \tfrac{9}{2}$.`, id: "sign-error" },
    { mistake: r`Reporting the $x$-intercept as just a number, or mixing up which intercept is which.`, why: "An intercept is a point. The y-intercept has x = 0; the x-intercept has y = 0.", fix: r`Write $(0, b)$ for the y-intercept and $(a, 0)$ for the x-intercept.` },
    { mistake: r`Writing $B(35) = 36$ with no explanation.`, why: "A model answer needs units and meaning, or it is just a number.", fix: "Write a sentence: after 35 minutes, 36 bracelets have been made." },
  ],
  practice: {
    templateIds: [
      "u1.linear-forms.two-points",
      "u1.linear-forms.standard-form",
      "u1.linear-forms.parallel-perpendicular",
      "u1.linear-forms.table",
      "u1.linear-forms.word-model",
      "f.solve-linear.multi-step",
      "f.fractions.add-subtract",
      "f.integer-signs.arithmetic",
    ],
  },
  mastery: { templateIds: ["u1.linear-forms.two-points", "u1.linear-forms.standard-form", "u1.linear-forms.table", "u1.linear-forms.word-model"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade writes slope as $m = \frac{y_2 - y_1}{x_2 - x_1}$ and finds the $y$-intercept by "plugging zero into $x$". To find $b$ he substitutes a point into $y = mx + b$ (for example $5 = 3(4) + b$). For tables he checks the change in $y$ over the change in $x$ for every neighboring pair, including uneven $x$-steps. Intercepts are written as ordered pairs. For contextual models he uses function notation such as $B(t)$ and always writes an interpretation sentence with units. Homework 1 covers slope-intercept vs standard form, intercepts, converting forms, and finding where two or three lines intersect (that part is revisited in Day 10).`,
  supplemental: [
    {
      title: "Point-slope form, parallel and perpendicular lines",
      body: r`**Point-slope form** $y - y_1 = m(x - x_1)$ lets you write a line the moment you know a slope and one point, without solving for $b$. Example: slope $-\tfrac{1}{2}$ through $(4, 3)$ gives $y - 3 = -\tfrac{1}{2}(x - 4)$, which simplifies to $y = -\tfrac{1}{2}x + 5$.

**Parallel** lines have the same slope. **Perpendicular** lines have slopes whose product is $-1$. A line perpendicular to $y = \tfrac{2}{3}x + 1$ has slope $-\tfrac{3}{2}$.`,
      reason: "Linear equation review beyond forms (parallel/perpendicular lines, point-slope form) is not in Mr. Gloade's Unit 1 materials, but it is in the NC Math 3 prerequisites and is needed in later units (for example classifying quadrilaterals in Unit 5).",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Skills You Need All Year, “Picking the right model from a table”",
      issue: "The difference and ratio tests are given without saying the $x$-values must be equally spaced.",
      correction: "Check that $x$ goes up by the same step first. Constant first differences mean linear, constant ratios mean exponential, constant second differences mean quadratic, all for equally spaced $x$.",
    },
    {
      source: "Day 1-2 Linear and Quad Notes key.pdf, p.1 (Q1d)",
      issue: r`The explanation says "the change in $x$ doubles the change in $g(x)$". In the table the outputs change by 2, 4, 6, 8, 10 while $x$ changes by 1, 2, 3, 4, 5.`,
      correction: r`The change in $g(x)$ is **twice** the change in $x$ (a constant slope of 2), so the function is linear.`,
    },
  ],
};
