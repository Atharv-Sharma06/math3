import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u2-d7-long-synthetic-division",
  unitId: "u2",
  title: "Long and Synthetic Division",
  subtitle: "Dividing one polynomial by another, and reading what is left over.",
  bigIdea: r`**Polynomial division** asks how many times one polynomial fits into another and what is left over. It works like dividing whole numbers, one term at a time. **Long division** works for any divisor. **Synthetic division** is a shorter version for divisors like $x-c$. The leftover, called the remainder, tells you whether $x-c$ is a **factor** (an expression that divides in evenly) and whether $c$ is a **zero** (an $x$-value that makes the polynomial equal $0$). This is how you find the zeros of a polynomial.`,
  before: ["f-signed-arithmetic", "f-variables-expressions", "f-polynomials", "f-factoring", "u2-d1-poly-operations"],
  videos: [
    {
      youtubeId: "_FSXJmESFmQ",
      title: "Long Division With Polynomials - The Easy Way!",
      seconds: 731,
      why: r`A full walkthrough of dividing one polynomial by another with long division. Watch it after reading **Long division, step by step**, then compare it with the examples in **Worked examples**.`,
    },
    {
      youtubeId: "FxHWoUOq2iQ",
      title: "Synthetic Division of Polynomials",
      seconds: 632,
      why: r`Shows synthetic division, the short method that uses only the numbers in front of the $x$ powers. Watch it after **Synthetic division by x - c**.`,
    },
    {
      youtubeId: "p1lSRAeEMR0",
      title: "Remainder Theorem and Synthetic Division of Polynomials",
      seconds: 634,
      why: r`Links the leftover number from synthetic division to the Remainder Theorem. Watch it after **What the remainder tells you**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What polynomial division is and why you care",
      blocks: [
        {
          type: "text",
          text: r`You already know how to divide whole numbers. Polynomial division uses the same idea. You ask how many times one thing fits into another, and you keep track of what is left over.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: r`An expression made of terms added or subtracted, where each term is a number times $x$ raised to a whole-number power.`,
          example: r`$4x^3-8x^2+5x+7$ is a polynomial. Its terms are $4x^3$, $-8x^2$, $5x$ and $7$.`,
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: r`The number multiplied by a power of $x$. In $4x^3-8x^2+5x+7$ the coefficients are $4$, $-8$, $5$ and $7$.`,
        },
        {
          type: "term",
          term: "Degree",
          meaning: r`The highest power of $x$ in the polynomial. $4x^3-8x^2+5x+7$ has degree 3. A linear expression such as $x-2$ has degree 1.`,
        },
        {
          type: "text",
          text: r`Why learn this? A **zero** of a polynomial is an $x$-value that makes the polynomial equal $0$. To find all the zeros of a hard polynomial, you can test one candidate zero, divide it out, and be left with a smaller, easier polynomial. Division is the tool that shrinks the problem.`,
        },
      ],
      subsections: [
        {
          id: "number-warmup",
          title: "Warm-up: long division with numbers",
          blocks: [
            {
              type: "text",
              text: r`Divide $346$ by $4$. Each step asks how many 4s fit, multiplies back, subtracts and brings down the next digit.

1. $4$ does not fit into $3$, so look at $34$. $4$ fits $8$ times, because $4\times8=32$.
2. Subtract: $34-32=2$.
3. Bring down the next digit, $6$, to make $26$.
4. $4$ fits $6$ times, because $4\times6=24$.
5. Subtract: $26-24=2$. There are no more digits, so $2$ is left over.

The answer is $86$ with a leftover of $2$. If you want to keep going, the leftover $2$ out of $4$ is $\tfrac24=0.5$, so $346\div4=86.5$. Polynomial division keeps the leftover as a fraction instead.

Sometimes nothing is left over. For $12\div2$, $2\times6=12$ exactly, so the remainder is $0$. A remainder of $0$ means the divisor fits in evenly.`,
            },
            {
              type: "term",
              term: "Dividend, divisor, quotient, remainder",
              meaning: r`In $346\div4$: the **dividend** $346$ is the thing being divided, the **divisor** $4$ is what you divide by, the **quotient** $86$ is the result, and the **remainder** $2$ is what is left over.`,
              example: r`Check by multiplying back and adding the leftover: $4\times86+2=344+2=346$.`,
            },
            {
              type: "text",
              text: r`Polynomial division works the same way. The only change is that you divide terms such as $4x^3$ instead of digits. A **term** is one piece of a polynomial, such as $4x^3$ or $-8x^2$. Powers like $x^3$ mean $x\cdot x\cdot x$.`,
            },
          ],
        },
      ],
    },
    {
      id: "the-equation",
      title: "The division statement",
      blocks: [
        {
          type: "text",
          text: r`The check you just did, divisor times quotient plus remainder gives the dividend, holds for polynomials too. It is the one equation that sits behind both methods.`,
        },
        {
          type: "equation",
          name: "Polynomial division statement",
          latex: r`\dfrac{f(x)}{d(x)}=q(x)+\dfrac{r(x)}{d(x)},\qquad f(x)=d(x)\,q(x)+r(x),\ \ \deg r<\deg d`,
          inWords: r`$f$ divided by $d$ equals $q$ plus the remainder $r$ over $d$. The same fact written without a fraction: $f$ equals $d$ times $q$, plus $r$. The remainder has a smaller degree than the divisor.`,
          symbols: [
            { symbol: "f(x)", meaning: r`The dividend: the polynomial being divided. The $(x)$ is just a label saying the polynomial uses the letter $x$. It does not mean multiply.` },
            { symbol: "d(x)", meaning: r`The divisor: the polynomial you divide by. It cannot be $0$.` },
            { symbol: "q(x)", meaning: r`The quotient: the whole-number-of-times part of the answer.` },
            { symbol: "r(x)", meaning: r`The remainder: what is left over.` },
            { symbol: r`\dfrac{r(x)}{d(x)}`, meaning: r`The leftover written as a fraction **over the divisor**, never over the quotient.` },
            { symbol: r`\deg`, meaning: r`Short for "degree" (the highest power of $x$). $\deg r<\deg d$ says you stop dividing when the leftover is a lower degree than the divisor.` },
            { symbol: r`\cdot\ \text{or}\ d(x)\,q(x)`, meaning: r`Two things written side by side are multiplied.` },
          ],
          use: r`Write the result of long division, and check it by multiplying back. A remainder of $0$ means $d(x)$ divides $f(x)$ evenly. Then $d(x)$ is called a **factor** of $f(x)$: one of the pieces that multiply together to make $f(x)$.`,
          example: r`With $f=x^2+3x-5$, $d=x-2$, $q=x+5$, $r=5$: $(x-2)(x+5)+5=x^2+3x-10+5=x^2+3x-5$. It matches $f$.`,
          formulaId: "u2.division-algorithm",
        },
        {
          type: "callout",
          tone: "why",
          text: r`The statement works for the same reason $4\times86+2=346$ works. Dividing is undoing multiplication. The quotient counts the full copies of the divisor, and the remainder is the piece too small for one more full copy. For whole numbers "too small" means less than the divisor. For polynomials it means a smaller degree.`,
        },
      ],
    },
    {
      id: "setup",
      title: "Setting up: order and placeholders",
      blocks: [
        {
          type: "text",
          text: r`Before you divide, write the dividend and divisor in **descending order**: highest power first, then each lower power down to the constant. Then check for gaps.`,
        },
        {
          type: "term",
          term: "Placeholder zero",
          meaning: r`A $0$ coefficient you write for a power of $x$ that is missing, so every power has a slot.`,
          example: r`$x^3+10x-5$ has no $x^2$ term. Write it as $x^3+0x^2+10x-5$. The coefficients are $1,\ 0,\ 10,\ -5$.`,
        },
        {
          type: "text",
          text: r`Why placeholders matter: the steps line up powers of $x$ in columns. If you skip the $0x^2$, the $10x$ lands in the $x^2$ column and every later step is wrong.`,
        },
        {
          type: "table",
          headers: ["Polynomial as given", "With placeholders", "Coefficients"],
          rows: [
            [r`$x^3+10x-5$`, r`$x^3+0x^2+10x-5$`, r`$1,\ 0,\ 10,\ -5$`],
            [r`$x^4-3x^2+2x-5$`, r`$x^4+0x^3-3x^2+2x-5$`, r`$1,\ 0,\ -3,\ 2,\ -5$`],
            [r`$x^4+2x^3+2x+4$`, r`$x^4+2x^3+0x^2+2x+4$`, r`$1,\ 2,\ 0,\ 2,\ 4$`],
          ],
          caption: r`Each power from the highest down to the constant gets a slot.`,
        },
        {
          type: "try",
          prompt: r`Write $2x^4-x+9$ with placeholders and list its coefficients.`,
          answer: r`$2x^4+0x^3+0x^2-x+9$. The coefficients are $2,\ 0,\ 0,\ -1,\ 9$.`,
          hint: r`Check each power from $x^4$ down to $x^0$. The $x^3$ and $x^2$ terms are missing. The $-x$ means $-1x$.`,
        },
      ],
    },
    {
      id: "long-division",
      title: "Long division, step by step",
      blocks: [
        {
          type: "text",
          text: r`**Long division** works for any divisor. It repeats four moves: **divide, multiply, subtract, bring down**.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Divide** the **leading term** (the term with the highest power of $x$) of what you have left by the leading term of the divisor. This gives the next term of the quotient.`,
            r`**Multiply** that new quotient term by the **whole** divisor. Every term of the divisor gets multiplied.`,
            r`**Subtract** the result from what you have left. Put the line you subtract in parentheses and change the sign of **every** term in it.`,
            r`**Bring down** the next term of the dividend.`,
            r`Repeat until what is left has a smaller degree than the divisor. That is the remainder.`,
          ],
        },
        {
          type: "visual",
          visual: {
            kind: "long-division-stepper",
            props: { dividend: [4, -8, 5, 7], divisor: [2, -1] },
            caption: r`Step through $4x^3-8x^2+5x+7$ divided by $2x-1$. The quotient is $2x^2-3x+1$ with remainder $8$.`,
          },
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Subtracting is where most errors happen. In $(-6x^2+5x)-(-6x^2+3x)$ the minus sign applies to **both** terms of the second line: $-6x^2+5x+6x^2-3x=2x$. Subtracting only the first term gives a wrong answer. Write the line you subtract in parentheses, flip every sign, then combine.`,
        },
        {
          type: "example",
          title: "Long division by a linear divisor",
          problem: r`Divide $x^2+3x-5$ by $x-2$.`,
          steps: [
            { text: r`Both are already in descending order and no power is missing. Divide the leading terms: $x^2\div x=x$. Write $x$ as the first quotient term.`, math: r`x^2\div x=x` },
            { text: r`Multiply $x$ by the whole divisor $x-2$.`, math: r`x(x-2)=x^2-2x` },
            { text: r`Subtract this from $x^2+3x$. Flip both signs: $x^2+3x-x^2+2x$. The $x^2$ terms cancel.`, math: r`(x^2+3x)-(x^2-2x)=5x` },
            { text: r`Bring down the next term, $-5$, to get $5x-5$. Divide the leading terms: $5x\div x=5$. Write $+5$ in the quotient.`, math: r`5x\div x=5` },
            { text: r`Multiply $5$ by the whole divisor.`, math: r`5(x-2)=5x-10` },
            { text: r`Subtract: $(5x-5)-(5x-10)=5x-5-5x+10=5$. This is a constant, degree $0$, which is smaller than the degree $1$ of the divisor, so stop. It is the remainder.`, math: r`(5x-5)-(5x-10)=5` },
          ],
          answer: r`Quotient $x+5$, remainder $5$, so $\dfrac{x^2+3x-5}{x-2}=x+5+\dfrac{5}{x-2}$.`,
        },
        {
          type: "try",
          prompt: r`Divide $6x^2+x-2$ by $3x+2$.`,
          answer: r`$2x-1$ with remainder $0$. Check: $(3x+2)(2x-1)=6x^2-3x+4x-2=6x^2+x-2$.`,
          hint: r`$6x^2\div3x=2x$. Then $2x(3x+2)=6x^2+4x$, and $x-4x=-3x$.`,
        },
      ],
    },
    {
      id: "synthetic-division",
      title: "Synthetic division by x - c",
      blocks: [
        {
          type: "text",
          text: r`Look again at the long division above. Only the coefficients change from line to line. The $x$ powers only show which column a number is in. **Synthetic division** drops the $x$ powers and works on the coefficients alone. It is much faster, but it only works in one situation: when the divisor is $x-c$.`,
        },
        {
          type: "term",
          term: "Synthetic division",
          meaning: r`A shortcut for dividing by a **linear** divisor of the form $x-c$. Linear means degree $1$, so $x$ appears only to the first power. The number in front of that $x$ (the leading coefficient) must be $1$. It uses only the coefficients and the number $c$.`,
        },
        {
          type: "term",
          term: "Zero of the divisor ($c$)",
          meaning: r`The number that makes the divisor equal $0$. It goes in the box. For $x-2$, set $x-2=0$ to get $c=2$. For $x+2$, set $x+2=0$ to get $c=-2$.`,
          example: r`Dividing by $x+3$ means $c=-3$, not $3$.`,
        },
      ],
      subsections: [
        {
          id: "synthetic-picture",
          title: "The picture first",
          blocks: [
            {
              type: "text",
              text: r`This is $x^2+3x-5$ divided by $x-2$, the same problem as before. The box holds $c=2$. The top row is the coefficients. The middle row holds the products. The bottom row holds the sums.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: { type: "synthetic", divisor: "2", top: ["1", "3", "-5"], middle: ["", "2", "10"], bottom: ["1", "5", "5"] },
                caption: r`Bottom row $1,\ 5,\ 5$: quotient $x+5$ and remainder $5$. It matches the long division.`,
              },
            },
          ],
        },
        {
          id: "synthetic-rule",
          title: "The rule for each number",
          blocks: [
            {
              type: "equation",
              name: "Synthetic division rule",
              latex: r`b_0=a_0,\qquad b_j=a_j+c\,b_{j-1}\quad(j=1,\dots,n)`,
              inWords: r`The first bottom number equals the first top number. Every other bottom number equals the top number above it plus $c$ times the bottom number to its left.`,
              symbols: [
                { symbol: "a_j", meaning: r`The coefficients of the dividend, highest power first, with $0$ for missing powers. The small $j$ is a subscript: a label for which position. $a_0$ is the first coefficient, $a_1$ the second, and so on.` },
                { symbol: "c", meaning: r`The zero of the divisor $x-c$, the number in the box.` },
                { symbol: "b_j", meaning: r`The numbers in the bottom row. The first $n$ of them are the quotient's coefficients and the last one, $b_n$, is the remainder.` },
                { symbol: "n", meaning: r`The degree of the dividend. There are $n+1$ coefficients, numbered $0$ to $n$.` },
                { symbol: "j-1", meaning: r`The position just before $j$. $b_{j-1}$ is the bottom number to the left of $b_j$.` },
                { symbol: r`c\,b_{j-1}`, meaning: r`$c$ times $b_{j-1}$. The two letters side by side mean multiply.` },
              ],
              use: r`Only for a divisor $x-c$ with leading coefficient $1$. In words: **drop, multiply, add**, then repeat across the row.`,
              example: r`For $1,\ 3,\ -5$ with $c=2$: $b_0=1$. $b_1=3+2\cdot1=5$. $b_2=-5+2\cdot5=-5+10=5$. The remainder is $5$.`,
              formulaId: "u2.synthetic-division-step",
            },
          ],
        },
        {
          id: "synthetic-method",
          title: "Method",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                r`Set the divisor to $0$ and solve. Put that number $c$ in the box. (For $x+2$ the box holds $-2$.)`,
                r`Write the dividend's coefficients in a row, highest power first, with a $0$ for every missing power.`,
                r`**Drop** the first coefficient straight down.`,
                r`**Multiply** the number you just dropped by $c$ and write the product under the next coefficient.`,
                r`**Add** the column and write the sum on the bottom.`,
                r`Repeat multiply and add across the row.`,
                r`Read the bottom row. The **last** number is the remainder. The others are the quotient's coefficients, starting one degree lower than the dividend.`,
              ],
            },
            {
              type: "callout",
              tone: "warning",
              text: r`The last number is the remainder, not part of the quotient. A cubic divided by $x-c$ gives a quadratic quotient (3 coefficients) plus 1 remainder, so the bottom row has 4 numbers.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why does multiplying by $c$ work? In long division by $x-c$, each new quotient term is multiplied by $x-c$. The $x$ part lines up with the term it came from, and the $-c$ part carries into the next column. Subtracting $-c\cdot b$ is the same as adding $c\cdot b$. Synthetic division does that "add $c$ times the last number" in one step, so you never write the $x$ powers.`,
            },
          ],
        },
        {
          id: "synthetic-visual",
          title: "Try the stepper",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "synthetic-division-stepper",
                props: { coefficients: [1, 0, -7, 6], k: -3 },
                caption: r`$x^3-7x+6$ divided by $x+3$ (so $c=-3$) gives $x^2-3x+2$ with remainder $0$. Note the placeholder $0$.`,
              },
            },
          ],
        },
      ],
    },
    {
      id: "remainder-meaning",
      title: "What the remainder tells you",
      blocks: [
        {
          type: "text",
          text: r`The remainder is more than leftover. It answers a question about zeros.`,
        },
        {
          type: "table",
          headers: ["Idea", "Example with $x-2$"],
          rows: [
            [r`**Factor**: an expression that multiplies into the polynomial with nothing left over`, r`$x-2$`],
            [r`**Zero**: an $x$-value that makes the polynomial equal $0$`, r`$2$`],
            [r`Remainder $0$ when dividing by $x-2$`, r`$x-2$ is a factor and $2$ is a zero`],
            [r`Remainder not $0$ when dividing by $x-2$`, r`$x-2$ is **not** a factor and $2$ is **not** a zero`],
          ],
          caption: r`The factor is $x-c$. The zero is $c$. They are different things.`,
        },
        {
          type: "equation",
          name: "Remainder Theorem",
          latex: r`f(x)=(x-c)\,q(x)+f(c)`,
          inWords: r`When you divide $f(x)$ by $x-c$, the remainder is the number you get by putting $c$ into $f$.`,
          symbols: [
            { symbol: "f(x)", meaning: r`The polynomial being divided.` },
            { symbol: "c", meaning: r`The number in the divisor $x-c$.` },
            { symbol: "q(x)", meaning: r`The quotient.` },
            { symbol: "f(c)", meaning: r`The value of $f$ when $x=c$. Replace every $x$ with $c$ and work out the number. This is the remainder.` },
          ],
          use: r`Find a remainder without dividing: compute $f(c)$ instead. Also useful to find a missing coefficient when the remainder is given. Your teacher uses this idea without giving it a name.`,
          example: r`Remainder of $x^3-2x^2+4$ divided by $x+1$. Here $c=-1$, so $f(-1)=(-1)^3-2(-1)^2+4=-1-2+4=1$.`,
          formulaId: "u2.remainder-theorem",
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why is the remainder $f(c)$? Divide by $x-c$ and the remainder is a plain number (degree $0$), so $f(x)=(x-c)q(x)+r$. Put $x=c$. The factor $x-c$ becomes $c-c=0$, so the product disappears and $f(c)=r$.`,
        },
        {
          type: "equation",
          name: "Factor Theorem",
          latex: r`(x-c)\ \text{is a factor of } f(x)\iff f(c)=0`,
          inWords: r`$x-c$ is a factor of $f$ exactly when putting $c$ into $f$ gives $0$.`,
          symbols: [
            { symbol: "x-c", meaning: r`The factor.` },
            { symbol: "c", meaning: r`The matching zero.` },
            { symbol: r`\iff`, meaning: r`"If and only if": the statements on both sides are true together or false together.` },
            { symbol: "f(c)=0", meaning: r`The remainder is zero.` },
          ],
          use: r`Check whether a linear expression divides a polynomial evenly, and turn a known zero into a factor. Also a supplemental idea.`,
          example: r`Is $x-2$ a factor of $x^3-x^2-5x+6$? $f(2)=8-4-10+6=0$. Yes.`,
          formulaId: "u2.factor-theorem",
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Your teacher writes "$x-2$ not an x-int" when there is a remainder, and "$x+2$ is an x-int" when there is none. Be exact about what is true. An **$x$-intercept** is a point where the graph crosses the $x$-axis, and it happens at a zero. A zero remainder on division by $x-c$ shows that $x-c$ is a factor and **$c$** is a zero (an $x$-intercept). For $x+2$ the zero is $-2$. For a quadratic divisor, a zero remainder means the quadratic divides $f$ evenly. It does not give a single $x$-intercept.`,
        },
      ],
    },
    {
      id: "which-method",
      title: "Which method to use",
      blocks: [
        {
          type: "table",
          headers: ["Divisor", "Method", "Reason"],
          rows: [
            [r`$x-4$, $x+2$`, "Synthetic (or long)", r`Linear with leading coefficient $1$`],
            [r`$2x-1$, $3x+1$, $4x-2$`, "Long division", r`Linear, but the leading coefficient is not $1$`],
            [r`$x^2-3x+1$, $2x^2-1$`, "Long division", r`Not linear`],
          ],
          caption: r`Long division always works. Synthetic division is the fast option when it applies.`,
        },
        {
          type: "text",
          text: r`For a divisor such as $2x-1$, the zero is $x=\tfrac12$, not $2$. Putting $2$ in a synthetic box would be dividing by $x-2$, a different problem. Use long division. The quotient can contain fractions, and that is fine.`,
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Easy: synthetic division, nonzero remainder",
          problem: r`Divide $x^3+10x-5$ by $x-1$.`,
          steps: [
            { text: r`The $x^2$ term is missing, so write a placeholder: $x^3+0x^2+10x-5$. The coefficients are $1,\ 0,\ 10,\ -5$. Without the $0$, the columns shift and the answer is wrong.`, math: r`1,\ 0,\ 10,\ -5` },
            { text: r`The divisor is $x-1$. Set $x-1=0$ to get $c=1$. Put $1$ in the box.`, math: r`c=1` },
            { text: r`Drop the first coefficient: $1$. Multiply by $c$: $1\cdot1=1$. Add to $0$.`, math: r`1;\quad 0+1\cdot1=1` },
            { text: r`Multiply $1$ by $c$ and add to $10$.`, math: r`10+1\cdot1=11` },
            { text: r`Multiply $11$ by $c$ and add to $-5$.`, math: r`-5+11\cdot1=6` },
            { text: r`Read the bottom row $1,\ 1,\ 11,\ 6$. The last number $6$ is the remainder. The others are the quotient coefficients, one degree lower than the cubic: $x^2+x+11$.`, math: r`x^2+x+11+\dfrac{6}{x-1}` },
            { text: r`Check with the Remainder Theorem: $f(1)=1+10-5=6$. It matches.`, math: r`f(1)=1^3+10(1)-5=6` },
          ],
          answer: r`$x^2+x+11+\dfrac{6}{x-1}$. The remainder is not $0$, so $x-1$ is not a factor.`,
        },
        {
          type: "example",
          title: "Medium: a zero remainder and all the zeros",
          problem: r`Divide $x^3-7x+6$ by $x+3$, then find all the zeros of $x^3-7x+6$.`,
          steps: [
            { text: r`Add the missing $x^2$ placeholder: coefficients $1,\ 0,\ -7,\ 6$.`, math: r`1,\ 0,\ -7,\ 6` },
            { text: r`Set $x+3=0$ to get $c=-3$. The box holds $-3$, not $3$.`, math: r`c=-3` },
            { text: r`Drop $1$. Multiply by $-3$ to get $-3$. Add to $0$.`, math: r`0+(-3)=-3` },
            { text: r`Multiply $-3$ by $-3$ to get $9$. Add to $-7$.`, math: r`-7+9=2` },
            { text: r`Multiply $2$ by $-3$ to get $-6$. Add to $6$.`, math: r`6+(-6)=0` },
            { text: r`The bottom row is $1,\ -3,\ 2,\ 0$. The remainder is $0$, so $x+3$ is a factor and $-3$ is a zero. The quotient is $x^2-3x+2$.`, math: r`x^3-7x+6=(x+3)(x^2-3x+2)` },
            { text: r`Factor the quotient. Two numbers that multiply to $2$ and add to $-3$ are $-1$ and $-2$.`, math: r`x^2-3x+2=(x-1)(x-2)` },
            { text: r`Set each factor to $0$ to read the zeros.`, math: r`(x+3)(x-1)(x-2)=0\ \Rightarrow\ x=-3,\ 1,\ 2` },
          ],
          answer: r`Quotient $x^2-3x+2$, remainder $0$. The zeros are $-3,\ 1,\ 2$.`,
        },
        {
          type: "example",
          title: "Medium: long division by a non-monic divisor",
          problem: r`Divide $4x^3-8x^2+5x+7$ by $2x-1$.`,
          steps: [
            { text: r`The divisor $2x-1$ has leading coefficient $2$, so use long division. Divide leading terms: $4x^3\div2x=2x^2$.`, math: r`4x^3\div2x=2x^2` },
            { text: r`Multiply $2x^2$ by the whole divisor.`, math: r`2x^2(2x-1)=4x^3-2x^2` },
            { text: r`Subtract, flipping both signs: $-8x^2-(-2x^2)=-6x^2$.`, math: r`(4x^3-8x^2)-(4x^3-2x^2)=-6x^2` },
            { text: r`Bring down $+5x$ to get $-6x^2+5x$. Divide $-6x^2\div2x=-3x$.`, math: r`-6x^2\div2x=-3x` },
            { text: r`Multiply $-3x$ by the whole divisor.`, math: r`-3x(2x-1)=-6x^2+3x` },
            { text: r`Subtract: $5x-3x=2x$.`, math: r`(-6x^2+5x)-(-6x^2+3x)=2x` },
            { text: r`Bring down $+7$ to get $2x+7$. Divide $2x\div2x=1$. Multiply: $1(2x-1)=2x-1$.`, math: r`1(2x-1)=2x-1` },
            { text: r`Subtract: $7-(-1)=8$. The remainder $8$ has degree $0$, below the divisor's degree $1$, so stop.`, math: r`(2x+7)-(2x-1)=8` },
            { text: r`Write the remainder over the divisor.`, math: r`2x^2-3x+1+\dfrac{8}{2x-1}` },
            { text: r`Check with the Remainder Theorem, using the zero $x=\tfrac12$ of $2x-1$: $f(\tfrac12)=4\cdot\tfrac18-8\cdot\tfrac14+\tfrac52+7=\tfrac12-2+\tfrac52+7=8$. It matches.`, math: r`f\!\left(\tfrac12\right)=8` },
          ],
          answer: r`$2x^2-3x+1+\dfrac{8}{2x-1}$.`,
        },
        {
          type: "example",
          title: "Hard: a quadratic divisor with a missing term",
          problem: r`Divide $x^4-3x^2+2x-5$ by $x^2+x-1$.`,
          steps: [
            { text: r`Insert the missing $x^3$ term: $x^4+0x^3-3x^2+2x-5$. Divide leading terms: $x^4\div x^2=x^2$.`, math: r`x^4\div x^2=x^2` },
            { text: r`Multiply $x^2$ by the whole divisor.`, math: r`x^2(x^2+x-1)=x^4+x^3-x^2` },
            { text: r`Subtract: $0x^3-x^3=-x^3$ and $-3x^2-(-x^2)=-2x^2$.`, math: r`(x^4+0x^3-3x^2)-(x^4+x^3-x^2)=-x^3-2x^2` },
            { text: r`Bring down $+2x$. Divide $-x^3\div x^2=-x$. Multiply by the whole divisor.`, math: r`-x(x^2+x-1)=-x^3-x^2+x` },
            { text: r`Subtract: $-2x^2-(-x^2)=-x^2$ and $2x-x=x$.`, math: r`(-x^3-2x^2+2x)-(-x^3-x^2+x)=-x^2+x` },
            { text: r`Bring down $-5$. Divide $-x^2\div x^2=-1$. Multiply by the whole divisor.`, math: r`-1(x^2+x-1)=-x^2-x+1` },
            { text: r`Subtract: $x-(-x)=2x$ and $-5-1=-6$.`, math: r`(-x^2+x-5)-(-x^2-x+1)=2x-6` },
            { text: r`$2x-6$ has degree $1$, which is below the divisor's degree $2$, so it is the remainder.`, math: r`x^2-x-1+\dfrac{2x-6}{x^2+x-1}` },
            { text: r`Check by multiplying back: $(x^2+x-1)(x^2-x-1)=x^4-3x^2+1$. Adding the remainder $2x-6$ gives $x^4-3x^2+2x-5$.`, math: r`x^4-3x^2+1+2x-6=x^4-3x^2+2x-5` },
          ],
          answer: r`$x^2-x-1+\dfrac{2x-6}{x^2+x-1}$.`,
        },
        {
          type: "example",
          title: "Hard: using the remainder to find a missing coefficient",
          problem: r`For what value of $k$ is $x-2$ a factor of $x^3+kx^2-5x+6$? Then factor the result.`,
          steps: [
            { text: r`$x-2$ is a factor exactly when the remainder $f(2)$ is $0$. Put $x=2$ into the polynomial.`, math: r`f(2)=2^3+k\cdot2^2-5\cdot2+6=8+4k-10+6=4k+4` },
            { text: r`Set the remainder equal to $0$ and solve. Subtract $4$, then divide by $4$.`, math: r`4k+4=0\ \Rightarrow\ k=-1` },
            { text: r`The polynomial is $x^3-x^2-5x+6$. Divide synthetically with $c=2$ and coefficients $1,\ -1,\ -5,\ 6$.`, math: r`1;\ \ -1+2=1;\ \ -5+2=-3;\ \ 6+(-6)=0` },
            { text: r`The remainder is $0$, which confirms the factor. The quotient is $x^2+x-3$. To factor it you would need two whole numbers (integers) that multiply to $-3$ and add to $1$. The pairs that multiply to $-3$ are $1,-3$ and $-1,3$, which add to $-2$ and $2$. None add to $1$, so it does not factor into whole-number pieces.`, math: r`x^3-x^2-5x+6=(x-2)(x^2+x-3)` },
          ],
          answer: r`$k=-1$, and $x^3-x^2-5x+6=(x-2)(x^2+x-3)$.`,
        },
        {
          type: "try",
          prompt: r`Divide $x^2+5x+6$ by $x+2$ using synthetic division. Is $x+2$ a factor?`,
          answer: r`$c=-2$, coefficients $1,\ 5,\ 6$. Bottom row: $1$; $5+(-2)=3$; $6+(-6)=0$. The quotient is $x+3$ and the remainder is $0$, so yes, $x+2$ is a factor.`,
          hint: r`Set $x+2=0$ to get $c=-2$. Multiply each bottom number by $-2$ and add.`,
        },
        {
          type: "try",
          prompt: r`Divide $x^3-4x+1$ by $x-2$. Give the quotient and remainder.`,
          answer: r`Coefficients $1,\ 0,\ -4,\ 1$ with $c=2$. Bottom row: $1$; $0+2=2$; $-4+4=0$; $1+0=1$. Quotient $x^2+2x$, remainder $1$. Check: $f(2)=8-8+1=1$.`,
          hint: r`The $x^2$ term is missing. Use a $0$ placeholder.`,
        },
        {
          type: "try",
          prompt: r`Find $k$ so that $x-3$ is a factor of $x^3-2x^2+kx+3$.`,
          answer: r`$f(3)=27-18+3k+3=12+3k$. Set $12+3k=0$ to get $k=-4$.`,
          hint: r`The remainder is $f(3)$. Set it equal to $0$.`,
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
            [r`Skipping the $0$ placeholder for $x^3+10x-5$`, "The coefficients shift into the wrong powers.", r`Write $1,\ 0,\ 10,\ -5$.`],
            [r`Putting $2$ in the box for $x+2$`, r`The box holds the zero of the divisor, and $x+2=0$ when $x=-2$.`, "Set the divisor to 0 and solve for c."],
            [r`Using synthetic division for $2x-1$ or $x^2-3x+1$`, "Synthetic division is built for $x-c$ only.", "Use long division."],
            [r`Subtracting only the first term of a line`, "The minus sign applies to every term.", "Parenthesize the line and flip every sign."],
            [r`Counting the last number as part of the quotient`, "The last number is the remainder.", r`The quotient has one fewer degree than the dividend.`],
            [r`Writing the remainder over the quotient`, r`The identity is $f=dq+r$, so $f/d=q+r/d$.`, "Remainder over the divisor."],
            [r`Mixing up factor and zero`, r`$x-2$ is the factor. $2$ is the zero.`, r`Factor is $x-c$. Zero is $c$.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Always check your answer. Multiply the divisor by the quotient, add the remainder, and see whether you get the original polynomial. For a linear divisor you can also compare the remainder with $f(c)$.`,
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
            r`**Your teacher's work:** long division of degree 3 and 4 dividends by divisors such as $x+2$, $x+5$, $2x-3$, $2x^2-1$, $2x-1$ and $4x-2$. Synthetic division of degree 2 to 6 polynomials, including missing terms. Answers are written as quotient plus remainder over the divisor.`,
            r`**Finding zeros:** a question gives one zero or factor. You divide it out and solve the quotient (next lesson: Finding Zeroes).`,
            r`**EOC style:** you may be asked for the remainder only (use $f(c)$), whether $x-c$ is a factor, or to pick the right method or the right synthetic setup from choices.`,
            r`**Fast checks:** count the bottom-row numbers (one more than the quotient's degree), check the sign of $c$, and check that placeholders were used.`,
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to remember", "Example"],
    rows: [
      [r`**Division statement**`, r`$f=d\,q+r$ and $\deg r<\deg d$. Write $q+\dfrac{r}{d}$.`, r`$x+5+\dfrac{5}{x-2}$`],
      [r`**Placeholders**`, r`Write a $0$ coefficient for every missing power before dividing.`, r`$x^3+10x-5\to1,\ 0,\ 10,\ -5$`],
      [r`**Long division**`, r`Divide, multiply by the whole divisor, subtract (flip every sign), bring down. Repeat.`, r`$\dfrac{4x^3-8x^2+5x+7}{2x-1}=2x^2-3x+1+\dfrac{8}{2x-1}$`],
      [r`**Synthetic division**`, r`Only for $x-c$. Box $c$. Drop, multiply, add. Last number is the remainder.`, r`$x^3-7x+6$ by $x+3$ gives $1,\ -3,\ 2,\ 0$`],
      [r`**Choosing a method**`, r`Synthetic for $x-c$. Long division for $2x-1$, $3x+1$ or any quadratic.`, r`$x^2-3x+1$ needs long division`],
      [r`**Remainder Theorem**`, r`Remainder on division by $x-c$ equals $f(c)$.`, r`$f(-1)=1$ for $x^3-2x^2+4$ and $x+1$`],
      [r`**Factor and zero**`, r`Remainder $0$: $x-c$ is a factor and $c$ is a zero.`, r`$x+3$ factor, zero $-3$`],
    ],
    caption: "Review table for the whole page.",
  },
  practice: [
    "u2.long-division.by-polynomial",
    "u2.long-division.non-monic",
    "u2.long-division.dimension-word",
    "u2.synthetic-division.divide",
    "u2.synthetic-division.fill-cell",
    "u2.synthetic-division.read-result",
    "u2.remainder-factor-theorem.remainder",
    "u2.remainder-factor-theorem.find-unknown",
    "u2.remainder-factor-theorem.which-factors",
  ],
};
