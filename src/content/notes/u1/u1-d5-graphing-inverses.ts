import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u1-d5-graphing-inverses",
  unitId: "u1",
  title: "Graphing Inverse Functions",
  subtitle: "How to undo a function, and what that undoing looks like on a graph.",
  bigIdea: r`An **inverse** undoes what a function does: inputs and outputs trade places. On a graph, that means every point $(a,b)$ becomes $(b,a)$, so the whole picture is flipped over the line $y=x$. Not every function can be undone cleanly, and the **horizontal line test** tells you which ones can. You need this to read tables backwards, to sketch inverses on tests, and to find inverses with algebra in the next lesson.`,
  before: ["f-functions", "f-coordinate-plane", "u1-d3-functions-interval-notation"],
  videos: [
    {
      youtubeId: "ukEtad_aml4",
      title: "Graphing Inverse Functions",
      seconds: 684,
      why: r`A video called "Graphing Inverse Functions". It lines up with the sections **Picture: the mirror line** and **Worked examples**.`,
    },
    {
      youtubeId: "6u9Qh1Vi_Qw",
      title: "Horizontal Line Test and One to One Functions",
      seconds: 257,
      why: r`A short video on the horizontal line test and one-to-one functions. It lines up with the section **When is the inverse a function?**.`,
    },
    {
      youtubeId: "GEgFmxxOJno",
      title: "Composite Functions and Inverse Functions | Precalculus",
      seconds: 670,
      why: r`A video that covers composite functions and inverse functions together. It goes with the subsection **Checking that two functions are inverses**. It is a step up in level, so read these notes first and come back to it.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What an inverse is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Think of putting on your socks, then your shoes. To undo that, you take the shoes off first, then the socks. You reverse the steps. An inverse in math does the same thing to a function.`,
        },
        {
          type: "list",
          items: [
            r`A **function** is a rule that takes an **input** and gives back exactly one **output**.`,
            r`The **inverse** takes that output and gives back the original input.`,
            r`So the inverse **swaps the roles** of inputs and outputs.`,
          ],
        },
        {
          type: "text",
          text: r`If a function turns $3$ into $8$, its inverse turns $8$ back into $3$. This page shows how to do that with a table, with a list of points and with a graph. The next lesson shows how to do it with a formula.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Function",
          meaning: r`A rule where each input gives exactly one output. Inputs are usually called $x$ and outputs $y$.`,
          example: r`The rule "double the number" sends $4$ to $8$.`,
        },
        {
          type: "term",
          term: "Ordered pair",
          meaning: r`Two numbers in parentheses, $(x,y)$. The first is the input and the second is the output. It is also the position of a point on a graph: $x$ steps right, $y$ steps up.`,
          example: r`$(4,8)$ means input $4$, output $8$.`,
        },
        {
          type: "term",
          term: "Domain",
          meaning: r`The set of all allowed inputs (all the first numbers).`,
          example: r`For $\{(1,5),(2,7)\}$ the domain is $\{1,2\}$.`,
        },
        {
          type: "term",
          term: "Range",
          meaning: r`The set of all outputs that actually happen (all the second numbers).`,
          example: r`For $\{(1,5),(2,7)\}$ the range is $\{5,7\}$.`,
        },
        {
          type: "term",
          term: "Inverse",
          meaning: r`The rule that undoes a function. If $f$ is the function, its inverse is written $f^{-1}$ and read "f inverse".`,
          example: r`If $f$ turns $3$ into $8$, then $f^{-1}$ turns $8$ into $3$.`,
        },
        {
          type: "term",
          term: "One-to-one",
          meaning: r`A function is one-to-one when every output comes from exactly one input. No two different inputs share an output.`,
          example: r`"Double the number" is one-to-one. "Square the number" is not, because $2$ and $-2$ both give $4$.`,
        },
        {
          type: "term",
          term: "Horizontal line test",
          meaning: r`A way to check one-to-one on a graph. Slide a flat (horizontal) line up and down. If it never touches the graph in more than one point, the function is one-to-one.`,
        },
        {
          type: "term",
          term: "Relation",
          meaning: r`Any set of ordered pairs. A function is a relation where no input has two different outputs.`,
          example: r`$\{(4,2),(4,-2)\}$ is a relation but not a function, because the input $4$ has two outputs.`,
        },
        {
          type: "term",
          term: "Parabola",
          meaning: r`The U-shaped curve you get when you graph $y=x^2$. Its turning point is called the **vertex**.`,
        },
        {
          type: "term",
          term: "Slope",
          meaning: r`How steep a line is: how far it goes up (rise) for each step to the right (run). Slope $=\dfrac{\text{rise}}{\text{run}}$.`,
          example: r`Up $1$ for every $2$ steps right is slope $\tfrac12$.`,
        },
        {
          type: "term",
          term: "Intercept",
          meaning: r`A point where a graph crosses an axis. The $x$-intercept is where it crosses the horizontal axis, so $y=0$. The $y$-intercept is where it crosses the vertical axis, so $x=0$.`,
        },
        {
          type: "term",
          term: "Inequality symbols and interval notation",
          meaning: r`$x\ge 0$ means "$x$ is zero or bigger". $x\le 0$ means "$x$ is zero or smaller". Interval notation writes a range of numbers with brackets: $[0,\infty)$ means all numbers from $0$ upward, including $0$ (square bracket). A round bracket leaves the end out, and $\infty$ ("infinity") means it never stops.`,
          example: r`$(-\infty,1]$ means every number up to and including $1$.`,
        },
        {
          type: "term",
          term: "Reflection",
          meaning: r`A mirror image. Reflecting over a line flips every point to the other side of that line, at the same distance from it.`,
        },
        {
          type: "term",
          term: "Domain restriction",
          meaning: r`Deliberately keeping only part of the domain so that a function becomes one-to-one.`,
          example: r`Keeping only $x\ge 0$ for $y=x^2$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`The small $-1$ in $f^{-1}$ is **not** an exponent and does **not** mean "one over". $f^{-1}(x)$ is the inverse function. $\dfrac{1}{f(x)}$ is the reciprocal. They are different things. If $f(x)=2x$, then $f^{-1}(x)=\dfrac{x}{2}$, but $\dfrac{1}{f(x)}=\dfrac{1}{2x}$.`,
        },
      ],
    },
    {
      id: "swap",
      title: "Swapping coordinates",
      blocks: [
        {
          type: "text",
          text: r`The easiest way to find the inverse of a table or list of points is to **swap the two numbers in every pair**. Outputs become inputs, and inputs become outputs.`,
        },
        {
          type: "equation",
          name: "Inverse swaps coordinates",
          latex: r`(a, b) \text{ on } f \iff (b, a) \text{ on } f^{-1}`,
          inWords: r`The point (a, b) is on the graph of f exactly when the point (b, a) is on the graph of f inverse.`,
          symbols: [
            { symbol: r`(a, b)`, meaning: r`A point on the graph of $f$. $a$ is the input and $b$ is the output.` },
            { symbol: r`(b, a)`, meaning: r`The same two numbers in the opposite order. It is the matching point on the inverse.` },
            { symbol: r`f^{-1}`, meaning: r`The inverse of $f$. The $-1$ is a name tag, not an exponent.` },
            { symbol: r`\iff`, meaning: r`"If and only if": the statement on the left is true exactly when the one on the right is true. It works in both directions.` },
          ],
          use: r`Use it to find the inverse of a table or list of ordered pairs, or to move one point of a graph to the inverse. It always works for the inverse as a relation. The result is a function only if $f$ is one-to-one.`,
          example: r`$(-3,8)$ is on $f$. Swap the two numbers: $(8,-3)$ is on $f^{-1}$.`,
          formulaId: "u1.inverse-swap-point",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: [r`$f$: input $x$`, "$-2$", "$0$", "$3$", "$6$"],
              rows: [
                [r`$f$: output $y$`, "$5$", "$1$", "$-4$", "$7$"],
                [r`$f^{-1}$: input $x$`, "$5$", "$1$", "$-4$", "$7$"],
                [r`$f^{-1}$: output $y$`, "$-2$", "$0$", "$3$", "$6$"],
              ],
              caption: "The last two rows are the first two rows with inputs and outputs traded.",
            },
          },
        },
      ],
      subsections: [
        {
          id: "swap-domain-range",
          title: "Domain and range trade places",
          blocks: [
            {
              type: "text",
              text: r`Because every input and output is swapped, the **domain** and **range** swap too. Your teacher calls the inverse's sets the **new domain** and **new range**.`,
            },
            {
              type: "equation",
              name: "Domain and range of the inverse",
              latex: r`\text{domain of } f^{-1} = \text{range of } f, \qquad \text{range of } f^{-1} = \text{domain of } f`,
              inWords: r`The inputs of the inverse are the outputs of the original, and the outputs of the inverse are the inputs of the original.`,
              symbols: [
                { symbol: r`f^{-1}`, meaning: r`The inverse of $f$.` },
                { symbol: r`\text{domain}`, meaning: r`The set of allowed inputs.` },
                { symbol: r`\text{range}`, meaning: r`The set of outputs that happen.` },
              ],
              use: r`Use it any time you need the domain or range of an inverse. Find them for $f$ first, then swap.`,
              example: r`If $f$ has domain $\{1,2\}$ and range $\{5,7\}$, then $f^{-1}$ has domain $\{5,7\}$ and range $\{1,2\}$.`,
            },
          ],
        },
        {
          id: "swap-pairs-example",
          title: "Check this on a list of pairs",
          blocks: [
            {
              type: "example",
              title: "Inverse of a set of ordered pairs",
              problem: r`Let $f=\{(-2,5),(0,1),(3,-4),(6,7)\}$. Find $f^{-1}$, then the domain and range of $f$ and of $f^{-1}$. Is $f^{-1}$ a function?`,
              steps: [
                { text: r`Swap the two numbers in each pair. This is what "undo" means for a list of points.`, math: r`f^{-1}=\{(5,-2),(1,0),(-4,3),(7,6)\}` },
                { text: r`Find the domain of $f$: list the first numbers of its pairs.`, math: r`D_f=\{-2,0,3,6\}` },
                { text: r`Find the range of $f$: list the second numbers of its pairs.`, math: r`R_f=\{-4,1,5,7\}` },
                { text: r`The inverse trades them: its domain is $R_f$ and its range is $D_f$. You can check this against the swapped pairs above.`, math: r`D_{f^{-1}}=\{-4,1,5,7\},\quad R_{f^{-1}}=\{-2,0,3,6\}` },
                { text: r`A set of pairs is a function if no input repeats. The inputs of $f^{-1}$ are $5,1,-4,7$. All four are different, so each has one output.` },
              ],
              answer: r`$f^{-1}=\{(5,-2),(1,0),(-4,3),(7,6)\}$. It is a function.`,
            },
          ],
        },
      ],
    },
    {
      id: "picture",
      title: "Picture: the mirror line",
      blocks: [
        {
          type: "text",
          text: r`Now put the swapped points on a graph. The line $y=x$ goes through points where the two coordinates are equal, such as $(1,1)$, $(2,2)$ and $(-3,-3)$. It runs corner to corner through the origin.`,
        },
        {
          type: "text",
          text: r`Take the point $(1,4)$. Its swap is $(4,1)$. Those two points sit on opposite sides of the line $y=x$, at the same distance from it. That is exactly what a mirror image is. So **the graph of $f^{-1}$ is the graph of $f$ reflected over the line $y=x$.**`,
        },
        {
          type: "visual",
          visual: { kind: "inverse-visualizer", props: { preset: "linear" }, caption: "Move along the original graph and watch the mirror point on the inverse." },
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why does the flip land on $y=x$ and not on an axis? Reflecting over the $x$-axis changes only the sign of $y$, and over the $y$-axis changes only the sign of $x$. Neither swaps the two numbers. Only the diagonal $y=x$ moves $(a,b)$ to $(b,a)$.`,
        },
      ],
      subsections: [
        {
          id: "picture-steps",
          title: "How to sketch an inverse",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                r`Draw a **dashed line** for $y=x$.`,
                r`Pick **4 or 5 clear points** on the graph of $f$ (where it crosses grid corners, the ends, the turning points).`,
                r`**Swap** each point and plot the new points.`,
                r`Connect the new points the way the original was connected. Keep the shape: a line stays a line, a curve stays a curve.`,
                r`Check: each point and its partner should be mirror images across the dashed line.`,
              ],
            },
            {
              type: "table",
              headers: ["On the graph of f", "On the graph of f inverse", "Why"],
              rows: [
                [r`$x$-intercept $(a,0)$`, r`$y$-intercept $(0,a)$`, "Swap the coordinates."],
                [r`$y$-intercept $(0,b)$`, r`$x$-intercept $(b,0)$`, "Swap the coordinates."],
                [r`A point on $y=x$, such as $(3,3)$`, r`The same point $(3,3)$`, "Swapping equal numbers changes nothing."],
                [r`A steep part`, r`A flat part`, "Rise and run trade places."],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "hlt",
      title: "When is the inverse a function?",
      blocks: [
        {
          type: "text",
          text: r`The inverse of any function always exists as a **relation** (a set of pairs). But it is a **function** only if each of its inputs gives one output. That fails when two different inputs of $f$ share the same output, because after the swap one input would have two outputs.`,
        },
        {
          type: "text",
          text: r`Take $f(x)=x^2$. Both $2$ and $-2$ give $4$, so $(2,4)$ and $(-2,4)$ are on $f$. After swapping, $(4,2)$ and $(4,-2)$ are on the inverse. The input $4$ has two outputs, so the inverse is not a function. Its graph is a parabola lying on its side.`,
        },
        {
          type: "visual",
          visual: { kind: "vertical-line-test", props: { test: "horizontal" }, caption: "The line y = c hits the parabola twice, so x^2 is not one-to-one." },
        },
        {
          type: "table",
          headers: ["Test", "Graph of f", "What it tells you"],
          rows: [
            [r`Vertical line test`, r`Every vertical line hits the graph at most once`, r`$f$ is a function`],
            [r`Horizontal line test`, r`Every horizontal line hits the graph at most once`, r`$f$ is one-to-one, so $f^{-1}$ is a function`],
          ],
          caption: "Two different questions. A graph can pass the first and fail the second.",
        },
      ],
      subsections: [
        {
          id: "restrict",
          title: "Fixing it with a domain restriction",
          blocks: [
            {
              type: "text",
              text: r`If $f$ fails the horizontal line test, keep only one branch. For $y=x^2$, keep $x\ge 0$ (the right half). Now every output comes from one input, and the inverse is a function: $y=\sqrt{x}$. If you keep $x\le 0$ instead, the inverse is $y=-\sqrt{x}$.`,
            },
            {
              type: "callout",
              tone: "remember",
              text: r`Always say which branch you kept. "The inverse of $y=x^2$ is $y=\sqrt{x}$" is only true after restricting to $x\ge0$. Your teacher draws a full parabola's inverse as a sideways parabola labeled "not a function", and a restricted one as a half-branch.`,
            },
          ],
        },
        {
          id: "compose-check",
          title: "Checking that two functions are inverses",
          blocks: [
            {
              type: "text",
              text: r`Doing one function and then the other should bring you back to where you started. To check, plug one function into the other, both ways.`,
            },
            {
              type: "equation",
              name: "Inverse functions undo each other",
              latex: r`f\big(f^{-1}(x)\big) = x \quad\text{and}\quad f^{-1}\big(f(x)\big) = x`,
              inWords: r`Doing f inverse and then f gives back x, and doing f and then f inverse gives back x.`,
              symbols: [
                { symbol: r`f`, meaning: r`A one-to-one function.` },
                { symbol: r`f^{-1}`, meaning: r`Its inverse.` },
                { symbol: r`f\big(f^{-1}(x)\big)`, meaning: r`Function notation: put $x$ into $f^{-1}$ first, then put that result into $f$.` },
                { symbol: r`x`, meaning: r`Any input where that side makes sense: $x$ must be in the domain of $f^{-1}$ for the first equation and in the domain of $f$ for the second.` },
              ],
              use: r`Use it to verify an inverse. Check **both** equalities, on the restricted domain if there is one.`,
              example: r`$f(x)=2x-3$ and $g(x)=\dfrac{x+3}{2}$. First: $f(g(x))=2\cdot\dfrac{x+3}{2}-3=(x+3)-3=x$. Second: $g(f(x))=\dfrac{(2x-3)+3}{2}=\dfrac{2x}{2}=x$. Both give $x$, so they are inverses.`,
              formulaId: "u1.inverse-composition",
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Checking only one composition is not enough when a restriction is involved. With $f(x)=x^2$ and $g(x)=\sqrt{x}$: $f(g(x))=x$ for $x\ge0$, but $g(f(x))=\sqrt{x^2}=|x|$. For $x=-3$ that is $3$, not $-3$. They are inverses only when $f$ is restricted to $x\ge0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Inverse of a line by reflection",
          problem: r`Graph $f(x)=2x-3$ and its inverse using points. Is the inverse a function?`,
          steps: [
            { text: r`Make a table for $f$ by plugging in inputs. For $x=0$: $2(0)-3=-3$. For $x=1$: $2(1)-3=-1$. For $x=2$: $2(2)-3=1$. For $x=3$: $2(3)-3=3$.`, math: r`(0,-3),\ (1,-1),\ (2,1),\ (3,3)` },
            { text: r`Swap each point to get points on $f^{-1}$.`, math: r`(-3,0),\ (-1,1),\ (1,2),\ (3,3)` },
            { text: r`Find the slope of the swapped points. Slope is rise over run: from $(-3,0)$ to $(-1,1)$ you go up $1$ and right $2$.`, math: r`\text{slope}=\frac{1-0}{-1-(-3)}=\frac{1}{2}` },
            { text: r`The line passes through $(-3,0)$ with slope $\tfrac12$. Check with the point $(1,2)$: from $(-3,0)$ go right $4$, up $2$. That matches slope $\tfrac12$, so the line is $y=\dfrac{x+3}{2}$. At $x=1$ it gives $\dfrac{1+3}{2}=2$.`, math: r`f^{-1}(x)=\frac{x+3}{2}` },
            { text: r`The point $(3,3)$ lies on $y=x$, so it is its own mirror image. That is where the two lines cross. The line is not horizontal, so it passes the horizontal line test.` },
          ],
          answer: r`$f^{-1}(x)=\dfrac{x+3}{2}$. It is a function.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-6, 6],
              y: [-6, 6],
              curves: [
                { kind: "fn", expr: "2*x-3", tone: "accent", label: "f" },
                { kind: "fn", expr: "(x+3)/2", tone: "success", label: "f^-1" },
                { kind: "fn", expr: "x", tone: "muted", dashed: true },
              ],
              points: [{ x: 3, y: 3 }],
            },
            caption: "f and its inverse are mirror images across the dashed line y = x. They cross at (3, 3).",
          },
        },
        {
          type: "example",
          title: "Inverse of a parabola, then a restriction",
          problem: r`For $f(x)=x^2-4$: find the domain and range of $f$. Say whether the inverse is a function. Then restrict $f$ to $x\ge0$ and write its inverse with domain and range.`,
          steps: [
            { text: r`Any number can be squared, so the domain is all real numbers. The smallest value of $x^2$ is $0$, so the smallest output is $0-4=-4$. The parabola opens up with its lowest point (vertex) at $(0,-4)$.`, math: r`D_f=(-\infty,\infty),\quad R_f=[-4,\infty)` },
            { text: r`Swap for the inverse relation: its domain is $R_f$ and its range is $D_f$.`, math: r`D=[-4,\infty),\quad R=(-\infty,\infty)` },
            { text: r`Apply the horizontal line test. The line $y=0$ hits the graph where $x^2-4=0$, which is $x=2$ and $x=-2$. Two hits, so $f$ is not one-to-one and the inverse is **not** a function.` },
            { text: r`Restrict to $x\ge0$. Swap $x$ and $y$ to start undoing: $x=y^2-4$. Add $4$ to both sides to get $y^2$ alone, then take the square root.`, math: r`y^2=x+4 \;\Rightarrow\; y=\pm\sqrt{x+4}` },
            { text: r`Choose the sign. The original inputs were $x\ge0$, and those are the inverse's outputs. So the outputs must be $\ge0$. Pick the positive root.`, math: r`f^{-1}(x)=\sqrt{x+4}` },
            { text: r`State domain and range. Under the root, $x+4\ge0$, so $x\ge-4$. The root is never negative, so the range is $y\ge0$. Check with the swap rule: restricted $f$ has domain $[0,\infty)$ and range $[-4,\infty)$, and these swap.`, math: r`D_{f^{-1}}=[-4,\infty),\quad R_{f^{-1}}=[0,\infty)` },
            { text: r`Check one point. $f(2)=2^2-4=0$. And $f^{-1}(0)=\sqrt{0+4}=2$. It returns to $2$.` },
          ],
          answer: r`Without a restriction the inverse (domain $[-4,\infty)$, range all reals) is not a function. With $x\ge0$, $f^{-1}(x)=\sqrt{x+4}$ with domain $[-4,\infty)$ and range $[0,\infty)$.`,
        },
        {
          type: "example",
          title: "A restricted downward parabola",
          problem: r`Let $f(x)=-x^2+1$ for $x\ge0$. Find $f^{-1}$, with its domain and range.`,
          steps: [
            { text: r`Find domain and range of $f$. At $x=0$ the output is $1$. For larger $x$, $x^2$ grows, so $-x^2+1$ gets smaller without end.`, math: r`D_f=[0,\infty),\quad R_f=(-\infty,1]` },
            { text: r`Swap them for the inverse.`, math: r`D_{f^{-1}}=(-\infty,1],\quad R_{f^{-1}}=[0,\infty)` },
            { text: r`Swap $x$ and $y$, then get $y^2$ alone: subtract $1$ from both sides, then multiply both sides by $-1$.`, math: r`x=-y^2+1 \;\Rightarrow\; x-1=-y^2 \;\Rightarrow\; y^2=1-x` },
            { text: r`The inverse's outputs are the original inputs, which were $x\ge0$. So take the positive root.`, math: r`f^{-1}(x)=\sqrt{1-x}` },
            { text: r`Check the domain: $1-x\ge0$ means $x\le1$. That matches $(-\infty,1]$.` },
            { text: r`Check one point. $f(2)=-(2^2)+1=-3$. Then $f^{-1}(-3)=\sqrt{1-(-3)}=\sqrt{4}=2$.`, math: r`f^{-1}\big(f(2)\big)=2` },
          ],
          answer: r`$f^{-1}(x)=\sqrt{1-x}$, domain $(-\infty,1]$, range $[0,\infty)$.`,
        },
        {
          type: "example",
          title: "Does it have an inverse function? Pick from graphs and rules",
          problem: r`Which of these has an inverse that is a function: $y=x+4$, $y=2x^2$, $y=-x^3$?`,
          steps: [
            { text: r`$y=x+4$ is a line with slope $1$. Every horizontal line meets it once. It is one-to-one, so yes.` },
            { text: r`$y=2x^2$ is a parabola. Inputs $1$ and $-1$ both give $2(1)^2=2(-1)^2=2$. Two inputs, one output, so it fails. No, unless restricted.` },
            { text: r`$y=-x^3$ always decreases as $x$ increases. Check: $x=-1$ gives $1$, $x=0$ gives $0$, $x=1$ gives $-1$. Each output comes from one input, so it passes. Yes.` },
            { text: r`Find the inverse of $y=-x^3$ too. Swap to get $x=-y^3$, so $y^3=-x$. Undo the cube with the cube root (the number that multiplies by itself three times to give the answer).`, math: r`y=-\sqrt[3]{x}` },
            { text: r`Check one point. $(1,-1)$ is on $y=-x^3$, so $(-1,1)$ should be on the inverse: $-\sqrt[3]{-1}=-(-1)=1$. It matches.` },
          ],
          answer: r`$y=x+4$ and $y=-x^3$ have inverse functions (the inverse of $y=x+4$ is $y=x-4$, and of $y=-x^3$ is $y=-\sqrt[3]{x}$). $y=2x^2$ does not unless restricted to $x\ge0$ or $x\le0$.`,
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
            [r`Reading $f^{-1}(x)$ as $\dfrac{1}{f(x)}$`, r`The $-1$ names the inverse, not a reciprocal.`, r`Think "undo $f$".`],
            [`Forgetting to swap domain and range`, `Inputs and outputs trade roles, so the sets do too.`, r`Write $D$ and $R$ for $f$, then swap them.`],
            [r`Reflecting over the $x$-axis or $y$-axis`, r`Those change only one sign. The inverse swaps the two coordinates.`, r`Draw the dashed line $y=x$ first.`],
            [r`Writing the inverse of $y=x^2$ as $y=\sqrt{x}$ with no restriction`, r`$\sqrt{x}$ undoes only the right half. The left half gives $-\sqrt{x}$.`, r`Say which branch: $x\ge0$ or $x\le0$.`],
            [`Assuming every function has an inverse function`, `Only one-to-one functions do.`, `Run the horizontal line test first.`],
            [r`Checking only $f(f^{-1}(x))=x$`, r`A restricted function can pass one check and fail the other.`, `Check both compositions.`],
          ],
        },
      ],
    },
    {
      id: "practice",
      title: "Try it yourself",
      blocks: [
        {
          type: "try",
          prompt: r`The point $(-5,2)$ is on $f$. Give a point on $f^{-1}$. If $f$ has domain $[-5,3]$ and range $[2,9]$, what are the domain and range of $f^{-1}$?`,
          answer: r`$(2,-5)$. The domain of $f^{-1}$ is $[2,9]$ and its range is $[-5,3]$.`,
          hint: r`Swap the two numbers. Swap the two sets too.`,
        },
        {
          type: "try",
          prompt: r`Find the inverse of $\{(1,4),(2,7),(5,-1),(8,0)\}$. Is it a function?`,
          answer: r`$\{(4,1),(7,2),(-1,5),(0,8)\}$. The inputs $4,7,-1,0$ are all different, so yes.`,
          hint: r`Swap every pair, then look for repeated inputs.`,
        },
        {
          type: "try",
          prompt: r`Does $y=x^2$ restricted to $x\le0$ have an inverse function? If so, what is it?`,
          answer: r`Yes. Swap: $x=y^2$, so $y=\pm\sqrt{x}$. The inverse's outputs must be $\le0$, so $f^{-1}(x)=-\sqrt{x}$ with domain $[0,\infty)$.`,
          hint: r`The inverse's outputs are the original inputs. Are those positive or negative?`,
        },
        {
          type: "try",
          prompt: r`Let $f(x)=x+4$. Write the inverse, then check both compositions.`,
          answer: r`$f^{-1}(x)=x-4$. $f(f^{-1}(x))=(x-4)+4=x$ and $f^{-1}(f(x))=(x+4)-4=x$.`,
          hint: r`Undo "add 4" with "subtract 4".`,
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
            r`**Tables and sets:** "Complete the table for $f^{-1}$." Swap the rows. Then give the new domain and new range.`,
            r`**Graphs:** "Sketch the inverse." Plot 4 or 5 points, swap, and draw the dashed line $y=x$.`,
            r`**Yes or no:** "Is the inverse a function?" Use the horizontal line test on the original and answer yes or no.`,
            r`**Domain and range:** Parabolas and square roots from the homework ($x^2$, $\sqrt{x}$, $-x^2+1$, $2x-4$) ask for domain and range of both $f$ and $f^{-1}$, written in interval notation.`,
            r`**EOC (End-of-Course exam):** Expect questions that ask you to pick the graph of the inverse, or to match a point on $f$ to a point on $f^{-1}$.`,
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to remember", "Example"],
    rows: [
      [`Inverse`, r`Undoes $f$. Written $f^{-1}$, not $\frac{1}{f}$.`, r`$f(x)=2x$ gives $f^{-1}(x)=\frac{x}{2}$`],
      [`Swap rule`, r`$(a,b)$ on $f$ means $(b,a)$ on $f^{-1}$.`, r`$(-3,8)\to(8,-3)$`],
      [`Domain and range`, r`They trade places.`, r`$D_{f^{-1}}=R_f$`],
      [`Graph`, r`Reflect over the dashed line $y=x$.`, r`$f=2x-3$ and $f^{-1}=\frac{x+3}{2}$ cross at $(3,3)$`],
      [`Horizontal line test`, r`One hit per horizontal line means one-to-one, so the inverse is a function.`, r`$y=x^2$ fails; $y=x+4$ passes`],
      [`Restriction`, r`Keep one branch to make a function one-to-one. Say which branch.`, r`$x\ge0$ gives $\sqrt{x}$; $x\le0$ gives $-\sqrt{x}$`],
      [`Verify`, r`Check $f(f^{-1}(x))=x$ and $f^{-1}(f(x))=x$.`, r`$\sqrt{x^2}=|x|$, not $x$, unless $x\ge0$`],
    ],
  },
  practice: [
    "u1.inverse-graph.swap-points",
    "u1.inverse-graph.reflect-plot",
    "u1.inverse-graph.horizontal-line-test",
    "u1.inverse-graph.domain-range-swap",
  ],
};
