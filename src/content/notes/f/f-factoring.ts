import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-factoring",
  unitId: "f",
  title: "Factoring",
  subtitle: "Taking an expression apart into a product, the reverse of multiplying out.",
  bigIdea:
    "**Factoring** rewrites a sum of terms as a product of smaller pieces. It is multiplying backward. Once an expression is a product, the **zero product property** lets you solve equations by setting each piece equal to 0. You need this in Math 3 to solve quadratics, to find the zeros of polynomial functions, and to simplify rational expressions.",
  before: ["f-exponents-roots"],
  videos: [
    {
      youtubeId: "9MUDAr1PnlE",
      title: "Factoring Trinomials & Polynomials, Basic Introduction - Algebra",
      seconds: 2086,
      why: "A basic introduction to factoring trinomials and other polynomials. It goes with the sections **Factoring out the GCF** and **Factoring trinomials**, and it is a good first watch after reading them.",
    },
    {
      youtubeId: "6QQJoDshUt8",
      title: "Factoring Binomials & Trinomials - Special Cases",
      seconds: 679,
      why: "A short video on the special cases of factoring binomials and trinomials. It goes with the section **Special patterns: squares**.",
    },
    {
      youtubeId: "ADj8sGSjewg",
      title: "Factoring Sums and Differences of Perfect Cubes",
      seconds: 673,
      why: "A video on factoring sums and differences of perfect cubes. It goes with the subsection **Sum and difference of cubes**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What factoring is and why you care",
      blocks: [
        {
          type: "text",
          text: "You already know that $3\\cdot4=12$. Going the other way, you can ask: which numbers multiply to give $12$? The answers $3$ and $4$ are called **factors** of $12$. **Factoring** is this backward question, asked about expressions that have letters in them.",
        },
        {
          type: "list",
          items: [
            "**Multiplying out** turns a product into a sum: $(x+2)(x+3)=x^2+5x+6$.",
            "**Factoring** turns the sum back into a product: $x^2+5x+6=(x+2)(x+3)$.",
            "A product is easier to work with when you want to **solve an equation**, because a product is zero only when one of its pieces is zero.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will solve equations such as $x^2+5x+6=0$, find where a polynomial function crosses the $x$-axis, and cancel common pieces from fractions with letters in them. All three start with factoring.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Variable",
          meaning: "A letter, such as $x$, that stands for a number.",
          example: "In $3x$, the letter $x$ stands for some number. If $x=5$ then $3x=15$.",
        },
        {
          type: "term",
          term: "Term",
          meaning: "One piece of an expression, separated from the others by plus or minus signs.",
          example: "$x^2+5x+6$ has three terms: $x^2$, $5x$ and $6$.",
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: "The number multiplied by the letter in a term.",
          example: "In $5x$ the coefficient is $5$. In $x^2$ it is $1$, because $x^2=1\\cdot x^2$.",
        },
        {
          type: "term",
          term: "Constant",
          meaning: "A term with no letter. It is a plain number.",
          example: "In $x^2+5x+6$ the constant is $6$.",
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: "An expression made of terms that are a number times a letter raised to a whole-number power ($0,1,2,3,\\dots$), added or subtracted.",
          example: "$4x^3-2x+7$ is a polynomial. Special names: one term is a **monomial**, two terms a **binomial**, three terms a **trinomial**.",
        },
        {
          type: "term",
          term: "Factor",
          meaning: "A number or expression that divides another one evenly and is part of a product that makes it. To **factor** an expression means to write it as a product of factors.",
          example: "$2$ and $x+3$ are factors of $2x+6$, because $2x+6=2(x+3)$.",
        },
        {
          type: "term",
          term: "Greatest common factor (GCF)",
          meaning: "The biggest factor that every term in the expression shares. It includes the biggest number that divides all the coefficients, and the lowest power of each letter that every term contains.",
          example: "For $12x^3$ and $18x^2$ the GCF is $6x^2$.",
        },
        {
          type: "term",
          term: "Prime (unfactorable)",
          meaning: "A trinomial or binomial that cannot be written as a product of simpler polynomials with whole-number coefficients.",
          example: "$x^2+x+1$ is prime. No two whole numbers multiply to $1$ and add to $1$.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Factoring is checkable. Multiply your factors back out. If you get the original expression, the factoring is right. Do this every time.",
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: factoring as an area",
      blocks: [
        {
          type: "text",
          text: "The area of a rectangle is length times width. Take a rectangle that is $x+2$ long and $x+3$ wide. Split it into four smaller rectangles. Each one has an area you can write down.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["", "$x$ (length part)", "$+2$ (length part)"],
              rows: [
                ["**$x$** (width part)", "$x\\cdot x=x^2$", "$x\\cdot2=2x$"],
                ["**$+3$** (width part)", "$3\\cdot x=3x$", "$3\\cdot2=6$"],
              ],
            },
            caption: "The four small areas are $x^2$, $2x$, $3x$ and $6$. Add them: $x^2+2x+3x+6=x^2+5x+6$. So the whole rectangle has area $x^2+5x+6$, and its sides are $(x+2)$ and $(x+3)$.",
          },
        },
        {
          type: "text",
          text: "Multiplying out means finding the area from the sides. Factoring means finding the sides from the area. Notice that the two middle pieces $2x$ and $3x$ combine into $5x$, and the other two pieces are $x^2$ and $6$, whose product $6x^2$ equals $2x\\cdot3x$. That is the clue the trinomial method uses later.",
        },
      ],
      subsections: [
        {
          id: "foil",
          title: "Multiplying two binomials (the check step)",
          blocks: [
            {
              type: "text",
              text: "To multiply $(x+2)(x+3)$, multiply **every term in the first bracket by every term in the second**, then combine terms that have the same letter part (**like terms**). This is the rule you will undo when you factor.",
            },
            {
              type: "equation",
              name: "Product of two binomials",
              latex: "(x+p)(x+q)=x^2+(p+q)x+pq",
              inWords: "Multiplying x plus p by x plus q gives x squared, plus the sum of p and q times x, plus the product of p and q.",
              symbols: [
                { symbol: "x", meaning: "The variable." },
                { symbol: "p", meaning: "The number added in the first bracket. It may be negative." },
                { symbol: "q", meaning: "The number added in the second bracket. It may be negative." },
                { symbol: "p+q", meaning: "The coefficient of $x$ in the answer: the two numbers added together." },
                { symbol: "pq", meaning: "The constant in the answer: the two numbers multiplied. Writing letters side by side means multiply." },
              ],
              use: "Use it to multiply two brackets quickly, and read it backward to factor $x^2+bx+c$: find $p$ and $q$ with $p+q=b$ and $pq=c$.",
              example: "$(x+2)(x+3)$: $p=2$, $q=3$. $p+q=5$ and $pq=6$, so the answer is $x^2+5x+6$.",
            },
          ],
        },
      ],
    },
    {
      id: "gcf",
      title: "Step 1: factor out the GCF",
      blocks: [
        {
          type: "text",
          text: "Always look for a common factor first. It is the reverse of the **distributive property**, the rule that $a(b+c)=ab+ac$: a number outside brackets multiplies every term inside.",
        },
        {
          type: "equation",
          name: "Distributive property (factoring form)",
          latex: "ab+ac=a(b+c)",
          inWords: "If every term has the factor a, pull a out in front and leave what is left inside brackets.",
          symbols: [
            { symbol: "a", meaning: "The common factor that every term shares. This is the GCF when you pull out the largest one." },
            { symbol: "b", meaning: "What is left of the first term after dividing out $a$." },
            { symbol: "c", meaning: "What is left of the second term after dividing out $a$." },
            { symbol: "a(b+c)", meaning: "Parentheses with a number or letter touching them mean multiply $a$ by the whole bracket." },
          ],
          use: "Use it first, on every factoring problem. It works for any number of terms.",
          example: "$6x+9=3\\cdot2x+3\\cdot3=3(2x+3)$. Check: $3\\cdot2x=6x$ and $3\\cdot3=9$.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Find the biggest number that divides every coefficient.",
            "For each letter, find the **smallest exponent** it has across all the terms. Every term has at least that many copies.",
            "Multiply these to get the GCF and write it outside the brackets.",
            "Divide each term by the GCF and write the results inside the brackets.",
            "Check by multiplying back out.",
          ],
        },
        {
          type: "example",
          title: "Easy: factor $12x^3+18x^2$",
          problem: "Factor out the GCF of $12x^3+18x^2$.",
          steps: [
            { text: "Find the biggest number dividing both coefficients. Factors of 12 are 1, 2, 3, 4, 6, 12. Factors of 18 are 1, 2, 3, 6, 9, 18. The biggest shared one is 6.", math: "\\text{number part}=6" },
            { text: "Find the letter part. $x^3$ has three $x$s and $x^2$ has two. Both have at least two, so $x^2$ is shared.", math: "\\text{letter part}=x^2" },
            { text: "The GCF is the number part times the letter part.", math: "\\text{GCF}=6x^2" },
            { text: "Divide each term by $6x^2$ to find what goes inside the brackets: $12x^3\\div6x^2=2x$ (since $12\\div6=2$ and $x^3\\div x^2=x^{3-2}=x$) and $18x^2\\div6x^2=3$.", math: "12x^3+18x^2=6x^2(2x+3)" },
            { text: "Check by multiplying back: $6x^2\\cdot2x=12x^3$ and $6x^2\\cdot3=18x^2$.", math: "6x^2(2x+3)=12x^3+18x^2" },
          ],
          answer: "$6x^2(2x+3)$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not forget the $1$. If a whole term is the GCF, then $1$ is left behind. For example $4x^2+4x=4x(x+1)$, not $4x(x)$. Also, factor out a negative GCF when the first term is negative, as in $-6x-9=-3(2x+3)$.",
        },
      ],
    },
    {
      id: "trinomials",
      title: "Step 2: factor trinomials",
      blocks: [
        {
          type: "text",
          text: "A trinomial in the form $ax^2+bx+c$ has a squared term, an $x$ term and a constant. Here $a$, $b$ and $c$ are the three numbers in front. The method depends on whether $a$ is $1$ or something else.",
        },
      ],
      subsections: [
        {
          id: "monic",
          title: "When the first coefficient is 1: $x^2+bx+c$",
          blocks: [
            {
              type: "text",
              text: "From the area picture, $(x+p)(x+q)=x^2+(p+q)x+pq$. So to factor $x^2+bx+c$ you look for two numbers that **multiply to $c$** and **add to $b$**.",
            },
            {
              type: "equation",
              name: "Factoring $x^2+bx+c$",
              latex: "x^2+bx+c=(x+p)(x+q)\\quad\\text{where } pq=c \\text{ and } p+q=b",
              inWords: "To factor x squared plus b x plus c, find two numbers p and q whose product is c and whose sum is b. Then write x plus p times x plus q.",
              symbols: [
                { symbol: "b", meaning: "The coefficient of $x$ (the middle number)." },
                { symbol: "c", meaning: "The constant (the last number)." },
                { symbol: "p, q", meaning: "The two numbers you search for. They may be negative." },
                { symbol: "pq=c", meaning: "The product of $p$ and $q$ must equal $c$." },
                { symbol: "p+q=b", meaning: "The sum of $p$ and $q$ must equal $b$." },
              ],
              use: "Use it when the coefficient of $x^2$ is $1$ (after you have taken out any GCF). If no pair of whole numbers works, the trinomial is prime.",
              example: "$x^2+7x+12$: pairs that multiply to 12 are $1\\cdot12$, $2\\cdot6$, $3\\cdot4$. Their sums are $13$, $8$, $7$. The pair $3,4$ adds to $7$, so $x^2+7x+12=(x+3)(x+4)$.",
            },
            {
              type: "table",
              headers: ["Signs in $x^2+bx+c$", "What it tells you about $p$ and $q$", "Example"],
              rows: [
                ["$c>0$ and $b>0$", "Both $p$ and $q$ are positive.", "$x^2+5x+6=(x+2)(x+3)$"],
                ["$c>0$ and $b<0$", "Both $p$ and $q$ are negative.", "$x^2-5x+6=(x-2)(x-3)$"],
                ["$c<0$", "One is positive, one is negative. The one with the bigger size has the sign of $b$.", "$x^2-x-12=(x-4)(x+3)$"],
              ],
              caption: "Why: two numbers multiply to a positive only if they have the same sign. They multiply to a negative only if the signs differ.",
            },
            {
              type: "example",
              title: "Medium: factor $x^2-x-12$",
              problem: "Factor $x^2-x-12$.",
              steps: [
                { text: "Here $b=-1$ and $c=-12$. Since $c$ is negative, one number is positive and the other is negative. We need product $-12$ and sum $-1$.", math: "pq=-12,\\quad p+q=-1" },
                { text: "List pairs that multiply to $-12$ and add each pair: $1,-12$ gives $-11$. $-1,12$ gives $11$. $2,-6$ gives $-4$. $-2,6$ gives $4$. $3,-4$ gives $-1$. That is the pair we want.", math: "3+(-4)=-1,\\quad 3\\cdot(-4)=-12" },
                { text: "Write the factors with $p=3$ and $q=-4$.", math: "(x+3)(x-4)" },
                { text: "Check by multiplying: $x\\cdot x=x^2$, $x\\cdot(-4)=-4x$, $3\\cdot x=3x$, $3\\cdot(-4)=-12$. Combine $-4x+3x=-x$.", math: "x^2-4x+3x-12=x^2-x-12" },
              ],
              answer: "$(x+3)(x-4)$.",
            },
          ],
        },
        {
          id: "ac-method",
          title: "When the first coefficient is not 1: $ax^2+bx+c$",
          blocks: [
            {
              type: "text",
              text: "The **AC method** splits the middle term into two pieces so that you can factor by grouping (explained in a later section). Multiply $a$ by $c$ to get the **AC number**. Find two numbers that multiply to $ac$ and add to $b$. Use them to split the middle term.",
            },
            {
              type: "equation",
              name: "AC method for $ax^2+bx+c$",
              latex: "ax^2+bx+c=ax^2+mx+nx+c\\quad\\text{where } mn=ac \\text{ and } m+n=b",
              inWords: "Find two numbers m and n whose product is a times c and whose sum is b. Replace the middle term b x with m x plus n x, then factor by grouping.",
              symbols: [
                { symbol: "a", meaning: "The coefficient of $x^2$. It is not $0$." },
                { symbol: "b", meaning: "The coefficient of $x$." },
                { symbol: "c", meaning: "The constant term." },
                { symbol: "ac", meaning: "The AC number: $a$ times $c$." },
                { symbol: "m, n", meaning: "The two numbers that multiply to $ac$ and add to $b$. They split the middle term, since $mx+nx=bx$." },
              ],
              use: "Use it when $a\\neq1$ (after taking out any GCF). If no whole-number pair works, the trinomial is prime.",
              example: "$2x^2+7x+3$: $ac=2\\cdot3=6$ and $b=7$. The pair $6,1$ multiplies to $6$ and adds to $7$. So $2x^2+7x+3=2x^2+6x+x+3$.",
            },
            {
              type: "example",
              title: "Medium: factor $2x^2+7x+3$",
              problem: "Factor $2x^2+7x+3$.",
              steps: [
                { text: "Multiply $a$ and $c$: $a=2$, $c=3$. The AC number is $6$. We need two numbers with product $6$ and sum $7$.", math: "ac=2\\cdot3=6" },
                { text: "Try pairs that multiply to $6$: $1,6$ has sum $7$. That works.", math: "1\\cdot6=6,\\quad 1+6=7" },
                { text: "Split the middle term $7x$ into $6x+x$. The expression has the same value, since $6x+x=7x$.", math: "2x^2+6x+x+3" },
                { text: "Group the first two terms and the last two terms. Factor the GCF out of each group: $2x$ from the first, and $1$ from the second.", math: "2x(x+3)+1(x+3)" },
                { text: "Both groups now contain the bracket $(x+3)$. Pull it out as a common factor.", math: "(2x+1)(x+3)" },
                { text: "Check: $2x\\cdot x=2x^2$, $2x\\cdot3=6x$, $1\\cdot x=x$, $1\\cdot3=3$. Add $6x+x=7x$.", math: "2x^2+6x+x+3=2x^2+7x+3" },
              ],
              answer: "$(2x+1)(x+3)$.",
            },
          ],
        },
      ],
    },
    {
      id: "special-patterns",
      title: "Special patterns: squares",
      blocks: [
        {
          type: "text",
          text: "Some expressions have shapes you can recognize at a glance. A **bracket** (also called parentheses) groups terms together, and a bracket touching another bracket or a number means multiply. A **perfect square** is a number or expression that is something multiplied by itself, such as $25=5\\cdot5$ or $9x^2=(3x)(3x)$. Recognizing these shapes saves a lot of searching.",
        },
      ],
      subsections: [
        {
          id: "diff-squares",
          title: "Difference of squares",
          blocks: [
            {
              type: "text",
              text: "Multiply $(a-b)(a+b)$. You get $a^2+ab-ab-b^2$. The two middle terms are opposites, so they cancel and leave $a^2-b^2$. A **difference** is the answer to a subtraction, so $a^2-b^2$ is a difference of two squares.",
            },
            {
              type: "equation",
              name: "Difference of squares",
              latex: "a^2-b^2=(a-b)(a+b)",
              inWords: "A square minus a square equals the difference of the two roots times the sum of the two roots.",
              symbols: [
                { symbol: "a", meaning: "The square root of the first term. It can be a number, a letter or both, such as $3x$." },
                { symbol: "b", meaning: "The square root of the second term." },
                { symbol: "a^2-b^2", meaning: "Two perfect squares with a **minus** sign between them." },
                { symbol: "(a-b)(a+b)", meaning: "Two brackets that are the same except for the sign in the middle." },
              ],
              use: "Use it on a binomial with a minus sign where both terms are perfect squares. A **sum** of squares, $a^2+b^2$, does not factor into brackets with ordinary numbers (the numbers on the number line, called **real numbers**).",
              example: "$x^2-25$: $x^2=x\\cdot x$ and $25=5\\cdot5$, so $a=x$ and $b=5$. Then $x^2-25=(x-5)(x+5)$.",
            },
            {
              type: "example",
              title: "Easy to medium: factor $49x^2-25$",
              problem: "Factor $49x^2-25$.",
              steps: [
                { text: "Check that both terms are perfect squares with a minus between them. $49x^2=(7x)(7x)$ and $25=5\\cdot5$.", math: "49x^2-25=(7x)^2-5^2" },
                { text: "So $a=7x$ and $b=5$. Write one bracket with a minus and one with a plus.", math: "(7x-5)(7x+5)" },
                { text: "Check: $7x\\cdot7x=49x^2$, $7x\\cdot5=35x$, $-5\\cdot7x=-35x$, $-5\\cdot5=-25$. The middle terms cancel.", math: "49x^2+35x-35x-25=49x^2-25" },
              ],
              answer: "$(7x-5)(7x+5)$.",
            },
          ],
        },
        {
          id: "perfect-square-trinomials",
          title: "Perfect-square trinomials",
          blocks: [
            {
              type: "text",
              text: "Multiply $(a+b)(a+b)$, which is $(a+b)^2$. You get $a^2+ab+ab+b^2=a^2+2ab+b^2$. The middle term is **twice the product** of the two roots.",
            },
            {
              type: "equation",
              name: "Perfect-square trinomials",
              latex: "a^2+2ab+b^2=(a+b)^2\\qquad a^2-2ab+b^2=(a-b)^2",
              inWords: "A square, plus or minus twice the product of the roots, plus a square, equals the square of the sum or of the difference of the roots.",
              symbols: [
                { symbol: "a", meaning: "The square root of the first term." },
                { symbol: "b", meaning: "The square root of the last term." },
                { symbol: "2ab", meaning: "Twice the product of $a$ and $b$. This must equal the middle term (ignoring its sign)." },
                { symbol: "(a+b)^2", meaning: "The bracket $(a+b)$ multiplied by itself. The sign in the bracket matches the sign of the middle term." },
              ],
              use: "Use it when the first and last terms are perfect squares and the middle term is exactly $2ab$. Test the middle term every time. If it does not match, use the ordinary trinomial methods.",
              example: "$x^2+10x+25$: $a=x$, $b=5$, and $2ab=2\\cdot x\\cdot5=10x$, which matches. So $x^2+10x+25=(x+5)^2$.",
            },
            {
              type: "example",
              title: "Medium: factor $4x^2-12x+9$",
              problem: "Factor $4x^2-12x+9$.",
              steps: [
                { text: "Check the end terms. $4x^2=(2x)^2$ and $9=3^2$, so $a=2x$ and $b=3$.", math: "4x^2=(2x)^2,\\quad 9=3^2" },
                { text: "Test the middle term. Twice the product of the roots is $2\\cdot2x\\cdot3=12x$. The middle term is $-12x$, the same size with a minus sign, so use the minus form.", math: "2ab=2(2x)(3)=12x" },
                { text: "Write the square of the difference.", math: "(2x-3)^2" },
                { text: "Check by multiplying $(2x-3)(2x-3)$: $4x^2-6x-6x+9$.", math: "4x^2-12x+9" },
              ],
              answer: "$(2x-3)^2$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Both patterns come straight from the multiplication rule. In $(a-b)(a+b)$ the middle terms $-ab$ and $+ab$ cancel, which leaves a binomial with no middle. In $(a+b)^2$ the two middle terms are equal, so they add to $2ab$. Factoring reads those multiplications backward.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "$(a+b)^2$ is **not** $a^2+b^2$. The square of a sum has the extra middle term $2ab$. For $a=1$, $b=2$: $(1+2)^2=9$, but $1^2+2^2=5$.",
            },
          ],
        },
      ],
    },
    {
      id: "cubes",
      title: "Special patterns: cubes",
      blocks: [
        {
          type: "text",
          text: "A **perfect cube** is a number or expression that is something multiplied by itself three times. The first few are $1,8,27,64,125$ (from $1^3,2^3,3^3,4^3,5^3$), and $x^3$, $8x^3=(2x)^3$.",
        },
      ],
      subsections: [
        {
          id: "sum-diff-cubes",
          title: "Sum and difference of cubes",
          blocks: [
            {
              type: "equation",
              name: "Sum of cubes",
              latex: "a^3+b^3=(a+b)(a^2-ab+b^2)",
              inWords: "A cube plus a cube equals the sum of the roots times: first root squared, minus the product of the roots, plus second root squared.",
              symbols: [
                { symbol: "a", meaning: "The cube root of the first term." },
                { symbol: "b", meaning: "The cube root of the second term." },
                { symbol: "(a+b)", meaning: "The short bracket. Its sign matches the sign in the original." },
                { symbol: "(a^2-ab+b^2)", meaning: "The long bracket. Its middle sign is the **opposite** of the original sign. The trinomial inside does not factor further." },
              ],
              use: "Use it on a binomial with a plus sign where both terms are perfect cubes.",
              example: "$x^3+8$: $a=x$, $b=2$ (since $2^3=8$). So $x^3+8=(x+2)(x^2-2x+4)$.",
            },
            {
              type: "equation",
              name: "Difference of cubes",
              latex: "a^3-b^3=(a-b)(a^2+ab+b^2)",
              inWords: "A cube minus a cube equals the difference of the roots times: first root squared, plus the product of the roots, plus second root squared.",
              symbols: [
                { symbol: "a", meaning: "The cube root of the first term." },
                { symbol: "b", meaning: "The cube root of the second term." },
                { symbol: "(a-b)", meaning: "The short bracket. Its sign matches the sign in the original." },
                { symbol: "(a^2+ab+b^2)", meaning: "The long bracket. All signs are plus. It does not factor further." },
              ],
              use: "Use it on a binomial with a minus sign where both terms are perfect cubes.",
              example: "$x^3-27$: $a=x$, $b=3$. So $x^3-27=(x-3)(x^2+3x+9)$.",
            },
            {
              type: "text",
              text: "A memory aid for the signs is **SOAP**: the first bracket has the **S**ame sign as the original, the long bracket's middle sign is the **O**pposite, and its last sign is **A**lways **P**ositive.",
            },
            {
              type: "example",
              title: "Medium to hard: factor $8x^3+1$",
              problem: "Factor $8x^3+1$.",
              steps: [
                { text: "Check that both terms are perfect cubes with a plus between them. $8x^3=(2x)^3$ because $2\\cdot2\\cdot2=8$. And $1=1^3$.", math: "8x^3+1=(2x)^3+1^3" },
                { text: "So $a=2x$ and $b=1$. The short bracket is $(a+b)$.", math: "(2x+1)" },
                { text: "Build the long bracket $a^2-ab+b^2$: $a^2=(2x)^2=4x^2$, $ab=2x\\cdot1=2x$, $b^2=1$.", math: "(4x^2-2x+1)" },
                { text: "Check: multiply $(2x+1)(4x^2-2x+1)$. $2x\\cdot4x^2=8x^3$, $2x\\cdot(-2x)=-4x^2$, $2x\\cdot1=2x$, $1\\cdot4x^2=4x^2$, $1\\cdot(-2x)=-2x$, $1\\cdot1=1$. The $x^2$ terms and the $x$ terms cancel.", math: "8x^3-4x^2+2x+4x^2-2x+1=8x^3+1" },
              ],
              answer: "$(2x+1)(4x^2-2x+1)$.",
            },
          ],
        },
      ],
    },
    {
      id: "grouping",
      title: "Factoring by grouping",
      blocks: [
        {
          type: "text",
          text: "When an expression has four terms, split it into two pairs. Factor the GCF out of each pair. If the brackets that are left over match, they become a new common factor. You already used this in the AC method.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Take out any GCF of all four terms first.",
            "Group the first two terms and the last two terms.",
            "Factor the GCF out of each group. If the third term is negative, take out a negative number so the brackets match.",
            "If the two brackets are identical, pull that bracket out as a common factor.",
            "Factor anything that can still be factored, such as a difference of squares.",
          ],
        },
        {
          type: "example",
          title: "Hard: factor $x^3+2x^2-9x-18$ completely",
          problem: "Factor $x^3+2x^2-9x-18$ as far as possible.",
          steps: [
            { text: "There are four terms and no number divides all of them (the coefficients are $1,2,-9,-18$), so group the first two and the last two.", math: "(x^3+2x^2)+(-9x-18)" },
            { text: "Factor the GCF from each group. The first group has GCF $x^2$. The second group has GCF $-9$. Using $-9$ makes the bracket match.", math: "x^2(x+2)-9(x+2)" },
            { text: "Both groups contain $(x+2)$. Pull it out. What remains is $x^2$ from the first group and $-9$ from the second.", math: "(x+2)(x^2-9)" },
            { text: "Look again. $x^2-9$ is a difference of squares, since $9=3^2$. Factor it with $(a-b)(a+b)$.", math: "(x+2)(x-3)(x+3)" },
            { text: "Check part of it: $(x-3)(x+3)=x^2-9$, and $(x+2)(x^2-9)=x^3-9x+2x^2-18$, which is the original after reordering.", math: "x^3+2x^2-9x-18" },
          ],
          answer: "$(x+2)(x-3)(x+3)$.",
        },
      ],
    },
    {
      id: "method",
      title: "The full method, in order",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Take out the GCF** (include a negative if it makes the first term positive).",
            "**Count the terms.** Two terms: try difference of squares, sum of cubes or difference of cubes. Three terms: try a perfect-square trinomial, then $x^2+bx+c$ or the AC method. Four terms: try grouping.",
            "**Look again.** After each step, check whether any factor can be factored more. Stop when every piece is prime.",
            "**Check** by multiplying back out.",
          ],
        },
        {
          type: "table",
          headers: ["Pattern", "Number of terms", "Factored form", "Example"],
          rows: [
            ["GCF", "any", "$a(b+c)$", "$6x+9=3(2x+3)$"],
            ["$x^2+bx+c$", "3", "$(x+p)(x+q)$, $pq=c$, $p+q=b$", "$x^2+7x+12=(x+3)(x+4)$"],
            ["$ax^2+bx+c$", "3", "split the middle term, then group", "$2x^2+7x+3=(2x+1)(x+3)$"],
            ["Difference of squares", "2", "$(a-b)(a+b)$", "$x^2-25=(x-5)(x+5)$"],
            ["Perfect-square trinomial", "3", "$(a\\pm b)^2$", "$x^2+10x+25=(x+5)^2$"],
            ["Sum of cubes", "2", "$(a+b)(a^2-ab+b^2)$", "$x^3+8=(x+2)(x^2-2x+4)$"],
            ["Difference of cubes", "2", "$(a-b)(a^2+ab+b^2)$", "$x^3-27=(x-3)(x^2+3x+9)$"],
            ["Grouping", "4", "factor each pair, then the shared bracket", "$x^3+2x^2-9x-18$ (see above)"],
          ],
        },
      ],
    },
    {
      id: "zero-product",
      title: "Using factors to solve equations",
      blocks: [
        {
          type: "text",
          text: "Here is the payoff. An **equation** says two expressions are equal. To **solve** it means to find the values of $x$ that make it true. When one side is a product and the other side is $0$, you can solve it one piece at a time.",
        },
        {
          type: "equation",
          name: "Zero product property",
          latex: "A\\cdot B=0\\ \\Longrightarrow\\ A=0\\ \\text{ or }\\ B=0",
          inWords: "If two things multiply to give zero, then at least one of them must be zero.",
          symbols: [
            { symbol: "A, B", meaning: "Any two numbers or expressions, such as $(x+3)$ and $(x-4)$." },
            { symbol: "\\cdot", meaning: "Multiply." },
            { symbol: "=0", meaning: "The product equals zero. This only works for zero, not for any other number." },
            { symbol: "\\Longrightarrow", meaning: "An arrow that reads \"means that\" or \"so\"." },
            { symbol: "\\text{or}", meaning: "At least one of the two statements is true. Both can be true." },
          ],
          use: "Use it after you have moved every term to one side so that the other side is exactly $0$, and factored the side that is not zero.",
          example: "$(x+3)(x-4)=0$. Either $x+3=0$, which gives $x=-3$, or $x-4=0$, which gives $x=4$. Check $x=4$: $(4+3)(4-4)=7\\cdot0=0$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why only zero? Any non-zero number times a non-zero number is non-zero. So the only way a product can come out zero is if one factor already is zero. For a product equal to $12$, nothing like this holds: $3\\cdot4=12$ and $2\\cdot6=12$ are both possible.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Move everything to one side so the other side is $0$.",
            "Factor the side that is not zero.",
            "Set each factor equal to $0$ and solve each small equation.",
            "Check each answer in the original equation.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not solve $x^2+5x=6$ by factoring the left side as $x(x+5)=6$ and setting $x=6$ and $x+5=6$. That is wrong, because the right side is not $0$. First rewrite it as $x^2+5x-6=0$, then factor: $(x+6)(x-1)=0$, so $x=-6$ or $x=1$.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: GCF and then a pattern",
          problem: "Factor $3x^2-27$ completely.",
          steps: [
            { text: "Look for a GCF first. Both $3$ and $27$ are divisible by $3$. $x^2$ and the constant share no letter, so the GCF is $3$.", math: "3x^2-27=3(x^2-9)" },
            { text: "Look at what is in the brackets. $x^2-9$ has two terms, a minus sign, and two perfect squares ($x^2$ and $3^2$). Use the difference of squares.", math: "x^2-9=(x-3)(x+3)" },
            { text: "Put the GCF back in front.", math: "3(x-3)(x+3)" },
            { text: "Check: $(x-3)(x+3)=x^2-9$, and $3(x^2-9)=3x^2-27$.", math: "3x^2-27" },
          ],
          answer: "$3(x-3)(x+3)$.",
        },
        {
          type: "example",
          title: "Medium: factor $3x^2-10x-8$",
          problem: "Factor $3x^2-10x-8$.",
          steps: [
            { text: "No common factor, so use the AC method. $a=3$, $b=-10$, $c=-8$. Multiply $a$ and $c$.", math: "ac=3\\cdot(-8)=-24" },
            { text: "Find two numbers with product $-24$ and sum $-10$. Since the product is negative, they have different signs, and the larger one is negative. Try $-12$ and $2$: product $-24$, sum $-10$.", math: "(-12)\\cdot2=-24,\\quad -12+2=-10" },
            { text: "Split the middle term $-10x$ into $-12x+2x$.", math: "3x^2-12x+2x-8" },
            { text: "Group in pairs and take out each GCF: $3x$ from the first pair, $2$ from the second.", math: "3x(x-4)+2(x-4)" },
            { text: "Pull out the shared bracket $(x-4)$.", math: "(3x+2)(x-4)" },
            { text: "Check: $3x\\cdot x=3x^2$, $3x\\cdot(-4)=-12x$, $2\\cdot x=2x$, $2\\cdot(-4)=-8$. Then $-12x+2x=-10x$.", math: "3x^2-10x-8" },
          ],
          answer: "$(3x+2)(x-4)$.",
        },
        {
          type: "example",
          title: "Medium to hard: solve $2x^2+x-15=0$",
          problem: "Solve $2x^2+x-15=0$ by factoring.",
          steps: [
            { text: "One side is already $0$, so factor the other side. The AC number is $2\\cdot(-15)=-30$ and $b=1$. We need two numbers with product $-30$ and sum $1$: that is $6$ and $-5$.", math: "6\\cdot(-5)=-30,\\quad 6+(-5)=1" },
            { text: "Split the middle term $x$ into $6x-5x$.", math: "2x^2+6x-5x-15=0" },
            { text: "Group and factor each pair: $2x$ from the first, $-5$ from the second.", math: "2x(x+3)-5(x+3)=0" },
            { text: "Pull out the shared bracket.", math: "(2x-5)(x+3)=0" },
            { text: "Use the zero product property. Set each factor to $0$.", math: "2x-5=0\\ \\text{ or }\\ x+3=0" },
            { text: "Solve each. For the first, add $5$ to both sides to get $2x=5$, then divide both sides by $2$. The second needs subtracting $3$.", math: "x=\\dfrac52\\ \\text{ or }\\ x=-3" },
            { text: "Check $x=\\tfrac52$: $2\\cdot\\tfrac{25}{4}+\\tfrac52-15=\\tfrac{25}{2}+\\tfrac52-15=15-15=0$. Check $x=-3$: $2\\cdot9-3-15=18-3-15=0$.", math: "0=0\\ \\checkmark" },
          ],
          answer: "$x=\\dfrac52$ or $x=-3$.",
        },
        {
          type: "example",
          title: "Hard: solve a cubic equation",
          problem: "Solve $x^3+2x^2-9x-18=0$.",
          steps: [
            { text: "The right side is $0$. The left side was factored in the grouping section.", math: "(x+2)(x-3)(x+3)=0" },
            { text: "The zero product property works for any number of factors. At least one factor must be $0$.", math: "x+2=0\\ \\text{ or }\\ x-3=0\\ \\text{ or }\\ x+3=0" },
            { text: "Solve each small equation by undoing the addition or subtraction.", math: "x=-2,\\quad x=3,\\quad x=-3" },
            { text: "Check $x=3$ in the original: $27+18-27-18=0$.", math: "3^3+2\\cdot3^2-9\\cdot3-18=27+18-27-18=0" },
          ],
          answer: "$x=-2$, $x=3$ or $x=-3$.",
        },
        {
          type: "try",
          prompt: "Factor $20x^3-15x^2$.",
          hint: "The number part of the GCF is 5. The smallest power of $x$ is $x^2$.",
          answer: "The GCF is $5x^2$. $20x^3\\div5x^2=4x$ and $15x^2\\div5x^2=3$. So $20x^3-15x^2=5x^2(4x-3)$.",
        },
        {
          type: "try",
          prompt: "Factor $x^2-3x-10$.",
          hint: "Find two numbers that multiply to $-10$ and add to $-3$.",
          answer: "$-5\\cdot2=-10$ and $-5+2=-3$. So $x^2-3x-10=(x-5)(x+2)$. Check: $x^2+2x-5x-10=x^2-3x-10$.",
        },
        {
          type: "try",
          prompt: "Factor $2x^2+5x+3$ using the AC method.",
          hint: "$ac=6$. Find two numbers that multiply to 6 and add to 5.",
          answer: "$ac=6$, and $2\\cdot3=6$, $2+3=5$. Split: $2x^2+2x+3x+3=2x(x+1)+3(x+1)=(2x+3)(x+1)$.",
        },
        {
          type: "try",
          prompt: "Factor $x^3-27$ and $16x^2-81$.",
          hint: "The first is a difference of cubes ($27=3^3$). The second is a difference of squares ($16x^2=(4x)^2$, $81=9^2$).",
          answer: "$x^3-27=(x-3)(x^2+3x+9)$. $16x^2-81=(4x-9)(4x+9)$.",
        },
        {
          type: "try",
          prompt: "Solve $x^2-5x+6=0$ by factoring.",
          hint: "Find two numbers that multiply to $6$ and add to $-5$. Then set each factor to $0$.",
          answer: "$-2\\cdot(-3)=6$ and $-2+(-3)=-5$, so $(x-2)(x-3)=0$. Then $x=2$ or $x=3$. Check $x=2$: $4-10+6=0$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Correct"],
          rows: [
            ["Stopping after taking out a GCF when more can be factored", "Factoring is only finished when every piece is prime.", "$3x^2-27=3(x^2-9)=3(x-3)(x+3)$"],
            ["Forgetting the $1$ when a whole term is the GCF", "Dividing a term by itself leaves $1$, not nothing.", "$4x^2+4x=4x(x+1)$"],
            ["$x^2+9=(x+3)(x+3)$ or $(x+3)(x-3)$", "$(x+3)^2=x^2+6x+9$ and $(x+3)(x-3)=x^2-9$. A sum of squares does not factor.", "$x^2+9$ is prime"],
            ["$x^2-5x+6=(x+2)(x+3)$", "Signs matter. The numbers must multiply to $+6$ and add to $-5$.", "$(x-2)(x-3)$"],
            ["$a^3+b^3=(a+b)^3$", "$(a+b)^3$ has extra terms. The cube formula has a trinomial factor.", "$a^3+b^3=(a+b)(a^2-ab+b^2)$"],
            ["Solving $(x+1)(x+2)=6$ with $x+1=6$ and $x+2=6$", "The zero product property needs the product to equal $0$.", "Expand to $x^2+3x+2=6$, subtract 6 to get $x^2+3x-4=0$, factor $(x+4)(x-1)=0$, so $x=-4$ or $x=1$."],
            ["Dropping the GCF in the middle of a problem", "The GCF is a factor of the whole answer.", "$2x^2-8=2(x-2)(x+2)$, keep the $2$"],
            ["Setting a factor equal to zero but moving the number wrongly: $x+3=0\\Rightarrow x=3$", "Subtract $3$ from both sides.", "$x=-3$"],
          ],
        },
      ],
    },
    {
      id: "in-math-3",
      title: "Where this shows up in Math 3",
      blocks: [
        {
          type: "list",
          items: [
            "**Quadratic equations and functions:** you solve $ax^2+bx+c=0$ by factoring when the numbers work out, and read the zeros of $f(x)=ax^2+bx+c$ from the factored form. The next foundations page, quadratics, builds on this.",
            "**Complex numbers:** a factor like $x^2+4$ does not factor into brackets with real numbers, and $x^2+4=0$ leads to the imaginary number $i$. Knowing that a sum of squares is prime tells you when to expect it.",
            "**Polynomial functions:** factoring a cubic like $x^3+2x^2-9x-18$ gives its **zeros** (where the graph crosses the $x$-axis) and its shape.",
            "**Rational expressions:** you cancel common factors from the top and bottom of a fraction, but only after you have factored both.",
            "**Exponential and log equations:** some equations, such as $2^{2x}-5\\cdot2^x+6=0$, become ordinary quadratics after you rename $2^x$ as one letter, and are then solved by factoring.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Factoring", "Write an expression as a product. It is multiplying backward. Always check by multiplying out.", "$x^2+5x+6=(x+2)(x+3)$"],
      ["GCF", "Take out the biggest number and the smallest power of each letter that every term shares: $ab+ac=a(b+c)$.", "$12x^3+18x^2=6x^2(2x+3)$"],
      ["Trinomial with $a=1$", "Find $p,q$ with $pq=c$ and $p+q=b$. Then $(x+p)(x+q)$.", "$x^2-x-12=(x+3)(x-4)$"],
      ["Trinomial with $a\\neq1$ (AC method)", "Find $m,n$ with $mn=ac$ and $m+n=b$. Split the middle term and group.", "$2x^2+7x+3=(2x+1)(x+3)$"],
      ["Difference of squares", "$a^2-b^2=(a-b)(a+b)$. A sum of squares is prime.", "$49x^2-25=(7x-5)(7x+5)$"],
      ["Perfect-square trinomial", "$a^2\\pm2ab+b^2=(a\\pm b)^2$. Test that the middle term is $2ab$.", "$4x^2-12x+9=(2x-3)^2$"],
      ["Sum and difference of cubes", "$a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)$. Signs: same, opposite, always positive.", "$8x^3+1=(2x+1)(4x^2-2x+1)$"],
      ["Grouping", "Four terms: factor each pair, then pull out the shared bracket.", "$x^3+2x^2-9x-18=(x+2)(x-3)(x+3)$"],
      ["Zero product property", "If $A\\cdot B=0$ then $A=0$ or $B=0$. The right side must be $0$.", "$(2x-5)(x+3)=0$ gives $x=\\tfrac52$ or $x=-3$"],
    ],
    caption: "Order of attack: GCF first, then count the terms, then look again for more factoring, then check.",
  },
  practice: ["f.factoring-basics.gcf", "f.factoring-basics.trinomial", "f.factoring-basics.solve-by-factoring"],
};
