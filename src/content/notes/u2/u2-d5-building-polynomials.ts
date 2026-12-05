import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u2-d5-building-polynomials",
  unitId: "u2",
  title: "Building Polynomials with Conjugates",
  subtitle: "How to write a polynomial from its zeros, including the partner zeros the problem does not tell you about.",
  bigIdea: r`A **polynomial** with ordinary (real) coefficients cannot have a lone $i$ or a lone square root among its zeros: each one brings a partner with the opposite sign, called its **conjugate**. Multiplying a conjugate pair removes the $i$ or the radical and leaves a clean quadratic, so the finished polynomial has plain number coefficients. Building a polynomial means collecting every zero, including the hidden partners, multiplying the factors, and then applying the leading coefficient.`,
  before: ["f-signed-arithmetic", "f-exponents-roots", "f-polynomials", "f-factoring", "f-quadratics", "u2-d4-writing-polynomials"],
  videos: [
    {
      youtubeId: "vu0JmblDgog",
      title: "Writing Polynomial Functions With Given Zeros | Precalculus",
      seconds: 1020,
      why: r`How to write a polynomial function when you are given its zeros. It matches the sections **The step-by-step method** and **Worked examples**, where you turn a list of zeros into factors and multiply them out.`,
    },
    {
      youtubeId: "vRJqPo_zcnQ",
      title: "Imaginary Numbers - Basic Introduction",
      seconds: 852,
      why: r`A basic introduction to imaginary numbers and the number $i$. It goes with **The words you need** and **The two rules for $i$**, which you need before you can multiply conjugate pairs.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What this is and why you care",
      blocks: [
        {
          type: "text",
          text: r`In the last lesson you built a polynomial from zeros that were ordinary numbers like $2$ and $-5$. Some zeros are stranger. A zero can be a square root such as $\sqrt7$, or it can use the number $i$ (you will meet $i$ in a moment). These strange zeros have a special habit: **they never travel alone**. If one is a zero, its partner must be a zero too.

All of this assumes the polynomial has **real coefficients**, which means every number in front of an $x$ power is an ordinary number from the number line, with no $i$ in it. (Words like coefficient and real are explained in the next section.)

This matters for two reasons.

- **Tests ask for it.** Mr. Gloade gives a problem such as "zeros at $2$ and $3i$" and expects you to know that $-3i$ is also a zero, without being told.
- **It keeps the answer clean.** Without the partner, your polynomial would contain $i$ or a square root in its coefficients. With the partner, the $i$ or the root cancels and every coefficient is an ordinary number.`,
        },
        {
          type: "callout",
          tone: "remember",
          text: r`The big picture in four moves: (1) list every zero and add the missing partners, (2) multiply each partner pair, (3) multiply by the leftover factors, (4) multiply everything by the leading coefficient $a$.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: r`Each word below is defined with a tiny example. If a word feels new, read its example twice before moving on.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: r`A sum of terms made of a number times a power of $x$ (like $x^2$ or $x^3$), where the powers are whole numbers.`,
          example: r`$3x^3-3x^2+12x-12$ is a polynomial.`,
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: r`The number multiplied by a power of $x$ in a term. In $12x$, the coefficient is $12$.`,
          example: r`In $3x^3-3x^2+12x-12$ the coefficients are $3$, $-3$, $12$ and $-12$.`,
        },
        {
          type: "term",
          term: "Leading coefficient ($a$)",
          meaning: r`The coefficient of the term with the highest power of $x$. In intercept form it is the number $a$ out in front of the factors.`,
          example: r`In $3x^3-3x^2+12x-12$ the leading coefficient is $3$.`,
        },
        {
          type: "term",
          term: "Degree",
          meaning: r`The highest power of $x$ in the polynomial. A degree 2 polynomial is a quadratic, degree 3 is a cubic, degree 4 is a quartic.`,
          example: r`$x^4-5x^2$ has degree 4.`,
        },
        {
          type: "term",
          term: "Zero (root)",
          meaning: r`A number you can put in for $x$ that makes the whole polynomial equal $0$. A zero $r$ goes with the factor $(x-r)$.`,
          example: r`$x=3$ is a zero of $x-3$, because $3-3=0$.`,
        },
        {
          type: "term",
          term: "Factor",
          meaning: r`A piece that is multiplied. In $(x-2)(x+5)$, the factors are $(x-2)$ and $(x+5)$. If the product is $0$, one factor must be $0$.`,
        },
        {
          type: "term",
          term: "Standard form",
          meaning: r`A polynomial written with all the multiplying done and the terms ordered from the highest power down to the lowest.`,
          example: r`$x^3-7x^2+17x-15$ is standard form. $(x-3)(x^2-4x+5)$ is not, because it is still unmultiplied.`,
        },
        {
          type: "term",
          term: "Real number",
          meaning: r`Any number on the ordinary number line: $5$, $-2$, $\tfrac12$, $\sqrt7$, $0$. Each one is a point you can mark on the line.`,
        },
        {
          type: "term",
          term: "Radical",
          meaning: r`A root sign, such as $\sqrt{7}$. The radical $\sqrt{7}$ means "the positive number that multiplies by itself to give 7".`,
          example: r`$\sqrt{5}\cdot\sqrt{5}=5$.`,
        },
        {
          type: "term",
          term: "Imaginary unit ($i$)",
          meaning: r`A new number defined so that $i\cdot i=i^2=-1$. No real number does this, because a real number times itself is never negative. Mathematicians invented $i$ so that square roots of negative numbers make sense.`,
          example: r`$\sqrt{-9}=3i$, because $(3i)(3i)=9i^2=9(-1)=-9$.`,
        },
        {
          type: "term",
          term: "Imaginary number",
          meaning: r`A number of the form $bi$, a real number $b$ times $i$.`,
          example: r`$3i$ and $-7i$ are imaginary numbers.`,
        },
        {
          type: "term",
          term: "Complex number",
          meaning: r`A number of the form $p+qi$ where $p$ and $q$ are real numbers. $p$ is the **real part** and $q$ is the **imaginary part**. Every real number is complex (with $q=0$), and every imaginary number is complex (with $p=0$).`,
          example: r`$1+5i$ has real part $1$ and imaginary part $5$.`,
        },
        {
          type: "term",
          term: "Conjugate",
          meaning: r`The partner of a number with a radical or an $i$ in it. You keep the real part and flip only the sign of the $i$ part (or the radical part).`,
          example: r`The conjugate of $4+3i$ is $4-3i$. The conjugate of $2+\sqrt5$ is $2-\sqrt5$.`,
        },
        {
          type: "term",
          term: "Conjugate pair",
          meaning: r`Two numbers that are conjugates of each other, such as $3i$ and $-3i$. They always show up together as zeros.`,
        },
        {
          type: "term",
          term: "Rational number",
          meaning: r`A number that can be written as a fraction of two whole numbers, such as $\tfrac12$, $-4$ or $0.75$. Numbers like $\sqrt7$ cannot, so they are not rational.`,
        },
      ],
      subsections: [
        {
          id: "two-rules-i",
          title: "The two rules for $i$",
          blocks: [
            {
              type: "text",
              text: r`Everything on this page rests on one fact about $i$. Learn it as a plain rule: **wherever you see $i\cdot i$ or $i^2$, write $-1$.** Then $\sqrt{-k}=i\sqrt{k}$ for a positive number $k$ lets you pull the $i$ out of a root.`,
            },
            {
              type: "equation",
              name: "The imaginary unit and its powers",
              latex: r`i=\sqrt{-1},\quad i^2=-1,\quad \sqrt{-k}=i\sqrt{k}`,
              inWords: r`i is the square root of negative one. i squared is negative one. The square root of a negative number k is i times the square root of k.`,
              symbols: [
                { symbol: "i", meaning: r`the imaginary unit. It is a number defined so that $i\cdot i=-1$.` },
                { symbol: r`i^2`, meaning: r`$i$ squared, which means $i\cdot i$. It equals $-1$.` },
                { symbol: r`\sqrt{-1}`, meaning: r`the square root of negative one, which is another way to write $i$.` },
                { symbol: "k", meaning: r`a positive real number written under a square root.` },
                { symbol: r`\sqrt{-k}`, meaning: r`the square root of the negative number $-k$.` },
                { symbol: r`\sqrt{k}`, meaning: r`the ordinary (positive) square root of $k$.` },
              ],
              use: r`Use whenever a square root of a negative number appears, or when multiplying produces $i\cdot i$. Replace $i^2$ with $-1$ and then simplify. The powers of $i$ also repeat in a cycle of four: $i,\,-1,\,-i,\,1$.`,
              example: r`$\sqrt{-49}=i\sqrt{49}=7i$. And $(5i)(5i)=25i^2=25(-1)=-25$.`,
              formulaId: "u2.imaginary-unit",
            },
          ],
        },
      ],
    },
    {
      id: "conjugate-idea",
      title: "The big idea: zeros come in partners",
      blocks: [
        {
          type: "text",
          text: r`Here is the rule Mr. Gloade teaches: **any zero with a radical or an $i$ has a conjugate zero.** The picture first, then the exact rule.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Given zero", "Its conjugate", "What changed"],
              rows: [
                [r`$\sqrt7$`, r`$-\sqrt7$`, "sign of the radical"],
                [r`$-\sqrt3$`, r`$\sqrt3$`, "sign of the radical"],
                [r`$3i$`, r`$-3i$`, r`sign of the $i$ part`],
                [r`$-2i$`, r`$2i$`, r`sign of the $i$ part`],
                [r`$1+5i$`, r`$1-5i$`, r`sign of the $i$ part only; the $1$ stays`],
                [r`$3i-7$`, r`$-3i-7$`, r`sign of the $i$ part only; the $-7$ stays`],
              ],
            },
            caption: r`Only the $i$ (or the radical) changes sign. The plain number part never changes.`,
          },
        },
        {
          type: "list",
          items: [
            r`**Find the part with the $i$ or the radical.** That is the only part that changes.`,
            r`**Flip its sign.** Plus becomes minus and minus becomes plus.`,
            r`**Leave every other part alone,** including a plain number added or subtracted.`,
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`The conjugate of $3i-7$ is $-3i-7$, **not** $-3i+7$. Changing the $-7$ is the most common slip. Underline the $i$ term, flip its sign, and do not touch anything else.`,
        },
      ],
      subsections: [
        {
          id: "when-rule-applies",
          title: "When the partner rule applies",
          blocks: [
            {
              type: "text",
              text: r`The partner rule is a theorem, so it has conditions. Mr. Gloade's materials state it without them, which is why this table is worth knowing.`,
            },
            {
              type: "table",
              headers: ["Zero is", "Partner is a zero when", "Example"],
              rows: [
                [r`$p+qi$ (has $i$)`, r`the polynomial has **real** coefficients`, r`$3i$ brings $-3i$`],
                [r`$p+q\sqrt{s}$ (square root, $s$ not a perfect square)`, r`the polynomial has **rational** coefficients`, r`$\sqrt7$ brings $-\sqrt7$`],
                [r`a cube root such as $\sqrt[3]{11}$`, "never; there is no sign-flip partner", r`$x^3-11$ has the real zero $\sqrt[3]{11}$ and two complex zeros, but $-\sqrt[3]{11}$ is not one of them`],
              ],
            },
            {
              type: "text",
              text: r`Every problem in this lesson says or assumes that the answer has real (and, for radicals, rational) coefficients, so you always add the partner.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why must the partner appear? Take a polynomial with only real coefficients and put in $x=p+qi$. When you expand the powers, every $i$ term that appears comes from $i$ in $x$, because the coefficients have no $i$ of their own. Putting in $p-qi$ gives the same answer with every $i$ flipped in sign. If the first answer is exactly $0$ (no real part and no $i$ part), the flipped answer is also $0$. So $p-qi$ must be a zero too. The same argument works for $p-q\sqrt{s}$ when the coefficients are rational. If a coefficient already contains $i$ (as in $(x-3i)$ by itself, which has the coefficient $-3i$) the argument fails and no partner is forced.`,
            },
          ],
        },
      ],
    },
    {
      id: "pair-product",
      title: "Multiplying a conjugate pair",
      blocks: [
        {
          type: "text",
          text: r`A zero $r$ gives the factor $(x-r)$. (Check: put $x=r$ in and you get $r-r=0$.) So a conjugate pair gives **two** factors. You multiply them first, because the product is a plain quadratic with no $i$ and no radical.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Zeros", "Factors multiplied", "Result"],
              rows: [
                [r`$3i,\ -3i$`, r`$(x-3i)(x+3i)$`, r`$x^2+9$`],
                [r`$\sqrt5,\ -\sqrt5$`, r`$(x-\sqrt5)(x+\sqrt5)$`, r`$x^2-5$`],
                [r`$1+3i,\ 1-3i$`, r`$(x-1-3i)(x-1+3i)$`, r`$x^2-2x+10$`],
                [r`$2+\sqrt3,\ 2-\sqrt3$`, r`$(x-2-\sqrt3)(x-2+\sqrt3)$`, r`$x^2-4x+1$`],
              ],
            },
            caption: r`Each pair multiplies to a quadratic with only real, plain-number coefficients.`,
          },
        },
        {
          type: "text",
          text: r`Look at the signs. A pure $i$ pair gives a **plus** at the end ($x^2+9$). A pure radical pair gives a **minus** at the end ($x^2-5$). The next sections show why.`,
        },
      ],
      subsections: [
        {
          id: "difference-of-squares",
          title: "The tool: difference of squares",
          blocks: [
            {
              type: "text",
              text: r`When two factors are the same except for one sign, the middle terms cancel. Multiply $(A-B)(A+B)$ term by term:

1. $A\cdot A=A^2$ (first times first).
2. $A\cdot B=AB$ (first times second of the other factor).
3. $-B\cdot A=-AB$ (this cancels the $+AB$ from step 2).
4. $-B\cdot B=-B^2$ (last times last).

So $(A-B)(A+B)=A^2-B^2$. This is the **difference of squares**. It is why conjugates are so useful: the cross terms vanish.`,
            },
            {
              type: "text",
              text: r`Now the two special cases.

**Pure imaginary pair $\pm qi$.** Let $A=x$ and $B=qi$. Then $(x-qi)(x+qi)=x^2-(qi)^2=x^2-q^2i^2$. Because $i^2=-1$, this is $x^2-q^2(-1)=x^2+q^2$.

**Pure radical pair $\pm q\sqrt{s}$.** Let $A=x$ and $B=q\sqrt{s}$. Then $(x-q\sqrt{s})(x+q\sqrt{s})=x^2-q^2(\sqrt{s})^2=x^2-q^2s$, because a square root times itself gives back the number under it.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`$(x+9i)(x-9i)$ is $x^2-(9i)^2=x^2-81i^2=x^2-81(-1)=x^2+81$, **not** $x^2-81$. The $i^2=-1$ turns the minus into a plus. Write the $i^2$ out every time until it is automatic.`,
            },
          ],
        },
        {
          id: "general-pairs",
          title: "Pairs with a real part: $p\\pm qi$ and $p\\pm q\\sqrt{s}$",
          blocks: [
            {
              type: "text",
              text: r`When the zeros have a plain number part $p$, group $x-p$ together as $A$ and use difference of squares again. The pair $p+qi$ and $p-qi$ has factors $\bigl(x-p-qi\bigr)\bigl(x-p+qi\bigr)$. With $A=x-p$ and $B=qi$:

$$(x-p)^2-(qi)^2=(x-p)^2+q^2=x^2-2px+p^2+q^2.$$

The middle step uses $-(qi)^2=-q^2i^2=+q^2$. The last step expands $(x-p)^2=x^2-2px+p^2$.`,
            },
            {
              type: "equation",
              name: "Complex conjugate pair factor",
              latex: r`\bigl(x-(p+qi)\bigr)\bigl(x-(p-qi)\bigr)=x^2-2px+\left(p^2+q^2\right)`,
              inWords: r`The factors for the zeros p plus q i and p minus q i multiply to x squared, minus two p x, plus the quantity p squared plus q squared.`,
              symbols: [
                { symbol: "x", meaning: r`the variable of the polynomial.` },
                { symbol: "p", meaning: r`the real part of the zero (the plain number part). It can be $0$, positive or negative.` },
                { symbol: "q", meaning: r`the number that multiplies $i$ (the imaginary part). It is a real number.` },
                { symbol: r`p+qi,\ p-qi`, meaning: r`the two zeros: a complex conjugate pair.` },
                { symbol: "2p", meaning: r`the sum of the two zeros: $(p+qi)+(p-qi)=2p$. It is subtracted, so it appears as $-2px$.` },
                { symbol: r`p^2+q^2`, meaning: r`the product of the two zeros. It is always positive (or zero), because it is a sum of squares.` },
              ],
              use: r`Use when a polynomial with real coefficients has a zero of the form $p+qi$. Multiply the pair first; the result is always a real quadratic. For a pure imaginary pair, $p=0$ and the formula becomes $x^2+q^2$.`,
              example: r`Zeros $1\pm3i$: $p=1$, $q=3$. Then $2p=2$ and $p^2+q^2=1+9=10$, so the quadratic is $x^2-2x+10$. Check: $(x-1)^2+9=x^2-2x+1+9=x^2-2x+10$.`,
              formulaId: "u2.complex-conjugate-pair",
            },
            {
              type: "text",
              text: r`The radical pair works the same way, but there is no $i$ to flip a sign. With zeros $p+q\sqrt{s}$ and $p-q\sqrt{s}$, $A=x-p$ and $B=q\sqrt{s}$, so $B^2=q^2\cdot s$:

$$(x-p)^2-q^2s=x^2-2px+p^2-q^2s.$$`,
            },
            {
              type: "equation",
              name: "Radical conjugate pair factor",
              latex: r`\bigl(x-(p+q\sqrt{s})\bigr)\bigl(x-(p-q\sqrt{s})\bigr)=x^2-2px+\left(p^2-q^2s\right)`,
              inWords: r`The factors for the zeros p plus q root s and p minus q root s multiply to x squared, minus two p x, plus the quantity p squared minus q squared times s.`,
              symbols: [
                { symbol: "x", meaning: r`the variable of the polynomial.` },
                { symbol: "p", meaning: r`the plain (rational) number part of the zero.` },
                { symbol: "q", meaning: r`the rational number multiplying the radical.` },
                { symbol: "s", meaning: r`the positive whole number under the square root. It is not a perfect square, such as $2$, $3$, $5$ or $11$.` },
                { symbol: r`\sqrt{s}`, meaning: r`the positive square root of $s$.` },
                { symbol: r`p^2-q^2s`, meaning: r`the product of the two zeros. Note the **minus**, which is the difference from the $i$ pair.` },
              ],
              use: r`Use when a polynomial with rational coefficients has a zero $p+q\sqrt{s}$. For a pure radical pair ($p=0$, $q=1$) it gives $x^2-s$.`,
              example: r`Zeros $2\pm\sqrt3$: $p=2$, $q=1$, $s=3$. Then $2p=4$ and $p^2-q^2s=4-3=1$, so the quadratic is $x^2-4x+1$. Check: $(x-2)^2-3=x^2-4x+4-3=x^2-4x+1$.`,
              formulaId: "u2.radical-conjugate-pair",
            },
            {
              type: "table",
              headers: ["Feature", "Imaginary / complex pair", "Radical pair"],
              rows: [
                [r`Zeros`, r`$p\pm qi$`, r`$p\pm q\sqrt{s}$`],
                [r`Last term of the quadratic`, r`$p^2+q^2$ (plus)`, r`$p^2-q^2s$ (minus)`],
                [r`Why`, r`$i^2=-1$ flips the sign of $-(qi)^2$`, r`$(\sqrt{s})^2=s$ with no sign change`],
                [r`Pure pair ($p=0$)`, r`$x^2+q^2$`, r`$x^2-q^2s$`],
                [r`Needs`, "real coefficients", "rational coefficients"],
              ],
              caption: r`Both pairs share the middle term $-2px$, which is minus the sum of the two zeros.`,
            },
            {
              type: "callout",
              tone: "tip",
              text: r`Quick way to remember: **sum of the zeros** is the number in front of $x$ with its sign flipped, and **product of the zeros** is the last term. For $x^2-(\text{sum})\,x+(\text{product})$: the zeros $1\pm3i$ have sum $2$ and product $1+9=10$, giving $x^2-2x+10$. Mr. Gloade's note: $(x-r)(x-\text{conjugate})=x^2-(\text{sum})x+(\text{product})$.`,
            },
          ],
        },
        {
          id: "multiply-complex",
          title: "Multiplying complex numbers in general",
          blocks: [
            {
              type: "text",
              text: r`The conjugate pair formulas come from this general rule for multiplying two complex numbers. You distribute (every term of the first times every term of the second), then replace $i^2$ with $-1$.`,
            },
            {
              type: "equation",
              name: "Multiplying complex numbers",
              latex: r`(a+bi)(c+di)=(ac-bd)+(ad+bc)\,i,\qquad (a+bi)(a-bi)=a^2+b^2`,
              inWords: r`To multiply two complex numbers, the real part of the answer is a c minus b d, and the imaginary part is a d plus b c. A number times its conjugate equals a squared plus b squared.`,
              symbols: [
                { symbol: r`a,\ c`, meaning: r`the real parts of the two numbers.` },
                { symbol: r`b,\ d`, meaning: r`the imaginary parts (the numbers multiplying $i$).` },
                { symbol: "ac", meaning: r`$a$ times $c$ (first times first).` },
                { symbol: "-bd", meaning: r`the $bi\cdot di=bd\,i^2=-bd$ term. The minus comes from $i^2=-1$.` },
                { symbol: r`(ad+bc)\,i`, meaning: r`the two cross products $ad$ and $bc$, added, and attached to $i$.` },
                { symbol: r`a-bi`, meaning: r`the conjugate of $a+bi$.` },
                { symbol: r`a^2+b^2`, meaning: r`what you get when a number multiplies its own conjugate. It is a plain real number.` },
              ],
              use: r`Use whenever two complex numbers are multiplied. The second form is the shortcut for a conjugate pair: no $i$ is left.`,
              example: r`$(2+3i)(1-4i)=2-8i+3i-12i^2=2-5i+12=14-5i$, using $-12i^2=-12(-1)=+12$. And $(1+3i)(1-3i)=1^2+3^2=10$.`,
              formulaId: "u2.complex-multiply",
            },
            {
              type: "callout",
              tone: "remember",
              text: r`A number times its own conjugate is always a real number. That one fact is the reason polynomials with real coefficients have conjugate pairs of zeros.`,
            },
          ],
        },
      ],
    },
    {
      id: "counting-zeros",
      title: "Counting zeros and checking the degree",
      blocks: [
        {
          type: "text",
          text: r`How do you know you have found every zero? A polynomial of degree $n$ has exactly $n$ zeros if you allow complex ones and count a repeated zero once each time it repeats. This is the **Fundamental Theorem of Algebra**.`,
        },
        {
          type: "equation",
          name: "Fundamental Theorem of Algebra (counting zeros)",
          latex: r`\deg f=n\ \Longrightarrow\ f\ \text{has exactly } n \text{ complex zeros, counting multiplicity}`,
          inWords: r`If the degree of f is n, then f has exactly n complex zeros, counting repeats.`,
          symbols: [
            { symbol: "f", meaning: r`the polynomial.` },
            { symbol: r`\deg f`, meaning: r`the degree of $f$: its highest power of $x$.` },
            { symbol: "n", meaning: r`a whole number $1$ or larger.` },
            { symbol: r`\Longrightarrow`, meaning: r`"which means" or "implies".` },
            { symbol: "multiplicity", meaning: r`how many times a zero is repeated. A double zero counts as 2.` },
          ],
          use: r`Use as a check. A cubic needs 3 zeros, a quartic needs 4. Real zeros are x-intercepts. Non-real zeros come in conjugate pairs and are **not** x-intercepts.`,
          example: r`$x^4-2x^3+5x^2-8x+4$ has degree $4$, so $4$ zeros. They are $1,\,1,\,2i,\,-2i$, which is $4$ in all.`,
          formulaId: "u2.fundamental-theorem",
        },
        {
          type: "table",
          headers: ["Zeros given in the problem", "Partners to add", "All zeros", "Degree"],
          rows: [
            [r`$2,\ 3i$`, r`$-3i$`, r`$2,\ 3i,\ -3i$`, "3 (cubic)"],
            [r`$-3,\ \sqrt2,\ 0$`, r`$-\sqrt2$`, r`$-3,\ \sqrt2,\ -\sqrt2,\ 0$`, "4 (quartic)"],
            [r`$-1,\ 1-3i$`, r`$1+3i$`, r`$-1,\ 1-3i,\ 1+3i$`, "3 (cubic)"],
            [r`$4i$`, r`$-4i$`, r`$4i,\ -4i$`, "2 (quadratic)"],
          ],
          caption: "The number of zeros after adding partners is the degree of the answer.",
        },
        {
          type: "callout",
          tone: "tip",
          text: r`If a problem asks for "a cubic" but you have found only 2 zeros, a partner is missing. If you have found 4 and it says "cubic", something extra was added by mistake.`,
        },
      ],
    },
    {
      id: "graph",
      title: "What the graph shows",
      blocks: [
        {
          type: "text",
          text: r`A graph lives on the ordinary number line, so it can only show **real** zeros, as places where the curve touches or crosses the x-axis. Imaginary and complex zeros count toward the degree, but they are **not** x-intercepts. The graph below is a cubic with three zeros ($2$, $3i$, $-3i$), yet it crosses the x-axis only once.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-5, 6],
              y: [-30, 40],
              curves: [{ kind: "fn", expr: "0.5*(x-2)*(x^2+9)", tone: "accent" }],
              points: [{ x: 2, y: 0, label: "(2, 0)" }],
              step: 10,
            },
            caption: r`$f(x)=\tfrac12(x-2)(x^2+9)$ has three zeros but one x-intercept, at $(2,0)$.`,
          },
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why can the graph not touch the axis at $3i$? The graph is drawn from pairs of real numbers (an $x$ and an $f(x)$). The factor $x^2+9$ equals $9$ or more for every real $x$, because $x^2$ is never negative. It can never be $0$ for a real $x$, so it never makes the curve touch the axis.`,
        },
      ],
    },
    {
      id: "method",
      title: "The step-by-step method",
      blocks: [
        {
          type: "text",
          text: r`This is the order Mr. Gloade uses. The pair is multiplied before anything else because it is the only step that needs $i^2=-1$.`,
        },
        {
          type: "equation",
          name: "Intercept (factored) form",
          latex: r`f(x)=a\,(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots(x-r_k)^{m_k}`,
          inWords: r`The polynomial f of x equals a, times the factor x minus r one raised to m one, times the factor x minus r two raised to m two, and so on for every zero.`,
          symbols: [
            { symbol: r`f(x)`, meaning: r`function notation, read "f of x": the polynomial, with output given by putting in $x$. It is not $f$ times $x$.` },
            { symbol: "a", meaning: r`the leading coefficient. If the problem gives no $a$ and no point, use $a=1$.` },
            { symbol: r`r_1,\ r_2,\ \ldots,\ r_k`, meaning: r`the zeros. The small numbers $1,2,\ldots$ are labels, not powers. Every conjugate partner is one of these.` },
            { symbol: r`(x-r_j)`, meaning: r`the factor for the zero $r_j$. The sign flips: the zero $-8$ gives $(x+8)$.` },
            { symbol: r`m_1,\ m_2,\ \ldots`, meaning: r`the multiplicities: how many times each zero repeats. They are $1$ unless the problem says otherwise.` },
            { symbol: r`\cdots`, meaning: r`"and so on": more factors of the same kind.` },
          ],
          use: r`Use to build a polynomial from zeros. The degree is $m_1+m_2+\cdots+m_k$. Complex zeros appear in conjugate pairs when the coefficients are real.`,
          example: r`Zeros $1$ and $-4$, $a=2$: $f(x)=2(x-1)(x+4)=2(x^2+3x-4)=2x^2+6x-8$.`,
          formulaId: "u2.intercept-form",
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**List every zero the problem gives.** Note the leading coefficient $a$ (use $1$ if none is given).`,
            r`**Add the missing conjugates.** Every zero with an $i$ or a square-root radical needs its partner. Real zeros such as $2$, $0$ or $-3$ need no partner.`,
            r`**Count the zeros.** The count is the degree. Check it against what the problem says.`,
            r`**Multiply each conjugate pair** into a real quadratic (use the pair formulas above).`,
            r`**Multiply the remaining linear factors** into that quadratic, one at a time. Keep terms in order by power.`,
            r`**Multiply by $a$.** Distribute $a$ to **every** term. Write fractions as separate terms.`,
            r`**Check.** The degree matches, no $i$ or radical is left in the coefficients, and a real zero gives $0$ when you put it in.`,
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Multiply $a$ into every term. If $a=2$ and the polynomial is $x^3-7x^2+17x-15$, the answer is $2x^3-14x^2+34x-30$, not $2x^3-7x^2+17x-15$. Write $a\,(\text{polynomial})$ with brackets and multiply each term one at a time.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Name the conjugate",
          problem: r`Name the conjugate of each zero: (a) $-\sqrt5$, (b) $-4i$, (c) $6-2\sqrt3$, (d) $-4+i$.`,
          steps: [
            { text: r`(a) The radical is the only part. Flip its sign, since the conjugate changes only the radical part.`, math: r`-\sqrt5\ \to\ \sqrt5` },
            { text: r`(b) $-4i$ is all $i$ part. Flip its sign.`, math: r`-4i\ \to\ 4i` },
            { text: r`(c) The plain number $6$ stays. The radical part is $-2\sqrt3$, so flip it to $+2\sqrt3$.`, math: r`6-2\sqrt3\ \to\ 6+2\sqrt3` },
            { text: r`(d) The plain number $-4$ stays. The $i$ part is $+i$ (which means $+1i$), so flip it to $-i$.`, math: r`-4+i\ \to\ -4-i` },
          ],
          answer: r`(a) $\sqrt5$, (b) $4i$, (c) $6+2\sqrt3$, (d) $-4-i$.`,
        },
        {
          type: "example",
          title: "A cubic with a real zero and an imaginary zero",
          problem: r`Write a cubic polynomial in standard form with zeros $2$ and $3i$ and leading coefficient $\tfrac12$.`,
          steps: [
            { text: r`The zero $3i$ has an $i$, so its conjugate $-3i$ is also a zero. The three zeros are $2,\ 3i,\ -3i$, which matches a cubic. Write the factored form with $a=\tfrac12$ out in front.`, math: r`f(x)=\tfrac12\,(x-2)(x-3i)(x+3i)` },
            { text: r`Multiply the conjugate pair first, using difference of squares: $(x-3i)(x+3i)=x^2-(3i)^2=x^2-9i^2$. Then replace $i^2$ with $-1$.`, math: r`x^2-9(-1)=x^2+9` },
            { text: r`Multiply the remaining factor $(x-2)$ by $x^2+9$. Distribute $x$ first, then $-2$.`, math: r`(x-2)(x^2+9)=x^3+9x-2x^2-18` },
            { text: r`Put the terms in order from the highest power to the lowest.`, math: r`x^3-2x^2+9x-18` },
            { text: r`Multiply every term by $\tfrac12$ (the leading coefficient). Write each result as its own term.`, math: r`\tfrac12x^3-x^2+\tfrac92x-9` },
          ],
          answer: r`$f(x)=\tfrac{x^3}{2}-x^2+\tfrac{9x}{2}-9$. Check: $f(2)=\tfrac12(8)-4+9-9=4-4+9-9=0$.`,
        },
        {
          type: "example",
          title: "A quartic with a radical zero",
          problem: r`Write a polynomial in standard form with zeros $-3$, $\sqrt2$ and $0$ and leading coefficient $1$. It must have rational coefficients.`,
          steps: [
            { text: r`$\sqrt2$ is a square-root radical and the coefficients must be rational, so $-\sqrt2$ is also a zero. There are four zeros: $-3,\ \sqrt2,\ -\sqrt2,\ 0$. The zero $0$ gives the factor $(x-0)=x$.`, math: r`f(x)=1\cdot x\,(x+3)(x-\sqrt2)(x+\sqrt2)` },
            { text: r`Multiply the radical pair. $(x-\sqrt2)(x+\sqrt2)=x^2-(\sqrt2)^2$, and $(\sqrt2)^2=2$.`, math: r`x^2-2` },
            { text: r`Multiply the two linear factors $x(x+3)$. Distribute $x$.`, math: r`x(x+3)=x^2+3x` },
            { text: r`Multiply $(x^2+3x)(x^2-2)$. Distribute each term: $x^2\cdot x^2=x^4$, $x^2\cdot(-2)=-2x^2$, $3x\cdot x^2=3x^3$, $3x\cdot(-2)=-6x$.`, math: r`x^4-2x^2+3x^3-6x` },
            { text: r`Write the terms in order. The leading coefficient is $1$, so there is nothing else to multiply.`, math: r`x^4+3x^3-2x^2-6x` },
          ],
          answer: r`$f(x)=x^4+3x^3-2x^2-6x$. It has degree 4, as the four zeros require.`,
        },
        {
          type: "example",
          title: "A complex zero with a negative leading coefficient",
          problem: r`Write a cubic in standard form with zeros $-1$ and $1-3i$ and leading coefficient $-2$.`,
          steps: [
            { text: r`The zero $1-3i$ has an $i$, so its conjugate $1+3i$ is also a zero. The three zeros $-1,\ 1-3i,\ 1+3i$ fit a cubic. The zero $-1$ gives the factor $(x+1)$.`, math: r`f(x)=-2\,(x+1)\bigl(x-(1-3i)\bigr)\bigl(x-(1+3i)\bigr)` },
            { text: r`Multiply the pair with the formula: $p=1$, $q=3$, so $2p=2$ and $p^2+q^2=1+9=10$.`, math: r`x^2-2x+10` },
            { text: r`Check that quadratic another way: $(x-1)^2-(3i)^2=(x-1)^2+9=x^2-2x+1+9$.`, math: r`x^2-2x+10\ \checkmark` },
            { text: r`Multiply by $(x+1)$. Distribute $x$, then distribute $1$, then combine like terms.`, math: r`(x+1)(x^2-2x+10)=x^3-2x^2+10x+x^2-2x+10=x^3-x^2+8x+10` },
            { text: r`Multiply every term by $-2$. Multiplying by a negative flips every sign.`, math: r`-2x^3+2x^2-16x-20` },
          ],
          answer: r`$f(x)=-2x^3+2x^2-16x-20$. Check: $f(-1)=-2(-1)+2(1)-16(-1)-20=2+2+16-20=0$.`,
        },
        {
          type: "example",
          title: "Conjugates and a point together",
          problem: r`A cubic with real coefficients has zeros $2$ and $3i$ and passes through the point $(1,-20)$. Find the polynomial in standard form.`,
          steps: [
            { text: r`Add the partner $-3i$. The pair multiplies to $x^2+9$. Leave $a$ unknown for now.`, math: r`f(x)=a\,(x-2)(x^2+9)` },
            { text: r`The point $(1,-20)$ means $f(1)=-20$. Put $x=1$ in.`, math: r`-20=a\,(1-2)(1^2+9)` },
            { text: r`Do the arithmetic: $1-2=-1$ and $1+9=10$, so the right side is $a\cdot(-1)(10)=-10a$.`, math: r`-20=-10a` },
            { text: r`Divide both sides by $-10$ to isolate $a$.`, math: r`a=2` },
            { text: r`Expand $(x-2)(x^2+9)=x^3+9x-2x^2-18=x^3-2x^2+9x-18$, then multiply every term by $a=2$.`, math: r`2x^3-4x^2+18x-36` },
          ],
          answer: r`$f(x)=2x^3-4x^2+18x-36$. Check: $f(1)=2-4+18-36=-20$.`,
        },
      ],
    },
    {
      id: "practice",
      title: "Try it yourself",
      blocks: [
        {
          type: "try",
          prompt: r`A polynomial with real coefficients has the zero $-6i+2$. Name the other zero it must have.`,
          hint: r`Which part has the $i$? Flip only that part's sign.`,
          answer: r`$2+6i$. The plain number $2$ stays, and $-6i$ becomes $+6i$.`,
        },
        {
          type: "try",
          prompt: r`Write the quadratic in standard form with zeros $4i$ and $-4i$ and leading coefficient $1$.`,
          hint: r`Use $p=0$ and $q=4$, so the result is $x^2+q^2$.`,
          answer: r`$(x-4i)(x+4i)=x^2-16i^2=x^2+16$.`,
        },
        {
          type: "try",
          prompt: r`Multiply $(x-(-1+2i))(x-(-1-2i))$ and write it in standard form.`,
          hint: r`Here $p=-1$ and $q=2$. Sum of zeros is $2p=-2$; product is $p^2+q^2$.`,
          answer: r`$x^2-2px+(p^2+q^2)=x^2+2x+(1+4)=x^2+2x+5$. Check: $(x+1)^2+4=x^2+2x+1+4$.`,
        },
        {
          type: "try",
          prompt: r`Write a cubic in standard form with zeros $4$ and $2-i$ and leading coefficient $1$.`,
          hint: r`Add $2+i$. For the pair, $p=2$, $q=1$, so the quadratic is $x^2-4x+5$. Multiply by $(x-4)$.`,
          answer: r`$(x-4)(x^2-4x+5)=x^3-4x^2+5x-4x^2+16x-20=x^3-8x^2+21x-20$.`,
        },
        {
          type: "try",
          prompt: r`Write a cubic in standard form with zeros $-2$ and $\sqrt3$, rational coefficients, and leading coefficient $-1$.`,
          hint: r`Add $-\sqrt3$. The radical pair gives $x^2-3$. Multiply by $(x+2)$, then by $-1$.`,
          answer: r`$(x+2)(x^2-3)=x^3-3x+2x^2-6=x^3+2x^2-3x-6$. Multiply by $-1$: $-x^3-2x^2+3x+6$.`,
        },
        {
          type: "try",
          prompt: r`A cubic with real coefficients has zeros $1$ and $2i$ and passes through $(0,-8)$. Find it in standard form.`,
          hint: r`$f(x)=a(x-1)(x^2+4)$. Put in $x=0$ to find $a$.`,
          answer: r`$-8=a(0-1)(0+4)=-4a$, so $a=2$. Then $2(x-1)(x^2+4)=2(x^3-x^2+4x-4)=2x^3-2x^2+8x-8$.`,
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
            [r`Forgetting the conjugate partner`, r`A cubic with zeros $2$ and $3i$ and no partner would be $(x-2)(x-3i)$, which is only a quadratic and has the coefficient $-3i$.`, "Add every partner first. Then count zeros against the degree."],
            [r`Flipping the real part too, so the conjugate of $3i-7$ is $-3i+7$`, "The conjugate changes only the $i$ part or the radical part.", r`Underline the $i$ term, flip it, and leave the rest.`],
            [r`Writing $(x+9i)(x-9i)=x^2-81$`, r`$(9i)^2=81i^2=-81$, so $-(9i)^2=+81$.`, r`Replace $i^2$ with $-1$ and watch the sign: the result is $x^2+81$.`],
            [r`Using $-q^2s$ for an $i$ pair, or $+q^2$ for a radical pair`, r`Only $i$ turns the sign, through $i^2=-1$.`, r`$i$ pair: plus $p^2+q^2$. Radical pair: minus $p^2-q^2s$.`],
            [r`Adding $-\sqrt[3]{11}$ as the partner of $\sqrt[3]{11}$`, "The partner rule is for square roots only.", "A cube root stays by itself."],
            [r`Distributing $a$ to only the first term`, r`$a$ multiplies the whole polynomial.`, r`Write $a(\ldots)$ and multiply every term.`],
            [r`Putting a plus sign in the factor for a positive zero, like $(x+3)$ for the zero $3$`, r`A zero $r$ gives $(x-r)$. Putting in $x=3$ should give $0$.`, r`Flip the sign of the zero: $3\to(x-3)$ and $-3\to(x+3)$.`],
            [r`Counting imaginary zeros as x-intercepts`, "The graph shows only real zeros.", "Count them toward the degree, but do not draw them as intercepts."],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Final check every time: (1) the degree equals the number of zeros, (2) no $i$ and no radical remains, (3) the constant term and signs make sense, (4) put one real zero into your answer and confirm you get $0$.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            r`**Name the conjugate.** A list such as $\sqrt{11}$, $i$, $-7i$, $\sqrt2$, $-\sqrt5$, $4i$ (Mr. Gloade's homework). Give the partner of each.`,
            r`**Write a polynomial from mixed zeros.** The problem says only "zeros at $2$ and $3i$". You must add $-3i$ yourself and write the answer in standard form.`,
            r`**Apply the leading coefficient.** Fractions (like $\tfrac12$) and negatives (like $-2$) appear. Distribute it to every term.`,
            r`**Use a point to find $a$.** Four homework problems give a point, so you solve for $a$ before you expand.`,
            r`**Find missing zeros.** A question gives some zeros and a degree, and you name the zeros that are missing.`,
            r`**Count the degree.** After adding partners, state the degree of the polynomial (3, 4, and so on).`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`On a multiple-choice question, the wrong options usually leave out the partner (wrong degree), forget to distribute $a$, or change the sign of the real part. Eliminate those first, then plug in one zero to confirm.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or formula", "How to use it"],
    rows: [
      ["The imaginary unit", r`$i^2=-1$, $\sqrt{-k}=i\sqrt{k}$`, r`Replace every $i^2$ with $-1$. Example: $\sqrt{-9}=3i$.`],
      ["Conjugate", r`$p+qi\to p-qi$, $p+q\sqrt{s}\to p-q\sqrt{s}$`, "Flip only the sign of the $i$ part or radical part. Keep the plain number."],
      ["When the partner appears", "Real coefficients for $i$, rational coefficients for square-root radicals", "No partner for a cube root. Mr. Gloade's problems always assume the partner exists."],
      ["Complex pair product", r`$x^2-2px+(p^2+q^2)$`, r`Pure $i$ pair gives $x^2+q^2$. Example: $1\pm3i$ gives $x^2-2x+10$.`],
      ["Radical pair product", r`$x^2-2px+(p^2-q^2s)$`, r`Pure radical pair gives $x^2-q^2s$ (so $x^2-s$ when $q=1$). Example: $\pm\sqrt5$ gives $x^2-5$.`],
      ["Complex multiplication", r`$(a+bi)(c+di)=(ac-bd)+(ad+bc)i$`, r`Distribute, then use $i^2=-1$. A number times its conjugate is $a^2+b^2$.`],
      ["Counting zeros", r`degree $n$ means exactly $n$ complex zeros`, "Check that the zeros after adding partners equal the degree. Imaginary zeros are not x-intercepts."],
      ["Intercept form", r`$f(x)=a(x-r_1)(x-r_2)\cdots$`, "Zero $r$ gives factor $(x-r)$. Use $a=1$ if no $a$ is given; find $a$ from a point if one is given."],
      ["Method", "Add partners, multiply pairs, multiply the rest, then multiply by $a$", "Distribute $a$ to every term. Check the degree and put in one real zero."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u2.complex-conjugates.name-conjugate",
    "u2.complex-conjugates.write-polynomial",
    "u2.complex-conjugates.missing-zeros",
    "u2.complex-solutions.arithmetic",
    "u2.complex-solutions.powers-of-i",
    "u2.write-from-roots.standard-form",
    "u2.solve-for-a.from-point",
  ],
};
