import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u2-d4-writing-polynomials",
  unitId: "u2",
  title: "Writing Polynomials",
  subtitle: "Build a polynomial from its zeros, its shape and one extra point.",
  bigIdea: r`**Writing a polynomial** means building the formula of a function when you are told where its graph crosses or touches the x-axis. Each of those places (a **zero**) becomes a **factor**, the way the graph behaves there (pass, bounce or curve) becomes an **exponent**, and one extra point tells you how tall to stretch the graph. This is the reverse of reading a polynomial, and it is the main skill behind Mr. Gloade's polynomial tests and the EOC questions that ask you to "write a function" for a graph.`,
  before: [
    "f-signed-arithmetic",
    "f-exponents-roots",
    "f-polynomials",
    "f-factoring",
    "u2-d1-poly-operations",
    "u2-d2-poly-features",
    "u2-d3-graphing-polynomials",
  ],
  videos: [
    {
      youtubeId: "vu0JmblDgog",
      title: "Writing Polynomial Functions With Given Zeros | Precalculus",
      seconds: 1020,
      why: r`This video shows how to build a polynomial when you are told its zeros. Watch it after **Turning zeros into factors** and **Method: write a polynomial from zeros**.`,
    },
    {
      youtubeId: "bb0seGYHUiQ",
      title: "How To Find The Polynomial Function From a Graph",
      seconds: 603,
      why: r`This video shows how to write the formula that matches a graph. It goes with **Writing a polynomial from a graph**.`,
    },
    {
      youtubeId: "a5x4lwnvHM0",
      title: "How To Graph Polynomial Functions Using End Behavior, Multiplicity & Zeros",
      seconds: 1228,
      why: r`This video goes the other way: it starts from a formula and draws the graph using zeros, multiplicity and end behavior. It helps with **Pass, bounce and curve** and the end behavior table in **Writing a polynomial from a graph**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What writing a polynomial means and why you care",
      blocks: [
        {
          type: "text",
          text: r`In earlier lessons you were given a polynomial and asked what its graph looks like. Now you go the other way. You are given a description or a graph, and you must write the formula.

You can do this because a polynomial can be written as a **product of factors** (pieces that are multiplied together), and each factor shows one place where the graph meets the x-axis (the flat horizontal line on a graph). If you know the places, you can write the factors.

Three words describe what a graph does at such a place. It **passes** if it goes straight through the axis. It **bounces** if it touches the axis and turns back. It **curves** if it flattens out and then goes through. Each one is explained in detail in **Pass, bounce and curve**.`,
        },
        {
          type: "text",
          text: r`The job always has the same parts:

- **Zeros:** where the graph meets the x-axis. They become factors.
- **Pass, bounce or curve:** what the graph does at each zero. This becomes an exponent on the factor.
- **Degree:** the highest power in the polynomial. The exponents must add up to it.
- **One extra point:** tells you the number out front (the $a$-value). If there is no extra point, use $a=1$.`,
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Writing a polynomial is reading intercept form backward. Zeros go in the factors, behavior goes in the exponents, and one point sets the stretch.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Polynomial",
          meaning: r`An expression that is a sum of terms. Each term is a number times $x$ raised to a whole-number power ($0,1,2,3,\ldots$).`,
          example: r`$x^3-4x^2-7x+10$ is a polynomial.`,
        },
        {
          type: "term",
          term: "Degree",
          meaning: r`The highest power of $x$ once the polynomial is multiplied out. Degree $2$ is a **quadratic**, $3$ a **cubic**, $4$ a **quartic**, $5$ a **quintic**, and $6$ a **sixth-degree** polynomial.`,
          example: r`$x^4-9x^3+23x^2-3x-36$ has degree $4$, so it is a quartic.`,
        },
        {
          type: "term",
          term: "Zero (root, x-intercept)",
          meaning: r`An $x$-value that makes the function equal $0$. On the graph it is a point where the curve meets the x-axis. These three names (zero, root, x-intercept) mean the same thing in this lesson.`,
          example: r`For $f(x)=(x-3)(x+1)$, $f(3)=0\cdot4=0$, so $3$ is a zero. The point is $(3,0)$.`,
        },
        {
          type: "term",
          term: "Factor",
          meaning: r`A piece that is multiplied with other pieces. In $(x+2)(x-1)$ the factors are $(x+2)$ and $(x-1)$. If any factor is $0$, the whole product is $0$.`,
        },
        {
          type: "term",
          term: "Multiplicity",
          meaning: r`The number of times a factor appears, which is the exponent on that factor. It tells you how the graph behaves at that zero.`,
          example: r`In $(x-3)^2(x+1)$, the zero $3$ has multiplicity $2$ and the zero $-1$ has multiplicity $1$.`,
        },
        {
          type: "term",
          term: "Leading coefficient ($a$)",
          meaning: r`The number multiplied in front of the factors. It sets the **vertical stretch** (how tall the graph is) and the **sign** (whether the right end goes up or down).`,
        },
        {
          type: "term",
          term: "Intercept form (factored form)",
          meaning: r`A polynomial written as $a$ times a product of factors $(x-r)$ with exponents. It shows the zeros at a glance.`,
          example: r`$f(x)=2(x-1)^2(x+4)^3$.`,
        },
        {
          type: "term",
          term: "Standard form",
          meaning: r`The polynomial multiplied out, with terms written from the highest power down to the plain number.`,
          example: r`$x^3-4x^2-7x+10$.`,
        },
        {
          type: "term",
          term: "End behavior",
          meaning: r`What the graph does at the far left and far right. It is decided only by the degree (even or odd) and the sign of $a$.`,
        },
      ],
    },
    {
      id: "pass-bounce-curve",
      title: "Pass, bounce and curve",
      blocks: [
        {
          type: "text",
          text: r`Mr. Gloade describes the graph at each zero with one of three words. Look at the picture first. The graph below is $f(x)=0.05\,(x+3)(x-1)^2(x-3)^3$, which shows all three behaviors at once.`,
        },
        {
          type: "visual",
          visual: {
            kind: "polynomial-explorer",
            props: { roots: [-3, 1, 3], multiplicities: [1, 2, 3], leading: 0.05 },
            caption: r`Zero $-3$ has exponent $1$: the graph passes straight through. Zero $1$ has exponent $2$: it bounces. Zero $3$ has exponent $3$: it flattens and curves through.`,
          },
        },
      ],
      subsections: [
        {
          id: "behavior-table",
          title: "What each exponent does",
          blocks: [
            {
              type: "table",
              headers: ["Word", "Exponent (multiplicity)", "What the graph does at the zero", "Example factor"],
              rows: [
                ["**Passes** (crosses)", r`$1$`, "Goes straight through the x-axis like a line.", r`$(x-2)$`],
                ["**Bounces** (touches)", r`$2$, or any even number`, "Touches the x-axis and turns back the way it came.", r`$(x-2)^2$`],
                ["**Curves** (flattens through)", r`$3$, or any odd number of at least $3$`, "Flattens out, then crosses through the x-axis.", r`$(x-2)^3$`],
              ],
              caption: r`A multiplicity of $1$ is called "pass", not "curve", even though $1$ is odd.`,
            },
            {
              type: "equation",
              name: "Multiplicity and behavior at a zero",
              latex: r`m=1:\ \text{passes};\qquad m\ \text{even}:\ \text{bounces};\qquad m\ \text{odd},\ m\ge3:\ \text{curves through}`,
              formulaId: "u2.multiplicity-behavior",
              inWords: r`If the exponent is $1$, the graph passes through. If it is an even number, the graph bounces. If it is an odd number that is at least $3$, the graph flattens and curves through.`,
              symbols: [
                { symbol: "m", meaning: r`The multiplicity of a zero: the exponent on its factor $(x-r)$.` },
                { symbol: r`\ge`, meaning: r`"Is greater than or equal to". $m\ge3$ means $m$ is $3$ or more.` },
                { symbol: r`\text{even},\ \text{odd}`, meaning: r`Even numbers are $2,4,6,\ldots$. Odd numbers are $1,3,5,\ldots$.` },
              ],
              use: r`Use it in both directions: to pick an exponent from the words in a problem, or to name the behavior from an exponent. It applies to real zeros, which are the ones you can see on the graph.`,
              example: r`In $g(x)=-\tfrac12(x+4)(x-2)^2$: the zero $-4$ has $m=1$, so the graph passes. The zero $2$ has $m=2$ (even), so the graph bounces.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why does an even exponent make a bounce? Take $(x-2)^2$. A number squared is never negative, so this factor is $0$ at $x=2$ and positive on both sides of it. It does not change sign, so the graph cannot cross the axis there. For $(x-2)^3$, a cube keeps the sign of the number: negative for $x<2$ and positive for $x>2$. The sign changes, so the graph crosses. The cube is also very small near $x=2$, which is why the graph flattens there.`,
            },
          ],
        },
      ],
    },
    {
      id: "zeros-to-factors",
      title: "Turning zeros into factors",
      blocks: [
        {
          type: "text",
          text: r`A factor must equal $0$ when $x$ is the zero. To make $x-r$ equal $0$ at $x=r$, subtract the zero. That means the sign **flips** when you move from the zero to the factor.`,
        },
        {
          type: "equation",
          name: "Zero to factor",
          latex: r`\text{zero } x=r\ \Longrightarrow\ \text{factor } (x-r)`,
          inWords: r`If $r$ is a zero, then $x$ minus $r$ is a factor.`,
          symbols: [
            { symbol: "x", meaning: "The input variable of the function." },
            { symbol: "r", meaning: r`A zero: the number $x$ must equal for the graph to meet the x-axis. It can be positive, negative or $0$.` },
            { symbol: r`\Longrightarrow`, meaning: r`"Leads to". The statement on the left gives the statement on the right.` },
            { symbol: "(x-r)", meaning: r`The factor. When $x=r$ it becomes $r-r=0$.` },
          ],
          use: r`Use it once for every zero you are given, and write the factor with the opposite sign of the zero.`,
          example: r`Zero $4$: factor $(x-4)$. Zero $-8$: factor $(x-(-8))=(x+8)$, because subtracting a negative adds. Zero $0$: factor $(x-0)=x$.`,
        },
        {
          type: "table",
          headers: ["Zero", "Check: factor equals 0 at the zero", "Factor"],
          rows: [
            [r`$5$`, r`$5-5=0$`, r`$(x-5)$`],
            [r`$-8$`, r`$-8+8=0$`, r`$(x+8)$`],
            [r`$0$`, r`$0$`, r`$x$`],
            [r`$\tfrac12$`, r`$\tfrac12-\tfrac12=0$`, r`$\left(x-\tfrac12\right)$`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`A zero of $-8$ gives the factor $(x+8)$, never $(x-8)$. To avoid the mistake, test your factor: put the zero in for $x$. If you do not get $0$, the sign is wrong.`,
        },
        {
          type: "try",
          prompt: r`Write the factor for each zero: $7$, $-2$, $0$.`,
          answer: r`$(x-7)$, $(x+2)$, and $x$.`,
          hint: r`Subtract the zero from $x$. Subtracting $-2$ is the same as adding $2$.`,
        },
      ],
    },
    {
      id: "intercept-form",
      title: "Intercept form and the degree",
      blocks: [
        {
          type: "text",
          text: r`Put all the factors together, each with its exponent, and put the number $a$ in front. That is intercept form.`,
        },
        {
          type: "equation",
          name: "Intercept (factored) form",
          latex: r`f(x)=a\,(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots(x-r_k)^{m_k}`,
          formulaId: "u2.intercept-form",
          inWords: r`$f$ of $x$ equals $a$ times the first factor to the power $m_1$, times the second factor to the power $m_2$, and so on up to the last factor.`,
          symbols: [
            { symbol: r`f(x)`, meaning: r`Function notation: the output of the function $f$ when the input is $x$. It is read "f of x" and does not mean $f$ times $x$.` },
            { symbol: "a", meaning: r`The leading coefficient: the number out front. It stretches the graph up or down. It is $1$ if the problem gives no $a$-value or point.` },
            { symbol: "r_1,\\ r_2,\\ \\ldots,\\ r_k", meaning: r`The zeros. The small number below the letter is a **subscript**: a label. $r_1$ is "r sub one", the first zero.` },
            { symbol: "m_1,\\ m_2,\\ \\ldots,\\ m_k", meaning: r`The multiplicities (exponents), one for each zero.` },
            { symbol: "k", meaning: "How many different zeros there are." },
            { symbol: r`\cdots`, meaning: "The pattern continues in the same way." },
          ],
          use: r`Use it to build a polynomial from zeros, and to read zeros, multiplicities and degree from a formula. If no $a$-value or point is given, use $a=1$.`,
          example: r`Zeros $-2$ (passes) and $5$ (bounces), $a=1$: $f(x)=(x+2)^1(x-5)^2=(x+2)(x-5)^2$. An exponent of $1$ is not written.`,
        },
        {
          type: "equation",
          name: "Degree from the exponents",
          latex: r`\text{degree}=m_1+m_2+\cdots+m_k`,
          inWords: r`The degree is the sum of all the exponents.`,
          symbols: [
            { symbol: r`\text{degree}`, meaning: r`The highest power of $x$ after multiplying out.` },
            { symbol: "m_1,\\ m_2,\\ \\ldots,\\ m_k", meaning: r`The exponents on the factors, as in intercept form.` },
            { symbol: "k", meaning: "How many different zeros there are." },
            { symbol: "+", meaning: "Add them." },
          ],
          use: r`Use it to check that your exponents match the name in the problem: quartic means they add to $4$, quintic to $5$.`,
          example: r`$(x-3)^3(x-9)^2$: $3+2=5$, so it is a quintic.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why do exponents add? When you multiply out, the highest power comes from multiplying the $x$ in every factor. $(x-3)^3$ supplies $x^3$ and $(x-9)^2$ supplies $x^2$. Then $x^3\cdot x^2=x^{3+2}=x^5$.`,
        },
        {
          type: "equation",
          name: "Fundamental Theorem of Algebra (counting zeros)",
          latex: r`\deg f=n\ \Longrightarrow\ f\ \text{has exactly } n \text{ complex zeros, counting multiplicity}`,
          formulaId: "u2.fundamental-theorem",
          inWords: r`A polynomial of degree $n$ has exactly $n$ zeros if you count each repeated zero as many times as it repeats and you allow complex numbers.`,
          symbols: [
            { symbol: r`\deg f`, meaning: r`The degree of the function $f$.` },
            { symbol: "n", meaning: r`The degree, which must be at least $1$.` },
            { symbol: r`\text{complex zeros}`, meaning: r`Zeros that may be **complex numbers** (numbers with the imaginary unit $i$, where $i^2=-1$). The real zeros are among them. A zero that is not a real number is not an x-intercept, so it never shows on the graph.` },
            { symbol: r`\text{counting multiplicity}`, meaning: r`A zero with exponent $3$ counts as $3$ zeros.` },
          ],
          use: r`Use it to check a list of zeros is complete: a cubic has $3$, a quartic $4$. The graph can show fewer x-intercepts than $n$.`,
          example: r`$(x-3)^2(x+1)(x-4)$ has degree $4$. Its zeros with multiplicity are $3,3,-1,4$, which is $4$ zeros. The graph shows only $3$ different x-intercepts.`,
        },
      ],
    },
    {
      id: "method-from-zeros",
      title: "Method: write a polynomial from zeros",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            r`**List the zeros** and what the graph does at each one (pass, bounce or curve).`,
            r`**Choose an exponent** for each: pass is $1$, bounce is $2$ (or another even number), curve is $3$ (or another odd number of at least $3$).`,
            r`**Check the degree.** Add the exponents. The sum must equal the degree in the problem.`,
            r`**Write each factor** $(x-r)$ with the opposite sign of the zero, and put on its exponent.`,
            r`**Put $a$ in front.** Use $a=1$ unless the problem gives an $a$-value or a point.`,
            r`**Multiply out** only if the problem says "standard form".`,
          ],
        },
      ],
      subsections: [
        {
          id: "extra-degree",
          title: "When the degree is larger than the zeros you are given",
          blocks: [
            {
              type: "text",
              text: r`Sometimes a problem names a degree but gives fewer zeros. For example, "a quartic with zeros $1$ and $-2$". The exponents must still add to $4$, so you decide how to spread the extra degree over the zeros you have.

Valid answers are $(x-1)(x+2)^3$, $(x-1)^2(x+2)^2$ and $(x-1)^3(x+2)$. All three have degree $4$ and zeros at $1$ and $-2$. Mr. Gloade accepts any answer that meets every stated condition.`,
            },
          ],
        },
      ],
    },
    {
      id: "multiplying-out",
      title: "Multiplying out to standard form",
      blocks: [
        {
          type: "equation",
          name: "Standard form of a polynomial",
          latex: r`f(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0`,
          inWords: r`A sum of terms, each a number times a power of $x$, listed from the highest power down to a plain number.`,
          symbols: [
            { symbol: "n", meaning: r`The degree: the highest power.` },
            { symbol: "a_n,\\ a_{n-1},\\ \\ldots,\\ a_0", meaning: r`The **coefficients**: the numbers in front of each power. The subscript matches the power, so $a_2$ goes with $x^2$.` },
            { symbol: "a_0", meaning: r`The constant term (the plain number). It is the $y$-intercept.` },
            { symbol: "x^n", meaning: r`$x$ multiplied by itself $n$ times.` },
          ],
          use: r`Use it when a problem says "write in standard form". Multiply two factors at a time, then combine like terms, then multiply by the next factor. Multiply by $a$ last, and give $a$ to every term.`,
          example: r`$(x+2)(x-1)=x\cdot x+x\cdot(-1)+2\cdot x+2\cdot(-1)=x^2-x+2x-2=x^2+x-2$.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Like terms are terms with the same power of $x$, such as $-x$ and $2x$. You add their coefficients: $-1+2=1$. Terms with different powers cannot be combined. Leave fractions as separate terms, for example $\tfrac{x^3}{2}-\tfrac{3x^2}{2}$.`,
        },
      ],
    },
    {
      id: "solve-for-a",
      title: "Finding the a-value from a point",
      blocks: [
        {
          type: "text",
          text: r`The zeros fix where the graph meets the axis, but many graphs share the same zeros. They differ in how tall or steep they are. The number $a$ fixes that. You find it from one extra point $(x_0,y_0)$ that is on the graph. Here $x_0$ is the input and $y_0$ is the output (the height).`,
        },
        {
          type: "visual",
          visual: {
            kind: "polynomial-explorer",
            props: { roots: [-2, 3], multiplicities: [1, 1], leading: 1.3333 },
            caption: r`Zeros $-2$ and $3$. The point $(1,-8)$ forces $a=\tfrac43$. A different point would give a different height.`,
          },
        },
        {
          type: "equation",
          name: "Solving for the leading coefficient",
          latex: r`a=\dfrac{y_0}{(x_0-r_1)^{m_1}(x_0-r_2)^{m_2}\cdots(x_0-r_k)^{m_k}}`,
          formulaId: "u2.solve-for-a",
          inWords: r`$a$ equals the point's $y$-value divided by the product of the factors with the point's $x$-value put in.`,
          symbols: [
            { symbol: "a", meaning: r`The leading coefficient to find.` },
            { symbol: r`(x_0,\ y_0)`, meaning: r`The extra point. $x_0$ ("x sub zero") is its $x$-value and $y_0$ is its $y$-value.` },
            { symbol: "r_j,\\ m_j", meaning: r`The zeros and their multiplicities. The subscript $j$ stands for "any one of them".` },
            { symbol: "k", meaning: "How many different zeros there are." },
            { symbol: r`\dfrac{\ }{\ }`, meaning: r`A fraction bar means divide.` },
          ],
          use: r`Use it after you have built the factors. In practice you do not memorize it. You write $y_0=a(\ldots)$ with the point put in, then divide both sides by the number multiplying $a$. The point must NOT be a zero. If $x_0$ is a zero, the product is $0$, and every $a$ works.`,
          example: r`Zeros $-2$ and $3$, point $(1,-8)$: the product is $(1+2)(1-3)=3\cdot(-2)=-6$, so $a=\dfrac{-8}{-6}=\dfrac43$.`,
        },
        {
          type: "equation",
          name: "y-intercept of a factored polynomial",
          latex: r`f(0)=a\,(-r_1)^{m_1}(-r_2)^{m_2}\cdots(-r_k)^{m_k}`,
          formulaId: "u2.y-intercept",
          inWords: r`The height where the graph meets the y-axis is $a$ times each factor with $0$ put in for $x$.`,
          symbols: [
            { symbol: "f(0)", meaning: r`The output when the input is $0$. The y-intercept is the point $(0,f(0))$.` },
            { symbol: r`(-r_j)`, meaning: r`Each factor $(x-r_j)$ with $x=0$ gives $0-r_j=-r_j$.` },
            { symbol: "a,\\ m_j", meaning: "As in intercept form." },
            { symbol: "k", meaning: "How many different zeros there are." },
          ],
          use: r`Use it to check your finished function against a labeled y-intercept on a graph. Keep every sign.`,
          example: r`$f(x)=-2(x+1)(x-2)(x-5)$: $f(0)=-2(1)(-2)(-5)=-2\cdot10=-20$.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`Write a factor for each zero, with exponents.`,
            r`Put an $a$ in front.`,
            r`Substitute the point: write $y_0=a(\ldots)$ with $x_0$ in every factor. Use the **factored** form, not the multiplied-out form.`,
            r`Work out each factor on its own, then multiply the numbers.`,
            r`Solve for $a$ by dividing both sides.`,
            r`Write the final function with $a$ in place.`,
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Do not plug the point into the multiplied-out form. It takes much longer and is easy to get wrong. Also do not forget $a$ in the final answer. If you multiply out, give $a$ to every term.`,
        },
      ],
    },
    {
      id: "from-graph",
      title: "Writing a polynomial from a graph",
      blocks: [
        {
          type: "text",
          text: r`Read the graph in this order:

- **Zeros:** read each x-intercept. Each one becomes a factor.
- **Behavior at each zero:** a straight crossing is exponent $1$, a touch-and-turn is $2$, a flat crossing is $3$.
- **End behavior:** this tells you the sign of $a$. Check the ends against your final answer.
- **A marked point:** often the y-intercept (where the graph meets the vertical y-axis). Use it to find $a$ exactly as in the last section.

The number $a$ is not always a whole number. Graphs that are flatter than usual have a fraction such as $a=\tfrac18$ or $a=\tfrac1{10}$, and very flat ones have $a=\tfrac1{100}$. The method is the same: the point gives you $y_0=a(\ldots)$, and you divide.`,
        },
        {
          type: "table",
          headers: ["Degree", "Sign of $a$", "Left end", "Right end"],
          rows: [
            ["Even", "Positive", "Up", "Up"],
            ["Even", "Negative", "Down", "Down"],
            ["Odd", "Positive", "Down", "Up"],
            ["Odd", "Negative", "Up", "Down"],
          ],
          caption: r`Add up the exponents to get the degree, then use the sign of $a$ to check the ends.`,
        },
      ],
      subsections: [
        {
          id: "graph-picture",
          title: "A graph to read",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-5, 5],
                  y: [-8, 8],
                  curves: [{ kind: "fn", expr: "-0.5*(x+2)^2*(x-1)*(x-3)", tone: "accent" }],
                  points: [
                    { x: -2, y: 0, label: "(-2, 0)" },
                    { x: 1, y: 0, label: "(1, 0)" },
                    { x: 3, y: 0, label: "(3, 0)" },
                    { x: 0, y: -6, label: "(0, -6)", tone: "success" },
                  ],
                },
                caption: r`Bounce at $-2$, passes at $1$ and $3$, both ends down, and the point $(0,-6)$. This graph is Example 5 below.`,
              },
            },
          ],
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, easy to hard",
      blocks: [],
      subsections: [
        {
          id: "ex-easy",
          title: "Easy: a cubic from three zeros",
          blocks: [
            {
              type: "example",
              title: "Cubic through $-8$, $-3$ and $4$, in intercept and standard form",
              problem: r`Write a cubic with zeros $-8$, $-3$ and $4$. Give it in intercept form and then in standard form.`,
              steps: [
                { text: r`Each zero becomes a factor with the opposite sign. Three different zeros, each passing through once, gives exponents $1+1+1=3$, a cubic. No $a$ is given, so $a=1$.`, math: r`f(x)=(x+8)(x+3)(x-4)` },
                { text: r`To multiply out, take the first two factors. Multiply each term of $(x+8)$ by each term of $(x+3)$.`, math: r`(x+8)(x+3)=x^2+3x+8x+24` },
                { text: r`Combine the like terms $3x$ and $8x$ because both are powers of $x^1$: $3+8=11$.`, math: r`x^2+11x+24` },
                { text: r`Multiply this by the third factor $(x-4)$. Multiply by $x$, then by $-4$.`, math: r`(x^2+11x+24)(x-4)=x^3+11x^2+24x-4x^2-44x-96` },
                { text: r`Combine like terms: $11x^2-4x^2=7x^2$ and $24x-44x=-20x$.`, math: r`x^3+7x^2-20x-96` },
              ],
              answer: r`$f(x)=(x+8)(x+3)(x-4)=x^3+7x^2-20x-96$.`,
            },
          ],
        },
        {
          id: "ex-medium",
          title: "Medium: choose exponents from the words",
          blocks: [
            {
              type: "example",
              title: "A quintic that curves at $3$ and bounces at $9$",
              problem: r`Write a quintic (degree $5$) in intercept form that curves at $x=3$ and bounces at $x=9$.`,
              steps: [
                { text: r`Curves means an odd exponent of at least $3$. Use $3$ at the zero $3$.`, math: r`(x-3)^3` },
                { text: r`Bounces means an even exponent. Use $2$ at the zero $9$.`, math: r`(x-9)^2` },
                { text: r`Check the degree: the exponents must add to $5$.`, math: r`3+2=5` },
                { text: r`Multiply the factors and use $a=1$ because no point is given.`, math: r`f(x)=(x-3)^3(x-9)^2` },
              ],
              answer: r`$f(x)=(x-3)^3(x-9)^2$.`,
            },
            {
              type: "example",
              title: "A quartic with a bounce, to standard form",
              problem: r`Write a quartic that bounces at $x=3$ and passes through the axis at $x=-1$ and $x=4$. Give intercept form and standard form.`,
              steps: [
                { text: r`Bounce means exponent $2$, and each pass means exponent $1$. The exponents $2+1+1=4$ match a quartic.`, math: r`f(x)=(x-3)^2(x+1)(x-4)` },
                { text: r`Expand the squared factor. $(x-3)^2$ means $(x-3)(x-3)$, so multiply each term by each term: $x^2-3x-3x+9$.`, math: r`(x-3)^2=x^2-6x+9` },
                { text: r`Expand the other two factors: $x^2-4x+x-4$.`, math: r`(x+1)(x-4)=x^2-3x-4` },
                { text: r`Multiply the two trinomials one term at a time. First $x^2$ times $(x^2-3x-4)$, then $-6x$ times it, then $9$ times it.`, math: r`x^4-3x^3-4x^2\ \ -6x^3+18x^2+24x\ \ +9x^2-27x-36` },
                { text: r`Combine like terms. For $x^3$: $-3-6=-9$. For $x^2$: $-4+18+9=23$. For $x$: $24-27=-3$.`, math: r`x^4-9x^3+23x^2-3x-36` },
              ],
              answer: r`$f(x)=(x-3)^2(x+1)(x-4)=x^4-9x^3+23x^2-3x-36$.`,
            },
          ],
        },
        {
          id: "ex-medium-2",
          title: "Medium: one zero that curves, and a sixth-degree",
          blocks: [
            {
              type: "example",
              title: "A cubic with one root that curves at $-7$",
              problem: r`Write a cubic in intercept form with one root, at $x=-7$, where the graph curves.`,
              steps: [
                { text: r`A zero of $-7$ gives the factor $(x+7)$, because $-7+7=0$.`, math: r`(x+7)` },
                { text: r`Curves means an odd exponent of at least $3$. A cubic has degree $3$ and there is only one factor, so the exponent must be $3$.`, math: r`(x+7)^3` },
                { text: r`No point is given, so $a=1$.`, math: r`f(x)=(x+7)^3` },
              ],
              answer: r`$f(x)=(x+7)^3$.`,
            },
            {
              type: "example",
              title: "A sixth-degree polynomial with a pass, a curve and a bounce",
              problem: r`Write a sixth-degree polynomial in intercept form that passes at $x=4$, curves at $x=-2$ and bounces at $x=8$.`,
              steps: [
                { text: r`Pass means exponent $1$. Curve means exponent $3$. Bounce means exponent $2$.`, math: r`(x-4)^1,\ (x+2)^3,\ (x-8)^2` },
                { text: r`Check the degree: the exponents must add to $6$.`, math: r`1+3+2=6` },
                { text: r`Zeros become factors with the opposite sign: $4$ gives $(x-4)$, $-2$ gives $(x+2)$ and $8$ gives $(x-8)$. Use $a=1$.`, math: r`f(x)=(x-4)(x+2)^3(x-8)^2` },
              ],
              answer: r`$f(x)=(x-4)(x+2)^3(x-8)^2$.`,
            },
          ],
        },
        {
          id: "ex-hard",
          title: "Harder: find a from a point",
          blocks: [
            {
              type: "example",
              title: "Cubic through a point, in standard form",
              problem: r`A cubic has zeros $-1$, $2$ and $5$ and passes through $(3,16)$. Write the function in intercept form and in standard form.`,
              steps: [
                { text: r`Write the factors and put an $a$ in front, because a point is given.`, math: r`f(x)=a(x+1)(x-2)(x-5)` },
                { text: r`Substitute $x=3$ and $y=16$ into the factored form.`, math: r`16=a(3+1)(3-2)(3-5)` },
                { text: r`Work out each factor on its own to avoid a sign slip: $3+1=4$, $3-2=1$, $3-5=-2$.`, math: r`16=a(4)(1)(-2)` },
                { text: r`Multiply the numbers: $4\cdot1=4$, and $4\cdot(-2)=-8$.`, math: r`16=-8a` },
                { text: r`Divide both sides by $-8$ to get $a$ alone.`, math: r`a=\dfrac{16}{-8}=-2` },
                { text: r`Write the function. Check the ends: odd degree and $a<0$ should give left up, right down.`, math: r`f(x)=-2(x+1)(x-2)(x-5)` },
                { text: r`For standard form, multiply the first two factors: $x^2-2x+x-2$.`, math: r`(x+1)(x-2)=x^2-x-2` },
                { text: r`Multiply by $(x-5)$: $x^3-5x^2-x^2+5x-2x+10$, then combine like terms.`, math: r`(x^2-x-2)(x-5)=x^3-6x^2+3x+10` },
                { text: r`Multiply every term by $a=-2$.`, math: r`-2x^3+12x^2-6x-20` },
              ],
              answer: r`$f(x)=-2(x+1)(x-2)(x-5)=-2x^3+12x^2-6x-20$.`,
            },
            {
              type: "example",
              title: "Quartic from a graph",
              problem: r`The graph in the section above has a bounce at $x=-2$, passes at $x=1$ and $x=3$, and goes through $(0,-6)$. Write the function.`,
              steps: [
                { text: r`Read the behavior. The bounce at $-2$ has exponent $2$. The passes at $1$ and $3$ have exponent $1$. The exponents give $2+1+1=4$, a quartic.`, math: r`f(x)=a(x+2)^2(x-1)(x-3)` },
                { text: r`Use the marked point $(0,-6)$. Put $x=0$ and $y=-6$ into the factored form.`, math: r`-6=a(0+2)^2(0-1)(0-3)` },
                { text: r`Work out the factors: $2^2=4$, $0-1=-1$, $0-3=-3$.`, math: r`-6=a(4)(-1)(-3)` },
                { text: r`Multiply: $4\cdot(-1)=-4$, and $-4\cdot(-3)=12$.`, math: r`-6=12a` },
                { text: r`Divide both sides by $12$ and reduce the fraction.`, math: r`a=\dfrac{-6}{12}=-\dfrac12` },
                { text: r`Write the function. Check the ends: even degree and $a<0$ means both ends go down, which matches the graph.`, math: r`f(x)=-\dfrac12(x+2)^2(x-1)(x-3)` },
              ],
              answer: r`$f(x)=-\tfrac12(x+2)^2(x-1)(x-3)$.`,
            },
            {
              type: "example",
              title: "Quintic from words and a point",
              problem: r`A quintic bounces at $x=-3$ and curves through at $x=1$. It passes through $(2,100)$. Find the function.`,
              steps: [
                { text: r`Bounce means exponent $2$ and curve means exponent $3$. The exponents $2+3=5$ match a quintic.`, math: r`f(x)=a(x+3)^2(x-1)^3` },
                { text: r`Substitute the point $(2,100)$.`, math: r`100=a(2+3)^2(2-1)^3` },
                { text: r`Work out each part: $5^2=25$ and $1^3=1$.`, math: r`100=a(25)(1)=25a` },
                { text: r`Divide both sides by $25$.`, math: r`a=\dfrac{100}{25}=4` },
                { text: r`Check the ends: odd degree and $a>0$ gives left down, right up.`, math: r`f(x)=4(x+3)^2(x-1)^3` },
              ],
              answer: r`$f(x)=4(x+3)^2(x-1)^3$.`,
            },
          ],
        },
        {
          id: "tries",
          title: "Try these",
          blocks: [
            {
              type: "try",
              prompt: r`Write a cubic in intercept form with zeros $-5$, $0$ and $2$, all passing through the axis. Use $a=1$.`,
              answer: r`$f(x)=x(x+5)(x-2)$. The zero $0$ gives the factor $x$, the zero $-5$ gives $(x+5)$ and the zero $2$ gives $(x-2)$.`,
              hint: r`A zero of $0$ gives the factor $(x-0)=x$.`,
            },
            {
              type: "try",
              prompt: r`Write a quartic with a zero of $2$ that curves through and a zero of $-5$ that passes through. Use $a=1$.`,
              answer: r`$f(x)=(x-2)^3(x+5)$. The exponents are $3+1=4$.`,
              hint: r`Curves means exponent $3$. The two exponents must add to $4$.`,
            },
            {
              type: "try",
              prompt: r`A quadratic has zeros $1$ and $5$ and passes through $(3,8)$. Find $f(x)$.`,
              answer: r`$8=a(3-1)(3-5)=a(2)(-2)=-4a$, so $a=-2$ and $f(x)=-2(x-1)(x-5)$.`,
              hint: r`Work out $3-1$ and $3-5$ separately before you multiply.`,
            },
            {
              type: "try",
              prompt: r`Write three different quartics (degree $4$) that have zeros at $1$ and $-2$ and pass through $(2,16)$. Hint: choose different exponents each time.`,
              answer: r`Three answers that work: $f(x)=(x-1)(x+2)^3$ gives $f(2)=1\cdot64=64$, so $a=\tfrac{16}{64}=\tfrac14$ and $f(x)=\tfrac14(x-1)(x+2)^3$. With $(x-1)^2(x+2)^2$: $f(2)=1\cdot16=16$, so $a=1$ and $f(x)=(x-1)^2(x+2)^2$. With $(x-1)^3(x+2)$: $f(2)=1\cdot4=4$, so $a=4$ and $f(x)=4(x-1)^3(x+2)$.`,
              hint: r`Pick exponents that add to $4$, such as $1+3$, $2+2$ or $3+1$. Put $x=2$ and $y=16$ in each, and solve for $a$.`,
            },
          ],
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
            [r`Writing $(x-8)$ for a zero of $-8$.`, r`$(x-8)$ is $0$ at $x=8$, not at $-8$.`, r`Flip the sign: $(x+8)$. Test by putting the zero in.`],
            [r`Choosing exponents that do not add to the degree, such as $(x-9)^2(x-3)^2$ for a quintic.`, r`$2+2=4$, which is a quartic.`, r`Add the exponents and compare to the named degree.`],
            [r`Making a graph bounce at exponent $3$ or curve at exponent $2$.`, r`Even exponents bounce. Odd exponents of at least $3$ curve.`, r`Match the shape at each intercept to the exponent first.`],
            [r`Plugging the point into the multiplied-out form.`, r`More work and more chances for error.`, r`Use the factored form to find $a$.`],
            [r`Sign errors in the factors, such as $(3-5)$ taken as $2$.`, r`$3-5=-2$.`, r`Work out each factor on its own line before multiplying.`],
            [r`Leaving $a$ out of the final answer, or giving it to only one term when multiplying out.`, r`$a$ multiplies the whole product.`, r`Write $f(x)=a(\ldots)$, and if you expand, multiply every term by $a$.`],
            [r`Using a zero as the extra point.`, r`Every factor product is $0$, so $a$ cannot be found.`, r`Choose a point whose $x$ is not a zero.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`If a problem does not say how many times a zero repeats (for example "a cubic with one root at $6$"), more than one answer is correct. State the multiplicities you chose, or accept any answer that meets every condition in the problem.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on Mr. Gloade's tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            r`**"Write a polynomial"** problems give words such as "quintic that curves at $3$ and bounces at $9$". Pick exponents and check the degree.`,
            r`**"Write in standard form"** means multiply out, two factors at a time, and combine like terms.`,
            r`**Graph problems** give a labeled point such as $(0,-4)$ or $(3,2)$. Use it to find $a$ in the factored form.`,
            r`**Open-ended problems** (for example "write three different quartics through a point") have many correct answers. Check every condition.`,
            r`**Multiple choice** on the EOC: you can often rule out answers by testing the zeros, the degree or the end behavior before you do any multiplying.`,
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      ["Zero to factor", r`Zero $r$ gives factor $(x-r)$. The sign flips.`, r`Zero $-8$ gives $(x+8)$.`],
      ["Pass / bounce / curve", r`Exponent $1$, even, odd $\ge3$.`, r`$(x-3)^3$ curves at $3$.`],
      ["Degree check", r`Add the exponents. The sum is the degree.`, r`$3+2=5$, a quintic.`],
      ["Intercept form", r`$f(x)=a(x-r_1)^{m_1}\cdots$. Use $a=1$ if no point is given.`, r`$f(x)=(x+8)(x+3)(x-4)$.`],
      ["Standard form", r`Multiply two factors at a time, combine like terms, multiply by $a$ last.`, r`$x^3+7x^2-20x-96$.`],
      ["Find $a$", r`Put the point in the factored form. Work out each factor, then solve.`, r`$16=-8a$ gives $a=-2$.`],
      ["Graph to function", r`Read zeros and behavior, check the degree and ends, then use one marked point.`, r`$-6=12a$ gives $a=-\tfrac12$.`],
      ["Fundamental Theorem", r`A degree-$n$ polynomial has $n$ complex zeros, counting multiplicity.`, r`A quartic has $4$ zeros.`],
    ],
  },
  practice: [
    "u2.write-from-roots.intercept-form",
    "u2.write-from-roots.standard-form",
    "u2.solve-for-a.from-point",
    "u2.solve-for-a.then-evaluate",
    "u2.build-from-graph.intercept-form",
    "u2.build-from-graph.standard-form",
    "u2.poly-operations.multiply",
  ],
};
