import type { TopicNotes } from "@/lib/content/notes-types";

const T = String.raw;

export const notes: TopicNotes = {
  id: "u6-d1-simplify-multiply-divide",
  unitId: "u6",
  title: "Simplifying, Multiplying and Dividing Rational Expressions",
  subtitle: "Fractions made of polynomials, and how to shrink them, multiply them and divide them.",
  bigIdea: T`A **rational expression** is a fraction whose top and bottom are polynomials. It follows the same rules as a fraction made of whole numbers: you cancel shared **factors**, you multiply straight across, and you divide by flipping the second fraction. The new skill is **factoring**, because the shared pieces are hidden until you factor, and the new danger is that some values of $x$ are not allowed, so you must write them down before you cancel anything.`,
  before: ["f-fractions", "f-factoring", "f-polynomials"],
  videos: [
    {
      youtubeId: "uVpsz-xpnPo",
      title: "Simplifying Rational Expressions",
      seconds: 668,
      why: T`A worked tour of simplifying rational expressions: factor the top and bottom, then cancel what they share. Watch it after **Method: simplify a rational expression**, then again for **Special patterns inside rational expressions**.`,
    },
    {
      youtubeId: "RROSgr4oXjU",
      title: "Multiplying Rational Expressions",
      seconds: 725,
      why: T`Worked examples of multiplying rational expressions. Watch it after **Multiplying rational expressions** to see more problems solved step by step.`,
    },
    {
      youtubeId: "rMVOdIDNjpA",
      title: "Dividing Rational Expressions",
      seconds: 889,
      why: T`Worked examples of dividing rational expressions. Watch it after **Dividing rational expressions** to see the flip-and-multiply method on more problems.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a rational expression is and why you care",
      blocks: [
        {
          type: "text",
          text: T`You already know fractions such as $\frac{6}{15}$. In algebra, the top and bottom of a fraction can hold letters too, for example $\frac{x^2-9}{x^2+5x+6}$. Expressions like this show up when you describe rates (distance over time), work problems (how fast two people finish a job together) and graphs with gaps and walls. In the rest of Unit 6 you will add them, solve equations with them and graph them, so the skills on this page are the base for everything else.`,
        },
        {
          type: "term",
          term: "Exponent (power)",
          meaning: T`A small raised number that says how many times to multiply something by itself. $x^2$ means $x\cdot x$ ("$x$ squared") and $x^3$ means $x\cdot x\cdot x$ ("$x$ cubed"). A dot between things means multiply.`,
          example: T`$5^2=5\cdot5=25$ and $2^3=2\cdot2\cdot2=8$.`,
        },
        {
          type: "term",
          term: "Variable",
          meaning: T`A letter, such as $x$, that stands for a number we do not know yet or that can change.`,
          example: T`In $x+5$, if $x=2$ the expression equals $7$.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: T`An expression made of numbers and a variable, added, subtracted and multiplied, where the variable is raised only to whole-number powers $0,1,2,3,\dots$ and never sits in a denominator.`,
          example: T`$x^2-9$, $2x+7$ and $5$ are polynomials. $\frac{1}{x}$ is not.`,
        },
        {
          type: "term",
          term: "Rational expression",
          meaning: T`A fraction $\dfrac{N}{D}$ where the numerator $N$ (top) and the denominator $D$ (bottom) are polynomials, and $D$ is not $0$. The word "rational" comes from "ratio" (one number compared to another, written as a fraction).`,
          example: T`$\dfrac{x+1}{x-4}$ is a rational expression.`,
        },
        {
          type: "term",
          term: "Binomial and trinomial",
          meaning: T`A **binomial** is a polynomial with two terms, such as $x-3$. A **trinomial** has three terms, such as $x^2+5x+6$.`,
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: T`The plain number multiplied onto a variable. In $5x^2$ the coefficient is $5$. In $x^2$ it is $1$.`,
        },
        {
          type: "term",
          term: "Term",
          meaning: T`A piece of an expression that is **added** or subtracted. In $x+5$ the terms are $x$ and $5$.`,
        },
        {
          type: "term",
          term: "Factor (and factoring)",
          meaning: T`A piece that is **multiplied**. **Factoring** means rewriting an expression as a product of factors. In $(x+2)(x-5)$ the factors are $(x+2)$ and $(x-5)$. Also, $3$ and $5$ are factors of $15$ because $3\cdot5=15$.`,
        },
        {
          type: "callout",
          tone: "remember",
          text: T`**Terms are added. Factors are multiplied.** Only factors can be cancelled. This one sentence prevents the most common mistake in the whole unit.`,
        },
        {
          type: "table",
          headers: ["Question", "Terms", "Factors"],
          rows: [
            ["How they are joined", "Added or subtracted", "Multiplied"],
            [T`In $x+5$`, T`$x$ and $5$`, "none (it is a sum)"],
            [T`In $x(x+5)$`, T`one term, the whole product`, T`$x$ and $(x+5)$`],
            ["Can you cancel them?", "No", "Yes, if the same factor is on the top and the bottom"],
          ],
          caption: "Before you cancel anything, ask: is it multiplied, or added?",
        },
      ],
      subsections: [
        {
          id: "numbers-first",
          title: "Start with numbers: shrinking a fraction",
          blocks: [
            {
              type: "text",
              text: T`To **simplify** a fraction means to write it in a smaller, equal form. Take $\frac{6}{15}$.\n\n1. Write each number as a product: $6=2\cdot3$ and $15=5\cdot3$. (We do this because the shared piece, $3$, is easier to see in a product.)\n2. The fraction is now $\frac{2\cdot3}{5\cdot3}$.\n3. Anything divided by itself is $1$, so $\frac{3}{3}=1$. Write $\frac{2}{5}\cdot\frac{3}{3}=\frac{2}{5}\cdot1=\frac{2}{5}$.\n\nThis is called **cancelling** the common factor $3$. The value did not change: $6\div15=0.4$ and $2\div5=0.4$.`,
            },
            {
              type: "text",
              text: T`Algebra works the same way. The only new job is factoring, because the common factor is usually hidden inside a polynomial. The table shows both side by side.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["", "Numbers", "Polynomials"],
                  rows: [
                    ["Start", "$\\frac{12}{18}$", "$\\frac{x^2-9}{x^2+5x+6}$"],
                    ["Factor", "$\\frac{2\\cdot 6}{3\\cdot 6}$", "$\\frac{(x-3)(x+3)}{(x+2)(x+3)}$"],
                    ["Cancel the shared factor", "$\\frac{2}{3}$", "$\\frac{x-3}{x+2}$"],
                  ],
                },
                caption: T`The same three steps work for numbers and for polynomials: factor, find the shared factor, cancel it.`,
              },
            },
          ],
        },
      ],
    },
    {
      id: "excluded-values",
      title: "Excluded values: numbers that are not allowed",
      blocks: [
        {
          type: "text",
          text: T`You cannot divide by $0$. If you share 6 cookies among 0 people, the question has no answer. So a fraction whose bottom equals $0$ has **no value** (mathematicians say it is not defined). For a rational expression, some values of $x$ make the bottom equal $0$, and those values are not allowed.`,
        },
        {
          type: "term",
          term: "Excluded value (restriction)",
          meaning: T`A value of $x$ that makes a denominator equal $0$, so the expression is not defined there. It is written as $x\neq 3$, read "$x$ is not equal to $3$".`,
          example: T`In $\frac{1}{x-3}$, the value $x=3$ makes the bottom $3-3=0$, so $x\neq3$.`,
        },
        {
          type: "term",
          term: "Domain",
          meaning: T`The set of all values of $x$ you are allowed to use. For a rational expression it is every real number (every number on the number line, including negatives, fractions and decimals) except the excluded values. For $\frac{1}{x-3}$ the domain is every number except $3$. In interval notation, $(a,b)$ means "all numbers between $a$ and $b$", $\cup$ means "together with" and $\infty$ means "keeps going forever", so this domain is $(-\infty,3)\cup(3,\infty)$.`,
        },
        {
          type: "equation",
          name: "Excluded values of a rational expression",
          latex: T`\frac{N(x)}{D(x)}\ \text{is defined only when}\ D(x)\neq 0`,
          inWords: T`A fraction with polynomial top N of x and polynomial bottom D of x has a value only when the bottom is not zero.`,
          symbols: [
            { symbol: "N(x)", meaning: T`the numerator polynomial. The notation $N(x)$ is read "N of x" and means "the polynomial $N$ evaluated at $x$". It is not $N$ times $x$.` },
            { symbol: "D(x)", meaning: T`the denominator polynomial, read "D of x".` },
            { symbol: "\\neq", meaning: T`"is not equal to".` },
            { symbol: "D(x)=0", meaning: T`the equation you solve to find the excluded values.` },
          ],
          use: T`Use it **first**, before you cancel, multiply or divide. Factor each original denominator, set each factor equal to $0$, solve, and list the answers as $x\neq\dots$. In a division also include the zeros of the divisor's numerator (see the division section).`,
          example: T`$\dfrac{x-1}{x^2-x-6}$: the bottom factors as $(x-3)(x+2)$. Setting $x-3=0$ gives $x=3$. Setting $x+2=0$ gives $x=-2$. So $x\neq3$ and $x\neq-2$. Check $x=3$: $3^2-3-6=9-3-6=0$.`,
          formulaId: "u6.excluded-values",
        },
        {
          type: "callout",
          tone: "warning",
          text: T`Use the **original** denominator, not the simplified one. For $\frac{(x-3)(x+3)}{(x+2)(x+3)}$ the answer after cancelling is $\frac{x-3}{x+2}$, but $x=-3$ is **still excluded**, because the original bottom is $0$ there. Cancelling does not make the original expression defined.`,
        },
        {
          type: "visual",
          visual: {
            kind: "rational-explorer",
            props: { numeratorRoots: [2], denominatorRoots: [2, -3], leading: 1 },
            caption: T`The factor $(x-2)$ is on the top and the bottom, so it cancels. The graph still has a gap (a hole) at $x=2$. The factor $(x+3)$ only on the bottom makes a vertical wall at $x=-3$.`,
          },
        },
        {
          type: "try",
          prompt: T`List every excluded value of $\dfrac{x+1}{(x-4)(x+6)}$.`,
          hint: T`Set each factor of the denominator equal to $0$ and solve.`,
          answer: T`$x-4=0$ gives $x=4$. $x+6=0$ gives $x=-6$. So $x\neq4$ and $x\neq-6$. The top $x+1$ does not matter, because a zero on top is allowed.`,
        },
      ],
    },
    {
      id: "simplifying",
      title: "Simplifying a rational expression",
      blocks: [
        {
          type: "equation",
          name: "Cancelling a common factor",
          latex: T`\frac{A\cdot C}{B\cdot C}=\frac{A}{B},\qquad C\neq 0`,
          inWords: T`If the same factor C is multiplied on the top and on the bottom, you can remove it from both, as long as C is not zero.`,
          symbols: [
            { symbol: "A", meaning: T`everything else that is multiplied on the top.` },
            { symbol: "B", meaning: T`everything else that is multiplied on the bottom. It cannot be $0$.` },
            { symbol: "C", meaning: T`the common factor, a whole piece such as $(x+3)$ or $2$ that appears as a multiplied factor on both the top and the bottom.` },
            { symbol: "\\cdot", meaning: T`a dot between two things means multiply them.` },
          ],
          use: T`After you have factored the top and the bottom completely. $C$ must be a factor (multiplied), never a term (added).`,
          example: T`$\dfrac{2\cdot 7}{5\cdot 7}$: here $C=7$, so it equals $\dfrac25$. Check with a calculator: $14\div35=0.4$ and $2\div5=0.4$.`,
          formulaId: "u6.cancel-factors",
        },
        {
          type: "callout",
          tone: "why",
          text: T`Why does cancelling work? $\frac{C}{C}=1$ for any $C$ that is not $0$, and multiplying by $1$ changes nothing: $\frac{A\cdot C}{B\cdot C}=\frac{A}{B}\cdot\frac{C}{C}=\frac{A}{B}\cdot1=\frac{A}{B}$. Terms do not work this way. In $\frac{x+5}{x}$ the $x$ is added to $5$, so there is no $\frac{x}{x}$ piece to pull out. Try $x=5$: $\frac{5+5}{5}=2$, but the false answer "$5$" would be wrong.`,
        },
      ],
      subsections: [
        {
          id: "factoring-tools",
          title: "The factoring tools you need",
          blocks: [
            {
              type: "text",
              text: T`To cancel, you first factor. The tools are listed in the order you should try them. If any of these feels new, read the factoring notes first.`,
            },
            {
              type: "term",
              term: "Greatest common factor (GCF)",
              meaning: T`The biggest number or expression that divides every term evenly. Pull it out first, because it can hide a factor that matches the denominator.`,
              example: T`$2x^2-2x-12=2(x^2-x-6)$. The GCF is $2$. Check by multiplying back: $2\cdot x^2=2x^2$, $2\cdot(-x)=-2x$, $2\cdot(-6)=-12$.`,
            },
            {
              type: "term",
              term: "Perfect square",
              meaning: T`A number or expression you get by multiplying something by itself. $9=3\cdot3$, $25=5\cdot5$ and $x^2=x\cdot x$ are perfect squares. The "something" is called the square root.`,
              example: T`$16$ is a perfect square because $4\cdot4=16$.`,
            },
            {
              type: "equation",
              name: "Difference of squares",
              latex: T`a^2-b^2=(a-b)(a+b)`,
              inWords: T`A square minus a square equals the difference of the roots times the sum of the roots.`,
              symbols: [
                { symbol: "a", meaning: T`the square root of the first term.` },
                { symbol: "b", meaning: T`the square root of the second term.` },
                { symbol: "a^2", meaning: T`$a$ squared, which means $a\cdot a$.` },
              ],
              use: T`Use when you see exactly two terms, both perfect squares, with a **minus** between them. A sum of squares such as $x^2+9$ cannot be factored, so leave it alone.`,
              example: T`$x^2-9$: $a=x$ and $b=3$ because $3^2=9$. So $x^2-9=(x-3)(x+3)$. Check: $(x-3)(x+3)=x^2+3x-3x-9=x^2-9$.`,
            },
            {
              type: "text",
              text: T`For a trinomial $x^2+bx+c$ (here $b$ and $c$ stand for plain numbers), find two numbers that **multiply to $c$** and **add to $b$**. Sign hint: if $c$ is positive, both numbers have the same sign as $b$. If $c$ is negative, one number is positive and one is negative, and the one with the bigger size has the sign of $b$. For $x^2+5x+6$ the numbers are $2$ and $3$, because $2\cdot3=6$ and $2+3=5$, so $x^2+5x+6=(x+2)(x+3)$. For $x^2-x-6$ you need numbers that multiply to $-6$ and add to $-1$. Those are $-3$ and $2$, so $x^2-x-6=(x-3)(x+2)$.`,
            },
          ],
        },
        {
          id: "method-simplify",
          title: "Method: simplify a rational expression",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "**State the excluded values** from the original denominator.",
                "**Factor out the GCF** of the top and the GCF of the bottom.",
                "**Factor what is left** (trinomials, difference of squares, cubes).",
                "**Cancel** each factor that appears on both the top and the bottom.",
                "**Reduce the numbers** (divide the plain-number parts by what they share, for example $\\frac24=\\frac12$) and leave the answer in factored form.",
              ],
            },
            {
              type: "example",
              title: "Difference of squares over a trinomial",
              problem: T`Simplify $\dfrac{x^2-9}{x^2+5x+6}$ and state the excluded values.`,
              steps: [
                { text: T`Factor the bottom first. We need two numbers that multiply to $6$ and add to $5$: they are $2$ and $3$. Then set each factor to $0$. This gives the excluded values before anything is cancelled.`, math: T`x^2+5x+6=(x+2)(x+3)\ \Rightarrow\ x\neq-2,\ x\neq-3` },
                { text: T`Factor the top. It has two terms, both perfect squares, with a minus between them ($x^2$ and $3^2=9$), so use difference of squares.`, math: T`x^2-9=(x-3)(x+3)` },
                { text: T`Write the whole fraction with factors, so the shared pieces are visible.`, math: T`\frac{(x-3)(x+3)}{(x+2)(x+3)}` },
                { text: T`Cancel the common factor $(x+3)$. It is multiplied on both the top and the bottom.`, math: T`\frac{x-3}{x+2}` },
                { text: T`Check with $x=1$. Original: $\frac{1-9}{1+5+6}=\frac{-8}{12}=-\frac23$. Simplified: $\frac{1-3}{1+2}=\frac{-2}{3}$. They agree.` },
              ],
              answer: T`$\dfrac{x-3}{x+2}$, with $x\neq-2$ and $x\neq-3$.`,
            },
            {
              type: "example",
              title: "A GCF hides the common factor",
              problem: T`Simplify $\dfrac{2x^2-2x-12}{4x(x-3)}$ and state the excluded values.`,
              steps: [
                { text: T`The bottom is already factored: $4$, $x$ and $(x-3)$. Set each non-number factor to $0$ to get the excluded values. The factor $4$ is never $0$.`, math: T`x=0\ \text{or}\ x-3=0\ \Rightarrow\ x\neq0,\ x\neq3` },
                { text: T`Pull the GCF $2$ out of the top first. Every term $2x^2$, $-2x$, $-12$ is divisible by $2$.`, math: T`2x^2-2x-12=2(x^2-x-6)` },
                { text: T`Factor the trinomial. We need two numbers that multiply to $-6$ and add to $-1$: they are $-3$ and $2$.`, math: T`2(x^2-x-6)=2(x-3)(x+2)` },
                { text: T`Write the fraction in factored form, then cancel $(x-3)$.`, math: T`\frac{2(x-3)(x+2)}{4x(x-3)}=\frac{2(x+2)}{4x}` },
                { text: T`Reduce the numbers: $\frac{2}{4}=\frac{1}{2}$.`, math: T`\frac{x+2}{2x}` },
              ],
              answer: T`$\dfrac{x+2}{2x}$, with $x\neq0$ and $x\neq3$.`,
            },
            {
              type: "example",
              title: "A difference of cubes on top",
              problem: T`Simplify $\dfrac{x^3-27}{x^2-9}$ and state the excluded values.`,
              steps: [
                { text: T`Factor the bottom with difference of squares ($x^2$ and $3^2=9$). Set each factor to $0$ for the excluded values.`, math: T`x^2-9=(x-3)(x+3)\ \Rightarrow\ x\neq3,\ x\neq-3` },
                { text: T`The top is a difference of cubes: $a=x$ and $b=3$ because $3^3=27$. Use $a^3-b^3=(a-b)(a^2+ab+b^2)$.`, math: T`x^3-27=(x-3)(x^2+3x+9)` },
                { text: T`Write the fraction in factored form and cancel $(x-3)$. The trinomial $x^2+3x+9$ stays, because nothing on the bottom matches it.`, math: T`\frac{(x-3)(x^2+3x+9)}{(x-3)(x+3)}=\frac{x^2+3x+9}{x+3}` },
                { text: T`Check with $x=1$. Original: $\frac{1-27}{1-9}=\frac{-26}{-8}=\frac{13}{4}$. Simplified: $\frac{1+3+9}{1+3}=\frac{13}{4}$.` },
              ],
              answer: T`$\dfrac{x^2+3x+9}{x+3}$, with $x\neq3$ and $x\neq-3$.`,
            },
            {
              type: "try",
              prompt: T`Simplify $\dfrac{x^2-16}{x^2+x-12}$ and state the excluded values.`,
              hint: T`The top is a difference of squares. The bottom needs two numbers that multiply to $-12$ and add to $1$.`,
              answer: T`Top: $(x-4)(x+4)$. Bottom: $(x+4)(x-3)$, since $4\cdot(-3)=-12$ and $4+(-3)=1$. Excluded: $x\neq-4$ and $x\neq3$. Cancel $(x+4)$ to get $\dfrac{x-4}{x-3}$.`,
            },
            {
              type: "try",
              prompt: T`Simplify $\dfrac{3x^2-12}{6x+12}$ and state the excluded values.`,
              hint: T`Pull out the GCF from the top and the bottom first.`,
              answer: T`Top: $3(x^2-4)=3(x-2)(x+2)$. Bottom: $6(x+2)$. Excluded: $x\neq-2$. Cancel $3$ against $6$ (leaving $2$) and cancel $(x+2)$: $\dfrac{x-2}{2}$.`,
            },
          ],
        },
      ],
    },
    {
      id: "special-patterns",
      title: "Special patterns inside rational expressions",
      blocks: [
        {
          type: "text",
          text: T`Two patterns appear often in Honors problems: **opposite binomials** and the **sum or difference of cubes**.`,
        },
      ],
      subsections: [
        {
          id: "opposites",
          title: "Opposite binomials",
          blocks: [
            {
              type: "term",
              term: "Opposite binomials",
              meaning: T`Two two-term expressions that match except for the order of subtraction, such as $(3-x)$ and $(x-3)$. They are negatives of each other.`,
              example: T`If $x=5$: $3-5=-2$ and $5-3=2$. One is the negative of the other.`,
            },
            {
              type: "equation",
              name: "Opposite binomials",
              latex: T`a-x=-(x-a),\qquad \frac{a-x}{x-a}=-1\ \ (x\neq a)`,
              inWords: T`Reversing the order of a subtraction gives the negative of the answer, so a minus x over x minus a equals negative one, as long as x is not a.`,
              symbols: [
                { symbol: "a", meaning: T`a constant, a fixed number such as $3$.` },
                { symbol: "x", meaning: T`the variable.` },
                { symbol: "-(x-a)", meaning: T`the negative of the whole binomial. The minus sign changes both signs inside: $-(x-a)=-x+a=a-x$.` },
                { symbol: "x\\neq a", meaning: T`$x$ cannot equal $a$, because then the bottom $x-a$ is $0$.` },
              ],
              use: T`When one binomial on the top and one on the bottom are the same except reversed. Factor $-1$ out of one so they match, then cancel and keep the $-1$.`,
              example: T`$\dfrac{3-x}{x-3}$ with $x=5$: $\frac{3-5}{5-3}=\frac{-2}{2}=-1$.`,
              formulaId: "u6.opposite-binomials",
            },
            {
              type: "example",
              title: "Opposites in a fraction",
              problem: T`Simplify $\dfrac{5-x}{x^2-25}$ and state the excluded values.`,
              steps: [
                { text: T`Factor the bottom with difference of squares ($x^2$ and $5^2=25$). Then find the excluded values from it.`, math: T`x^2-25=(x-5)(x+5)\ \Rightarrow\ x\neq5,\ x\neq-5` },
                { text: T`The top $5-x$ is the reverse of $x-5$. Factor $-1$ out of the top so it matches the bottom factor.`, math: T`5-x=-1(x-5)` },
                { text: T`Write the fraction and cancel $(x-5)$.`, math: T`\frac{-1(x-5)}{(x-5)(x+5)}=\frac{-1}{x+5}` },
                { text: T`Check with $x=1$. Original: $\frac{5-1}{1-25}=\frac{4}{-24}=-\frac16$. Simplified: $\frac{-1}{1+5}=-\frac16$.` },
              ],
              answer: T`$-\dfrac{1}{x+5}$, with $x\neq5$ and $x\neq-5$.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: T`Do not cancel $(3-x)$ against $(x-3)$ to get $1$. They are opposites, so they give $-1$. The sign is easy to lose.`,
            },
          ],
        },
        {
          id: "cubes",
          title: "Sum and difference of cubes",
          blocks: [
            {
              type: "term",
              term: "Perfect cube",
              meaning: T`A number or expression that is something multiplied by itself three times. $8=2\cdot2\cdot2=2^3$, and $x^3$ is the cube of $x$.`,
              example: T`$27=3^3$ and $64x^3=(4x)^3$.`,
            },
            {
              type: "equation",
              name: "Sum and difference of cubes",
              latex: T`a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)`,
              inWords: T`The sum or difference of two cubes equals the sum or difference of the roots, times a trinomial: a squared, then the opposite sign of a times b, then b squared.`,
              symbols: [
                { symbol: "a", meaning: T`the cube root of the first term.` },
                { symbol: "b", meaning: T`the cube root of the second term.` },
                { symbol: "\\pm", meaning: T`"plus or minus". Read the top sign for the sum of cubes and the bottom sign for the difference.` },
                { symbol: "\\mp", meaning: T`"minus or plus". It is the opposite of $\pm$: when the first factor has $+$, the middle sign of the trinomial is $-$, and the other way around.` },
                { symbol: "ab", meaning: T`$a$ times $b$.` },
              ],
              use: T`When the top or bottom has two terms that are both perfect cubes. Signs: **S**ame sign as the original, **O**pposite, **A**lways **P**ositive (SOAP). The trinomial $a^2\mp ab+b^2$ cannot be factored further, so it cancels only against an identical copy.`,
              example: T`$x^3-8$: $a=x$, $b=2$ because $2^3=8$. So $x^3-8=(x-2)(x^2+2x+4)$. Check with $x=3$: $27-8=19$, and $(3-2)(9+6+4)=1\cdot19=19$.`,
              formulaId: "u6.cubes-factoring",
            },
            {
              type: "text",
              text: T`The other case works the same way: $x^3+8=(x+2)(x^2-2x+4)$. Check with $x=1$: $1+8=9$ and $(1+2)(1-2+4)=3\cdot3=9$.`,
            },
            {
              type: "callout",
              tone: "tip",
              text: T`Do not try to factor the trinomial left over. For $x^2+2x+4$ the numbers would need to multiply to $4$ and add to $2$. The pairs that multiply to $4$ are $1,4$ and $2,2$ and their negatives, which add to $5$, $4$, $-5$ and $-4$. None gives $2$, so it cannot be factored. Leave it as it is.`,
            },
          ],
        },
      ],
    },
    {
      id: "multiplying",
      title: "Multiplying rational expressions",
      blocks: [
        {
          type: "text",
          text: T`With numbers, $\frac23\cdot\frac45=\frac{2\cdot4}{3\cdot5}=\frac{8}{15}$. You multiply the tops and multiply the bottoms. No common denominator is needed. Rational expressions work the same way.`,
        },
        {
          type: "equation",
          name: "Multiplying rational expressions",
          latex: T`\frac{A}{B}\cdot\frac{C}{D}=\frac{AC}{BD}`,
          inWords: T`To multiply two fractions, multiply the tops together and multiply the bottoms together.`,
          symbols: [
            { symbol: "A,\\ C", meaning: T`the numerators (tops), polynomials.` },
            { symbol: "B,\\ D", meaning: T`the denominators (bottoms), polynomials that are not $0$.` },
            { symbol: "AC", meaning: T`$A$ times $C$. Two things written side by side mean multiply.` },
          ],
          use: T`Whenever two rational expressions are multiplied. Factor every top and bottom first, then cancel any factor on a top against any factor on a bottom, even if they come from different fractions. The excluded values come from $B$ and $D$.`,
          example: T`$\dfrac{2}{3}\cdot\dfrac{9}{4}=\dfrac{2\cdot9}{3\cdot4}=\dfrac{18}{12}=\dfrac32$. Cancelling first is easier: $2$ against $4$ and $3$ against $9$ gives $\dfrac{1\cdot3}{1\cdot2}=\dfrac32$.`,
          formulaId: "u6.multiply-rational",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Factor every top and every bottom completely (GCF first).",
            "List the excluded values from every **original** denominator.",
            "Cancel any factor on a top against the same factor on a bottom, across both fractions.",
            "Multiply what is left. You may leave it in factored form.",
          ],
        },
        {
          type: "example",
          title: "Two fractions, easy",
          problem: T`Multiply $\dfrac{x+2}{x-3}\cdot\dfrac{x^2-9}{x^2+2x}$ and state the excluded values.`,
          steps: [
            { text: T`Factor everything. $x^2-9$ is a difference of squares. $x^2+2x$ has the GCF $x$.`, math: T`\frac{x+2}{x-3}\cdot\frac{(x-3)(x+3)}{x(x+2)}` },
            { text: T`Find the excluded values from the original bottoms. $x-3=0$ gives $x=3$. $x(x+2)=0$ gives $x=0$ or $x=-2$.`, math: T`x\neq3,\ x\neq0,\ x\neq-2` },
            { text: T`Cancel across the fractions. $(x+2)$ is on the top of the first fraction and the bottom of the second. $(x-3)$ is on the bottom of the first and the top of the second.`, math: T`\frac{\cancel{(x+2)}\,\cancel{(x-3)}\,(x+3)}{\cancel{(x-3)}\,x\,\cancel{(x+2)}}` },
            { text: T`What remains is $(x+3)$ on the top and $x$ on the bottom.`, math: T`\frac{x+3}{x}` },
            { text: T`Check with $x=1$. Original: $\frac{3}{-2}\cdot\frac{-8}{3}=\frac{-24}{-6}=4$. Simplified: $\frac{1+3}{1}=4$.` },
          ],
          answer: T`$\dfrac{x+3}{x}$, with $x\neq3,\,0,\,-2$.`,
        },
        {
          type: "example",
          title: "Multiplying four polynomials",
          problem: T`Multiply $\dfrac{x^2-x-12}{x^2-4}\cdot\dfrac{x^2+5x+6}{x^2-9}$ and state the excluded values.`,
          steps: [
            { text: T`Factor all four polynomials. $x^2-x-12$: numbers that multiply to $-12$ and add to $-1$ are $-4$ and $3$. $x^2+5x+6$: $2$ and $3$. The other two are differences of squares.`, math: T`\frac{(x-4)(x+3)}{(x-2)(x+2)}\cdot\frac{(x+2)(x+3)}{(x-3)(x+3)}` },
            { text: T`Excluded values come from the original bottoms $(x-2)(x+2)$ and $(x-3)(x+3)$.`, math: T`x\neq2,\ x\neq-2,\ x\neq3,\ x\neq-3` },
            { text: T`Cancel $(x+2)$: one copy is on the top of the second fraction and one is on the bottom of the first. Cancel $(x+3)$ once too. The top has two copies of $(x+3)$ and the bottom has one, so one copy stays on top.`, math: T`\frac{(x-4)\,\cancel{(x+3)}\,(x+3)\,\cancel{(x+2)}}{\cancel{(x+2)}\,(x-2)\,(x-3)\,\cancel{(x+3)}}` },
            { text: T`Multiply what is left and keep it factored.`, math: T`\frac{(x-4)(x+3)}{(x-2)(x-3)}` },
            { text: T`Check with $x=1$. Original: $\frac{1-1-12}{1-4}\cdot\frac{1+5+6}{1-9}=\frac{-12}{-3}\cdot\frac{12}{-8}=4\cdot(-1.5)=-6$. Simplified: $\frac{(1-4)(1+3)}{(1-2)(1-3)}=\frac{-12}{2}=-6$.` },
          ],
          answer: T`$\dfrac{(x-4)(x+3)}{(x-2)(x-3)}$, with $x\neq\pm2,\ \pm3$.`,
        },
        {
          type: "callout",
          tone: "why",
          text: T`Why can you cancel across two fractions? Multiplying gives one big fraction $\frac{AC}{BD}$. A factor on the top (in $A$ or $C$) and the same factor on the bottom (in $B$ or $D$) are both in that one fraction, so the rule $\frac{X\cdot Y}{X\cdot Z}=\frac YZ$ applies. If everything cancels, the answer is $1$ (because $\frac{X}{X}=1$), valid for all allowed values of $x$.`,
        },
        {
          type: "try",
          prompt: T`Multiply $\dfrac{x+2}{x-3}\cdot\dfrac{x-3}{x+2}$ and state the excluded values.`,
          hint: T`Cancel every factor you can and see what is left.`,
          answer: T`Excluded: $x\neq3$ and $x\neq-2$. Everything cancels, leaving $1$. So the expression equals $1$ for every allowed $x$.`,
        },
        {
          type: "try",
          prompt: T`Multiply $\dfrac{x^2-1}{x+5}\cdot\dfrac{x+5}{x-1}$ and state the excluded values.`,
          hint: T`$x^2-1$ is a difference of squares. The bottoms are $x+5$ and $x-1$.`,
          answer: T`$\dfrac{(x-1)(x+1)}{x+5}\cdot\dfrac{x+5}{x-1}$. Excluded: $x\neq-5$ and $x\neq1$. Cancel $(x+5)$ and $(x-1)$ to get $x+1$.`,
        },
      ],
    },
    {
      id: "dividing",
      title: "Dividing rational expressions",
      blocks: [
        {
          type: "text",
          text: T`Dividing by a fraction means multiplying by its flipped version. With numbers, $\frac23\div\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56$.`,
        },
        {
          type: "term",
          term: "Reciprocal",
          meaning: T`The flipped fraction. The reciprocal of $\frac{C}{D}$ is $\frac{D}{C}$. A nonzero number times its reciprocal is $1$.`,
          example: T`The reciprocal of $\frac45$ is $\frac54$, and $\frac45\cdot\frac54=\frac{20}{20}=1$.`,
        },
        {
          type: "term",
          term: "Divisor",
          meaning: T`The thing you divide **by**. In $\frac AB\div\frac CD$, the divisor is $\frac CD$, the second fraction.`,
        },
        {
          type: "equation",
          name: "Dividing rational expressions",
          latex: T`\frac{A}{B}\div\frac{C}{D}=\frac{A}{B}\cdot\frac{D}{C}`,
          inWords: T`To divide by a fraction, multiply by its reciprocal: keep the first fraction, change the division sign to multiplication, and flip the second fraction.`,
          symbols: [
            { symbol: "A,\\ B", meaning: T`the top and bottom of the first fraction. $B\neq0$.` },
            { symbol: "C,\\ D", meaning: T`the top and bottom of the divisor (the second fraction). $C\neq0$ and $D\neq0$.` },
            { symbol: "\\div", meaning: T`"divided by".` },
            { symbol: "\\frac{D}{C}", meaning: T`the reciprocal of $\frac CD$. Only the second fraction is flipped.` },
          ],
          use: T`Whenever one rational expression is divided by another. The excluded values are the zeros of $B$, $D$ **and $C$**, because after the flip $C$ is in a denominator, and the original division by $\frac CD$ is also impossible when $\frac CD=0$.`,
          example: T`$\dfrac{3}{4}\div\dfrac{9}{8}=\dfrac34\cdot\dfrac89=\dfrac{24}{36}=\dfrac23$.`,
          formulaId: "u6.divide-rational",
        },
        {
          type: "callout",
          tone: "why",
          text: T`Why is the numerator of the divisor restricted? You cannot divide by a quantity that equals $0$. If $C=0$ then the divisor $\frac CD$ is $0$, and the original problem asks for a division by $0$. The flipped version also shows it: $C$ would be a bottom. So $C\neq0$ is a restriction even though $C$ was a numerator.`,
        },
        {
          type: "example",
          title: "Easy division with a restriction on the divisor",
          problem: T`Divide $\dfrac{x}{x+1}\div\dfrac{x-2}{x+1}$ and state the excluded values.`,
          steps: [
            { text: T`Excluded values. Both bottoms are $x+1$, so $x\neq-1$. The divisor's numerator is $x-2$, so $x\neq2$.`, math: T`x\neq-1,\ x\neq2` },
            { text: T`Flip only the second fraction and change to multiplication.`, math: T`\frac{x}{x+1}\cdot\frac{x+1}{x-2}` },
            { text: T`Cancel $(x+1)$, which is on the bottom of the first and the top of the second.`, math: T`\frac{x}{x-2}` },
            { text: T`Check with $x=3$. Original: $\frac{3}{4}\div\frac{1}{4}=3$. Simplified: $\frac{3}{3-2}=3$.` },
          ],
          answer: T`$\dfrac{x}{x-2}$, with $x\neq-1$ and $x\neq2$.`,
        },
        {
          type: "example",
          title: "Division with a sum of cubes",
          problem: T`Divide $\dfrac{x^3+8}{x^2-4}\div\dfrac{x^2-2x+4}{x^2-4x+4}$ and state the excluded values.`,
          steps: [
            { text: T`Factor everything. $x^3+8=(x+2)(x^2-2x+4)$ is a sum of cubes with $a=x$, $b=2$. $x^2-4=(x-2)(x+2)$. $x^2-4x+4=(x-2)^2$, a perfect square trinomial (two numbers that multiply to $4$ and add to $-4$ are $-2$ and $-2$).`, math: T`\frac{(x+2)(x^2-2x+4)}{(x-2)(x+2)}\div\frac{x^2-2x+4}{(x-2)^2}` },
            { text: T`Excluded values from the original bottoms: $(x-2)(x+2)$ gives $x\neq2,-2$, and $(x-2)^2$ gives $x\neq2$. The divisor's top $x^2-2x+4$ is never $0$: it equals $(x-1)^2+3$, a square (never negative) plus $3$, so it is always at least $3$. It adds no restriction.`, math: T`x\neq2,\ x\neq-2` },
            { text: T`Flip the second fraction only.`, math: T`\frac{(x+2)(x^2-2x+4)}{(x-2)(x+2)}\cdot\frac{(x-2)^2}{x^2-2x+4}` },
            { text: T`Write $(x-2)^2$ as $(x-2)(x-2)$, then cancel $(x+2)$, the trinomial $(x^2-2x+4)$ and one copy of $(x-2)$.`, math: T`\frac{\cancel{(x+2)}\,\cancel{(x^2-2x+4)}\,\cancel{(x-2)}(x-2)}{\cancel{(x-2)}\,\cancel{(x+2)}\,\cancel{(x^2-2x+4)}}=x-2` },
            { text: T`Check with $x=3$. Original: $\frac{35}{5}\div\frac{7}{1}=7\div7=1$. Simplified: $3-2=1$.` },
          ],
          answer: T`$x-2$, with $x\neq2$ and $x\neq-2$.`,
        },
        {
          type: "text",
          text: T`**Stacked layout.** Sometimes a division is written as a big fraction with a fraction on top and a fraction on the bottom, called a **complex fraction**. The long middle bar means divide. So $\dfrac{\frac{x}{x+1}}{\frac{x-2}{x+1}}$ means exactly $\frac{x}{x+1}\div\frac{x-2}{x+1}$. Rewrite it with the $\div$ sign and solve it as above. The answer is $\frac{x}{x-2}$ with $x\neq-1$ and $x\neq2$.`,
        },
        {
          type: "try",
          prompt: T`Divide $\dfrac{x^2-9}{x+4}\div\dfrac{x-3}{x^2-16}$ and state the excluded values.`,
          hint: T`Excluded values come from $x+4$, $x^2-16$ and the divisor's top $x-3$. Flip only the second fraction.`,
          answer: T`Excluded: $x\neq-4$, $x\neq4$, $x\neq3$. Flip: $\dfrac{(x-3)(x+3)}{x+4}\cdot\dfrac{(x-4)(x+4)}{x-3}$. Cancel $(x-3)$ and $(x+4)$ to get $(x+3)(x-4)$.`,
        },
        {
          type: "try",
          prompt: T`Divide $\dfrac{x^3-8}{x^2-4}\div\dfrac{x^2+2x+4}{x^2+4x+4}$ and state the excluded values.`,
          hint: T`$x^3-8=(x-2)(x^2+2x+4)$ and $x^2+4x+4=(x+2)^2$.`,
          answer: T`Excluded: $x\neq2$, $x\neq-2$. After flipping and cancelling, the answer is $x+2$. Check with $x=1$: $\frac{-7}{-3}\div\frac{7}{9}=\frac73\cdot\frac97=3$, and $1+2=3$.`,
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
            [T`Cancelling terms: $\frac{x+5}{x}=5$`, T`$x$ is added to $5$, so it is not a factor of the top. Try $x=5$: $\frac{10}{5}=2$, not $5$.`, "Factor first. Cancel only multiplied factors."],
            [T`Cancelling in $\frac{x^2+4}{x^2+9}$ to get $\frac49$`, T`The $x^2$ pieces are added to $4$ and $9$, so they are terms.`, "If nothing is multiplied and shared, nothing cancels."],
            ["Skipping the GCF, then saying it will not simplify", T`$2x^2-2x-12$ looks stuck, but $2(x-3)(x+2)$ has a factor that matches the bottom.`, "Pull out the GCF from every polynomial first."],
            [T`Listing excluded values from the simplified answer`, T`The original expression is not defined at every zero of the original bottom, even for a factor that cancelled.`, "Write the excluded values before you cancel."],
            [T`Flipping the first fraction, or forgetting the divisor's top`, T`Only the divisor becomes a reciprocal, and its top can be $0$.`, "Circle the second fraction, flip it, and include its zeros."],
            [T`Cancelling $(3-x)$ with $(x-3)$ to get $1$`, T`They are opposites, so the quotient is $-1$.`, T`Factor $-1$ out of one binomial.`],
            [T`Trying to factor $x^2+2x+4$`, T`It cannot be factored, so it cancels only against an identical trinomial.`, T`The trinomial from a cubes pattern cannot be factored. Leave it alone.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: T`A true-looking final line can still be incomplete. Writing only $\frac{x-3}{x+2}$ for the first example above would say it equals the original expression everywhere, but the original is not defined at $x=-3$. Always attach the excluded values.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on Mr. Gloade's tests and the EOC (End-of-Course exam)",
      blocks: [
        {
          type: "list",
          items: [
            T`**State the excluded values:** from every original denominator, shown as $x\neq\dots$. His answer keys list every zero of every original denominator.`,
            T`**Simplify:** state restrictions, factor with the GCF first, cancel like factors top and bottom, reduce the coefficients. The answer is left in **factored form**, so $\frac{(x-4)(x+3)}{(x-2)(x-3)}$ is acceptable.`,
            T`**Multiply and divide:** the Kuta practice sheets (printable worksheets) give 10 multiply and 10 divide problems, each saying "state the excluded values". Some cancel completely to $1$.`,
            T`**Honors patterns:** sum or difference of cubes, and opposite binomials.`,
            T`**Choose-the-step questions:** decide which line of a solution is a valid step, or which list of excluded values is correct.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: T`Check your final answer by picking an allowed value of $x$ (not zero, not an excluded value) and putting it into both the original and the answer. If the numbers match, your algebra is almost certainly right. Mr. Gloade's slides also use "rational function" and "rational expression" for the same objects.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "How to use it"],
    rows: [
      ["Terms vs factors", T`$x+5$ is added (terms). $x(x+5)$ is multiplied (factors).`, "Cancel factors only."],
      ["Rational expression", T`$\dfrac{N(x)}{D(x)}$, polynomial over polynomial`, "Behaves like a numeric fraction."],
      ["Excluded values", T`$D(x)\neq0$`, "Factor each original denominator, set each factor to $0$. List them before cancelling."],
      ["Domain", T`all real numbers except the excluded values, e.g. $(-\infty,3)\cup(3,\infty)$`, T`Write it as $x\neq\dots$ or as intervals.`],
      ["Cancelling", T`$\dfrac{AC}{BC}=\dfrac AB$`, "Only factors cancel, never terms. Factor completely, GCF first."],
      ["Opposite binomials", T`$\dfrac{a-x}{x-a}=-1$`, "Factor $-1$ out of one binomial so they match."],
      ["Difference of squares", T`$a^2-b^2=(a-b)(a+b)$`, "Two perfect squares with a minus between them."],
      ["Sum and difference of cubes", T`$a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$`, "SOAP signs. The trinomial never factors and cancels only with a copy."],
      ["Multiplying", T`$\dfrac AB\cdot\dfrac CD=\dfrac{AC}{BD}$`, "Factor all, cancel across the fractions, multiply what is left."],
      ["Stacked (complex) fraction", "a fraction over a fraction", T`The long bar means $\div$. Rewrite it with $\div$ and divide.`],
      ["Dividing", T`$\dfrac AB\div\dfrac CD=\dfrac AB\cdot\dfrac DC$`, "Flip only the second fraction. Also exclude the zeros of $C$."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u6.rational-domain.excluded",
    "u6.rational-domain.select",
    "u6.rational-domain.interval",
    "u6.simplify-rational.cancel",
    "u6.simplify-rational.special",
    "u6.simplify-rational.valid-step",
    "u6.multiply-divide-rational.multiply",
    "u6.multiply-divide-rational.divide",
  ],
};
