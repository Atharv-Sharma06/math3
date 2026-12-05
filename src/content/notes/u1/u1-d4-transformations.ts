import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u1-d4-transformations",
  unitId: "u1",
  title: "Transformations",
  subtitle: "How to slide, flip and resize a graph by changing its equation.",
  bigIdea:
    "A **transformation** changes a graph by sliding it, flipping it or stretching it, without changing the family of curve it belongs to. Almost every function in this course is a simple **parent function** (such as $y=x^2$) that has been moved or resized. If you know the parent and what each part of the equation does, you can sketch the new graph from a few key points and write an equation from a picture.",
  before: ["f-coordinate-plane", "f-signed-arithmetic", "f-lines", "f-functions", "f-quadratics", "f-exponents-roots", "u1-d3-functions-interval-notation"],
  videos: [
    {
      youtubeId: "Tmdrjs9xufc",
      title: "Transformations of Functions | Precalculus",
      seconds: 1314,
      why: "A long lesson on shifting, flipping and stretching graphs of functions. Watch it after you read **Changes outside the function** and **Changes inside the function**, and use it to see more examples.",
    },
    {
      youtubeId: "H8OQtxSRe_k",
      title: "Graphing Quadratic Functions Using Transformations",
      seconds: 190,
      why: "A short video on graphing a parabola by transforming the parent $y=x^2$. Watch it with **Worked examples** (the parabola examples).",
    },
    {
      youtubeId: "SLV600BpHpE",
      title: "Graphing Radical Functions Using Transformations & Plotting Points",
      seconds: 632,
      why: "Shows how to graph square root (radical) functions by moving the parent and by plotting points. Watch it with **Worked examples** (the square root examples).",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a transformation is and why you care",
      blocks: [
        {
          type: "text",
          text: "A graph is a picture of a rule. This lesson is about changing the rule a little and seeing how the picture changes. Instead of plotting many points for every new equation, you learn one basic graph and the small set of moves that turn it into all the others. This saves a lot of work, and the same moves come back later in this course with exponentials, logarithms, rational functions and sine and cosine waves.",
        },
        {
          type: "term",
          term: "Function",
          meaning: "A rule that gives exactly one output for each input. For example, the rule \"square the input\" is a function.",
          example: "Input 3 gives output 9.",
        },
        {
          type: "term",
          term: "Graph of a function",
          meaning: "The picture you get when you plot every point $(x,y)$ where $x$ is an input and $y$ is the output. $x$ is the horizontal position and $y$ is the vertical position.",
        },
        {
          type: "term",
          term: "$x$-axis and $y$-axis",
          meaning: "The two number lines a graph is drawn on. The **$x$-axis** is the horizontal one (left and right). The **$y$-axis** is the vertical one (up and down). They cross at the **origin** $(0,0)$. A point $(x,y)$ means: go $x$ across, then $y$ up (or down if $y$ is negative).",
        },
        {
          type: "term",
          term: "Function notation $f(x)$",
          meaning: "A way to name a function. $f(x)$ is read \"f of x\". It means \"the output of the function $f$ when the input is $x$\". It does **not** mean $f$ times $x$. Writing $y=f(x)$ says the output is $y$.",
          example: "If $f(x)=2x+1$, then $f(3)=2(3)+1=7$. The point $(3,7)$ is on the graph.",
        },
        {
          type: "term",
          term: "Parent function",
          meaning: "The simplest, unchanged version of a family of functions. Every other member of the family is a parent function that has been transformed.",
          example: "$y=x^2$ is the parent of every parabola.",
        },
        {
          type: "term",
          term: "Transformation",
          meaning: "A change to a graph that moves or resizes it. This lesson uses three kinds: **translation** (slide), **reflection** (flip) and **dilation** (stretch or shrink).",
        },
      ],
    },
    {
      id: "parents",
      title: "The parent functions",
      blocks: [
        {
          type: "text",
          text: "You need to recognise five parent functions on sight. Learn each one by its shape and by a few easy points. These points are your **key points**.",
        },
        {
          type: "term",
          term: "Key points",
          meaning: "A few easy-to-find points on a parent graph (often the start or vertex and two more). You move these points to draw the transformed graph, instead of plotting a whole curve.",
        },
        {
          type: "visual",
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
              caption: "Four parent graphs: line, parabola, square root and absolute value. All pass through the origin $(0,0)$.",
            },
            caption: "Four parent graphs: line, parabola, square root and absolute value.",
          },
        },
        {
          type: "table",
          headers: ["Parent", "Name", "Shape", "Key points", "Domain and range"],
          rows: [
            ["$y=x$", "Linear", "A straight line going up to the right", "$(0,0),\\ (1,1),\\ (2,2)$", "Domain: all numbers. Range: all numbers."],
            ["$y=x^2$", "Quadratic", "A U-shape called a parabola, with its lowest point (vertex) at the origin", "$(0,0),\\ (1,1),\\ (2,4)$ and $(-1,1),\\ (-2,4)$", "Domain: all numbers. Range: $y\\ge0$."],
            ["$y=\\sqrt{x}$", "Square root", "Starts at the origin and curves to the right and up", "$(0,0),\\ (1,1),\\ (4,2)$", "Domain: $x\\ge0$. Range: $y\\ge0$."],
            ["$y=|x|$", "Absolute value", "A V-shape with its point (vertex) at the origin", "$(0,0),\\ (1,1),\\ (-1,1)$", "Domain: all numbers. Range: $y\\ge0$."],
            ["$y=b^x$", "Exponential ($b>0,\\ b\\ne1$)", "A curve that rises quickly on the right and flattens toward the $x$-axis on the left", "$(0,1),\\ (1,b)$", "Domain: all numbers. Range: $y>0$."],
          ],
          caption: "The five parent functions. The graph $y=b^x$ never touches the $x$-axis, which is called a horizontal asymptote.",
        },
        {
          type: "term",
          term: "Vertex",
          meaning: "The turning point of a parabola or a V-shape: the lowest point if it opens up, the highest if it opens down.",
          example: "The vertex of $y=x^2$ is $(0,0)$.",
        },
        {
          type: "term",
          term: "Horizontal asymptote",
          meaning: "A horizontal line that a graph gets closer and closer to but never touches. For $y=b^x$ it is the $x$-axis, the line $y=0$.",
        },
        {
          type: "term",
          term: "The number $e$",
          meaning: "A special constant, about $2.71828$. The graph $y=e^x$ is the exponential parent with $b=e$. It passes through $(0,1)$ because any number to the power 0 is 1.",
        },
        {
          type: "term",
          term: "Absolute value $|x|$",
          meaning: "The distance of a number from 0, so it is never negative. $|3|=3$ and $|-3|=3$. This makes the graph of $y=|x|$ a V.",
        },
        {
          type: "term",
          term: "Square root $\\sqrt{x}$",
          meaning: "The non-negative number that gives $x$ when you multiply it by itself. $\\sqrt{4}=2$ because $2\\times2=4$. You cannot take the square root of a negative number in this course, so the graph only exists for $x\\ge0$.",
        },
        {
          type: "term",
          term: "Domain and range",
          meaning: "The **domain** is the set of allowed inputs ($x$-values). The **range** is the set of outputs ($y$-values) the graph reaches. Mr. Gloade writes them in interval notation, such as $[-7,\\infty)$: a square bracket includes the end number, a round bracket does not, and $\\infty$ (infinity) means \"goes on forever\".",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mr. Gloade draws the parent graph as a **dashed** line and the transformed graph as a **solid** line. Do the same so you can see what moved.",
        },
      ],
    },
    {
      id: "outside-changes",
      title: "Changes outside the function: up, down, flip and stretch",
      blocks: [
        {
          type: "text",
          text: "Start with the changes that behave the way you expect. They are made **outside** the function, to the **output**. After the function has produced its answer $f(x)$, you add to it or multiply it. Every $y$-value changes and every $x$-value stays the same, so the graph moves up and down only.",
        },
        {
          type: "visual",
          visual: {
            kind: "transformation-explorer",
            props: { parent: "x^2" },
            caption: "Drag the sliders for the vertical shift and the stretch factor. Watch the vertex and the width of the parabola.",
          },
        },
      ],
      subsections: [
        {
          id: "vertical-shift",
          title: "Up and down: adding $k$",
          blocks: [
            {
              type: "text",
              text: "Adding a number $k$ to every output raises every point by $k$. If $k$ is negative, the points go down.\n\n- **$f(x)+4$** moves the graph **up** 4.\n- **$f(x)-6$** moves the graph **down** 6.\n- Each point $(x,y)$ becomes $(x,\\ y+k)$. The $x$ stays the same.",
            },
            {
              type: "term",
              term: "Translation",
              meaning: "A slide of the whole graph in one direction, with no change in shape or size. A vertical translation moves it up or down. A horizontal translation moves it left or right.",
            },
            {
              type: "equation",
              name: "Vertical shift",
              latex: "g(x)=f(x)+k",
              inWords: "The new function $g$ gives the old output plus the number $k$.",
              symbols: [
                { symbol: "f(x)", meaning: "the output of the original (parent) function at input $x$." },
                { symbol: "g(x)", meaning: "the output of the new, transformed function at input $x$. The letter $g$ is just a new name." },
                { symbol: "k", meaning: "the number added to every output. If $k>0$ the graph moves up $k$ units. If $k<0$ it moves down $|k|$ units." },
              ],
              use: "Use when a number is added or subtracted **outside**, after the function has been evaluated, such as $x^2+4$ or $\\sqrt{x+5}-4$ (the $-4$).",
              example: "For $f(x)=x^2$ and $k=4$: the point $(2,4)$ becomes $(2,\\ 4+4)=(2,8)$. Check: $g(2)=2^2+4=8$.",
            },
          ],
        },
        {
          id: "reflection-x",
          title: "Flip over the $x$-axis: a minus sign out front",
          blocks: [
            {
              type: "term",
              term: "Reflection",
              meaning: "A flip of the graph across a line, like a mirror. Each point lands on the opposite side of the line, at the same distance from it.",
            },
            {
              type: "text",
              text: "A minus sign in front of the whole function changes the sign of every output. A point at height 3 goes to height $-3$. A point below the axis goes above it. The graph is a mirror image across the **$x$-axis** (the horizontal axis).\n\n- **$-f(x)$** flips the graph over the $x$-axis.\n- Each point $(x,y)$ becomes $(x,\\ -y)$.",
            },
          ],
        },
        {
          id: "vertical-dilation",
          title: "Taller or shorter: multiplying by $a$",
          blocks: [
            {
              type: "term",
              term: "Dilation",
              meaning: "A stretch or a shrink: the graph is made bigger or smaller in one direction. Mr. Gloade says \"dilation\", \"stretch\" and \"shrink\" interchangeably. Many worksheets say **compression** for a shrink.",
            },
            {
              type: "text",
              text: "Multiplying every output by a number $a$ pulls each point farther from the $x$-axis or closer to it.\n\n- If $|a|>1$ the graph is **stretched** vertically (it gets taller and narrower-looking). For example $2x^2$ has $y=2$ at $x=1$, while $x^2$ has $y=1$.\n- If $0<|a|<1$ the graph is **shrunk** (compressed) vertically (it gets shorter and wider-looking). For example $\\tfrac12x^2$ has $y=\\tfrac12$ at $x=1$.\n- If $a<0$ the graph is also **flipped** over the $x$-axis.\n- Each point $(x,y)$ becomes $(x,\\ ay)$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-4, 4],
                  y: [-4, 8],
                  curves: [
                    { kind: "fn", expr: "x^2", tone: "muted", dashed: true, label: "x^2" },
                    { kind: "fn", expr: "2*x^2", tone: "accent", label: "2x^2" },
                    { kind: "fn", expr: "(1/2)*x^2", tone: "success", label: "(1/2)x^2" },
                    { kind: "fn", expr: "-x^2", tone: "danger", label: "-x^2" },
                  ],
                  points: [{ x: 1, y: 1 }, { x: 1, y: 2 }, { x: 1, y: 0.5 }, { x: 1, y: -1 }],
                  caption: "Dashed: $y=x^2$. At $x=1$ the heights are $1$ (parent), $2$ (stretch), $\\tfrac12$ (shrink) and $-1$ (flip).",
                },
                caption: "Vertical dilations and a flip of $y=x^2$. Compare the height at $x=1$.",
              },
            },
            {
              type: "equation",
              name: "Vertical dilation and reflection",
              latex: "g(x)=a\\,f(x)",
              inWords: "The new function gives $a$ times the old output.",
              symbols: [
                { symbol: "g(x)", meaning: "the output of the new function at input $x$." },
                { symbol: "a", meaning: "the number that multiplies every output. $|a|$ (the absolute value, or size, of $a$) decides tall or short. The sign of $a$ decides whether the graph is flipped over the $x$-axis." },
                { symbol: "f(x)", meaning: "the output of the original function." },
                { symbol: "a\\,f(x)", meaning: "$a$ times $f(x)$. The space between them means multiplication, not function notation." },
              ],
              use: "Use for a number multiplying the **whole** function. If $a=-1$ you get a pure flip, $-f(x)$. $|a|>1$ stretches, $0<|a|<1$ shrinks.",
              example: "For $f(x)=x^2$ and $a=3$: $g(2)=3\\cdot f(2)=3\\cdot4=12$. So $(2,4)$ moves to $(2,12)$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "A negative $a$ does **not** mean a \"narrower\" graph. Width depends on $|a|$ only. For $a=-3$ the graph is stretched (because $3>1$) **and** flipped. For $a=-\\tfrac12$ it is shrunk **and** flipped.",
            },
          ],
        },
      ],
    },
    {
      id: "inside-changes",
      title: "Changes inside the function: left, right and the $y$-axis flip",
      blocks: [
        {
          type: "text",
          text: "Changes made **inside** the function act on the **input** $x$ before the function does its work. Every $x$-value changes and every $y$-value stays the same, so the graph moves left and right. Inside changes work **backward** compared with what you might expect.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-5, 7],
              y: [-1, 8],
              curves: [
                { kind: "fn", expr: "x^2", tone: "muted", dashed: true, label: "x^2" },
                { kind: "fn", expr: "(x-3)^2", tone: "accent", label: "(x-3)^2" },
                { kind: "fn", expr: "(x+3)^2", tone: "success", label: "(x+3)^2" },
              ],
              points: [{ x: 0, y: 0 }, { x: 3, y: 0, label: "(3, 0)" }, { x: -3, y: 0, label: "(-3, 0)" }],
              caption: "Dashed: $y=x^2$. The graph of $(x-3)^2$ moves **right** 3. The graph of $(x+3)^2$ moves **left** 3.",
            },
            caption: "Picture first: subtracting 3 inside moves the vertex to $x=3$ (right). Adding 3 inside moves it to $x=-3$ (left).",
          },
        },
      ],
      subsections: [
        {
          id: "horizontal-shift",
          title: "Left and right: replacing $x$ with $x-h$",
          blocks: [
            {
              type: "text",
              text: "Why does $(x-3)^2$ move **right**? The parent $x^2$ has its vertex where the inside is 0, which is at $x=0$. For $(x-3)^2$ the inside is 0 when $x-3=0$, so when $x=3$. The point that used to be at $x=0$ is now at $x=3$. The graph moved 3 to the right.\n\nThe same idea gives the rule for $x+3$: the inside is 0 when $x=-3$, so the graph moves left 3.",
            },
            {
              type: "callout",
              tone: "why",
              text: "The function sees the input **after** your change. To get the output the parent gave at $x=0$, the new function needs an input that makes the inside equal 0. For $x-3$ that input is $3$, and for $x+3$ it is $-3$. So the \"special\" point lands at $+3$ or $-3$, which is the opposite of the sign you see.",
            },
            {
              type: "equation",
              name: "Horizontal shift",
              latex: "g(x)=f(x-h)",
              inWords: "The new function gives the old function's output for the input $x$ minus $h$.",
              symbols: [
                { symbol: "g(x)", meaning: "the output of the new function at input $x$." },
                { symbol: "f(x-h)", meaning: "the original function with $x-h$ put in where $x$ was." },
                { symbol: "h", meaning: "the horizontal shift. If $h>0$ the graph moves right $h$ units. If $h<0$ it moves left $|h|$ units. So $f(x+3)$ has $h=-3$ because $x+3=x-(-3)$." },
              ],
              use: "Use when a number is added or subtracted to $x$ **inside** the function (inside the parentheses or the root). The shift is the opposite of the sign you see.",
              example: "For $f(x)=x^2$ and $h=3$: $g(x)=(x-3)^2$, so $g(3)=0^2=0$. The vertex $(0,0)$ moved to $(3,0)$.",
            },
            {
              type: "table",
              headers: ["You see", "What it does", "Direction"],
              rows: [
                ["$f(x)+4$", "Adds 4 to the **output**", "Up 4"],
                ["$f(x)-4$", "Subtracts 4 from the **output**", "Down 4"],
                ["$f(x-4)$", "Subtracts 4 from the **input**", "Right 4"],
                ["$f(x+4)$", "Adds 4 to the **input**", "Left 4"],
              ],
              caption: "Outside changes (up and down) match the sign. Inside changes (left and right) do the opposite.",
            },
          ],
        },
        {
          id: "reflection-y",
          title: "Flip over the $y$-axis: $f(-x)$ versus $-f(x)$",
          blocks: [
            {
              type: "text",
              text: "If you replace $x$ by $-x$ inside the function, the input changes sign before the function acts. The point at $x=2$ now gets the output the parent had at $x=-2$. The graph is a mirror image across the **$y$-axis** (the vertical axis).\n\n- **$f(-x)$** flips over the $y$-axis. Each point $(x,y)$ becomes $(-x,\\ y)$.\n- **$-f(x)$** flips over the $x$-axis. Each point $(x,y)$ becomes $(x,\\ -y)$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-6, 6],
                  y: [-4, 4],
                  curves: [
                    { kind: "fn", expr: "sqrt(x)", domain: [0, 6], tone: "muted", dashed: true, label: "sqrt(x)" },
                    { kind: "fn", expr: "-sqrt(x)", domain: [0, 6], tone: "danger", label: "-sqrt(x)" },
                    { kind: "fn", expr: "sqrt(-x)", domain: [-6, 0], tone: "success", label: "sqrt(-x)" },
                  ],
                  points: [{ x: 4, y: 2, label: "(4, 2)" }, { x: 4, y: -2, label: "(4, -2)" }, { x: -4, y: 2, label: "(-4, 2)" }],
                  caption: "Dashed: $y=\\sqrt{x}$. The point $(4,2)$ goes to $(4,-2)$ under $-f(x)$ and to $(-4,2)$ under $f(-x)$.",
                },
                caption: "Two different flips of the same point.",
              },
            },
            {
              type: "equation",
              name: "Reflections",
              latex: "-f(x):\\ (x,y)\\to(x,-y) \\qquad f(-x):\\ (x,y)\\to(-x,y)",
              inWords: "A minus sign in front of the function flips the graph over the $x$-axis: each point keeps its $x$ and changes the sign of its $y$. A minus sign on the input flips the graph over the $y$-axis: each point keeps its $y$ and changes the sign of its $x$.",
              symbols: [
                { symbol: "-f(x)", meaning: "the negative of the output. It changes the sign of $y$, so it is a flip over the $x$-axis." },
                { symbol: "f(-x)", meaning: "the function with $-x$ put in for the input. It changes the sign of $x$, so it is a flip over the $y$-axis." },
                { symbol: "(x,y)", meaning: "a point on the original graph: $x$ is the input and $y$ the output." },
                { symbol: "\\to", meaning: "an arrow meaning \"moves to\"." },
              ],
              use: "Use whenever a minus sign sits out front of a function or directly on the $x$ inside it. Test with one point if you are unsure which flip you have.",
              example: "For $f(x)=\\sqrt{x}$: the point $(4,2)$ is on the graph. $-f(x)=-\\sqrt{x}$ has the point $(4,-2)$. $f(-x)=\\sqrt{-x}$ has the point $(-4,2)$ because $\\sqrt{-(-4)}=\\sqrt{4}=2$. The domain of $\\sqrt{-x}$ is $x\\le0$.",
              formulaId: "u1.reflections",
            },
            {
              type: "callout",
              tone: "warning",
              text: "$-f(x)$ and $f(-x)$ are **different** flips. $-f(x)$ negates the output (over the $x$-axis). $f(-x)$ negates the input (over the $y$-axis). They give the same picture only for a function that is already symmetric, such as $y=x^2$ (for which $f(-x)=f(x)$).",
            },
          ],
        },
        {
          id: "horizontal-dilation",
          title: "Squeezing sideways: replacing $x$ with $bx$ (extra topic, Honors)",
          blocks: [
            {
              type: "text",
              text: "Multiplying the **input** by a number $b$ resizes the graph left to right. It works backward, like every inside change. If you multiply $x$ by 2, the function reaches each height at an $x$ that is **half** as far from the $y$-axis. So the graph is squeezed toward the $y$-axis.\n\n- If $|b|>1$ the graph is **compressed** horizontally by a factor of $\\dfrac{1}{|b|}$. For $b=2$ every $x$-value is divided by 2.\n- If $0<|b|<1$ the graph is **stretched** horizontally. For $b=\\tfrac12$ every $x$-value is multiplied by 2. That is why Mr. Gloade calls $\\left(\\tfrac x2\\right)^2$ a \"horizontal stretch of 2\".\n- If $b<0$ the graph is also flipped over the $y$-axis.\n- Each point $(x,y)$ becomes $\\left(\\dfrac{x}{b},\\ y\\right)$.",
            },
            {
              type: "equation",
              name: "Horizontal dilation and reflection",
              latex: "g(x)=f(bx)",
              inWords: "The new function gives the old function's output for the input $b$ times $x$.",
              symbols: [
                { symbol: "g(x)", meaning: "the output of the new function at input $x$." },
                { symbol: "f(bx)", meaning: "the original function with $b\\cdot x$ put in where $x$ was." },
                { symbol: "b", meaning: "the number that multiplies the input. $|b|>1$ squeezes the graph toward the $y$-axis by a factor of $\\frac{1}{|b|}$. $0<|b|<1$ stretches it away from the $y$-axis. $b<0$ also flips it over the $y$-axis." },
              ],
              use: "Use when a number multiplies $x$ **inside** the function. Each point $(x,y)$ becomes $\\left(\\frac{x}{b},\\ y\\right)$.",
              example: "For $f(x)=x^2$ and $b=2$: the parent point $(2,4)$ becomes $\\left(\\frac22,\\ 4\\right)=(1,4)$. Check: $g(1)=(2\\cdot1)^2=4$.",
            },
            {
              type: "text",
              text: "Example: for $f(x)=x^2$ and $b=2$ we get $f(2x)=(2x)^2=4x^2$. The parent reaches height 4 at $x=2$. The new graph reaches height $4(1)^2=4$ at $x=1$, which is half of 2. Compressed by $\\tfrac12$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "**Factor out $b$ before reading the shift.** In $f(2x+4)$ the shift is **not** left 4. Write $2x+4=2(x+2)$, so the graph is compressed by $\\tfrac12$ **and** moved left 2. The shift is whatever is added to $x$ **after** $b$ is factored out.",
            },
          ],
        },
      ],
    },
    {
      id: "general-form",
      title: "All the moves in one equation",
      blocks: [
        {
          type: "text",
          text: "You can use every move at once. Mr. Gloade's lesson mainly uses the simpler form $g(x)=a\\,f(x-h)+k$. The full version adds the horizontal dilation $b$.",
        },
        {
          type: "equation",
          name: "General transformation of a function",
          latex: "g(x)=a\\,f\\big(b(x-h)\\big)+k",
          inWords: "The new function takes the input $x$, subtracts $h$, multiplies by $b$, feeds that into the parent $f$, multiplies the result by $a$, and adds $k$.",
          symbols: [
            { symbol: "f", meaning: "the parent function, such as $x^2$ or $\\sqrt{x}$." },
            { symbol: "g(x)", meaning: "the transformed function." },
            { symbol: "a", meaning: "vertical stretch if $|a|>1$, vertical shrink if $0<|a|<1$. If $a<0$ the graph is also flipped over the $x$-axis." },
            { symbol: "b", meaning: "horizontal scale factor $\\frac{1}{|b|}$: a compression if $|b|>1$, a stretch if $0<|b|<1$. If $b<0$ the graph is also flipped over the $y$-axis. In most problems $b=1$ and it does not appear." },
            { symbol: "h", meaning: "the horizontal shift: right if $h>0$, left if $h<0$." },
            { symbol: "k", meaning: "the vertical shift: up if $k>0$, down if $k<0$." },
            { symbol: "\\big(\\ \\big)", meaning: "grouping symbols. They show that everything between them is the input to $f$." },
          ],
          use: "Use it to describe a graph from its equation or to build an equation from a description. Factor $b$ out of the inside first so the shift is read from $(x-h)$. A point $(x,y)$ on the parent moves to $\\left(\\dfrac xb+h,\\ ay+k\\right)$.",
          example: "Parent $f(x)=x^2$ with $a=\\tfrac12$, $b=1$, $h=4$, $k=-6$ gives $g(x)=\\tfrac12(x-4)^2-6$. The point $(2,4)$ moves to $\\left(\\tfrac21+4,\\ \\tfrac12\\cdot4-6\\right)=(6,-4)$.",
          formulaId: "u1.transformation-general",
        },
        {
          type: "equation",
          name: "Vertex form of a parabola (special case)",
          latex: "y=a(x-h)^2+k",
          inWords: "A parabola equals $a$ times the square of $x$ minus $h$, plus $k$.",
          symbols: [
            { symbol: "y", meaning: "the output." },
            { symbol: "a", meaning: "the vertical stretch or shrink. If $a<0$ the parabola opens down; if $a>0$ it opens up." },
            { symbol: "h", meaning: "how far the vertex moves to the right (left if negative)." },
            { symbol: "k", meaning: "how far the vertex moves up (down if negative)." },
            { symbol: "(h,k)", meaning: "the vertex, the turning point of the parabola." },
          ],
          use: "This is the general rule with $f(x)=x^2$ and $b=1$. You can read the vertex straight from the equation.",
          example: "$y=-(x+3)^2+6$ has $a=-1$, $x+3=x-(-3)$ so $h=-3$, and $k=6$. The vertex is $(-3,6)$ and the parabola opens down.",
        },
        {
          type: "equation",
          name: "Moving a key point",
          latex: "(x,y)\\ \\longrightarrow\\ \\left(\\frac{x}{b}+h,\\ \\ a\\,y+k\\right)",
          inWords: "The new $x$ is the old $x$ divided by $b$, plus $h$. The new $y$ is $a$ times the old $y$, plus $k$.",
          symbols: [
            { symbol: "(x,y)", meaning: "a key point of the parent graph." },
            { symbol: "\\dfrac{x}{b}+h", meaning: "the new $x$-coordinate. When $b=1$ this is just $x+h$." },
            { symbol: "a\\,y+k", meaning: "the new $y$-coordinate: multiply by $a$ first, then add $k$." },
          ],
          use: "Use it to draw the new graph: move each key point of the parent, then connect them with the parent's shape.",
          example: "With $a=2$, $b=1$, $h=-1$, $k=3$, the point $(2,4)$ moves to $(2-1,\\ 2\\cdot4+3)=(1,11)$.",
        },
        {
          type: "table",
          headers: ["Part of the equation", "Where it is", "What it does", "Direction"],
          rows: [
            ["$k$ in $f(x)+k$", "Outside", "Adds to every $y$", "Same as the sign: $+$ up, $-$ down"],
            ["$a$ in $a\\,f(x)$", "Outside", "Multiplies every $y$", "$|a|>1$ taller, $0<|a|<1$ shorter, $a<0$ flips over the $x$-axis"],
            ["$h$ in $f(x-h)$", "Inside", "Adds to every $x$", "Opposite the sign: $x-h$ right, $x+h$ left"],
            ["$b$ in $f(bx)$", "Inside", "Divides every $x$ by $b$", "$|b|>1$ narrower, $0<|b|<1$ wider, $b<0$ flips over the $y$-axis"],
          ],
          caption: "Outside changes (to $y$) act in the usual direction. Inside changes (to $x$) act backward.",
        },
      ],
    },
    {
      id: "method",
      title: "Method: describe and graph a transformation",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Name the parent.** Look at the main part of the equation: something in parentheses that is squared, like $(x+3)^2$, means $x^2$, a square root means $\\sqrt{x}$, bars mean $|x|$, a variable exponent means $b^x$, and a plain $x$ means $y=x$.",
            "**List the changes inside** the function (what is added to $x$ or what multiplies $x$). Reverse the direction for the shift. Factor $b$ out first if there is a number multiplying $x$.",
            "**List the changes outside**: the multiplier $a$ (and its sign) and the number $k$ added at the end.",
            "**Move the key points** of the parent, using the point rule. Do the multiplying first, then the adding.",
            "**Plot the new points and draw the parent's shape** through them. Draw the parent dashed and the new graph solid.",
            "**Find the domain and range** from the new start point or vertex and the direction the graph goes.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Order for a point: for $g(x)=a\\,f(x-h)+k$, first undo the shift in your head to know which parent point you are using, then multiply the $y$ by $a$, then add $k$. Do multiplying before adding, exactly as in order of operations.",
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Describe from the equation",
          problem: "Name the parent function and the transformations in $y=-(x+3)^2+6$. Find the vertex and two more points.",
          steps: [
            { text: "Look for the main piece. The squared parentheses $(x+3)^2$ tell us the parent is the quadratic $y=x^2$.", math: "\\text{parent: } y=x^2" },
            { text: "Inside change first. $x+3$ is $x-(-3)$, so $h=-3$. Inside changes act backward, so the graph moves left 3.", math: "h=-3\\ \\Rightarrow\\ \\text{left } 3" },
            { text: "Outside changes. The minus sign out front means $a=-1$, a reflection over the $x$-axis (opens down). The $+6$ means $k=6$, up 6.", math: "a=-1,\\ k=6" },
            { text: "Move the vertex $(0,0)$. New $x$ is $0+(-3)=-3$. New $y$ is $(-1)(0)+6=6$.", math: "(0,0)\\to(-3,6)" },
            { text: "Move the key point $(1,1)$. New $x$ is $1-3=-2$. New $y$ is $(-1)(1)+6=5$. Check in the equation: $-(-2+3)^2+6=-1+6=5$.", math: "(1,1)\\to(-2,5)" },
            { text: "Move $(2,4)$. New $x$ is $2-3=-1$. New $y$ is $(-1)(4)+6=2$. Check: $-(-1+3)^2+6=-4+6=2$.", math: "(2,4)\\to(-1,2)" },
          ],
          answer: "Parent $y=x^2$. Reflect over the $x$-axis, left 3, up 6. The vertex is $(-3,6)$ and the parabola opens down. Points: $(-2,5)$ and $(-1,2)$.",
        },
        {
          type: "example",
          title: "Write an equation from a description (square root)",
          problem: "Write the equation of the square root function shifted left 7 and down 3. Give its domain and range.",
          steps: [
            { text: "Start with the parent $y=\\sqrt{x}$.", math: "y=\\sqrt{x}" },
            { text: "Left 7 is an inside change, and inside changes act backward, so put $x+7$ inside the root.", math: "y=\\sqrt{x+7}" },
            { text: "Down 3 is an outside change in the usual direction, so subtract 3 at the end.", math: "y=\\sqrt{x+7}-3" },
            { text: "Domain: the number under a square root cannot be negative, so $x+7\\ge0$. Subtract 7 from both sides.", math: "x\\ge-7\\ \\Rightarrow\\ [-7,\\infty)" },
            { text: "Range: a square root is at least 0, so $\\sqrt{x+7}\\ge0$. Subtracting 3 gives outputs of at least $-3$.", math: "y\\ge-3\\ \\Rightarrow\\ [-3,\\infty)" },
            { text: "Check the start point: the parent's $(0,0)$ moves to $(0-7,\\ 0-3)=(-7,-3)$. Test: $\\sqrt{-7+7}-3=-3$. It matches.", math: "(-7,-3)" },
          ],
          answer: "$y=\\sqrt{x+7}-3$. Domain $[-7,\\infty)$, range $[-3,\\infty)$.",
        },
        {
          type: "example",
          title: "New rules in terms of $f$",
          problem: "Let $f(x)=4x+1$. Write the new rule for $3f(x)$, $f(x)-5$, $f(x+2)$, $-f(x)$ and $f(-x)$.",
          steps: [
            { text: "A dilation multiplies the **whole** output, so put the rule in parentheses and distribute the 3 to both terms.", math: "3f(x)=3(4x+1)=12x+3" },
            { text: "A vertical shift changes only the output, so subtract 5 from the rule and combine the constants: $1-5=-4$.", math: "f(x)-5=4x+1-5=4x-4" },
            { text: "A horizontal shift puts $x+2$ in for every $x$ inside $f$. Then distribute the 4 and add: $8+1=9$.", math: "f(x+2)=4(x+2)+1=4x+8+1=4x+9" },
            { text: "Flip over the $x$-axis: negate the whole output, which changes the sign of every term.", math: "-f(x)=-(4x+1)=-4x-1" },
            { text: "Flip over the $y$-axis: put $-x$ in for $x$ inside the rule. Only the $x$ changes sign, not the 1.", math: "f(-x)=4(-x)+1=-4x+1" },
          ],
          answer: "$3f(x)=12x+3$, $f(x)-5=4x-4$, $f(x+2)=4x+9$, $-f(x)=-4x-1$, $f(-x)=-4x+1$.",
        },
        {
          type: "example",
          title: "Write an equation from a description (line)",
          problem: "Write the equation of the line with slope 3 and $y$-intercept $-2$ as a transformation of $y=x$. (The slope is how steep the line is. The $y$-intercept is where it crosses the $y$-axis.)",
          steps: [
            { text: "The parent is the line $y=x$. It has slope 1 and crosses the $y$-axis at $(0,0)$.", math: "y=x" },
            { text: "Slope 3 means the line is 3 times as steep. That is a vertical stretch, so $a=3$ multiplies the whole output.", math: "y=3x" },
            { text: "Crossing the $y$-axis at $-2$ means the graph moved down 2, so $k=-2$. Subtract 2 at the end.", math: "y=3x-2" },
            { text: "Check: at $x=0$, $y=3(0)-2=-2$. It crosses at $(0,-2)$ as required.", math: "(0,-2)" },
          ],
          answer: "$y=3x-2$: the parent $y=x$ with a vertical stretch of 3 and a shift down 2.",
        },
        {
          type: "example",
          title: "Find $a$ from a second point",
          problem: "A parabola has vertex $(2,-1)$ and passes through $(3,1)$. Write its equation.",
          steps: [
            { text: "The parent is $y=x^2$. The vertex $(0,0)$ moved to $(2,-1)$, so $h=2$ and $k=-1$.", math: "y=a(x-2)^2-1" },
            { text: "Put the second point in: $x=3$ and $y=1$.", math: "1=a(3-2)^2-1" },
            { text: "Simplify the bracket: $3-2=1$ and $1^2=1$.", math: "1=a(1)-1" },
            { text: "Add 1 to both sides to get $a$ alone.", math: "a=2" },
          ],
          answer: "$y=2(x-2)^2-1$. It is a vertical stretch of 2, right 2, down 1.",
        },
        {
          type: "example",
          title: "Write and graph with key points",
          problem: "Start with $y=x^2$. Apply a vertical shrink of $\\tfrac12$, shift right 4 and down 6. Write the equation and find the new positions of $(0,0)$, $(2,4)$ and $(-2,4)$.",
          steps: [
            { text: "Identify the numbers. A shrink of $\\tfrac12$ means $a=\\tfrac12$. Right 4 means $h=4$, so $x-4$ goes inside. Down 6 means $k=-6$.", math: "a=\\tfrac12,\\ h=4,\\ k=-6" },
            { text: "Write $g(x)=a\\,f(x-h)+k$ with $f(x)=x^2$.", math: "g(x)=\\tfrac12(x-4)^2-6" },
            { text: "Move $(0,0)$. New $x$: $0+4=4$. New $y$: $\\tfrac12(0)-6=-6$.", math: "(0,0)\\to(4,-6)" },
            { text: "Move $(2,4)$. New $x$: $2+4=6$. New $y$: $\\tfrac12(4)-6=2-6=-4$.", math: "(2,4)\\to(6,-4)" },
            { text: "Move $(-2,4)$. New $x$: $-2+4=2$. New $y$ is the same as before, $-4$.", math: "(-2,4)\\to(2,-4)" },
            { text: "Check one point in the equation: $g(6)=\\tfrac12(6-4)^2-6=\\tfrac12(4)-6=-4$.", math: "g(6)=-4" },
          ],
          answer: "$g(x)=\\tfrac12(x-4)^2-6$ with key points $(4,-6)$, $(6,-4)$ and $(2,-4)$. The vertex is $(4,-6)$.",
        },
        {
          type: "example",
          title: "Write an equation from a graph (exponential)",
          problem: "The graph is the parent $y=e^x$ moved down 7. Write the equation, find where it crosses the $y$-axis, and give its range and asymptote. ($e$ is the constant about $2.71828$. Its parent graph $y=e^x$ passes through $(0,1)$.)",
          steps: [
            { text: "The parent is the exponential $y=e^x$. A move down is an outside change in the usual direction: subtract 7.", math: "y=e^x-7" },
            { text: "The parent crosses the $y$-axis at $(0,1)$. Subtracting 7 gives the new $y$-intercept: $1-7=-6$.", math: "(0,1)\\to(0,-6)" },
            { text: "The parent flattens toward the line $y=0$ (the horizontal asymptote). Moving down 7 moves the asymptote to $y=0-7=-7$.", math: "y=-7" },
            { text: "The parent only outputs values above 0. Every output moves down 7, so the new outputs are all above $-7$. The graph never touches $-7$, so use a round bracket.", math: "\\text{range } (-7,\\infty)" },
            { text: "A second point, $x=1$: $e^1-7\\approx2.71828-7=-4.28$.", math: "(1,\\ e-7)\\approx(1,-4.28)" },
          ],
          answer: "$y=e^x-7$. It crosses the $y$-axis at $(0,-6)$, has horizontal asymptote $y=-7$, and has range $(-7,\\infty)$. The domain is all real numbers.",
        },
        {
          type: "example",
          title: "A horizontal compression (Honors)",
          problem: "Describe $p(x)=-\\sqrt{2x+4}+1$ as a transformation of $\\sqrt{x}$. Find its starting point, one more point, its domain and its range.",
          steps: [
            { text: "Factor the inside so that $x$ stands alone with its shift. Take out the 2 from both terms.", math: "2x+4=2(x+2)\\ \\Rightarrow\\ p(x)=-\\sqrt{2(x+2)}+1" },
            { text: "Read the inside: $b=2$ is a horizontal compression by $\\tfrac12$. $x+2$ is a shift left 2. Read the outside: the minus sign is a flip over the $x$-axis, and $+1$ is up 1.", math: "b=2,\\ h=-2,\\ a=-1,\\ k=1" },
            { text: "Track the start $(0,0)$. Solve $2x+4=0$ to find the input where the root starts: $x=-2$. Then $p(-2)=-\\sqrt{0}+1=1$.", math: "(0,0)\\to(-2,1)" },
            { text: "Track $(4,2)$. Solve $2x+4=4$, so $x=0$. Then $p(0)=-\\sqrt{4}+1=-2+1=-1$.", math: "(4,2)\\to(0,-1)" },
            { text: "Domain: the root needs $2x+4\\ge0$. Subtract 4 and divide by 2: $x\\ge-2$.", math: "\\text{domain } [-2,\\infty)" },
            { text: "Range: $\\sqrt{2x+4}\\ge0$, so $-\\sqrt{2x+4}\\le0$. Adding 1 gives outputs of at most 1.", math: "\\text{range } (-\\infty,1]" },
          ],
          answer: "Compress horizontally by $\\tfrac12$, shift left 2, flip over the $x$-axis, shift up 1. Start $(-2,1)$, another point $(0,-1)$. Domain $[-2,\\infty)$, range $(-\\infty,1]$.",
        },
        {
          type: "try",
          prompt: "Name the parent and describe every transformation in $y=\\sqrt{x+5}-4$. Give the start point, domain and range.",
          hint: "Inside $x+5$ acts backward. The $-4$ is outside.",
          answer: "Parent $y=\\sqrt{x}$. Left 5 and down 4. The start $(0,0)$ moves to $(-5,-4)$. Domain: $x+5\\ge0$, so $[-5,\\infty)$. Range: $[-4,\\infty)$.",
        },
        {
          type: "try",
          prompt: "Write the equation of the absolute value function that is reflected over the $x$-axis, shifted right 2 and up 3. What is its vertex?",
          hint: "Parent $y=|x|$. Right 2 puts $x-2$ inside. The flip puts a minus sign out front.",
          answer: "$y=-|x-2|+3$. The vertex $(0,0)$ moves to $(2,3)$, and the V opens downward.",
        },
        {
          type: "try",
          prompt: "Let $f(x)=3x-2$. Write the rules for $2f(x)$, $f(x)-5$, $f(x+1)$ and $f(-x)$.",
          hint: "Distribute when you multiply the whole rule. For $f(-x)$ replace $x$ by $-x$ only.",
          answer: "$2f(x)=2(3x-2)=6x-4$. $f(x)-5=3x-2-5=3x-7$. $f(x+1)=3(x+1)-2=3x+3-2=3x+1$. $f(-x)=3(-x)-2=-3x-2$.",
        },
        {
          type: "try",
          prompt: "The point $(2,-3)$ is on the graph of $f$. Give the matching point on the graph of $-f(x)$, of $f(-x)$, of $f(x-4)$ and of $2f(x)$.",
          hint: "Outside changes change $y$. Inside changes change $x$, in the opposite direction.",
          answer: "$-f(x)$: $(2,3)$. $f(-x)$: $(-2,-3)$. $f(x-4)$: right 4, so $(6,-3)$. $2f(x)$: $(2,\\ 2\\cdot(-3))=(2,-6)$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes and how to avoid them",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Moving the graph **right** for $f(x+3)$", "The inside change is applied to $x$ first. $x+3=0$ at $x=-3$, so the graph moves left.", "Find the $x$ that makes the inside zero. That is where the parent's $x=0$ point lands."],
            ["Treating $y=x^2+4$ as a horizontal shift", "A number added **outside** changes outputs, so it is vertical (up 4).", "Inside the parentheses means horizontal and opposite. Outside means vertical and the same sign."],
            ["Treating $-f(x)$ and $f(-x)$ as the same flip", "$-f(x)$ negates outputs (over the $x$-axis). $f(-x)$ negates inputs (over the $y$-axis).", "Test with a point: $(2,5)\\to(2,-5)$ under $-f$ but $\\to(-2,5)$ under $f(-x)$."],
            ["Not distributing a dilation: for $f(x)=3x-2$, writing $2f(x)=6x-2$", "The 2 multiplies the entire output.", "Write $2(3x-2)$ and distribute: $6x-4$."],
            ["Calling a negative $a$ a \"narrower\" graph", "Width depends on $|a|$. The sign only controls the flip.", "Compare $|a|$ with 1 for width, and use the sign of $a$ for direction."],
            ["Reading $f(2x+4)$ as a shift left 4", "The 2 multiplies $x$ first. $2x+4=2(x+2)$.", "Factor out the number multiplying $x$, then read the shift."],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "Outside the function: do what it says to $y$ (add means up, minus sign means flip over the $x$-axis). Inside the function: do the opposite to $x$ ($x-3$ means right 3, $-x$ means flip over the $y$-axis).",
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            "**Describe from the equation:** name the parent and list the transformations, for example $y=\\sqrt{x+5}-4$ or $y=-(x+3)^2+6$. Mr. Gloade writes the list as \"reflect over the $x$-axis, left 3, up 6\".",
            "**Write the equation from a description or graph:** build $y=a\\,f(x-h)+k$, using the start point or vertex for $h$ and $k$ and a second point to find $a$. The key uses $e^x-7$ for an exponential.",
            "**Graph with key points:** plot 3 to 5 key points of the parent (dashed), move them, and draw the solid graph.",
            "**New rules in terms of $f$:** given $f(x)=4x+1$, find $3f(x)$, $f(x+2)$, $-f(x)$ and $f(-x)$. Substitute first, then simplify and distribute.",
            "**Domain and range:** give them in interval notation, using the start point or vertex and the direction of the graph.",
            "**Multiple choice:** a graph with a moved vertex or flipped shape, and four equations. Check the vertex or start point first, then the direction it opens.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "When you are unsure of a direction, **test one point**. Plug the shifted $x$-value into the new equation and see whether it gives the vertex's $y$-value. Doing this takes ten seconds and catches left-right mix-ups.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "How to use it"],
    rows: [
      ["Parent functions", "$y=x$, $y=x^2$, $y=\\sqrt{x}$, $y=|x|$, $y=b^x$", "Name the parent first. Learn 3 key points of each."],
      ["Vertical shift", "$f(x)+k$: $(x,y)\\to(x,y+k)$", "Outside the function. Up if $k>0$, down if $k<0$."],
      ["Horizontal shift", "$f(x-h)$: $(x,y)\\to(x+h,y)$", "Inside the function, so opposite: $x-3$ is right 3, $x+3$ is left 3."],
      ["Vertical dilation", "$a\\,f(x)$: $(x,y)\\to(x,ay)$", "$|a|>1$ stretch, $0<|a|<1$ shrink. Distribute $a$ to every term."],
      ["Reflections", "$-f(x)$ over the $x$-axis; $f(-x)$ over the $y$-axis", "Different flips. Test with one point."],
      ["Horizontal dilation (Honors)", "$f(bx)$: $(x,y)\\to(x/b,y)$", "Factor out $b$ before reading the shift. $|b|>1$ compresses."],
      ["General form", "$g(x)=a\\,f\\big(b(x-h)\\big)+k$", "Move key points: new $x=x/b+h$, new $y=ay+k$."],
      ["Domain and range", "From the start point or vertex and direction", "Square root: root starts at $(h,k)$. Exponential: asymptote moves with $k$."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u1.transformations.write-equation",
    "u1.transformations.f-rule",
    "u1.transformations.plot-key-points",
    "u1.transformations.describe",
    "u1.domain-range.equation",
    "f.distribute-combine.distribute",
    "f.distribute-combine.negatives",
  ],
};
