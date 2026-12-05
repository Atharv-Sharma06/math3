import type { TopicNotes } from "@/lib/content/notes-types";

const T = String.raw;

export const notes: TopicNotes = {
  id: "u6-d3-solve-rational",
  unitId: "u6",
  title: "Solving Rational Expressions (Equations)",
  subtitle: "How to get rid of the fractions, solve, and then throw out answers that break the original equation.",
  bigIdea: T`A **rational equation** is an equation with a fraction that has a variable in the bottom. To solve one, you multiply every term by the same expression so all the fractions disappear, then solve the ordinary equation that is left. Because that multiplying can create answers that make a bottom equal to zero, you must check every answer at the end and cross out the ones that fail.`,
  before: ["f-fractions", "f-solving-equations", "f-polynomials", "f-factoring", "f-quadratics", "u6-d1-simplify-multiply-divide", "u6-d2-add-subtract"],
  videos: [
    {
      youtubeId: "1fR_9ke5-n8",
      title: "Solving Rational Equations",
      seconds: 663,
      why: T`Shows how to solve equations that have fractions with $x$ on the bottom, starting from the basics. Watch it after **The method, step by step** and compare it with **Worked examples**.`,
    },
    {
      youtubeId: "PvMYq9JD724",
      title: "Extraneous Solutions of Rational Equations",
      seconds: 836,
      why: T`Explains extraneous solutions, the answers you must throw out, in rational equations. Watch it with **Checking: extraneous solutions**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a rational equation is and why you care",
      blocks: [
        {
          type: "text",
          text: T`Some problems give you a fraction with an unknown number on the bottom, such as "$\frac{6}{x}$ plus something equals something". To find the unknown, you need a way to deal with that fraction. These notes show the method. It is used for rates, work problems and graphs of rational functions later in this unit.`,
        },
        {
          type: "term",
          term: "Variable",
          meaning: T`A letter, usually $x$, that stands for a number you do not know yet.`,
          example: T`In $x+2=5$, the variable $x$ is $3$.`,
        },
        {
          type: "term",
          term: "Fraction",
          meaning: T`A number written as a top part over a bottom part. $\frac{3}{4}$ means 3 parts out of 4. The bar means "divided by".`,
        },
        {
          type: "term",
          term: "Numerator and denominator",
          meaning: T`The **numerator** is the top of a fraction. The **denominator** is the bottom.`,
          example: T`In $\frac{3}{x+1}$ the numerator is $3$ and the denominator is $x+1$.`,
        },
        {
          type: "term",
          term: "Rational expression",
          meaning: T`A fraction whose top and bottom are polynomials (sums of terms such as $x^2$, $3x$ and $5$). It has no equals sign.`,
          example: T`$\frac{x+1}{x-2}$ and $\frac{5}{x}$ are rational expressions.`,
        },
        {
          type: "term",
          term: "Rational equation",
          meaning: T`An equation (two sides joined by an equals sign) that contains at least one rational expression with the variable in the denominator.`,
          example: T`$\frac{3}{x}+\frac{1}{2}=\frac{5}{2x}$ is a rational equation.`,
        },
      ],
      subsections: [
        {
          id: "solve-or-combine",
          title: "Solve or combine? Look for the equals sign",
          blocks: [
            {
              type: "text",
              text: T`Two problems can look alike and ask for different things.\n\n- With **no equals sign**, you combine or simplify. The answer is an expression.\n- With an **equals sign**, you solve. The answer is a number (or numbers) for $x$.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Looks like", "Task", "Answer is"],
                  rows: [
                    [T`$\frac{1}{x}+\frac{1}{3}$`, "Combine", "an expression"],
                    [T`$\frac{1}{x}+\frac{1}{3}=\frac{1}{2}$`, "Solve", "a value of $x$"],
                  ],
                },
                caption: "Check for an equals sign before you start.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Factor (as a verb) and factor (as a noun)",
          meaning: T`A **factor** is a number or expression that is multiplied with others to make a product. To **factor** means to rewrite something as a product of factors.`,
          example: T`$6=2\cdot3$, so $2$ and $3$ are factors of $6$. Also $x^2-x-6=(x-3)(x+2)$, so $(x-3)$ and $(x+2)$ are factors.`,
        },
        {
          type: "term",
          term: "Polynomial, linear and quadratic",
          meaning: T`A **polynomial** is a sum of terms made of numbers and powers of $x$, like $x^2-x-6$. The small raised number (the **exponent**) tells how many times $x$ is multiplied by itself. An equation whose highest power is $x$ is **linear**. If the highest power is $x^2$ it is **quadratic**.`,
          example: T`$2x+3=7$ is linear. $x^2-x-2=0$ is quadratic.`,
        },
        {
          type: "term",
          term: "Like terms and the distributive property",
          meaning: T`**Like terms** have the same letter part, so they can be added: $3x+2x=5x$. The **distributive property** says a number outside parentheses multiplies every term inside.`,
          example: T`$2(x-1)=2\cdot x-2\cdot1=2x-2$.`,
        },
        {
          type: "term",
          term: "Difference of squares",
          meaning: T`A pattern for factoring a square minus a square: $a^2-b^2=(a-b)(a+b)$.`,
          example: T`$x^2-4=x^2-2^2=(x-2)(x+2)$.`,
        },
        {
          type: "term",
          term: "Excluded (restricted) value",
          meaning: T`A number that makes a denominator equal to $0$. You cannot divide by zero, so an excluded value can never be an answer.`,
          example: T`In $\frac{5}{x-3}$, the value $x=3$ is excluded, because $3-3=0$.`,
        },
        {
          type: "term",
          term: "Least common denominator (LCD)",
          meaning: T`The smallest expression that every denominator divides into evenly. You find it by factoring each denominator, then taking every different factor once, at its highest power.`,
          example: T`For denominators $x$, $3$ and $6$, the LCD is $6x$.`,
        },
        {
          type: "term",
          term: "Clearing the fractions",
          meaning: T`Multiplying every term of an equation by the LCD so that every denominator cancels and no fractions remain.`,
        },
        {
          type: "term",
          term: "Extraneous solution",
          meaning: T`A number that comes out of your algebra but does not work in the **original** equation, usually because it is an excluded value. "Extraneous" means "not belonging".`,
          example: T`Solving $\frac{x}{x-2}=\frac{2}{x-2}+3$ gives $x=2$. But $x=2$ makes $x-2=0$, so it is extraneous.`,
        },
        {
          type: "term",
          term: "Proportion",
          meaning: T`An equation with exactly one fraction on each side, such as $\frac{a}{b}=\frac{c}{d}$.`,
        },
      ],
    },
    {
      id: "the-idea",
      title: "The idea: why multiplying clears fractions",
      blocks: [
        {
          type: "text",
          text: T`An equation says the left side and the right side are the same number. If you do the **same thing to both sides**, they stay equal. Multiplying both sides by the same number is one of those allowed moves.`,
        },
        {
          type: "text",
          text: T`Start with a fraction you know: $\frac{1}{2}+\frac{1}{3}=\frac{5}{6}$. The LCD of 2 and 3 is 6. Multiply every term by 6:\n\n- $6\times\frac{1}{2}=3$\n- $6\times\frac{1}{3}=2$\n- $6\times\frac{5}{6}=5$\n\nYou get $3+2=5$, which is true, and it has no fractions. The same trick works when the denominator has $x$ in it.`,
        },
        {
          type: "callout",
          tone: "why",
          text: T`Multiplying by the LCD cancels each denominator because the LCD contains every denominator as a factor. For example, $6x\cdot\frac{2}{x}$: the $x$ on the top and the $x$ on the bottom cancel, leaving $6\cdot2=12$. Cancelling works because $\frac{x}{x}=1$, and that is true only when $x\neq0$. This is why $x=0$ must be excluded.`,
        },
        {
          type: "callout",
          tone: "why",
          text: T`Why check at the end? If the LCD is $x-2$, then at $x=2$ you would be multiplying both sides by $0$. Multiplying by zero turns any equation into $0=0$, so it can make a false statement look true. An answer that came from that step cannot be trusted until you test it in the original equation.`,
        },
      ],
    },
    {
      id: "the-equations",
      title: "The equations and rules",
      blocks: [
        {
          type: "text",
          text: T`There are four rules in this topic. Each one is shown on its own, then they are put together into a method.`,
        },
      ],
      subsections: [
        {
          id: "excluded-values-rule",
          title: "Rule 1: find the excluded values",
          blocks: [
            {
              type: "equation",
              name: "Excluded values of a rational expression",
              latex: T`\frac{N(x)}{D(x)}\ \text{is defined only when}\ D(x)\neq 0`,
              inWords: T`A fraction with top N of x and bottom D of x only makes sense when the bottom, D of x, is not equal to zero.`,
              symbols: [
                { symbol: T`N(x)`, meaning: T`The numerator, written as "N of $x$". The parentheses mean "depends on $x$". They do not mean multiply.` },
                { symbol: T`D(x)`, meaning: T`The denominator, "D of $x$". Solve $D(x)=0$ to find the excluded values.` },
                { symbol: T`\neq`, meaning: T`"Is not equal to".` },
                { symbol: T`\text{is defined}`, meaning: T`"Has a real value". A fraction with a zero denominator has none.` },
              ],
              use: T`Do this first, before any solving. Factor each **original** denominator (before anything cancels), set each factor equal to $0$, and write the results as $x\neq\dots$.`,
              example: T`Denominator $x^2-x-6$. Factor: $x^2-x-6=(x-3)(x+2)$. Set each factor to $0$: $x-3=0$ gives $x=3$, and $x+2=0$ gives $x=-2$. So $x\neq3$ and $x\neq-2$.`,
              formulaId: "u6.excluded-values",
            },
            {
              type: "text",
              text: T`When there are several fractions, list the excluded values for **every** denominator, including a squared one. For $\frac{5}{x+3}+\frac{2}{x^2}=1$: $x+3=0$ gives $x=-3$, and $x^2=0$ gives $x=0$. So $x\neq-3$ and $x\neq0$. Three more shapes: a monomial (one-term) denominator $5x$ gives $x\neq0$. A linear denominator $x+4$ gives $x\neq-4$. A factored denominator $(x-1)(x+6)$ gives $x\neq1$ and $x\neq-6$. A plain number such as $1$ on the right side is not a denominator that depends on $x$, so it adds no restriction.`,
            },
          ],
        },
        {
          id: "lcd-rule",
          title: "Rule 2: build the LCD",
          blocks: [
            {
              type: "equation",
              name: "Building the LCD",
              latex: T`\text{LCD}=\prod(\text{each distinct factor})^{\text{highest power}}`,
              inWords: T`The least common denominator is every different factor from the denominators, each taken once, raised to the highest power it has in any denominator, all multiplied together.`,
              symbols: [
                { symbol: T`\text{LCD}`, meaning: T`Least common denominator, kept in factored form.` },
                { symbol: T`\prod`, meaning: T`The capital Greek letter pi, used here to mean "multiply together all of these".` },
                { symbol: T`\text{distinct factor}`, meaning: T`A factor that is different from the others, such as $(x-3)$ or $(x+2)$. If it appears in more than one denominator, count it once.` },
                { symbol: T`\text{highest power}`, meaning: T`The biggest exponent that factor has in any one denominator.` },
              ],
              use: T`Factor every denominator first. Numbers count as factors too. A factor shared by two denominators is used once, not twice.`,
              example: T`Denominators $x^2-x-6=(x-3)(x+2)$ and $x^2+x-2=(x+2)(x-1)$. The distinct factors are $(x-3)$, $(x+2)$ and $(x-1)$. The LCD is $(x-3)(x+2)(x-1)$. The shared factor $(x+2)$ appears once.`,
              formulaId: "u6.lcd-build",
            },
          ],
        },
        {
          id: "clear-rule",
          title: "Rule 3: clear the fractions",
          blocks: [
            {
              type: "equation",
              name: "Clearing the fractions with the LCD",
              latex: T`\text{LCD}\cdot\frac{A}{B}=\frac{\text{LCD}}{B}\cdot A`,
              inWords: T`Multiplying a fraction A over B by the LCD gives the LCD divided by B, times A. Because B goes into the LCD evenly, LCD divided by B is a whole expression with no fraction.`,
              symbols: [
                { symbol: T`\text{LCD}`, meaning: T`The least common denominator you built in Rule 2. It is multiplied by **every** term on both sides.` },
                { symbol: T`A`, meaning: T`The numerator of one fraction in the equation.` },
                { symbol: T`B`, meaning: T`The denominator of that fraction. It divides evenly into the LCD.` },
                { symbol: T`\cdot`, meaning: T`A multiplication dot.` },
              ],
              use: T`Use for any rational equation that has two or more fractions or a fraction plus a plain number. The LCD must not be $0$, so keep the excluded values.`,
              example: T`Take $\frac{2}{x}$ with LCD $6x$. Then $\frac{6x}{x}=6$, so $6x\cdot\frac{2}{x}=6\cdot2=12$. Take $\frac{1}{3}$: $\frac{6x}{3}=2x$, so $6x\cdot\frac{1}{3}=2x\cdot1=2x$.`,
            },
          ],
        },
        {
          id: "cross-rule",
          title: "Rule 4: cross-multiplication (a shortcut for one case)",
          blocks: [
            {
              type: "equation",
              name: "Cross-multiplication",
              latex: T`\frac{a}{b}=\frac{c}{d}\ \Longrightarrow\ ad=bc`,
              inWords: T`If a over b equals c over d, then a times d equals b times c.`,
              symbols: [
                { symbol: T`a,\ c`, meaning: T`The numerators (tops) of the two fractions.` },
                { symbol: T`b,\ d`, meaning: T`The denominators (bottoms). Neither may be $0$.` },
                { symbol: T`\Longrightarrow`, meaning: T`"Leads to". The arrow says the second statement follows from the first.` },
                { symbol: T`ad,\ bc`, meaning: T`$a$ times $d$ and $b$ times $c$. Letters side by side mean multiply.` },
              ],
              use: T`Only when **each side is exactly one fraction**. It is the same as multiplying both sides by $b\cdot d$. For two or more fractions on a side, use the LCD method. Check the answers against the excluded values.`,
              example: T`$\frac{2x+1}{x-3}=\frac{3}{2}$. Here $a=2x+1$, $b=x-3$, $c=3$, $d=2$. So $2(2x+1)=3(x-3)$, which is $4x+2=3x-9$. Subtract $3x$ from both sides: $x+2=-9$. Subtract $2$: $x=-11$. Check: $\frac{2(-11)+1}{-11-3}=\frac{-21}{-14}=\frac{3}{2}$.`,
              formulaId: "u6.cross-multiply",
            },
            {
              type: "table",
              headers: ["Feature", "LCD method", "Cross-multiplication"],
              rows: [
                ["Works when", "Any rational equation", "Only one fraction on each side"],
                ["What you do", "Multiply **every** term by the LCD", T`Multiply across: $ad=bc$`],
                ["Risk", "Forgetting to multiply a term", "Using it on sums of fractions"],
                ["Check for extraneous roots?", "Yes", "Yes"],
              ],
              caption: "If you are unsure, use the LCD method. It always works.",
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "The method, step by step",
      blocks: [
        {
          type: "text",
          text: T`These six steps always work. Write "$x\neq\dots$" next to the problem first. At the end, compare each answer with it and mark each one with a check mark (keep) or an X (cross out).`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            T`**Factor the denominators.** You need the pieces to find the LCD and the zeros.`,
            T`**Write the excluded values** as $x\neq\dots$ from the original denominators.`,
            T`**Find the LCD** (Rule 2).`,
            T`**Multiply EVERY term by the LCD** and cancel the denominators. Include whole numbers and the other side of the equals sign.`,
            T`**Solve** the equation that is left. If it is linear, isolate $x$. If it has $x^2$, move everything to one side so it equals $0$, factor, and set each factor to $0$.`,
            T`**Check** each answer against the excluded values. Cross out any that match. Then test the rest in the original equation.`,
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: T`Step 4 is where points are lost. If an equation is $\frac{2}{x}-\frac{1}{3}=\frac{1}{6}$, the LCD $6x$ multiplies all three terms. Leaving one term unmultiplied changes the equation and gives a wrong answer.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Step", "What you write", "Why"],
              rows: [
                ["1 to 2", T`$x\neq\dots$`, "Know which values are forbidden"],
                ["3 to 4", T`Multiply each term by the LCD`, "Cancel every denominator"],
                ["5", T`Solve the linear or quadratic equation`, "Find candidate answers"],
                ["6", T`Compare with $x\neq\dots$`, "Remove extraneous answers"],
              ],
            },
            caption: "The six steps in order. Restrictions go in at the start and are used again at the end.",
          },
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Same denominators",
          problem: T`Solve $\dfrac{7}{x-1}-\dfrac{3}{x-1}=2$.`,
          steps: [
            { text: T`Find the excluded value. The denominator $x-1$ is $0$ when $x=1$.`, math: T`x\neq 1` },
            { text: T`Both denominators are the same, so the LCD is $x-1$. Multiply every term by it. Each fraction loses its denominator, and the $2$ on the right gets multiplied too.`, math: T`7-3=2(x-1)` },
            { text: T`Simplify the left side: $7-3=4$. Multiply out the right side with the distributive property: $2\cdot x-2\cdot1$.`, math: T`4=2x-2` },
            { text: T`Add $2$ to both sides to get the $x$ term alone.`, math: T`6=2x` },
            { text: T`Divide both sides by $2$.`, math: T`x=3` },
            { text: T`Check. $3\neq1$, so it is allowed. In the original: $\frac{7}{3-1}-\frac{3}{3-1}=\frac{7}{2}-\frac{3}{2}=\frac{4}{2}=2$.`, math: T`2=2\ \checkmark` },
          ],
          answer: T`$x=3$`,
        },
        {
          type: "example",
          title: "Different denominators, including a number",
          problem: T`Solve $\dfrac{2}{x}-\dfrac{1}{3}=\dfrac{1}{6}$.`,
          steps: [
            { text: T`Excluded value: the only denominator with $x$ is $x$, which is $0$ at $x=0$.`, math: T`x\neq 0` },
            { text: T`The denominators are $x$, $3$ and $6$. The LCD is $6x$ (6 holds both the 3 and the 6, and $x$ is a different factor). Multiply each term by $6x$.`, math: T`6x\cdot\frac{2}{x}-6x\cdot\frac{1}{3}=6x\cdot\frac{1}{6}` },
            { text: T`Cancel. $6x\cdot\frac{2}{x}=6\cdot2=12$. $6x\cdot\frac{1}{3}=2x$. $6x\cdot\frac{1}{6}=x$.`, math: T`12-2x=x` },
            { text: T`Add $2x$ to both sides so that all the $x$ terms are on one side.`, math: T`12=3x` },
            { text: T`Divide both sides by $3$.`, math: T`x=4` },
            { text: T`Check in the original. $\frac{2}{4}=\frac{3}{6}$ and $\frac{1}{3}=\frac{2}{6}$, so the left side is $\frac{3}{6}-\frac{2}{6}=\frac{1}{6}$.`, math: T`\frac{1}{6}=\frac{1}{6}\ \checkmark` },
          ],
          answer: T`$x=4$`,
        },
        {
          type: "example",
          title: "A quadratic with one extraneous root",
          problem: T`Solve $\dfrac{x}{x-2}-\dfrac{3}{x+2}=\dfrac{8}{x^2-4}$.`,
          steps: [
            { text: T`Factor the last denominator as a difference of squares and list the excluded values.`, math: T`x^2-4=(x-2)(x+2)\quad\Rightarrow\quad x\neq 2,\ x\neq -2` },
            { text: T`The LCD is $(x-2)(x+2)$. Multiply every term by it. In the first term $(x-2)$ cancels, leaving $x(x+2)$. In the second $(x+2)$ cancels, leaving $-3(x-2)$. In the third both cancel, leaving $8$.`, math: T`x(x+2)-3(x-2)=8` },
            { text: T`Expand with the distributive property. Keep the minus sign with the $3$, so $-3\cdot(-2)=+6$.`, math: T`x^2+2x-3x+6=8` },
            { text: T`Combine like terms and subtract $8$ from both sides so one side is $0$.`, math: T`x^2-x-2=0` },
            { text: T`Factor: two numbers that multiply to $-2$ and add to $-1$ are $-2$ and $1$. Set each factor to $0$.`, math: T`(x-2)(x+1)=0\ \Rightarrow\ x=2\ \text{or}\ x=-1` },
            { text: T`Check against the excluded values. $x=2$ is excluded, so cross it out. For $x=-1$: the left side is $\frac{-1}{-3}-\frac{3}{1}=\frac{1}{3}-3=-\frac{8}{3}$, and the right side is $\frac{8}{1-4}=-\frac{8}{3}$.`, math: T`x=-1\ \checkmark,\qquad x=2\ \times` },
          ],
          answer: T`$x=-1$ only. The root $x=2$ is extraneous.`,
        },
        {
          type: "example",
          title: "Two valid solutions, one a fraction",
          problem: T`Solve $\dfrac{1}{x-1}+\dfrac{1}{x+1}=\dfrac{4}{3}$.`,
          steps: [
            { text: T`Excluded values from the denominators $x-1$ and $x+1$ (the $3$ never equals $0$).`, math: T`x\neq 1,\ x\neq -1` },
            { text: T`The LCD is $3(x-1)(x+1)$. Multiply every term, including the constant fraction on the right.`, math: T`3(x+1)+3(x-1)=4(x-1)(x+1)` },
            { text: T`Simplify. On the left, $3x+3+3x-3=6x$. On the right, $(x-1)(x+1)=x^2-1$ (difference of squares), so $4(x^2-1)=4x^2-4$.`, math: T`6x=4x^2-4` },
            { text: T`Move everything to the right side by subtracting $6x$ from both sides.`, math: T`0=4x^2-6x-4` },
            { text: T`Divide by $2$ to make the numbers smaller, then factor.`, math: T`2x^2-3x-2=0\ \Rightarrow\ (2x+1)(x-2)=0` },
            { text: T`Set each factor to $0$. $2x+1=0$ gives $x=-\frac{1}{2}$. $x-2=0$ gives $x=2$. Neither is $1$ or $-1$.`, math: T`x=-\tfrac{1}{2}\ \text{or}\ x=2` },
            { text: T`Check. For $x=2$: $\frac{1}{1}+\frac{1}{3}=\frac{4}{3}$. For $x=-\frac{1}{2}$: $\frac{1}{-3/2}+\frac{1}{1/2}=-\frac{2}{3}+2=\frac{4}{3}$.`, math: T`\tfrac{4}{3}=\tfrac{4}{3}\ \checkmark` },
          ],
          answer: T`$x=2$ or $x=-\dfrac{1}{2}$`,
        },
        {
          type: "example",
          title: "Cross-multiplication on a proportion",
          problem: T`Solve $\dfrac{4}{x+1}=\dfrac{3}{x-2}$.`,
          steps: [
            { text: T`Excluded values: $x+1=0$ gives $-1$, and $x-2=0$ gives $2$.`, math: T`x\neq -1,\ x\neq 2` },
            { text: T`There is one fraction on each side, so cross-multiply: the top of each times the bottom of the other.`, math: T`4(x-2)=3(x+1)` },
            { text: T`Distribute on both sides.`, math: T`4x-8=3x+3` },
            { text: T`Subtract $3x$ from both sides, then add $8$.`, math: T`x=11` },
            { text: T`Check: $\frac{4}{12}=\frac{1}{3}$ and $\frac{3}{9}=\frac{1}{3}$. They match, and $11$ is not excluded.`, math: T`\tfrac13=\tfrac13\ \checkmark` },
          ],
          answer: T`$x=11$`,
        },
      ],
    },
    {
      id: "side-by-side",
      title: "Two methods on the same equation",
      blocks: [
        {
          type: "text",
          text: T`Take $\frac{4}{x+1}=\frac{3}{x-2}$ from the last example. Each side is one fraction, so both methods work and must agree.\n\n- **LCD method:** the LCD is $(x+1)(x-2)$. Multiply both sides by it: $4(x-2)=3(x+1)$.\n- **Cross-multiplication:** top of each times bottom of the other: $4(x-2)=3(x+1)$.\n\nThe same equation appears, so $x=11$ either way. Cross-multiplication is just a faster way to write the LCD step. It is only allowed when each side is one fraction. If it makes a quadratic, you must still check every root against the excluded values.`,
        },
      ],
    },
    {
      id: "extraneous",
      title: "Checking: extraneous solutions",
      blocks: [
        {
          type: "text",
          text: T`Sometimes every answer is thrown out. Take $\frac{x}{x-2}=\frac{2}{x-2}+3$. The excluded value is $x=2$. Multiply every term by $x-2$:`,
        },
        {
          type: "list",
          items: [
            T`$x=2+3(x-2)$, because $3\cdot(x-2)$ is the third term.`,
            T`$x=2+3x-6$, which is $x=3x-4$.`,
            T`Subtract $3x$: $-2x=-4$, so $x=2$.`,
          ],
        },
        {
          type: "text",
          text: T`The only candidate is $x=2$, which is excluded. So the equation has **no solution**. Graphing both sides shows the same thing: the two curves never meet.`,
        },
        {
          type: "visual",
          visual: {
            kind: "graphing-calculator",
            props: { initial: ["x/(x-2)", "2/(x-2)+3"] },
            caption: T`A real solution is a point where the curves meet. These curves never meet, matching the algebra.`,
          },
        },
        {
          type: "table",
          headers: ["Result after solving", "What to do", "Final answer"],
          rows: [
            ["Every candidate is allowed", "Keep all of them", "All candidates"],
            ["Some are excluded", "Cross those out", "The ones left"],
            ["All are excluded", "Cross out all", "No solution"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: T`A quadratic usually gives two answers, but do not assume both survive. In the third worked example, one root was extraneous. Test each root against the excluded values.`,
        },
        {
          type: "callout",
          tone: "remember",
          text: T`Always find the restrictions from the **original** denominators. A factor that later cancels still makes the original equation not defined at its zero.`,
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
            T`**Class tests:** equations with integer answers (some negative), one with a quadratic that gives one valid and one extraneous root, and "state the excluded values" questions. Show your work, including the $x\neq\dots$ line and the check.`,
            T`**The EOC (end-of-course test):** multiple choice. A common question asks which answers are extraneous, or offers a choice that is an excluded value. If a choice makes a denominator zero, it is wrong.`,
            T`**Quick safety check:** substitute each answer choice into the original equation. This is quick and catches extraneous roots.`,
          ],
        },
        {
          type: "try",
          prompt: T`List the excluded values of $\dfrac{5}{x+3}+\dfrac{2}{x^2}=1$.`,
          answer: T`$x=-3$ and $x=0$.`,
          hint: T`Set each denominator equal to $0$, including $x^2$.`,
        },
        {
          type: "try",
          prompt: T`Solve $\dfrac{3}{x}+\dfrac{1}{2}=\dfrac{5}{2x}$.`,
          answer: T`The LCD is $2x$ and $x\neq0$. Multiply: $6+x=5$, so $x=-1$. Check: $\frac{3}{-1}+\frac12=-\frac52$ and $\frac{5}{-2}=-\frac52$. So $x=-1$.`,
          hint: T`Multiply every term by $2x$, including $\frac{1}{2}$.`,
        },
        {
          type: "try",
          prompt: T`Solve $\dfrac{x}{x-5}=\dfrac{5}{x-5}+2$.`,
          answer: T`Multiply by $x-5$: $x=5+2(x-5)=2x-5$, so $x=5$. But $x\neq5$, so $x=5$ is extraneous. **No solution.**`,
          hint: T`The excluded value is $5$. Compare your answer with it.`,
        },
        {
          type: "try",
          prompt: T`Solve $x+\dfrac{6}{x}=5$.`,
          answer: T`Excluded: $x\neq0$. Multiply every term by $x$: $x^2+6=5x$. Move terms: $x^2-5x+6=0$, so $(x-2)(x-3)=0$ and $x=2$ or $x=3$. Both work: $2+3=5$ and $3+2=5$.`,
          hint: T`The $x$ on the left and the $5$ on the right also get multiplied by the LCD, $x$.`,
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
            ["Keeping an answer that makes a denominator $0$", "The original equation is not defined there", T`Write $x\neq\dots$ first and compare at the end`],
            ["Multiplying only some terms by the LCD", "Changes the equation", "Put the LCD in front of every term, including whole numbers"],
            [T`Cross-multiplying $\frac{1}{x}+\frac{1}{2}=\frac{3}{4}$`, "A side has two fractions", "Use the LCD method"],
            ["Assuming a quadratic keeps both roots", "One may be excluded", "Check each root"],
            ["Finding restrictions after cancelling", "A cancelled factor still excluded its zero", "Use the original denominators"],
            ["Treating an expression as an equation", "No equals sign means combine, not solve", "Look for the equals sign first"],
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Key point", "Example"],
    rows: [
      ["Excluded values", T`Set each original denominator to $0$. Those $x$ values are never answers.`, T`$\frac{5}{x-3}$: $x\neq3$`],
      ["LCD", T`Factor the denominators. Take each distinct factor once at its highest power.`, T`$x$, $3$, $6$ give $6x$`],
      ["Clear the fractions", T`Multiply every term on both sides by the LCD.`, T`$6x\cdot\frac{2}{x}=12$`],
      ["Cross-multiplication", T`Only for one fraction equals one fraction: $\frac{a}{b}=\frac{c}{d}$ gives $ad=bc$.`, T`$\frac{4}{x+1}=\frac{3}{x-2}$ gives $x=11$`],
      ["Solve what is left", T`Linear: isolate $x$. Quadratic: set to $0$, factor.`, T`$x^2-x-2=0$ gives $2,-1$`],
      ["Extraneous solutions", T`Cross out any answer that is an excluded value. If none are left, there is no solution.`, T`$x=2$ rejected when $x\neq2$`],
    ],
    caption: "Order of work: restrictions, LCD, clear, solve, check.",
  },
  practice: [
    "u6.rational-domain.excluded",
    "u6.solve-rational.linear",
    "u6.solve-rational.quadratic",
    "u6.extraneous-rational.no-solution",
    "u6.extraneous-rational.reject",
    "u6.extraneous-rational.identify",
  ],
};
