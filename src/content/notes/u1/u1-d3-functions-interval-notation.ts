import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u1-d3-functions-interval-notation",
  unitId: "u1",
  title: "Functions and Interval Notation",
  subtitle: "Rules that give one answer per input, and a short way to write which numbers are allowed.",
  bigIdea:
    "A **function** is a rule that gives exactly one output for every input. The **domain** is the set of inputs that are allowed, and the **range** is the set of outputs you actually get. **Interval notation** is the short way to write those sets of numbers. Every later topic in this course, from graphs to logarithms, is described with these words.",
  before: ["f-functions", "f-inequalities", "f-coordinate-plane", "f-signed-arithmetic"],
  videos: [
    {
      youtubeId: "DrEXTC6mIO8",
      title: "Functions - Vertical Line Test, Ordered Pairs, Tables, Domain and Range",
      seconds: 654,
      why: "A video on telling functions from non-functions with the vertical line test, ordered pairs and tables, and on domain and range. It goes with the sections **How to tell if something is a function** and **Domain and range**.",
    },
    {
      youtubeId: "Ww7xtG2S7IM",
      title: "Interval Notation",
      seconds: 651,
      why: "A video on interval notation. It goes with the section **Interval notation**.",
    },
    {
      youtubeId: "djT6-YamHaA",
      title: "How To Find The Domain of a Function - Radicals, Fractions & Square Roots - Interval Notation",
      seconds: 1125,
      why: "A longer video on finding the domain of a function with fractions and square roots, written in interval notation. It goes with the section **Domain from an equation**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a function is and why you care",
      blocks: [
        {
          type: "text",
          text: "Think of a vending machine. You press button B4 and you always get the same snack. If pressing B4 sometimes gave chips and sometimes gave a candy bar, you could not trust the machine. A function is a rule that behaves like the trustworthy machine.",
        },
        {
          type: "list",
          items: [
            "A **function** takes an **input**, follows a rule, and gives back one **output**.",
            "The same input must **always** give the same output.",
            "Different inputs are allowed to give the same output.",
            "Graphs, tables, lists of pairs and equations can all describe a function.",
          ],
        },
        {
          type: "text",
          text: "This matters because almost everything later in the course, such as inverse functions, transformations, exponentials and logarithms, is stated in terms of functions. You also need a short way to say which numbers go in and which come out. That is **interval notation**.",
        },
      ],
      subsections: [
        {
          id: "words",
          title: "The words you need",
          blocks: [
            {
              type: "term",
              term: "Relation",
              meaning: "Any rule or list that pairs inputs with outputs. Every function is a relation, but not every relation is a function.",
              example: "The pairs $(1,4)$ and $(1,7)$ form a relation.",
            },
            {
              type: "term",
              term: "Ordered pair",
              meaning: "Two numbers in parentheses, written $(x, y)$. The first is the input and the second is the output. Order matters: $(2,5)$ is not $(5,2)$.",
              example: "$(3, 9)$ means the input is 3 and the output is 9.",
            },
            {
              type: "term",
              term: "Function",
              meaning: "A relation in which **every input has exactly one output**.",
              example: "$\\{(1,4),(2,5),(3,4)\\}$ is a function. Each input 1, 2, 3 appears once.",
            },
            {
              type: "term",
              term: "Domain",
              meaning: "The set of all **inputs** ($x$-values) that are allowed.",
              example: "For $\\{(1,4),(2,5),(3,4)\\}$ the domain is $\\{1,2,3\\}$.",
            },
            {
              type: "term",
              term: "Range",
              meaning: "The set of all **outputs** ($y$-values) that actually happen. List a repeated output once.",
              example: "For $\\{(1,4),(2,5),(3,4)\\}$ the range is $\\{4,5\\}$.",
            },
            {
              type: "term",
              term: "Set",
              meaning: "A collection of things, here numbers, written inside curly braces $\\{\\ \\}$. Order does not matter and a repeated number is listed once.",
              example: "$\\{4, 5\\}$ is the set containing the numbers 4 and 5.",
            },
            {
              type: "term",
              term: "Expression and equation",
              meaning: "An **expression** is numbers and letters combined with operations, such as $2x + 1$. An **equation** says two things are equal, such as $y = 2x + 1$. A function is often given as an equation.",
              example: "$x^2 - 3x + 1$ is an expression. $f(x) = x^2 - 3x + 1$ is an equation.",
            },
            {
              type: "term",
              term: "Variable",
              meaning: "A letter, such as $x$, that stands for a number that can change. The input is usually $x$ and the output is usually $y$.",
              example: "In $y = 2x$, if $x = 3$ then $y = 6$.",
            },
          ],
        },
      ],
    },
    {
      id: "is-it-a-function",
      title: "How to tell if something is a function",
      blocks: [
        {
          type: "text",
          text: "Ask one question every time: **does any input have two different outputs?** If yes, it is not a function. To explain your answer, name the repeated input, for example \"the input 5 has two different outputs.\"",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A repeated **output** is fine. Only a repeated **input** with different outputs breaks the rule. $(1,4)$ and $(3,4)$ both give 4, and that is still a function.",
        },
      ],
      subsections: [
        {
          id: "lists-tables",
          title: "Lists, tables and mapping diagrams",
          blocks: [
            {
              type: "text",
              text: "Look only at the inputs (the first number in each pair, or the $x$ column of a table). Check whether any input shows up twice with different outputs.",
            },
            {
              type: "table",
              headers: ["Relation", "Inputs", "Any input twice with different outputs?", "Function?"],
              rows: [
                ["$\\{(1,4),(2,5),(3,4),(4,7)\\}$", "$1,2,3,4$", "No. All inputs differ.", "Yes"],
                ["$\\{(2,1),(2,3),(5,0)\\}$", "$2,2,5$", "Yes. The input 2 gives 1 and 3.", "No"],
                ["$\\{(0,6),(1,6),(2,6)\\}$", "$0,1,2$", "No. The output 6 repeats, which is allowed.", "Yes"],
              ],
              caption: "Check the inputs only.",
            },
            {
              type: "text",
              text: "A **mapping diagram** draws arrows from each input (left column) to its output (right column). It is a function when every input has exactly one arrow leaving it.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "mapping",
                  domain: ["1", "2", "3"],
                  range: ["4", "5"],
                  arrows: [
                    [0, 0],
                    [1, 1],
                    [2, 0],
                  ],
                  caption: "Each input has one arrow. Inputs 1 and 3 both point to 4, and that is allowed. This is a function.",
                },
                caption: "A mapping diagram that is a function.",
              },
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "mapping",
                  domain: ["1", "2", "3"],
                  range: ["4", "5", "6"],
                  arrows: [
                    [0, 0],
                    [1, 1],
                    [1, 2],
                    [2, 0],
                  ],
                  caption: "The input 2 has two arrows, one to 5 and one to 6. This is not a function.",
                },
                caption: "A mapping diagram that is not a function.",
              },
            },
          ],
        },
        {
          id: "graphs",
          title: "Graphs and the vertical line test",
          blocks: [
            {
              type: "text",
              text: "On a graph, the input is how far you go left or right. A **vertical line** at one input value shows all the outputs for that input. So the picture rule is the vertical line test.",
            },
            {
              type: "term",
              term: "Vertical line test",
              meaning: "If any vertical line crosses a graph in more than one point, the graph is **not** a function. If every vertical line crosses at most once, it is a function.",
              example: "A circle centered at the origin fails: the line $x = 0$ hits it at the top and at the bottom.",
            },
            {
              type: "list",
              items: [
                "A **parabola** is the U-shaped curve of $y = x^2$. It opens up or down, or sideways if the letters swap, as in $x = y^2$.",
                "A **circle** is a round loop. An **ellipse** is a circle stretched into an oval.",
                "A **square root curve** is the half-parabola lying on its side that comes from $y = \\sqrt{x}$.",
                "A **sine wave** is a smooth curve that rises and falls again and again, like a wave.",
                "A **jump** is a place where the graph breaks and starts again at a different height.",
              ],
            },
            {
              type: "visual",
              visual: {
                kind: "vertical-line-test",
                props: { test: "vertical" },
                caption: "Slide the vertical line across each graph. If it ever hits two points at once, the graph fails.",
              },
            },
            {
              type: "table",
              headers: ["Graph", "Vertical line test", "Function?"],
              rows: [
                ["Straight slanted line, $y = 2x + 1$", "Passes", "Yes"],
                ["Parabola opening up or down, $y = x^2$", "Passes", "Yes"],
                ["Sideways parabola, $x = y^2$", "Fails: $x = 4$ hits $y = 2$ and $y = -2$", "No"],
                ["Circle or ellipse", "Fails", "No"],
                ["Horizontal line, $y = 3$", "Passes", "Yes"],
                ["Vertical line, $x = 3$", "Fails: the one input 3 has infinitely many outputs", "No"],
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "The vertical line test is the \"one input, one output\" rule drawn as a picture. A vertical line marks one input. Each point where it touches the graph is an output for that input. Two touches mean two outputs.",
            },
            {
              type: "try",
              prompt: "Is $\\{(3,1),(4,1),(5,2),(3,1)\\}$ a function? The pair $(3,1)$ is listed twice.",
              answer: "Yes. The input 3 appears twice, but both times with the output 1, so it still has exactly one output. The inputs 4 and 5 appear once each.",
              hint: "Compare the outputs for the input 3, not just whether it repeats.",
            },
          ],
        },
      ],
    },
    {
      id: "function-notation",
      title: "Function notation",
      blocks: [
        {
          type: "text",
          text: "Mathematicians give a function a name, usually $f$, and write $f(x)$ for its output. It is read \"f of x\". It does **not** mean $f$ times $x$.",
        },
        {
          type: "term",
          term: "Function notation",
          meaning: "Writing $f(x)$ to mean \"the output of the function $f$ when the input is $x$\".",
          example: "If $f(x) = 2x + 1$, then $f(4)$ means the output when the input is 4.",
        },
        {
          type: "equation",
          name: "Evaluating a function",
          latex: "f(a) = \\text{the rule with every } x \\text{ replaced by } a",
          inWords: "To find f of a, take the rule for f and put a in place of every x, then work out the result.",
          symbols: [
            { symbol: "f", meaning: "The name of the function. It could be $g$, $h$ or any letter." },
            { symbol: "(\\ )", meaning: "Parentheses holding the input. They are not multiplication here." },
            { symbol: "x", meaning: "The input variable used in the rule." },
            { symbol: "a", meaning: "The actual input you are given. It can be a number, such as $-2$, or an expression, such as $a+1$." },
          ],
          use: "Use it whenever you are asked for $f(\\text{something})$. Put the input inside parentheses when you substitute, especially if it is negative.",
          example: "For $f(x) = x^2 - 3x + 1$ and $a = 4$: $f(4) = 4^2 - 3(4) + 1 = 16 - 12 + 1 = 5$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Always put the input in parentheses. For $f(x) = x^2$, $f(-3) = (-3)^2 = 9$. Without parentheses, $-3^2$ means $-(3\\cdot 3) = -9$, which is wrong.",
        },
        {
          type: "example",
          title: "Evaluate with a number and with an expression",
          problem: "Let $f(x) = x^2 - 3x + 1$. Find $f(-2)$ and $f(a+1)$.",
          steps: [
            {
              text: "Replace every $x$ with $(-2)$. Use parentheses so the negative sign is part of the number being squared.",
              math: "f(-2) = (-2)^2 - 3(-2) + 1",
            },
            {
              text: "Square first: $(-2)(-2) = 4$. Then multiply $-3$ by $-2$, which is $+6$ because two negatives multiply to a positive.",
              math: "= 4 + 6 + 1",
            },
            { text: "Add from left to right.", math: "= 11" },
            {
              text: "Now replace every $x$ with the whole expression $(a+1)$. The parentheses keep the whole expression together.",
              math: "f(a+1) = (a+1)^2 - 3(a+1) + 1",
            },
            {
              text: "Expand $(a+1)^2 = (a+1)(a+1) = a^2 + 2a + 1$, and distribute the $-3$ to both terms in $(a+1)$.",
              math: "= a^2 + 2a + 1 - 3a - 3 + 1",
            },
            {
              text: "Combine like terms: $2a - 3a = -a$ and $1 - 3 + 1 = -1$.",
              math: "= a^2 - a - 1",
            },
          ],
          answer: "$f(-2) = 11$ and $f(a+1) = a^2 - a - 1$.",
        },
        {
          type: "try",
          prompt: "If $f(x) = 2x^2 - 5$, find $f(-3)$.",
          answer: "$f(-3) = 2(-3)^2 - 5 = 2(9) - 5 = 18 - 5 = 13$.",
          hint: "Square $-3$ first, then multiply by 2.",
        },
      ],
      subsections: [
        {
          id: "difference-quotient",
          title: "Extension: the difference quotient",
          blocks: [
            {
              type: "text",
              text: "Sometimes the input is $x + h$, where $h$ is a small change in $x$. Comparing the outputs at $x+h$ and at $x$, then dividing by the change $h$, measures how fast the output changes. This is the average rate of change, and it leads to calculus.",
            },
            {
              type: "equation",
              name: "Difference quotient",
              latex: "\\frac{f(x+h) - f(x)}{h}, \\quad h \\ne 0",
              inWords: "Take f of x plus h, subtract f of x, and divide the result by h.",
              symbols: [
                { symbol: "f(x+h)", meaning: "The output when the input is $x$ moved over by $h$." },
                { symbol: "f(x)", meaning: "The output at the starting input $x$." },
                { symbol: "f(x+h) - f(x)", meaning: "How much the output changed. The minus sign subtracts the whole of $f(x)$." },
                { symbol: "h", meaning: "The change in the input. It is not zero." },
                { symbol: "\\ne", meaning: "\"Is not equal to\". You cannot divide by 0, so $h$ cannot be 0." },
              ],
              use: "Use it to find the average rate of change between $x$ and $x+h$. Substitute, subtract, factor out $h$ and cancel it.",
              example: "For $f(x) = 3x$: $f(x+h) = 3x + 3h$, so $\\dfrac{3x+3h-3x}{h} = \\dfrac{3h}{h} = 3$.",
              formulaId: "u1.difference-quotient",
            },
            {
              type: "example",
              title: "Simplify a difference quotient",
              problem: "For $f(x) = x^2 + 3x$, simplify $\\dfrac{f(x+h) - f(x)}{h}$ where $h \\ne 0$.",
              steps: [
                {
                  text: "Substitute $x + h$ for every $x$, using parentheses, and expand $(x+h)^2 = x^2 + 2xh + h^2$.",
                  math: "f(x+h) = (x+h)^2 + 3(x+h) = x^2 + 2xh + h^2 + 3x + 3h",
                },
                {
                  text: "Subtract $f(x) = x^2 + 3x$. The minus sign applies to **both** terms of $f(x)$, so $x^2$ and $3x$ cancel.",
                  math: "f(x+h) - f(x) = 2xh + h^2 + 3h",
                },
                {
                  text: "Every term on top has an $h$. Factor $h$ out, then cancel it with the $h$ on the bottom. Cancelling is allowed because $h \\ne 0$.",
                  math: "\\frac{h(2x + h + 3)}{h} = 2x + h + 3",
                },
              ],
              answer: "$2x + h + 3$",
            },
          ],
        },
      ],
    },
    {
      id: "domain-range",
      title: "Domain and range",
      blocks: [
        {
          type: "text",
          text: "Domain asks: **which inputs can I use?** Range asks: **which outputs do I get?** On a graph, the domain is how far left to right the graph reaches. The range is how far bottom to top it reaches.",
        },
        {
          type: "table",
          headers: ["Question", "Domain", "Range"],
          rows: [
            ["Asks", "Which inputs are allowed?", "Which outputs happen?"],
            ["Variable", "$x$", "$y$ (or $f(x)$)"],
            ["On a graph", "Scan left to right", "Scan bottom to top"],
            ["Use on a graph", "Look at the $x$-values covered", "Look at the $y$-values covered"],
          ],
        },
      ],
      subsections: [
        {
          id: "from-graph",
          title: "Reading them from a graph",
          blocks: [
            {
              type: "term",
              term: "Asymptote",
              meaning: "A line that a curve gets closer and closer to but never touches.",
              example: "The curve $y = 2^x$ gets closer to the line $y = 0$ on the left but never reaches it.",
            },
            {
              type: "term",
              term: "Vertex",
              meaning: "The turning point of a parabola: its lowest point if it opens up, or its highest point if it opens down.",
              example: "The vertex of $y = x^2 - 4$ is the point $(0, -4)$.",
            },
            {
              type: "list",
              items: [
                "A **closed circle** (filled dot) means the endpoint is **included**.",
                "An **open circle** means the endpoint is **excluded**: the graph gets there but does not include that point.",
                "An arrow on the end of a graph means it keeps going forever.",
                "A value the curve gets closer and closer to but never reaches, such as the height of a horizontal asymptote that the curve never touches, is excluded.",
              ],
            },
            {
              type: "visual",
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
                  caption: "The graph of $y = x^2 - 4$ only for $-3 \\le x < 2$.",
                },
                caption: "Domain: from $-3$ (closed) to $2$ (open). Range: from the lowest point $-4$ up to the highest point $5$.",
              },
            },
            {
              type: "example",
              title: "Domain and range of a restricted parabola",
              problem: "The graph above shows $y = x^2 - 4$ for $-3 \\le x < 2$. Give its domain and range. Each answer is shown as an inequality first and then in interval notation, which the next section explains fully.",
              steps: [
                {
                  text: "Domain: the graph starts at $x = -3$ with a closed circle (included) and ends at $x = 2$ with an open circle (excluded).",
                  math: "-3 \\le x < 2",
                },
                {
                  text: "Range, lowest point: the lowest point of a parabola that opens up is its vertex at $x = 0$. Find its height by substituting.",
                  math: "f(0) = 0^2 - 4 = -4",
                },
                {
                  text: "Range, highest point: the curve is higher at the left end than at the right end, so check $x = -3$. This point is included.",
                  math: "f(-3) = (-3)^2 - 4 = 9 - 4 = 5",
                },
                {
                  text: "At the open right end, $f(2) = 4 - 4 = 0$. That is below 5, so it does not change the range. The outputs run from $-4$ up to $5$, with both included.",
                  math: "-4 \\le y \\le 5",
                },
              ],
              answer: "Domain: $-3 \\le x < 2$, which is $[-3, 2)$. Range: $-4 \\le y \\le 5$, which is $[-4, 5]$.",
            },
          ],
        },
        {
          id: "from-equation",
          title: "Domain from an equation",
          blocks: [
            {
              type: "text",
              text: "With an equation, begin by assuming **every real number** is allowed. A **real number** is any number on the number line: whole numbers, fractions, negatives, decimals, and numbers like $\\sqrt{2}$. Then remove any input that breaks arithmetic. Only two things break it in this course so far.",
            },
            {
              type: "list",
              items: [
                "**Dividing by zero.** A denominator can never be $0$.",
                "**A square root of a negative.** The number under an even root (square root, fourth root) cannot be negative, because no real number squared is negative.",
              ],
            },
            {
              type: "term",
              term: "Radicand",
              meaning: "The expression under a root symbol.",
              example: "In $\\sqrt{2x - 6}$ the radicand is $2x - 6$.",
            },
            {
              type: "equation",
              name: "Domain restrictions",
              latex: "\\frac{p(x)}{q(x)}:\\; q(x) \\ne 0 \\qquad \\sqrt[n]{r(x)}\\ (n \\text{ even}):\\; r(x) \\ge 0",
              inWords: "In a fraction, the bottom cannot equal zero. Under an even root, the inside must be zero or bigger.",
              symbols: [
                { symbol: "p(x),\\ q(x)", meaning: "The top and the bottom of a fraction. Each is an expression that uses $x$." },
                { symbol: "q(x) \\ne 0", meaning: "The bottom is not allowed to be zero." },
                { symbol: "\\sqrt[n]{\\ \\ }", meaning: "The $n$th root. For $n=2$ it is the ordinary square root, written without the small 2." },
                { symbol: "n \\text{ even}", meaning: "The root index is an even number such as 2 or 4." },
                { symbol: "r(x)", meaning: "The radicand: what is under the root." },
                { symbol: "r(x) \\ge 0", meaning: "The radicand must be greater than or equal to zero." },
              ],
              use: "Use it to find the domain of an equation. Write each restriction as an inequality, solve it, then combine. Odd roots, such as the cube root, have no restriction.",
              example: "For $\\dfrac{1}{x-5}$: $x - 5 \\ne 0$, so $x \\ne 5$. For $\\sqrt{x-1}$: $x - 1 \\ge 0$, so $x \\ge 1$.",
              formulaId: "u1.domain-restrictions",
            },
            {
              type: "example",
              title: "Domain with a root and a denominator",
              problem: "Find the domain of $g(x) = \\dfrac{\\sqrt{2x - 6}}{x - 5}$.",
              steps: [
                {
                  text: "The radicand cannot be negative, so write that as an inequality.",
                  math: "2x - 6 \\ge 0",
                },
                {
                  text: "Solve it. Add 6 to both sides to undo the $-6$, then divide both sides by 2 (a positive number, so the inequality does not flip).",
                  math: "2x \\ge 6 \\;\\Rightarrow\\; x \\ge 3",
                },
                {
                  text: "The denominator cannot be zero. Solve for the value that would make it zero by adding 5 to both sides.",
                  math: "x - 5 \\ne 0 \\;\\Rightarrow\\; x \\ne 5",
                },
                {
                  text: "Combine both rules. Start at 3 (included) and go up forever, but remove 5, which lies inside that range.",
                  math: "[3, 5) \\cup (5, \\infty)",
                },
                {
                  text: "Check one value of each kind. At $x = 4$: the root is $\\sqrt{2}$ and the bottom is $-1$, fine. At $x = 5$: the bottom is 0, not allowed. At $x = 2$: the radicand is $-2$, not allowed.",
                },
              ],
              answer: "Domain: $[3, 5) \\cup (5, \\infty)$.",
            },
            {
              type: "try",
              prompt: "Find the domain of $h(x) = \\dfrac{1}{x^2 - 9}$ in words (which inputs are not allowed).",
              answer: "The bottom cannot be 0: $x^2 - 9 = 0$ gives $x^2 = 9$, so $x = 3$ or $x = -3$. The domain is every real number except $3$ and $-3$.",
              hint: "Set the bottom equal to 0 and solve. Two numbers square to 9.",
            },
          ],
        },
      ],
    },
    {
      id: "interval-notation",
      title: "Interval notation",
      blocks: [
        {
          type: "text",
          text: "Domain and range are sets of numbers, often a whole stretch of the number line. Writing every number is impossible, so we write the two **endpoints** instead.",
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: "A way to write a stretch of numbers by its two endpoints, smallest first, with a bracket or parenthesis at each end.",
          example: "$[-3, 2)$ means all numbers from $-3$ up to, but not including, $2$.",
        },
        {
          type: "term",
          term: "Infinity",
          meaning: "The symbol $\\infty$ means \"keeps going without end\". It is not a number you can reach, so it always gets a parenthesis. $-\\infty$ means \"keeps going down without end\".",
          example: "$x > 4$ is $(4, \\infty)$.",
        },
        {
          type: "table",
          headers: ["Symbol", "Meaning", "Number line", "Inequality"],
          rows: [
            ["$($ or $)$", "Endpoint **not** included (always used with $\\infty$)", "Open circle", "$<$ or $>$"],
            ["$[$ or $]$", "Endpoint **included**", "Closed circle", "$\\le$ or $\\ge$"],
          ],
        },
        {
          type: "visual",
          visual: {
            kind: "interval-number-line",
            caption: "Switch between an inequality, a number line and interval notation to see them match.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: "The smaller number always comes first: write $[-3, 2)$, never $[2, -3)$. Read the number line left to right and the interval is written in the same order.",
        },
      ],
      subsections: [
        {
          id: "three-ways",
          title: "Three ways to write the same set",
          blocks: [
            {
              type: "text",
              text: "Your teacher's notes use a three-way table: **set notation**, **interval notation** and a **number line**. Set notation is also called set-builder notation. The bar $\\mid$ is read \"such that\", so $\\{x \\mid -3 < x \\le 8\\}$ reads \"the set of all $x$ such that $x$ is greater than $-3$ and at most $8$\".",
            },
            {
              type: "table",
              headers: ["Inequality or set notation", "Interval notation", "Number line"],
              rows: [
                ["$x > 4$", "$(4, \\infty)$", "Open circle at 4, shade right"],
                ["$x \\le -2$", "$(-\\infty, -2]$", "Closed circle at $-2$, shade left"],
                ["$\\{x \\mid -3 < x \\le 8\\}$", "$(-3, 8]$", "Open at $-3$, closed at 8, shade between"],
                ["$\\{x \\mid x \\le 4 \\text{ or } x > 9\\}$", "$(-\\infty, 4] \\cup (9, \\infty)$", "Two shaded rays with a gap"],
                ["All real numbers", "$(-\\infty, \\infty)$", "Whole line shaded"],
              ],
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "number-line",
                  min: -2,
                  max: 12,
                  parts: [
                    { lo: -Infinity, hi: 4, loClosed: false, hiClosed: true },
                    { lo: 9, hi: Infinity, loClosed: false, hiClosed: false },
                  ],
                  caption: "Two separate rays: everything up to 4 (included), and everything above 9 (not included).",
                },
                caption: "$(-\\infty, 4] \\cup (9, \\infty)$ on a number line.",
              },
            },
          ],
        },
        {
          id: "union",
          title: "Unions and single values",
          blocks: [
            {
              type: "term",
              term: "Union",
              meaning: "The symbol $\\cup$ joins separate pieces into one set: a number is in the union if it is in **either** piece.",
              example: "$(-\\infty, 4] \\cup (9, \\infty)$ includes $0$ and $10$ but not $6$.",
            },
            {
              type: "list",
              items: [
                "Use $\\cup$ when the graph or the set has **separate pieces** with a gap.",
                "In set notation, join separate rays with **or**, not **and**. No number is both $\\le 4$ and $> 9$, so \"and\" would give the empty set.",
                "A single value is a set, written $\\{7\\}$ (or $[7, 7]$). Interval notation needs two endpoints, so $[7]$ is wrong.",
                "Isolated points are joined with a union: $\\{-4\\} \\cup \\{3\\} \\cup \\{5\\}$.",
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "Infinity gets a parenthesis because you can never arrive at it. A bracket says \"this endpoint is a number in the set.\" Since $\\infty$ is not a number, there is nothing to include.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Writing $(-\\infty, 9)$ for $(-\\infty, 4] \\cup (9, \\infty)$ is wrong. It would include the gap between 4 and 9. Always check the gap on a number line.",
            },
            {
              type: "try",
              prompt: "Write $x \\ge -1$ and $x < 6$ together as one interval, and write $x < -2$ or $x \\ge 5$ in interval notation.",
              answer: "$-1 \\le x < 6$ is $[-1, 6)$. $x < -2$ or $x \\ge 5$ is $(-\\infty, -2) \\cup [5, \\infty)$.",
              hint: "Closed ends get brackets, open ends and infinity get parentheses.",
            },
          ],
        },
      ],
    },
    {
      id: "putting-together",
      title: "Putting it together: a graph with breaks",
      blocks: [
        {
          type: "text",
          text: "Your teacher's graph pages mix lines, curves, jumps and an exponential with an asymptote. The method is the same every time.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Run the vertical line test. State function or not function, and for not-function name a repeated input.",
            "Scan left to right for the domain. Note open and closed ends and any gaps.",
            "Scan bottom to top for the range. Find the lowest and highest $y$ reached.",
            "Write both in interval notation, with parentheses for open ends, asymptote heights the graph never reaches, and infinity.",
          ],
        },
        {
          type: "table",
          headers: ["Graph", "Domain", "Range"],
          rows: [
            ["Slanted line forever in both directions", "$(-\\infty, \\infty)$", "$(-\\infty, \\infty)$"],
            ["Horizontal line $y = 3$", "$(-\\infty, \\infty)$", "$\\{3\\}$"],
            ["Parabola $y = x^2$", "$(-\\infty, \\infty)$", "$[0, \\infty)$"],
            ["Square root curve $y = \\sqrt{x}$", "$[0, \\infty)$", "$[0, \\infty)$"],
            ["Exponential $y = 2^x$ (asymptote $y = 0$)", "$(-\\infty, \\infty)$", "$(0, \\infty)$"],
            ["Sine wave $y = \\sin x$ (a function)", "$(-\\infty, \\infty)$", "$[-1, 1]$"],
            ["Circle $x^2 + y^2 = 4$ (not a function)", "$[-2, 2]$", "$[-2, 2]$"],
            ["Jump: $y = 1$ for $x < 0$ and $y = 3$ for $x \\ge 0$ (a function)", "$(-\\infty, \\infty)$", "$\\{1, 3\\}$"],
          ],
          caption: "The exponential never reaches $y = 0$, so 0 gets a parenthesis. A range with only one or two separate values is a set, written $\\{3\\}$ or $\\{1, 3\\}$. An **exponential** is a function like $2^x$, where the input is the power.",
        },
        {
          type: "example",
          title: "Check a sideways parabola",
          problem: "Is $x = y^2$ a function of $x$? Use the test on the input $x = 4$.",
          steps: [
            { text: "Find the outputs for the input $x = 4$ by solving $4 = y^2$.", math: "y^2 = 4" },
            { text: "Take the square root of both sides. A square root has two answers, a positive and a negative.", math: "y = 2 \\text{ or } y = -2" },
            { text: "The single input 4 has two different outputs, so the vertical line $x = 4$ crosses the graph twice." },
          ],
          answer: "It is not a function. The input $x = 4$ has outputs $2$ and $-2$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Saying a table is not a function because a $y$-value repeats", "Only an input with two different outputs breaks the rule", "Scan the $x$ column for repeats first"],
            ["Calling the vertical line $x = 3$ a function", "The input 3 has infinitely many outputs", "$y = c$ is a function, $x = c$ is not"],
            ["Using a bracket next to infinity, as in $[3, \\infty]$", "Infinity is not a number you can reach", "Always use $)$ next to $\\infty$"],
            ["Writing two pieces as one interval", "It includes the gap", "Join them with $\\cup$"],
            ["Swapping open and closed circles", "Open excludes the point", "Open circle $\\to$ parenthesis, closed circle $\\to$ bracket"],
            ["Writing $f(a+1) = a^2 + 1 - 3a + 1$", "$(a+1)^2$ is $a^2 + 2a + 1$, not $a^2 + 1$", "Put the input in parentheses, then expand"],
            ["Forgetting to exclude the zero of a denominator", "The root part may allow it, but the fraction does not", "List every restriction, then combine"],
          ],
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            "**Yea or Nay**: your teacher gives tables, ordered pairs, mapping diagrams and graphs and asks if each is a function. Explain by naming the repeated input.",
            "A page of 6 to 8 graphs asks **function? domain? range?** in interval notation.",
            "Evaluate $f(a)$ with a number, a negative number or an expression such as $f(a+1)$.",
            "Find the domain of a fraction or a root, then write it in interval notation with $\\cup$ if a value is removed.",
            "On the EOC, domain and range questions often ask you to choose the correct interval from four options. Check endpoints against the open or closed circles.",
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "Three checks before you write an answer: the smaller number comes first, infinity always has a parenthesis, and separate pieces are joined with $\\cup$.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      ["Function", "Every input has exactly one output", "$\\{(1,4),(3,4)\\}$ is a function; $\\{(2,1),(2,3)\\}$ is not"],
      ["Vertical line test", "A vertical line may cross the graph at most once", "Circle fails; parabola $y = x^2$ passes"],
      ["Function notation", "$f(a)$: replace every $x$ with $a$, in parentheses", "$f(x) = 2x^2 - 5$, $f(-3) = 2(9) - 5 = 13$"],
      ["Domain and range", "Domain = inputs ($x$), range = outputs ($y$)", "$y = x^2 - 4$ on $[-3, 2)$: range $[-4, 5]$"],
      ["Domain from an equation", "Denominator $\\ne 0$; even-root radicand $\\ge 0$", "$\\dfrac{\\sqrt{2x-6}}{x-5}$: $[3, 5) \\cup (5, \\infty)$"],
      ["Interval notation", "Smaller first; $[\\ ]$ included; $(\\ )$ excluded or infinite", "$x > 4$ is $(4, \\infty)$; $x \\le -2$ is $(-\\infty, -2]$"],
      ["Union and single values", "$\\cup$ joins pieces; a single value is $\\{7\\}$", "$(-\\infty, 4] \\cup (9, \\infty)$"],
      ["Difference quotient", "$\\dfrac{f(x+h) - f(x)}{h}$, $h \\ne 0$", "$f(x) = x^2 + 3x$ gives $2x + h + 3$"],
    ],
  },
  practice: [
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
  ],
};
