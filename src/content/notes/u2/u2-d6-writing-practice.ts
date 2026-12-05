import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u2-d6-writing-practice",
  unitId: "u2",
  title: "Writing Polynomials Practice",
  subtitle: "One checklist that turns any list of zeros, graph or description into a polynomial.",
  bigIdea: r`**Writing a polynomial** means building a formula from clues: where the graph meets the x-axis, how it behaves there, one extra point, and sometimes hidden partner zeros. Every problem uses the same five steps in the same order, so once you know the order you can handle any mix of clues. The last step is to check your answer against the clues, which catches most mistakes before a teacher does.`,
  before: ["f-signed-arithmetic", "f-variables-expressions", "f-polynomials", "f-factoring", "f-quadratics", "u2-d4-writing-polynomials", "u2-d5-building-polynomials"],
  videos: [
    {
      youtubeId: "vu0JmblDgog",
      title: "Writing Polynomial Functions With Given Zeros | Precalculus",
      seconds: 1020,
      why: r`Shows how to write a polynomial when you are given its zeros. Watch it alongside **Method: the five steps** and **Worked examples**.`,
    },
    {
      youtubeId: "bb0seGYHUiQ",
      title: "How To Find The Polynomial Function From a Graph",
      seconds: 603,
      why: r`Shows how to find a polynomial from its graph. Watch it alongside **Picture: reading a graph** and example 4 in **Worked examples**.`,
    },
    {
      youtubeId: "83WrPCagHRg",
      title: "Solving Quadratic Equations With Imaginary Numbers",
      seconds: 499,
      why: r`Shows how to solve quadratic equations whose answers are imaginary numbers (they contain $i$). Watch it to get comfortable with $i$ before **Hidden partner zeros**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What writing a polynomial means and why you care",
      blocks: [
        {
          type: "text",
          text: r`So far in this unit you started with a polynomial and read facts from it. Writing goes the other way. You are given facts and you build the polynomial. On Mr. Gloade's tests the facts come as a list of zeros, a short description such as "bounces at 2", or a graph. Later topics (dividing polynomials, finding all zeros) assume you can do this without stopping to think.`,
        },
        {
          type: "text",
          text: r`This is a practice day, so there is no new idea. There is one skill: use the right method for each type of clue, in the right order. These notes re-teach each method from the start, then give you many examples from easy to hard.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: r`A sum of terms, where each term is a number times $x$ raised to a whole-number power ($0,1,2,3,\dots$). Example: $3x^4-2x+7$.`,
          example: r`$x^2+5x+6$ is a polynomial. $\dfrac1x$ is not, because $x$ is in a denominator.`,
        },
        {
          type: "term",
          term: "Function notation $f(x)$",
          meaning: r`$f(x)$ is read "f of x". It is a name for the output when the input is $x$. The letter $f$ names the polynomial, and $f(3)$ means "replace every $x$ by 3 and work out the result".`,
          example: r`If $f(x)=2x+1$, then $f(3)=2(3)+1=7$.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Zero (root, x-intercept)",
          meaning: r`An input $x$ that makes the polynomial equal $0$. On the graph a real zero is a point where the curve meets the x-axis. The words zero, root and x-intercept mean the same number here, but "x-intercept" only describes real zeros.`,
          example: r`For $f(x)=x-4$, $f(4)=4-4=0$, so $4$ is a zero.`,
        },
        {
          type: "term",
          term: "Factor",
          meaning: r`A piece that is multiplied. In $(x-2)(x+5)$ the factors are $(x-2)$ and $(x+5)$. The factor $(x-r)$ is exactly zero when $x=r$, which is why zeros and factors match.`,
          example: r`The zero $x=3$ gives the factor $(x-3)$, because $3-3=0$.`,
        },
        {
          type: "term",
          term: "Multiplicity",
          meaning: r`The exponent on a factor. It counts how many times the same zero appears. In $(x-5)^2$, the zero $5$ has multiplicity $2$.`,
        },
        {
          type: "term",
          term: "Degree",
          meaning: r`The highest power of $x$ once the polynomial is multiplied out. In factored form you find it by adding all the multiplicities. A degree-2 polynomial is a quadratic, degree 3 a cubic, degree 4 a quartic, degree 5 a quintic.`,
          example: r`$(x-1)(x+3)^3$ has degree $1+3=4$.`,
        },
        {
          type: "term",
          term: "Leading coefficient ($a$)",
          meaning: r`The number multiplied in front of the whole polynomial. It stretches the graph up or down, and a negative $a$ flips it upside down. When a problem gives no information about it, use $a=1$.`,
        },
        {
          type: "term",
          term: "Intercept form (factored form)",
          meaning: r`The polynomial written as $a$ times a product of factors $(x-r)$ with exponents. It shows the zeros directly.`,
          example: r`$f(x)=2(x-1)^2(x+4)^3$.`,
        },
        {
          type: "term",
          term: "Standard form",
          meaning: r`The polynomial multiplied out and written with the highest power first, then lower powers. It shows no zeros directly.`,
          example: r`$x^4+8x^3+18x^2-27$.`,
        },
        {
          type: "term",
          term: "Pass, bounce, curve",
          meaning: r`Mr. Gloade's words for what the graph does at a real zero. **Pass** means it crosses the axis in a normal way (multiplicity 1). **Bounce** means it touches the axis and turns back (multiplicity 2). **Curve** means it crosses while flattening out for a moment (multiplicity 3).`,
        },
        {
          type: "term",
          term: "Imaginary unit ($i$)",
          meaning: r`A number with the property $i^2=-1$. Nothing on the ordinary number line squares to a negative, so $i$ is a new number. Zeros such as $2i$ are called imaginary.`,
          example: r`$(3i)^2=9i^2=9(-1)=-9$.`,
        },
        {
          type: "term",
          term: "Conjugate",
          meaning: r`The partner of a number made by flipping the sign of its $i$ part or its square-root part. The partner of $3+2i$ is $3-2i$. The partner of $1+\sqrt3$ is $1-\sqrt3$.`,
        },
        {
          type: "term",
          term: "Real coefficients",
          meaning: r`Every number in the polynomial, once multiplied out, is an ordinary real number (no $i$). Worksheet problems assume this unless they say otherwise, and it is what forces $i$ partners. Square-root partners need the stronger condition of rational coefficients (whole numbers and fractions).`,
        },
        {
          type: "term",
          term: "Complex number",
          meaning: r`A number of the form $p+qi$, where $p$ and $q$ are ordinary numbers. If $q=0$ it is an ordinary (real) number. If $p=0$ it is a pure imaginary number such as $8i$. The zero $1+3i$ is called a complex zero.`,
          example: r`$4-i$ is complex ($p=4$, $q=-1$). $5$ is complex too, with $q=0$.`,
        },
        {
          type: "term",
          term: "End behavior",
          meaning: r`What the graph does at the far left and far right: does each end point up or down? It depends on two things: whether the degree is odd or even, and whether $a$ is positive or negative.`,
          example: r`$f(x)=x^3$ has an odd degree and $a=1>0$, so the left end goes down and the right end goes up.`,
        },
      ],
    },
    {
      id: "picture",
      title: "Picture: reading a graph",
      blocks: [
        {
          type: "text",
          text: r`Look at the picture before the rules. The graph below crosses the x-axis at $x=2$ and touches it at $x=5$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-1, 8],
              y: [-12, 12],
              curves: [{ kind: "fn", expr: "0.2*(x-2)*(x-5)^2", tone: "accent" }],
              points: [
                { x: 2, y: 0, label: "(2, 0)" },
                { x: 5, y: 0, label: "(5, 0)" },
                { x: 0, y: -10, label: "(0, -10)", tone: "success" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: r`At $x=2$ the curve passes straight through. At $x=5$ it bounces. The green point $(0,-10)$ is the y-intercept, which is the extra point used to find $a$.`,
          },
        },
        {
          type: "table",
          headers: ["What the graph does at the zero", "Multiplicity", "Exponent in the factor", "Name"],
          rows: [
            ["Crosses the axis in a normal way", "1", r`$(x-r)^1$`, "Pass"],
            ["Touches the axis, turns back", "2", r`$(x-r)^2$`, "Bounce"],
            ["Crosses while flattening", "3", r`$(x-r)^3$`, "Curve"],
          ],
          caption: r`Larger even multiplicities bounce and larger odd multiplicities (3 or more) curve. These notes use 1, 2 and 3, as Mr. Gloade does.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why does an even exponent bounce? Take the factor $(x-5)^2$. A number squared is never negative, so just left of $5$ and just right of $5$ the factor has the same sign. The graph does not change sides of the axis, so it touches and turns back. With $(x-5)^3$ a negative number cubed stays negative and a positive stays positive, so the sign changes and the graph crosses.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Imaginary zeros are **not** x-intercepts, so the real graph has nothing at them. A statement such as "the graph bounces at $-9i$" cannot be right. Only real zeros pass, bounce or curve.`,
        },
      ],
    },
    {
      id: "intercept-form-section",
      title: "Equation 1: intercept form",
      blocks: [
        {
          type: "text",
          text: r`Intercept form is the starting point of every writing problem. Each zero becomes one factor, each multiplicity becomes that factor's exponent, and $a$ goes in front.`,
        },
        {
          type: "equation",
          name: "Intercept (factored) form",
          latex: r`f(x)=a\,(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots(x-r_k)^{m_k}`,
          inWords: r`The polynomial $f$ of $x$ equals the number $a$ times the factor $(x$ minus the first zero$)$ raised to its multiplicity, times the factor for the second zero raised to its multiplicity, and so on for every zero.`,
          symbols: [
            { symbol: r`f(x)`, meaning: r`The polynomial. $f$ is its name, $x$ is the input.` },
            { symbol: r`a`, meaning: r`The leading coefficient, a single number multiplied in front. It is $1$ when the problem gives no extra information.` },
            { symbol: r`x`, meaning: r`The input variable.` },
            { symbol: r`r_1,\ r_2,\ \dots,\ r_k`, meaning: r`The zeros. The small number below the letter is a **subscript**: it only labels which zero ($r_1$ is "the first zero"). $k$ is how many different zeros there are.` },
            { symbol: r`m_1,\ m_2,\ \dots,\ m_k`, meaning: r`The multiplicities, in the same order as the zeros. $m_1$ is the exponent on the first factor.` },
            { symbol: r`(x-r_j)`, meaning: r`A factor. Notice the minus sign: a zero of $r$ gives $(x-r)$, so a zero of $-8$ gives $(x-(-8))=(x+8)$.` },
            { symbol: r`\cdots`, meaning: r`"And so on": more factors of the same pattern.` },
          ],
          use: r`Use it to build a polynomial from zeros, and to read the degree $m_1+m_2+\cdots+m_k$. If no $a$ or point is given, use $a=1$. For zeros that come from $i$ or a square root, see the conjugate pair equations below.`,
          example: r`Zeros $4$ (multiplicity 1) and $-8$ (multiplicity 2), $a=1$: $f(x)=(x-4)(x-(-8))^2=(x-4)(x+8)^2$. Degree $=1+2=3$.`,
          formulaId: "u2.intercept-form",
        },
        {
          type: "equation",
          name: "Fundamental Theorem of Algebra (counting zeros)",
          latex: r`\deg f=n\ \Longrightarrow\ f\ \text{has exactly } n \text{ zeros, counting multiplicity and complex zeros}`,
          inWords: r`If the degree of $f$ is $n$, then $f$ has exactly $n$ zeros, when each zero is counted as many times as its multiplicity and imaginary zeros are included.`,
          symbols: [
            { symbol: r`\deg f`, meaning: r`"The degree of $f$": the highest power of $x$ in $f$.` },
            { symbol: r`n`, meaning: r`A whole number, $1$ or more, standing for that degree.` },
            { symbol: r`\Longrightarrow`, meaning: r`An arrow that reads "therefore" or "this means".` },
            { symbol: r`\text{counting multiplicity}`, meaning: r`A zero with multiplicity $2$ is counted twice.` },
          ],
          use: r`Use it to check that your list of zeros is complete: a cubic needs 3, a quartic 4, a quintic 5. If you are short, hidden partner zeros or a higher multiplicity are missing.`,
          example: r`$x^4-2x^3+5x^2-8x+4$ has degree $4$, so $4$ zeros. They are $1,1,2i,-2i$ (the zero $1$ twice). Only $x=1$ is an x-intercept.`,
          formulaId: "u2.fundamental-theorem",
        },
      ],
    },
    {
      id: "solve-for-a-section",
      title: "Equation 2: finding $a$ from a point",
      blocks: [
        {
          type: "text",
          text: r`The zeros fix where the graph meets the axis but not how steep it is. Many different values of $a$ give the same zeros. One extra point on the graph (not a zero) picks out the one polynomial you want. You put that point into the factored form and solve for $a$.`,
        },
        {
          type: "equation",
          name: "Solving for the leading coefficient",
          latex: r`a=\dfrac{y_0}{(x_0-r_1)^{m_1}(x_0-r_2)^{m_2}\cdots(x_0-r_k)^{m_k}}`,
          inWords: r`The leading coefficient $a$ equals the point's y-value divided by the product you get when you put the point's x-value into every factor.`,
          symbols: [
            { symbol: r`(x_0,\ y_0)`, meaning: r`The extra point on the graph. $x_0$ is its x-coordinate and $y_0$ its y-coordinate. The small $0$ is a subscript meaning "the given point".` },
            { symbol: r`r_j,\ m_j`, meaning: r`The zeros and their multiplicities, as in intercept form.` },
            { symbol: r`a`, meaning: r`The number you are finding.` },
            { symbol: r`\dfrac{y_0}{\cdots}`, meaning: r`A fraction bar means divide. You divide because $y_0=a\times(\text{product})$, and dividing both sides by the product leaves $a$.` },
          ],
          use: r`Use it after you have built the factors. Put the point into the **factored** form, never the expanded one. The point must not be a zero, because then every $a$ would work. A y-intercept $(0,y_0)$ is the easiest point: $x_0=0$.`,
          example: r`Zeros $-2$ and $3$ (each multiplicity 1), through $(1,-8)$. The product is $(1-(-2))(1-3)=(3)(-2)=-6$. So $a=\dfrac{-8}{-6}=\dfrac43$.`,
          formulaId: "u2.solve-for-a",
        },
        {
          type: "equation",
          name: "Check by substitution",
          latex: r`f(x_0)\overset{?}{=}y_0`,
          inWords: r`Put the point's x-value into your finished polynomial. Does it come out as the point's y-value?`,
          symbols: [
            { symbol: r`f(x_0)`, meaning: r`The output of your finished polynomial at $x=x_0$.` },
            { symbol: r`\overset{?}{=}`, meaning: r`An equals sign with a question mark above it: "should be equal; check it".` },
            { symbol: r`y_0`, meaning: r`The y-value the problem gave for that point.` },
          ],
          use: r`Use it as the last step of every problem that gave a point. If the two numbers differ, you made an arithmetic or sign error.`,
          example: r`For $f(x)=\tfrac43(x+2)(x-3)$ and the point $(1,-8)$: $f(1)=\tfrac43(3)(-2)=\tfrac43(-6)=-8$. It matches.`,
        },
      ],
    },
    {
      id: "partner-zeros",
      title: "Hidden partner zeros",
      blocks: [
        {
          type: "text",
          text: r`Some problems list a zero such as $8i$ or $\sqrt2$ and expect you to know that a second zero is hidden. The reason is the coefficient rule. If the finished polynomial has only real numbers in it, zeros with $i$ arrive in pairs. If it has only rational numbers (whole numbers and fractions), zeros with a square root arrive in pairs too.`,
        },
        {
          type: "table",
          headers: ["Zero you are given", "Hidden partner", "Kind of pair", "Pair multiplies to"],
          rows: [
            [r`$qi$ (for example $8i$)`, r`$-qi$`, "Imaginary", r`$x^2+q^2$`],
            [r`$p+qi$ (for example $1+3i$)`, r`$p-qi$`, "Complex", r`$x^2-2px+(p^2+q^2)$`],
            [r`$p+q\sqrt{s}$ (for example $1+\sqrt3$)`, r`$p-q\sqrt{s}$`, "Square-root", r`$x^2-2px+(p^2-q^2s)$`],
            [r`A whole number or fraction (for example $3$ or $-\tfrac12$)`, "None", "No pair", r`Just $(x-r)$`],
          ],
          caption: r`Scan your list of zeros for $i$ and for square roots before you start multiplying.`,
        },
        {
          type: "equation",
          name: "Complex conjugate pair factor",
          latex: r`\bigl(x-(p+qi)\bigr)\bigl(x-(p-qi)\bigr)=x^2-2px+\left(p^2+q^2\right)`,
          inWords: r`The factor for the zero $p$ plus $q$ times $i$, multiplied by the factor for the zero $p$ minus $q$ times $i$, equals $x$ squared, minus two $p$ times $x$, plus $p$ squared plus $q$ squared.`,
          symbols: [
            { symbol: r`p`, meaning: r`The real part of the zero (the part with no $i$).` },
            { symbol: r`q`, meaning: r`The imaginary part: the number multiplying $i$.` },
            { symbol: r`i`, meaning: r`The imaginary unit, with $i^2=-1$.` },
            { symbol: r`p\pm qi`, meaning: r`The plus-or-minus sign $\pm$ means "both": $p+qi$ and $p-qi$.` },
            { symbol: r`x^2-2px+(p^2+q^2)`, meaning: r`The result. It has no $i$ in it, so it is a real quadratic.` },
          ],
          use: r`Use it whenever a zero has $i$ in it. For a pure imaginary zero $qi$, $p=0$ and the pair becomes $x^2+q^2$. This holds when the polynomial has real coefficients.`,
          example: r`Zeros $1\pm3i$: $p=1,\ q=3$, so $x^2-2(1)x+(1^2+3^2)=x^2-2x+10$.`,
          formulaId: "u2.complex-conjugate-pair",
        },
        {
          type: "equation",
          name: "Radical conjugate pair factor",
          latex: r`\bigl(x-(p+q\sqrt{s})\bigr)\bigl(x-(p-q\sqrt{s})\bigr)=x^2-2px+\left(p^2-q^2s\right)`,
          inWords: r`The factors for the zeros $p$ plus and minus $q$ times the square root of $s$ multiply to $x$ squared, minus two $p$ times $x$, plus $p$ squared minus $q$ squared times $s$.`,
          symbols: [
            { symbol: r`p`, meaning: r`The rational part of the zero (the whole-number or fraction part).` },
            { symbol: r`q`, meaning: r`The number multiplying the square root.` },
            { symbol: r`\sqrt{s}`, meaning: r`A square root that does not come out as a whole number. $s$ is a positive whole number that is not a perfect square, such as $2$, $3$ or $7$.` },
            { symbol: r`p^2-q^2s`, meaning: r`The constant term. Notice the **minus**: $(\sqrt{s})^2=s$ is positive, and it is subtracted.` },
          ],
          use: r`Use it when a zero contains a square root and the polynomial must have rational coefficients (whole numbers and fractions). A cube root zero does not follow this sign-flip pattern, so these notes do not use one.`,
          example: r`Zeros $\pm\sqrt2$: $p=0,\ q=1,\ s=2$, so $x^2-0x+(0-1\cdot2)=x^2-2$.`,
          formulaId: "u2.radical-conjugate-pair",
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why does the $i$ vanish? Multiply out $(x-qi)(x+qi)$. The terms are $x^2+qix-qix-q^2i^2$. The two middle terms cancel. Since $i^2=-1$, the last term is $-q^2(-1)=+q^2$. So the answer is $x^2+q^2$, a plus sign and no $i$. This is why $(x+9i)(x-9i)=x^2+81$, never $x^2-81$.`,
        },
      ],
    },
    {
      id: "method",
      title: "Method: the five steps",
      blocks: [
        {
          type: "text",
          text: r`Every problem on this day follows the same order. Do not skip a step, even when the answer looks short.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Zeros.** List the stated zeros, then add a hidden partner for every zero with $i$ or a square root.`,
            r`**Multiplicities.** Pass is 1, bounce is 2, curve is 3. Check that they add to the degree the problem names.`,
            r`**Factors.** Write $(x-r)^m$ for each zero. Flip the sign of the zero. Multiply each conjugate pair into one real quadratic.`,
            r`**Find $a$.** If a point is given, put it into the factored form and solve. If nothing is given, $a=1$.`,
            r`**Form.** Leave it factored if the problem says "intercept form" or does not say. Multiply out, distributing $a$ to every term, if it says "standard form".`,
          ],
        },
        {
          type: "table",
          headers: ["The problem says", "Answer form", "Extra work"],
          rows: [
            [r`"Represent the graph in intercept form" or "write a function"`, "Factored", r`Stop after step 4`],
            [r`"Write in standard form"`, "Multiplied out", r`Expand, combine like terms, distribute $a$`],
            [r`A named degree (such as "quartic")`, "Either", r`Multiplicities plus partners must add to that degree`],
          ],
        },
        {
          type: "text",
          text: r`**Three checks once you finish.**`,
        },
        {
          type: "list",
          items: [
            r`**Degree.** Do the multiplicities (including both members of each pair) add up to the name the problem gave?`,
            r`**Point.** Put the given point into your final function. Does it return the given y-value?`,
            r`**Ends.** An odd degree with $a>0$ goes down on the left and up on the right. An odd degree with $a<0$ is the opposite. An even degree with $a>0$ goes up on both ends and with $a<0$ down on both ends.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Checking a zero is quick. Put it into your expanded polynomial and confirm it gives $0$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "polynomial-explorer",
            props: { roots: [2, 5], multiplicities: [1, 2], leading: 0.2 },
            caption: r`$f(x)=\tfrac15(x-2)(x-5)^2$ passes through $(0,-10)$. Change the multiplicities to see how the graph changes at each zero.`,
          },
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "text",
          text: r`Each example uses the five steps. Read the "why" in each line.`,
        },
        {
          type: "example",
          title: "1. Quadratic with an imaginary zero and given $a$",
          problem: r`Write in standard form the quadratic with real coefficients that has the zero $8i$ and leading coefficient $a=5$.`,
          steps: [
            { text: r`A real polynomial with the zero $8i$ must also have $-8i$. A quadratic has exactly two zeros, so these are both of them.`, math: r`\text{zeros: } 8i,\ -8i` },
            { text: r`Write a factor for each zero. Each factor is $(x-\text{zero})$.`, math: r`(x-8i)(x+8i)` },
            { text: r`Multiply the pair. The $i$ terms cancel and $-(8i)^2=-64i^2=-64(-1)=+64$.`, math: r`(x-8i)(x+8i)=x^2-64i^2=x^2+64` },
            { text: r`Put $a=5$ in front, then distribute it to both terms.`, math: r`5(x^2+64)=5x^2+320` },
          ],
          answer: r`$f(x)=5x^2+320$.`,
        },
        {
          type: "example",
          title: "2. Cubic with a square-root zero",
          problem: r`Write in standard form the cubic with rational coefficients, $a=1$, that has the zeros $3$ and $-\sqrt7$.`,
          steps: [
            { text: r`The zero $-\sqrt7$ needs its partner $\sqrt7$. The zero $3$ needs none. That makes three zeros, which matches a cubic.`, math: r`\text{zeros: } 3,\ \sqrt7,\ -\sqrt7` },
            { text: r`Multiply the pair first so the radical disappears: $(x-\sqrt7)(x+\sqrt7)=x^2-(\sqrt7)^2=x^2-7$.`, math: r`(x-\sqrt7)(x+\sqrt7)=x^2-7` },
            { text: r`Multiply by the factor for $3$. Distribute $x$ and then $-3$ across $x^2-7$.`, math: r`(x-3)(x^2-7)=x^3-7x-3x^2+21` },
            { text: r`Write the terms from the highest power down.`, math: r`x^3-3x^2-7x+21` },
            { text: r`Check: $f(3)=27-27-21+21=0$.`, math: r`f(3)=3^3-3(3)^2-7(3)+21=27-27-21+21=0` },
          ],
          answer: r`$f(x)=x^3-3x^2-7x+21$.`,
        },
        {
          type: "example",
          title: "3. Quartic from a description, standard form",
          problem: r`Write a quartic in standard form with $a=1$ that passes through the x-axis at $x=1$ and curves through at $x=-3$.`,
          steps: [
            { text: r`Pass means exponent 1, curve means exponent 3. They total $1+3=4$, a quartic.`, math: r`f(x)=(x-1)(x+3)^3` },
            { text: r`Expand the cube first: $(x+3)^3=(x+3)(x+3)(x+3)$. Square: $(x+3)^2=x^2+6x+9$. Then multiply by $(x+3)$.`, math: r`(x^2+6x+9)(x+3)=x^3+3x^2+6x^2+18x+9x+27=x^3+9x^2+27x+27` },
            { text: r`Multiply by $(x-1)$. Distribute $x$, then distribute $-1$.`, math: r`x^4+9x^3+27x^2+27x-x^3-9x^2-27x-27` },
            { text: r`Combine like terms (same power of $x$): $9x^3-x^3=8x^3$, $27x^2-9x^2=18x^2$, and $27x-27x=0$.`, math: r`x^4+8x^3+18x^2-27` },
            { text: r`Check both zeros. $f(1)=1+8+18-27=0$. $f(-3)=81-216+162-27=0$.`, math: r`f(1)=0,\quad f(-3)=0` },
          ],
          answer: r`$f(x)=x^4+8x^3+18x^2-27$.`,
        },
        {
          type: "example",
          title: "4. Intercept form from a graph",
          problem: r`The graph in **Picture: reading a graph** passes through the x-axis at $x=2$, bounces at $x=5$, and has y-intercept $(0,-10)$. Write it in intercept form.`,
          steps: [
            { text: r`Pass at $2$ gives exponent 1. Bounce at $5$ gives exponent 2. The degree is $3$.`, math: r`f(x)=a(x-2)(x-5)^2` },
            { text: r`Put the point $(0,-10)$ in: $x=0$ and $f(0)=-10$. Work out each factor: $0-2=-2$ and $(0-5)^2=25$.`, math: r`-10=a(0-2)(0-5)^2=a(-2)(25)=-50a` },
            { text: r`Divide both sides by $-50$ to leave $a$ alone.`, math: r`a=\dfrac{-10}{-50}=\dfrac15` },
            { text: r`Write the answer with $a$ in front. Check: $\tfrac15(-2)(25)=-10$.`, math: r`f(x)=\tfrac15(x-2)(x-5)^2` },
          ],
          answer: r`$f(x)=\tfrac15(x-2)(x-5)^2$.`,
        },
        {
          type: "example",
          title: "5. Quintic with a bounce and a curve through a point",
          problem: r`Write a quintic in intercept form with a bounce at $x=-3$ and a curve at $x=-8$, through the point $(-2,12)$.`,
          steps: [
            { text: r`Bounce is 2 and curve is 3, which total $5$. The zero $-3$ gives the factor $(x+3)$ and the zero $-8$ gives $(x+8)$.`, math: r`f(x)=a(x+3)^2(x+8)^3` },
            { text: r`Put in $x=-2$. The factors are $-2+3=1$ and $-2+8=6$. Then $1^2=1$ and $6^3=216$.`, math: r`12=a(1)^2(6)^3=216a` },
            { text: r`Divide by $216$ and reduce the fraction by $12$.`, math: r`a=\dfrac{12}{216}=\dfrac1{18}` },
            { text: r`Check the point: $\tfrac1{18}(1)(216)=12$. Check the degree: $2+3=5$.`, math: r`f(x)=\tfrac1{18}(x+3)^2(x+8)^3` },
          ],
          answer: r`$f(x)=\tfrac1{18}(x+3)^2(x+8)^3$.`,
        },
        {
          type: "example",
          title: "6. Quintic with imaginary zeros and a triple zero",
          problem: r`Write in standard form the quintic with zeros $9i$, $-9i$ and a triple zero at $0$, with $a=\tfrac13$. How many x-intercepts does the graph have?`,
          steps: [
            { text: r`Triple zero at $0$ gives $(x-0)^3=x^3$. The pair gives $(x-9i)(x+9i)=x^2-81i^2=x^2+81$. The degree is $3+2=5$, a quintic.`, math: r`f(x)=\tfrac13\,x^3(x^2+81)` },
            { text: r`Multiply $x^3(x^2+81)$ by distributing $x^3$. Add exponents: $x^3\cdot x^2=x^5$.`, math: r`x^5+81x^3` },
            { text: r`Distribute $a=\tfrac13$ to each term: $\tfrac13\cdot81=27$.`, math: r`\tfrac13x^5+27x^3` },
            { text: r`Count x-intercepts. Only real zeros count, so only $x=0$ does. The graph curves through the origin.`, math: r`1\ \text{x-intercept at } x=0` },
          ],
          answer: r`$f(x)=\tfrac13x^5+27x^3$, with one x-intercept at $x=0$.`,
        },
        {
          type: "example",
          title: "7. Imaginary zero, bounce and a point, standard form",
          problem: r`A polynomial with real coefficients has the zero $2i$ and a bounce at $x=1$, and passes through $(0,-8)$. Write it in standard form.`,
          steps: [
            { text: r`The partner of $2i$ is $-2i$. The pair multiplies to $x^2+4$. The bounce gives $(x-1)^2$. The degree is $2+2=4$.`, math: r`f(x)=a(x^2+4)(x-1)^2` },
            { text: r`Put in $(0,-8)$: $0^2+4=4$ and $(0-1)^2=1$.`, math: r`-8=a(4)(1)=4a\ \Rightarrow\ a=-2` },
            { text: r`Expand $(x-1)^2=x^2-2x+1$, then multiply by $x^2+4$ term by term.`, math: r`(x^2-2x+1)(x^2+4)=x^4+4x^2-2x^3-8x+x^2+4=x^4-2x^3+5x^2-8x+4` },
            { text: r`Distribute $a=-2$ to every term.`, math: r`-2x^4+4x^3-10x^2+16x-8` },
            { text: r`Check the point: $f(0)=-8$. Only the real zero $x=1$ is an x-intercept, so the graph has one.`, math: r`f(0)=-8\ \checkmark` },
          ],
          answer: r`$f(x)=-2x^4+4x^3-10x^2+16x-8$, with one x-intercept at $x=1$ (a bounce).`,
        },
        {
          type: "try",
          prompt: r`Write in standard form the quadratic with rational coefficients that has the zero $\sqrt2$ and $a=\tfrac17$.`,
          answer: r`The partner is $-\sqrt2$, and $(x-\sqrt2)(x+\sqrt2)=x^2-2$. So $f(x)=\tfrac17(x^2-2)=\tfrac17x^2-\tfrac27$.`,
          hint: r`Multiply the pair first, then distribute $\tfrac17$ to both terms.`,
        },
        {
          type: "try",
          prompt: r`A cubic with zeros $-1$, $2$ and $4$ (each once) passes through $(3,-8)$. Find $a$.`,
          answer: r`$-8=a(3+1)(3-2)(3-4)=a(4)(1)(-1)=-4a$, so $a=2$. The cubic is $f(x)=2(x+1)(x-2)(x-4)$.`,
          hint: r`At $x=3$ the factors are $4$, $1$ and $-1$.`,
        },
        {
          type: "try",
          prompt: r`Write in standard form the cubic with $a=1$ that passes at $x=3$ and bounces at $x=-2$.`,
          answer: r`$(x-3)(x+2)^2=(x-3)(x^2+4x+4)=x^3+4x^2+4x-3x^2-12x-12=x^3+x^2-8x-12$.`,
          hint: r`Square $(x+2)$ first, then multiply by $(x-3)$.`,
        },
        {
          type: "try",
          prompt: r`A polynomial passes at $x=-2$ and bounces at $x=1$ and goes through $(0,6)$. Write it in intercept form.`,
          answer: r`$f(x)=a(x+2)(x-1)^2$. At $x=0$: $6=a(2)(1)=2a$, so $a=3$ and $f(x)=3(x+2)(x-1)^2$.`,
          hint: r`$(0+2)=2$ and $(0-1)^2=1$.`,
        },
        {
          type: "try",
          prompt: r`Write in standard form the cubic with $a=1$ and zeros $4$ and $2i$.`,
          answer: r`The partner of $2i$ is $-2i$, and the pair gives $x^2+4$. Then $(x-4)(x^2+4)=x^3+4x-4x^2-16=x^3-4x^2+4x-16$.`,
          hint: r`Three zeros for a cubic: $4$, $2i$ and $-2i$.`,
        },
        {
          type: "try",
          prompt: r`A quartic has a pass at $x=-1$ and a curve at $x=2$, and goes through $(1,-20)$. Write it in intercept form.`,
          answer: r`$f(x)=a(x+1)(x-2)^3$. At $x=1$ the factors are $1+1=2$ and $(1-2)^3=(-1)^3=-1$. So $-20=a(2)(-1)=-2a$ and $a=10$. The answer is $f(x)=10(x+1)(x-2)^3$.`,
          hint: r`Pass is exponent 1 and curve is exponent 3, so the degree is $1+3=4$.`,
        },
        {
          type: "try",
          prompt: r`A quintic bounces at $x=-3$, curves at $x=1$ and goes through $(2,100)$. Find $a$, then say which way the left and right ends point.`,
          answer: r`$f(x)=a(x+3)^2(x-1)^3$. At $x=2$: $100=a(5)^2(1)^3=25a$, so $a=4$. The degree 5 is odd and $a=4>0$, so the left end goes down and the right end goes up.`,
          hint: r`At $x=2$ the factors are $2+3=5$ and $2-1=1$.`,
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
            [r`Writing $(x+9i)(x-9i)=x^2-81$`, r`$-(9i)^2=-81i^2=+81$`, r`Use $(x+qi)(x-qi)=x^2+q^2$`],
            [r`Writing $(x-8)$ for the zero $-8$`, r`$-8-8\neq0$`, r`Flip the sign: $(x+8)$`],
            [r`Solving for $a$ and leaving it out of the answer`, r`Without $a$ the graph misses the given point`, r`Rewrite the function with $a$, then check the point`],
            [r`Missing a hidden partner for $i$ or a square root`, r`The polynomial would not have real or rational coefficients`, r`Scan the zeros for $i$ and radicals first`],
            [r`Saying an imaginary zero "bounces" or "passes"`, r`It is not an x-intercept`, r`Only real zeros get pass, bounce or curve`],
            [r`Putting the point into the expanded form`, r`More work and more sign errors`, r`Use the factored form to find $a$`],
            [r`Forgetting to distribute $a$ to every term`, r`Only part of the polynomial is scaled`, r`Write $a(\ldots)$, then multiply each term`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Which zeros imply partners? $2i$, $1+\sqrt3$ and $4-i$ each need one. $3$ and $-1$ do not. Decide this before you multiply anything.`,
        },
      ],
    },
    {
      id: "on-the-test",
      title: "How it shows up on tests",
      blocks: [
        {
          type: "text",
          text: r`Mr. Gloade's practice worksheet has eight problems that mix these methods: a quartic in standard form from two roots plus a bounce; a cubic from a graph with a bounce and a point; a quartic in intercept form through a point; a quadratic with an imaginary root and given $a$; a cubic with a root and a square-root root; a quintic with a bounce, a curve and a point; a quintic with imaginary zeros and a triple root; and a quadratic with a square-root root and a fractional $a$.`,
        },
        {
          type: "list",
          items: [
            r`The **wording** tells the form. "Represent the graph in intercept form" wants factors. Otherwise standard form is expected.`,
            r`**Complex roots are conjugated automatically.** If the sheet lists $8i$, the partner $-8i$ is yours to add.`,
            r`On the EOC (the North Carolina end-of-course test) you may be given a graph and asked to pick the matching equation. Check the zeros, then the multiplicity at each zero, then the y-intercept or end behavior.`,
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Collect all zeros (with hidden partners), assign multiplicities that add up to the degree, find $a$ from one point, and only then decide whether to multiply out.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Type of problem", "What to do", "Key equation or fact"],
    rows: [
      [r`**Zeros and multiplicities**`, r`One factor $(x-r)^m$ per zero, sign flipped`, r`Intercept form $a(x-r_1)^{m_1}\cdots$; degree $=\sum m$`],
      [r`**Description (pass, bounce, curve)**`, r`Use exponents 1, 2, 3, with $a=1$ if nothing else is given`, r`Pass $=1$, bounce $=2$, curve $=3$`],
      [r`**Graph with an extra point**`, r`Read zeros and behavior, then solve for $a$ in the factored form`, r`$a=y_0\div\text{(product of factors at }x_0)$`],
      [r`**Imaginary zero**`, r`Add its partner and multiply the pair`, r`$(x-qi)(x+qi)=x^2+q^2$`],
      [r`**Complex zero $p\pm qi$**`, r`Multiply the pair into a real quadratic`, r`$x^2-2px+(p^2+q^2)$`],
      [r`**Square-root zero**`, r`Add its partner; the radical disappears`, r`$x^2-2px+(p^2-q^2s)$`],
      [r`**Standard form requested**`, r`Expand, combine like terms, distribute $a$ to every term`, r`Leading term has degree $=\sum m$`],
      [r`**Finishing checks**`, r`Check degree, given point, and ends`, r`$f(x_0)=y_0$; $n$ zeros for degree $n$`],
    ],
    caption: r`Five steps: zeros, multiplicities, factors, $a$, form. Then check.`,
  },
  practice: [
    "u2.write-from-roots.intercept-form",
    "u2.write-from-roots.standard-form",
    "u2.solve-for-a.from-point",
    "u2.solve-for-a.then-evaluate",
    "u2.build-from-graph.intercept-form",
    "u2.build-from-graph.standard-form",
    "u2.complex-conjugates.write-polynomial",
    "u2.complex-conjugates.missing-zeros",
  ],
};
