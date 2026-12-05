import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d7-abs-value-equations-graphs",
  objectives: [
    "I can graph f(x) = a|x - h| + k from its vertex, direction and slope.",
    "I can state the vertex, opening direction, max or min, domain and range, and compare the width with |x|.",
    "I can write an absolute value function from a graph, a table or a context.",
    "I can solve absolute value equations by isolating, splitting into two cases and checking for extraneous solutions.",
  ],
  intuition: r`The absolute value $|x|$ is the **distance** from $x$ to 0, so it is never negative. That is why $|x| = 5$ has two answers (5 and -5 are both five away from 0) and why $|x| = -3$ has none. Graphically $|x|$ is a V: two straight arms meeting at a corner, and $a|x - h| + k$ slides, flips and stretches that V.`,
  vocabulary: [
    { term: "Absolute value", definition: r`$|x|$ is the distance from $x$ to 0: $|x| = x$ if $x \ge 0$ and $|x| = -x$ if $x < 0$.` },
    { term: "Vertex (of an absolute value graph)", definition: r`The corner point $(h, k)$ of $y = a|x - h| + k$.` },
    { term: "Isolate", definition: "Get the absolute value expression alone on one side before splitting into cases." },
    { term: "Extraneous solution", definition: "A value that comes out of the algebra but does not satisfy the original equation." },
    { term: "Narrower / wider", definition: r`Compared with $|x|$: narrower if $|a| > 1$, wider if $0 < |a| < 1$, same width if $|a| = 1$.` },
  ],
  formulaIds: ["u1.abs-vertex-form", "u1.abs-equation"],
  sections: [
    {
      id: "graph-form",
      title: "The graph of a|x - h| + k",
      body: r`The vertex is $(h, k)$. Positive $a$ opens up (the vertex is a minimum); negative $a$ opens down (the vertex is a maximum). The two arms have slopes $+a$ and $-a$.

Horizontal shift is opposite the sign inside ($|x + 1|$ means $h = -1$) and vertical shift matches the sign outside.`,
      visual: { kind: "transformation-explorer", props: { parent: "abs" }, caption: "Move a, h and k and watch the vertex, the direction and the width." },
      callout: { tone: "tip", text: r`To graph: plot the vertex, go right 1 and move $a$ units vertically, then mirror that point on the left.` },
    },
    {
      id: "domain-range-abs",
      title: "Domain and range",
      body: r`The domain of every absolute value function is $(-\infty, \infty)$. The range starts or ends at the vertex's $y$-value: $[k, \infty)$ if it opens up and $(-\infty, k]$ if it opens down.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-6, 4],
          y: [-4, 6],
          curves: [{ kind: "fn", expr: "-2*abs(x+1)+4", tone: "accent" }],
          points: [
            { x: -1, y: 4, label: "vertex (-1, 4)", tone: "success" },
            { x: -3, y: 0 },
            { x: 1, y: 0 },
          ],
          caption: r`$y = -2|x + 1| + 4$: opens down, narrower than $|x|$, range $(-\infty, 4]$.`,
        },
      },
    },
    {
      id: "solve-steps",
      title: "Solving |A| = b: the five steps",
      body: r`1. **Isolate** the absolute value.
2. Set the inside equal to the original right side.
3. Set the inside equal to the **negative** of the right side.
4. Solve both.
5. **Check** each answer in the original equation.

If the isolated absolute value equals a negative number, there is no solution, since a distance cannot be negative.`,
      visual: { kind: "abs-value-explorer", props: { mode: "equation" }, caption: r`The solutions are where the V crosses the horizontal line.` },
    },
    {
      id: "variable-right",
      title: "A variable on the right: extraneous solutions",
      body: r`When the right side has $x$ in it (like $|x + 2| = 3x - 2$), the right side must be non-negative for any solution to exist. The two cases may produce answers that fail the original. Check **both**, and mark any failure as extraneous.`,
      callout: { tone: "warning", text: r`In the negative case, negate the **entire** right side: $-(3x - 2)$, not $-3x - 2$.` },
    },
    {
      id: "write-model",
      title: "Writing a function and reading a model",
      body: r`From a graph, read the vertex $(h, k)$ and find $a$ from the slope of the right arm (or from any second point). In a model like $B(m) = -15|m - 5| + 120$, the vertex says the peak happens in month 5 with value 120, and the model's slope tells how fast it rises and falls.

With a table, the vertex is where the outputs stop falling and start rising (or the reverse).`,
    },
  ],
  examples: [
    {
      id: "ex-features-abs",
      title: "Features of an absolute value function",
      difficulty: 1,
      problem: r`For $f(x) = -2|x + 1| + 4$, find the vertex, direction, width compared with $|x|$, range, and the $x$-intercepts.`,
      diagram: { type: "graph", x: [-6, 4], y: [-4, 6], curves: [{ kind: "fn", expr: "-2*abs(x+1)+4", tone: "accent" }] },
      steps: [
        { text: r`Rewrite $x + 1$ as $x - (-1)$ so $h = -1$. With $k = 4$:`, math: r`\text{vertex } (-1, 4)` },
        { text: r`$a = -2$ is negative, so it opens down, and the vertex is a maximum. $|a| = 2 > 1$, so it is narrower than $|x|$.` },
        { text: "The domain is all reals; the range goes from the maximum downward.", math: r`(-\infty, 4]` },
        { text: r`For the $x$-intercepts set $f(x) = 0$ and isolate: $|x + 1| = 2$.`, math: r`x + 1 = 2 \text{ or } x + 1 = -2 \;\Rightarrow\; x = 1 \text{ or } x = -3` },
      ],
      answer: r`Vertex $(-1, 4)$, opens down, narrower, range $(-\infty, 4]$, $x$-intercepts $(-3, 0)$ and $(1, 0)$.`,
    },
    {
      id: "ex-solve-iso",
      title: "Isolate, split and check",
      difficulty: 2,
      problem: r`Solve $3|2x - 1| + 4 = 19$.`,
      steps: [
        { text: "Isolate the absolute value: subtract 4, then divide by 3.", math: r`3|2x - 1| = 15 \;\Rightarrow\; |2x - 1| = 5` },
        { text: "Split into two cases: the inside equals 5 or the inside equals -5.", math: r`2x - 1 = 5 \quad\text{or}\quad 2x - 1 = -5` },
        { text: "Solve each case.", math: r`x = 3 \quad\text{or}\quad x = -2` },
        { text: "Check both in the original.", math: r`3|5| + 4 = 19 \checkmark,\quad 3|-5| + 4 = 19 \checkmark` },
      ],
      answer: r`$x = 3$ or $x = -2$`,
    },
    {
      id: "ex-extraneous",
      title: "An extraneous solution",
      difficulty: 3,
      problem: r`Solve $|x + 2| = 3x - 2$.`,
      steps: [
        { text: "The absolute value is already isolated. Positive case:", math: r`x + 2 = 3x - 2 \;\Rightarrow\; 4 = 2x \;\Rightarrow\; x = 2` },
        { text: "Negative case: negate the whole right side.", math: r`x + 2 = -(3x - 2) = -3x + 2 \;\Rightarrow\; 4x = 0 \;\Rightarrow\; x = 0` },
        { text: "Check x = 2.", math: r`|2 + 2| = 4 \text{ and } 3(2) - 2 = 4 \checkmark` },
        { text: r`Check $x = 0$: the left side is $|2| = 2$ but the right side is $3(0) - 2 = -2$.`, math: r`2 \ne -2 \;\Rightarrow\; x = 0 \text{ is extraneous}` },
      ],
      answer: r`Only $x = 2$. ($x = 0$ is extraneous.)`,
    },
    {
      id: "ex-write-abs",
      title: "Write the equation from a graph",
      difficulty: 4,
      problem: r`An absolute value graph has vertex $(2, -1)$ and passes through $(4, 5)$. Write $f(x)$.`,
      diagram: { type: "graph", x: [-3, 7], y: [-3, 8], curves: [{ kind: "fn", expr: "3*abs(x-2)-1", tone: "accent" }], points: [{ x: 2, y: -1 }, { x: 4, y: 5 }] },
      steps: [
        { text: "Start with the vertex form and put in the vertex.", math: r`f(x) = a|x - 2| - 1` },
        { text: "Substitute the other point and solve for a.", math: r`5 = a|4 - 2| - 1 \;\Rightarrow\; 6 = 2a \;\Rightarrow\; a = 3` },
        { text: "Check by symmetry: the point (0, 5) is the mirror of (4, 5).", math: r`f(0) = 3|0 - 2| - 1 = 5 \checkmark` },
        { text: r`The right arm has slope 3 (and the left arm slope $-3$). Range: it opens up from $y = -1$.`, math: r`f(x) = 3|x - 2| - 1,\quad R = [-1, \infty)` },
      ],
      answer: r`$f(x) = 3|x - 2| - 1$`,
    },
    {
      id: "ex-model-abs",
      title: "A model in context",
      difficulty: 4,
      problem: r`Park visitors in month $t$ ($t = 1$ is January) are modeled by $V(t) = -12|t - 6| + 90$ (in hundreds). When is the maximum, and in which months are there 5400 visitors?`,
      steps: [
        { text: r`The vertex is $(6, 90)$. A negative $a$ makes it a maximum, so the peak is in month 6 (June) with 9000 visitors.` },
        { text: "5400 visitors is 54 hundred. Set V(t) = 54 and isolate.", math: r`-12|t - 6| + 90 = 54 \;\Rightarrow\; -12|t - 6| = -36 \;\Rightarrow\; |t - 6| = 3` },
        { text: "Split into cases.", math: r`t - 6 = 3 \text{ or } t - 6 = -3 \;\Rightarrow\; t = 9 \text{ or } t = 3` },
        { text: "Interpret: month 3 is March and month 9 is September." },
      ],
      answer: r`The maximum is in June (9000 visitors). There are 5400 visitors in March and September.`,
    },
  ],
  checkpoints: [
    { id: "cp-graph-features", afterSection: "domain-range-abs", question: { templateId: "u1.abs-graphs.features", difficulty: 2 } },
    {
      id: "cp-solve-set",
      afterSection: "solve-steps",
      question: {
        prompt: r`Solve $|x + 3| = 5$.`,
        answer: { kind: "set", values: [2, -8], exact: ["2", "-8"], display: "\\{-8, 2\\}" },
        answerDisplay: r`\{-8, 2\}`,
        hints: [r`Set $x + 3$ equal to $5$ and to $-5$.`, "Solve each equation separately."],
        solution: [
          { text: "Two cases: the inside is 5 or -5.", math: r`x + 3 = 5 \quad\text{or}\quad x + 3 = -5` },
          { text: "Solve each.", math: r`x = 2 \quad\text{or}\quad x = -8` },
        ],
        distractors: [
          { value: "2", misconception: "missed-solution", feedback: "An absolute value equation has two cases. Also solve x + 3 = -5." },
          { value: "-2, 8", misconception: "sign-error", feedback: "Substitute: |-2 + 3| = 1, not 5." },
        ],
        inputHint: "List all solutions separated by commas",
      },
    },
    { id: "cp-iso", afterSection: "solve-steps", question: { templateId: "u1.abs-equations.isolate-and-split", difficulty: 2 } },
    { id: "cp-extraneous", afterSection: "variable-right", question: { templateId: "u1.abs-equations.variable-right-side", difficulty: 3 } },
    { id: "cp-write", afterSection: "write-model", question: { templateId: "u1.abs-graphs.write-from-graph", difficulty: 2 } },
  ],
  misconceptions: [
    { mistake: "Splitting into two cases before isolating the absolute value.", why: "The cases come from |A| = b only when the absolute value stands alone.", fix: r`For $3|2x - 1| + 4 = 19$, first reach $|2x - 1| = 5$.`, id: "missed-solution" },
    { mistake: r`In the negative case, negating only one term: $x + 2 = -3x - 2$.`, why: "The whole right-hand side gets the negative sign.", fix: r`Write $x + 2 = -(3x - 2)$ and distribute.`, id: "sign-error" },
    { mistake: "Skipping the check when the right side contains x.", why: r`One of the two cases can produce a value that makes the right side negative.`, fix: "Substitute every answer into the original equation.", id: "extraneous-solution" },
    { mistake: r`Moving the vertex right for $|x + 1|$.`, why: r`$x + 1 = x - (-1)$, so $h = -1$ (left).`, fix: "Rewrite as x - h and read h.", id: "transformation-direction" },
    { mistake: "Saying a negative a makes the graph narrower.", why: r`Width depends on $|a|$. The negative sign only flips the V downward.`, fix: r`Compare $|a|$ to 1.` },
    { mistake: r`Writing $x = 3$ or $x = -3$ for $|x| = -3$.`, why: "Absolute value is a distance and cannot equal a negative number.", fix: "No solution. The equation is impossible.", id: "concept-misread" },
  ],
  practice: {
    templateIds: [
      "u1.abs-equations.isolate-and-split",
      "u1.abs-equations.variable-right-side",
      "u1.abs-equations.two-absolute-values",
      "u1.abs-graphs.features",
      "u1.abs-graphs.write-from-graph",
      "u1.abs-graphs.plot-points",
      "f.solve-linear.multi-step",
    ],
  },
  mastery: { templateIds: ["u1.abs-equations.isolate-and-split", "u1.abs-equations.variable-right-side", "u1.abs-graphs.features", "u1.abs-graphs.write-from-graph"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade writes the vertex form $f(x) = a|x - h| + k$ and notes "$a$ is the slope". He starts with the parent table for $x = -2, \dots, 2$, then asks for the vertex, which way it opens, and whether it is narrower, wider or the same as $|x|$. Solving is a five-step list: isolate, set equal to the original side, set equal to the negative, solve, check (with an X for extraneous). He asks "Can $|x| = -3$ happen?" to motivate no-solution cases. For contexts, $t = 1$ is January, the vertex's $x$ is the month of the maximum and its $y$ is the maximum value (the boat sales example gives May, 120). Homework items #7-10 solve equations with variables on both sides, the hardest set.`,
  corrections: [
    {
      source: "Your study guide — Unit 1, Days 7–8 rules",
      issue: "The rules cover $|A|=k$ for $k>0$ and $k<0$ but skip $k=0$ and what $k\\le 0$ means for inequalities.",
      correction: "$|A|=0$ means $A=0$. $|A|<k$ has no solution when $k\\le0$, and $|A|\\le0$ means $A=0$. $|A|>k$ is all real numbers when $k<0$ (every $A\\ne0$ when $k=0$); $|A|\\ge k$ is all reals when $k\\le0$. Isolate the absolute value first.",
    },
    {
      source: "Day 7 Abs Value Equations Notes Key.pdf, p.1 (width rule)",
      issue: r`The width rule is written as "$-1 < a < 1$ = wide; $a < 1$ or $a > 1$ = narrow". As written, $a < 1$ includes large negative values and $a = 0$ counts as wide.`,
      correction: r`Wider than $|x|$ when $0 < |a| < 1$; narrower when $|a| > 1$; same width when $a = \pm 1$; and $a = 0$ is not an absolute value function.`,
    },
    {
      source: "Day 7 Abs Value Equations Notes Key.pdf, p.1 ('a is the slope')",
      issue: r`The note says $a$ is the slope of the absolute value function. The two arms have slopes $a$ and $-a$.`,
      correction: r`$a$ is the slope of the **right** arm only; $|a|$ measures the steepness, and the left arm has slope $-a$.`,
    },
  ],
};
