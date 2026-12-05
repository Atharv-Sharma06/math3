import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d4-transformations",
  objectives: [
    "I can name the parent function of an equation (linear, quadratic, square root, absolute value, exponential).",
    "I can describe translations, reflections and dilations from an equation and graph the result from key points.",
    "I can write an equation from a verbal description or a graph.",
    "I can write the new rule for f(x) + k, f(x - h), a f(x), -f(x) and f(-x), and expand it.",
  ],
  intuition: r`Every function in this course is a parent function that has been moved or resized. Changes made **outside** the function (to the output) behave the way you expect: $+4$ moves up, a minus sign flips over the $x$-axis. Changes made **inside** (to the input) do the opposite or inverse thing: $x + 3$ moves left. If you track a few key points of the parent through the changes, you can sketch any transformed graph.`,
  vocabulary: [
    { term: "Parent function", definition: r`The simplest function of a family: $y = x$, $y = x^2$, $y = \sqrt{x}$, $y = |x|$, $y = b^x$.` },
    { term: "Translation", definition: "A slide: up/down (k) or left/right (h) with no change in shape." },
    { term: "Reflection", definition: r`A flip. $-f(x)$ flips over the $x$-axis; $f(-x)$ flips over the $y$-axis.` },
    { term: "Vertical dilation", definition: r`Multiplying outputs by $a$: stretch if $|a| > 1$, shrink (compression) if $0 < |a| < 1$.` },
    { term: "Horizontal dilation", definition: r`Replacing $x$ with $bx$: it compresses by a factor of $\frac{1}{|b|}$ (stretches if $|b| < 1$).` },
    { term: "Key points", definition: "A few easy-to-track points of the parent (like the vertex and two others) that you move to graph the new function." },
  ],
  formulaIds: ["u1.transformation-general", "u1.reflections"],
  sections: [
    {
      id: "parents",
      title: "The parent functions",
      body: r`Learn the shape of each parent and 3 key points: $y = x$ passes through $(0,0), (1,1)$; $y = x^2$ through $(0,0), (1,1), (2,4)$; $y = \sqrt{x}$ through $(0,0), (1,1), (4,2)$; $y = |x|$ through $(0,0), (1,1), (-1,1)$; $y = b^x$ through $(0,1), (1,b)$.

The teacher draws the parent as a dashed graph and the transformed function as solid.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-4, 5],
          y: [-2, 6],
          curves: [
            { kind: "fn", expr: "x", tone: "muted", label: "x" },
            { kind: "fn", expr: "x^2", tone: "accent", label: "x^2" },
            { kind: "fn", expr: "sqrt(x)", domain: [0, 5], tone: "success", label: "sqrt(x)" },
            { kind: "fn", expr: "abs(x)", tone: "warning", label: "|x|" },
          ],
          caption: r`Four parent graphs through the origin: line, parabola, square root and absolute value.`,
        },
      },
    },
    {
      id: "outside-changes",
      title: "Changes outside: up, down, flip, stretch",
      body: r`$f(x) + k$ moves the graph up $k$ (down if $k < 0$). $a \cdot f(x)$ multiplies every $y$-value by $a$: it stretches vertically if $|a| > 1$ and shrinks if $0 < |a| < 1$. A negative $a$ also flips the graph over the $x$-axis.

For $y = -(x + 3)^2 + 6$ the $-$ out front says reflect over the $x$-axis and the $+6$ says up 6.`,
      visual: { kind: "transformation-explorer", props: { parent: "x^2" }, caption: r`Drag the sliders for $a$ and $k$ and watch the vertex and the width.` },
    },
    {
      id: "inside-changes",
      title: "Changes inside: the opposite direction",
      body: r`Inside changes act on $x$ **before** the function, so they work backward. $f(x - h)$ moves right $h$; $f(x + 3)$ moves **left** 3. A reflection over the $y$-axis is $f(-x)$.

Quick test: to get the same output as the parent's $x = 0$, you need $x - 3 = 0$, so the point $x = 3$ takes over. That is why $f(x - 3)$ shifts right.`,
      callout: { tone: "warning", text: r`$-f(x)$ and $f(-x)$ are different flips. $-f(x)$ flips over the $x$-axis (outputs change sign); $f(-x)$ flips over the $y$-axis (inputs change sign).` },
    },
    {
      id: "write-it",
      title: "Writing equations and new rules",
      body: r`For a graph or description, build $y = a\,f(x - h) + k$: find $(h, k)$ from where the parent's key point moved, then use another point to find $a$.

For a new rule in terms of $f(x)$, substitute into $f$ first, then do the arithmetic. If $f(x) = 4x + 1$, then $f(x + 2) = 4(x + 2) + 1 = 4x + 9$, and the dilation $3f(x) = 12x + 3$ multiplies **every** term.`,
    },
  ],
  examples: [
    {
      id: "ex-describe",
      title: "Describe from the equation",
      difficulty: 1,
      problem: r`Name the parent function and the transformations in $y = -(x + 3)^2 + 6$. What is the vertex?`,
      steps: [
        { text: r`The squared binomial tells us the parent is the quadratic $y = x^2$.` },
        { text: r`$x + 3$ inside: horizontal shift opposite the sign, so left 3.` },
        { text: "The negative out front reflects over the x-axis; the +6 shifts up 6." },
        { text: r`The parent vertex $(0, 0)$ moves to $(-3, 6)$ and the graph opens down.`, math: r`(0, 0) \to (-3, 6)` },
      ],
      answer: r`Parent $y = x^2$; reflect over the $x$-axis, left 3, up 6. Vertex $(-3, 6)$.`,
    },
    {
      id: "ex-sqrt-write",
      title: "Write from a description",
      difficulty: 2,
      problem: r`Write the equation of the square root function shifted left 7 and down 3, and give its domain and range.`,
      steps: [
        { text: r`Start from $y = \sqrt{x}$. Left 7 puts $x + 7$ inside the root.`, math: r`y = \sqrt{x + 7}` },
        { text: "Down 3 subtracts 3 outside.", math: r`y = \sqrt{x + 7} - 3` },
        { text: r`The radicand must be non-negative: $x + 7 \ge 0$, so $x \ge -7$.`, math: r`\text{domain } [-7, \infty)` },
        { text: r`The root is at least 0, so $y \ge -3$.`, math: r`\text{range } [-3, \infty)` },
      ],
      answer: r`$y = \sqrt{x + 7} - 3$; domain $[-7, \infty)$, range $[-3, \infty)$.`,
    },
    {
      id: "ex-f-rule",
      title: "New rules in terms of f",
      difficulty: 3,
      problem: r`Let $f(x) = 4x + 1$. Write $3f(x)$, $f(x) - 5$, $f(x + 2)$, $-f(x)$ and $f(-x)$.`,
      steps: [
        { text: "A dilation multiplies the whole rule, so distribute.", math: r`3f(x) = 3(4x + 1) = 12x + 3` },
        { text: "A vertical shift changes only the output.", math: r`f(x) - 5 = 4x + 1 - 5 = 4x - 4` },
        { text: "A horizontal shift substitutes x + 2 for x.", math: r`f(x + 2) = 4(x + 2) + 1 = 4x + 9` },
        { text: "Flip over the x-axis: negate the whole output.", math: r`-f(x) = -(4x + 1) = -4x - 1` },
        { text: "Flip over the y-axis: substitute -x.", math: r`f(-x) = 4(-x) + 1 = -4x + 1` },
      ],
      answer: r`$3f(x) = 12x + 3$, $f(x) - 5 = 4x - 4$, $f(x + 2) = 4x + 9$, $-f(x) = -4x - 1$, $f(-x) = -4x + 1$.`,
    },
    {
      id: "ex-quad-key-points",
      title: "Write and graph with key points",
      difficulty: 4,
      problem: r`Start with $y = x^2$. Apply a vertical shrink of $\tfrac{1}{2}$, shift right 4 and down 6. Write the equation and find the images of $(0,0)$, $(2,4)$ and $(-2, 4)$.`,
      steps: [
        { text: "Build y = a f(x - h) + k with a = 1/2, h = 4, k = -6.", math: r`g(x) = \frac{1}{2}(x - 4)^2 - 6` },
        { text: "For each key point (x, y): the new x is x + 4 and the new y is y/2 - 6.", math: r`(0,0) \to (4, -6)` },
        { text: "Move the other two key points the same way.", math: r`(2, 4) \to (6, -4),\quad (-2, 4) \to (2, -4)` },
        { text: r`Verify with the equation: $g(6) = \frac{1}{2}(4) - 6 = -4$.`, math: r`g(6) = -4 \checkmark` },
      ],
      answer: r`$g(x) = \tfrac{1}{2}(x - 4)^2 - 6$ with key points $(4, -6)$, $(6, -4)$ and $(2, -4)$.`,
    },
    {
      id: "ex-sqrt-combo",
      title: "Reading a horizontal compression (Honors)",
      difficulty: 5,
      problem: r`Describe $h(x) = -\sqrt{2x + 4} + 1$ as a transformation of $\sqrt{x}$ and find its domain and range.`,
      steps: [
        { text: r`Factor the inside so $x$ stands alone: $2x + 4 = 2(x + 2)$.`, math: r`h(x) = -\sqrt{2(x + 2)} + 1` },
        { text: r`The 2 inside is a horizontal compression by $\tfrac{1}{2}$; $x + 2$ is a shift left 2.` },
        { text: "The minus out front reflects over the x-axis and +1 shifts up 1." },
        { text: r`Track $(0,0)$: $2x + 4 = 0$ gives $x = -2$, and $h(-2) = 1$, so the start is $(-2, 1)$. Track $(4, 2)$: $2x + 4 = 4$ gives $x = 0$ and $h(0) = -2 + 1 = -1$.`, math: r`(-2, 1) \text{ and } (0, -1)` },
        { text: r`The radicand needs $2x + 4 \ge 0$, so $x \ge -2$. Outputs go down from 1.`, math: r`\text{domain } [-2, \infty),\quad \text{range } (-\infty, 1]` },
      ],
      answer: r`Compress horizontally by $\tfrac{1}{2}$, left 2, reflect over the $x$-axis, up 1. Domain $[-2, \infty)$, range $(-\infty, 1]$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-direction",
      afterSection: "inside-changes",
      question: {
        prompt: r`How does the graph of $y = (x - 5)^2$ compare with the graph of $y = x^2$?`,
        answer: {
          kind: "choice",
          correct: "b",
          options: [
            { id: "a", label: "It moves 5 units left.", misconception: "transformation-direction", feedback: "x - 5 = 0 happens at x = 5, so the graph moves right." },
            { id: "b", label: "It moves 5 units right." },
            { id: "c", label: "It moves 5 units up.", misconception: "transformation-direction", feedback: "A change inside the parentheses is horizontal, not vertical." },
            { id: "d", label: "It moves 5 units down.", misconception: "transformation-direction", feedback: "A change inside the parentheses is horizontal, not vertical." },
          ],
        },
        answerDisplay: r`\text{right } 5`,
        hints: ["Which x-value makes the inside equal 0?", r`The vertex of $x^2$ is at $x = 0$. Where is the vertex of $(x - 5)^2$?`],
        solution: [
          { text: r`The inside $x - 5$ equals 0 at $x = 5$, so the vertex moves from $0$ to $5$.` },
          { text: "A change inside the function shifts the graph horizontally: right 5." },
        ],
      },
    },
    { id: "cp-write", afterSection: "outside-changes", question: { templateId: "u1.transformations.write-equation", difficulty: 2 } },
    { id: "cp-describe", afterSection: "inside-changes", question: { templateId: "u1.transformations.describe", difficulty: 2 } },
    { id: "cp-f-rule", afterSection: "write-it", question: { templateId: "u1.transformations.f-rule", difficulty: 3 } },
  ],
  misconceptions: [
    { mistake: r`Moving the graph right for $f(x + 3)$.`, why: r`The inside change is applied to $x$ first. $x + 3 = 0$ at $x = -3$, so the graph moves left.`, fix: "Find the x-value that makes the inside zero; that is where the parent's x = 0 point lands.", id: "transformation-direction" },
    { mistake: r`Treating $y = x^2 + 4$ as a horizontal shift.`, why: "A constant added outside the function moves outputs, so it is vertical (up 4).", fix: "Inside parentheses -> horizontal and opposite. Outside -> vertical and same sign.", id: "transformation-direction" },
    { mistake: r`Treating $-f(x)$ and $f(-x)$ as the same reflection.`, why: r`$-f(x)$ negates outputs (flip over the x-axis). $f(-x)$ negates inputs (flip over the y-axis). They agree only for special symmetric functions.`, fix: r`Test with a point: $(2, 5)$ on $f$ moves to $(2, -5)$ under $-f$ but to $(-2, 5)$ under $f(-x)$.` },
    { mistake: r`Forgetting to distribute a dilation: writing $2f(x)$ for $f(x) = 3x - 2$ as $6x - 2$.`, why: "The 2 multiplies the entire output.", fix: r`Write $2(3x - 2)$ and distribute: $6x - 4$.`, id: "distribution" },
    { mistake: r`Calling a negative $a$ a 'narrower' graph.`, why: r`Width depends on $|a|$. The sign only controls reflection.`, fix: r`Compare $|a|$ with 1 for width, and use the sign of $a$ for direction.` },
  ],
  practice: {
    templateIds: [
      "u1.transformations.write-equation",
      "u1.transformations.f-rule",
      "u1.transformations.plot-key-points",
      "u1.transformations.describe",
      "u1.domain-range.equation",
      "f.distribute-combine.distribute",
      "f.distribute-combine.negatives",
    ],
  },
  mastery: { templateIds: ["u1.transformations.write-equation", "u1.transformations.describe", "u1.transformations.f-rule", "u1.transformations.plot-key-points"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade begins with the parent graphs ($y = x$, $y = x^2$, $y = \sqrt{x}$, $y = b^x$) and then gives a list of transformations for each equation ("reflect over the $x$-axis, left 3, up 6"). He says dilation, stretch and shrink interchangeably (for example "vertical dilation of $\frac{2}{3}$") and writes $(x/2)^2$ as a "horizontal stretch 2". He plots 3-5 key points of the parent (dashed) and moves them to draw the new (solid) graph. Writing equations from graphs uses the exponential $e^x - 7$ in the key. Homework 4 asks for domain and range in interval notation. The extra practice (Mrs. Gebhart's worksheet, an outside source) uses $g(x) = f(x - h) + k$ and "compression" for a vertical shrink.`,
  supplemental: [
    {
      title: "Horizontal dilations and the order of transformations",
      body: r`For $y = f(bx)$, every $x$-distance from the $y$-axis is divided by $|b|$: if $b = 2$ the graph is compressed horizontally by a factor of $\tfrac{1}{2}$; if $b = \tfrac{1}{2}$ it is stretched by a factor of 2. If $b < 0$ there is also a reflection over the $y$-axis.

To keep the result right, **factor out $b$** from the inside first: $f(2x + 4) = f\big(2(x + 2)\big)$ means compress by $\tfrac{1}{2}$ and then shift left 2 (not left 4).`,
      reason: "Horizontal dilations f(bx) and a full treatment of order appear only briefly in the extra practice, but the NC Math 3 standards and the later trig unit (period changes) need them.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 1, Day 4 transformations table",
      issue: "The table says \"stretch by $a$\" and \"shrink by $1/b$\" without conditions.",
      correction: "$a\\,f(x)$: stretch if $|a|>1$, shrink if $0<|a|<1$, and $a<0$ also reflects over the x-axis. $f(bx)$: horizontal scale factor $\\dfrac{1}{|b|}$ (shrink if $|b|>1$, stretch if $0<|b|<1$), and $b<0$ also reflects over the y-axis.",
    },
  ],
};
