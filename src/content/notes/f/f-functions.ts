import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-functions",
  unitId: "f",
  title: "What Is a Function?",
  subtitle: "A rule that turns each input into exactly one output.",
  bigIdea:
    "A **function** is a rule that takes an **input** and gives back exactly one **output**. Math writes the rule as $f(x)$, and the set of allowed inputs (the **domain**) and the set of results (the **range**) tell you where the rule works. Almost everything in Math 3, from exponential growth to inverse functions and transformations, is a statement about functions.",
  before: ["f-variables-expressions", "f-coordinate-plane", "f-lines"],
  videos: [
    {
      youtubeId: "7JZ0IfCQ488",
      title: "What Is a Function? | Precalculus",
      seconds: 666,
      why: "An introduction to what a function is. It goes with the sections **What a function is and why you care** and **Seeing a function: tables, diagrams and graphs**.",
    },
    {
      youtubeId: "DrEXTC6mIO8",
      title: "Functions - Vertical Line Test, Ordered Pairs, Tables, Domain and Range",
      seconds: 654,
      why: "Covers the vertical line test, ordered pairs, tables, domain and range. It goes with the sections **Seeing a function: tables, diagrams and graphs** and **Domain and range**.",
    },
    {
      youtubeId: "HyNie_PYgsY",
      title: "Evaluating Functions - Basic Introduction | Algebra",
      seconds: 709,
      why: "A basic introduction to evaluating functions. It goes with the section **Function notation and evaluating**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a function is and why you care",
      blocks: [
        {
          type: "text",
          text: "Think of a vending machine. You press button B4 and a bag of pretzels drops. Press B4 again and you get pretzels again. The same button never gives you pretzels once and chips the next time. A function works the same way: it is a rule that always gives the same result for the same starting value.",
        },
        {
          type: "list",
          items: [
            "A **function** is a rule that gives **exactly one output** for each allowed input.",
            "You see functions everywhere: a taxi fare depends on the distance, a savings balance depends on the time, and the area of a circle depends on its radius.",
            "Math gives the rule a short name and a short notation, so you can talk about many rules at once without confusion.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will meet functions in nearly every unit: inverse functions, transformations of graphs, polynomial functions, exponential and logarithmic functions, and trig functions. All of them are functions in the sense defined here. This page gives you the language and the tools for all of them.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Input and output",
          meaning: "The **input** is the number you put into the rule. The **output** is the number the rule gives back.",
          example: "The rule is \"double it and add 3\". Input 4 gives output $2\\cdot4+3=11$.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter that stands for a number that can change. In this page the letter $x$ stands for an input and $y$ stands for an output.",
          example: "If $x=4$, then $2x+3$ means $2\\cdot4+3=11$.",
        },
        {
          type: "term",
          term: "Function",
          meaning: "A rule that matches each allowed input with **exactly one** output.",
          example: "\"Double it and add 3\" is a function. The rule \"give a number whose square is 9\" is **not**: the input 9 has two answers, 3 and $-3$.",
        },
        {
          type: "term",
          term: "Independent and dependent variable",
          meaning: "The **independent variable** is the input. You choose it freely. The **dependent variable** is the output. Its value depends on what you chose.",
          example: "A taxi charges based on miles. The miles are the independent variable. The fare is the dependent variable.",
        },
        {
          type: "term",
          term: "Domain",
          meaning: "The collection (a **set**) of **all allowed inputs**. Curly braces $\\{\\ \\}$ are used to list the members of a set, such as $\\{1,2,3\\}$.",
          example: "For the rule \"1 divided by $x$\", 0 is not allowed, because you cannot divide by 0. So the domain is every number except 0.",
        },
        {
          type: "term",
          term: "Range",
          meaning: "The collection (set) of **all outputs** the function actually produces.",
          example: "For \"square the input\", every output is 0 or positive, so the range is all numbers $0$ or greater.",
        },
        {
          type: "term",
          term: "Ordered pair",
          meaning: "Two numbers written in parentheses as $(\\text{input},\\text{output})$. The input is always first.",
          example: "$(3,9)$ for the rule $2x+3$ says that input 3 gives output 9.",
        },
      ],
    },
    {
      id: "notation",
      title: "Function notation and evaluating",
      blocks: [
        {
          type: "text",
          text: "Instead of writing \"the rule 'double it and add 3'\", math gives the rule a name, usually a letter such as $f$, and writes the rule as an equation.",
        },
        {
          type: "equation",
          name: "Function notation",
          latex: "y = f(x)",
          inWords: "y equals f of x. The output y is what the function f gives you when the input is x.",
          symbols: [
            { symbol: "f", meaning: "The **name** of the function. Other letters work too: $g$, $h$, or $C$ for a cost function. It is not a number and it is not multiplied by anything." },
            { symbol: "x", meaning: "The **input** (independent variable)." },
            { symbol: "f(x)", meaning: "Read \"f of x\". It means \"the output of $f$ when the input is $x$\". The parentheses hold the input. They do **not** mean multiply." },
            { symbol: "y", meaning: "The **output** (dependent variable). $y$ and $f(x)$ are two names for the same number." },
          ],
          use: "Use it to name a rule. Writing $f(x)=2x+3$ defines the rule: take the input, double it, add 3.",
          example: "If $f(x)=2x+3$, then $f(5)=2\\cdot5+3=10+3=13$, so the ordered pair $(5,13)$ is on the function.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "$f(x)$ does **not** mean $f$ times $x$. It is a name followed by an input in parentheses. If $f(x)=2x+3$, then $f(3)$ is **not** $f\\cdot3$. It is $2\\cdot3+3=9$.",
        },
      ],
      subsections: [
        {
          id: "evaluating",
          title: "Evaluating: put the input in",
          blocks: [
            {
              type: "text",
              text: "To **evaluate** a function means to find its output for a given input. Replace every $x$ in the rule with the input, using parentheses around it, then do the arithmetic.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                "Write the rule with the input in parentheses where each $x$ was.",
                "Follow the order of operations: exponents first, then multiplying, then adding and subtracting.",
                "Write the answer as $f(\\text{input})=\\text{output}$.",
              ],
            },
            {
              type: "example",
              title: "Evaluate $f(x)=2x+3$ at three inputs",
              problem: "Find $f(3)$, $f(-2)$ and $f(0)$ for $f(x)=2x+3$.",
              steps: [
                { text: "For $f(3)$, replace $x$ with 3. Multiply first, because multiplying comes before adding: $2\\cdot3=6$.", math: "f(3)=2(3)+3=6+3" },
                { text: "Add: $6+3=9$.", math: "f(3)=9" },
                { text: "For $f(-2)$, replace $x$ with $-2$. Keep the parentheses so the negative sign goes with the 2. A positive times a negative is negative: $2\\cdot(-2)=-4$.", math: "f(-2)=2(-2)+3=-4+3" },
                { text: "Add: $-4+3=-1$.", math: "f(-2)=-1" },
                { text: "For $f(0)$, replace $x$ with 0. Anything times 0 is 0, so only the 3 is left.", math: "f(0)=2(0)+3=0+3=3" },
              ],
              answer: "$f(3)=9$, $f(-2)=-1$, $f(0)=3$.",
            },
          ],
        },
        {
          id: "expression-input",
          title: "When the input is not a number",
          blocks: [
            {
              type: "text",
              text: "The input can be a letter or an expression, for example $f(a+1)$. The method is the same: put the whole input in parentheses wherever $x$ was. Then simplify. The answer is an expression instead of a single number.",
            },
            {
              type: "example",
              title: "Evaluate $g(x)=x^2-4x$ at $-1$ and at $a+1$",
              problem: "Find $g(-1)$ and $g(a+1)$.",
              steps: [
                { text: "For $g(-1)$, replace each $x$ with $(-1)$. Do the exponent first: $(-1)^2=(-1)(-1)=1$.", math: "g(-1)=(-1)^2-4(-1)=1-4(-1)" },
                { text: "Multiply: $-4\\cdot(-1)=4$, because two negatives multiply to a positive. Then add.", math: "g(-1)=1+4=5" },
                { text: "For $g(a+1)$, replace each $x$ with $(a+1)$, with parentheses around the whole input.", math: "g(a+1)=(a+1)^2-4(a+1)" },
                { text: "Expand $(a+1)^2$ as $(a+1)(a+1)=a^2+a+a+1=a^2+2a+1$. Distribute the $-4$ over both terms in $(a+1)$: $-4\\cdot a=-4a$ and $-4\\cdot1=-4$.", math: "a^2+2a+1-4a-4" },
                { text: "Combine the like terms: $2a-4a=-2a$ and $1-4=-3$.", math: "g(a+1)=a^2-2a-3" },
              ],
              answer: "$g(-1)=5$ and $g(a+1)=a^2-2a-3$. Check with $a=2$: $g(3)=9-12=-3$, and $2^2-2(2)-3=4-4-3=-3$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "$f(a+1)$ is **not** $f(a)+f(1)$. Put the whole input in the rule. For $f(x)=2x+3$: $f(a+1)=2(a+1)+3=2a+5$, but $f(a)+f(1)=(2a+3)+5=2a+8$.",
            },
          ],
        },
      ],
    },
    {
      id: "pictures",
      title: "Seeing a function: tables, diagrams and graphs",
      blocks: [
        {
          type: "text",
          text: "A function can be shown in four ways: as a rule (an equation), as a **table**, as a **mapping diagram**, or as a **graph**. Look at pictures first, and the formal test comes next.",
        },
      ],
      subsections: [
        {
          id: "tables-mappings",
          title: "Tables and mapping diagrams",
          blocks: [
            {
              type: "text",
              text: "A **table** lists inputs and outputs side by side. A **mapping diagram** draws the inputs in one column, the outputs in another, and an arrow from each input to its output.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "mapping",
                  domain: ["1", "2", "3"],
                  range: ["4", "5", "6"],
                  arrows: [[0, 0], [1, 0], [2, 1]],
                },
                caption: "A function. Each input has exactly one arrow leaving it. Two inputs (1 and 2) can share the same output 4. That is allowed.",
              },
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "mapping",
                  domain: ["1", "2"],
                  range: ["4", "5", "6"],
                  arrows: [[0, 0], [0, 1], [1, 2]],
                },
                caption: "Not a function. The input 1 has two arrows, going to 4 and to 5. One input must not give two outputs.",
              },
            },
            {
              type: "table",
              headers: ["Table", "Function?", "Why"],
              rows: [
                ["Inputs $1,2,3$ give outputs $4,4,5$", "Yes", "Each input appears once with one output. Two inputs sharing an output is fine."],
                ["Inputs $1,1,2$ give outputs $4,5,6$", "No", "The input 1 gives both 4 and 5."],
                ["Inputs $0,1,2$ give outputs $7,7,7$", "Yes", "Every input gives 7. This is a function with one output value."],
              ],
              caption: "The test: look for an input that is used twice with different outputs.",
            },
            {
              type: "callout",
              tone: "remember",
              text: "The rule is about **inputs**, not outputs. Many inputs can lead to the same output. One input can never lead to two outputs.",
            },
          ],
        },
        {
          id: "graph-vlt",
          title: "Graphs and the vertical line test",
          blocks: [
            {
              type: "text",
              text: "A **graph** plots each ordered pair as a point on the coordinate plane. The input $x$ is how far you go right (or left), and the output $y$ is how far you go up (or down). A graph shows a function when no input has two outputs. Two outputs for one input would mean two points at the same $x$ value, one above the other, so a **vertical line** would touch both.",
            },
            {
              type: "visual",
              visual: {
                kind: "vertical-line-test",
                props: { test: "vertical" },
                caption: "Slide the vertical line across each graph. If it ever touches the graph in two or more points, the graph is not a function.",
              },
            },
            {
              type: "list",
              items: [
                "**Vertical line test:** if every vertical line crosses the graph at most once, the graph is a function.",
                "A circle centered at the origin fails: the vertical line $x=0$ hits it at the top and the bottom.",
                "A **parabola** (a U-shaped curve) that opens upward, such as $y=x^2$, passes: each vertical line hits it once.",
                "A parabola that opens sideways (a U lying on its side) fails.",
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "A vertical line at $x=c$ contains all the points whose input is $c$. If it touches the graph twice, the input $c$ has two different outputs. That breaks the definition of a function. So \"vertical line hits twice\" and \"one input, two outputs\" say the same thing.",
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
          text: "The **domain** is every input that is allowed. The **range** is every output that actually comes out. Unless a problem says otherwise, the domain is every number the rule can handle. Two things stop a rule from working: **dividing by 0**, and **taking the square root of a negative number** (the answer is not a real number, which means it is not on the ordinary number line).",
        },
        {
          type: "equation",
          name: "Domain restriction: a denominator",
          latex: "\\dfrac{1}{u}\\ \\text{is allowed only when}\\ u\\neq 0",
          inWords: "A fraction is allowed only when its bottom is not zero.",
          symbols: [
            { symbol: "u", meaning: "Whatever expression sits in the denominator (the bottom of the fraction), such as $x$ or $x-3$." },
            { symbol: "\\neq", meaning: "\"Is not equal to\"." },
            { symbol: "1", meaning: "The numerator (top). It can be any number." },
          ],
          use: "Set the denominator equal to 0, solve, and exclude those inputs from the domain.",
          example: "For $f(x)=\\dfrac{1}{x-3}$: $x-3=0$ when $x=3$ (add 3 to both sides). So $x=3$ is excluded.",
        },
        {
          type: "equation",
          name: "Domain restriction: a square root",
          latex: "\\sqrt{u}\\ \\text{is a real number only when}\\ u\\ge 0",
          inWords: "A square root is a real number only when the number under it is zero or positive.",
          symbols: [
            { symbol: "\\sqrt{\\ \\ }", meaning: "The square root sign. $\\sqrt{9}=3$ because $3\\cdot3=9$." },
            { symbol: "u", meaning: "The expression under the root sign (the **radicand**)." },
            { symbol: "\\ge", meaning: "\"Is greater than or equal to\"." },
          ],
          use: "Write $u\\ge0$ and solve it as you would an equation. The answer is the domain.",
          example: "For $h(x)=\\sqrt{x-2}$: $x-2\\ge0$, so add 2 to both sides to get $x\\ge2$.",
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: "A short way to write a range of numbers. A square bracket $[$ or $]$ means the end number **is included**. A round bracket $($ or $)$ means it is **not included**. The symbol $\\infty$ (infinity) means the numbers go on forever, and always gets a round bracket.",
          example: "$x\\ge2$ is written $[2,\\infty)$. All numbers except 3 is written $(-\\infty,3)\\cup(3,\\infty)$, where $\\cup$ means \"together with\".",
        },
      ],
      subsections: [
        {
          id: "domain-range-graph",
          title: "Reading domain and range from a graph",
          blocks: [
            {
              type: "text",
              text: "Domain is the left-to-right spread of the graph (the $x$ values it covers). Range is the up-to-down spread (the $y$ values it covers).",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-2, 8],
                  y: [-1, 5],
                  curves: [{ kind: "fn", expr: "sqrt(x-2)", domain: [2, 8], tone: "accent", label: "h(x)", endpoints: { left: true } }],
                  points: [
                    { x: 2, y: 0, label: "(2, 0)", tone: "accent" },
                    { x: 6, y: 2, label: "(6, 2)", tone: "success" },
                  ],
                  xLabel: "x",
                  yLabel: "y",
                },
                caption: "The graph of $h(x)=\\sqrt{x-2}$ starts at $x=2$ and goes right forever, so the domain is $x\\ge2$. It starts at height 0 and goes up forever, so the range is $y\\ge0$.",
              },
            },
            {
              type: "example",
              title: "Domain and range of $h(x)=\\sqrt{x-2}$",
              problem: "Find the domain and range of $h(x)=\\sqrt{x-2}$.",
              steps: [
                { text: "A square root needs a non-negative number under it, so require $x-2\\ge0$.", math: "x-2\\ge0" },
                { text: "Add 2 to both sides to get $x$ alone. Adding the same number to both sides keeps the statement true.", math: "x\\ge2" },
                { text: "Write the domain in interval notation. The 2 is allowed, so it gets a square bracket.", math: "[2,\\infty)" },
                { text: "For the range, notice that a square root sign never gives a negative number, and the output at $x=2$ is $\\sqrt{0}=0$. Larger inputs give larger outputs with no top limit: $h(6)=\\sqrt{4}=2$ and $h(11)=\\sqrt{9}=3$.", math: "h(x)\\ge0" },
                { text: "Write the range in interval notation.", math: "[0,\\infty)" },
              ],
              answer: "Domain $[2,\\infty)$ and range $[0,\\infty)$.",
            },
            {
              type: "try",
              prompt: "Find the domain of $f(x)=\\dfrac{5}{x+4}$.",
              hint: "Set the bottom equal to 0 and solve. That input is not allowed.",
              answer: "$x+4=0$ gives $x=-4$ (subtract 4 from both sides). The domain is every number except $-4$, written $(-\\infty,-4)\\cup(-4,\\infty)$.",
            },
          ],
        },
      ],
    },
    {
      id: "parent-functions",
      title: "Parent functions: the basic shapes",
      blocks: [
        {
          type: "text",
          text: "A **parent function** is the simplest member of a family of functions. Every other function in the family is a stretched, flipped or moved copy of it. If you know the shape and the domain and range of each parent, you can recognize most graphs on sight. In Math 3 you will move and stretch these shapes, which is called a **transformation**.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-4, 4],
              y: [-4, 6],
              curves: [
                { kind: "fn", expr: "x", domain: [-4, 4], tone: "muted", label: "x" },
                { kind: "fn", expr: "x^2", domain: [-2.4, 2.4], tone: "accent", label: "x^2" },
                { kind: "fn", expr: "abs(x)", domain: [-4, 4], tone: "warning", label: "|x|" },
                { kind: "fn", expr: "sqrt(x)", domain: [0, 4], tone: "success", label: "sqrt(x)" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "Four parent shapes: the line $y=x$, the parabola $y=x^2$, the V-shaped $y=|x|$ and the half-parabola $y=\\sqrt{x}$.",
          },
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-3, 3],
              y: [-6, 8],
              curves: [
                { kind: "fn", expr: "x^3", domain: [-2, 2], tone: "danger", label: "x^3" },
                { kind: "fn", expr: "2^x", domain: [-3, 3], tone: "secondary", label: "2^x" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "The cubic $y=x^3$ rises through the origin, and the exponential $y=2^x$ stays above the $x$-axis and grows faster and faster.",
          },
        },
      ],
      subsections: [
        {
          id: "parent-equations",
          title: "The six parent equations",
          blocks: [
            {
              type: "equation",
              name: "Linear parent function",
              latex: "f(x)=x",
              inWords: "The output equals the input.",
              symbols: [
                { symbol: "f(x)", meaning: "The output of the function." },
                { symbol: "x", meaning: "The input. The output is the same number." },
              ],
              use: "Its graph is a straight line through the origin, rising one unit for each unit to the right.",
              example: "$f(-3)=-3$ and $f(5)=5$.",
            },
            {
              type: "equation",
              name: "Quadratic parent function",
              latex: "f(x)=x^2",
              inWords: "The output is the input multiplied by itself.",
              symbols: [
                { symbol: "x^2", meaning: "$x$ squared, which is $x\\cdot x$. It is never negative." },
              ],
              use: "Its graph is a U-shaped curve called a parabola, with its lowest point at the origin.",
              example: "$f(-2)=(-2)(-2)=4$ and $f(2)=2\\cdot2=4$. The inputs 2 and $-2$ share the output 4.",
            },
            {
              type: "equation",
              name: "Absolute value parent function",
              latex: "f(x)=|x|",
              inWords: "The output is the distance of the input from 0.",
              symbols: [
                { symbol: "|x|", meaning: "**Absolute value** of $x$: how far $x$ is from 0 on the number line. It is $x$ if $x\\ge0$, and $-x$ if $x<0$. It is never negative." },
              ],
              use: "Its graph is a V with its corner at the origin.",
              example: "$|-3|=3$ because $-3$ is 3 steps from 0. $|3|=3$. $|0|=0$.",
            },
            {
              type: "equation",
              name: "Square root parent function",
              latex: "f(x)=\\sqrt{x}",
              inWords: "The output is the number that, multiplied by itself, gives the input.",
              symbols: [
                { symbol: "\\sqrt{x}", meaning: "The principal (non-negative) square root of $x$. It needs $x\\ge0$." },
              ],
              use: "Its graph starts at the origin and curves to the right and up. There is no graph for negative inputs.",
              example: "$f(4)=\\sqrt{4}=2$ because $2\\cdot2=4$. $f(9)=3$.",
            },
            {
              type: "equation",
              name: "Cubic parent function",
              latex: "f(x)=x^3",
              inWords: "The output is the input multiplied by itself three times.",
              symbols: [
                { symbol: "x^3", meaning: "$x$ cubed, which is $x\\cdot x\\cdot x$. It keeps the sign of $x$." },
              ],
              use: "Its graph is an S-shaped curve that passes through the origin.",
              example: "$f(2)=2\\cdot2\\cdot2=8$ and $f(-2)=(-2)(-2)(-2)=-8$.",
            },
            {
              type: "equation",
              name: "Exponential parent function",
              latex: "f(x)=b^x\\quad (b>0,\\ b\\neq1)",
              inWords: "The output is the base b used as a factor x times (when x is a whole number; other inputs are covered in Unit 3). For a base like 2, $f(x)=2^x$.",
              symbols: [
                { symbol: "b", meaning: "The **base**, a fixed positive number that is not 1. It is not the input." },
                { symbol: "x", meaning: "The **exponent**, which is the input. It sits up high because it counts copies of $b$." },
                { symbol: ">", meaning: "\"Is greater than\"." },
                { symbol: "\\neq", meaning: "\"Is not equal to\". A base of 1 gives $1^x=1$ for every $x$, which is just a flat line." },
              ],
              use: "Its graph grows (for $b>1$) faster and faster and never touches the $x$-axis. You study it in Unit 3.",
              example: "For $f(x)=2^x$: $f(3)=2\\cdot2\\cdot2=8$, $f(0)=1$ and $f(-1)=\\dfrac{1}{2}$.",
            },
            {
              type: "table",
              headers: ["Parent", "Equation", "Shape", "Domain", "Range"],
              rows: [
                ["Linear", "$f(x)=x$", "Straight line", "All real numbers", "All real numbers"],
                ["Quadratic", "$f(x)=x^2$", "U-shaped parabola", "All real numbers", "$y\\ge0$"],
                ["Absolute value", "$f(x)=|x|$", "V shape", "All real numbers", "$y\\ge0$"],
                ["Square root", "$f(x)=\\sqrt{x}$", "Half a sideways parabola", "$x\\ge0$", "$y\\ge0$"],
                ["Cubic", "$f(x)=x^3$", "S shape", "All real numbers", "All real numbers"],
                ["Exponential", "$f(x)=2^x$", "Rises fast, never touches the $x$-axis", "All real numbers", "$y>0$"],
              ],
              caption: "All real numbers means every number on the number line. The words \"real numbers\" refer to the ordinary numbers you can put on a number line.",
            },
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: is it a function?",
          problem: "A set of ordered pairs is $\\{(1,3),(2,5),(3,3),(4,7)\\}$. Is it a function? What are its domain and range?",
          steps: [
            { text: "List the inputs (the first numbers). They are 1, 2, 3 and 4. No input repeats, so no input can have two outputs.", math: "\\text{inputs: }1,2,3,4" },
            { text: "The outputs are 3, 5, 3 and 7. The output 3 appears twice, but that is allowed, because the rule only forbids one **input** having two outputs.", math: "\\text{outputs: }3,5,3,7" },
            { text: "The domain is the set of inputs. The range is the set of different outputs, with the repeat listed once.", math: "\\text{domain }\\{1,2,3,4\\},\\ \\text{range }\\{3,5,7\\}" },
          ],
          answer: "Yes, it is a function. Domain $\\{1,2,3,4\\}$ and range $\\{3,5,7\\}$.",
        },
        {
          type: "example",
          title: "Medium: a cost function",
          problem: "A gym charges a \\$25 sign-up fee plus \\$3 for each class. The cost in dollars of $n$ classes is $C(n)=25+3n$. Find $C(4)$, then find how many classes cost \\$61.",
          steps: [
            { text: "Here $n$ (the number of classes) is the independent variable and $C$ (the cost) is the dependent variable. For $C(4)$, replace $n$ with 4.", math: "C(4)=25+3(4)" },
            { text: "Multiply first: $3\\cdot4=12$. Then add.", math: "C(4)=25+12=37" },
            { text: "For the second part you know the output, 61, and want the input. Set the rule equal to 61.", math: "25+3n=61" },
            { text: "Subtract 25 from both sides to get the term with $n$ alone. This undoes the adding of 25.", math: "3n=36" },
            { text: "Divide both sides by 3 to undo the multiplying by 3.", math: "n=12" },
            { text: "Check: $C(12)=25+3\\cdot12=25+36=61$. It matches.", math: "C(12)=61" },
          ],
          answer: "$C(4)=\\$37$, and \\$61 buys $12$ classes. The domain makes sense only for $n=0,1,2,\\dots$, because you cannot take a negative number of classes.",
        },
        {
          type: "example",
          title: "Hard: evaluate a function from a rule with a square root",
          problem: "Let $k(x)=\\sqrt{x+5}-3$. Find $k(4)$, find $k(-5)$, state the domain, and decide whether $k(-6)$ exists.",
          steps: [
            { text: "For $k(4)$, replace $x$ with 4. Add under the root first: $4+5=9$.", math: "k(4)=\\sqrt{4+5}-3=\\sqrt{9}-3" },
            { text: "$\\sqrt{9}=3$ because $3\\cdot3=9$. Subtract 3.", math: "k(4)=3-3=0" },
            { text: "For $k(-5)$, replace $x$ with $-5$. Under the root, $-5+5=0$.", math: "k(-5)=\\sqrt{-5+5}-3=\\sqrt{0}-3=0-3=-3" },
            { text: "For the domain, the number under the root cannot be negative: $x+5\\ge0$. Subtract 5 from both sides.", math: "x\\ge-5" },
            { text: "$-6$ is less than $-5$, so it is outside the domain. Under the root you would get $-6+5=-1$, and $\\sqrt{-1}$ is not a real number. So $k(-6)$ does not exist as a real number.", math: "\\sqrt{-1}\\ \\text{is not real}" },
            { text: "For the range: the square root part is $0$ or more, and it is $0$ at $x=-5$. So the smallest output is $0-3=-3$, and outputs grow without limit.", math: "k(x)\\ge-3" },
          ],
          answer: "$k(4)=0$, $k(-5)=-3$, the domain is $[-5,\\infty)$ and $k(-6)$ does not exist as a real number. The smallest output is $-3$, so the range is $[-3,\\infty)$.",
        },
        {
          type: "example",
          title: "Hard: reading a graph",
          problem: "A graph of $f$ passes through $(-2,6)$, $(0,2)$ and $(3,2)$. Find $f(0)$, find every $x$ with $f(x)=2$, and say whether the graph can be a function if it also passes through $(3,5)$.",
          steps: [
            { text: "The point $(0,2)$ is an (input, output) pair, so the output at input 0 is 2.", math: "f(0)=2" },
            { text: "To solve $f(x)=2$, look for points with output 2. Both $(0,2)$ and $(3,2)$ have it, so the inputs are 0 and 3. Two different inputs sharing one output is allowed.", math: "x=0\\ \\text{or}\\ x=3" },
            { text: "If the graph also contains $(3,5)$, the input 3 would have two outputs, 2 and 5. That breaks the definition.", math: "(3,2)\\ \\text{and}\\ (3,5)\\ \\text{share}\\ x=3" },
          ],
          answer: "$f(0)=2$, and $f(x)=2$ at $x=0$ and $x=3$. With the extra point $(3,5)$ the graph fails the vertical line test, so it would not be a function.",
        },
        {
          type: "try",
          prompt: "Let $f(x)=3x-5$. Find $f(4)$ and $f(a+2)$.",
          hint: "Put the input in parentheses, multiply, then subtract. For $a+2$, distribute the 3 to both terms.",
          answer: "$f(4)=3(4)-5=12-5=7$. $f(a+2)=3(a+2)-5=3a+6-5=3a+1$.",
        },
        {
          type: "try",
          prompt: "Is $\\{(2,1),(3,4),(2,5)\\}$ a function? Give the reason.",
          hint: "Look at the first numbers. Does any one appear twice?",
          answer: "No. The input 2 is paired with both 1 and 5.",
        },
        {
          type: "try",
          prompt: "Find the domain of $g(x)=\\sqrt{3x-6}$ in interval notation.",
          hint: "Require $3x-6\\ge0$, add 6, then divide by 3.",
          answer: "$3x-6\\ge0$ gives $3x\\ge6$ (add 6), so $x\\ge2$ (divide by 3). The domain is $[2,\\infty)$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Correct"],
          rows: [
            ["Reading $f(3)$ as $f\\cdot3$", "$f$ is a name, not a number. The parentheses hold the input.", "If $f(x)=2x+3$, $f(3)=2\\cdot3+3=9$"],
            ["$f(a+1)=f(a)+f(1)$", "The whole input goes into the rule at once. Functions do not split over addition.", "$f(a+1)=2(a+1)+3=2a+5$"],
            ["Dropping parentheses: $g(-1)=-1^2-4(-1)$", "The exponent then applies only to the 1, not to $-1$.", "$g(-1)=(-1)^2-4(-1)=5$"],
            ["Saying a repeated output breaks a function", "Only a repeated **input** with different outputs does.", "$(1,4)$ and $(2,4)$ are fine."],
            ["Writing $[2,\\infty]$ for $x\\ge2$", "Infinity is not a number you can reach, so it gets a round bracket.", "$[2,\\infty)$"],
            ["Using the output values to find the domain", "Domain is about the inputs ($x$), range is about the outputs ($y$).", "For $\\sqrt{x-2}$: domain $x\\ge2$, range $y\\ge0$"],
          ],
        },
      ],
    },
    {
      id: "in-math-3",
      title: "Where this shows up in Math 3",
      blocks: [
        {
          type: "list",
          items: [
            "**Function notation and interval notation (Unit 1):** you write domain and range with brackets and evaluate $f(a+1)$ all the time.",
            "**Inverse functions (Unit 1):** an inverse swaps the inputs and outputs. It is a function only when the original passes the **horizontal** line test, the sideways cousin of the vertical line test.",
            "**Transformations (Unit 1):** shifting, flipping and stretching the parent graphs from this page.",
            "**Exponential and logarithmic functions (Unit 3):** $f(x)=b^x$ and its inverse, with domain and range restrictions.",
            "**Polynomial and rational functions:** the domain rules (no dividing by 0) decide where a graph has holes and breaks.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Function", "A rule giving **exactly one output** for each allowed input", "$f(x)=2x+3$"],
      ["Function notation", "$y=f(x)$. $f$ is a name; $f(x)$ is the output for input $x$. It does not mean $f\\cdot x$.", "$f(3)=2(3)+3=9$"],
      ["Evaluating", "Put the whole input in parentheses where $x$ was, then simplify", "$f(a+1)=2(a+1)+3=2a+5$"],
      ["Independent and dependent", "Input is independent. Output is dependent.", "Miles (input), fare (output)"],
      ["Table, mapping, graph", "No input may have two outputs. For a graph, use the vertical line test.", "A circle fails; $y=x^2$ passes"],
      ["Domain", "All allowed inputs. Exclude $u=0$ in a denominator and $u<0$ under a square root.", "$\\sqrt{x-2}$: $[2,\\infty)$"],
      ["Range", "All outputs the function produces", "$f(x)=x^2$: $[0,\\infty)$"],
      ["Interval notation", "Square bracket includes the end number. Round bracket excludes it. Infinity always gets a round bracket.", "$x\\ge2$ is $[2,\\infty)$"],
      ["Parent functions", "Linear, quadratic, absolute value, square root, cubic, exponential, each with a basic shape", "$|x|$ is a V; $2^x$ stays above the $x$-axis"],
    ],
    caption: "Many inputs may share an output. One input must never have two outputs.",
  },
};
