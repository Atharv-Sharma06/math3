import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u3-d7-graphing-logs",
  objectives: [
    "I can build the graph of $y=\\log_b x$ from the table of its inverse exponential by swapping $x$ and $y$.",
    "I can graph log functions by transformation: horizontal shifts, vertical shifts and reflections.",
    "I can write the equation of a transformed log graph from its graph or a description.",
    "I can find the domain of a log function by solving \"argument $>0$\" and write it as an inequality and in interval notation.",
    "I can state the vertical asymptote of a shifted log function.",
  ],
  intuition:
    "A log graph is the exponential graph flipped across the line $y=x$. Every point $(x,y)$ on $y=b^x$ becomes $(y,x)$ on $y=\\log_b x$, so the horizontal asymptote turns into a vertical one and the log graph hugs the line $x=0$. Once you know that parent shape, shifts and reflections move it exactly like any other function.",
  vocabulary: [
    { term: "Parent log function", definition: "$y=\\log_b x$. Domain $(0,\\infty)$, range all reals, vertical asymptote $x=0$, passes through $(1,0)$ and $(b,1)$." },
    { term: "Vertical asymptote", definition: "A vertical line the graph approaches but never touches. For $y=\\log_b(x-h)+k$ it is $x=h$." },
    { term: "Argument", definition: "The expression inside the log. It must be strictly greater than 0." },
    { term: "Reflection", definition: "$-\\log_b x$ flips the graph over the $x$-axis. $\\log_b(-x)$ flips it over the $y$-axis." },
  ],
  formulaIds: ["u3.log-domain", "u3.exp-graph-features", "u3.inverse-log", "u3.log-definition"],
  sections: [
    {
      id: "table-from-exp",
      title: "Start from the exponential's table and swap",
      body:
        "Make a table for $f(x)=4^x$. The log is its inverse, so every pair $(x,4^x)$ becomes $(4^x,x)$. The old outputs become the new inputs.\n\nThe exponential has domain $(-\\infty,\\infty)$ and range $(0,\\infty)$. The log has domain $(0,\\infty)$ and range $(-\\infty,\\infty)$.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["$x$ in $4^x$", "$-2$", "$-1$", "$0$", "$1$", "$2$"],
          rows: [
            ["$4^x$", "$\\tfrac1{16}$", "$\\tfrac14$", "$1$", "$4$", "$16$"],
            ["$x$ in $\\log_4x$", "$\\tfrac1{16}$", "$\\tfrac14$", "$1$", "$4$", "$16$"],
            ["$\\log_4x$", "$-2$", "$-1$", "$0$", "$1$", "$2$"],
          ],
        },
        caption: "The second and third rows are the first two rows with the roles of input and output swapped.",
      },
      callout: { tone: "warning", text: "Plot $(\\tfrac14,-1)$, not $(-1,\\tfrac14)$. The most common error is copying the exponential's points without swapping coordinates." },
    },
    {
      id: "parent-shape",
      title: "The shape of a log graph",
      body:
        "For $b>1$ the graph rises slowly, passes through $(1,0)$ and $(b,1)$, and hugs the $y$-axis as $x\\to0^+$. A log function has a **vertical** asymptote and never a horizontal one, even though it grows slowly.\n\nUseful anchor points for base $b$: $(\\tfrac1b,-1)$, $(1,0)$, $(b,1)$ and $(b^2,2)$.",
      visual: { kind: "exp-log-explorer", props: { mode: "log" }, caption: "Change the base and check that the graph still passes through $(1,0)$ and $(b,1)$." },
    },
    {
      id: "transformations",
      title: "Shifts follow the same rules as every function",
      body:
        "For $g(x)=\\log_b(x-h)+k$, the graph moves **right $h$** and **up $k$**. A plus sign inside, such as $\\log(x+4)$, moves the graph LEFT 4. Apply the horizontal move to the $x$-values of the log table by subtracting the inner shift: with $+4$ inside, every $x$-value shifts 4 left.\n\nThe vertical asymptote moves with the horizontal shift to $x=h$. The vertical shift $k$ moves the graph up or down but not the asymptote.",
      visual: { kind: "transformation-explorer", props: { parent: "log" }, caption: "Change the shifts and watch the vertical asymptote. It follows $h$, not $k$." },
    },
    {
      id: "reflections",
      title: "Reflections",
      body:
        "A negative outside, $g(x)=-\\log_9 x$, flips the graph over the $x$-axis, so it falls instead of rising. A negative inside, $g(x)=\\log_9(-x)$, flips it over the $y$-axis. Its domain becomes $x<0$ and its asymptote is still $x=0$.\n\nWith both a reflection and a shift, for example $-\\log_3(x-1)+2$, the graph falls, has asymptote $x=1$, and is shifted up 2.",
    },
    {
      id: "domain-asymptote",
      title: "Domain and vertical asymptote from \"argument > 0\"",
      body:
        "A log is only defined for positive arguments, so write argument $>0$ and solve. For $\\log_5(7-x)+1$ solve $7-x>0$, so $x<7$, giving $(-\\infty,7)$. **Dividing or multiplying by a negative flips the inequality.**\n\nThe vertical asymptote sits where the argument equals 0: $x=7$ here. Write the domain as an inequality first, then in interval notation.",
      callout: { tone: "teacher", text: "Mr. Gloade writes the domain as an inequality and then in interval notation. Use $\\log$ for base 10 and $\\ln$ for base $e$ in these problems." },
    },
    {
      id: "read-graph",
      title: "Writing the equation from a graph",
      body:
        "Find the asymptote first: it is $x=h$. One unit to its right the argument equals 1 and $\\log_b1=0$, so the height of the graph at $x=h+1$ is the vertical shift $k$. Then use the direction (rising or falling) to decide whether there is a reflection, and one more point to confirm the base.\n\nWrite $y=\\log_b(x-h)+k$ and substitute a second point as a check.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-4, 10],
          y: [-4, 6],
          curves: [{ kind: "fn", expr: "ln(x-1)/ln(2)+2", domain: [1.02, 10], tone: "accent" }],
          vlines: [{ x: 1, tone: "muted", label: "x = 1" }],
          points: [{ x: 2, y: 2, label: "(2, 2)", tone: "success" }, { x: 3, y: 3, label: "(3, 3)", tone: "success" }, { x: 5, y: 4, label: "(5, 4)", tone: "success" }],
          caption: "Asymptote $x=1$ gives $h=1$. The point $(2,2)$ is one unit right of the asymptote, so $k=2$. A second point $(3,3)$ gives base 2: $y=\\log_2(x-1)+2$.",
        },
      },
    },
  ],
  examples: [
    {
      id: "e1-domain",
      title: "Domain and asymptote of two shifted logs",
      difficulty: 1,
      problem: "Find the domain (inequality and interval) and vertical asymptote of (a) $f(x)=\\log_3(x+9)-2$ and (b) $g(x)=\\log_5(7-x)+1$.",
      steps: [
        { text: "(a) The argument must be positive.", math: "x+9>0\\;\\Rightarrow\\;x>-9" },
        { text: "Interval notation: the graph never reaches the asymptote, so use a parenthesis. The asymptote is where the argument is 0.", math: "D=(-9,\\infty),\\quad x=-9" },
        { text: "(b) Solve $7-x>0$. Subtract 7, then divide by $-1$ and FLIP the inequality.", math: "-x>-7\\;\\Rightarrow\\;x<7" },
        { text: "Interval notation and asymptote.", math: "D=(-\\infty,7),\\quad x=7" },
      ],
      answer: "(a) $x>-9$, $(-9,\\infty)$, asymptote $x=-9$. (b) $x<7$, $(-\\infty,7)$, asymptote $x=7$.",
    },
    {
      id: "e2-natural",
      title: "A coefficient on x with a negative",
      difficulty: 2,
      problem: "Find the domain and vertical asymptote of $h(x)=\\ln(4-3x)+2$.",
      steps: [
        { text: "The argument must be positive.", math: "4-3x>0" },
        { text: "Subtract 4.", math: "-3x>-4" },
        { text: "Divide by $-3$. The inequality flips.", math: "x<\\tfrac43" },
        { text: "The vertical shift $+2$ does not matter for the domain or the asymptote.", math: "D=\\left(-\\infty,\\tfrac43\\right),\\quad x=\\tfrac43" },
      ],
      answer: "$x<\\tfrac43$; domain $(-\\infty,\\tfrac43)$; vertical asymptote $x=\\tfrac43$.",
    },
    {
      id: "e3-graph",
      title: "Graph by transformation",
      difficulty: 3,
      problem: "Graph $y=\\log_2(x+3)-1$. List five points and state the domain, range and asymptote.",
      diagram: {
        type: "graph",
        x: [-5, 9],
        y: [-5, 5],
        curves: [{ kind: "fn", expr: "ln(x+3)/ln(2)-1", domain: [-2.95, 9], tone: "accent" }],
        vlines: [{ x: -3, tone: "muted", label: "x = -3" }],
        points: [
          { x: -2.5, y: -2, tone: "success" },
          { x: -2, y: -1, tone: "success" },
          { x: -1, y: 0, tone: "success" },
          { x: 1, y: 1, tone: "success" },
          { x: 5, y: 2, tone: "success" },
        ],
      },
      steps: [
        { text: "Start with the parent $\\log_2x$ using the inverse of $2^x$. Parent points swap the exponential's pairs.", math: "\\left(\\tfrac12,-1\\right),\\ (1,0),\\ (2,1),\\ (4,2),\\ (8,3)" },
        { text: "The $+3$ inside moves every point LEFT 3, so subtract 3 from each $x$-value.", math: "\\left(-\\tfrac52,-1\\right),\\ (-2,0),\\ (-1,1),\\ (1,2),\\ (5,3)" },
        { text: "The $-1$ outside moves every point DOWN 1, so subtract 1 from each $y$-value.", math: "\\left(-\\tfrac52,-2\\right),\\ (-2,-1),\\ (-1,0),\\ (1,1),\\ (5,2)" },
        { text: "The asymptote shifted left with the inside shift. Domain needs $x+3>0$. The range is unchanged.", math: "x=-3,\\quad D=(-3,\\infty),\\quad R=(-\\infty,\\infty)" },
        { text: "Check one point in the equation: $x=5$ gives $\\log_2 8-1=3-1=2$.", math: "(5,2)\\ \\checkmark" },
      ],
      answer: "Points $(-2.5,-2),(-2,-1),(-1,0),(1,1),(5,2)$; asymptote $x=-3$; $D=(-3,\\infty)$; $R=\\mathbb{R}$.",
    },
    {
      id: "e4-write-equation",
      title: "Write the equation from a graph with a reflection",
      difficulty: 4,
      problem: "The graph of $g$ is a log function with base 3. It has a vertical asymptote at $x=1$, is decreasing, and passes through $(2,2)$ and $(4,1)$. Find $g(x)$.",
      diagram: {
        type: "graph",
        x: [-1, 11],
        y: [-3, 6],
        curves: [{ kind: "fn", expr: "-ln(x-1)/ln(3)+2", domain: [1.02, 11], tone: "accent" }],
        vlines: [{ x: 1, tone: "muted", label: "x = 1" }],
        points: [{ x: 2, y: 2, label: "(2, 2)", tone: "success" }, { x: 4, y: 1, label: "(4, 1)", tone: "success" }],
      },
      steps: [
        { text: "The asymptote is $x=1$, so the inside is $x-1$.", math: "g(x)=a\\log_3(x-1)+k" },
        { text: "At $x=2$ the argument is $1$ and $\\log_31=0$, so the output there is just $k$. The point $(2,2)$ gives $k=2$.", math: "k=2" },
        { text: "The graph is decreasing, so there is a reflection over the $x$-axis: $a=-1$.", math: "g(x)=-\\log_3(x-1)+2" },
        { text: "Check the second point: at $x=4$, $\\log_3 3=1$, so $g(4)=-1+2=1$.", math: "g(4)=1\\ \\checkmark" },
        { text: "Extra check: $g(10)=-\\log_39+2=0$, so the graph crosses the $x$-axis at 10.", math: "g(10)=0" },
      ],
      answer: "$g(x)=-\\log_3(x-1)+2$",
    },
    {
      id: "e5-full-transformation",
      title: "From the exponential to a shifted log",
      difficulty: 5,
      problem: "Describe, in order, how to transform the graph of $y=4^x$ into the graph of $y=\\log_4(x-3)-2$. State the domain, range and asymptote of the result.",
      steps: [
        { text: "Inverse first: reflect $y=4^x$ over the line $y=x$ (swap $x$ and $y$) to get the parent log $y=\\log_4x$. The asymptote $y=0$ becomes $x=0$.", math: "y=4^x\\;\\to\\;y=\\log_4x" },
        { text: "The $-3$ inside shifts the graph RIGHT 3. Every point and the asymptote move: $x=0$ becomes $x=3$.", math: "y=\\log_4(x-3),\\quad x=3" },
        { text: "The $-2$ outside shifts the graph DOWN 2. The asymptote $x=3$ does not move.", math: "y=\\log_4(x-3)-2" },
        { text: "Domain needs $x-3>0$. The range of a log is all reals.", math: "D=(3,\\infty),\\quad R=(-\\infty,\\infty)" },
        { text: "Check an anchor point. The parent point $(4,1)$ moves right 3 and down 2 to $(7,-1)$, and $\\log_4(7-3)-2=1-2=-1$.", math: "(7,-1)\\ \\checkmark" },
      ],
      answer: "Reflect over $y=x$, then shift right 3 and down 2. $D=(3,\\infty)$, $R=\\mathbb{R}$, asymptote $x=3$.",
    },
  ],
  checkpoints: [
    { id: "cp-inverse-pt", afterSection: "table-from-exp", question: { templateId: "u3.log-graphs.inverse-point", difficulty: 1 } },
    { id: "cp-key-points", afterSection: "parent-shape", question: { templateId: "u3.log-graphs.key-points", difficulty: 2 } },
    {
      id: "cp-asymptote-static",
      afterSection: "transformations",
      question: {
        prompt: "What is the equation of the vertical asymptote of $y=\\log_2(x+4)-6$?",
        answer: {
          kind: "choice",
          options: [
            { id: "a", label: "$x=-4$" },
            { id: "b", label: "$x=4$" },
            { id: "c", label: "$y=-6$" },
            { id: "d", label: "$x=-6$" },
          ],
          correct: "a",
        },
        answerDisplay: "x=-4",
        hints: ["Set the argument equal to 0.", "The vertical shift does not move a vertical asymptote."],
        solution: [
          { text: "The asymptote is where the argument is zero.", math: "x+4=0\\;\\Rightarrow\\;x=-4" },
          { text: "The $-6$ shifts the graph down but the asymptote stays at $x=-4$." },
        ],
      },
    },
    { id: "cp-domain", afterSection: "domain-asymptote", question: { templateId: "u3.log-domain-asymptote.domain", difficulty: 2 } },
    {
      id: "cp-domain-static",
      afterSection: "domain-asymptote",
      question: {
        prompt: "Find the domain of $y=\\log(5-2x)+1$ in interval notation.",
        answer: { kind: "interval", parts: [{ lo: -Infinity, hi: 2.5, loClosed: false, hiClosed: false }], notation: "any", variable: "x" },
        answerDisplay: "\\left(-\\infty,\\tfrac52\\right)",
        hints: ["Set the argument greater than 0.", "Dividing by $-2$ flips the inequality."],
        solution: [
          { text: "Argument positive.", math: "5-2x>0\\;\\Rightarrow\\;-2x>-5" },
          { text: "Divide by $-2$ and flip.", math: "x<\\tfrac52" },
        ],
        inputHint: "Interval like (-inf, 2.5)",
      },
    },
    { id: "cp-graph-eq", afterSection: "read-graph", question: { templateId: "u3.log-graphs.graph-to-equation", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Moving $\\log(x+4)$ to the right 4.",
      why: "A change inside the function acts on $x$ and goes the opposite way. $x+4=0$ at $x=-4$, so the asymptote and the graph shift LEFT 4.",
      fix: "Find where the argument equals 0 to locate the asymptote, then shift the whole graph with it.",
      id: "transformation-direction",
    },
    {
      mistake: "Writing the domain of $\\log(a-x)+k$ as $(a,\\infty)$.",
      why: "$a-x>0$ means $x<a$. Dividing by $-1$ flips the inequality, so the domain is $(-\\infty,a)$.",
      fix: "Solve the inequality line by line and flip the sign any time you divide or multiply by a negative.",
      id: "inequality-direction",
    },
    {
      mistake: "Saying the asymptote of $\\log(x+h)+k$ is $y=k$.",
      why: "$y=k$ is the horizontal line the vertical shift moves to; the log graph has a VERTICAL asymptote at $x=-h$.",
      fix: "Set the argument to 0. The result is an $x=$ equation.",
      id: "asymptote-hole",
    },
    {
      mistake: "Plotting points $(x,\\log x)$ straight from the exponential table without swapping coordinates.",
      why: "The log's inputs are the exponential's outputs. $(2,4)$ on $y=2^x$ becomes $(4,2)$ on $y=\\log_2x$.",
      fix: "Make three rows: input, exponential output, then swap into the log table.",
      id: "inverse-procedure",
    },
    {
      mistake: "Claiming a log function has a horizontal asymptote.",
      why: "A log keeps growing, slowly but without bound, as $x\\to\\infty$. Only its inverse, the exponential, levels off.",
      fix: "Exponentials have horizontal asymptotes; logs have vertical asymptotes.",
    },
  ],
  practice: {
    templateIds: [
      "u3.log-graphs.inverse-point",
      "u3.log-graphs.key-points",
      "u3.log-graphs.graph-to-equation",
      "u3.log-graphs.true-statements",
      "u3.log-domain-asymptote.domain",
      "u3.log-domain-asymptote.vertical-asymptote",
      "u3.log-domain-asymptote.test-values",
      "u3.exp-graphs.graph-to-equation",
      "u3.exp-graphs.transformations",
      "u3.exp-graphs.plot-points",
      "u3.exp-graphs.features",
      "u3.exp-log-inverse.domain-range",
    ],
  },
  mastery: {
    templateIds: [
      "u3.log-graphs.key-points",
      "u3.log-graphs.graph-to-equation",
      "u3.log-domain-asymptote.domain",
      "u3.log-domain-asymptote.test-values",
      "u3.exp-graphs.transformations",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Day 7 uses textbook-style worksheets (\"12.5 Logarithmic Functions WS#1 and WS#2\") and the unit page labels it \"Deltamath only\". Mr. Gloade graphs by transformation using three tables: the parent exponential (for example $4^x$ or $3^x$ for $x=-2$ to $3$), the inverse log table, and then the shifted table with the horizontal shift applied to the $x$-values of the log table. He writes the domain first as an inequality (argument $>0$, solved for $x$) and then in interval notation, uses $\\log$ with no subscript for base 10 and $\\ln$ for base $e$, and states the vertical asymptote of $\\log_b(x-h)+k$ as $x=h$. The notes also ask students to describe the transformations from a base-4 exponential to a base-4 log shifted right and down (inverse first, then the translation).",
  supplemental: [
    {
      title: "Transformations and the asymptote of exponential graphs",
      body:
        "An exponential $y=a\\,b^{x-h}+k$ moves right $h$ and up $k$ from the parent $b^x$. Its horizontal asymptote is $y=k$ (the vertical shift DOES move it), its $y$-intercept is $ab^{-h}+k$, and its range is $(k,\\infty)$ if $a>0$ or $(-\\infty,k)$ if $a<0$. For example $y=2\\cdot3^{x-1}-4$ has asymptote $y=-4$, range $(-4,\\infty)$ and passes through $(1,-2)$.\n\nCompare the two families: for an exponential the vertical shift moves the horizontal asymptote, and for a log the horizontal shift moves the vertical asymptote.",
      reason: "The teacher gives only the parent table for $4^x$ and $3^x$ and the domain and range of inverses; transformations of exponentials with their horizontal asymptote are a gap in his Day 7 materials, and the question bank tests them.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Vocabulary glossary, “Asymptote”",
      issue: "The glossary defines an asymptote as a line the graph \"approaches but never reaches\". That is false for horizontal and slant asymptotes.",
      correction: "An asymptote describes what the graph does as $x$ or $y$ grows without bound. A graph never touches a vertical asymptote, but it can cross a horizontal one: $f(x)=\\dfrac{x}{x^2+1}$ crosses $y=0$ at $x=0$.",
    },
    {
      source: "u2d7noteskey.pdf (Day 7 Notes Key), p.3, problem 11",
      issue: "The domain of $\\log_3(x+12)-5$ is written $(-\\infty,12)$ after correctly solving $x>-12$.",
      correction: "The domain is $(-12,\\infty)$.",
    },
    {
      source: "u2d7noteskey.pdf, p.3, problem 12",
      issue: "The domain of $\\log_3(12-x)+5$ is written $(12,\\infty)$ after solving $x<12$.",
      correction: "The domain is $(-\\infty,12)$.",
    },
    {
      source: "u2d7noteskey.pdf (Day 7 Notes Key), p.3, problem 9",
      issue: "The reflections of $\\log_9x$ are written $g(x)=\\log(-x)$ and $g(x)=-\\log(x)$ with the base 9 dropped (the HW key keeps the subscript).",
      correction: "They should be $g(x)=\\log_9(-x)$ and $g(x)=-\\log_9(x)$. Without a subscript, $\\log$ means base 10.",
    },
    {
      source: "u2d7noteskey.pdf and u2d7hwkey.pdf",
      issue: "Neither key has an answer for problem 10 or for problems 17 to 22 (asymptotes), and the notes key stops at problem 16.",
      correction: "For problems 17 to 22 use the rule that the vertical asymptote of $\\log_b(x-h)+k$ is $x=h$ (set the argument equal to 0). Check problem 10 by testing the written equation against the points on the graph.",
    },
  ],
};
