import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

const pwGraph = {
  type: "graph" as const,
  x: [-5, 7] as [number, number],
  y: [-8, 8] as [number, number],
  curves: [
    {
      kind: "piecewise" as const,
      pieces: [
        { expr: "2*x+1", domain: [-4, 1] as [number, number], leftClosed: true, rightClosed: false },
        { expr: "-x+6", domain: [1, 6] as [number, number], leftClosed: true, rightClosed: true },
      ],
      tone: "accent" as const,
    },
  ],
  points: [
    { x: 1, y: 3, open: true, label: "(1, 3)" },
    { x: 1, y: 5, label: "(1, 5)" },
  ],
  caption: "At x = 1 the first piece ends with an open circle at height 3 and the second piece starts with a closed circle at height 5. The graph jumps.",
};

export const notes: TopicNotes = {
  id: "u1-d9-piecewise-functions",
  unitId: "u1",
  title: "Piecewise Functions Part 1",
  subtitle: "One function, several rules, each one allowed on its own stretch of inputs.",
  bigIdea:
    "A **piecewise function** follows one rule for some inputs and a different rule for others. To use it you first ask which stretch your input belongs to, then you use only the rule for that stretch. Many real prices and pay rates change rule at a limit (overtime, shipping tiers), so piecewise functions model them.",
  before: ["f-signed-arithmetic", "f-coordinate-plane", "f-inequalities", "f-functions", "u1-d3-functions-interval-notation"],
  videos: [
    {
      youtubeId: "OYOXMyFKotc",
      title: "Evaluating Piecewise Functions | PreCalculus",
      seconds: 347,
      why: "A short first video on finding the output of a piecewise function for a given input. Watch it with **Evaluating: pick the right piece**.",
    },
    {
      youtubeId: "Uzw9tsGq2Pw",
      title: "Graphing Piecewise Functions - Precalculus",
      seconds: 719,
      why: "Shows how to graph a piecewise function one piece at a time. Watch it with **Graphing with open and closed circles**.",
    },
    {
      youtubeId: "0ZoSxPg6JSQ",
      title: "Graphing Piecewise Functions, Domain & Range - Limits, Continuity, & Absolute Value ,",
      seconds: 1736,
      why: "Graphing piecewise functions and reading their domain and range. It also covers limits and continuity, which are beyond these notes. Use it with **Domain and range, including gaps**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a piecewise function is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Some situations follow one rule for a while and then switch to another. A job might pay \$12 for each hour up to 40 hours, and \$18 for each hour after that. A single formula cannot describe both rules at once. A piecewise function can.`,
        },
        {
          type: "term",
          term: "Function",
          meaning: r`A rule that gives exactly one output for each allowed input. If you put in a number, you get back one number. The letter $x$ is a stand-in for the input number.`,
          example: r`The rule "double the number, then add 1" is a function. Input 3 gives output $2(3)+1=7$.`,
        },
        {
          type: "term",
          term: "Piecewise function",
          meaning: r`A function made of several rules, called **pieces**. Each piece is allowed only on its own set of inputs, and the sets never overlap. The word means "made of pieces".`,
          example: r`"Use $2x+1$ when $x$ is less than 1, and use $-x+6$ when $x$ is 1 or more" is a piecewise function with two pieces. The symbol $<$ means "is less than" and $\ge$ means "is greater than or equal to"; the table in the next section explains them.`,
        },
        {
          type: "list",
          items: [
            "Each **piece** is an ordinary rule: a **constant** (always the same number, like $3$), a **line** (like $2x+1$) or a **parabola** (a curve like $x^2$, shaped like a bowl).",
            "Each piece comes with a **domain**: the inputs it is allowed to use.",
            "Because the domains **do not overlap**, every input has at most one output, so the whole thing is still a function.",
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Always ask the same question first: **which stretch does my input belong to?** Only after you answer it do you pick a formula.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words and symbols you need",
      blocks: [
        {
          type: "term",
          term: "Domain",
          meaning: r`The set of all inputs ($x$-values) a function allows.`,
        },
        {
          type: "term",
          term: "Range",
          meaning: r`The set of all outputs ($y$-values) a function actually produces.`,
        },
        {
          type: "term",
          term: "Boundary (break) point",
          meaning: r`An $x$-value where the rule changes from one piece to the next. The inequality symbol next to it says which piece owns that point.`,
          example: r`In "$2x+1$ if $x<1$, and $-x+6$ if $x\ge1$" the boundary point is $x=1$.`,
        },
        {
          type: "term",
          term: "Inequality symbols",
          meaning: r`Symbols that compare two numbers. Learn the four of them in the table below.`,
        },
        {
          type: "table",
          headers: ["Symbol", "Read as", "Is the end number included?", "Circle on a graph", "Interval bracket"],
          rows: [
            [r`$x<3$`, "x is less than 3", "No", "Open circle", r`$)$ parenthesis`],
            [r`$x\le3$`, "x is less than or equal to 3", "Yes", "Closed (filled) circle", r`$]$ square bracket`],
            [r`$x>3$`, "x is greater than 3", "No", "Open circle", r`$($ parenthesis`],
            [r`$x\ge3$`, "x is greater than or equal to 3", "Yes", "Closed (filled) circle", r`$[$ square bracket`],
          ],
          caption: r`The little line under $<$ or $>$ means "or equal to". If the line is there, the end number counts.`,
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: r`A short way to write a stretch of numbers using its two end numbers. Square brackets include an end; parentheses leave it out. The smaller number goes first. $\infty$ means "keeps going forever" and always gets a parenthesis.`,
          example: r`$[-4,1)$ means every number from $-4$ up to, but not including, $1$. In symbols, $-4\le x<1$.`,
        },
        {
          type: "term",
          term: "Union ($\cup$)",
          meaning: r`The symbol $\cup$ means "together with". $A\cup B$ is everything in $A$ plus everything in $B$. It joins separate stretches into one answer.`,
          example: r`$(-\infty,-2)\cup(-2,\infty)$ is every number except $-2$.`,
        },
        {
          type: "term",
          term: "Input with no output",
          meaning: r`An input that belongs to no piece. The function has no output there, so you write "not defined" (or "DNE").`,
        },
        {
          type: "term",
          term: "Continuous",
          meaning: r`A graph that you can draw without lifting your pencil. A jump or a gap in the graph makes it **discontinuous**.`,
        },
        {
          type: "term",
          term: "Step function",
          meaning: r`A piecewise function whose pieces are all constants (flat horizontal pieces). Its graph looks like stairs.`,
          example: r`Shipping cost: \$5 for packages up to 1 pound, \$8 up to 2 pounds, and so on.`,
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: cut and paste",
      blocks: [
        {
          type: "text",
          text: r`Look at the picture before the rules. Imagine each rule drawn as a full graph. Now **cut out** only the part that lies over that rule's domain, and **paste** the cut-out parts together on one set of axes. Nothing outside a piece's domain is drawn.`,
        },
        { type: "visual", visual: { kind: "diagram", diagram: pwGraph, caption: pwGraph.caption } },
        {
          type: "list",
          items: [
            "The **left piece** is the line $y=2x+1$, drawn only from $x=-4$ up to $x=1$.",
            "The **right piece** is the line $y=-x+6$, drawn only from $x=1$ to $x=6$.",
            "At $x=1$ the left piece would reach height $3$, but its circle is **open**, so that point is not part of the graph.",
            "The right piece starts at height $5$ with a **closed** circle, so the point $(1,5)$ is on the graph.",
            "The two pieces do not meet. That break is called a **jump**, and the function is **discontinuous** at $x=1$.",
          ],
        },
        {
          type: "visual",
          visual: { kind: "piecewise-explorer", caption: "Change the pieces and the boundary and watch how the graph is assembled." },
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why can at most one circle at a jump be closed? A function gives **one** output per input. If both circles at $x=1$ were closed, the input $1$ would have two outputs, $3$ and $5$, and the graph would not be a function.`,
        },
      ],
    },
    {
      id: "notation",
      title: "The notation, one part at a time",
      blocks: [
        {
          type: "text",
          text: r`A piecewise function is written with one big curly brace and one line per piece. Each line has a rule, then the condition that says where the rule is allowed.`,
        },
        {
          type: "equation",
          name: "Piecewise function",
          latex: r`f(x)=\begin{cases} f_1(x), & x\in D_1\\ f_2(x), & x\in D_2\end{cases}`,
          inWords: r`The function $f$ of $x$ equals the first rule when $x$ is in the first domain, and equals the second rule when $x$ is in the second domain.`,
          symbols: [
            { symbol: "f(x)", meaning: r`The output of the function $f$ when the input is $x$. Read it "f of x". It is **not** $f$ times $x$.` },
            { symbol: r`\begin{cases}\dots\end{cases}`, meaning: "The big curly brace. It groups the pieces; you use exactly one line for each input." },
            { symbol: "f_1(x),\\ f_2(x)", meaning: r`The rules (formulas) for piece 1 and piece 2. The small $1$ and $2$ are labels, not multipliers.` },
            { symbol: "x\\in D_1", meaning: r`"$x$ is in $D_1$". The symbol $\in$ means "is an element of". It is the condition that says when piece 1 is used.` },
            { symbol: "D_1,\\ D_2", meaning: "The domains of the pieces, written with inequalities such as $x<1$ or $-4\\le x\\le6$. They must not overlap." },
          ],
          use: r`Use it to read, write, evaluate and graph any piecewise function. Condition: the domains must not overlap. An input in no domain has no output (not defined).`,
          example: r`$f(x)=\begin{cases}2x+1,&x<1\\-x+6,&x\ge1\end{cases}$. Here $f_1(x)=2x+1$ with $D_1$: $x<1$, and $f_2(x)=-x+6$ with $D_2$: $x\ge1$.`,
          formulaId: "u1.piecewise-def",
        },
        {
          type: "equation",
          name: "Function notation: evaluate at a number",
          latex: r`f(a)`,
          inWords: r`The output of $f$ when the input is the number $a$.`,
          symbols: [
            { symbol: "f", meaning: "The name of the function." },
            { symbol: "a", meaning: r`The input you are given, any number in the domain. Replace $x$ by $a$ in the correct piece.` },
          ],
          use: r`Use it when a question says "find $f(4)$". First choose the piece that contains $4$, then replace $x$ by $4$ in that piece only.`,
          example: r`With $f$ above, $f(4)$: $4\ge1$, so use $-x+6$. Then $f(4)=-4+6=2$.`,
        },
        {
          type: "table",
          headers: ["Piece type", "Looks like", "Graph", "Example"],
          rows: [
            ["Constant", r`$y=c$ ($c$ is a fixed number)`, "Flat horizontal segment", r`$y=3$`],
            ["Linear", r`$y=mx+b$ ($m$ is slope, $b$ is where it crosses the $y$-axis)`, "Straight segment", r`$y=2x+1$`],
            ["Absolute value", r`$y=|x|$ (distance from $0$)`, "V-shaped segment", r`$y=|x|$`],
            ["Quadratic", r`$y=a(x-h)^2+k$ with vertex $(h,k)$`, "Curved segment (part of a parabola)", r`$y=(x-3)^2-1$`],
          ],
          caption: "Pieces can be any rule you already know. Mr. Gloade's examples mix constants, lines, absolute values and parabolas.",
        },
      ],
    },
    {
      id: "evaluate",
      title: "Evaluating: pick the right piece",
      blocks: [
        {
          type: "text",
          text: r`**Method.**`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`Look at the input number. Do not touch any formula yet.`,
            r`Check each condition, one at a time, until you find the one that is **true** for your number.`,
            r`Replace $x$ by your number in that piece only.`,
            r`Work out the arithmetic. If no condition is true, write "not defined".`,
          ],
        },
        {
          type: "example",
          title: "Evaluate at several inputs",
          problem: r`Let $f(x)=\begin{cases}2x+1,&x<1\\-x+6,&x\ge1\end{cases}$. Find $f(0)$, $f(1)$, $f(4)$ and $f(-3)$.`,
          steps: [
            { text: r`$x=0$. Is $0<1$? Yes, so piece 1 owns it. Replace $x$ by $0$ in $2x+1$. Multiply first, then add, because multiplication comes before addition.`, math: r`f(0)=2(0)+1=0+1=1` },
            { text: r`$x=1$. Is $1<1$? No, the first piece does not include $1$. Is $1\ge1$? Yes, so piece 2 owns it. Replace $x$ by $1$ in $-x+6$.`, math: r`f(1)=-(1)+6=5` },
            { text: r`$x=4$. Is $4<1$? No. Is $4\ge1$? Yes. Use piece 2.`, math: r`f(4)=-(4)+6=2` },
            { text: r`$x=-3$. Is $-3<1$? Yes, since $-3$ is to the left of $1$. Use piece 1. A negative times a positive is negative: $2(-3)=-6$.`, math: r`f(-3)=2(-3)+1=-6+1=-5` },
          ],
          answer: r`$f(0)=1$, $f(1)=5$, $f(4)=2$, $f(-3)=-5$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`**The boundary is the trap.** At a boundary number, read the inequality symbol. Only a piece with $\le$ or $\ge$ includes that number. If you use the first piece at $x=1$ you get $2(1)+1=3$, which is wrong, because piece 1 requires $x<1$ and $1<1$ is false.`,
        },
        {
          type: "example",
          title: "Pieces that leave a gap",
          problem: r`Let $g(x)=\begin{cases}3,&x<-2\\x+1,&-2<x<3\\(x-3)^2-1,&x\ge3\end{cases}$. Find $g(-2)$, $g(0)$ and $g(5)$.`,
          steps: [
            { text: r`$x=-2$. Is $-2<-2$? No. Is $-2>-2$ (the middle condition needs $x$ **greater** than $-2$)? No, $-2$ is equal to $-2$, not greater. Is $-2\ge3$? No. No condition is true, so the input belongs to no piece.`, math: r`g(-2)\ \text{is not defined}` },
            { text: r`$x=0$. The first condition fails ($0<-2$ is false). The middle one is true ($-2<0<3$). Replace $x$ by $0$ in $x+1$.`, math: r`g(0)=0+1=1` },
            { text: r`$x=5$. Only the third condition ($5\ge3$) is true. Subtract inside the parentheses first, then square, then subtract $1$.`, math: r`g(5)=(5-3)^2-1=2^2-1=4-1=3` },
          ],
          answer: r`$g(-2)$ is not defined, $g(0)=1$, $g(5)=3$.`,
        },
        {
          type: "equation",
          name: "Vertex form of a quadratic piece",
          latex: r`y=a(x-h)^2+k`,
          inWords: r`Subtract $h$ from $x$, square the result, multiply by $a$, then add $k$.`,
          symbols: [
            { symbol: "y", meaning: r`The output of the quadratic piece for the input $x$.` },
            { symbol: "a", meaning: r`How much the parabola is stretched. If $a$ is positive it opens up. Here $a=1$.` },
            { symbol: "h", meaning: r`The $x$-coordinate of the vertex (the turning point). It appears as $x-h$, so $(x-3)^2$ has $h=3$.` },
            { symbol: "k", meaning: r`The $y$-coordinate of the vertex. $-1$ at the end means $k=-1$.` },
            { symbol: "(x-h)^2", meaning: r`The small $2$ means multiply the bracket by itself: $(x-h)(x-h)$. A square is never negative.` },
          ],
          use: "Use it to evaluate or graph a curved piece. The vertex is the point where the curve turns.",
          example: r`$(x-3)^2-1$ has vertex $(3,-1)$. At $x=5$: $(5-3)^2-1=4-1=3$.`,
        },
        {
          type: "equation",
          name: "Absolute value as a piecewise function",
          latex: r`|x|=\begin{cases}x,&x\ge0\\-x,&x<0\end{cases}`,
          inWords: r`The absolute value of $x$ is $x$ itself when $x$ is $0$ or positive, and it is the opposite of $x$ when $x$ is negative.`,
          symbols: [
            { symbol: "|x|", meaning: r`Read "absolute value of $x$". It is the distance from $x$ to $0$ on the number line, so it is never negative.` },
            { symbol: "x", meaning: "The input number." },
            { symbol: "-x", meaning: r`The opposite of $x$. If $x=-4$, then $-x=4$.` },
          ],
          use: r`Use it whenever a piece contains an absolute value, such as a middle piece $|x|$. Choose the line by the sign of $x$, then graph it like any other piece (a V shape).`,
          example: r`$|-4|$: $-4<0$, so use $-x=-(-4)=4$. $|5|$: $5\ge0$, so use $x=5$.`,
        },
        {
          type: "try",
          prompt: r`Let $f(x)=\begin{cases}x^2,&x<2\\3x-1,&x\ge2\end{cases}$. Find $f(-3)$, $f(2)$ and $f(5)$.`,
          hint: r`Which piece has the inequality that includes $2$?`,
          answer: r`$f(-3)$: $-3<2$, so $(-3)^2=9$. $f(2)$: $2\ge2$, so $3(2)-1=5$. $f(5)$: $5\ge2$, so $3(5)-1=14$. Answers: $9$, $5$, $14$.`,
        },
      ],
    },
    {
      id: "graph",
      title: "Graphing with open and closed circles",
      blocks: [
        {
          type: "text",
          text: r`To graph a piecewise function you graph each piece on its own domain, one at a time. Use a pencil so you can erase.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Make a table of values** for the first piece. Use the two end numbers of its domain and one or two numbers in between. For a curved piece, include the vertex.`,
            r`**Plot the end points.** Put a **closed circle** where the condition has $\le$ or $\ge$, and an **open circle** where it has $<$ or $>$. An open circle's height is still found by plugging in the end number.`,
            r`**Draw the piece** only between its two ends. Delete everything outside the domain (cut and paste).`,
            r`**Repeat** for each piece.`,
            r`**Check every boundary.** At most one piece may have a closed circle at a given $x$-value.`,
          ],
        },
        {
          type: "example",
          title: "Graph a two-piece function",
          problem: r`Graph $f(x)=\begin{cases}2x+1,&-4\le x<1\\-x+6,&1\le x\le6\end{cases}$.`,
          steps: [
            { text: r`Piece 1 on $-4\le x<1$. Find the left end by plugging in $x=-4$. The end is **closed** because of $\le$.`, math: r`f(-4)=2(-4)+1=-8+1=-7` },
            { text: r`Find the right end of piece 1 by plugging in $x=1$ into $2x+1$. The end is **open** because the condition is $x<1$, so $(1,3)$ gets an open circle.`, math: r`2(1)+1=3` },
            { text: r`Piece 2 on $1\le x\le6$. At $x=1$ it starts at a **closed** circle.`, math: r`-(1)+6=5` },
            { text: r`At $x=6$ piece 2 ends with a **closed** circle.`, math: r`-(6)+6=0` },
            { text: r`Draw a straight segment from $(-4,-7)$ to the open circle $(1,3)$, and a straight segment from the closed point $(1,5)$ to the closed point $(6,0)$. Two points are enough for a line.` },
          ],
          answer: r`The picture in **The picture: cut and paste**: two segments with a jump at $x=1$. Open circle at $(1,3)$, closed circles at $(-4,-7)$, $(1,5)$ and $(6,0)$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-6, 7],
              y: [-3, 6],
              curves: [
                { kind: "piecewise", pieces: [{ expr: "0*x+3", domain: [-6, -2], leftClosed: true, rightClosed: false }], tone: "accent" },
                { kind: "piecewise", pieces: [{ expr: "x+1", domain: [-2, 3], leftClosed: false, rightClosed: false }], tone: "accent" },
                { kind: "piecewise", pieces: [{ expr: "(x-3)^2-1", domain: [3, 5], leftClosed: true, rightClosed: true }], tone: "accent" },
              ],
              points: [
                { x: -2, y: 3, open: true },
                { x: -2, y: -1, open: true },
                { x: 3, y: 4, open: true },
                { x: 3, y: -1 },
                { x: 5, y: 3 },
              ],
              caption: r`The function $g$ from above (drawn up to $x=5$). Notice the empty spot at $x=-2$: no piece owns it, so there is no point there.`,
            },
            caption: r`A function with a gap at $x=-2$ and a jump at $x=3$.`,
          },
        },
        {
          type: "table",
          headers: ["Feature on the graph", "What it looks like", "What it means"],
          rows: [
            ["Continuous at a boundary", "The pieces meet at one point", "You could draw it without lifting your pencil"],
            ["Jump", "One piece ends at one height, the next starts at another", "The outputs on the two sides differ"],
            ["Gap (hole in the domain)", "No piece covers some $x$-values", "Those inputs have no output (not defined)"],
            ["Isolated point", "A single dot with nothing next to it", r`A piece with a single-value domain such as $x=1$`],
          ],
          caption: "Four things to look for at every boundary.",
        },
        {
          type: "try",
          prompt: r`Let $h(x)=\begin{cases}x+2,&x\le0\\4-x,&x>0\end{cases}$. Find the height of each piece at $x=0$. Which circle is closed, and is the graph continuous?`,
          hint: r`Plug $x=0$ into both rules, then read the symbols.`,
          answer: r`Piece 1 gives $0+2=2$ (closed, because of $\le$). Piece 2 gives $4-0=4$ (open, because of $>$). The heights differ, so there is a jump at $x=0$ and the graph is not continuous.`,
        },
      ],
    },
    {
      id: "domain-range",
      title: "Domain and range, including gaps",
      blocks: [
        {
          type: "text",
          text: r`Domain and range of a piecewise function are found by **combining** the domains and the outputs of all the pieces.`,
        },
        {
          type: "list",
          items: [
            r`**Domain:** write the $x$-interval of every piece, then join them with $\cup$. A stretch covered by no piece is a gap, so it is left out.`,
            r`**Range:** find the outputs of each piece (the lowest and highest $y$ it reaches, and whether each end is included), then join them. If two pieces reach the same $y$-values, those values count only once.`,
            r`**Never take the range from only one piece.**`,
          ],
        },
        {
          type: "table",
          headers: ["Situation", "How to write it", "Example"],
          rows: [
            ["A stretch with both ends included", r`Square brackets`, r`$-4\le x\le6$ is $[-4,6]$`],
            ["A stretch with an end left out", r`Parenthesis at that end`, r`$-4\le x<1$ is $[-4,1)$`],
            ["Everything except one number", r`Union of two stretches`, r`All $x$ except $-2$ is $(-\infty,-2)\cup(-2,\infty)$`],
            ["A single number", r`Curly braces`, r`$\{2\}$ (not $[2]$)`],
          ],
          caption: r`Mr. Gloade's answer keys sometimes write a single value as $[-2]$. The correct way is $\{-2\}$ or $[-2,-2]$.`,
        },
        {
          type: "example",
          title: "Domain and range from the two-piece graph",
          problem: r`Give the domain and range of $f(x)=\begin{cases}2x+1,&-4\le x<1\\-x+6,&1\le x\le6\end{cases}$.`,
          steps: [
            { text: r`Domain. Piece 1 covers $-4$ up to (not including) $1$. Piece 2 covers $1$ through $6$. Piece 2 includes $1$, so there is no hole, and the two stretches join.`, math: r`[-4,6]` },
            { text: r`Range of piece 1. A line goes steadily up, so the lowest output is at $x=-4$ and the highest is near $x=1$. At $x=-4$: $-7$ (included). Near $x=1$: $3$ (not reached).`, math: r`[-7,3)` },
            { text: r`Range of piece 2. The line goes steadily down. It starts at $5$ and ends at $0$, both included.`, math: r`[0,5]` },
            { text: r`Combine. The stretches $[-7,3)$ and $[0,5]$ overlap on $[0,3)$, so together they cover every number from $-7$ to $5$, with both ends included.`, math: r`[-7,5]` },
          ],
          answer: r`Domain $[-4,6]$, range $[-7,5]$.`,
        },
        {
          type: "example",
          title: "Domain and range with a gap and a curved piece",
          problem: r`For $g(x)=\begin{cases}3,&x<-2\\x+1,&-2<x<3\\(x-3)^2-1,&x\ge3\end{cases}$ give the domain and range.`,
          steps: [
            { text: r`Domain. The pieces cover $x<-2$, then $-2<x<3$, then $x\ge3$. Only $x=-2$ is missing.`, math: r`(-\infty,-2)\cup(-2,\infty)` },
            { text: r`Range of piece 1. It is a constant, so there is one output.`, math: r`\{3\}` },
            { text: r`Range of piece 2. The line $x+1$ at $x=-2$ gives $-1$ and at $x=3$ gives $4$. Both ends are open, so they are not reached.`, math: r`(-1,4)` },
            { text: r`Range of piece 3. The vertex is $(3,-1)$ and it is included ($x\ge3$). The parabola opens up and rises forever. The lowest output is $-1$.`, math: r`[-1,\infty)` },
            { text: r`Combine. $[-1,\infty)$ already contains $3$ and every number in $(-1,4)$. Values that appear twice count once.`, math: r`[-1,\infty)` },
          ],
          answer: r`Domain $(-\infty,-2)\cup(-2,\infty)$, range $[-1,\infty)$.`,
        },
        {
          type: "example",
          title: "An isolated point",
          problem: r`For $p(x)=\begin{cases}x-1,&x<-1\\2,&x=1\\x+2,&x>3\end{cases}$ give the domain and range.`,
          steps: [
            { text: r`Domain. The pieces cover $x<-1$, the single value $x=1$, and $x>3$. Everything else is a gap.`, math: r`(-\infty,-1)\cup\{1\}\cup(3,\infty)` },
            { text: r`Range of piece 1. At $x=-1$ it would give $-1-1=-2$, but $-1$ is not allowed, and smaller $x$ gives smaller outputs.`, math: r`(-\infty,-2)` },
            { text: r`Range of piece 2. Only one input, so only one output.`, math: r`\{2\}` },
            { text: r`Range of piece 3. At $x=3$ it would give $3+2=5$, but $3$ is not allowed, and larger $x$ gives larger outputs.`, math: r`(5,\infty)` },
            { text: r`The three output sets do not touch each other, so the range is their union.`, math: r`(-\infty,-2)\cup\{2\}\cup(5,\infty)` },
          ],
          answer: r`Domain $(-\infty,-1)\cup\{1\}\cup(3,\infty)$; range $(-\infty,-2)\cup\{2\}\cup(5,\infty)$.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`The answer key for this practice problem writes the range as $(-\infty,-2)\cup[2]\cup(4,\infty)$. That is a typo: the third piece is $x+2$ for $x>3$, so its outputs start above $5$, not $4$. The unit test key shows $(5,\infty)$.`,
        },
        {
          type: "try",
          prompt: r`Let $f(x)=\begin{cases}-x,&x<0\\x+1,&x\ge0\end{cases}$. Find $f(-1)$, $f(0)$, $f(3)$, then the domain and range.`,
          hint: r`Piece 1 on $x<0$ gives positive numbers that never reach $0$. Piece 2 starts at $f(0)=1$.`,
          answer: r`$f(-1)=-(-1)=1$; $f(0)=0+1=1$; $f(3)=3+1=4$. Domain: $(-\infty,\infty)$ (the pieces cover all numbers). Range: piece 1 gives $(0,\infty)$, piece 2 gives $[1,\infty)$. Together, $(0,\infty)$.`,
        },
      ],
    },
    {
      id: "modeling",
      title: "Modeling with piecewise functions",
      blocks: [
        {
          type: "text",
          text: r`Many real situations switch rules at a limit: overtime pay, shipping tiers, a price that drops for larger orders. Write one piece for each situation and set the boundary with $\le$ or $<$ using the exact wording.`,
        },
        {
          type: "table",
          headers: ["Wording", "Condition"],
          rows: [
            ["up to and including 40 hours", r`$h\le40$`],
            ["more than 40 hours", r`$h>40$`],
            ["under 5 pounds", r`$w<5$`],
            ["5 pounds or more", r`$w\ge5$`],
          ],
          caption: r`"Up to" with "including" means $\le$. "More than" and "under" mean $>$ and $<$.`,
        },
        {
          type: "equation",
          name: "Time-and-a-half overtime pay",
          latex: r`P(h)=\begin{cases}rh,&0\le h\le40\\40r+1.5r\,(h-40),&h>40\end{cases}`,
          inWords: r`Pay for $h$ hours is the hourly rate times $h$ if you worked 40 hours or fewer. Past 40 hours, it is 40 hours at the regular rate plus one and a half times the rate for each hour beyond 40.`,
          symbols: [
            { symbol: "P(h)", meaning: "The total pay in dollars for working $h$ hours." },
            { symbol: "h", meaning: "Hours worked." },
            { symbol: "r", meaning: r`The regular pay per hour in dollars.` },
            { symbol: "1.5", meaning: r`Time-and-a-half means the overtime rate is $1.5$ times the regular rate.` },
            { symbol: "h-40", meaning: r`The number of hours beyond 40, which are the overtime hours.` },
            { symbol: "40r", meaning: r`Pay for the first 40 hours: $40$ times $r$.` },
          ],
          use: r`Use it when pay changes rule after 40 hours. Condition: $r$ is the regular rate in dollars per hour and $h\ge0$.`,
          example: r`With $r=12$ and $h=46$: $40(12)+1.5(12)(46-40)=480+18(6)=480+108=588$ dollars.`,
        },
        {
          type: "example",
          title: "Overtime pay",
          problem: r`A worker earns \$12 per hour for up to 40 hours and \$18 per hour for every hour beyond 40. Write $P(h)$. Find $P(46)$ and the number of hours that give \$750.`,
          steps: [
            { text: r`Up to 40 hours, pay is the rate times the hours. Include $40$ because the wording says "up to 40".`, math: r`P(h)=12h,\quad 0\le h\le40` },
            { text: r`Beyond 40 hours the first 40 hours earn $12\times40=480$. Each extra hour is $h-40$ hours at \$18. Multiply out $18(h-40)=18h-720$, then combine $480-720=-240$.`, math: r`P(h)=480+18(h-40)=18h-240,\quad h>40` },
            { text: r`Check that the pieces agree at $h=40$ so there is no jump in pay: $12(40)=480$ and $18(40)-240=720-240=480$.`, math: r`480=480` },
            { text: r`$P(46)$: $46>40$, so use piece 2. Multiply $18\times46=828$, then subtract $240$.`, math: r`P(46)=18(46)-240=828-240=588` },
            { text: r`Find $h$ when $P=750$. The first 40 hours give only $480$, which is less than $750$, so the hours must be over 40. Solve piece 2: add $240$ to both sides, then divide both sides by $18$.`, math: r`18h-240=750\;\Rightarrow\;18h=990\;\Rightarrow\;h=55` },
            { text: r`Check: $55>40$, and $18(55)-240=990-240=750$.`, math: r`750=750` },
          ],
          answer: r`$P(46)=\$588$, and \$750 is earned at $55$ hours.`,
        },
        {
          type: "text",
          text: r`**Step functions.** When every piece is a constant, the graph looks like stairs. Shipping is a good example: the price depends only on which weight tier the package falls into. Each tier boundary has one open end and one closed end.`,
        },
        {
          type: "try",
          prompt: r`Shipping costs \$5 for a package of weight $w$ with $0<w\le1$ pound, \$8 for $1<w\le2$, and \$11 for $2<w\le3$. Find the cost of packages weighing $1$, $1.5$, $2$ and $2.01$ pounds, and the domain and range.`,
          hint: r`For each weight, find the piece whose condition is true. Use the symbol, not the size of the number.`,
          answer: r`$w=1$: $\$5$ (because $\le1$). $w=1.5$: $\$8$. $w=2$: $\$8$ (because $\le2$). $w=2.01$: $\$11$. Domain $(0,3]$. Range $\{5,8,11\}$ (just three values).`,
        },
        {
          type: "try",
          prompt: r`Use the time-and-a-half equation with $r=10$. How much is earned in 50 hours?`,
          hint: r`$50>40$, so use the second line. The overtime hours are $50-40$.`,
          answer: r`$40(10)+1.5(10)(50-40)=400+15(10)=400+150=\$550$.`,
        },
      ],
    },
    {
      id: "mistakes-and-tests",
      title: "Common mistakes and how this shows up on tests",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "How to fix it"],
          rows: [
            ["Using the wrong piece at a boundary", r`Only a piece with $\le$ or $\ge$ at that number includes it.`, "Read the symbol on every piece before you plug in."],
            ["Saying the domain is all real numbers when there is a gap", "No piece covers the gap, so the function has no output there.", r`Write the interval of every piece and leave out uncovered numbers.`],
            ["Taking the range from one piece only", "The range is every output of every piece.", r`Find each piece's outputs, then join them with $\cup$.`],
            ["Counting overlapping outputs twice", "Different inputs may share an output; each value is in the range once.", "Merge overlapping intervals."],
            ["Drawing each rule fully", "A rule is allowed only on its own domain.", "Cut and paste: delete what is outside each domain."],
            ["Closed circles on both pieces at a jump", "One input can have only one output.", r`The piece whose inequality includes the number gets the closed circle.`],
            ["Writing a single value as $[2]$", "Brackets are for stretches.", r`Write $\{2\}$ or $[2,2]$.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Prompts like "a(x) = -3" in the practice sheets are meant to say evaluate $a(-3)$ (the key treats them that way). As written, "$a(x)=-3$" would mean "find $x$ so that the output is $-3$". Write the input explicitly: $a(-3)$ or "$x=-3$".`,
        },
        {
          type: "list",
          items: [
            "**On Mr. Gloade's tests:** evaluate piecewise functions (including at boundaries and gap points), and graph piecewise functions with domain and range, including gaps. Show the open and closed circles.",
            "**Homework 9:** evaluate three functions and graph four, each with domain and range in interval notation.",
            "**On the EOC:** expect a piecewise rule given as a table or graph, asking for a value, a domain or range, or a model of a real situation.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to remember", "Example"],
    rows: [
      [r`**Piecewise function**`, "Several rules, each used only on its own domain; domains do not overlap.", r`$2x+1$ if $x<1$; $-x+6$ if $x\ge1$`],
      [r`**Evaluate**`, r`Find which condition is true for the input, then use that piece only. None true means not defined.`, r`$f(1)=-1+6=5$`],
      [r`**Boundary symbols**`, r`$\le,\ge$: closed circle, bracket, included. $<,>$: open circle, parenthesis, not included.`, r`$[-4,1)$`],
      [r`**Graph**`, "Table of values for each piece, plot ends with correct circles, draw only on the domain.", r`Open $(1,3)$, closed $(1,5)$`],
      [r`**Domain**`, r`Join the intervals of all pieces; leave out gaps.`, r`$(-\infty,-2)\cup(-2,\infty)$`],
      [r`**Range**`, r`Find each piece's outputs, join them, and count overlaps once.`, r`$[-7,3)\cup[0,5]=[-7,5]$`],
      [r`**Modeling**`, r`One piece per situation; boundary from the wording; check agreement at the boundary.`, r`$P(h)=12h$ up to 40; $18h-240$ after`],
      [r`**Step function**`, "All pieces are constants; graph looks like stairs.", r`Shipping tiers \$5, \$8, \$11`],
    ],
    caption: "Check every boundary twice: once for which piece owns it, once for the circle.",
  },
  practice: [
    "u1.piecewise-eval.evaluate",
    "u1.piecewise-eval.word-problem",
    "u1.piecewise-eval.from-graph",
    "u1.piecewise-graph.domain-range",
    "u1.piecewise-graph.read-rule",
  ],
};
