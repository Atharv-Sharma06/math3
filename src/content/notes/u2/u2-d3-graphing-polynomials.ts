import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u2-d3-graphing-polynomials",
  unitId: "u2",
  title: "Graphing Polynomials",
  subtitle: "Sketch a polynomial from its factors, then read its features off the picture.",
  bigIdea: r`A **polynomial** (an expression like $x^3-4x+1$ built from powers of $x$) can be written as a product of small pieces called **factors**. That product, the **factored form**, tells you almost everything about the graph before you plot a single point: where it crosses the x-axis, how it behaves at each crossing, where its two ends point, and where it meets the y-axis. Once you can sketch that shape, you describe it with a standard list of features: peaks, valleys, where it rises and falls, and which heights it reaches. Mr. Gloade grades this with the same feature table every time, and the same skills come back on the end-of-course exam.`,
  before: ["f-polynomials", "f-factoring", "f-functions", "f-coordinate-plane", "u1-d3-functions-interval-notation", "u2-d2-poly-features"],
  videos: [
    {
      youtubeId: "a5x4lwnvHM0",
      title: "How To Graph Polynomial Functions Using End Behavior, Multiplicity & Zeros",
      seconds: 1228,
      why: r`A full walk-through of graphing a polynomial from its end behavior, zeros and multiplicities. It matches the sections **The sketch plan** and **Worked examples**.`,
    },
    {
      youtubeId: "GaltHJF6WyI",
      title: "Identifying The Relative Maximum and Minimum Values of a Function",
      seconds: 227,
      why: r`A short video on spotting relative (local) maximum and minimum values on a graph. It goes with the section **Turning points and local extrema**.`,
    },
    {
      youtubeId: "EZeQxYg0zgg",
      title: "Increasing and Decreasing Functions | Pre-Calculus",
      seconds: 361,
      why: r`A video on where a function increases and decreases. It goes with the section **Intervals, domain and range**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What graphing a polynomial means and why you care",
      blocks: [
        {
          type: "text",
          text: r`A **graph** is a picture of a rule. For every input number $x$ (a position left or right on a horizontal line) the rule gives an output number $y$ (a height up or down). The picture is all the pairs $(x,y)$ drawn at once.`,
        },
        {
          type: "list",
          items: [
            r`You do **not** plot dozens of points. A few facts from the factored form place the graph almost exactly.`,
            r`The facts are: **end behavior** (where the two ends point), **zeros** (where it meets the x-axis), **multiplicity** (how it behaves at each zero) and the **y-intercept** (where it meets the y-axis).`,
            r`Then you describe the picture with a fixed list of features. Mr. Gloade's table has 12 rows: $a$, degree, end behavior, zeros and multiplicities, what happens at each zero, y-intercept, local max, local min, intervals of increase, intervals of decrease, domain, range.`,
          ],
        },
        {
          type: "text",
          text: r`Some words in the list above are new. Do not worry: the next section defines every one of them, with an example, before you need it.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Factor and factored form",
          meaning: r`A **factor** is one piece that is multiplied, like $(x-2)$. **Factored form** writes a polynomial as a product of factors, with a number out front. The little raised number on a factor (an **exponent**) says how many times it is multiplied by itself.`,
          example: r`$(x-2)^3$ means $(x-2)(x-2)(x-2)$. The exponent is $3$.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: r`A sum of terms made of a number times a whole-number power of $x$, such as $x^3-4x^2+5$. It has no $x$ in a denominator and no $x$ under a root.`,
          example: r`$x^3-3x$ is a polynomial. $\dfrac1x$ is not.`,
        },
        {
          type: "term",
          term: "Degree",
          meaning: r`The highest total power of $x$ in the polynomial. In factored form you find it by adding the exponents of the factors.`,
          example: r`$(x+1)(x-2)(x-4)$ has degree $1+1+1=3$.`,
        },
        {
          type: "term",
          term: "Leading coefficient ($a$)",
          meaning: r`The number multiplied in front of the whole factored form. Its **sign** (positive or negative) matters for the graph. Its size does not change which way the ends point.`,
          example: r`In $-\tfrac14(x+3)^2(x-1)(x-4)$ the leading coefficient is $a=-\tfrac14$. If no number is written in front, $a=1$.`,
        },
        {
          type: "term",
          term: "Zero (x-intercept)",
          meaning: r`An input $x=r$ that makes the output $0$. On the graph it is a point $(r,0)$ on the x-axis. A factor $(x-r)$ gives the zero $r$ (note the sign flip).`,
          example: r`$(x+1)$ gives the zero $-1$, because $-1+1=0$. $(x-4)$ gives the zero $4$.`,
        },
        {
          type: "term",
          term: "Multiplicity",
          meaning: r`The exponent on a factor. It counts how many times that factor appears, and it decides how the graph behaves at the zero.`,
          example: r`In $x(x-3)^2$, the zero $3$ has multiplicity $2$ and the zero $0$ has multiplicity $1$.`,
        },
        {
          type: "term",
          term: "End behavior",
          meaning: r`What the graph does at its far left ($x\to-\infty$, read "x goes to negative infinity") and far right ($x\to+\infty$). It says whether $y$ goes up or down there.`,
          example: r`"Left down, right up" means $y\to-\infty$ as $x\to-\infty$ and $y\to+\infty$ as $x\to+\infty$.`,
        },
        {
          type: "term",
          term: "y-intercept",
          meaning: r`The point where the graph meets the y-axis. It always has $x=0$, so it is the point $(0,f(0))$.`,
          example: r`If $f(0)=8$, the y-intercept is $(0,8)$.`,
        },
        {
          type: "term",
          term: "Local maximum and local minimum",
          meaning: r`A **local maximum** is a peak: a point higher than every point near it. A **local minimum** is a valley: a point lower than every point near it. Together they are the **local extrema**.`,
          example: r`At the top of a hill on the graph, the hilltop is a local maximum.`,
        },
        {
          type: "term",
          term: "Turning point",
          meaning: r`A point where the graph switches from rising to falling or from falling to rising. Every local maximum and local minimum of a polynomial is a turning point.`,
        },
        {
          type: "term",
          term: "Interval of increase and interval of decrease",
          meaning: r`An **interval of increase** is a stretch of **x-values** where the graph rises as you move to the right. An **interval of decrease** is a stretch of x-values where it falls as you move right.`,
        },
        {
          type: "term",
          term: "Domain and range",
          meaning: r`The **domain** is every input $x$ the graph uses. The **range** is every output $y$ it reaches.`,
          example: r`A graph that stops at height $5$ and goes down forever has range $(-\infty,5]$.`,
        },
        {
          type: "term",
          term: "Absolute maximum and absolute minimum",
          meaning: r`The single highest point on the whole graph (absolute maximum) or the single lowest (absolute minimum). A graph that goes up forever at an end has no absolute maximum.`,
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: r`A short way to write a stretch of numbers. $(a,b)$ means all numbers between $a$ and $b$, **not** including them. $[a,b]$ means between $a$ and $b$ **including** them. $\cup$ ("union") joins two stretches. $\infty$ means "keeps going forever" and always gets a round bracket.`,
          example: r`$(-\infty,2]\cup[5,\infty)$ means every number up to and including $2$, together with every number from $5$ on.`,
        },
      ],
    },
    {
      id: "equations",
      title: "The equations you use",
      blocks: [
        {
          type: "text",
          text: r`There are four ideas, and each has a short rule. Learn them one at a time.`,
        },
      ],
      subsections: [
        {
          id: "intercept-form",
          title: "Factored (intercept) form and degree",
          blocks: [
            {
              type: "equation",
              name: "Intercept form",
              formulaId: "u2.intercept-form",
              latex: r`f(x)=a\,(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots(x-r_k)^{m_k}`,
              inWords: r`f of x equals a, times the factor (x minus r-one) raised to m-one, times the factor (x minus r-two) raised to m-two, and so on for every zero.`,
              symbols: [
                { symbol: "f(x)", meaning: r`The output of the polynomial for the input $x$. Read "f of x". It does **not** mean $f$ times $x$.` },
                { symbol: "a", meaning: r`The leading coefficient: the number out front. Only its sign decides the end behavior.` },
                { symbol: "x", meaning: r`The input variable.` },
                { symbol: "r_1,\\ r_2,\\ \\dots,\\ r_k", meaning: r`The zeros. The small number below the letter is a **subscript**: it just labels which zero ($r_1$ is the first, $r_2$ the second). $k$ is how many different zeros there are.` },
                { symbol: "m_1,\\ m_2,\\ \\dots,\\ m_k", meaning: r`The multiplicity of each zero: the exponent on its factor.` },
                { symbol: "\\cdots", meaning: r`Three dots mean "keep going in the same pattern".` },
              ],
              use: r`Use it to read zeros and multiplicities at a glance. The factor $(x+5)$ gives the zero $-5$, not $5$. If a problem gives no number out front, use $a=1$.`,
              example: r`$f(x)=2(x-1)^2(x+4)^3$: $a=2$; zero $1$ with multiplicity $2$; zero $-4$ with multiplicity $3$ (because $x+4=x-(-4)$).`,
            },
            {
              type: "equation",
              name: "Degree from multiplicities",
              latex: r`n=m_1+m_2+\cdots+m_k`,
              inWords: r`The degree n is the sum of all the multiplicities.`,
              symbols: [
                { symbol: "n", meaning: r`The degree of the polynomial.` },
                { symbol: "m_1,\\ m_2,\\ \\dots,\\ m_k", meaning: r`The multiplicities (exponents) from intercept form.` },
                { symbol: "+", meaning: r`Add them. Do not just count the factors.` },
              ],
              use: r`Use it to get the degree without multiplying anything out. It tells you whether the degree is odd or even, which you need for end behavior.`,
              example: r`$x(x-3)^2(x+2)$: exponents are $1$, $2$, $1$, so $n=1+2+1=4$.`,
            },
          ],
        },
        {
          id: "end-behavior",
          title: "End behavior",
          blocks: [
            {
              type: "text",
              text: r`Look at the picture first. Four basic graphs show every possible pair of ends.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Degree and sign of $a$", "Looks like", "Left end", "Right end"],
                  rows: [
                    ["even, $a>0$", "$y=x^2$", "up", "up"],
                    ["even, $a<0$", "$y=-x^2$", "down", "down"],
                    ["odd, $a>0$", "$y=x^3$", "down", "up"],
                    ["odd, $a<0$", "$y=-x^3$", "up", "down"],
                  ],
                },
                caption: r`Pick the reference graph with the same degree type (odd or even) and the same sign of $a$. The ends of your polynomial point the same way.`,
              },
            },
            {
              type: "equation",
              name: "End behavior rule",
              formulaId: "u2.end-behavior-rule",
              latex: r`\begin{array}{c|cc} & a>0 & a<0\\ \hline n\text{ even} & \text{left }\uparrow,\ \text{right }\uparrow & \text{left }\downarrow,\ \text{right }\downarrow\\ n\text{ odd} & \text{left }\downarrow,\ \text{right }\uparrow & \text{left }\uparrow,\ \text{right }\downarrow\end{array}`,
              inWords: r`If the degree is even, both ends go the same way: up when a is positive, down when a is negative. If the degree is odd, the ends go opposite ways: left down and right up when a is positive, the reverse when a is negative.`,
              symbols: [
                { symbol: "a", meaning: r`The leading coefficient. Only its sign counts.` },
                { symbol: "n", meaning: r`The degree. Only whether it is even ($2,4,6$) or odd ($1,3,5$) counts.` },
                { symbol: "\\uparrow", meaning: r`The graph goes up forever at that end: $y\to+\infty$.` },
                { symbol: "\\downarrow", meaning: r`The graph goes down forever at that end: $y\to-\infty$.` },
                { symbol: "x\\to-\\infty,\\ x\\to+\\infty", meaning: r`The arrow $\to$ reads "goes to". $x\to-\infty$ means $x$ gets more and more negative (far left). $x\to+\infty$ means far right.` },
              ],
              use: r`Use it for any polynomial. Find $n$ by adding multiplicities and read the sign of the constant **out front**, not of the first factor.`,
              example: r`$f(x)=-(x+3)(x+2)(x-1)^3$ has $n=1+1+3=5$ (odd) and $a=-1<0$. So the left end goes up and the right end goes down.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Far from the origin, the highest power of $x$ is so much bigger than the others that it controls the graph. Think of $x=1000$: $x^3=1{,}000{,}000{,}000$ dwarfs $x^2=1{,}000{,}000$. An even power makes both $1000$ and $-1000$ positive, so both ends match. An odd power keeps the sign, so the ends differ. A negative $a$ flips every output.`,
            },
          ],
        },
        {
          id: "multiplicity-rule",
          title: "Behavior at a zero",
          blocks: [
            {
              type: "equation",
              name: "Multiplicity and behavior",
              formulaId: "u2.multiplicity-behavior",
              latex: r`m=1:\ \text{passes};\qquad m\ \text{even}:\ \text{bounces};\qquad m\ \text{odd},\ m\ge3:\ \text{curves (flattens) through}`,
              inWords: r`If the multiplicity is 1 the graph passes straight through the axis. If it is even the graph bounces off the axis. If it is odd and at least 3 the graph crosses the axis with a flat spot.`,
              symbols: [
                { symbol: "m", meaning: r`The multiplicity: the exponent on the factor $(x-r)$.` },
                { symbol: "m\\ge3", meaning: r`The symbol $\ge$ means "greater than or equal to". So $m$ is 3, 5, 7 and so on.` },
                { symbol: "\\text{passes, bounces, curves}", meaning: r`Mr. Gloade's three words: **pass** is a plain straight crossing; **bounce** touches the axis and turns back; **curve** is a flattened S-shape crossing.` },
              ],
              use: r`Use it at every zero when sketching. It applies to real zeros only (points on the x-axis).`,
              example: r`In $-\tfrac12(x+4)(x-2)^2$: zero $-4$ has $m=1$, so it passes. Zero $2$ has $m=2$ (even), so it bounces.`,
            },
            {
              type: "table",
              headers: ["Multiplicity", "Name", "What the graph does", "Turning point?"],
              rows: [
                ["$1$", "pass", "crosses straight through at a slant", "no"],
                ["$2,4,6,\\dots$ (even)", "bounce", "touches the axis and turns back", "yes (a local max or min)"],
                ["$3,5,7,\\dots$ (odd, at least 3)", "curve", "crosses with a flat S-shape", "no"],
              ],
              caption: r`Multiplicity $1$ is odd, but call it "pass", not "curve".`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Near a zero $r$, the other factors are close to constant numbers, so the graph looks like $(x-r)^m$. With $m=2$, squaring makes the output positive on both sides of $r$, so the graph cannot cross. With $m=3$ it keeps its sign (negative to positive) but is very flat near $r$, because cubing a small number gives a tiny number.`,
            },
          ],
        },
        {
          id: "y-int-turning",
          title: "The y-intercept and the turning-point limit",
          blocks: [
            {
              type: "equation",
              name: "y-intercept",
              formulaId: "u2.y-intercept",
              latex: r`(0,\,f(0)),\qquad f(0)=a\,(-r_1)^{m_1}(-r_2)^{m_2}\cdots(-r_k)^{m_k}`,
              inWords: r`The y-intercept is the point with x equal to zero and y equal to f of zero. To get f of zero, put zero in for x in every factor: each factor (x minus r) becomes negative r.`,
              symbols: [
                { symbol: "(0,\\ f(0))", meaning: r`An ordered pair written (x-value, y-value). The x-value is $0$ because the y-axis is where $x=0$.` },
                { symbol: "f(0)", meaning: r`The output when the input is $0$.` },
                { symbol: "-r_j", meaning: r`What $(x-r_j)$ becomes at $x=0$: $0-r_j=-r_j$. A zero of $-3$ gives $-(-3)=+3$.` },
                { symbol: "a,\\ m_j", meaning: r`The leading coefficient and the multiplicities, from intercept form.` },
              ],
              use: r`Use it to fix the graph's height on the y-axis. Keep every sign, especially for odd powers: $(-1)^3=-1$.`,
              example: r`$f(x)=-2(x+3)(x-1)(x-4)$: $f(0)=-2(3)(-1)(-4)$. First $3\cdot(-1)=-3$, then $-3\cdot(-4)=12$, then $-2\cdot12=-24$. The y-intercept is $(0,-24)$.`,
            },
            {
              type: "equation",
              name: "Most turning points",
              formulaId: "u2.turning-points",
              latex: r`\text{turning points}\ \le\ n-1`,
              inWords: r`The number of turning points is less than or equal to the degree minus one.`,
              symbols: [
                { symbol: "n", meaning: r`The degree of the polynomial.` },
                { symbol: "\\le", meaning: r`"less than or equal to". The real count can be smaller than $n-1$.` },
                { symbol: "n-1", meaning: r`The most turns the graph can make.` },
              ],
              use: r`Use it to check a sketch or match a graph. The actual count also has the same odd/even type as $n-1$. A flat (curve) zero is not a turning point.`,
              example: r`A degree-$5$ polynomial has at most $5-1=4$ turning points. A degree-$6$ polynomial has at most $6-1=5$.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`The y-intercept is **not** one of the zeros. A zero like $(-3,0)$ sits on the x-axis. The y-intercept sits on the y-axis, always at $x=0$. Do not read it from the first factor alone: use every factor.`,
            },
          ],
        },
      ],
    },
    {
      id: "sketch-plan",
      title: "The sketch plan",
      blocks: [
        {
          type: "text",
          text: r`Follow these four steps in order every time.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**End behavior.** Add the multiplicities for the degree $n$. Read the sign of $a$. Draw an arrow at each end.`,
            r`**Zeros.** Set each factor equal to $0$ and solve (for $(x+3)=0$, subtract $3$ from both sides to get $x=-3$). Write each zero as a point $(r,0)$ with its multiplicity. Mark pass, bounce or curve.`,
            r`**y-intercept.** Put $x=0$ into every factor and multiply. Mark $(0,f(0))$.`,
            r`**Connect.** Start at the left end, visit the zeros in order from left to right with the right shape at each one, and finish at the right end. If the graph must go from one side of the axis back to it, add a peak or valley between the zeros.`,
          ],
        },
        {
          type: "text",
          text: r`Here is the result for $f(x)=(x+1)(x-2)(x-4)$. Move the zeros in the explorer to see how multiplicity changes each crossing.`,
        },
        {
          type: "visual",
          visual: {
            kind: "polynomial-explorer",
            props: { roots: [-1, 2, 4], multiplicities: [1, 1, 1], leading: 1 },
            caption: r`Left down, passes at $-1$, $2$ and $4$, right up.`,
          },
        },
      ],
    },
    {
      id: "extrema-intervals",
      title: "Turning points and local extrema",
      blocks: [
        {
          type: "list",
          items: [
            r`A **bounce** zero is itself a local maximum or minimum, because the graph touches the axis and turns around.`,
            r`Between two neighboring **passing** zeros the graph must **turn at least once** to get back to the axis (in the simple case, exactly once). If the stretch lies above the axis, that turn is a local max. If it lies below, it is a local min.`,
            r`A **curve** zero (odd, at least 3) flattens but does **not** turn.`,
            r`Mr. Gloade finds the exact coordinates of each peak and valley with a **graphing calculator** and rounds to **3 decimals**. Your job is to know where they must exist and how to name them.`,
          ],
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-3, 6],
              y: [-8, 12],
              curves: [{ kind: "fn", expr: "(x+1)*(x-2)*(x-4)", tone: "accent" }],
              points: [
                { x: 0.214, y: 8.209, label: "local max (0.214, 8.209)", tone: "success" },
                { x: 3.12, y: -4.061, label: "local min (3.120, -4.061)", tone: "danger" },
                { x: 0, y: 8, label: "y-int (0, 8)" },
              ],
              step: 1,
            },
            caption: r`Calculator values for $(x+1)(x-2)(x-4)$. The peak sits between the zeros $-1$ and $2$; the valley sits between $2$ and $4$.`,
          },
        },
      ],
    },
    {
      id: "intervals-domain-range",
      title: "Intervals, domain and range",
      blocks: [],
      subsections: [
        {
          id: "increase-decrease",
          title: "Increasing and decreasing",
          blocks: [
            {
              type: "list",
              items: [
                r`Read the graph from **left to right**. If it climbs, it is **increasing**. If it falls, it is **decreasing**.`,
                r`The interval is always written in **x-values**. Mr. Gloade's reminder: "Use the x-values!"`,
                r`Each finite end of an interval is the x-value of a turning point, written with a **square bracket** (an $\infty$ end gets a round bracket). A turning point belongs to both the interval before it and the interval after it.`,
                r`If there are two separate increasing stretches, join them with $\cup$.`,
              ],
            },
            {
              type: "text",
              text: r`For the graph above, the local max is at $x=0.214$ and the local min is at $x=3.120$. Left of $0.214$ it rises, then it falls until $3.120$, then it rises forever.`,
            },
            {
              type: "table",
              headers: ["Feature", "Answer for $(x+1)(x-2)(x-4)$"],
              rows: [
                ["Increasing", "$(-\\infty,\\,0.214]\\cup[3.120,\\,\\infty)$"],
                ["Decreasing", "$[0.214,\\,3.120]$"],
              ],
            },
          ],
        },
        {
          id: "domain-range",
          title: "Domain and range",
          blocks: [
            {
              type: "list",
              items: [
                r`The **domain** of every polynomial is all real numbers, $(-\infty,\infty)$. You can put in any $x$.`,
                r`**Odd degree:** one end goes up and the other goes down forever, so the **range** is $(-\infty,\infty)$.`,
                r`**Even degree, both ends up:** the graph never goes below its lowest point, so the range is $[\text{min},\infty)$.`,
                r`**Even degree, both ends down:** the range is $(-\infty,\text{max}]$.`,
                r`Use a square bracket at the min or max because the graph actually reaches that height. Use a round bracket at $\infty$.`,
              ],
            },
            {
              type: "table",
              headers: ["Degree", "Ends", "Domain", "Range"],
              rows: [
                ["odd", "one up, one down", "$(-\\infty,\\infty)$", "$(-\\infty,\\infty)$"],
                ["even, $a>0$", "both up", "$(-\\infty,\\infty)$", "$[\\text{lowest }y,\\ \\infty)$"],
                ["even, $a<0$", "both down", "$(-\\infty,\\infty)$", "$(-\\infty,\\ \\text{highest }y]$"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              text: r`Intervals of increase and decrease use **x-values**. Only the **range** uses y-values.`,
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
          title: "Easy: end behavior, zeros and y-intercept with an odd power",
          problem: r`For $f(x)=-(x+3)(x+2)(x-1)^3$, find the degree, end behavior, zeros with their behavior, and the y-intercept.`,
          steps: [
            {
              text: r`The number out front is $-1$ (the minus sign means $-1\cdot$). So $a=-1$. Add the exponents ($1$, $1$ and $3$) to get the degree, because the degree is the sum of the multiplicities.`,
              math: r`n=1+1+3=5\ (\text{odd}),\quad a=-1<0`,
            },
            {
              text: r`Odd degree with $a<0$ behaves like $y=-x^3$: the left end goes up and the right end goes down.`,
              math: r`x\to-\infty,\ y\to+\infty;\qquad x\to+\infty,\ y\to-\infty`,
            },
            {
              text: r`Set each factor to $0$. $(x+3)=0$ gives $-3$; $(x+2)=0$ gives $-2$; $(x-1)^3=0$ gives $1$. Multiplicities are $1$, $1$ and $3$, so the graph passes at $-3$ and $-2$ and curves at $1$.`,
              math: r`(-3,0)\ \text{pass},\quad(-2,0)\ \text{pass},\quad(1,0)^3\ \text{curve}`,
            },
            {
              text: r`Put $x=0$ in every factor: $0+3=3$, $0+2=2$, and $(0-1)^3=(-1)^3=-1$. Multiply the numbers, then apply the leading minus sign.`,
              math: r`f(0)=-(3)(2)(-1)=-(-6)=6`,
            },
            {
              text: r`Write the y-intercept as a point, with $x=0$.`,
              math: r`(0,6)`,
            },
          ],
          answer: r`Degree $5$; left up, right down; zeros $-3$ (pass), $-2$ (pass), $1$ (curve); y-intercept $(0,6)$.`,
        },
        {
          type: "example",
          title: "Medium: a cubic with three passing zeros, full table",
          problem: r`Complete the feature table for $f(x)=(x+1)(x-2)(x-4)$. Use a calculator for the turning points.`,
          steps: [
            {
              text: r`No number is written in front, so $a=1$. The degree is $1+1+1=3$. Odd degree and positive $a$: left down, right up.`,
              math: r`x\to-\infty,\ y\to-\infty;\quad x\to+\infty,\ y\to+\infty`,
            },
            {
              text: r`Zeros come from setting each factor to $0$: $-1$, $2$, $4$. Each has multiplicity 1, so the graph passes through each.`,
              math: r`(-1,0),\ (2,0),\ (4,0)\ \text{pass}`,
            },
            {
              text: r`Substitute $0$ for $x$ in every factor: $1$, $-2$, $-4$. Multiply: $1\cdot(-2)=-2$, then $-2\cdot(-4)=8$.`,
              math: r`f(0)=(1)(-2)(-4)=8\ \Rightarrow\ (0,8)`,
            },
            {
              text: r`The graph goes up through $-1$ and must come back down to cross at $2$, so there is a peak between them. It goes below the axis after $2$ and must come back up to cross at $4$, so there is a valley between $2$ and $4$. The calculator gives the exact points.`,
              math: r`\text{local max }(0.214,\,8.209),\quad\text{local min }(3.120,\,-4.061)`,
            },
            {
              text: r`Increasing and decreasing use the x-values of those points, with square brackets.`,
              math: r`\uparrow\ (-\infty,0.214]\cup[3.120,\infty),\quad\downarrow\ [0.214,3.120]`,
            },
            {
              text: r`Odd degree, so both domain and range are all real numbers.`,
              math: r`D=(-\infty,\infty),\quad R=(-\infty,\infty)`,
            },
          ],
          answer: r`Left down, right up; zeros $-1,2,4$ pass; y-int $(0,8)$; local max $(0.214,8.209)$; local min $(3.120,-4.061)$; increasing $(-\infty,0.214]\cup[3.120,\infty)$; decreasing $[0.214,3.120]$; domain and range $(-\infty,\infty)$.`,
        },
        {
          type: "example",
          title: "Medium-hard: a quartic with a bounce and an absolute minimum",
          problem: r`For $g(x)=x(x-3)^2(x+2)$, find the end behavior, zeros, y-intercept, local extrema and range.`,
          steps: [
            {
              text: r`Add the exponents: $1+2+1=4$, which is even. $a=1>0$. Even degree with $a>0$: both ends go up.`,
              math: r`x\to\pm\infty,\ y\to+\infty`,
            },
            {
              text: r`Zeros: $x=0$ (multiplicity 1, pass), $x=3$ (multiplicity 2, bounce), $x=-2$ (multiplicity 1, pass).`,
              math: r`(-2,0),\ (0,0),\ (3,0)^2`,
            },
            {
              text: r`Substitute $x=0$. The first factor is $0$, so the whole product is $0$. The y-intercept is the same point as the zero $(0,0)$.`,
              math: r`g(0)=0\cdot(-3)^2\cdot2=0\ \Rightarrow\ (0,0)`,
            },
            {
              text: r`The bounce at $3$ is a local minimum because the graph touches the axis there and turns upward again. Between $-2$ and $0$ the graph dips below the axis, so there is a valley there; between $0$ and $3$ it rises above the axis, so there is a peak. The calculator gives the coordinates.`,
              math: r`\text{local min }(-1.225,-16.947),\ \text{local max }(1.225,12.447),\ \text{local min }(3,0)`,
            },
            {
              text: r`Both ends go up, so the lowest point on the whole graph is the lower of the two local minimums, $-16.947$. That height is reached, so use a square bracket.`,
              math: r`R=[-16.947,\ \infty)`,
            },
          ],
          answer: r`Both ends up; zeros $-2,0$ (pass), $3$ (bounce); y-int $(0,0)$; local mins $(-1.225,-16.947)$ and $(3,0)$; local max $(1.225,12.447)$; range $[-16.947,\infty)$.`,
        },
        {
          type: "example",
          title: "Hard: a flat zero is not a turning point",
          problem: r`For $h(x)=-(x-2)^3(x+1)$, describe the end behavior, zeros, y-intercept, and the intervals of increase and decrease.`,
          steps: [
            {
              text: r`Degree $3+1=4$ (even), $a=-1<0$: both ends go down.`,
              math: r`x\to\pm\infty,\ y\to-\infty`,
            },
            {
              text: r`Zero $2$ has multiplicity $3$ (curve) and zero $-1$ has multiplicity $1$ (pass).`,
              math: r`(2,0)^3\ \text{curve},\quad(-1,0)\ \text{pass}`,
            },
            {
              text: r`Substitute $0$ for $x$. Keep the sign of the odd power: $(0-2)^3=(-2)^3=-8$. The other factor is $0+1=1$. Then apply the leading minus.`,
              math: r`h(0)=-(-8)(1)=8\ \Rightarrow\ (0,8)`,
            },
            {
              text: r`Only one turning point: a local max between $-1$ and $2$ (the graph goes up from the left end, passes $-1$, peaks, then comes down to curve through $2$). The flat spot at $2$ does not turn.`,
              math: r`\text{local max }(-0.25,\ 8.543)`,
            },
            {
              text: r`The graph rises up to the peak, then falls forever, even through the flat spot at $2$.`,
              math: r`\uparrow\ (-\infty,-0.25],\quad\downarrow\ [-0.25,\infty)`,
            },
            {
              text: r`Both ends go down with one peak, so the range stops at the maximum.`,
              math: r`R=(-\infty,\ 8.543]`,
            },
          ],
          answer: r`Both ends down; zeros $-1$ (pass), $2$ (curve); y-int $(0,8)$; one local max $(-0.25,8.543)$; increasing $(-\infty,-0.25]$; decreasing $[-0.25,\infty)$; range $(-\infty,8.543]$.`,
        },
        {
          type: "example",
          title: "Hardest: a fraction for a, a bounce and two passes",
          problem: r`Complete the feature table for $k(x)=-\tfrac14(x+3)^2(x-1)(x-4)$.`,
          steps: [
            {
              text: r`$a=-\tfrac14$. Only its sign matters for the ends. Degree $2+1+1=4$ (even), $a<0$: both ends go down.`,
              math: r`x\to\pm\infty,\ y\to-\infty`,
            },
            {
              text: r`Zeros: $-3$ (multiplicity 2, bounce), $1$ and $4$ (multiplicity 1, pass).`,
              math: r`(-3,0)^2,\ (1,0),\ (4,0)`,
            },
            {
              text: r`Evaluate each factor at $0$: $(0+3)^2=9$, $(0-1)=-1$, $(0-4)=-4$. Multiply $9\cdot(-1)\cdot(-4)=36$, then multiply by $-\tfrac14$.`,
              math: r`k(0)=-\tfrac14(9)(-1)(-4)=-\tfrac14\cdot36=-9\ \Rightarrow\ (0,-9)`,
            },
            {
              text: r`Left of $-3$ the graph is below the axis (both ends go down). It rises to touch the axis at $-3$ and turns back down, so the bounce is a **local maximum**. It dips below the axis between $-3$ and $1$ (a valley), then rises above the axis between $1$ and $4$ (a peak) before falling forever.`,
              math: r`\text{local max }(-3,0),\ \text{local min }(-0.612,-10.599),\ \text{local max }(2.862,18.203)`,
            },
            {
              text: r`Use the x-values of the three turning points, with square brackets, and join the separate stretches with $\cup$.`,
              math: r`\uparrow\ (-\infty,-3]\cup[-0.612,2.862],\quad\downarrow\ [-3,-0.612]\cup[2.862,\infty)`,
            },
            {
              text: r`Both ends go down, so the highest point on the graph is the larger peak, $18.203$.`,
              math: r`R=(-\infty,\ 18.203]`,
            },
          ],
          answer: r`Both ends down; y-int $(0,-9)$; local maxes $(-3,0)$ and $(2.862,18.203)$; local min $(-0.612,-10.599)$; range $(-\infty,18.203]$. The graph is above the x-axis only on $(1,4)$.`,
        },
      ],
    },
    {
      id: "check-yourself",
      title: "Try it yourself",
      blocks: [
        {
          type: "try",
          prompt: r`Find the y-intercept of $f(x)=2(x-1)(x+3)(x-5)$.`,
          answer: r`$f(0)=2(-1)(3)(-5)=30$, so the y-intercept is $(0,30)$.`,
          hint: r`Put $0$ in for $x$ in every factor, then multiply the four numbers.`,
        },
        {
          type: "try",
          prompt: r`Give the degree and end behavior of $-3(x-2)^2(x+1)^3$.`,
          answer: r`Degree $2+3=5$ (odd), $a=-3<0$. Left end up, right end down.`,
          hint: r`Add the exponents. Then look at the sign of the number out front.`,
        },
        {
          type: "try",
          prompt: r`A degree-$6$ polynomial has both ends going up and an absolute minimum of $-5$. Write its range. What is the most turning points it can have?`,
          answer: r`Range $[-5,\infty)$. At most $6-1=5$ turning points.`,
          hint: r`Both ends up means the graph stops at its lowest point and never goes below it.`,
        },
        {
          type: "try",
          prompt: r`The graph of $f(x)=x^3-3x$ has a local max at $(-1,2)$ and a local min at $(1,-2)$. On what intervals is it increasing?`,
          answer: r`Increasing on $(-\infty,-1]\cup[1,\infty)$. (It decreases on $[-1,1]$.)`,
          hint: r`Use the x-values of the turning points, not the y-values. Odd degree with $a>0$ starts low on the left.`,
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
            [r`Writing intervals of increase with y-values, such as $[-4.061,8.209]$`, "Increasing and decreasing describe what happens as $x$ moves right.", "Use the x-values of the turning points."],
            [r`Treating a flat zero like $x=2$ in $-(x-2)^3(x+1)$ as a turning point`, "The graph flattens but keeps falling on both sides.", "Only bounces and the peaks and valleys between zeros turn."],
            [r`Giving the range of an even-degree polynomial as $(-\infty,\infty)$`, "Both ends point the same way, so the graph stops at its highest or lowest point.", r`Use $[\text{min},\infty)$ or $(-\infty,\text{max}]$.`],
            [r`Computing $-(0+3)(0+2)(0-1)^3=-6$`, r`$(0-1)^3=-1$, so the product is $-(6)(-1)=+6$.`, "Evaluate each factor first, then track the sign of the whole product."],
            [r`Calling the zero $(-6,0)$ the y-intercept`, "The y-intercept always has $x=0$.", r`Compute $f(0)$.`],
            [r`Putting a local max or min at a passing zero (multiplicity 1)`, "The graph passes straight through.", "Look between zeros and at bounces."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Give the sign of $a$ from the number out front, not from the first factor. In $(x-3)^2\cdot(-5)\,(x+1)$ the sign that matters is the $-5$.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How it shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            r`**Feature table:** the same 12 rows, in the same order, for a new polynomial. Zeros are written $(r,0)^m$ with the multiplicity as a superscript.`,
            r`**Calculator step:** local maximum and minimum from the graphing calculator, rounded to **3 decimals**. A bounce zero is also listed as a local max or min.`,
            r`**Sketch:** a hand-drawn graph with the extrema labelled and arrows at the ends.`,
            r`**Homework 2:** four polynomials of degree 4 to 5 with fractional or decimal $a$, all with the same table.`,
            r`**EOC style:** match a graph to its factored form, name the end behavior, count turning points, or give intervals and range from a graph.`,
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Range uses a square bracket only when the extreme value is reached, like $[-32,\infty)$ or $(-\infty,5.710]$. A turning point is closed on **both** neighboring intervals.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Feature", "How to find it", "Example: $(x+1)(x-2)(x-4)$"],
    rows: [
      ["Degree", "Add the multiplicities", "$1+1+1=3$"],
      ["End behavior", "Is the degree odd or even? Is $a$ positive or negative? (use the table above)", "odd, $a>0$: left down, right up"],
      ["Zeros", "Set each factor to $0$ (flip the sign)", "$-1,\\ 2,\\ 4$"],
      ["Behavior at a zero", "$m=1$ pass; even: bounce; odd and at least $3$: curve", "all pass"],
      ["y-intercept", "Put $x=0$ in every factor", "$(0,8)$"],
      ["Turning points", "At most $n-1$; a calculator gives exact values", "max $(0.214,8.209)$, min $(3.120,-4.061)$"],
      ["Increase and decrease", "x-values of turning points, square brackets", r`up $(-\infty,0.214]\cup[3.120,\infty)$; down $[0.214,3.120]$`],
      ["Domain and range", "Domain: all reals. Range: all reals if odd; stops at the min or max if even", "$(-\\infty,\\infty)$ and $(-\\infty,\\infty)$"],
    ],
    caption: r`Use the sign of the number out front for the ends, never its size.`,
  },
  practice: [
    "u2.poly-graph.match-graph",
    "u2.poly-graph.plot-intercepts",
    "u2.poly-extrema-intervals.increasing-intervals",
    "u2.poly-extrema-intervals.range-from-graph",
    "u2.poly-extrema-intervals.sign-intervals",
    "u2.end-behavior.statements",
    "u2.zeros-multiplicity.list-zeros",
  ],
};
