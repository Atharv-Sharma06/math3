import type { TopicNotes } from "@/lib/content/notes-types";

const T = String.raw;

export const notes: TopicNotes = {
  id: "u6-d6-graphing-rational",
  unitId: "u6",
  title: "Graphing Rational Functions (Investigations Part 1 and 2)",
  subtitle: T`How to read a rational function's equation and know what its graph looks like before you draw it.`,
  bigIdea: T`A **rational function** is one polynomial divided by another. Its graph is shaped by a few features: where it meets the axes, where it breaks apart (**vertical asymptotes** and **holes**), and where it levels off far to the left and right (**horizontal** or **slant asymptotes**). Each feature can be read straight from the factored equation, so you can sketch the graph, or match an equation to its graph, without plotting dozens of points.`,
  before: ["f-fractions", "f-coordinate-plane", "f-functions", "f-polynomials", "f-factoring", "u2-d7-long-synthetic-division", "u6-d1-simplify-multiply-divide"],
  videos: [
    {
      youtubeId: "qGCKjuhA4eQ",
      title: "Horizontal and Vertical Asymptotes - Slant / Oblique - Holes - Rational Function - Domain & Range",
      seconds: 1896,
      why: T`Vertical, horizontal and slant (oblique) asymptotes and holes of a rational function, with domain and range. Watch it with **Investigation, part 1: where the graph breaks** and **Investigation, part 2: where the graph ends up**.`,
    },
    {
      youtubeId: "kvhpu1TkSjI",
      title: "Horizontal Asymptotes and Slant Asymptotes of Rational Functions",
      seconds: 649,
      why: T`A shorter video on horizontal and slant asymptotes. It goes with **Horizontal asymptotes: compare the degrees** and **Slant asymptotes: a gap of exactly one**.`,
    },
    {
      youtubeId: "XE-Z2-F3oWw",
      title: "Graphing Rational Functions With Vertical, Horizontal & Slant Asymptotes, Holes, Domain & Range",
      seconds: 3244,
      why: T`A long video that graphs complete rational functions with asymptotes and holes. Use it with **Method: the features template** and **Worked examples** once you know each feature on its own.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a rational function is and why you care",
      blocks: [
        {
          type: "text",
          text: T`A **fraction** is one number divided by another, like $\frac{3}{4}$. A **rational function** is a fraction where the top and the bottom are both polynomials that contain $x$. Examples are $\frac{1}{x-2}$ and $\frac{x+1}{(x-3)^2}$.`,
        },
        {
          type: "term",
          term: "Function",
          meaning: T`A rule that takes an input number and gives back exactly one output number. We name a function with a letter such as $f$, and write $f(x)$, read "f of x", for the output when the input is $x$. The letter $x$ stands for any input number.`,
          example: T`If $f(x)=x+1$, then $f(5)=5+1=6$. The input is $5$ and the output is $6$.`,
        },
        {
          type: "term",
          term: "Ordered pair and graph",
          meaning: T`An **ordered pair** $(x,y)$ is an input and its output written together, such as $(5,6)$. The **graph** of a function is the picture made by plotting all of its ordered pairs. The horizontal line is the **x-axis**. The vertical line is the **y-axis**.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: T`An expression made of terms like $3x^2$, $-5x$ and $7$ added together. Each term is a number times $x$ to a whole-number power ($x^2$ means $x\cdot x$). $x^2-4$ and $2x+1$ are polynomials. A polynomial whose highest power is $x$ itself, like $2x+1$, is called **linear**.`,
          example: T`$x^2-4$ is a polynomial. $\frac{1}{x}$ is not, because $x$ is in a denominator.`,
        },
        {
          type: "term",
          term: "Rational function",
          meaning: T`A function whose rule is $f(x)=\dfrac{N(x)}{D(x)}$, where $N(x)$ is a polynomial on top (the **numerator**) and $D(x)$ is a polynomial on the bottom (the **denominator**). $f(x)$ is the output when the input is $x$.`,
          example: T`$f(x)=\dfrac{x+1}{x-3}$. If $x=5$ then $f(5)=\dfrac{5+1}{5-3}=\dfrac{6}{2}=3$.`,
        },
        {
          type: "text",
          text: T`There is one rule you must never forget: **you can never divide by zero**. Any $x$ that makes the denominator $0$ is not allowed. The set of all inputs that are allowed is called the **domain**, so the domain of a rational function is every number except the excluded values (defined in the next section). That single rule is why rational graphs look so different from the lines and parabolas you may have drawn before.`,
        },
        {
          type: "text",
          text: T`These two days are an **investigation**, which means you try things and look for patterns. You are not given the rules first. You graph some functions, look for patterns, and then name the rules the patterns lead to. The investigation is in two parts.

- **Part 1 (Day 6):** use a graphing calculator, a device that draws the graph of a function and shows a table of inputs and outputs, on three starter functions. You discover what the **numerator** (top of the fraction) does, what the **denominator** (bottom) does, and what a squared factor does.
- **Part 2 (Day 7):** look at what happens when $x$ is very large, which leads to horizontal asymptotes, and then combine everything into one feature list you can use to sketch any rational function.`,
        },
        {
          type: "callout",
          tone: "why",
          text: T`Why learn this? Rational functions describe anything that is a "per" amount: cost per item, speed as distance over time, concentration of a mixture. The features tell you real things. A horizontal asymptote is the value the quantity settles at. A vertical asymptote is a point where the model fails.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: T`Learn each word below once. Every feature of a rational graph has a name, and the tests ask for the names.`,
        },
        {
          type: "term",
          term: "Zero (x-intercept)",
          meaning: T`An $x$-value that makes the function equal $0$. On the graph it is a point where the curve meets the horizontal axis, written $(a,0)$. A fraction equals $0$ only when its top is $0$ (and its bottom is not). A **zero** is also called a **root**.`,
          example: T`For $f(x)=\frac{x+1}{x-3}$, $x=-1$ makes the top $0$, so the zero is the point $(-1,0)$.`,
        },
        {
          type: "term",
          term: "y-intercept",
          meaning: T`The point where the graph meets the vertical axis. That is the place where $x=0$, so you find it by putting $0$ in for $x$.`,
          example: T`For $f(x)=\frac{x+1}{x-3}$, $f(0)=\frac{1}{-3}=-\frac13$, so the y-intercept is $\left(0,-\tfrac13\right)$.`,
        },
        {
          type: "term",
          term: "Excluded value",
          meaning: T`An $x$-value that makes the denominator $0$. The function has no output there.`,
          example: T`For $\frac{1}{x-2}$, $x=2$ is excluded because $2-2=0$.`,
        },
        {
          type: "term",
          term: "Asymptote",
          meaning: T`A line that the graph gets closer and closer to, without ever having to reach it, as you move along the graph. There are three kinds: vertical, horizontal and slant. Asymptotes are drawn as **dashed** lines because they are guides, not part of the graph.`,
        },
        {
          type: "term",
          term: "Vertical asymptote (VA)",
          meaning: T`A vertical line $x=a$ where the graph shoots up or down without bound. The graph never touches it. It comes from a denominator factor that is $0$ at $x=a$ and does **not** cancel.`,
        },
        {
          type: "term",
          term: "Hole (removable discontinuity)",
          meaning: T`A single point missing from the graph, drawn as an **open circle**. It comes from a factor that appears on both the top and the bottom and cancels completely.`,
        },
        {
          type: "term",
          term: "End behavior",
          meaning: T`What the graph does when $x$ is very far to the right ($x\to\infty$) or very far to the left ($x\to-\infty$). The arrow $\to$ means "gets closer to" or "grows toward", and $\infty$ is "infinity": larger than any number. End behavior has three possible answers: the outputs approach a specific number, they grow toward $+\infty$, or they fall toward $-\infty$.`,
        },
        {
          type: "term",
          term: "Horizontal asymptote (HA)",
          meaning: T`A horizontal line $y=b$ that the graph approaches as $x\to\infty$ or $x\to-\infty$. It describes end behavior only.`,
        },
        {
          type: "term",
          term: "Slant (oblique) asymptote",
          meaning: T`A tilted line, not horizontal and not vertical, that the graph approaches at the ends. "Oblique" is another word for slanted.`,
        },
        {
          type: "term",
          term: "Degree and leading coefficient",
          meaning: T`The **degree** of a polynomial is its highest power of $x$. The **leading coefficient** is the number multiplying that highest power.`,
          example: T`In $6x^2+1$ the degree is $2$ and the leading coefficient is $6$. In $3x+1$ the degree is $1$ and the leading coefficient is $3$.`,
        },
        {
          type: "term",
          term: "Cross and bounce",
          meaning: T`At a zero the graph either **crosses** the x-axis, going from one side (above or below) to the other, or **bounces**, touching the axis and turning back to the side it came from.`,
        },
        {
          type: "term",
          term: "Multiplicity",
          meaning: T`How many times a factor appears, which is the exponent on it. $(x-2)$ has multiplicity $1$. $(x-2)^2$ has multiplicity $2$. **Odd** multiplicity means $1,3,5,\dots$ and **even** means $2,4,6,\dots$`,
        },
        {
          type: "term",
          term: "Factor versus term",
          meaning: T`A **factor** is something that is multiplied, like $(x-2)$ in $(x-2)(x+5)$. A **term** is something that is added, like $x$ and $5$ in $x+5$. **Factoring** means rewriting an expression as a product of factors. Only factors can be cancelled, never terms.`,
          example: T`$x^2-x-6=(x-3)(x+2)$. Check by multiplying: $x^2+2x-3x-6=x^2-x-6$.`,
        },
        {
          type: "term",
          term: "Absolute value",
          meaning: T`The size of a number with its sign ignored, written $|a|$. $|-5|=5$ and $|5|=5$. We use it to talk about how big an output is, whether it is positive or negative.`,
        },
        {
          type: "term",
          term: "Quotient and remainder",
          meaning: T`When you divide one polynomial by another, the **quotient** is the whole-number-style answer and the **remainder** is what is left over, just as $7\div2$ has quotient $3$ and remainder $1$. We write $\frac{7}{2}=3+\frac12$.`,
        },
        {
          type: "term",
          term: "Synthetic division",
          meaning: T`A short way to divide a polynomial by $x-k$ using only its coefficients and the number $k$. Bring down the first coefficient. Then repeat: multiply the last result by $k$, write it under the next coefficient, and add. The last number is the remainder and the numbers before it are the quotient's coefficients. Each worked use below shows every step.`,
        },
      ],
    },
    {
      id: "investigation-part-1",
      title: "Investigation, part 1: where the graph breaks",
      blocks: [
        {
          type: "text",
          text: T`Start with the simplest rational function you can build: a $1$ on top and a linear factor on the bottom. Graph $f(x)=\dfrac{1}{x-2}$ on your calculator, then look at the table of values. Look at the numbers in the table to find the pattern.`,
        },
      ],
      subsections: [
        {
          id: "what-the-denominator-does",
          title: "Step 1: what the denominator does",
          blocks: [
            {
              type: "text",
              text: T`Each output below is $1$ divided by $x-2$. The arithmetic is shown so you can check it.

- $x=1.9$: $1.9-2=-0.1$, and $\frac{1}{-0.1}=-10$.
- $x=1.99$: $1.99-2=-0.01$, and $\frac{1}{-0.01}=-100$.
- $x=2.01$: $2.01-2=0.01$, and $\frac{1}{0.01}=100$.
- $x=2.1$: $2.1-2=0.1$, and $\frac{1}{0.1}=10$.
- $x=2$: $2-2=0$, and $\frac{1}{0}$ is **not allowed**. The calculator table shows **ERROR**.`,
            },
            {
              type: "table",
              headers: ["$x$", "$x-2$", "$f(x)=\\dfrac{1}{x-2}$"],
              rows: [
                ["$1.9$", "$-0.1$", "$-10$"],
                ["$1.99$", "$-0.01$", "$-100$"],
                ["$1.999$", "$-0.001$", "$-1000$"],
                ["$2$", "$0$", "ERROR"],
                ["$2.001$", "$0.001$", "$1000$"],
                ["$2.01$", "$0.01$", "$100$"],
                ["$2.1$", "$0.1$", "$10$"],
              ],
              caption: T`As $x$ gets closer to $2$, the bottom gets closer to $0$, and dividing $1$ by a tiny number gives a huge number.`,
            },
            {
              type: "text",
              text: T`**Pattern:** the closer $x$ gets to $2$, the larger $|f(x)|$ becomes. On the left of $2$ the outputs are negative and go down. On the right of $2$ the outputs are positive and go up. The graph is torn into two pieces by the line $x=2$.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-6, 10],
                  y: [-6, 6],
                  curves: [{ kind: "fn", expr: "1/(x-2)" }],
                  vlines: [{ x: 2, label: "x = 2" }],
                  hlines: [{ y: 0, label: "y = 0" }],
                  caption: T`$f(x)=\frac{1}{x-2}$. The two pieces hug the dashed line $x=2$ and the x-axis.`,
                },
                caption: T`$f(x)=\frac{1}{x-2}$. The two pieces hug the dashed line $x=2$ and the x-axis.`,
              },
            },
            {
              type: "text",
              text: T`The dashed vertical line is a **vertical asymptote**. The rule that falls out of the pattern is: **the denominator controls the vertical asymptotes**. Find them by setting the bottom equal to $0$.`,
            },
          ],
        },
        {
          id: "what-the-numerator-does",
          title: "Step 2: what the numerator does",
          blocks: [
            {
              type: "text",
              text: T`Now graph $f(x)=\dfrac{(x-2)^2}{(x+1)(x-3)}$, a function with a squared factor on top and two linear factors on the bottom.

On the calculator you see three things.

1. The graph touches the x-axis at $x=2$. A fraction is $0$ only when its **top** is $0$, and $(2-2)^2=0$. So the numerator gives the **zeros**.
2. The table shows ERROR at $x=-1$ and $x=3$, and the graph has dashed breaks there. Those are the values that make the **bottom** $0$.
3. At $x=2$ the graph touches the axis and turns back instead of crossing it.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-6, 8],
                  y: [-6, 8],
                  curves: [{ kind: "fn", expr: "(x-2)^2/((x+1)*(x-3))" }],
                  points: [
                    { x: 2, y: 0, label: "(2, 0)" },
                    { x: 0, y: -4 / 3, label: "(0, -4/3)" },
                  ],
                  vlines: [
                    { x: -1, label: "x = -1" },
                    { x: 3, label: "x = 3" },
                  ],
                  hlines: [{ y: 1, label: "y = 1" }],
                  caption: T`$f(x)=\frac{(x-2)^2}{(x+1)(x-3)}$. It bounces at $(2,0)$, has two vertical asymptotes, and levels off at $y=1$.`,
                },
                caption: T`$f(x)=\frac{(x-2)^2}{(x+1)(x-3)}$. It bounces at $(2,0)$, has two vertical asymptotes, and levels off at $y=1$.`,
              },
            },
            {
              type: "callout",
              tone: "tip",
              text: T`Keep the function **factored** when you graph it. In factored form you can read the zeros and the asymptotes with no extra work. Your teacher stresses this every time.`,
            },
          ],
        },
        {
          id: "what-a-square-does",
          title: "Step 3: what a squared factor does",
          blocks: [
            {
              type: "text",
              text: T`Compare $\dfrac{1}{x-2}$ with $\dfrac{1}{(x-2)^2}$. Squaring (multiplying a number by itself) turns every negative number into a positive one, so the outputs on the left change sign.

- $x=1.9$: $(1.9-2)^2=(-0.1)^2=0.01$, and $\frac{1}{0.01}=100$.
- $x=2.1$: $(2.1-2)^2=(0.1)^2=0.01$, and $\frac{1}{0.01}=100$.

Both sides give the **same** sign, so both sides go to $+\infty$. With $\frac{1}{x-2}$ the two sides went in **opposite** directions.`,
            },
            {
              type: "table",
              headers: ["Factor", "Where it sits", "What the graph does"],
              rows: [
                ["$(x-a)$, multiplicity $1$ (odd)", "Numerator", "**Crosses** the x-axis at $(a,0)$"],
                ["$(x-a)^2$, multiplicity $2$ (even)", "Numerator", "**Bounces**: touches the x-axis at $(a,0)$ and turns back"],
                ["$(x-a)$, multiplicity $1$ (odd)", "Denominator", "Vertical asymptote $x=a$; the graph goes to **opposite** infinities on the two sides"],
                ["$(x-a)^2$, multiplicity $2$ (even)", "Denominator", "Vertical asymptote $x=a$; the graph goes to the **same** infinity on both sides"],
              ],
              caption: T`Your teacher, Mr. Gloade, says "not squared = pass or opposite, squared = bounce or same". The complete rule is odd versus even, so a cubed factor behaves like an unsquared one.`,
            },
            {
              type: "callout",
              tone: "why",
              text: T`Why does even versus odd matter? Look at the sign (positive or negative) of a factor as you cross its zero. $(x-2)$ is negative on the left of $2$ and positive on the right, so it **changes sign**. $(x-2)^2$ is positive on both sides, because squaring removes the negative, so it **does not change sign**. $(x-2)^3$ keeps the sign of $(x-2)$, so it changes sign. A graph that does not change sign at a zero must turn back (bounce). A graph that does change sign must cross. The same idea works at a vertical asymptote: an even power keeps the sign, so both sides go the same way.`,
            },
          ],
        },
        {
          id: "the-rules-part-1",
          title: "The rules part 1 leads to",
          blocks: [
            {
              type: "text",
              text: T`Write each rule as an equation block, with every symbol explained. First, the zeros and the domain.`,
            },
            {
              type: "equation",
              name: "Excluded values",
              latex: T`\frac{N(x)}{D(x)}\ \text{is defined only when}\ D(x)\neq 0`,
              inWords: T`The fraction N of x over D of x only has a value when D of x is not equal to zero.`,
              symbols: [
                { symbol: "N(x)", meaning: T`the numerator, a polynomial on top. Read "N of x".` },
                { symbol: "D(x)", meaning: T`the denominator, a polynomial on the bottom. Solve $D(x)=0$ to find the excluded values.` },
                { symbol: "\\neq", meaning: T`"is not equal to".` },
              ],
              use: T`Use it first on every rational function. Factor the original denominator and set each factor equal to $0$. Use the **original** function, before any cancelling.`,
              example: T`$f(x)=\dfrac{1}{x-2}$. Set $x-2=0$, which gives $x=2$. So $x\neq 2$.`,
              formulaId: "u6.excluded-values",
            },
            {
              type: "equation",
              name: "x-intercepts (zeros) of a rational function",
              latex: T`f(x)=0\ \Longleftrightarrow\ N(x)=0\ \text{and}\ D(x)\neq 0`,
              inWords: T`The function equals zero exactly when the numerator is zero and the denominator is not zero.`,
              symbols: [
                { symbol: "f(x)", meaning: T`the rational function.` },
                { symbol: "\\Longleftrightarrow", meaning: T`"if and only if": the two statements are true together or false together.` },
                { symbol: "N(x)=0", meaning: T`set each factor of the numerator equal to $0$ and solve.` },
                { symbol: "D(x)\\neq 0", meaning: T`the denominator must stay nonzero, so a factor that cancels with the bottom does not count.` },
              ],
              use: T`Use it after cancelling. Keep only the numerator factors that survive.`,
              example: T`$f(x)=\dfrac{(x-2)^2}{(x+1)(x-3)}$. The top is $0$ when $x-2=0$, so $x=2$. The bottom at $x=2$ is $(3)(-1)=-3\neq0$. The zero is $(2,0)$.`,
            },
            {
              type: "equation",
              name: "y-intercept",
              latex: T`\text{y-intercept}=(0,\ f(0))`,
              inWords: T`The graph meets the y-axis at the point whose x-value is zero and whose y-value is f of zero.`,
              symbols: [
                { symbol: "(0,\\ f(0))", meaning: T`an ordered pair: first number is $x=0$, second is the output at $0$.` },
                { symbol: "f(0)", meaning: T`the function with $0$ put in for every $x$.` },
              ],
              use: T`Use it for every function. If $x=0$ is an excluded value there is no y-intercept. Write each factor's value on its own so you do not lose a negative sign: $(0-3)$ is $-3$.`,
              example: T`$f(x)=\dfrac{(x-2)^2}{(x+1)(x-3)}$. $f(0)=\dfrac{(0-2)^2}{(0+1)(0-3)}=\dfrac{4}{(1)(-3)}=-\dfrac{4}{3}$. The y-intercept is $\left(0,-\tfrac43\right)$.`,
              formulaId: "u6.rational-y-intercept",
            },
            {
              type: "equation",
              name: "Multiplicity and behavior",
              latex: T`(x-a)^k:\quad k\ \text{odd}\Rightarrow\text{cross / opposite sides};\quad k\ \text{even}\Rightarrow\text{bounce / same side}`,
              inWords: T`For a factor x minus a raised to the power k: if k is odd the graph crosses at a zero or goes to opposite infinities at an asymptote. If k is even the graph bounces at a zero or goes to the same infinity at an asymptote.`,
              symbols: [
                { symbol: "(x-a)", meaning: T`a factor. Its zero is $x=a$, because $a-a=0$.` },
                { symbol: "a", meaning: T`the number that makes the factor $0$. It is the x-coordinate of the zero or the asymptote.` },
                { symbol: "k", meaning: T`the multiplicity: the exponent on the factor, counted **after** cancelling common factors.` },
                { symbol: "\\Rightarrow", meaning: T`"leads to" or "means".` },
              ],
              use: T`Use it at every surviving numerator factor (cross or bounce) and every surviving denominator factor (opposite or same). It depends on odd or even, not on "squared or not".`,
              example: T`At $x=2$ in $\dfrac{(x-2)^2}{(x+1)(x-3)}$, $k=2$ (even), so the graph bounces. At $x=3$, $k=1$ (odd), so the graph goes to opposite infinities on the two sides.`,
              formulaId: "u6.multiplicity-behavior",
            },
          ],
        },
      ],
    },
    {
      id: "vertical-and-holes",
      title: "Vertical asymptotes versus holes",
      blocks: [
        {
          type: "text",
          text: T`Part 1 ends with a surprise. Graph $f(x)=\dfrac{(x-1)(x+2)}{(x-1)(x-3)}$. The factor $(x-1)$ is on both the top and the bottom. The calculator table shows ERROR at both $x=1$ and $x=3$. But the graph shows a break only at $x=3$. At $x=1$ there is just a single missing point.

So a calculator ERROR does not tell you which feature you have. **The algebra decides**.`,
        },
        {
          type: "text",
          text: T`**How to decide.** Cancel common factors first.

- A denominator factor that is **gone** after cancelling is a **hole**.
- A denominator factor that is **still there** after cancelling is a **vertical asymptote**.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-6, 8],
              y: [-6, 6],
              curves: [{ kind: "fn", expr: "(x+2)/(x-3)" }],
              points: [{ x: 1, y: -1.5, open: true, label: "hole (1, -3/2)" }],
              vlines: [{ x: 3, label: "x = 3" }],
              hlines: [{ y: 1, label: "y = 1" }],
              caption: T`$f(x)=\frac{(x-1)(x+2)}{(x-1)(x-3)}$. The cancelled factor leaves an open circle. The surviving factor leaves an asymptote.`,
            },
            caption: T`$f(x)=\frac{(x-1)(x+2)}{(x-1)(x-3)}$. The cancelled factor leaves an open circle. The surviving factor leaves an asymptote.`,
          },
        },
        {
          type: "equation",
          name: "Cancelling common factors",
          latex: T`\frac{A\cdot C}{B\cdot C}=\frac{A}{B},\qquad C\neq 0`,
          inWords: T`A times C over B times C equals A over B, as long as C is not zero.`,
          symbols: [
            { symbol: "A", meaning: T`what is left on top after removing $C$.` },
            { symbol: "B", meaning: T`what is left on the bottom after removing $C$. $B$ is not $0$.` },
            { symbol: "C", meaning: T`a factor that appears on both the top and the bottom.` },
            { symbol: "\\cdot", meaning: T`multiplication.` },
          ],
          use: T`Factor the top and bottom completely, then remove any factor that appears on both. Only **factors** cancel, never terms. The zero of $C$ is still excluded from the original function.`,
          example: T`$\dfrac{(x-1)(x+2)}{(x-1)(x-3)}=\dfrac{x+2}{x-3}$ with $x\neq1$. Here $A=x+2$, $B=x-3$, $C=x-1$.`,
          formulaId: "u6.cancel-factors",
        },
        {
          type: "equation",
          name: "Vertical asymptote",
          latex: T`x=a\ \text{where } D(a)=0\ \text{and the factor } (x-a)\ \text{remains after cancelling}`,
          inWords: T`There is a vertical asymptote at x equals a when the denominator is zero at a and the factor x minus a is still in the denominator after cancelling.`,
          symbols: [
            { symbol: "x=a", meaning: T`the equation of the vertical line. A vertical line always has the form $x=\text{number}$.` },
            { symbol: "D(a)=0", meaning: T`the denominator equals $0$ when $a$ is put in for $x$.` },
            { symbol: "(x-a)", meaning: T`the factor that makes $D(a)=0$.` },
          ],
          use: T`Use it after cancelling. Then use the multiplicity rule above: odd gives opposite infinities (one side up, the other side down), even gives the same infinity on both sides.`,
          example: T`$\dfrac{(x-1)(x+2)}{(x-1)(x-3)}=\dfrac{x+2}{x-3}$. Only $(x-3)$ is left on the bottom, so the asymptote is $x=3$.`,
          formulaId: "u6.vertical-asymptote",
        },
        {
          type: "equation",
          name: "Hole coordinates",
          latex: T`\text{hole at }(a,\ g(a)),\quad g=\text{the simplified function}`,
          inWords: T`The hole is the point whose x-value is a and whose y-value is the simplified function evaluated at a.`,
          symbols: [
            { symbol: "a", meaning: T`the zero of a factor that cancelled completely.` },
            { symbol: "g(x)", meaning: T`the function after cancelling, with the common factor removed.` },
            { symbol: "g(a)", meaning: T`the simplified function with $a$ put in for $x$. It is the height of the missing point.` },
          ],
          use: T`Use it for every factor that cancels completely. Put $a$ into the **simplified** function. Putting it into the original gives $\frac{0}{0}$, which has no value.`,
          example: T`$g(x)=\dfrac{x+2}{x-3}$ and $a=1$. $g(1)=\dfrac{1+2}{1-3}=\dfrac{3}{-2}=-\dfrac32$. The hole is $\left(1,-\tfrac32\right)$.`,
          formulaId: "u6.hole-coordinates",
        },
        {
          type: "callout",
          tone: "why",
          text: T`Why is a cancelled factor only a missing point? Away from $x=1$, $\frac{(x-1)(x+2)}{(x-1)(x-3)}$ and $\frac{x+2}{x-3}$ are the same number, because $\frac{x-1}{x-1}=1$. So the graph follows $\frac{x+2}{x-3}$ everywhere except at $x=1$, where the original has no value. The curve is smooth and passes through a single gap. A surviving factor is different: dividing by a number near $0$ makes the output enormous.`,
        },
        {
          type: "table",
          headers: ["Question", "Vertical asymptote", "Hole"],
          rows: [
            ["Comes from", "Denominator factor that **survives** cancelling", "Factor that **cancels completely**"],
            ["Calculator table", "ERROR", "ERROR"],
            ["On the graph", "Dashed vertical line; the curve goes off to $\\pm\\infty$ beside it", "One open circle; the curve is otherwise smooth"],
            ["Written as", "Equation $x=a$", "Ordered pair $(a,g(a))$"],
            ["Is the function defined at $x=a$?", "No", "No"],
          ],
          caption: T`Both are excluded values. Only the algebra tells you which one you have.`,
        },
        {
          type: "text",
          text: T`**Partial cancelling.** When a factor appears several times, compare the powers. Only the common part cancels.

- $\dfrac{(x-1)^2}{(x-1)^3}=\dfrac{1}{x-1}$. One copy is left on the bottom, so $x=1$ is a **vertical asymptote**, with no hole.
- $\dfrac{(x-1)^3}{(x-1)^2}=x-1$. One copy is left on top, so there is a **hole** at $(1,0)$.
- $\dfrac{(x-1)^2}{(x-1)^2}=1$. Everything cancels, so there is only a hole at $(1,1)$.`,
        },
      ],
    },
    {
      id: "investigation-part-2",
      title: "Investigation, part 2: where the graph ends up",
      blocks: [
        {
          type: "text",
          text: T`Part 1 explained the middle of the graph. Part 2 looks at the two ends: what $f(x)$ does when $x$ becomes very large, in the positive or negative direction. Pick three functions and put big numbers in for $x$. Look for the pattern in the table.`,
        },
        {
          type: "table",
          headers: ["Function", "$x=10$", "$x=100$", "$x=1000$", "Where it is heading"],
          rows: [
            ["$\\dfrac{3x+1}{x^2-4}$", "$\\approx0.3229$", "$\\approx0.0301$", "$\\approx0.0030$", "$0$"],
            ["$\\dfrac{6x^2+1}{2x^2-5}$", "$\\approx3.0821$", "$\\approx3.0008$", "$\\approx3.00001$", "$3$"],
            ["$\\dfrac{x^2+1}{x-2}$", "$12.625$", "$\\approx102.05$", "$\\approx1002.01$", "Grows without bound, about as fast as $x$"],
          ],
          caption: T`Three different end behaviors. They depend on which polynomial is bigger for large $x$. The symbol $\approx$ means "about equal to".`,
        },
        {
          type: "text",
          text: T`Check one entry by hand. For $\frac{6x^2+1}{2x^2-5}$ at $x=10$: the top is $6(100)+1=601$, the bottom is $2(100)-5=195$, and $\frac{601}{195}\approx3.0821$.`,
        },
      ],
      subsections: [
        {
          id: "why-only-leading-terms",
          title: "Why only the highest powers matter",
          blocks: [
            {
              type: "text",
              text: T`When $x$ is huge, the highest power of $x$ is so much bigger than the other terms that the other terms barely change the total. In $6x^2+1$ with $x=1000$: $6x^2=6{,}000{,}000$ and the $+1$ adds almost nothing. So for large $|x|$:

$$\frac{6x^2+1}{2x^2-5}\approx\frac{6x^2}{2x^2}=\frac{6}{2}=3$$

The $x^2$ cancels, because $\frac{x^2}{x^2}=1$. That is where the result $3$ comes from.`,
            },
            {
              type: "callout",
              tone: "why",
              text: T`There is a way to see this exactly. Divide every term on top and bottom by $x^2$, the highest power: $\frac{6+\frac{1}{x^2}}{2-\frac{5}{x^2}}$. When $x$ is huge, $\frac{1}{x^2}$ and $\frac{5}{x^2}$ become tiny, almost $0$. That leaves $\frac{6+0}{2-0}=3$. The same trick works for any rational function.`,
            },
          ],
        },
        {
          id: "horizontal-asymptotes",
          title: "Horizontal asymptotes: compare the degrees",
          blocks: [
            {
              type: "text",
              text: T`Let $n$ be the degree of the numerator and $d$ the degree of the denominator. Compare them.

1. **$n<d$** (bottom is bigger). The bottom wins and the fraction shrinks toward $0$. The horizontal asymptote is $y=0$, the x-axis.
2. **$n=d$** (equal). Top and bottom grow at the same rate, so the output settles at the ratio of the leading coefficients.
3. **$n>d$** (top is bigger). The outputs grow without bound, so there is no horizontal asymptote.`,
            },
            {
              type: "equation",
              name: "Horizontal asymptote rules",
              latex: T`y=\begin{cases}0 & n<d\\[2pt] \dfrac{a_n}{b_d} & n=d\\[4pt] \text{none} & n>d\end{cases}`,
              inWords: T`The horizontal asymptote is y equals zero when n is less than d. It is y equals a sub n over b sub d when n equals d. There is none when n is greater than d.`,
              symbols: [
                { symbol: "y=", meaning: T`the form of a horizontal line: $y$ equals a number.` },
                { symbol: "n", meaning: T`the degree of the numerator.` },
                { symbol: "d", meaning: T`the degree of the denominator.` },
                { symbol: "a_n", meaning: T`the leading coefficient of the numerator. The small $n$ is a label, not a power.` },
                { symbol: "b_d", meaning: T`the leading coefficient of the denominator. The small $d$ is a label, not a power.` },
                { symbol: "\\{", meaning: T`the large brace: it lists a different answer for each case of the degrees.` },
              ],
              use: T`Use it to describe end behavior. You may use the original or the simplified function, because cancelling lowers both degrees by the same amount, so a hole does not change the HA. For $n=d+1$ there is a slant asymptote instead (next section).`,
              example: T`$f(x)=\dfrac{6x^2+1}{2x^2-5}$. $n=2$, $d=2$, so they are equal. $a_n=6$ and $b_d=2$, so $y=\frac{6}{2}=3$.`,
              formulaId: "u6.horizontal-asymptote-rules",
            },
            {
              type: "callout",
              tone: "warning",
              text: T`A graph **can cross** a horizontal asymptote in the middle. The HA only says where the graph ends up as $x\to\pm\infty$. For example $f(x)=\frac{x}{x^2+1}$ has $y=0$ as its HA, but $f(0)=\frac{0}{1}=0$, so the graph crosses it at the origin. A vertical asymptote is different: the graph never touches it.`,
            },
          ],
        },
        {
          id: "slant-asymptotes",
          title: "Slant asymptotes: a gap of exactly one",
          blocks: [
            {
              type: "text",
              text: T`Look at the third row of the table: $\frac{x^2+1}{x-2}$ has $n=2$ and $d=1$. The outputs keep growing, but not wildly. At $x=1000$ the output is about $1002.01$, which is close to $x+2$. The graph follows a tilted line. That line is the **slant asymptote**.

A slant asymptote exists only when $n=d+1$, a gap of **exactly one**. To find its equation, **divide** the numerator by the denominator. The quotient, without the remainder, is the line.`,
            },
            {
              type: "equation",
              name: "Slant asymptote",
              latex: T`f(x)=\frac{N(x)}{D(x)}=mx+b+\frac{R(x)}{D(x)}\ \Rightarrow\ y=mx+b`,
              inWords: T`Dividing N of x by D of x gives m x plus b plus a remainder over D of x. The slant asymptote is y equals m x plus b.`,
              symbols: [
                { symbol: "N(x)", meaning: T`the numerator, with degree exactly one more than $D(x)$.` },
                { symbol: "D(x)", meaning: T`the denominator.` },
                { symbol: "mx+b", meaning: T`the quotient of the division, a degree-$1$ polynomial. $m$ is the slope of the line and $b$ is where it meets the y-axis.` },
                { symbol: "R(x)", meaning: T`the remainder of the division. Its degree is smaller than the degree of $D(x)$.` },
                { symbol: "\\dfrac{R(x)}{D(x)}", meaning: T`the leftover fraction. For large $|x|$ it gets close to $0$, so the graph gets close to the line.` },
              ],
              use: T`Use it only when the degree of $N$ is exactly one more than the degree of $D$. Divide with long division, or synthetic division when the bottom is $x-k$. Leave the remainder out of the line's equation.`,
              example: T`$f(x)=\dfrac{2x^2-3x-2}{x-1}=2x-1-\dfrac{3}{x-1}$. The remainder fraction at $x=100$ is $\frac{3}{99}\approx0.0303$, which is tiny, so $f(100)\approx199-0.0303=198.97$ is very close to $2(100)-1=199$. The line is $y=2x-1$.`,
              formulaId: "u6.slant-asymptote",
            },
            {
              type: "text",
              text: T`**A gap of two or more** has neither a horizontal nor a slant asymptote. Divide to see why: $\frac{x^3+1}{x}=x^2+\frac{1}{x}$. For large $|x|$ the graph looks like the parabola $y=x^2$, which is a curve, not a line.`,
            },
            {
              type: "table",
              headers: ["Degrees", "Asymptote at the ends", "Example"],
              rows: [
                ["$n<d$", "Horizontal, $y=0$", "$\\dfrac{3x+1}{x^2-4}$"],
                ["$n=d$", "Horizontal, $y=\\dfrac{a_n}{b_d}$", "$\\dfrac{6x^2+1}{2x^2-5}$ gives $y=3$"],
                ["$n=d+1$", "None horizontal; **slant** (divide)", "$\\dfrac{x^2+1}{x-2}$"],
                ["$n\\ge d+2$", "Neither horizontal nor slant", "$\\dfrac{x^3+1}{x}$ behaves like $x^2$"],
              ],
              caption: T`The teacher's answer key says "not HA, instead slant/oblique" for $n>d$ and shows $\frac{x^3}{x}$. That only holds for a gap of exactly $1$. A gap of $2$ has no slant asymptote.`,
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: the features template",
      blocks: [
        {
          type: "text",
          text: T`The template your teacher uses lists the features in a fixed order: zero(es), what happens at each zero (pass or bounce), y-intercept, vertical asymptotes, how the graph approaches each (same or opposite), holes, and the horizontal asymptote. Follow these steps every time.

1. **Factor** the top and the bottom completely. State the excluded values from the **original** bottom.
2. **Cancel** common factors. Each fully cancelled factor is a **hole**. Find its y-value in the simplified function.
3. **Zeros:** set each surviving numerator factor to $0$. Decide cross (odd) or bounce (even).
4. **y-intercept:** put $x=0$ in. Skip it if $x=0$ is excluded.
5. **Vertical asymptotes:** set each surviving denominator factor to $0$. Decide opposite (odd) or same (even), then use a test point to see whether the same-direction ones go up or down.
6. **End behavior:** compare $n$ and $d$ for the horizontal or slant asymptote.
7. **Sketch:** dashed lines for asymptotes, open circles for holes, dots for intercepts. Draw one piece of curve in each region between vertical asymptotes.`,
        },
        {
          type: "table",
          headers: ["Feature", "Where it comes from", "How you write it"],
          rows: [
            ["Zero", "Numerator factor that survives", "Ordered pair $(a,0)$"],
            ["y-intercept", "$f(0)$", "Ordered pair $(0,f(0))$"],
            ["Vertical asymptote", "Denominator factor that survives", "Equation $x=a$"],
            ["Hole", "Factor that cancels completely", "Ordered pair $(a,g(a))$, open circle"],
            ["Horizontal asymptote", "Degrees and leading coefficients", "Equation $y=b$"],
            ["Slant asymptote", "Divide when $n=d+1$", "Equation $y=mx+b$"],
          ],
          caption: T`Write intercepts and holes as ordered pairs, vertical asymptotes as $x=a$ and the horizontal asymptote as $y=b$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "rational-explorer",
            props: { numeratorRoots: [-2, 3], denominatorRoots: [-1, 2], leading: 1 },
            caption: T`Edit the roots. Numerator roots move the x-intercepts, denominator roots move the vertical asymptotes. Put the same root on both to see a hole.`,
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: T`To find which way a same-direction asymptote points, pick one number very near it and work out the sign of the output. A negative output means the graph goes down on both sides.`,
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Easy: linear over a squared linear",
          problem: T`Find all key features of $f(x)=\dfrac{x+1}{(x-3)^2}$.`,
          steps: [
            {
              text: T`Nothing appears on both the top and the bottom, so nothing cancels and there are no holes. The excluded value is $x=3$, because $(x-3)^2=0$ there.`,
            },
            {
              text: T`The zero comes from the numerator. Set $x+1=0$. The factor has multiplicity $1$ (odd), so the graph **crosses** the axis.`,
              math: T`x+1=0\ \Rightarrow\ x=-1,\quad \text{zero at }(-1,0)`,
            },
            {
              text: T`The y-intercept: put $x=0$ in. Evaluate the bottom first: $(0-3)=-3$, and $(-3)^2=9$.`,
              math: T`f(0)=\frac{0+1}{(0-3)^2}=\frac{1}{9}\ \Rightarrow\ \left(0,\tfrac19\right)`,
            },
            {
              text: T`The remaining denominator factor $(x-3)$ gives a vertical asymptote. Its multiplicity is $2$ (even), so the graph goes to the **same** infinity on both sides. Test a point near it: at $x=2.9$ the top is $3.9>0$ and the bottom is $(-0.1)^2=0.01>0$, so the output is positive. Both sides go **up**.`,
              math: T`x=3`,
            },
            {
              text: T`The degrees are $n=1$ and $d=2$, so $n<d$ and the horizontal asymptote is the x-axis.`,
              math: T`y=0`,
            },
          ],
          answer: T`Zero $(-1,0)$ (crosses); y-intercept $\left(0,\frac19\right)$; VA $x=3$ (same direction, up); HA $y=0$; no holes.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-6, 10],
              y: [-3, 6],
              curves: [{ kind: "fn", expr: "(x+1)/(x-3)^2" }],
              points: [
                { x: -1, y: 0, label: "(-1, 0)" },
                { x: 0, y: 1 / 9, label: "(0, 1/9)" },
              ],
              vlines: [{ x: 3, label: "x = 3" }],
              hlines: [{ y: 0, label: "y = 0" }],
              caption: T`The graph of example 1: both sides of $x=3$ go up, and the right side settles toward $y=0$.`,
            },
            caption: T`The graph of example 1: both sides of $x=3$ go up, and the right side settles toward $y=0$.`,
          },
        },
        {
          type: "example",
          title: "Medium: a bounce and two asymptotes",
          problem: T`Find all key features of $f(x)=\dfrac{(x-2)^2}{(x+1)(x-3)}$.`,
          steps: [
            {
              text: T`No factor appears on both the top and the bottom, so there are no holes. Excluded values: $x=-1$ and $x=3$.`,
            },
            {
              text: T`The zero is $x=2$. The factor is squared (multiplicity $2$, even), so the graph touches the axis and **bounces**.`,
              math: T`(2,0)`,
            },
            {
              text: T`The y-intercept. Work out each factor on its own: $(0-2)^2=4$, $(0+1)=1$ and $(0-3)=-3$. Multiply the bottom: $1\cdot(-3)=-3$.`,
              math: T`f(0)=\frac{4}{(1)(-3)}=-\frac43\ \Rightarrow\ \left(0,-\tfrac43\right)`,
            },
            {
              text: T`The vertical asymptotes come from $(x+1)$ and $(x-3)$. Each has multiplicity $1$ (odd), so at each one the graph goes to **opposite** infinities. Check at $x=-0.9$: $f\approx-21.6$, and at $x=-1.1$: $f\approx23.4$. They have opposite signs.`,
              math: T`x=-1,\quad x=3`,
            },
            {
              text: T`The degrees are $n=2$ and $d=2$. They are equal, so divide the leading coefficients. The numerator expands to $x^2-4x+4$, leading coefficient $1$. The bottom expands to $x^2-2x-3$, leading coefficient $1$.`,
              math: T`y=\frac{1}{1}=1`,
            },
            {
              text: T`Does the graph cross $y=1$? Set the function equal to $1$ and solve. Multiply both sides by the bottom: $(x-2)^2=(x+1)(x-3)$, so $x^2-4x+4=x^2-2x-3$. Subtract $x^2$ from both sides and move terms: $-2x=-7$, so $x=3.5$. Check: $(1.5)^2=2.25$ and $(4.5)(0.5)=2.25$. So yes, the graph crosses its HA at $(3.5,1)$.`,
              math: T`f(3.5)=\frac{2.25}{2.25}=1`,
            },
          ],
          answer: T`Zero $(2,0)$ (bounces); y-intercept $\left(0,-\frac43\right)$; VAs $x=-1$ and $x=3$ (opposite directions); HA $y=1$ (crossed once at $x=3.5$); no holes.`,
        },
        {
          type: "example",
          title: "Medium: a hole, a zero and an asymptote",
          problem: T`Find all key features of $f(x)=\dfrac{x^2-x-6}{x^2-2x-3}$.`,
          steps: [
            {
              text: T`Factor both quadratics. For the top, find two numbers that multiply to $-6$ and add to $-1$: they are $-3$ and $2$. For the bottom, two numbers that multiply to $-3$ and add to $-2$: they are $-3$ and $1$.`,
              math: T`f(x)=\frac{(x-3)(x+2)}{(x-3)(x+1)}`,
            },
            {
              text: T`The factor $(x-3)$ is on both the top and the bottom, so it cancels completely. Write the simplified function and remember that $x=3$ is still excluded.`,
              math: T`g(x)=\frac{x+2}{x+1},\quad x\neq 3`,
            },
            {
              text: T`The hole is at $x=3$. Put $3$ into the **simplified** function to get its height.`,
              math: T`g(3)=\frac{3+2}{3+1}=\frac54\ \Rightarrow\ \text{hole at }\left(3,\tfrac54\right)`,
            },
            {
              text: T`The zero comes from the surviving top factor $(x+2)$. It has multiplicity $1$, so the graph crosses. The vertical asymptote comes from the surviving bottom factor $(x+1)$, multiplicity $1$, so opposite directions.`,
              math: T`(-2,0),\qquad x=-1`,
            },
            {
              text: T`The y-intercept. Use the simplified function, $g(0)=\frac{2}{1}=2$. The original function gives the same value, $\frac{-6}{-3}=2$, because $x=0$ is not the hole.`,
              math: T`(0,2)`,
            },
            {
              text: T`The degrees are equal and both leading coefficients are $1$. A hole does not change the HA.`,
              math: T`y=\frac{1}{1}=1`,
            },
          ],
          answer: T`Hole $\left(3,\frac54\right)$; zero $(-2,0)$ (crosses); y-intercept $(0,2)$; VA $x=-1$ (opposite directions); HA $y=1$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-6, 8],
              y: [-6, 6],
              curves: [{ kind: "fn", expr: "(x+2)/(x+1)" }],
              points: [
                { x: 3, y: 1.25, open: true, label: "hole (3, 5/4)" },
                { x: -2, y: 0, label: "(-2, 0)" },
                { x: 0, y: 2, label: "(0, 2)" },
              ],
              vlines: [{ x: -1, label: "x = -1" }],
              hlines: [{ y: 1, label: "y = 1" }],
              caption: T`The graph of example 3. The open circle at $\left(3,\frac54\right)$ is the hole.`,
            },
            caption: T`The graph of example 3. The open circle at $\left(3,\frac54\right)$ is the hole.`,
          },
        },
        {
          type: "example",
          title: "Harder: a hole and a squared asymptote",
          problem: T`Find all key features of $f(x)=\dfrac{3(x+1)(x-4)}{(x+1)(x-2)^2}$.`,
          steps: [
            {
              text: T`The factor $(x+1)$ is on both the top and the bottom, so it cancels. The excluded values of the original are $x=-1$ and $x=2$.`,
              math: T`g(x)=\frac{3(x-4)}{(x-2)^2},\quad x\neq -1`,
            },
            {
              text: T`The hole's height comes from the simplified function: $x-4=-1-4=-5$, so the top is $3(-5)=-15$. The bottom is $(-1-2)^2=(-3)^2=9$. Then $\frac{-15}{9}=-\frac53$.`,
              math: T`g(-1)=\frac{-15}{9}=-\frac53\ \Rightarrow\ \left(-1,-\tfrac53\right)`,
            },
            {
              text: T`The zero is from $(x-4)$, multiplicity $1$, so the graph crosses.`,
              math: T`(4,0)`,
            },
            {
              text: T`The factor $(x-2)^2$ remains on the bottom, so $x=2$ is a vertical asymptote. The multiplicity is $2$ (even), so the graph goes to the same infinity on both sides. Near $x=2$ the top is $3(2-4)=-6<0$ and the bottom is positive, so both sides go **down**.`,
              math: T`x=2`,
            },
            {
              text: T`The y-intercept: top $3(0-4)=-12$, bottom $(0-2)^2=4$, and $\frac{-12}{4}=-3$.`,
              math: T`(0,-3)`,
            },
            {
              text: T`Degrees of the simplified function: top is $1$, bottom is $2$, so $n<d$. (Using the original, both go up by $1$ and give the same answer.)`,
              math: T`y=0`,
            },
          ],
          answer: T`Hole $\left(-1,-\frac53\right)$; zero $(4,0)$ (crosses); y-intercept $(0,-3)$; VA $x=2$ (same direction, down); HA $y=0$.`,
        },
        {
          type: "example",
          title: "Hardest: a slant asymptote",
          problem: T`Find all key features of $f(x)=\dfrac{2x^2-3x-2}{x-1}$, including the slant asymptote.`,
          steps: [
            {
              text: T`Factor the top. Two numbers that multiply to $2\cdot(-2)=-4$ and add to $-3$ are $-4$ and $1$. Split the middle term: $2x^2-4x+x-2=2x(x-2)+1(x-2)=(2x+1)(x-2)$. Nothing matches $(x-1)$, so there are no holes.`,
              math: T`f(x)=\frac{(2x+1)(x-2)}{x-1}`,
            },
            {
              text: T`Zeros: set $2x+1=0$ to get $x=-\frac12$, and $x-2=0$ to get $x=2$. Each has multiplicity $1$, so the graph crosses at both.`,
              math: T`\left(-\tfrac12,0\right),\ (2,0)`,
            },
            {
              text: T`y-intercept: $f(0)=\frac{-2}{-1}=2$.`,
              math: T`(0,2)`,
            },
            {
              text: T`Vertical asymptote from $(x-1)$, multiplicity $1$, so opposite directions. At $x=1.1$, $f\approx-28.8$ and at $x=0.9$, $f\approx30.8$.`,
              math: T`x=1`,
            },
            {
              text: T`The numerator has degree $2$ and the denominator degree $1$. The gap is exactly $1$, so there is **no** horizontal asymptote but there **is** a slant asymptote. Divide with synthetic division by $k=1$ (from $x-1$) using the coefficients $2,\,-3,\,-2$. Bring down $2$; multiply by $1$ and add to $-3$ to get $-1$; multiply by $1$ and add to $-2$ to get $-3$.`,
              math: T`\begin{array}{r|rrr}1&2&-3&-2\\&&2&-1\\\hline&2&-1&-3\end{array}`,
            },
            {
              text: T`The quotient is $2x-1$ and the remainder is $-3$. Keep only the quotient for the line. Check: $(x-1)(2x-1)=2x^2-3x+1$, and adding the remainder $-3$ gives $2x^2-3x-2$.`,
              math: T`f(x)=2x-1-\frac{3}{x-1}\ \Rightarrow\ y=2x-1`,
            },
            {
              text: T`Does the graph cross the slant line? It would need $-\frac{3}{x-1}=0$. A fraction with $-3$ on top is never $0$, so it does not cross.`,
            },
          ],
          answer: T`Zeros $\left(-\frac12,0\right)$ and $(2,0)$ (both cross); y-intercept $(0,2)$; VA $x=1$ (opposite directions); no HA; slant asymptote $y=2x-1$; no holes.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-8, 10],
              y: [-12, 14],
              curves: [
                { kind: "fn", expr: "(2*x^2-3*x-2)/(x-1)" },
                { kind: "fn", expr: "2*x-1", dashed: true, tone: "muted" },
              ],
              points: [
                { x: -0.5, y: 0, label: "(-1/2, 0)" },
                { x: 2, y: 0, label: "(2, 0)" },
                { x: 0, y: 2, label: "(0, 2)" },
              ],
              vlines: [{ x: 1, label: "x = 1" }],
              caption: T`The graph of example 5 with the dashed slant line $y=2x-1$.`,
            },
            caption: T`The graph of example 5 with the dashed slant line $y=2x-1$.`,
          },
        },
        {
          type: "try",
          prompt: T`Find the vertical asymptotes and any hole of $f(x)=\dfrac{(x+3)(x-1)}{(x-1)(x-4)}$.`,
          hint: T`Cancel the common factor first. Cancelled factors give holes.`,
          answer: T`$(x-1)$ cancels, so there is a hole at $x=1$. The simplified function is $g(x)=\frac{x+3}{x-4}$ and $g(1)=\frac{4}{-3}=-\frac43$, so the hole is $\left(1,-\tfrac43\right)$. The only vertical asymptote is $x=4$.`,
        },
        {
          type: "try",
          prompt: T`Find the horizontal asymptote of $f(x)=\dfrac{4x^3-x}{2x^3+5}$ and of $g(x)=\dfrac{7x}{x^2+1}$.`,
          hint: T`Find the degrees first. If they are equal, divide the leading coefficients.`,
          answer: T`For $f$: both degrees are $3$, so $y=\frac{4}{2}=2$. For $g$: the top has degree $1$ and the bottom has degree $2$, so $n<d$ and $y=0$.`,
        },
        {
          type: "try",
          prompt: T`Find the slant asymptote of $f(x)=\dfrac{x^2+x-1}{x+2}$.`,
          hint: T`Use synthetic division with $k=-2$ on the coefficients $1,\,1,\,-1$.`,
          answer: T`Bring down $1$. Multiply $1\cdot(-2)=-2$ and add to $1$ to get $-1$. Multiply $-1\cdot(-2)=2$ and add to $-1$ to get $1$. The quotient is $x-1$ and the remainder is $1$, so $f(x)=x-1+\frac{1}{x+2}$. The slant asymptote is $y=x-1$.`,
        },
        {
          type: "try",
          prompt: T`Does $f(x)=\dfrac{2x^3+3}{x-1}$ have a slant asymptote? Explain.`,
          hint: T`Compare the degrees. How big is the gap?`,
          answer: T`No. The numerator has degree $3$ and the denominator has degree $1$. The gap is $2$, not $1$, so there is neither a horizontal nor a slant asymptote. The ends behave like $2x^2$, a parabola.`,
        },
      ],
    },
    {
      id: "extras",
      title: "Two extra skills: sign checks and building an equation",
      blocks: [
        {
          type: "text",
          text: T`**Sign check between key values.** The graph can only change from above the x-axis to below it at a zero or a vertical asymptote. So the key x-values (zeros and asymptotes) cut the number line into pieces. Test **one** number in each piece and see whether the output is positive or negative.

For $f(x)=\dfrac{x+2}{(x-1)(x-4)}$ the key values are $-2$, $1$ and $4$.

- $x=-3$: $f(-3)=\dfrac{-1}{(-4)(-7)}=-\dfrac{1}{28}$, negative, so the graph is **below** the axis.
- $x=0$: $f(0)=\dfrac{2}{(-1)(-4)}=\dfrac{2}{4}$, positive, so **above**.
- $x=2$: $f(2)=\dfrac{4}{(1)(-2)}=-2$, negative, so **below**.
- $x=5$: $f(5)=\dfrac{7}{(4)(1)}=\dfrac{7}{4}$, positive, so **above**.

The signs go $-,+,-,+$ because every key factor has odd multiplicity. An even-multiplicity factor does not change the sign.`,
        },
        {
          type: "text",
          text: T`**Going backward: write an equation from the features.** Build the factors one feature at a time.

- A **zero** at $a$ puts the factor $(x-a)$ on the **top**.
- A **vertical asymptote** at $b$ puts the factor $(x-b)$ on the **bottom**.
- A **hole** at $c$ puts the same factor $(x-c)$ on **both** the top and the bottom.
- A constant $A$ in front is set by one extra point on the graph.

Example: a zero at $2$, vertical asymptotes at $-1$ and $3$, and the graph passes through $(0,1)$. Start with $f(x)=\dfrac{A(x-2)}{(x+1)(x-3)}$. Put in $x=0$: $f(0)=\dfrac{A(-2)}{(1)(-3)}=\dfrac{2A}{3}$. Set this equal to $1$, so $A=\dfrac32$. The equation is $f(x)=\dfrac{3(x-2)}{2(x+1)(x-3)}$.`,
        },
        {
          type: "try",
          prompt: T`Write a rational function with a zero at $1$, a vertical asymptote at $-2$ and a hole at $x=5$. (Leave the constant $A$ as $1$.)`,
          hint: T`Zero gives a top factor. Asymptote gives a bottom factor. A hole gives the same factor on both.`,
          answer: T`$f(x)=\dfrac{(x-1)(x-5)}{(x+2)(x-5)}$.`,
        },
      ],
    },
    {
      id: "common-mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          text: T`**Calling every zero of the denominator an asymptote.** If the factor cancels completely, it is a hole. Factor and cancel first, then decide.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Counting a cancelled numerator factor as an x-intercept.** At that $x$ the function has no value, so the graph does not touch the axis there. It has a hole.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Using the original function for the hole's y-value.** The original gives $\frac00$. Put the hole's x-value into the simplified function, and write the hole as an ordered pair.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Writing "slant" whenever the top has the bigger degree.** A slant asymptote needs a gap of exactly $1$. With a gap of $2$ or more there is neither HA nor slant.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Thinking a graph can never cross a horizontal asymptote.** It can, in the middle. Example 2 crosses $y=1$ at $x=3.5$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Using "squared or not" instead of odd or even.** $(x-1)^3$ is odd, so it crosses or goes to opposite infinities, just like $(x-1)$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Losing a negative when finding the y-intercept.** $(0-4)$ is $-4$, not $4$. Write each factor's value on its own, then multiply.`,
        },
        {
          type: "table",
          headers: ["Mistake", "Fix"],
          rows: [
            ["Cancelling terms, as in $\\frac{x+5}{x}=5$", "Only factors cancel. $\\frac{x+5}{x}$ cannot be simplified."],
            ["Finding excluded values from the simplified function", "Use the original denominator."],
            ["Including the remainder in the slant line", "The line is the quotient only."],
          ],
        },
      ],
    },
    {
      id: "tests-and-eoc",
      title: "How it shows up on tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            T`**Features tables.** Homework 3 has six tables where you fill in the features for a given function: zeros, pass or bounce, y-intercept, vertical asymptotes, same or opposite, holes, and horizontal asymptote.`,
            T`**Matching.** Four problems give a description of a graph (for example "one hole, a vertical asymptote at $x=-1$, HA $y=1$") and you match it to the correct graph or equation.`,
            T`**Exact notation.** Write intercepts and holes as ordered pairs, vertical asymptotes as $x=a$, horizontal asymptotes as $y=b$.`,
            T`**Calculator checks.** A table showing ERROR at a value means a hole or a vertical asymptote. Only the algebra tells you which.`,
            T`**Likely end-of-course questions.** Pick the graph that matches a rational function, name the asymptotes of a given function, or choose the equation from a list of features. Work through the features template for each choice and eliminate answers that break one feature.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: T`When matching an equation to a graph, check the easiest features first: the vertical asymptotes, then the horizontal asymptote, then a y-intercept. Usually two checks remove all but one choice.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Feature", "How to find it", "Notation", "Remember"],
    rows: [
      ["Factoring and cancelling", "Factor top and bottom, cancel common factors", "Excluded values $x\\neq a$", "Only factors cancel. Use the original denominator for restrictions."],
      ["Zero (x-intercept)", "Set each surviving numerator factor to $0$", "$(a,0)$", "Odd multiplicity crosses, even bounces."],
      ["y-intercept", "Evaluate $f(0)$", "$(0,f(0))$", "None if $x=0$ is excluded. Watch the signs."],
      ["Vertical asymptote", "Set each surviving denominator factor to $0$", "$x=a$", "Odd: opposite infinities. Even: same infinity."],
      ["Hole", "Factor that cancels completely; put $a$ in the simplified function", "$(a,g(a))$, open circle", "Does not change the HA."],
      ["Horizontal asymptote", "Compare degrees: $n<d$ gives $0$; $n=d$ gives $a_n/b_d$", "$y=b$", "The graph can cross it in the middle."],
      ["Slant asymptote", "Divide the numerator by the denominator when $n=d+1$", "$y=mx+b$", "Quotient only. A gap of $2$ or more has none."],
    ],
    caption: T`Run the features template in order and every rational graph becomes a list of simple facts.`,
  },
  practice: [
    "u6.rational-domain.excluded",
    "u6.holes-va.vertical-asymptotes",
    "u6.holes-va.hole-coordinates",
    "u6.holes-va.classify",
    "u6.holes-va.from-graph",
    "u6.horizontal-asymptotes.compare-degrees",
    "u6.horizontal-asymptotes.value",
    "u6.horizontal-asymptotes.match",
    "u6.slant-asymptote.equation",
    "u6.slant-asymptote.which-have",
    "u6.rational-intercepts.x-intercepts",
    "u6.rational-intercepts.y-intercept",
    "u6.rational-intercepts.plot",
    "u6.rational-graph.match-equation",
    "u6.rational-graph.features",
    "u6.rational-graph.plot-key-points",
    "u6.rational-graph.plot-curve",
  ],
};
