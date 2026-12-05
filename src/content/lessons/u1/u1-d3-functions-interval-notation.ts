import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d3-functions-interval-notation",
  objectives: [
    "I can decide whether a table, set of ordered pairs, mapping diagram, equation or graph is a function.",
    "I can use the vertical line test and the 'each x has exactly one y' test, and name the repeated input when it fails.",
    "I can evaluate f(a) and f(expression) and interpret function notation.",
    "I can read domain and range from a graph or equation, including open and closed endpoints and gaps.",
    "I can move between inequalities, set notation, number lines and interval notation, including unions.",
  ],
  intuition: r`A function is a rule that gives each input exactly one output. Think of a vending machine: pressing one button must always give the same snack. The domain is the set of inputs that are allowed and the range is the set of outputs that actually happen. Interval notation is the compact way to write those sets of numbers.`,
  vocabulary: [
    { term: "Function", definition: r`A relation where every input ($x$) has exactly one output ($y$).` },
    { term: "Domain", definition: r`The set of all allowed inputs (x-values).` },
    { term: "Range", definition: r`The set of all outputs (y-values) that actually occur.` },
    { term: "Vertical line test", definition: r`If any vertical line crosses a graph more than once, the graph is not a function.` },
    { term: "Interval notation", definition: r`Writing a set of numbers as endpoints: ( ) for excluded or infinite ends and [ ] for included ends, such as $(-\infty, 3]$.` },
    { term: "Union", definition: r`The symbol $\cup$ joins separate intervals, such as $(-\infty, 4] \cup (9, \infty)$.` },
  ],
  formulaIds: ["u1.domain-restrictions", "u1.difference-quotient"],
  sections: [
    {
      id: "what-function",
      title: "What makes a relation a function?",
      body: r`Ask one question: **does any input have two different outputs?** If yes, it is not a function. Name the repeated input to explain why: "$x = 5$ has two different $y$-values."

Repeated *outputs* are fine. Two inputs may share the same output, like $(1, 4)$ and $(3, 4)$.`,
      visual: { kind: "vertical-line-test", props: { test: "vertical" }, caption: "Slide the vertical line across each graph. If it ever hits two points at once, it fails." },
      callout: { tone: "warning", text: r`A vertical line $x = c$ is **not** a function: the single input $c$ has infinitely many outputs.` },
    },
    {
      id: "notation",
      title: "Function notation",
      body: r`$f(x)$ is read "f of x". It names the output for input $x$. To evaluate $f(a)$, replace every $x$ with $a$ (use parentheses!) and simplify.

The input can be an expression too: for $f(x) = x^2 - 3x + 1$, $f(a + 1)$ means substitute the whole $(a + 1)$ for $x$.`,
    },
    {
      id: "graph-domain-range",
      title: "Domain and range from a graph",
      body: r`Domain: scan left to right and list the $x$-values the graph covers. Range: scan bottom to top for the $y$-values it reaches.

An **open circle** means that endpoint is excluded (parenthesis); a **closed circle** means included (bracket). A value the graph only gets closer and closer to without ever reaching (such as the height of a horizontal asymptote that the curve never touches) gets a parenthesis.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-5, 5],
          y: [-6, 7],
          curves: [{ kind: "fn", expr: "x^2-4", domain: [-3, 2], endpoints: { left: true, right: false }, tone: "accent" }],
          points: [
            { x: -3, y: 5, label: "(-3, 5)" },
            { x: 2, y: 0, open: true, label: "(2, 0)" },
            { x: 0, y: -4, label: "(0, -4)", tone: "success" },
          ],
          caption: r`Domain $[-3, 2)$. Range $[-4, 5]$ because the lowest point is $-4$ and the highest is $5$.`,
        },
      },
    },
    {
      id: "equation-domain",
      title: "Domain from an equation",
      body: r`Start with all real numbers and remove what breaks the rule:

- a denominator can never be $0$,
- the inside of a square root (any even root) can never be negative.

Write every restriction, then combine them.`,
      visual: { kind: "graphing-calculator", props: { initial: ["sqrt(2*x-6)/(x-5)"] }, caption: "Notice where the graph exists: nothing left of x = 3 and a break at x = 5." },
    },
    {
      id: "interval-notation",
      title: "Interval notation, set notation and number lines",
      body: r`$x > 4$ becomes $(4, \infty)$. $x \le -2$ becomes $(-\infty, -2]$. Infinity always gets a parenthesis. Set-builder notation looks like $\{x \mid -3 < x \le 8\}$, which is $(-3, 8]$.

When the graph is two separate pieces, join them with $\cup$. A single value is written as a set $\{7\}$ (or $[7, 7]$).`,
      visual: { kind: "interval-number-line" },
      callout: { tone: "tip", text: r`Order matters inside an interval: the smaller number always comes first.` },
    },
  ],
  examples: [
    {
      id: "ex-function-or-not",
      title: "Function or not?",
      difficulty: 1,
      problem: r`Decide whether each is a function and give its domain and range: (a) $\{(1, 4), (2, 5), (3, 4), (4, 7)\}$ (b) $\{(2, 1), (2, 3), (5, 0)\}$.`,
      steps: [
        { text: r`(a) Check the inputs: 1, 2, 3 and 4 are all different, so each has exactly one output. The repeated output 4 does not matter.` },
        { text: "Collect the inputs for the domain and the outputs for the range (list repeats once).", math: r`D = \{1, 2, 3, 4\},\quad R = \{4, 5, 7\}` },
        { text: r`(b) The input 2 appears with two outputs, 1 and 3. That breaks the rule, so (b) is **not** a function.` },
      ],
      answer: r`(a) is a function with domain $\{1, 2, 3, 4\}$ and range $\{4, 5, 7\}$. (b) is not a function because $x = 2$ has two outputs.`,
    },
    {
      id: "ex-evaluate",
      title: "Evaluate with an expression input",
      difficulty: 2,
      problem: r`Let $f(x) = x^2 - 3x + 1$. Find $f(-2)$ and $f(a + 1)$.`,
      steps: [
        { text: "Replace x with (-2), keeping parentheses so the negative is squared.", math: r`f(-2) = (-2)^2 - 3(-2) + 1 = 4 + 6 + 1 = 11` },
        { text: "Replace x with the whole expression (a + 1).", math: r`f(a + 1) = (a + 1)^2 - 3(a + 1) + 1` },
        { text: "Expand and combine like terms.", math: r`= a^2 + 2a + 1 - 3a - 3 + 1 = a^2 - a - 1` },
      ],
      answer: r`$f(-2) = 11$ and $f(a + 1) = a^2 - a - 1$.`,
    },
    {
      id: "ex-graph-dr",
      title: "Domain and range of a restricted graph",
      difficulty: 3,
      problem: r`The graph shows $y = x^2 - 4$ for $-3 \le x < 2$. Give its domain and range.`,
      diagram: {
        type: "graph",
        x: [-5, 5],
        y: [-6, 7],
        curves: [{ kind: "fn", expr: "x^2-4", domain: [-3, 2], endpoints: { left: true, right: false }, tone: "accent" }],
        points: [{ x: -3, y: 5 }, { x: 2, y: 0, open: true }],
      },
      steps: [
        { text: r`Domain: the graph starts at $x = -3$ (closed) and ends at $x = 2$ (open).`, math: r`[-3, 2)` },
        { text: r`Range: the lowest point is the vertex, $y = -4$ (included).`, math: r`f(0) = -4` },
        { text: r`The highest point is at the left end, $f(-3) = 9 - 4 = 5$ (included). The right end gives only 0, which is below 5.`, math: r`f(-3) = 5` },
        { text: "Write the range from lowest to highest.", math: r`[-4, 5]` },
      ],
      answer: r`Domain $[-3, 2)$, range $[-4, 5]$.`,
    },
    {
      id: "ex-equation-domain",
      title: "Domain with a root and a denominator",
      difficulty: 4,
      problem: r`Find the domain of $g(x) = \dfrac{\sqrt{2x - 6}}{x - 5}$.`,
      steps: [
        { text: "The radicand cannot be negative.", math: r`2x - 6 \ge 0 \;\Rightarrow\; x \ge 3` },
        { text: "The denominator cannot be zero.", math: r`x - 5 \ne 0 \;\Rightarrow\; x \ne 5` },
        { text: "Combine: start at 3 (included) and remove 5, which is inside the interval.", math: r`[3, 5) \cup (5, \infty)` },
      ],
      answer: r`Domain: $[3, 5) \cup (5, \infty)$.`,
    },
    {
      id: "ex-diff-quotient",
      title: "Extension: the difference quotient",
      difficulty: 5,
      problem: r`For $f(x) = x^2 + 3x$, simplify $\dfrac{f(x + h) - f(x)}{h}$ where $h \ne 0$.`,
      steps: [
        { text: "Substitute x + h carefully, using parentheses.", math: r`f(x + h) = (x + h)^2 + 3(x + h) = x^2 + 2xh + h^2 + 3x + 3h` },
        { text: "Subtract f(x). Distribute the negative to both terms.", math: r`f(x + h) - f(x) = 2xh + h^2 + 3h` },
        { text: "Factor h out of the top and cancel it with the bottom.", math: r`\frac{h(2x + h + 3)}{h} = 2x + h + 3` },
      ],
      answer: r`$2x + h + 3$`,
    },
  ],
  checkpoints: [
    { id: "cp-function-test", afterSection: "what-function", question: { templateId: "u1.function-test.relation", difficulty: 2 } },
    {
      id: "cp-eval",
      afterSection: "notation",
      question: {
        prompt: r`If $f(x) = 2x^2 - 5$, find $f(-3)$.`,
        answer: { kind: "numeric", value: 13, exact: "13", display: "13" },
        answerDisplay: "13",
        hints: [r`Replace $x$ with $(-3)$, using parentheses.`, r`Square first: $(-3)^2 = 9$.`],
        solution: [
          { text: "Substitute and square before multiplying.", math: r`f(-3) = 2(-3)^2 - 5 = 2(9) - 5` },
          { text: "Simplify.", math: r`= 13` },
        ],
        distractors: [
          { value: "-23", misconception: "order-of-operations", feedback: "That comes from treating (-3)^2 as -9. The parentheses make the negative part of the base, so (-3)^2 = 9 and 2(9) - 5 = 13." },
          { value: "1", misconception: "exponent-rules", feedback: "That comes from 2(3) - 5, which squares 3 instead of -3 (or drops the exponent). Squaring means multiplying -3 by itself: (-3)^2 = 9, so 2(9) - 5 = 13." },
        ],
      },
    },
    { id: "cp-domain-graph", afterSection: "graph-domain-range", question: { templateId: "u1.domain-range.graph", difficulty: 2 } },
    { id: "cp-domain-eq", afterSection: "equation-domain", question: { templateId: "u1.domain-range.equation", difficulty: 3 } },
    { id: "cp-interval", afterSection: "interval-notation", question: { templateId: "u1.interval-notation.convert", difficulty: 2 } },
  ],
  misconceptions: [
    { mistake: "Saying a table is not a function because the same y-value shows up twice.", why: r`A function only forbids one **input** having two different outputs. Different inputs may share an output.`, fix: "Scan the x-column for repeats, then compare their y-values.", id: "concept-misread" },
    { mistake: r`Believing the vertical line $x = 3$ is a function.`, why: "The input 3 is paired with infinitely many outputs, and it fails the vertical line test.", fix: r`Remember: $y = c$ (horizontal) is a function; $x = c$ (vertical) is not.` },
    { mistake: r`Using a bracket with infinity, as in $[3, \infty]$.`, why: "Infinity is not a number you can reach, so it is never included.", fix: "Always put a parenthesis next to infinity.", id: "interval-notation" },
    { mistake: r`Writing two separate pieces as one interval, like $(-\infty, 9)$ for $(-\infty, 4] \cup (9, \infty)$.`, why: "That would include the gap between 4 and 9.", fix: r`Use $\cup$ to join pieces and double-check the gap on a number line.`, id: "interval-notation" },
    { mistake: "Reversing open and closed circles when reading domain and range.", why: "An open circle excludes its value, so it needs a parenthesis.", fix: "Open circle -> ( ) and closed circle -> [ ].", id: "interval-notation" },
    { mistake: r`Writing a single-point set as $[7]$.`, why: "An interval needs two endpoints, and a single value is a set.", fix: r`Write $\{7\}$ (or $[7, 7]$).` },
    { mistake: r`Forgetting to square the whole input, writing $f(a + 1) = a^2 + 1 - 3a + 1$.`, why: r`$(a + 1)^2$ is $a^2 + 2a + 1$, not $a^2 + 1$.`, fix: "Write the substituted input in parentheses, then expand.", id: "distribution" },
  ],
  practice: {
    templateIds: [
      "u1.function-notation.evaluate",
      "u1.function-notation.expression",
      "u1.function-notation.in-context",
      "u1.function-test.relation",
      "u1.function-test.graph",
      "u1.function-test.select-all",
      "u1.domain-range.graph",
      "u1.domain-range.equation",
      "u1.domain-range.relation",
      "u1.interval-notation.convert",
      "u1.interval-notation.number-line",
      "u1.interval-notation.match",
      "f.integer-signs.exponent-signs",
    ],
  },
  mastery: { templateIds: ["u1.function-notation.evaluate", "u1.function-test.graph", "u1.domain-range.graph", "u1.domain-range.equation", "u1.interval-notation.convert"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade frames it as "Yea or Nay" and explains by naming the repeated input ("5 has two different $y$-values"). Tables, ordered pairs, mapping diagrams and graphs all get the same test. Interval notation uses parentheses for open or infinite ends and brackets for closed ends; set notation is written $\{x \mid -3 < x \le 8\}$; an open circle means a parenthesis. Range is read lowest to highest $y$ reached, and an asymptote value is excluded with a parenthesis. The notes and homework use a three-way table (set notation, interval notation, number line) and a page of 6-8 graphs asking function? domain? range?`,
  corrections: [
    {
      source: "Day 3 Function or Not Notes Key.pdf, p.2 (table row $\\{x \\mid x = 7\\}$; Q4d) and Day 9 keys",
      issue: r`A single-value set or range is written $[7]$ and $[-4]$. Interval notation needs two endpoints; a single value is a set, not an interval. The same notation appears in the Day 9 keys: $[-2]$, $[1]$, $[-4] \cup [3] \cup [5]$.`,
      correction: r`Write $\{7\}$ or $[7, 7]$, and $\{-4\}$. A union with isolated points reads $\{-4\} \cup \{3\} \cup \{5\}$.`,
    },
    {
      source: "Day 3 Function or Not Notes Key.pdf, p.2 (Q3 row 2)",
      issue: r`The set notation is shown as $\{x \mid x \le 4 \text{ and } x > 9\}$, which is the empty set, while the interval and graph show $(-\infty, 4] \cup (9, \infty)$.`,
      correction: r`Two separate rays are joined with **or**: $\{x \mid x \le 4 \text{ or } x > 9\}$.`,
    },
  ],
};
