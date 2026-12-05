import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u1-d7-abs-value-equations-graphs",
  unitId: "u1",
  title: "Absolute Value Equations and Graphs",
  subtitle: "Distance from zero, the V-shaped graph, and equations with two answers.",
  bigIdea:
    "The **absolute value** of a number is how far it is from 0, so it is never negative. Its graph is a V whose corner you can move, flip and stretch with the numbers in $f(x)=a|x-h|+k$. Because two different numbers can be the same distance from 0, an absolute value equation usually splits into two cases, and you must check the answers.",
  before: ["f-signed-arithmetic", "f-solving-equations", "f-coordinate-plane", "f-functions", "u1-d4-transformations"],
  videos: [
    {
      youtubeId: "_cHbhzQVd7Y",
      title: "How To Solve Absolute Value Equations, Basic Introduction, Algebra",
      seconds: 261,
      why: "A short, basic introduction to solving absolute value equations. Watch it with **The method: isolate, split, solve, check**.",
    },
    {
      youtubeId: "ld4UD98yHio",
      title: "How To Graph Absolute Value Functions - Domain & Range",
      seconds: 654,
      why: "How to graph absolute value functions and state their domain and range. Goes with **The graph of a|x - h| + k** and **Domain and range**.",
    },
    {
      youtubeId: "zZMHbnswvbw",
      title: "Extraneous Solutions of Absolute Value Equations",
      seconds: 684,
      why: "Extraneous solutions in absolute value equations, the answers that fail the check. Goes with **A variable on the right side: extraneous solutions**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What absolute value is and why you care",
      blocks: [
        {
          type: "text",
          text: "Some questions only care about **how far** something is, not which direction. How far is a bus stop from your house? It is 5 blocks whether the stop is 5 blocks east or 5 blocks west. Absolute value is the math for that idea.",
        },
        {
          type: "term",
          term: "Number line",
          meaning: "A straight line with numbers placed in order, 0 in the middle, positive numbers to the right and negative numbers to the left.",
          example: "-3 sits 3 steps left of 0. 3 sits 3 steps right of 0.",
        },
        {
          type: "term",
          term: "Absolute value",
          meaning: "The distance from a number to 0 on the number line. It is written with two vertical bars, $|x|$, and read \"the absolute value of $x$\". A distance is never negative, so an absolute value is never negative.",
          example: "$|5|=5$ and $|-5|=5$, because both 5 and -5 are 5 steps from 0. Also $|0|=0$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "number-line",
              min: -6,
              max: 6,
              parts: [
                { lo: -5, hi: -5, loClosed: true, hiClosed: true },
                { lo: 5, hi: 5, loClosed: true, hiClosed: true },
              ],
              caption: "-5 and 5 are both 5 steps from 0, so $|-5|=5$ and $|5|=5$.",
            },
          },
        },
        {
          type: "list",
          items: [
            "If a number is **positive or zero**, its absolute value is the number itself: $|7|=7$.",
            "If a number is **negative**, its absolute value is the number with the sign flipped: $|-7|=7$.",
            "The bars work like parentheses: do the arithmetic **inside** first, then take the absolute value. So $|3-8|=|-5|=5$.",
          ],
        },
        {
          type: "equation",
          name: "Definition of absolute value",
          latex: "|x|=\\begin{cases} x & \\text{if } x\\ge 0\\\\ -x & \\text{if } x<0 \\end{cases}",
          inWords: "The absolute value of $x$ equals $x$ when $x$ is zero or positive, and equals negative $x$ when $x$ is negative.",
          symbols: [
            { symbol: "|x|", meaning: "the absolute value of $x$: its distance from 0. The two vertical bars are the absolute value notation." },
            { symbol: "x", meaning: "any number. It is a letter standing for a number that can change." },
            { symbol: "-x", meaning: "the opposite of $x$ (the same number with its sign flipped). When $x$ is negative, $-x$ is positive." },
            { symbol: "\\ge", meaning: "\"is greater than or equal to\"" },
            { symbol: "<", meaning: "\"is less than\"" },
            { symbol: "\\{", meaning: "the big left brace groups two rules, one for each situation. Use the row whose condition is true." },
          ],
          use: "Use it to evaluate an absolute value, or to see why the graph has a corner: the rule changes at $x=0$.",
          example: "For $x=-4$: $x<0$, so $|-4|=-(-4)=4$. For $x=6$: $x\\ge0$, so $|6|=6$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "$-x$ is not always negative. If $x=-4$, then $-x=-(-4)=4$. The minus sign means \"the opposite of\", so the opposite of a negative number is positive. That is why $|x|$ is never negative.",
        },
      ],
    },
    {
      id: "graph-picture",
      title: "The graph of a|x - h| + k",
      blocks: [
        {
          type: "text",
          text: "Start with a picture. A **function** is a rule that gives exactly one output for each input. The rule $f(x)=|x|$ takes a number and returns its distance from 0. To draw it, make a table of inputs ($x$) and outputs ($f(x)$), then plot each pair as a point on the **coordinate plane** (the grid with a horizontal $x$-axis and a vertical $y$-axis).",
        },
        {
          type: "table",
          headers: ["$x$", "$f(x)=\\lvert x\\rvert$", "Point $(x,y)$"],
          rows: [
            ["-2", "$\\lvert -2\\rvert=2$", "$(-2,2)$"],
            ["-1", "$\\lvert -1\\rvert=1$", "$(-1,1)$"],
            ["0", "$\\lvert 0\\rvert=0$", "$(0,0)$"],
            ["1", "$\\lvert 1\\rvert=1$", "$(1,1)$"],
            ["2", "$\\lvert 2\\rvert=2$", "$(2,2)$"],
          ],
          caption: "The parent table. Outputs fall to 0 and then rise again, which makes a V.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-4, 4],
              y: [-1, 5],
              curves: [{ kind: "fn", expr: "abs(x)", tone: "accent" }],
              points: [
                { x: 0, y: 0, label: "vertex (0, 0)", tone: "success" },
                { x: -2, y: 2 },
                { x: 2, y: 2 },
              ],
              caption: "$y=|x|$, the **parent** graph. Two straight arms meet at a corner at the origin.",
            },
          },
        },
        {
          type: "term",
          term: "Parent function",
          meaning: "The simplest function of a family. Every other absolute value function is the parent $|x|$ moved, flipped or stretched.",
          example: "$f(x)=|x|$ is the parent of $f(x)=-2|x+1|+4$.",
        },
        {
          type: "term",
          term: "Vertex",
          meaning: "The corner point of the V. It is the lowest point if the V opens up and the highest point if it opens down.",
          example: "The vertex of $|x|$ is $(0,0)$.",
        },
        {
          type: "term",
          term: "Slope",
          meaning: "How steep a line is: how far it goes up (or down) for each 1 step to the right. A slope of 3 means up 3 for every 1 right.",
        },
        {
          type: "text",
          text: "On the right of the vertex, the arm of $|x|$ has slope $1$ (up 1 for each 1 right). On the left, the arm has slope $-1$ (it goes up as you move left). The two arms are mirror images across the vertical line through the vertex.",
        },
      ],
      subsections: [
        {
          id: "vertex-form",
          title: "Vertex form: what each number does",
          blocks: [
            {
              type: "equation",
              name: "Absolute value function in vertex form",
              formulaId: "u1.abs-vertex-form",
              latex: "f(x)=a|x-h|+k",
              inWords: "The output equals $a$ times the absolute value of ($x$ minus $h$), plus $k$.",
              symbols: [
                { symbol: "f(x)", meaning: "function notation, read \"$f$ of $x$\". It is the output (the $y$-value) when the input is $x$. It does not mean $f$ times $x$." },
                { symbol: "x", meaning: "the input number" },
                { symbol: "|\\ \\ |", meaning: "absolute value bars: distance from 0 of whatever is between them" },
                { symbol: "h", meaning: "the horizontal shift. The vertex is at $x=h$. Because the form has $x-h$, a plus sign inside means a negative $h$." },
                { symbol: "k", meaning: "the vertical shift. The vertex is at $y=k$. A plus sign outside means up, a minus sign means down." },
                { symbol: "(h,k)", meaning: "the vertex, written as an ordered pair (x-coordinate, then y-coordinate)" },
                { symbol: "a", meaning: "the stretch factor. Its sign decides the direction (positive opens up, negative opens down). Its size decides the width. $a$ is the slope of the right arm; the left arm has slope $-a$. It cannot be 0." },
              ],
              use: "Use it to graph an absolute value function, to read off the vertex, direction and width, and to write the function from a vertex and one more point. Condition: $a\\ne0$.",
              example: "For $f(x)=-2|x+1|+4$: write $x+1=x-(-1)$, so $h=-1$, $k=4$, $a=-2$. The vertex is $(-1,4)$.",
            },
            {
              type: "table",
              headers: ["Part of the formula", "What it does", "Example"],
              rows: [
                ["$h$ in $\\lvert x-h\\rvert$", "Moves the V **sideways**, opposite to the sign you see", "$\\lvert x-3\\rvert$ moves right 3. $\\lvert x+3\\rvert$ moves left 3."],
                ["$k$ added outside", "Moves the V **up or down**, matching the sign", "$+5$ moves up 5. $-6$ moves down 6."],
                ["$a>0$", "Opens **up**; the vertex is the lowest point (a **minimum**)", "$2\\lvert x\\rvert$"],
                ["$a<0$", "Opens **down**; the vertex is the highest point (a **maximum**)", "$-\\lvert x\\rvert+5$"],
                ["$\\lvert a\\rvert>1$", "**Narrower** than $\\lvert x\\rvert$ (steeper arms)", "$3\\lvert x\\rvert$"],
                ["$0<\\lvert a\\rvert<1$", "**Wider** than $\\lvert x\\rvert$ (flatter arms)", "$\\tfrac34\\lvert x\\rvert$"],
                ["$\\lvert a\\rvert=1$", "**Same width** as $\\lvert x\\rvert$", "$-\\lvert x\\rvert$"],
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "Why is the horizontal shift opposite? The vertex of $|x-h|$ is where the inside equals 0, because that is where the distance is smallest. $x-h=0$ gives $x=h$. For $|x+1|$, $x+1=0$ gives $x=-1$, so the vertex moves **left** to $-1$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why does $|a|$ control the width? The right arm has slope $a$. A bigger slope climbs faster, so the V is steeper and squeezed toward the middle (narrower). A slope between 0 and 1 climbs slowly, so the V is spread out (wider). A negative $a$ only flips the V upside down; it does not change how steep the arms are.",
            },
            {
              type: "visual",
              visual: {
                kind: "transformation-explorer",
                props: { parent: "abs" },
                caption: "Move $a$, $h$ and $k$ and watch the vertex, the direction and the width change.",
              },
            },
          ],
        },
        {
          id: "how-to-graph",
          title: "How to graph it",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Read $h$, $k$ and $a$. Plot the **vertex** $(h,k)$.",
                "Go **1 to the right** of the vertex and move **$a$ units up** (down if $a$ is negative). Plot that point. Right arm slope is $a$, which is rise over run: $a/1$.",
                "Mirror it: go **1 to the left** of the vertex and move the same vertical amount. Plot that point.",
                "Draw a straight arm from the vertex through each point and extend it with arrows.",
              ],
            },
            {
              type: "text",
              text: "The mirror step works because both arms rise by the same amount for each 1 step away from the vertex. The distance from $h$ is what matters, not the direction.",
            },
          ],
        },
      ],
    },
    {
      id: "features",
      title: "Reading a graph: vertex, direction, width, domain and range",
      blocks: [
        {
          type: "term",
          term: "Domain",
          meaning: "The set of all input ($x$) values the function accepts.",
        },
        {
          type: "term",
          term: "Range",
          meaning: "The set of all output ($y$) values the function produces.",
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: "A short way to write a stretch of the number line. A square bracket $[$ or $]$ means the end number is included. A round bracket $($ or $)$ means it is not. $\\infty$ (infinity) is not a number; it means \"goes on forever\", so it always gets a round bracket.",
          example: "$[4,\\infty)$ means all numbers from 4 upward, including 4. $(-\\infty,4]$ means all numbers up to and including 4.",
        },
        {
          type: "list",
          items: [
            "**Domain:** you can put any number inside the bars, so the domain is all real numbers, $(-\\infty,\\infty)$.",
            "**Range, opens up** ($a>0$): outputs start at the vertex height and go up, so the range is $[k,\\infty)$.",
            "**Range, opens down** ($a<0$): outputs go up to the vertex height and no higher, so the range is $(-\\infty,k]$.",
          ],
        },
        {
          type: "example",
          title: "Features of three functions",
          problem: "For each function, give the vertex, which way it opens, whether it is a maximum or minimum, how its width compares with $|x|$, and the range: (a) $f(x)=-|x+1|$, (b) $f(x)=-|x|+5$, (c) $f(x)=\\tfrac34|p+3|-6$ (here the input letter is $p$).",
          steps: [
            { text: "(a) Rewrite $x+1$ as $x-(-1)$. So $h=-1$, $k=0$, $a=-1$. The vertex is $(h,k)$.", math: "\\text{vertex }(-1,0)" },
            { text: "(a) $a=-1$ is negative, so it opens down and the vertex is a maximum. $|a|=1$, so the width is the same as $|x|$. The range is everything up to $k=0$.", math: "(-\\infty,0]" },
            { text: "(b) Here $h=0$ (nothing is subtracted inside), $k=5$, $a=-1$. The vertex is $(0,5)$. It opens down (a maximum), same width, range up to 5.", math: "\\text{vertex }(0,5),\\quad (-\\infty,5]" },
            { text: "(c) Rewrite $p+3=p-(-3)$. So $h=-3$, $k=-6$, $a=\\tfrac34$. The vertex is $(-3,-6)$.", math: "\\text{vertex }(-3,-6)" },
            { text: "(c) $a=\\tfrac34>0$, so it opens up and the vertex is a minimum. $0<\\tfrac34<1$, so it is **wider** than $|x|$. The range starts at $k=-6$.", math: "[-6,\\infty)" },
          ],
          answer: "(a) vertex $(-1,0)$, opens down, same width, range $(-\\infty,0]$. (b) vertex $(0,5)$, opens down, same width, range $(-\\infty,5]$. (c) vertex $(-3,-6)$, opens up, wider, range $[-6,\\infty)$. All three have domain $(-\\infty,\\infty)$.",
        },
        {
          type: "example",
          title: "Graph and read $f(x)=-2|x+1|+4$",
          problem: "Graph $f(x)=-2|x+1|+4$. Give the vertex, direction, width, range, and where it crosses the axes.",
          steps: [
            { text: "Rewrite $x+1$ as $x-(-1)$ to read the numbers: $h=-1$, $k=4$, $a=-2$. The vertex is $(h,k)$.", math: "\\text{vertex }(-1,4)" },
            { text: "$a=-2<0$, so it opens down and the vertex is a maximum. $|a|=2>1$, so it is narrower than $|x|$. The range goes from the maximum downward.", math: "(-\\infty,4]" },
            { text: "Go 1 right of the vertex and down 2 (because $a=-2$): the point $(0,2)$. Check it by plugging in $x=0$.", math: "f(0)=-2|0+1|+4=-2(1)+4=2" },
            { text: "Mirror: go 1 left of the vertex and down 2: the point $(-2,2)$. Check.", math: "f(-2)=-2|-2+1|+4=-2(1)+4=2" },
            { text: "The $x$-intercepts are where $f(x)=0$. Subtract 4, then divide by $-2$ to isolate the absolute value.", math: "-2|x+1|=-4\\;\\Rightarrow\\;|x+1|=2" },
            { text: "The inside is 2 away from 0 in either direction, so it is 2 or -2. Solve each.", math: "x+1=2\\Rightarrow x=1\\qquad x+1=-2\\Rightarrow x=-3" },
          ],
          answer: "Vertex $(-1,4)$, opens down, narrower, range $(-\\infty,4]$, $x$-intercepts $(-3,0)$ and $(1,0)$, $y$-intercept $(0,2)$.",
        },
        {
          type: "term",
          term: "Intercept",
          meaning: "A point where the graph crosses an axis. The $x$-intercept is where it crosses the horizontal axis (output $y=0$). The $y$-intercept is where it crosses the vertical axis (input $x=0$).",
          example: "If a graph passes through $(3,0)$, then $(3,0)$ is an $x$-intercept.",
        },
        {
          type: "example",
          title: "Graph $f(x)=2|x+1|-1$ and $f(x)=-|x+3|+5$",
          problem: "Find the vertex and two more points for each, then say which way each opens.",
          steps: [
            { text: "(a) Rewrite $x+1$ as $x-(-1)$. So $h=-1$, $k=-1$, $a=2$. Plot the vertex.", math: "\\text{vertex }(-1,-1)" },
            { text: "(a) $a=2>0$, so it opens up. Go 1 right and up 2, then 1 left and up 2.", math: "(0,1)\\quad\\text{and}\\quad(-2,1)" },
            { text: "(a) Check one point: plug in $x=0$.", math: "f(0)=2|0+1|-1=2-1=1\\;\\checkmark" },
            { text: "(b) Rewrite $x+3$ as $x-(-3)$. So $h=-3$, $k=5$, $a=-1$. Plot the vertex.", math: "\\text{vertex }(-3,5)" },
            { text: "(b) $a=-1<0$, so it opens down. Go 1 right and down 1, then 1 left and down 1.", math: "(-2,4)\\quad\\text{and}\\quad(-4,4)" },
            { text: "(b) Check one point: plug in $x=-2$.", math: "f(-2)=-|-2+3|+5=-1+5=4\\;\\checkmark" },
          ],
          answer: "(a) vertex $(-1,-1)$, opens up, through $(0,1)$ and $(-2,1)$. (b) vertex $(-3,5)$, opens down, through $(-2,4)$ and $(-4,4)$.",
        },
        {
          type: "visual",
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
              caption: "$y=-2|x+1|+4$: opens down, narrower than $|x|$, range $(-\\infty,4]$.",
            },
          },
        },
        {
          type: "try",
          prompt: "For $f(x)=\\tfrac12|x-3|+1$, give the vertex, direction, width compared with $|x|$, and range.",
          answer: "Vertex $(3,1)$. $a=\\tfrac12>0$, so it opens up (minimum). $0<\\tfrac12<1$, so it is wider. Range $[1,\\infty)$.",
          hint: "Read $h$ from $x-h$ and $k$ from the number added at the end.",
        },
      ],
    },
    {
      id: "write-function",
      title: "Writing the function from a graph, a table or a context",
      blocks: [
        {
          type: "text",
          text: "Going backward means finding $h$, $k$ and $a$ from information. Find the vertex first, because it gives $h$ and $k$. Then use one other point to find $a$.",
        },
        {
          type: "equation",
          name: "Finding $a$ from the vertex and one more point",
          latex: "a=\\dfrac{y-k}{|x-h|}",
          inWords: "$a$ equals the output minus $k$, divided by the absolute value of (the input minus $h$).",
          symbols: [
            { symbol: "a", meaning: "the stretch factor you want" },
            { symbol: "(x,y)", meaning: "any point on the graph other than the vertex" },
            { symbol: "(h,k)", meaning: "the vertex" },
            { symbol: "y-k", meaning: "how far the point is above (or below) the vertex height" },
            { symbol: "|x-h|", meaning: "how far the point is horizontally from the vertex. It is positive, so the sign of $a$ comes from $y-k$." },
          ],
          use: "This is $y=a|x-h|+k$ solved for $a$: subtract $k$ from both sides, then divide both sides by $|x-h|$. Condition: $x\\ne h$ (the point is not the vertex, or you would divide by 0).",
          example: "Vertex $(2,-1)$ and point $(4,5)$: $a=\\dfrac{5-(-1)}{|4-2|}=\\dfrac{6}{2}=3$.",
        },
        {
          type: "example",
          title: "Write the equation from a vertex and a point",
          problem: "An absolute value graph has vertex $(2,-1)$ and passes through $(4,5)$. Write $f(x)$ and state its range.",
          steps: [
            { text: "Start with vertex form and put in the vertex: $h=2$, $k=-1$. The number $a$ is still unknown.", math: "f(x)=a|x-2|-1" },
            { text: "The point $(4,5)$ is on the graph, so $x=4$ and $f(x)=5$ must make the equation true. Substitute.", math: "5=a|4-2|-1" },
            { text: "Simplify inside the bars: $4-2=2$, and $|2|=2$.", math: "5=2a-1" },
            { text: "Add 1 to both sides to undo the $-1$.", math: "6=2a" },
            { text: "Divide both sides by 2 to get $a$ alone.", math: "a=3" },
            { text: "Check with the mirror point. $(0,5)$ is as far left of $x=2$ as $(4,5)$ is right, so it should also be on the graph.", math: "f(0)=3|0-2|-1=3(2)-1=5\\;\\checkmark" },
          ],
          answer: "$f(x)=3|x-2|-1$. $a=3>0$, so it opens up and the range is $[-1,\\infty)$.",
        },
        {
          type: "example",
          title: "Write the function from a table",
          problem: "A table gives $f(-4)=9$, $f(-3)=7$, $f(-2)=5$, $f(-1)=7$, $f(0)=9$, $f(1)=11$. Write $f(x)$.",
          steps: [
            { text: "Find where the outputs stop falling and start rising. They fall 9, 7, 5 and then rise 7, 9, 11. The turning point is $x=-2$, $y=5$, so the vertex is $(-2,5)$.", math: "h=-2,\\quad k=5" },
            { text: "Put the vertex in vertex form.", math: "f(x)=a|x-(-2)|+5=a|x+2|+5" },
            { text: "Use one other point, $(0,9)$. Substitute $x=0$ and $f(x)=9$.", math: "9=a|0+2|+5=2a+5" },
            { text: "Subtract 5 from both sides, then divide by 2.", math: "4=2a\\;\\Rightarrow\\;a=2" },
            { text: "Check with a point on the left arm, $(-4,9)$.", math: "f(-4)=2|-4+2|+5=2(2)+5=9\\;\\checkmark" },
          ],
          answer: "$f(x)=2|x+2|+5$",
        },
        {
          type: "example",
          title: "Read a model in context",
          problem: "A boat store's sales in month $m$ ($m=1$ is January) are modeled by $B(m)=-15|m-5|+120$ boats. When are sales highest, and in which months are there exactly 60 sales?",
          steps: [
            { text: "Read the vertex. $h=5$, $k=120$. Because $a=-15<0$, the vertex is a maximum, so the peak is in month 5 (May) with 120 boats.", math: "\\text{vertex }(5,120)" },
            { text: "For 60 sales, set $B(m)=60$.", math: "-15|m-5|+120=60" },
            { text: "Subtract 120 from both sides to start isolating the absolute value.", math: "-15|m-5|=-60" },
            { text: "Divide both sides by $-15$ to finish isolating it.", math: "|m-5|=4" },
            { text: "The inside is 4 away from 0 in either direction: it is 4 or -4. Solve each.", math: "m-5=4\\Rightarrow m=9\\qquad m-5=-4\\Rightarrow m=1" },
            { text: "Both are valid months. Month 1 is January and month 9 is September.", math: "m=1,\\;9" },
          ],
          answer: "Sales peak in May at 120 boats. There are 60 sales in January and September.",
        },
        {
          type: "try",
          prompt: "An absolute value graph has vertex $(-1,3)$ and passes through $(2,-6)$. Write $f(x)$.",
          answer: "$f(x)=-3|x+1|+3$. Check: $a=\\dfrac{-6-3}{|2-(-1)|}=\\dfrac{-9}{3}=-3$.",
          hint: "Start with $f(x)=a|x+1|+3$ and substitute $x=2$, $f(x)=-6$.",
        },
      ],
    },
    {
      id: "equations",
      title: "Solving absolute value equations",
      blocks: [
        {
          type: "term",
          term: "Equation",
          meaning: "Two expressions with an equals sign between them. To **solve** it means to find the values of the letter that make it true.",
        },
        {
          type: "text",
          text: "Think of $|x|=5$. Which numbers are 5 steps from 0? Both $5$ and $-5$. So there are **two answers**. Now think of $|x|=-3$. No number is -3 steps from 0, because a distance is never negative. So there is **no solution**.",
        },
        {
          type: "equation",
          name: "Absolute value equation",
          formulaId: "u1.abs-equation",
          latex: "|A|=b\\iff A=b\\ \\text{ or }\\ A=-b\\qquad(b\\ge0)",
          inWords: "The absolute value of $A$ equals $b$ exactly when $A$ equals $b$ or $A$ equals negative $b$, as long as $b$ is zero or positive.",
          symbols: [
            { symbol: "A", meaning: "any expression inside the bars, such as $x+3$ or $2x-1$" },
            { symbol: "b", meaning: "what the isolated absolute value equals. It must be 0 or more for any solution to exist." },
            { symbol: "\\iff", meaning: "\"if and only if\": the statements on each side are true in exactly the same situations, so you can replace one with the other" },
            { symbol: "-b", meaning: "the opposite of $b$. $A$ can sit $b$ steps on either side of 0." },
            { symbol: "\\ge", meaning: "\"is greater than or equal to\"" },
          ],
          use: "Use it once the absolute value is **alone** on one side. If $b<0$ there is no solution. If $b=0$ there is one case: $A=0$. If $b$ contains $x$, check every answer in the original equation.",
          example: "$|x+3|=5$: $x+3=5$ gives $x=2$, and $x+3=-5$ gives $x=-8$. Check: $|2+3|=5$ and $|-8+3|=|-5|=5$.",
        },
        {
          type: "visual",
          visual: {
            kind: "abs-value-explorer",
            props: { mode: "equation" },
            caption: "The solutions are the $x$-values where the V crosses the horizontal line.",
          },
        },
      ],
      subsections: [
        {
          id: "method",
          title: "The method: isolate, split, solve, check",
          blocks: [
            {
              type: "term",
              term: "Isolate",
              meaning: "Get one piece alone on one side of the equals sign by undoing everything around it, using the opposite operations.",
              example: "In $3|x|+4=19$, subtract 4 and divide by 3 to isolate $|x|$.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                "**Isolate** the absolute value: undo adding or subtracting first, then undo multiplying or dividing.",
                "Set the inside **equal to the right side**.",
                "Set the inside **equal to the negative of the right side**.",
                "**Solve** both equations.",
                "**Check** each answer in the **original** equation. Cross out any that fail. Such a failed answer is called **extraneous** (defined in the last section of this page).",
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "Why isolate first? The two-case rule comes from \"a number $A$ with distance $b$ from 0\". That statement only fits when the bars hold the whole left side. In $3|2x-1|+4=19$, the quantity 5 is not the distance of $2x-1$ from 0 until you strip off the 3 and the 4.",
            },
            {
              type: "example",
              title: "Isolate, split and check",
              problem: "Solve $3|2x-1|+4=19$.",
              steps: [
                { text: "Subtract 4 from both sides to undo the \"+4\". The absolute value must be alone, and the 4 is added outside the bars.", math: "3|2x-1|=15" },
                { text: "Divide both sides by 3 to undo the multiplication.", math: "|2x-1|=5" },
                { text: "Split: the inside is 5 or -5, because both are 5 away from 0.", math: "2x-1=5\\quad\\text{or}\\quad2x-1=-5" },
                { text: "Solve the first: add 1 to both sides, then divide by 2.", math: "2x=6\\;\\Rightarrow\\;x=3" },
                { text: "Solve the second: add 1 to both sides, then divide by 2.", math: "2x=-4\\;\\Rightarrow\\;x=-2" },
                { text: "Check both in the original equation. For $x=3$: $2(3)-1=5$. For $x=-2$: $2(-2)-1=-5$.", math: "3|5|+4=19\\;\\checkmark\\qquad3|-5|+4=3(5)+4=19\\;\\checkmark" },
              ],
              answer: "$x=3$ or $x=-2$",
            },
            {
              type: "example",
              title: "No solution",
              problem: "Solve $2|x-1|+7=3$.",
              steps: [
                { text: "Subtract 7 from both sides to start isolating the absolute value.", math: "2|x-1|=-4" },
                { text: "Divide both sides by 2.", math: "|x-1|=-2" },
                { text: "An absolute value is a distance and cannot be negative, so nothing makes this true. Stop; there are no cases to split." },
              ],
              answer: "No solution. (Never write $x-1=2$ or $x-1=-2$ here; they do not satisfy the original.)",
            },
            {
              type: "example",
              title: "A fraction inside, and a constant minus an absolute value",
              problem: "Solve (a) $\\left|\\dfrac{x}{2}-1\\right|=3$ and (b) $10-|x+2|=4$.",
              steps: [
                { text: "(a) The absolute value is already alone. Split: the inside is 3 or -3.", math: "\\dfrac{x}{2}-1=3\\quad\\text{or}\\quad\\dfrac{x}{2}-1=-3" },
                { text: "(a) Add 1 to both sides, then multiply both sides by 2 to undo the division by 2.", math: "x=8\\quad\\text{or}\\quad x=-4" },
                { text: "(a) Check: $\\left|\\tfrac82-1\\right|=|3|=3$ and $\\left|\\tfrac{-4}{2}-1\\right|=|-3|=3$.", math: "3=3\\;\\checkmark" },
                { text: "(b) Subtract 10 from both sides. The absolute value is still negative: $-|x+2|$.", math: "-|x+2|=-6" },
                { text: "(b) Divide both sides by $-1$ to make the absolute value positive and alone.", math: "|x+2|=6" },
                { text: "(b) Split and solve: $x+2=6$ or $x+2=-6$.", math: "x=4\\quad\\text{or}\\quad x=-8" },
                { text: "(b) Check: $10-|4+2|=10-6=4$ and $10-|-8+2|=10-6=4$.", math: "4=4\\;\\checkmark" },
              ],
              answer: "(a) $x=8$ or $x=-4$. (b) $x=4$ or $x=-8$.",
            },
            {
              type: "text",
              text: "One special case: $|A|=0$. The only number at distance 0 is 0 itself, so $A=0$ and there is one answer. For example $|x-4|=0$ gives $x=4$.",
            },
          ],
        },
        {
          id: "two-abs",
          title: "An absolute value equal to another absolute value",
          blocks: [
            {
              type: "equation",
              name: "Two absolute values equal",
              latex: "|A|=|B|\\iff A=B\\ \\text{ or }\\ A=-B",
              inWords: "Two expressions have the same distance from 0 exactly when they are equal or they are opposites.",
              symbols: [
                { symbol: "A,\\ B", meaning: "two expressions, each inside its own absolute value bars" },
                { symbol: "-B", meaning: "the opposite of the whole expression $B$. Put $B$ in parentheses and negate all of it." },
                { symbol: "\\iff", meaning: "\"if and only if\"" },
              ],
              use: "Use it when each side is a single absolute value. Check both answers.",
              example: "$|x|=|3|$: $x=3$ or $x=-3$.",
            },
            {
              type: "example",
              title: "Two absolute values",
              problem: "Solve $|x-1|=|2x+3|$.",
              steps: [
                { text: "The two expressions are equal or opposites. First case: set them equal.", math: "x-1=2x+3" },
                { text: "Subtract $x$ from both sides, then subtract 3 from both sides.", math: "-4=x" },
                { text: "Second case: set the left equal to the **opposite of the whole right side**. Distribute the negative to both terms.", math: "x-1=-(2x+3)=-2x-3" },
                { text: "Add $2x$ to both sides, add 1 to both sides, then divide by 3.", math: "3x=-2\\;\\Rightarrow\\;x=-\\tfrac23" },
                { text: "Check $x=-4$: both sides are 5. Check $x=-\\tfrac23$: both sides are $\\tfrac53$.", math: "|-5|=5=|-8+3|\\qquad\\left|-\\tfrac53\\right|=\\tfrac53=\\left|-\\tfrac43+3\\right|=\\left|\\tfrac53\\right|" },
              ],
              answer: "$x=-4$ or $x=-\\tfrac23$",
            },
          ],
        },
      ],
    },
    {
      id: "extraneous",
      title: "A variable on the right side: extraneous solutions",
      blocks: [
        {
          type: "term",
          term: "Extraneous solution",
          meaning: "A value that comes out of correct algebra but does not make the original equation true. You find it by checking.",
        },
        {
          type: "text",
          text: "When the right side contains $x$, as in $|x+2|=3x-2$, the rule $|A|=b$ needs $b\\ge0$. But $b=3x-2$ is only known after you find $x$. So the algebra may hand you a value that makes the right side **negative**. Such a value fails.",
        },
        {
          type: "example",
          title: "An extraneous solution",
          problem: "Solve $|x+2|=3x-2$.",
          steps: [
            { text: "The absolute value is already alone. Case 1: inside equals the right side.", math: "x+2=3x-2" },
            { text: "Subtract $x$ from both sides and add 2 to both sides, then divide by 2.", math: "4=2x\\;\\Rightarrow\\;x=2" },
            { text: "Case 2: inside equals the opposite of the **whole** right side. Put the right side in parentheses and distribute the negative.", math: "x+2=-(3x-2)=-3x+2" },
            { text: "Add $3x$ to both sides and subtract 2 from both sides, then divide by 4.", math: "4x=0\\;\\Rightarrow\\;x=0" },
            { text: "Check $x=2$ in the original: left side $|2+2|=4$, right side $3(2)-2=4$.", math: "4=4\\;\\checkmark" },
            { text: "Check $x=0$: left side $|0+2|=2$, right side $3(0)-2=-2$. A distance cannot equal $-2$.", math: "2\\ne-2\\;\\Rightarrow\\;x=0\\text{ is extraneous}" },
          ],
          answer: "Only $x=2$. ($x=0$ is extraneous.)",
        },
        {
          type: "callout",
          tone: "tip",
          text: "A shortcut: $|x+2|=3x-2$ needs $3x-2\\ge0$, so $x\\ge\\tfrac23$. Any answer below $\\tfrac23$ is extraneous. Checking by plugging in is still the safest habit.",
        },
        {
          type: "try",
          prompt: "Solve $|x-1|=2x-5$.",
          answer: "$x=4$ only. Case 1: $x-1=2x-5$ gives $x=4$, and $|3|=3=2(4)-5$. Case 2: $x-1=-(2x-5)$ gives $3x=6$, $x=2$, but $|1|=1$ and $2(2)-5=-1$, so $x=2$ is extraneous.",
          hint: "Write the second case as $x-1=-(2x-5)$ and check both answers.",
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
            ["Splitting before isolating, e.g. $2x-1=\\pm15$ in $3|2x-1|+4=19$", "The cases only hold when the bars stand alone", "Subtract 4, divide by 3, then split"],
            ["Negating one term: $x+2=-3x-2$", "The negative applies to the whole right side", "Write $-(3x-2)$ and distribute"],
            ["Skipping the check when the right side has $x$", "One answer can make the right side negative", "Substitute every answer in the original"],
            ["Moving $|x+1|$ to the right", "$x+1=x-(-1)$, so $h=-1$ (left)", "Rewrite as $x-h$ first"],
            ["Saying negative $a$ makes the V narrower", "Width depends on $|a|$. The sign only flips the V.", "Compare $|a|$ with 1"],
            ["Writing $\\pm3$ (read \"plus or minus 3\", meaning 3 or -3) for $|x|=-3$", "A distance is never negative", "No solution"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "$a$ is the slope of the **right** arm only. The left arm has slope $-a$. Saying \"the slope of the graph is $a$\" is true only on the right side of the vertex.",
        },
      ],
    },
    {
      id: "on-tests",
      title: "How it shows up on Mr. Gloade's tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            "He starts with the **parent table** for $x=-2,\\dots,2$, then asks for the vertex, the opening direction, and narrower, wider or same compared with $|x|$.",
            "He gives the **five steps** for equations (isolate, set equal to the right side, set equal to its negative, solve, check) and marks extraneous answers with an X.",
            "He asks \"Can $|x|=-3$ happen?\" to test whether you know about **no solution**.",
            "Equation sets include a coefficient outside, a constant outside, a fraction inside, a constant minus an absolute value, and an absolute value equal to an $x$-expression where one answer fails.",
            "**Writing** the function from two graphs or a table, plus a **context model** where the vertex gives the month and maximum (the boat sales example gives May, 120).",
            "The same ideas appear on the EOC in graph, table and word-problem form. Always state domain and range with interval notation.",
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "Mr. Gloade's note says \"$a$ is the slope\". Precisely, the right arm has slope $a$ and the left arm has slope $-a$. Also, \"wider\" means $0<|a|<1$ and \"narrower\" means $|a|>1$; this works for negative $a$ too, because you compare $|a|$.",
        },
        {
          type: "try",
          prompt: "Solve $-3|x+2|+5=-4$.",
          answer: "$x=1$ or $x=-5$. Subtract 5: $-3|x+2|=-9$. Divide by $-3$: $|x+2|=3$. Then $x+2=3$ gives $1$ and $x+2=-3$ gives $-5$. Check: $-3|3|+5=-4$ and $-3|-3|+5=-4$.",
          hint: "Dividing by a negative number flips the sign of the right side. Then split.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      ["Absolute value", "Distance from 0, never negative. $\\lvert x\\rvert=x$ if $x\\ge0$, $-x$ if $x<0$.", "$\\lvert -7\\rvert=7$"],
      ["Vertex form", "$f(x)=a\\lvert x-h\\rvert+k$ has vertex $(h,k)$; $a$ is the right arm slope, $-a$ the left", "$-2\\lvert x+1\\rvert+4$: vertex $(-1,4)$"],
      ["Direction and width", "$a>0$ up (minimum), $a<0$ down (maximum). $\\lvert a\\rvert>1$ narrower, $0<\\lvert a\\rvert<1$ wider.", "$\\tfrac34\\lvert p+3\\rvert-6$: up, wider"],
      ["Domain and range", "Domain all reals. Range $[k,\\infty)$ if $a>0$, $(-\\infty,k]$ if $a<0$.", "$-2\\lvert x+1\\rvert+4$: $(-\\infty,4]$"],
      ["Finding $a$", "$a=\\dfrac{y-k}{\\lvert x-h\\rvert}$ using the vertex and one more point", "Vertex $(2,-1)$ through $(4,5)$: $a=3$"],
      ["Equation $\\lvert A\\rvert=b$", "Isolate; $A=b$ or $A=-b$; solve; check. $b<0$ means no solution; $b=0$ means $A=0$.", "$\\lvert x+3\\rvert=5$: $2,\\,-8$"],
      ["$\\lvert A\\rvert=\\lvert B\\rvert$", "$A=B$ or $A=-B$ (negate the whole $B$)", "$\\lvert x-1\\rvert=\\lvert 2x+3\\rvert$: $-4,\\,-\\tfrac23$"],
      ["Extraneous answers", "When the right side has $x$, plug every answer into the original", "$\\lvert x+2\\rvert=3x-2$: $x=2$ works, $x=0$ fails"],
    ],
  },
  practice: [
    "u1.abs-equations.isolate-and-split",
    "u1.abs-equations.variable-right-side",
    "u1.abs-equations.two-absolute-values",
    "u1.abs-graphs.features",
    "u1.abs-graphs.write-from-graph",
    "u1.abs-graphs.plot-points",
    "f.solve-linear.multi-step",
  ],
};
