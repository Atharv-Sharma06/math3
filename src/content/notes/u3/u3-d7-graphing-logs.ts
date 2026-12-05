import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u3-d7-graphing-logs",
  unitId: "u3",
  title: "Graphing Logarithmic Functions",
  subtitle: "The picture of a log is its exponential flipped, then moved and reflected like any other graph.",
  bigIdea:
    "A **logarithmic function** is the undo of an exponential function, so its graph is the exponential graph with the roles of $x$ and $y$ swapped. That swap turns a flat horizontal edge into a straight vertical wall, and it limits the inputs to positive numbers. Once you know the basic shape, you can slide it, flip it, find its domain and its wall, and write its equation from a picture. These skills are tested on Mr. Gloade's quizzes, on Deltamath, and on the EOC.",
  before: ["f-functions", "f-coordinate-plane", "f-inequalities", "f-exponents-roots", "f-exponential-growth", "u1-d3-functions-interval-notation", "u1-d4-transformations", "u1-d5-graphing-inverses", "u3-d1-exp-log-inverses"],
  videos: [
    {
      youtubeId: "-nptxS9rZNA",
      title: "Graphing Logarithmic Functions",
      seconds: 722,
      why: "This video teaches you how to graph logarithmic functions step by step. Watch it with **The picture: swap the exponential's table** and **The parent log graph**.",
    },
    {
      youtubeId: "2Vvs9hU3pBI",
      title: "Graphing Logarithmic Functions With Transformations, Asymptotes, and Domain & Range",
      seconds: 1256,
      why: "This video shows how to graph logs with shifts and reflections, and how to find the asymptote, domain and range. It goes with **Moving and flipping the graph** and **Domain and vertical asymptote**.",
    },
    {
      youtubeId: "WfgYJy035k0",
      title: "How To Find The Domain of Logarithmic Functions | Precalculus",
      seconds: 1681,
      why: "This longer video shows how to find the domain of logarithmic functions. It goes with **Domain and vertical asymptote**; it covers more kinds of domain problems than these notes need.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a log graph is and why you care",
      blocks: [
        {
          type: "text",
          text: "In the last notes you met the logarithm as a way to undo an exponent. Here you draw it. A picture shows three things at once: which inputs are allowed, how fast the output grows, and where the graph can never go. Those same three facts decide most test questions on this topic.",
        },
        {
          type: "term",
          term: "Exponent",
          meaning: "A small raised number that says how many times to multiply a number by itself. $2^3$ means $2\\times2\\times2=8$. The number being multiplied (2) is the **base**. The raised number (3) is the exponent.",
        },
        {
          type: "term",
          term: "Logarithm (log)",
          meaning: "The exponent you need. $\\log_b x$ asks: \"what power of $b$ gives $x$?\" The small $b$ is the base, and $x$ is the number inside the log.",
          example: "$\\log_2 8=3$ because $2^3=8$.",
        },
        {
          type: "term",
          term: "Exponential function",
          meaning: "A function where the input $x$ sits in the exponent, such as $y=2^x$. Its output grows (or shrinks) by multiplying by the same number again and again.",
          example: "$y=2^x$ gives $2^1=2$, $2^2=4$, $2^3=8$.",
        },
        {
          type: "term",
          term: "Argument",
          meaning: "The number or expression inside the log. In $\\log_2(x+3)$ the argument is $x+3$. It must always be **greater than 0**, because no power of a positive base gives zero or a negative number.",
        },
        {
          type: "term",
          term: "Inverse functions",
          meaning: "Two functions that undo each other. One takes $x$ to $y$, and the other takes that $y$ back to $x$. The exponential $y=b^x$ and the log $y=\\log_b x$ are inverses.",
          example: "$2^3=8$ and $\\log_2 8=3$ go in opposite directions.",
        },
        {
          type: "list",
          items: [
            "**The big idea:** a log graph is its exponential graph with every point $(x,y)$ turned into $(y,x)$.",
            "**The skill:** shift and flip the basic log graph, and read off its domain and wall (asymptote).",
            "**The payoff:** you can sketch any log function from five points, and you can write an equation from a graph.",
          ],
        },
      ],
    },
    {
      id: "the-words",
      title: "The words and symbols you need",
      blocks: [
        {
          type: "term",
          term: "Coordinates and ordered pair",
          meaning: "A point on a graph is described by an **ordered pair** $(x,y)$. The first number $x$ says how far right (or left if negative). The second number $y$ says how far up (or down if negative). Order matters: $(1,4)$ and $(4,1)$ are different points.",
        },
        {
          type: "term",
          term: "Function and parent function",
          meaning: "A function gives exactly one output $y$ for each input $x$. A **parent function** is the simplest, unmoved version of a family. The parent log function is $y=\\log_b x$, with nothing added, subtracted or flipped.",
        },
        {
          type: "term",
          term: "Domain",
          meaning: "Every input $x$ the function allows. For a log it is every $x$ that makes the argument positive.",
        },
        {
          type: "term",
          term: "Range",
          meaning: "Every output $y$ the function produces. A log's range is all real numbers.",
        },
        {
          type: "term",
          term: "Real numbers and inequality",
          meaning: "The **real numbers** are every number on the number line: whole numbers, negatives, fractions and decimals. \"All real numbers\" means any of them. An **inequality** compares two numbers: $x>3$ means $x$ is bigger than 3, and $x<3$ means smaller. The sign points at the smaller side.",
          example: "$x>-9$ is true for $-8$, $0$ and $50$, but not for $-9$ or $-10$.",
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: "A short way to write a set of numbers. $(3,\\infty)$ means every number greater than 3. A **parenthesis** means the end number is not included. A bracket $[\\,]$ would mean it is included. The symbol $\\infty$ (infinity) means \"keeps going forever\" and always gets a parenthesis.",
          example: "$x<7$ is written $(-\\infty,7)$.",
        },
        {
          type: "term",
          term: "Asymptote",
          meaning: "A line that a graph gets closer and closer to as the graph runs off far away in one direction. A log graph has a **vertical asymptote**: an up-and-down line $x=\\text{number}$. The log graph never touches it.",
        },
        {
          type: "term",
          term: "Shift (translation)",
          meaning: "Sliding the whole graph without turning or stretching it. A shift left or right changes every $x$-value. A shift up or down changes every $y$-value.",
        },
        {
          type: "term",
          term: "Reflection",
          meaning: "Flipping the graph like a mirror image. Flipping over the $x$-axis turns the graph upside down. Flipping over the $y$-axis turns it left to right.",
        },
        {
          type: "term",
          term: "$\\log$ and $\\ln$",
          meaning: "In this course, $\\log$ with no small number means **base 10**. $\\ln$ (the natural log) means **base $e$**, where $e\\approx2.718$ is a constant that appears in continuous growth.",
          example: "$\\log 100=2$ because $10^2=100$.",
        },
        {
          type: "equation",
          name: "Definition of a logarithm",
          latex: "b^{y}=x\\iff\\log_b x=y",
          inWords: "b to the power y equals x exactly when the log base b of x equals y.",
          symbols: [
            { symbol: "b", meaning: "the base. It must be positive and not equal to 1. It stays the base when you switch between the two forms." },
            { symbol: "y", meaning: "the exponent. It is also the value of the log." },
            { symbol: "x", meaning: "the result of the power, which is the argument of the log. It must be greater than 0." },
            { symbol: "\\iff", meaning: "\"if and only if\": the two sides say exactly the same thing, so you can go either way." },
            { symbol: "\\log_b x", meaning: "the log base $b$ of $x$: the power you raise $b$ to in order to get $x$." },
          ],
          use: "Use it to find the points of a log graph: to evaluate $\\log_b x$, ask \"$b$ to what power gives $x$?\". Requires $b>0$, $b\\neq1$ and $x>0$.",
          example: "$\\log_4 16$: ask \"4 to what power is 16?\" $4^2=4\\times4=16$, so $\\log_4 16=2$. And $\\log_4\\tfrac14=-1$ because $4^{-1}=\\tfrac14$.",
          formulaId: "u3.log-definition",
        },
        {
          type: "callout",
          tone: "remember",
          text: "Two special values hold for every base $b$: $\\log_b 1=0$ (because $b^0=1$) and $\\log_b b=1$ (because $b^1=b$). These give the two easiest points on every log graph.",
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: swap the exponential's table",
      blocks: [
        {
          type: "text",
          text: "You can build the log graph without knowing any log rules. Start with the exponential, make a table, and swap the two columns. This works because the log undoes the exponential: if $4^2=16$, then $\\log_4 16=2$. The input 2 and output 16 trade places.",
        },
        {
          type: "equation",
          name: "The swap rule for inverse graphs",
          latex: "(x,\\,y)\\ \\text{on } y=b^{x}\\ \\longrightarrow\\ (y,\\,x)\\ \\text{on } y=\\log_b x",
          inWords: "Every point on the exponential graph becomes a point on the log graph by writing its two coordinates in the opposite order.",
          symbols: [
            { symbol: "(x,\\,y)", meaning: "an ordered pair: $x$ is the input (horizontal) and $y$ is the output (vertical)." },
            { symbol: "(y,\\,x)", meaning: "the same two numbers in the opposite order." },
            { symbol: "b^{x}", meaning: "the exponential with base $b$. Its parent equation is $y=b^x$." },
            { symbol: "\\log_b x", meaning: "the log with the same base $b$. It is the inverse of $b^x$." },
          ],
          use: "Use it to build a log graph from an exponential table. The base of the log must equal the base of the exponential.",
          example: "On $y=2^x$ the point $(3,8)$ is there because $2^3=8$. On $y=\\log_2 x$ the matching point is $(8,3)$, because $\\log_2 8=3$.",
        },
        {
          type: "text",
          text: "Here is the table for $f(x)=4^x$. The top row is the exponential's input $x$. The next row is its output $4^x$. The last two rows are the log's input and output: the log's input is the exponential's output, and the log's output is the exponential's input. Also state the domain and range of each: the exponential has domain $(-\\infty,\\infty)$ and range $(0,\\infty)$, and the log has domain $(0,\\infty)$ and range $(-\\infty,\\infty)$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["$x$ in $4^x$", "$-2$", "$-1$", "$0$", "$1$", "$2$", "$3$"],
              rows: [
                ["$4^x$", "$\\tfrac1{16}$", "$\\tfrac14$", "$1$", "$4$", "$16$", "$64$"],
                ["$x$ in $\\log_4x$", "$\\tfrac1{16}$", "$\\tfrac14$", "$1$", "$4$", "$16$", "$64$"],
                ["$\\log_4x$", "$-2$", "$-1$", "$0$", "$1$", "$2$", "$3$"],
              ],
            },
            caption: "The second and third rows are the first two rows with the roles of input and output swapped.",
          },
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-3, 9],
              y: [-3, 9],
              curves: [
                { kind: "fn", expr: "2^x", domain: [-3, 3.2], tone: "secondary", label: "y = 2^x" },
                { kind: "fn", expr: "ln(x)/ln(2)", domain: [0.12, 9], tone: "accent", label: "y = log_2 x" },
                { kind: "fn", expr: "x", domain: [-3, 9], tone: "muted", dashed: true, label: "y = x" },
              ],
              points: [
                { x: 1, y: 2, tone: "secondary" },
                { x: 2, y: 4, tone: "secondary" },
                { x: 2, y: 1, tone: "accent" },
                { x: 4, y: 2, tone: "accent" },
              ],
              caption: "The log graph is the exponential graph flipped over the dashed line $y=x$. The point $(2,4)$ on $2^x$ matches $(4,2)$ on $\\log_2x$.",
            },
            caption: "The log graph is the exponential graph flipped over the dashed line $y=x$ (a mirror).",
          },
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does swapping work? An inverse undoes the original. If the exponential takes input 2 to output 16, its inverse must take input 16 back to output 2. A graph is just all of a function's (input, output) pairs plotted, so reversing every pair reverses the whole graph. Reversing every pair is the same as flipping over the line $y=x$, because that line is where the two coordinates are equal.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "The most common error is plotting $(-1,\\tfrac14)$ straight from the exponential table. The log's point is $(\\tfrac14,-1)$. Always write three rows: exponential input, exponential output, then swap.",
        },
      ],
      subsections: [
        {
          id: "exp-features",
          title: "The exponential you are flipping",
          blocks: [
            {
              type: "text",
              text: "To know what the log looks like, you need the exponential's features first. An exponential $y=a\\,b^{\\,x-h}+k$ has these facts:",
            },
            {
              type: "equation",
              name: "Exponential graph features",
              latex: "y=a\\,b^{\\,x-h}+k",
              inWords: "y equals a times b to the power x minus h, plus k.",
              symbols: [
                { symbol: "y", meaning: "the output (height) of the graph." },
                { symbol: "x", meaning: "the input. It sits in the exponent." },
                { symbol: "a", meaning: "the vertical stretch (it makes the graph taller or squashed). If $a$ is negative the graph flips over its horizontal asymptote. It cannot be 0." },
                { symbol: "b", meaning: "the base, which must be positive and not 1. If $b>1$ the graph grows. If $0<b<1$ it shrinks (decays)." },
                { symbol: "h", meaning: "the horizontal shift. $x-h$ moves the graph right $h$ units (left if $h$ is negative)." },
                { symbol: "k", meaning: "the vertical shift. It also sets the **horizontal** asymptote $y=k$." },
                { symbol: "b^{\\,x-h}", meaning: "$b$ raised to the power $x-h$. The thin space after the comma is only spacing." },
              ],
              use: "Domain is all real numbers. Range is $(k,\\infty)$ if $a>0$ and $(-\\infty,k)$ if $a<0$. The $y$-intercept (where $x=0$) is $a\\,b^{-h}+k$.",
              example: "For $y=2\\cdot3^{x-1}-4$: $a=2$, $b=3$, $h=1$, $k=-4$. The asymptote is $y=-4$. The range is $(-4,\\infty)$. At $x=1$: $y=2\\cdot3^{0}-4=2\\cdot1-4=-2$.",
              formulaId: "u3.exp-graph-features",
            },
            {
              type: "table",
              headers: ["Feature", "Exponential $y=b^x$ (parent)", "Log $y=\\log_b x$ (its inverse)"],
              rows: [
                ["Domain (allowed $x$)", "All real numbers, $(-\\infty,\\infty)$", "Positive numbers, $(0,\\infty)$"],
                ["Range (outputs $y$)", "Positive numbers, $(0,\\infty)$", "All real numbers, $(-\\infty,\\infty)$"],
                ["Asymptote", "Horizontal, $y=0$", "Vertical, $x=0$"],
                ["Special point", "$(0,1)$", "$(1,0)$"],
                ["Second point", "$(1,b)$", "$(b,1)$"],
              ],
              caption: "Inverse functions swap domain and range, and they swap each point's coordinates.",
            },
          ],
        },
      ],
    },
    {
      id: "parent-graph",
      title: "The parent log graph",
      blocks: [
        {
          type: "text",
          text: "Take the swap one step further and you get a recipe for the key points of $y=\\log_b x$ for any base $b>1$. Each point comes from a power of $b$.",
        },
        {
          type: "table",
          headers: ["Power of $b$", "Exponential point", "Log point $(x,\\log_b x)$", "For $b=2$"],
          rows: [
            ["$b^{-1}=\\tfrac1b$", "$(-1,\\tfrac1b)$", "$(\\tfrac1b,-1)$", "$(\\tfrac12,-1)$"],
            ["$b^{0}=1$", "$(0,1)$", "$(1,0)$", "$(1,0)$"],
            ["$b^{1}=b$", "$(1,b)$", "$(b,1)$", "$(2,1)$"],
            ["$b^{2}$", "$(2,b^2)$", "$(b^2,2)$", "$(4,2)$"],
            ["$b^{3}$", "$(3,b^3)$", "$(b^3,3)$", "$(8,3)$"],
          ],
          caption: "Use these anchor points to sketch a log graph. For base 10 they are $(0.1,-1)$, $(1,0)$, $(10,1)$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-2, 10],
              y: [-4, 4],
              curves: [{ kind: "fn", expr: "ln(x)/ln(2)", domain: [0.07, 10], tone: "accent" }],
              vlines: [{ x: 0, tone: "muted", label: "x = 0" }],
              points: [
                { x: 0.5, y: -1, label: "(1/2, -1)", tone: "success" },
                { x: 1, y: 0, label: "(1, 0)", tone: "success" },
                { x: 2, y: 1, label: "(2, 1)", tone: "success" },
                { x: 4, y: 2, label: "(4, 2)", tone: "success" },
                { x: 8, y: 3, label: "(8, 3)", tone: "success" },
              ],
              caption: "The parent graph $y=\\log_2x$. It rises slowly, crosses the $x$-axis at 1, and hugs the vertical line $x=0$.",
            },
            caption: "The parent graph $y=\\log_2x$ with its anchor points and its vertical asymptote $x=0$.",
          },
        },
        {
          type: "list",
          items: [
            "**Rises from left to right** when $b>1$. It rises more and more slowly: from $x=4$ to $x=8$ the output goes up only 1.",
            "**Domain $(0,\\infty)$.** The graph has no points at or left of the $y$-axis.",
            "**Range $(-\\infty,\\infty)$.** It goes down forever near the wall and up forever to the right.",
            "**Vertical asymptote $x=0$.** The graph gets closer to the $y$-axis as $x$ gets close to 0 from the right, and never touches it.",
            "**Always passes through $(1,0)$** and $(b,1)$, whatever the base.",
            "**No horizontal asymptote.** It grows slowly but without any upper limit.",
          ],
        },
        {
          type: "text",
          text: "Try the base slider below. Notice that every base passes through $(1,0)$ and $(b,1)$, and that a bigger base makes the graph rise more slowly.",
        },
        {
          type: "visual",
          visual: {
            kind: "exp-log-explorer",
            props: { mode: "log" },
            caption: "Change the base and check that the graph still passes through $(1,0)$ and $(b,1)$.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: "The natural log $\\ln x$ has the same shape with base $e\\approx2.718$. Its anchor points are $(1,0)$ and $(e,1)\\approx(2.72,1)$. The common log $\\log x$ has $(1,0)$ and $(10,1)$.",
        },
      ],
    },
    {
      id: "transformations",
      title: "Moving and flipping the graph",
      blocks: [
        {
          type: "text",
          text: "A **transformation** changes a graph's position or orientation. The rules for logs are the same as for every other function. We build them into one equation.",
        },
        {
          type: "equation",
          name: "Transformed log function",
          latex: "g(x)=a\\,\\log_b(x-h)+k",
          inWords: "g of x equals a times the log base b of the quantity x minus h, plus k.",
          symbols: [
            { symbol: "g(x)", meaning: "function notation: the output of $g$ for input $x$. It is read \"g of x\" and means $y$, not $g$ times $x$." },
            { symbol: "a", meaning: "the vertical stretch. $a=1$ leaves the shape alone. If $a$ is negative, the graph flips over the $x$-axis (it falls instead of rises). It cannot be 0." },
            { symbol: "b", meaning: "the base, with $b>0$ and $b\\neq1$." },
            { symbol: "h", meaning: "the horizontal shift: **right $h$**. $x-h$ with a minus sign inside moves right; a plus sign inside, as in $x+4$, means $h=-4$ and moves **left** 4." },
            { symbol: "k", meaning: "the vertical shift: **up $k$** (down if $k$ is negative)." },
            { symbol: "x-h", meaning: "the argument. It must be greater than 0, which gives the domain $x>h$." },
          ],
          use: "Use it to graph by transformation and to read an equation. The vertical asymptote is $x=h$. Only $h$ moves the wall; $k$ does not.",
          example: "$g(x)=\\log_2(x+3)-1$ has $a=1$, $b=2$, $h=-3$, $k=-1$. The graph is the parent shifted left 3 and down 1, with asymptote $x=-3$.",
        },
        {
          type: "table",
          headers: ["Change to the equation", "What it does to the graph", "Effect on a point $(x,y)$", "Effect on the asymptote"],
          rows: [
            ["$\\log_b(x-h)$, $h>0$", "Slides right $h$", "$(x+h,\\,y)$", "Moves to $x=h$"],
            ["$\\log_b(x+h)$, $h>0$", "Slides left $h$", "$(x-h,\\,y)$", "Moves to $x=-h$"],
            ["$\\log_b x+k$, $k>0$", "Slides up $k$", "$(x,\\,y+k)$", "No change"],
            ["$\\log_b x-k$, $k>0$", "Slides down $k$", "$(x,\\,y-k)$", "No change"],
            ["$-\\log_b x$", "Flips over the $x$-axis (falls)", "$(x,\\,-y)$", "No change, $x=0$"],
            ["$\\log_b(-x)$", "Flips over the $y$-axis (graph lives on the left)", "$(-x,\\,y)$", "No change, $x=0$"],
          ],
          caption: "Inside changes act on $x$ and go the opposite way you might expect. Outside changes act on $y$ and go the way you would expect.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does $x+4$ move the graph left? The log's special point $(1,0)$ happens when the argument equals 1. For $\\log_b(x+4)$ that happens when $x+4=1$, so $x=-3$. The point moved from $x=1$ to $x=-3$, which is 4 units left. Another way to see it: the wall is where the argument is 0, so $x+4=0$ gives $x=-4$.",
        },
        {
          type: "visual",
          visual: {
            kind: "transformation-explorer",
            props: { parent: "log" },
            caption: "Change the shifts and watch the vertical asymptote. It follows $h$, not $k$.",
          },
        },
      ],
      subsections: [
        {
          id: "reflections",
          title: "Reflections of a log",
          blocks: [
            {
              type: "text",
              text: "Take the parent $y=\\log_9 x$. Its anchor points are $(\\tfrac19,-1)$, $(1,0)$ and $(9,1)$. Each reflection changes those points in a clear way.",
            },
            {
              type: "table",
              headers: ["Function", "Points", "Domain", "Range", "Vertical asymptote", "Shape"],
              rows: [
                ["$f(x)=\\log_9 x$", "$(\\tfrac19,-1)$, $(1,0)$, $(9,1)$", "$(0,\\infty)$", "all reals", "$x=0$", "rises"],
                ["$g(x)=-\\log_9 x$ (over the $x$-axis)", "$(\\tfrac19,1)$, $(1,0)$, $(9,-1)$", "$(0,\\infty)$", "all reals", "$x=0$", "falls"],
                ["$g(x)=\\log_9(-x)$ (over the $y$-axis)", "$(-\\tfrac19,-1)$, $(-1,0)$, $(-9,1)$", "$(-\\infty,0)$", "all reals", "$x=0$", "falls as you move right, graph on the left"],
              ],
              caption: "Keep the base in the reflected equation: it is $\\log_9(-x)$, not $\\log(-x)$. With no small number, $\\log$ means base 10.",
            },
            {
              type: "text",
              text: "Why is the domain of $\\log_9(-x)$ equal to $(-\\infty,0)$? The argument is $-x$, and it must be greater than 0. If $-x>0$, then $x<0$. So only negative inputs work, for example $x=-9$ gives $\\log_9 9=1$.",
            },
          ],
        },
      ],
    },
    {
      id: "domain-asymptote",
      title: "Domain and vertical asymptote",
      blocks: [
        {
          type: "text",
          text: "You can find the domain and the wall of any log function without drawing it. The key fact: the argument must be **strictly greater than 0**. Zero and negative arguments are not allowed.",
        },
        {
          type: "equation",
          name: "Log domain and vertical asymptote",
          latex: "y=a\\log_b(cx-d)+k:\\quad cx-d>0,\\quad x=\\frac{d}{c}\\text{ is the vertical asymptote}",
          inWords: "For a log function, write that the argument c x minus d is greater than zero and solve for x. The vertical asymptote is where the argument equals zero, x equals d over c.",
          symbols: [
            { symbol: "cx-d", meaning: "the argument of the log. $c$ is the number multiplying $x$. $d$ is the number subtracted." },
            { symbol: "c", meaning: "the coefficient (multiplier) of $x$ inside the log. If $c$ is negative, the inequality flips when you divide." },
            { symbol: "d", meaning: "the constant in the argument. Use $-d$ in $cx-d$, so an argument of $x+4$ has $d=-4$." },
            { symbol: "\\dfrac{d}{c}", meaning: "the number where the argument equals 0, which is where the wall stands." },
            { symbol: "a,\\ k", meaning: "the vertical stretch and vertical shift. They do not change the domain or the vertical asymptote." },
            { symbol: ">", meaning: "\"greater than\", strict. The argument cannot equal 0 either." },
          ],
          use: "Use it for every domain or asymptote question on a log. If $c>0$ the domain is $(\\tfrac dc,\\infty)$. If $c<0$ the inequality flips and the domain is $(-\\infty,\\tfrac dc)$. The range is all real numbers.",
          example: "For $y=\\log_5(7-x)+1$: $7-x>0$, so $-x>-7$, and dividing by $-1$ flips the sign: $x<7$. Domain $(-\\infty,7)$, asymptote $x=7$.",
          formulaId: "u3.log-domain",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Copy the argument (the expression inside the log). Ignore everything outside the log.",
            "Write \"argument $>0$\".",
            "Solve the inequality for $x$. **If you multiply or divide both sides by a negative number, flip the inequality sign.**",
            "Write the domain as an inequality first, then in interval notation. Use parentheses.",
            "The vertical asymptote is the same number with an equals sign: $x=$ that number.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not use $y=k$ as the asymptote of a log. $k$ is the vertical shift. The wall of a log is a **vertical** line, so it is written $x=\\text{number}$ and comes from the argument alone.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why flip the sign? Take $-x>-7$. On a number line, $-x$ is to the right of $-7$. Multiplying by $-1$ turns each number into its mirror image across 0, and mirroring reverses left and right. So \"$>$\" becomes \"$<$\", and $x<7$. Test it: $x=0$ gives $7-0=7>0$, which is allowed, and $0<7$ is true.",
        },
        {
          type: "example",
          title: "Domain and asymptote of two shifted logs",
          problem: "Find the domain (as an inequality and in interval notation) and the vertical asymptote of (a) $f(x)=\\log_3(x+9)-2$ and (b) $g(x)=\\log_5(7-x)+1$.",
          steps: [
            { text: "(a) The argument is $x+9$. Write that it must be greater than 0.", math: "x+9>0" },
            { text: "Subtract 9 from both sides to get $x$ alone. Subtracting does not flip the sign.", math: "x>-9" },
            { text: "Interval notation: every number greater than $-9$, with a parenthesis because $-9$ is not allowed. The wall is where the argument is 0.", math: "D=(-9,\\infty),\\qquad x=-9" },
            { text: "(b) The argument is $7-x$. It must be greater than 0.", math: "7-x>0" },
            { text: "Subtract 7 from both sides to move the constant away from $-x$.", math: "-x>-7" },
            { text: "Multiply both sides by $-1$ to get $x$ alone. A negative multiplier flips the sign.", math: "x<7" },
            { text: "Interval notation and wall. The vertical shift $+1$ is ignored.", math: "D=(-\\infty,7),\\qquad x=7" },
          ],
          answer: "(a) $x>-9$, $(-9,\\infty)$, asymptote $x=-9$. (b) $x<7$, $(-\\infty,7)$, asymptote $x=7$.",
        },
        {
          type: "example",
          title: "A coefficient on x and a natural log",
          problem: "Find the domain and vertical asymptote of $h(x)=\\ln(4-3x)+2$.",
          steps: [
            { text: "The argument is $4-3x$. It must be greater than 0. ($\\ln$ is a log with base $e$, so the same rule applies.)", math: "4-3x>0" },
            { text: "Subtract 4 from both sides.", math: "-3x>-4" },
            { text: "Divide both sides by $-3$. Dividing by a negative flips the sign. $\\tfrac{-4}{-3}=\\tfrac43$.", math: "x<\\tfrac43" },
            { text: "Write the domain in interval notation. The wall is at the number where the argument equals 0. The $+2$ plays no part.", math: "D=\\left(-\\infty,\\tfrac43\\right),\\qquad x=\\tfrac43" },
          ],
          answer: "$x<\\tfrac43$; domain $(-\\infty,\\tfrac43)$; vertical asymptote $x=\\tfrac43$.",
        },
        {
          type: "try",
          prompt: "Find the domain (interval notation) and vertical asymptote of $y=\\log(6-2x)$.",
          hint: "Set $6-2x>0$. Dividing by $-2$ flips the sign. Remember that $\\log$ with no base means base 10.",
          answer: "$6-2x>0\\Rightarrow-2x>-6\\Rightarrow x<3$. Domain $(-\\infty,3)$, vertical asymptote $x=3$.",
        },
        {
          type: "try",
          prompt: "Find the domain and vertical asymptote of $y=\\log_2(x-5)+3$.",
          hint: "The $+3$ is outside the log, so it is ignored. Set $x-5>0$.",
          answer: "$x-5>0\\Rightarrow x>5$. Domain $(5,\\infty)$, vertical asymptote $x=5$.",
        },
      ],
    },
    {
      id: "graph-by-transformation",
      title: "Method: graph a log by transformation",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade uses three tables: the parent exponential, the parent log (its swap), and the moved log. The steps below are the same idea in order.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Make a table for the parent exponential, using the same base as the log: $x=-2,-1,0,1,2,3$.",
            "Swap the columns to get the parent log's points.",
            "Move the points. For each point, **add the inside shift to the $x$-value** (the opposite of the sign you see in $x\\pm\\text{number}$) and **add the outside shift to the $y$-value**. If $a\\neq1$, multiply every $y$-value by $a$ first (a negative $a$ changes the sign).",
            "Draw the vertical asymptote $x=h$ as a dashed line.",
            "Plot the new points and draw a smooth curve that approaches the wall but never touches it.",
            "State the domain from \"argument $>0$\", and the range (all real numbers).",
          ],
        },
        {
          type: "example",
          title: "Graph $y=\\log_2(x+3)-1$",
          problem: "Graph $y=\\log_2(x+3)-1$. List five points and state the domain, range and asymptote.",
          steps: [
            { text: "Start with the parent exponential $2^x$ for $x=-1,0,1,2,3$: the outputs are $\\tfrac12,1,2,4,8$. Swap each pair to get the parent log's points.", math: "\\left(\\tfrac12,-1\\right),\\ (1,0),\\ (2,1),\\ (4,2),\\ (8,3)" },
            { text: "The $+3$ inside moves every point LEFT 3, so subtract 3 from each $x$-value. For example $\\tfrac12-3=-\\tfrac52$.", math: "\\left(-\\tfrac52,-1\\right),\\ (-2,0),\\ (-1,1),\\ (1,2),\\ (5,3)" },
            { text: "The $-1$ outside moves every point DOWN 1, so subtract 1 from each $y$-value.", math: "\\left(-\\tfrac52,-2\\right),\\ (-2,-1),\\ (-1,0),\\ (1,1),\\ (5,2)" },
            { text: "The wall moved left 3 with the inside shift: the argument $x+3$ equals 0 at $x=-3$. The domain needs $x+3>0$.", math: "x=-3,\\qquad D=(-3,\\infty)" },
            { text: "The range of any log is all real numbers, and shifts do not change that.", math: "R=(-\\infty,\\infty)" },
            { text: "Check one point in the equation. At $x=5$, the argument is $5+3=8$, and $\\log_2 8=3$, so $y=3-1=2$.", math: "y=\\log_2(5+3)-1=3-1=2\\ \\checkmark" },
          ],
          answer: "Points $(-2.5,-2),(-2,-1),(-1,0),(1,1),(5,2)$; asymptote $x=-3$; $D=(-3,\\infty)$; $R=(-\\infty,\\infty)$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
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
              caption: "The graph of $y=\\log_2(x+3)-1$ with its five points and its dashed wall at $x=-3$.",
            },
            caption: "The graph of $y=\\log_2(x+3)-1$ with its five points and its dashed wall at $x=-3$.",
          },
        },
        {
          type: "try",
          prompt: "Make a table for $3^x$ at $x=-1,0,1,2$. Swap it to get the parent log $\\log_3x$. Then list the four points of $y=\\log_3(x-2)+1$.",
          hint: "Parent log points come from swapping. Then add 2 to each $x$ and add 1 to each $y$.",
          answer: "$3^x$ gives $(-1,\\tfrac13),(0,1),(1,3),(2,9)$. Swapped: $(\\tfrac13,-1),(1,0),(3,1),(9,2)$. Shift right 2 and up 1: $(\\tfrac73,0),(3,1),(5,2),(11,3)$. Asymptote $x=2$. Check $(11,3)$: $\\log_3(11-2)+1=\\log_39+1=2+1=3$.",
        },
        {
          type: "try",
          prompt: "Describe $y=-\\log_2(x+1)+3$: asymptote, domain, direction, and the image of the parent point $(2,1)$.",
          hint: "Start with the parent point $(2,1)$. Shift left 1, flip the sign of $y$, then up 3.",
          answer: "Asymptote $x=-1$. Domain $x+1>0$, so $(-1,\\infty)$. The negative sign makes the graph fall. $(2,1)\\to(1,1)\\to(1,-1)\\to(1,2)$. Check: $-\\log_2(1+1)+3=-1+3=2$ ✓.",
        },
      ],
    },
    {
      id: "read-the-graph",
      title: "Method: write the equation from a graph",
      blocks: [
        {
          type: "text",
          text: "Reading an equation from a picture works backwards through the same form $y=a\\log_b(x-h)+k$. The wall gives $h$. A special point gives $k$. The direction gives the sign of $a$. A second point checks the base.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Find the dashed wall. Its equation is $x=h$. Put $x-h$ inside the log.",
            "One unit to the right of the wall, the argument equals 1, and $\\log_b 1=0$. So the **height of the graph at $x=h+1$ is $k$**.",
            "If the graph falls as you move right, there is a reflection over the $x$-axis: put a negative sign in front of the log.",
            "Use the base given, or find it from one more point. Substitute that point to check.",
          ],
        },
        {
          type: "example",
          title: "Write the equation of a falling log graph",
          problem: "The graph of $g$ is a log function with base 3. It has a vertical asymptote at $x=1$, is decreasing (falls as you move right), and passes through $(2,2)$ and $(4,1)$. Find $g(x)$.",
          steps: [
            { text: "The asymptote is $x=1$, so $h=1$ and the argument is $x-1$.", math: "g(x)=a\\log_3(x-1)+k" },
            { text: "At $x=2$ the argument is $2-1=1$, and $\\log_31=0$, so the output there is just $k$. The point $(2,2)$ gives $k=2$.", math: "k=2" },
            { text: "The graph is decreasing, so there is a reflection over the $x$-axis: $a=-1$.", math: "g(x)=-\\log_3(x-1)+2" },
            { text: "Check the second point. At $x=4$ the argument is 3, and $\\log_33=1$, so $g(4)=-1+2=1$.", math: "g(4)=1\\ \\checkmark" },
            { text: "Extra check: $g(10)=-\\log_39+2=-2+2=0$, so the graph crosses the $x$-axis at 10.", math: "g(10)=0" },
          ],
          answer: "$g(x)=-\\log_3(x-1)+2$",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-1, 11],
              y: [-3, 6],
              curves: [{ kind: "fn", expr: "-ln(x-1)/ln(3)+2", domain: [1.02, 11], tone: "accent" }],
              vlines: [{ x: 1, tone: "muted", label: "x = 1" }],
              points: [
                { x: 2, y: 2, label: "(2, 2)", tone: "success" },
                { x: 4, y: 1, label: "(4, 1)", tone: "success" },
              ],
              caption: "The graph of $g(x)=-\\log_3(x-1)+2$. The wall is $x=1$ and the height at $x=2$ is $k=2$.",
            },
            caption: "The graph of $g(x)=-\\log_3(x-1)+2$. The wall is $x=1$ and the height at $x=2$ is $k=2$.",
          },
        },
        {
          type: "example",
          title: "Write the equation of a rising log graph",
          problem: "A log graph of base 2 has its wall at $x=1$, rises as you move right, and passes through $(2,2)$ and $(3,3)$. Find the equation.",
          steps: [
            { text: "The wall is $x=1$, so the argument is $x-1$.", math: "y=\\log_2(x-1)+k" },
            { text: "At $x=2$ the argument is 1 and $\\log_21=0$, so the height is $k$. The point $(2,2)$ gives $k=2$.", math: "k=2" },
            { text: "The graph rises, so there is no reflection. Write the equation.", math: "y=\\log_2(x-1)+2" },
            { text: "Check the second point. At $x=3$ the argument is 2 and $\\log_22=1$, so $y=1+2=3$. That matches $(3,3)$.", math: "y=\\log_2(3-1)+2=1+2=3\\ \\checkmark" },
          ],
          answer: "$y=\\log_2(x-1)+2$",
        },
        {
          type: "example",
          title: "Write the equation from a description",
          problem: "Start with the parent $y=\\log_2 x$. Write the equation of the graph after it is shifted right 5 and down 4.",
          steps: [
            { text: "Right 5 is a horizontal shift, so $h=5$. Put $x-5$ inside the log.", math: "y=\\log_2(x-5)" },
            { text: "Down 4 is a vertical shift, so $k=-4$. Add $-4$ outside the log.", math: "y=\\log_2(x-5)-4" },
            { text: "Check with the parent point $(2,1)$. Right 5 and down 4 gives $(7,-3)$. In the equation, $\\log_2(7-5)-4=1-4=-3$.", math: "(7,-3)\\ \\checkmark" },
            { text: "The wall moved with the horizontal shift, so it is at $x=5$.", math: "x=5" },
          ],
          answer: "$y=\\log_2(x-5)-4$, with asymptote $x=5$.",
        },
        {
          type: "try",
          prompt: "A base-2 log graph has its wall at $x=-2$, rises, and passes through $(-1,1)$ and $(2,3)$. Write its equation and check the second point.",
          hint: "The wall $x=-2$ gives the argument $x+2$. One unit right of the wall is $x=-1$, where the height is $k$.",
          answer: "$y=\\log_2(x+2)+1$. Check: $(2,3)$: $\\log_2(4)+1=2+1=3$ ✓.",
        },
      ],
      subsections: [
        {
          id: "inverse-of-log",
          title: "The inverse of a transformed log",
          blocks: [
            {
              type: "text",
              text: "To undo a transformed log, swap $x$ and $y$, then solve for $y$. The result is an exponential. Its horizontal asymptote is $y=h$ (the log's horizontal shift), and its domain and range are the log's range and domain.",
            },
            {
              type: "equation",
              name: "Inverse of a logarithmic function",
              latex: "f(x)=a\\log_b(x-h)+k\\ \\Longrightarrow\\ f^{-1}(x)=b^{\\,(x-k)/a}+h",
              inWords: "If f of x is a times the log base b of x minus h, plus k, then the inverse is b raised to the power x minus k, all over a, plus h.",
              symbols: [
                { symbol: "f(x)", meaning: "the log function." },
                { symbol: "f^{-1}(x)", meaning: "the inverse function. The small $-1$ means \"inverse\", not \"one over\"." },
                { symbol: "a", meaning: "the vertical stretch (and reflection if negative). It is not 0." },
                { symbol: "b", meaning: "the base. It stays the same in the inverse." },
                { symbol: "h", meaning: "the horizontal shift of the log. It becomes the vertical shift of the inverse." },
                { symbol: "k", meaning: "the vertical shift of the log. It is subtracted from $x$ in the exponent of the inverse." },
                { symbol: "(x-k)/a", meaning: "the whole exponent: everything in the numerator is divided by $a$." },
              ],
              use: "To find an inverse: swap $x$ and $y$, subtract $k$, divide the whole side by $a$, rewrite as an exponential, then add $h$. The inverse's domain is all real numbers and its range is $(h,\\infty)$, whether $a$ is positive or negative, because the log's domain is $x>h$.",
              example: "$f(x)=\\log_2(x+3)-1$: $a=1$, $b=2$, $h=-3$, $k=-1$, so $f^{-1}(x)=2^{(x+1)/1}-3=2^{x+1}-3$.",
              formulaId: "u3.inverse-log",
            },
            {
              type: "example",
              title: "Check an inverse by swapping a point",
              problem: "Find the inverse of $f(x)=\\log_2(x+3)-1$ by hand and test it with the point $(5,2)$ from the earlier graph.",
              steps: [
                { text: "Replace $f(x)$ with $y$, then swap $x$ and $y$.", math: "x=\\log_2(y+3)-1" },
                { text: "Add 1 to both sides to isolate the log.", math: "x+1=\\log_2(y+3)" },
                { text: "Rewrite in exponential form: $\\log_2 u=v$ means $u=2^v$.", math: "y+3=2^{x+1}" },
                { text: "Subtract 3 from both sides to isolate $y$.", math: "f^{-1}(x)=2^{x+1}-3" },
                { text: "Test the swapped point $(2,5)$: input 2 should give output 5. $2^{2+1}-3=8-3=5$.", math: "f^{-1}(2)=5\\ \\checkmark" },
              ],
              answer: "$f^{-1}(x)=2^{x+1}-3$, with horizontal asymptote $y=-3$ and range $(-3,\\infty)$.",
            },
          ],
        },
      ],
    },
    {
      id: "exp-to-log",
      title: "From an exponential to a shifted log, in order",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade also asks you to describe how to get from an exponential graph to a shifted log. The order is always: inverse first, then the shifts.",
        },
        {
          type: "example",
          title: "Describe the steps from $4^x$ to $\\log_4(x-3)-2$",
          problem: "Describe, in order, how to transform the graph of $y=4^x$ into the graph of $y=\\log_4(x-3)-2$. State the domain, range and asymptote of the result.",
          steps: [
            { text: "Inverse first: swap $x$ and $y$ (flip over the line $y=x$) to get the parent log. The wall of the parent log is $x=0$.", math: "y=4^x\\ \\to\\ y=\\log_4x,\\qquad x=0" },
            { text: "The $-3$ inside the log means shift RIGHT 3. The wall moves with it from $x=0$ to $x=3$.", math: "y=\\log_4(x-3),\\qquad x=3" },
            { text: "The $-2$ outside means shift DOWN 2. The wall $x=3$ does not move, because a vertical wall does not change when the graph slides up or down.", math: "y=\\log_4(x-3)-2" },
            { text: "Domain: the argument must be positive.", math: "x-3>0\\ \\Rightarrow\\ D=(3,\\infty)" },
            { text: "Range: a log's range is all real numbers.", math: "R=(-\\infty,\\infty)" },
            { text: "Check a point. The parent log point $(4,1)$ moves right 3 and down 2 to $(7,-1)$. In the equation, $\\log_4(7-3)-2=\\log_44-2=1-2=-1$.", math: "(7,-1)\\ \\checkmark" },
          ],
          answer: "Swap $x$ and $y$ (reflect over $y=x$), then shift right 3 and down 2. $D=(3,\\infty)$, $R=(-\\infty,\\infty)$, asymptote $x=3$.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Compare the two families. For an exponential, the vertical shift $k$ moves the horizontal asymptote ($y=k$). For a log, the horizontal shift $h$ moves the vertical asymptote ($x=h$). In each case the shift that moves the wall is the one in the variable named in the wall's equation: $y=k$ for exponentials, $x=h$ for logs.",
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
            ["Plotting $(x,\\log x)$ straight from the exponential's table, without swapping", "The log's inputs are the exponential's outputs. $(2,4)$ on $2^x$ becomes $(4,2)$ on $\\log_2x$.", "Write three rows: input, exponential output, then swap into the log table."],
            ["Moving $\\log(x+4)$ right 4", "Inside changes go the opposite way. $x+4=0$ at $x=-4$, so the wall and the graph shift left 4.", "Find where the argument equals 0 to locate the wall, then move the graph with it."],
            ["Writing the domain of $\\log(a-x)$ as $(a,\\infty)$", "$a-x>0$ means $x<a$. Dividing by $-1$ flips the sign.", "Solve line by line and flip the sign any time you multiply or divide by a negative."],
            ["Saying the asymptote of $\\log(x+h)+k$ is $y=k$", "$y=k$ is a horizontal line. A log's wall is vertical, at $x=-h$.", "Set the argument to 0. The result is an $x=$ equation."],
            ["Claiming a log has a horizontal asymptote", "A log keeps growing, slowly, without limit. Only its inverse, the exponential, levels off.", "Exponentials have horizontal asymptotes. Logs have vertical ones."],
            ["Dropping the base when reflecting", "$\\log_9(-x)$ and $\\log(-x)$ are different functions. With no subscript, $\\log$ is base 10.", "Keep the subscript on every log you write."],
            ["Using a bracket at the wall or for infinity", "The graph never reaches the wall, and $\\infty$ is not a number.", "Use parentheses: $(-9,\\infty)$."],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "An asymptote describes what a graph does when it runs off far away. A graph can never touch a vertical asymptote, but a graph can cross a horizontal one. So \"approaches but never reaches\" is true for the log's wall and not for every asymptote.",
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
            "**Swapping a table:** you are given points of an exponential and asked for points of the matching log, or the reverse.",
            "**Key points:** you are asked which point is on $y=\\log_b x$ (for example $(1,0)$ or $(b,1)$) or on a transformed version.",
            "**Domain and asymptote:** set argument $>0$, solve (flip for a negative multiplier), and write the answer as an inequality and in interval notation.",
            "**Reading an equation:** from a graph or a description (\"shifted right 5 and down 4\"), write $y=\\log_b(x-h)+k$.",
            "**True-statement questions:** domain $(0,\\infty)$, range all reals, wall $x=0$ for the parent. For a transformed graph, the wall and the domain follow the horizontal shift $h$, and the range stays all reals.",
            "**Mixed questions:** exponential transformations, inverse domain and range, and a log with a horizontal shift all appear together on Deltamath.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Before you finish, test a point. Substitute one point from your graph into the equation, and check that the argument is positive and the output matches. This one check catches wrong signs, wrong shift directions and wrong bases.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or equation", "How to use it"],
    rows: [
      ["Swap rule", "$(x,y)$ on $b^x$ becomes $(y,x)$ on $\\log_bx$", "Make a table for $b^x$ and swap the columns to get log points."],
      ["Parent log graph", "$y=\\log_bx$: domain $(0,\\infty)$, range all reals, wall $x=0$, through $(1,0)$ and $(b,1)$", "Plot $(\\tfrac1b,-1)$, $(1,0)$, $(b,1)$, $(b^2,2)$ and draw a smooth curve."],
      ["Transformed log", "$g(x)=a\\log_b(x-h)+k$", "Right $h$, up $k$, negative $a$ flips over the $x$-axis."],
      ["Reflections", "$-\\log_bx$ over the $x$-axis; $\\log_b(-x)$ over the $y$-axis", "The first keeps domain $(0,\\infty)$ and falls. The second has domain $(-\\infty,0)$."],
      ["Domain", "Argument $>0$; flip the sign when dividing by a negative", "Write the inequality, then interval notation with parentheses."],
      ["Vertical asymptote", "$x=h$ (where the argument equals 0)", "The shift $k$ does not move it."],
      ["Equation from a graph", "Wall gives $h$; height at $x=h+1$ gives $k$; direction gives the sign of $a$", "Check with a second point."],
      ["Inverse of a log", "$f^{-1}(x)=b^{(x-k)/a}+h$", "Swap, isolate the log, rewrite as an exponential, add $h$."],
      ["Exponential vs log", "Exponential: horizontal asymptote $y=k$. Log: vertical asymptote $x=h$", "Domain and range swap between inverses."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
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
};
