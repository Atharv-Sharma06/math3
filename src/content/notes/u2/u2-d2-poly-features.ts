import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u2-d2-poly-features",
  unitId: "u2",
  title: "Polynomial Features (End Behavior and Multiplicity)",
  subtitle: "Read a polynomial's graph from its formula: where the ends go and what happens at each x-intercept.",
  bigIdea: r`A polynomial written in **intercept form** (a product of factors) tells you the shape of its graph before you draw anything. The **degree** and the sign of the number out front tell you where the two ends of the graph go. The **multiplicity** of each zero (how many times its factor repeats) tells you whether the graph passes through, bounces off, or curves through the x-axis there.`,
  before: ["f-signed-arithmetic", "f-exponents-roots", "f-functions", "f-coordinate-plane", "f-polynomials", "f-factoring", "u2-d1-poly-operations"],
  videos: [
    {
      youtubeId: "a5x4lwnvHM0",
      title: "How To Graph Polynomial Functions Using End Behavior, Multiplicity & Zeros",
      seconds: 1228,
      why: r`Shows how to sketch a polynomial's graph using its end behavior, zeros and multiplicities, which is the whole method in these notes. Watch it after **End behavior** and **What multiplicity does at a zero**.`,
    },
    {
      youtubeId: "cADQ4Wk4wFc",
      title: "How To Find The Degree of a Polynomial | Precalculus",
      seconds: 561,
      why: r`Shows how to find the degree of a polynomial. It goes with **The words you need** and **Step 1: find the degree**.`,
    },
    {
      youtubeId: "bb0seGYHUiQ",
      title: "How To Find The Polynomial Function From a Graph",
      seconds: 603,
      why: r`Goes the other way: you start from a graph and write the polynomial that matches it. It is a good follow-up once you are comfortable with **Worked examples**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What this topic is and why you care",
      blocks: [
        {
          type: "text",
          text: r`A graph is a picture of a rule. Each point on it is a pair of numbers $(x,y)$: $x$ is how far right (or left) you go, and $y$ is how far up (or down). You measure from the **origin**, the point $(0,0)$ where the flat line going left and right (the **x-axis**) crosses the line going up and down (the **y-axis**). A pair like $(1,0)$ is called an **ordered pair**: the $x$ comes first, then the $y$. A **function** is a rule that gives exactly one $y$ for each $x$. We write $f(x)$ for "the $y$ the rule gives when the input is $x$".

Some polynomial graphs are hard to draw by plotting many points. You do not need to. If the formula is written as a product of factors, three quick facts let you sketch it:

- **Where the left end and right end go** (up or down).
- **Where the graph touches the x-axis.**
- **What the graph does there:** cross it, or turn back.

On Mr. Gloade's tests you will fill in a table with exactly these facts for factored polynomials, without a calculator. These notes teach you to do that from scratch.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: r`An expression made by adding terms like $3x^2$, $-5x$ and $7$. Each term is a number times $x$ raised to a whole-number power (0, 1, 2, 3, ...).`,
          example: r`$2x^3-4x+1$ is a polynomial. $\dfrac{1}{x}$ and $\sqrt{x}$ are not.`,
        },
        {
          type: "term",
          term: "Factor",
          meaning: r`One of the pieces that are multiplied together to make a product. In $(x-1)(x-3)$, the factors are $(x-1)$ and $(x-3)$.`,
        },
        {
          type: "term",
          term: "Zero (also called root or x-intercept)",
          meaning: r`An input $x$ that makes the output $0$. On the graph it is a point on the x-axis, written $(x,0)$.`,
          example: r`For $f(x)=2(x-1)(x-3)$, $f(1)=2(0)(-2)=0$, so $x=1$ is a zero and $(1,0)$ is on the graph.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Exponent",
          meaning: r`A small raised number that says how many times to multiply a number by itself. $(x-1)^3$ means $(x-1)(x-1)(x-1)$.`,
          example: r`$2^3=2\cdot2\cdot2=8$.`,
        },
        {
          type: "term",
          term: "Intercept form (factored form)",
          meaning: r`A polynomial written as a number times factors of the form $(x-r)$, each raised to a power. It shows the zeros directly.`,
          example: r`$f(x)=2(x-1)^2(x-3)^3$.`,
        },
        {
          type: "term",
          term: "a-value (leading coefficient)",
          meaning: r`The number written out front of all the factors. A **coefficient** is a number that multiplies something. Here only the **sign** of $a$ (positive or negative) matters for the ends of the graph.`,
          example: r`In $f(x)=-0.5(x+4)(x-2)^2$, the a-value is $-0.5$, which is negative.`,
        },
        {
          type: "term",
          term: "Multiplicity",
          meaning: r`How many times a factor appears. It is the exponent on that factor. An unwritten exponent is $1$.`,
          example: r`In $(x-3)^3$, the zero $3$ has multiplicity $3$. In $(x-1)$, the zero $1$ has multiplicity $1$.`,
        },
        {
          type: "term",
          term: "Degree",
          meaning: r`The highest power of $x$ you would get if you multiplied everything out. In intercept form you find it by **adding the multiplicities**.`,
          example: r`$2(x-1)^2(x-3)^3$ has degree $2+3=5$.`,
        },
        {
          type: "term",
          term: "End behavior",
          meaning: r`What the graph does at its far left end and at its far right end. We write "$x\to-\infty$" ("$x$ goes to negative infinity") for moving far to the left, and "$x\to+\infty$" for moving far to the right. Infinity ($\infty$) is not a number. It means "growing without stopping".`,
          example: r`"$x\to+\infty,\ y\to-\infty$" means: far to the right, the graph goes down without stopping.`,
        },
        {
          type: "table",
          headers: ["Degree", "Name"],
          rows: [
            ["1", "Linear"],
            ["2", "Quadratic"],
            ["3", "Cubic"],
            ["4", "Quartic"],
            ["5", "Quintic"],
            ["6 or more", "Say \"6th degree\", \"7th degree\", and so on"],
          ],
          caption: "Mr. Gloade uses these names as answers.",
        },
        {
          type: "term",
          term: "Even and odd numbers",
          meaning: r`Even numbers split into two equal groups: 2, 4, 6, 8, ... Odd numbers do not: 1, 3, 5, 7, ... You will need to know whether the degree and each multiplicity are even or odd.`,
        },
      ],
    },
    {
      id: "investigation",
      title: "The investigation: two functions, one small change",
      blocks: [
        {
          type: "text",
          text: r`In class you graph two functions on a calculator and compare them. They look alike, but one has exponents.

- $f(x)=2(x-1)(x-3)$
- $g(x)=2(x-1)^2(x-3)^3$

**Question to explore:** both have zeros at $x=1$ and $x=3$ and the same $a=2$. What did the exponents change?`,
        },
        {
          type: "visual",
          visual: {
            kind: "polynomial-explorer",
            props: { roots: [1, 3], multiplicities: [2, 3], leading: 2 },
            caption: r`The graph of $g(x)=2(x-1)^2(x-3)^3$. Change the multiplicities in the explorer and watch each zero.`,
          },
        },
        {
          type: "text",
          text: r`Compute a few outputs yourself. Each one is a plug-in: replace $x$ by the number and do the arithmetic.

- $f(0)=2(0-1)(0-3)=2(-1)(-3)=6$.
- $f(2)=2(2-1)(2-3)=2(1)(-1)=-2$.
- $f(4)=2(4-1)(4-3)=2(3)(1)=6$.
- $g(0)=2(0-1)^2(0-3)^3=2(1)(-27)=-54$, because $(-1)^2=1$ and $(-3)^3=(-3)(-3)(-3)=-27$.
- $g(0.5)=2(-0.5)^2(-2.5)^3=2(0.25)(-15.625)=-7.8125$.
- $g(1.5)=2(0.5)^2(-1.5)^3=2(0.25)(-3.375)=-1.6875$.
- $g(2)=2(1)^2(-1)^3=-2$.
- $g(4)=2(3)^2(1)^3=2(9)(1)=18$.`,
        },
        {
          type: "table",
          headers: ["Input $x$", "$g(x)$", "Sign of $g$"],
          rows: [
            ["0", "-54", "negative"],
            ["0.5", "-7.8125", "negative"],
            ["1", "0", "zero (on the axis)"],
            ["1.5", "-1.6875", "negative"],
            ["2", "-2", "negative"],
            ["3", "0", "zero (on the axis)"],
            ["4", "18", "positive"],
          ],
          caption: r`Values of $g(x)=2(x-1)^2(x-3)^3$.`,
        },
        {
          type: "text",
          text: r`**What pattern do you notice?**

- Slightly left of $x=1$, the output is negative. Slightly right of $x=1$ it is **still negative**. The graph reaches the axis and turns back. That is a **bounce**. The factor is $(x-1)^2$, exponent 2.
- Slightly left of $x=3$ the output is negative. Slightly right of $x=3$ it is positive. The graph **crosses** the axis. The factor is $(x-3)^3$, exponent 3.
- For $f$, both exponents are 1, and the graph crosses at both zeros.

So the exponent on a factor decides what the graph does at that zero. The next section explains why.`,
        },
      ],
    },
    {
      id: "multiplicity",
      title: "What multiplicity does at a zero",
      blocks: [
        {
          type: "text",
          text: r`Pick one factor, $(x-r)^m$. Near $x=r$ the other factors are fixed numbers, so the **sign** of the output changes only if the sign of $(x-r)^m$ changes. Check what happens slightly left and slightly right of $r$.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`Left of $r$, the number $x-r$ is **negative**. Right of $r$, it is **positive**. Raise a negative number to an **even** power and you get a positive (for example $(-2)^2=4$), so the sign is the same on both sides: the graph turns back. Raise a negative number to an **odd** power and it stays negative (for example $(-2)^3=-8$), so the sign flips from one side to the other: the graph crosses.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Multiplicity $m$", "Sign change at $r$?", "Mr. Gloade's word", "Shape at the axis"],
              rows: [
                [r`$1$`, "yes", "pass", "goes straight through at a normal slope"],
                [r`even ($2,4,\dots$)`, "no", "bounce", "touches the axis and turns back"],
                [r`odd, $3$ or more`, "yes", "curve", "goes through with a flat spot, like a flattened S"],
              ],
            },
            caption: r`Odd multiplicity always crosses. Multiplicity 1 is called "pass" and odd multiplicity of 3 or more is called "curve".`,
          },
        },
        {
          type: "equation",
          name: "Multiplicity and behavior at a zero",
          latex: r`m=1:\ \text{passes};\qquad m\ \text{even}:\ \text{bounces};\qquad m\ \text{odd},\ m\ge3:\ \text{curves (flattens) through}`,
          inWords: r`If the exponent is 1, the graph passes through the x-axis. If the exponent is even, the graph bounces off the x-axis. If the exponent is odd and at least 3, the graph curves through the x-axis with a flat spot.`,
          symbols: [
            { symbol: "m", meaning: r`the multiplicity: the exponent on the factor $(x-r)$` },
            { symbol: r`\ge`, meaning: r`"is greater than or equal to". $m\ge3$ means $m$ is 3 or more.` },
            { symbol: r`\text{passes, bounces, curves}`, meaning: "Mr. Gloade's three words for what the graph does at the x-axis." },
          ],
          use: r`Sketching the graph near each x-intercept. It applies to real zeros only (zeros that are actual points on the x-axis).`,
          example: r`In $g(x)=2(x-1)^2(x-3)^3$: $m=2$ at $x=1$ is even, so bounce. $m=3$ at $x=3$ is odd and at least 3, so curve.`,
          formulaId: "u2.multiplicity-behavior",
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Multiplicity 1 is odd too, but call it **pass**, not "curve". A curve (flat spot) needs an odd multiplicity of **3 or more**. Do not call a multiplicity-1 zero a curve, and do not make a multiplicity-3 zero bounce.`,
        },
        {
          type: "text",
          text: r`**Why a flat spot at multiplicity 3?** Near $x=r$, the graph of $(x-r)^3$ is very close to $0$, much closer than $(x-r)$ alone. Try $x-r=0.1$: then $(x-r)^3=0.001$. The curve hugs the axis, so it looks flat, then crosses.`,
        },
      ],
    },
    {
      id: "intercept-form",
      title: "Reading intercept form",
      blocks: [
        {
          type: "equation",
          name: "Intercept (factored) form",
          latex: r`f(x)=a\,(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots(x-r_k)^{m_k}`,
          inWords: r`The function of $x$ equals a number $a$ times the first factor to a power, times the second factor to a power, and so on.`,
          symbols: [
            { symbol: r`f(x)`, meaning: r`the output of the function for the input $x$. Read it "f of x". It does not mean $f$ times $x$.` },
            { symbol: "a", meaning: r`the number out front (leading coefficient). Its sign sets the end behavior.` },
            { symbol: r`r_1,\ r_2,\ \dots,\ r_k`, meaning: r`the zeros. The small number below $r$ is a **subscript**, a label that says which zero (the first, the second, ...).` },
            { symbol: r`m_1,\ m_2,\ \dots,\ m_k`, meaning: "the multiplicities (the exponents on each factor)." },
            { symbol: r`k`, meaning: "how many different factors there are." },
            { symbol: r`\cdots`, meaning: "\"and so on\": more factors of the same kind." },
          ],
          use: r`Reading zeros, multiplicities, degree and end behavior at a glance. If no $a$ is written, then $a=1$.`,
          example: r`$f(x)=2(x-1)^2(x-3)^3$: $a=2$, $r_1=1$ with $m_1=2$, $r_2=3$ with $m_2=3$.`,
          formulaId: "u2.intercept-form",
        },
        {
          type: "text",
          text: r`**Finding a zero from a factor.** A zero makes the factor equal to $0$. So set the factor equal to $0$ and solve:

$$x-r=0\quad\Rightarrow\quad x=r.$$

For $(x-1)$: $x-1=0$, so add $1$ to both sides, giving $x=1$. For $(x+4)$: $x+4=0$, so subtract $4$ from both sides, giving $x=-4$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`The zero has the **opposite sign** from the number inside the factor. $(x+4)$ gives the zero $-4$, not $4$. If you are unsure, set the factor to $0$ and solve.`,
        },
        {
          type: "text",
          text: r`**A factor with only $x$.** The factor $x$ alone is $(x-0)^1$, so it gives the zero $0$ with multiplicity $1$. Do not skip it when you add up the degree.`,
        },
        {
          type: "try",
          prompt: r`For $f(x)=4(x-5)(x+2)^3$, list each zero and its multiplicity.`,
          answer: r`$x-5=0$ gives the zero $5$ with multiplicity $1$. $x+2=0$ gives the zero $-2$ with multiplicity $3$.`,
          hint: r`Set each factor equal to $0$ and solve. The exponent is the multiplicity.`,
        },
      ],
    },
    {
      id: "degree",
      title: "Step 1: find the degree",
      blocks: [
        {
          type: "text",
          text: r`The **degree** is the highest power of $x$ after you multiply everything out. You do not need to multiply. When you multiply factors, the exponents of $x$ **add**. For example $x^2\cdot x^3=x^5$, because $x^2=x\cdot x$ and $x^3=x\cdot x\cdot x$, so together there are five $x$'s. Each factor $(x-r)^m$ contributes $x^m$ as its highest power, so the degree is the sum of the multiplicities.`,
        },
        {
          type: "equation",
          name: "Degree from intercept form",
          latex: r`n=m_1+m_2+\cdots+m_k`,
          inWords: r`The degree equals the multiplicity of the first zero plus the multiplicity of the second zero, and so on.`,
          symbols: [
            { symbol: "n", meaning: "the degree of the polynomial." },
            { symbol: r`m_1,\ m_2,\ \dots,\ m_k`, meaning: "the multiplicities (exponents) of the factors." },
            { symbol: "+", meaning: "add them. Do not count factors; add exponents." },
          ],
          use: r`Any polynomial in intercept form with linear factors $(x-r)$. The number $a$ does not change the degree.`,
          example: r`$2(x-1)^2(x-3)^3$: $n=2+3=5$. The leading term when multiplied out is $2x^2\cdot x^3=2x^5$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Calling $2(x-1)^2(x-3)^3$ a "cubic" because the biggest exponent is 3, or because there are two factors, is a very common mistake. The degree is $2+3=5$, a quintic.`,
        },
        {
          type: "equation",
          name: "Counting zeros (Fundamental Theorem of Algebra)",
          latex: r`\deg f=n\ \Longrightarrow\ f\ \text{has exactly } n \text{ complex zeros, counting multiplicity}`,
          inWords: r`A polynomial of degree $n$ has exactly $n$ zeros if you count each repeated zero once for every time it repeats and include complex zeros.`,
          symbols: [
            { symbol: r`\deg f`, meaning: r`the degree of $f$, written "deg".` },
            { symbol: "n", meaning: "the degree (at least 1)." },
            { symbol: r`\Longrightarrow`, meaning: "\"leads to\" or \"means\"." },
            { symbol: r`\text{complex zeros}`, meaning: r`zeros that may be non-real numbers (they use $i$, and you meet them in a later lesson). Non-real zeros are not points on the x-axis.` },
          ],
          use: r`Check that you have found every zero. In intercept form all zeros are real, so the zeros counted with multiplicity add up to the degree.`,
          example: r`$2(x-1)^2(x-3)^3$ has degree 5: the zeros are $1,1,3,3,3$, which is $5$ zeros. But the graph has only $2$ x-intercepts.`,
          formulaId: "u2.fundamental-theorem",
        },
        {
          type: "try",
          prompt: r`What is the degree of $f(x)=4(x-1)^2(x+5)^3\,x$? Name it.`,
          answer: r`The factor $x$ has multiplicity $1$, so $n=2+3+1=6$. It is a 6th degree polynomial.`,
          hint: r`Add every exponent. A factor with no exponent written has exponent $1$.`,
        },
      ],
    },
    {
      id: "end-behavior",
      title: "End behavior",
      blocks: [
        {
          type: "text",
          text: r`Look at the picture first. The parent graphs are the simplest polynomials of each kind: $y=x^2$ (a U), $y=x^3$ (rises left to right), $y=-x^2$ (an upside-down U) and $y=-x^3$ (falls left to right).`,
        },
        {
          type: "visual",
          visual: { kind: "end-behavior-explorer", caption: r`Change the degree and the sign of $a$ and watch both ends.` },
        },
        {
          type: "text",
          text: r`**Why only the highest power matters.** Far from the origin (far to the left or far to the right), the highest power of $x$ is much bigger than all the others. Take $p(x)=x^3-5x^2$ and compute:

- $x=10$: $p=1000-500=500$. The $x^3$ part, $1000$, is already the bigger part.
- $x=100$: $p=1{,}000{,}000-50{,}000=950{,}000$. The $x^3$ part is almost all of it.
- $x=1000$: $p=1{,}000{,}000{,}000-5{,}000{,}000=995{,}000{,}000$.

The leading term takes over, so the ends of any polynomial look like the ends of its highest-power term $ax^n$. Two things decide it: whether $n$ is **even or odd**, and whether $a$ is **positive or negative**.`,
        },
        {
          type: "list",
          items: [
            r`**Even degree:** $x^n$ is positive for both big positive and big negative $x$ (for example $(-100)^2=10{,}000$). So **both ends go the same way**.`,
            r`**Odd degree:** $x^n$ has the same sign as $x$ (for example $(-100)^3=-1{,}000{,}000$). So the **ends go opposite ways**.`,
            r`**$a>0$:** keep that picture. **$a<0$:** flip it upside down (multiplying by a negative number reverses the sign).`,
          ],
        },
        {
          type: "table",
          headers: ["Degree", r`$a>0$`, r`$a<0$`, "Reference graph"],
          rows: [
            ["Even degree", r`left up, right up: $x\to-\infty,\ y\to+\infty$ and $x\to+\infty,\ y\to+\infty$`, r`left down, right down: $x\to-\infty,\ y\to-\infty$ and $x\to+\infty,\ y\to-\infty$`, r`$y=x^2$ and $y=-x^2$`],
            ["Odd degree", r`left down, right up: $x\to-\infty,\ y\to-\infty$ and $x\to+\infty,\ y\to+\infty$`, r`left up, right down: $x\to-\infty,\ y\to+\infty$ and $x\to+\infty,\ y\to-\infty$`, r`$y=x^3$ and $y=-x^3$`],
          ],
          caption: "Write end behavior on two lines: left first, then right.",
        },
        {
          type: "equation",
          name: "End behavior of a polynomial",
          latex: r`\begin{array}{c|cc} & a>0 & a<0\\ \hline n\text{ even} & \text{left }\uparrow,\ \text{right }\uparrow & \text{left }\downarrow,\ \text{right }\downarrow\\ n\text{ odd} & \text{left }\downarrow,\ \text{right }\uparrow & \text{left }\uparrow,\ \text{right }\downarrow\end{array}`,
          inWords: r`If the degree is even and $a$ is positive, both ends go up. If the degree is even and $a$ is negative, both ends go down. If the degree is odd and $a$ is positive, the left end goes down and the right end goes up. If the degree is odd and $a$ is negative, the left end goes up and the right end goes down.`,
          symbols: [
            { symbol: "a", meaning: r`the leading coefficient (the number out front). Only its **sign** matters, not its size.` },
            { symbol: "n", meaning: "the degree of the polynomial." },
            { symbol: r`\uparrow`, meaning: r`$y\to+\infty$ at that end: the graph rises without stopping.` },
            { symbol: r`\downarrow`, meaning: r`$y\to-\infty$ at that end: the graph falls without stopping.` },
            { symbol: r`\text{left, right}`, meaning: r`left means $x\to-\infty$ (far left). Right means $x\to+\infty$ (far right).` },
          ],
          use: r`Any polynomial that is not a constant. In intercept form the degree is the sum of the multiplicities and $a$ is the number out front.`,
          example: r`$f(x)=-2x^5+5x^3+10$ has degree $5$ (odd) and $a=-2<0$, so it behaves like $y=-x^3$: $x\to-\infty,\ y\to+\infty$ and $x\to+\infty,\ y\to-\infty$. Check: $f(10)=-200{,}000+5000+10=-194{,}990$ (down on the right) and $f(-10)=200{,}000-5000+10=195{,}010$ (up on the left).`,
          formulaId: "u2.end-behavior-rule",
        },
        {
          type: "callout",
          tone: "warning",
          text: r`The **size** of $a$ never changes the end behavior. If $a=0.001$, the graph does not flatten out toward $0$. A tiny positive number times a number that grows without stopping still grows without stopping. Look only at the sign.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Say "$y$ goes to $+\infty$" or "$y$ goes to $-\infty$" for the ends. Avoid "increasing" and "decreasing", which also describe intervals in the middle of a graph. Every non-constant polynomial has both ends going to $+\infty$ or $-\infty$. It never levels off at a specific number.`,
        },
        {
          type: "try",
          prompt: r`Describe the end behavior of $f(x)=-3(x-2)^2(x+1)^3$ on two lines.`,
          answer: r`Degree $=2+3=5$ (odd) and $a=-3<0$, so it behaves like $y=-x^3$. $x\to-\infty,\ y\to+\infty$ and $x\to+\infty,\ y\to-\infty$.`,
          hint: r`Add the multiplicities first. Then look at the sign of $a$, not the factors.`,
        },
      ],
    },
    {
      id: "method",
      title: "The step-by-step method",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            r`**Read $a$.** It is the number outside the factors. Note only its sign.`,
            r`**Find the degree.** Add all the exponents. Name it if asked (cubic, quartic, ...).`,
            r`**State the end behavior** using the table: even or odd degree, and the sign of $a$. Write two lines.`,
            r`**List the zeros.** Set each factor equal to $0$ and solve. Write each as a point $(r,0)$.`,
            r`**Read each multiplicity** and name what the graph does: pass (1), bounce (even), curve (odd, 3 or more).`,
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Read the sign of $a$ from the number **out front**, never from a factor such as $(x-3)$. A factor is not the a-value.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Two simple zeros",
          problem: r`For $f(x)=2(x-1)(x-3)$, give the degree, end behavior, and the zeros with what the graph does at each.`,
          steps: [
            { text: r`Add the multiplicities to get the degree. Both factors have the unwritten exponent $1$.`, math: r`n=1+1=2\ \text{(quadratic)}` },
            { text: r`The number out front is $a=2$, which is positive. The degree is even, so both ends go up.`, math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to+\infty` },
            { text: r`Set the first factor to $0$ and add $1$ to both sides.`, math: r`x-1=0\ \Rightarrow\ x=1` },
            { text: r`Set the second factor to $0$ and add $3$ to both sides.`, math: r`x-3=0\ \Rightarrow\ x=3` },
            { text: r`Both multiplicities are $1$, so the graph passes through at each zero.`, math: r`(1,0)\ \text{pass},\quad(3,0)\ \text{pass}` },
          ],
          answer: r`Degree 2 (quadratic); both ends up; zeros $(1,0)$ and $(3,0)$, both pass.`,
        },
        {
          type: "example",
          title: "Negative a, mixed multiplicities",
          problem: r`For $g(x)=-0.5(x+4)(x-2)^2$, give the degree, end behavior and the behavior at each zero.`,
          steps: [
            { text: r`Add the multiplicities: the factor $(x+4)$ has exponent $1$ and $(x-2)^2$ has exponent $2$.`, math: r`n=1+2=3\ \text{(cubic)}` },
            { text: r`The degree is odd and $a=-0.5$ is negative, so it matches $y=-x^3$: left up, right down. Only the sign mattered, not the $0.5$.`, math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to-\infty` },
            { text: r`Set $x+4=0$ and subtract $4$ from both sides. The multiplicity is $1$, so the graph passes.`, math: r`x=-4:\ (-4,0)\ \text{pass}` },
            { text: r`Set $x-2=0$ and add $2$ to both sides. The multiplicity is $2$ (even), so the graph bounces.`, math: r`x=2:\ (2,0)\ \text{bounce}` },
            { text: r`Check with numbers: $g(-100)=-0.5(-96)(-102)^2=499{,}392$ is large and positive on the left, and $g(100)=-0.5(104)(98)^2=-499{,}408$ is large and negative on the right.`, math: r`g(-100)=499{,}392,\quad g(100)=-499{,}408` },
          ],
          answer: r`Cubic; left up, right down; passes at $(-4,0)$ and bounces at $(2,0)$.`,
        },
        {
          type: "example",
          title: "Three zeros, degree 6",
          problem: r`For $h(x)=0.02(x+6)^3(x-1)^2(x-5)$, find the degree, end behavior and behavior at every zero.`,
          steps: [
            { text: r`Add the multiplicities: $3+2+1$.`, math: r`n=6\ \text{(6th degree)}` },
            { text: r`The degree is even and $a=0.02$ is positive, so it behaves like $y=x^2$: both ends up. A small $a$ is still positive.`, math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to+\infty` },
            { text: r`$x+6=0$ gives $x=-6$. The multiplicity is $3$ (odd, at least 3), so the graph curves through with a flat spot.`, math: r`(-6,0)\ \text{curve}` },
            { text: r`$x-1=0$ gives $x=1$. The multiplicity is $2$, so the graph bounces.`, math: r`(1,0)\ \text{bounce}` },
            { text: r`$x-5=0$ gives $x=5$. The multiplicity is $1$, so the graph passes.`, math: r`(5,0)\ \text{pass}` },
            { text: r`Check the signs of $h$ between zeros: $h(-7)=15.36$ (positive), $h(-5)=-7.2$ (negative), $h(0)=-21.6$ (negative), $h(3)=-116.64$ (negative), $h(6)=864$ (positive). The sign changes at $-6$ and $5$ (cross) and stays negative on both sides of $1$ (bounce).`, math: r`+\ \xrightarrow{-6}\ -\ \xrightarrow{1}\ -\ \xrightarrow{5}\ +` },
          ],
          answer: r`6th degree; both ends up; curves at $-6$, bounces at $1$, passes at $5$.`,
        },
        {
          type: "example",
          title: "High degree and a standard-form check",
          problem: r`(a) For $p(x)=-\tfrac{1}{10}\,x\,(x+3)^4(x-7)^3$, give the degree, end behavior and behavior at each zero. (b) Give the end behavior of $q(x)=-2x^5+5x^3+10$.`,
          steps: [
            { text: r`The factor $x$ is $(x-0)^1$, so the zero $0$ has multiplicity $1$. Add all exponents.`, math: r`n=1+4+3=8` },
            { text: r`The degree is even and $a=-\tfrac1{10}$ is negative, so it behaves like $y=-x^2$: both ends down.`, math: r`x\to-\infty,\ y\to-\infty;\quad x\to+\infty,\ y\to-\infty` },
            { text: r`$x=0$ has multiplicity $1$, so it passes.`, math: r`(0,0)\ \text{pass}` },
            { text: r`$x+3=0$ gives $x=-3$ with multiplicity $4$ (even), so it bounces.`, math: r`(-3,0)\ \text{bounce}` },
            { text: r`$x-7=0$ gives $x=7$ with multiplicity $3$ (odd, at least 3), so it curves.`, math: r`(7,0)\ \text{curve}` },
            { text: r`For (b), the polynomial is already multiplied out, so the degree is its highest power, $5$ (odd). The leading coefficient is $-2$ (negative), so it behaves like $y=-x^3$.`, math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to-\infty` },
          ],
          answer: r`(a) 8th degree, both ends down; pass at $0$, bounce at $-3$, curve at $7$. (b) Left up, right down.`,
        },
        {
          type: "try",
          prompt: r`For $f(x)=0.2(x+1)^2(x-4)^3(x-6)$, give the degree, end behavior, and the behavior at each zero.`,
          answer: r`Degree $2+3+1=6$. $a=0.2>0$ and the degree is even, so both ends go up. Zero $-1$ (multiplicity 2): bounce. Zero $4$ (multiplicity 3): curve. Zero $6$ (multiplicity 1): pass.`,
          hint: r`Even degree, positive $a$: use $y=x^2$ as the reference.`,
        },
        {
          type: "try",
          prompt: r`A graph has both ends going down and touches the x-axis at $x=3$ and turns back. Which could be its formula: $-(x-3)^2$ or $(x-3)^2$?`,
          answer: r`$-(x-3)^2$. Both ends down means an even degree with negative $a$. The exponent $2$ at $x=3$ is even, so it bounces.`,
          hint: r`Both ends the same direction means even degree. Down means $a<0$.`,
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
            [r`Using the size of $a$ (0.001 vs 2).`, "Any positive number times a growing number still grows. Only the sign matters.", "Check only the sign of $a$."],
            [r`Counting factors for the degree.`, "Each factor adds its exponent to the degree.", "Add the exponents."],
            [r`Reading $(x+4)$ as a zero at $4$.`, r`$x+4=0$ gives $x=-4$.`, "Set the factor to $0$ and solve."],
            [r`Calling a multiplicity-1 zero a "curve".`, "Odd multiplicity crosses; only 3 or more has a flat spot.", "1 is pass, even is bounce, odd 3 or more is curve."],
            [r`Writing a negative cubic as "left down, right up".`, r`That is $y=x^3$. A negative $a$ flips it.`, r`Sketch $y=-x^3$: left up, right down.`],
            [r`Forgetting the factor $x$ when finding the degree.`, r`$x$ is $(x-0)^1$ and adds $1$.`, "Count every factor."],
          ],
        },
      ],
    },
    {
      id: "tests",
      title: "How it shows up on Mr. Gloade's tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            r`**Homework-style table:** for six factored polynomials, fill in the a-value, degree, end behavior, zeros with multiplicities and what happens, **without a calculator**. The hardest items combine multiplicity 3 or 4 with a negative $a$.`,
            r`**Write ends on two lines**, left then right: "$x\to-\infty,\ y\to\dots$" and "$x\to+\infty,\ y\to\dots$".`,
            r`**Write zeros as ordered pairs** such as $(1,0)$. Use the words pass, bounce and curve.`,
            r`**End-of-course test:** matching a factored polynomial to its graph. Rule out graphs with the wrong ends first, then check bounce versus cross at each zero.`,
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      [r`**Zero**`, r`Set the factor $(x-r)$ equal to $0$. Point $(r,0)$.`, r`$(x+4)$ gives $(-4,0)$.`],
      [r`**Degree**`, "Add all the exponents (multiplicities).", r`$2(x-1)^2(x-3)^3$: $2+3=5$.`],
      [r`**End behavior**`, r`Even degree: ends match. Odd degree: ends opposite. $a<0$ flips.`, r`$-3(x-2)^2(x+1)^3$: odd, $a<0$, left up, right down.`],
      [r`**Multiplicity 1**`, "Pass straight through.", r`$(x-5)$`],
      [r`**Even multiplicity**`, "Bounce (touch and turn back).", r`$(x-1)^2$`],
      [r`**Odd multiplicity, 3 or more**`, "Curve through with a flat spot.", r`$(x-3)^3$`],
      [r`**Counting zeros**`, "A degree $n$ polynomial has $n$ zeros counting multiplicity.", r`Degree 5 gives 5 zeros, but maybe fewer x-intercepts.`],
    ],
    caption: r`Only the sign of $a$ matters for the ends, never its size.`,
  },
  practice: [
    "u2.end-behavior.statements",
    "u2.end-behavior.match",
    "u2.end-behavior.select-all",
    "u2.zeros-multiplicity.list-zeros",
    "u2.zeros-multiplicity.behavior-match",
    "u2.zeros-multiplicity.degree-and-intercepts",
  ],
};
