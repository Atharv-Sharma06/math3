import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-polynomials",
  unitId: "f",
  title: "Polynomials: Words and Operations",
  subtitle: "The names for expressions built from powers of x, and how to add, subtract and multiply them.",
  bigIdea:
    "A **polynomial** is a sum of terms, where each term is a number times a variable raised to a whole-number power. Once you know the names (term, degree, coefficient) you can add, subtract and multiply polynomials by following a few fixed steps. Math 3 Unit 2 is built on this, and so are factoring, quadratics and every graph of a polynomial function.",
  before: ["f-exponents-roots"],
  videos: [
    {
      youtubeId: "ZvL9aDGNHqA",
      title: "Polynomials - Adding, Subtracting, Multiplying and Dividing Algebraic Expressions",
      seconds: 1073,
      why: "A video on adding, subtracting, multiplying and dividing polynomials. It goes with the sections **Adding and subtracting polynomials** and **Multiplying polynomials**. Division is not part of these notes.",
    },
    {
      youtubeId: "Rxx4HepHI_E",
      title: "Polynomials - Classifying Monomials, Binomials & Trinomials - Degree & Leading Coefficient",
      seconds: 673,
      why: "A video on naming polynomials by number of terms, degree and leading coefficient. It goes with the section **The words you need**.",
    },
    {
      youtubeId: "nyk3UGwCAms",
      title: "Foil Method Algebra, Binomials, Trinomials, Polynomials, Multiplication With Exponents",
      seconds: 1089,
      why: "A video on the FOIL method and on multiplying binomials and trinomials with exponents. It goes with the section **Multiplying polynomials**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a polynomial is and why you care",
      blocks: [
        {
          type: "text",
          text: "Suppose a square garden has side length $x$ feet. You make it bigger by adding a 3-foot strip on one side and a 5-foot strip on the other side. The new garden is a rectangle that is $x+3$ feet by $x+5$ feet. Its area is not one number, because it depends on $x$. When you multiply it out you get $x^2+8x+15$, an expression with several pieces added together. That kind of expression is a polynomial. This page teaches you to name, add, subtract and multiply expressions like it.",
        },
        {
          type: "list",
          items: [
            "A **polynomial** is a sum of pieces. Each piece is a number times a variable to a whole-number power.",
            "Polynomials describe areas, volumes, paths of thrown objects and profit. Graphs of polynomials are the smooth curves you meet in Math 3.",
            "You can **add**, **subtract** and **multiply** polynomials. The result is always another polynomial.",
          ],
        },
        {
          type: "text",
          text: "You need the exponent rules from the Exponents and Roots notes. An **exponent** is the small raised number that says how many times to multiply: $x^3=x\\cdot x\\cdot x$. The **base** is the thing being multiplied, here $x$. The rule you need most is the product rule: $x^2\\cdot x^3=x^5$. When you multiply powers of the same base, you add the exponents. (Reason: $x^2\\cdot x^3=(x\\cdot x)(x\\cdot x\\cdot x)$ has five $x$'s.)",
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
          meaning: "A letter, such as $x$, that stands for a number that can change or is not known yet.",
          example: "In $3x+2$, if $x=4$ then the value is $3\\cdot4+2=14$.",
        },
        {
          type: "term",
          term: "Term",
          meaning: "One piece of an expression. Terms are separated by plus signs or minus signs. A minus sign belongs to the term that comes right after it.",
          example: "$4x^3-5x+7$ has three terms: $4x^3$, $-5x$ and $7$.",
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: "The number multiplied by the variable part of a term. If no number is written, the coefficient is $1$. If only a minus sign is written, it is $-1$.",
          example: "In $-5x$ the coefficient is $-5$. In $x^2$ the coefficient is $1$.",
        },
        {
          type: "term",
          term: "Constant term",
          meaning: "A term with no variable. It is a plain number, and its value never changes.",
          example: "In $4x^3-5x+7$ the constant term is $7$.",
        },
        {
          type: "term",
          term: "Degree of a term",
          meaning: "The exponent on the variable in that term. A constant has degree $0$, because $7=7x^0$ and $x^0=1$.",
          example: "$4x^3$ has degree $3$. $-5x$ has degree $1$ (since $x=x^1$). $7$ has degree $0$.",
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: "A sum of terms, each a number times a variable to a whole-number power ($0,1,2,3,\\dots$). No variable is in a denominator, under a root sign or in an exponent.",
          example: "$2x^2-3x+1$ is a polynomial. $\\dfrac{1}{x}$, $\\sqrt{x}$ and $2^x$ are not.",
        },
        {
          type: "term",
          term: "Degree of a polynomial",
          meaning: "The largest degree among its terms. You do **not** add the degrees together.",
          example: "$4x^3-5x+7$ has terms of degree $3$, $1$ and $0$. The largest is $3$, so the polynomial has degree $3$.",
        },
        {
          type: "term",
          term: "Standard form",
          meaning: "The terms are written from the highest degree to the lowest.",
          example: "$7-5x+4x^3$ in standard form is $4x^3-5x+7$.",
        },
        {
          type: "term",
          term: "Leading term and leading coefficient",
          meaning: "In standard form, the first term is the **leading term**. Its coefficient is the **leading coefficient**.",
          example: "In $4x^3-5x+7$ the leading term is $4x^3$ and the leading coefficient is $4$.",
        },
        {
          type: "term",
          term: "Like terms",
          meaning: "Terms that have exactly the same variable part: the same letter with the same exponent. Only like terms can be combined.",
          example: "$3x^2$ and $-8x^2$ are like terms. $3x^2$ and $3x$ are not, because the exponents differ.",
        },
        {
          type: "equation",
          name: "General polynomial in standard form",
          latex: "a_n x^n + a_{n-1}x^{n-1} + \\cdots + a_1 x + a_0",
          inWords: "A polynomial is a sum of terms: a number times x to the n, plus a number times x to one less, and so on down to a plain number at the end.",
          symbols: [
            { symbol: "x", meaning: "The variable." },
            { symbol: "n", meaning: "The degree of the polynomial: the largest exponent. It is a whole number $0,1,2,\\dots$." },
            { symbol: "a_n", meaning: "The leading coefficient, the number in front of $x^n$. The small raised-down $n$ is a **subscript**. It is a label that tells you which coefficient it is, not a power. It must not be $0$." },
            { symbol: "a_{n-1},\\ a_1",  meaning: "The other coefficients. The subscript matches the exponent: $a_1$ is the number in front of $x^1$." },
            { symbol: "a_0", meaning: "The constant term, the number with no variable." },
            { symbol: "\\cdots", meaning: "Three dots mean \"keep going in the same pattern\"." },
          ],
          use: "Use it to see the pattern behind any polynomial. Each exponent is a whole number, and they go down one step at a time.",
          example: "For $4x^3-5x+7$: $n=3$, $a_3=4$, $a_2=0$ (there is no $x^2$ term), $a_1=-5$ and $a_0=7$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "The degree of a polynomial is the **largest** term degree, not the sum. $x^2+x^3$ has degree $3$, not $5$. (The degree of a single term with two letters, such as $x^2y$, is the sum of the exponents $2+1=3$, but you only need one letter in this unit.)",
        },
      ],
      subsections: [
        {
          id: "naming",
          title: "Naming polynomials",
          blocks: [
            {
              type: "text",
              text: "A polynomial has two names. One counts the **terms**. The other comes from the **degree**. You can say either or both, such as \"a cubic trinomial\".",
            },
            {
              type: "table",
              headers: ["Number of terms", "Name", "Example"],
              rows: [
                ["1", "monomial", "$5x^2$"],
                ["2", "binomial", "$x-9$"],
                ["3", "trinomial", "$2x^2-3x+1$"],
                ["4 or more", "polynomial (4 terms, 5 terms, ...)", "$x^3+x^2+x+1$"],
              ],
              caption: "The prefixes mono-, bi- and tri- mean one, two and three.",
            },
            {
              type: "table",
              headers: ["Degree", "Name", "Example"],
              rows: [
                ["0", "constant", "$7$"],
                ["1", "linear", "$3x+2$"],
                ["2", "quadratic", "$x^2-4$"],
                ["3", "cubic", "$4x^3-5x+7$"],
                ["4", "quartic", "$x^4-1$"],
                ["5", "quintic", "$x^5+2x$"],
              ],
              caption: "Past degree 5 people say \"6th degree\", \"7th degree\", and so on.",
            },
            {
              type: "example",
              title: "Name and describe $7-5x+4x^3$",
              problem: "Put $7-5x+4x^3$ in standard form. Then give its degree, leading coefficient, constant term and its names.",
              steps: [
                { text: "Find the degree of each term. $7$ has degree $0$, $-5x$ has degree $1$ and $4x^3$ has degree $3$.", math: "0,\\ 1,\\ 3" },
                { text: "Write the terms from the highest degree to the lowest. This is standard form. Keep each term's sign with it.", math: "4x^3-5x+7" },
                { text: "The polynomial's degree is the largest term degree. The leading coefficient is the number on the first term. The constant term is the term with no variable.", math: "\\text{degree }3,\\ \\text{leading coefficient }4,\\ \\text{constant }7" },
                { text: "Count the terms: there are $3$, so it is a trinomial. Degree $3$ is called cubic.", math: "\\text{cubic trinomial}" },
              ],
              answer: "Standard form $4x^3-5x+7$. It is a cubic trinomial with leading coefficient $4$ and constant term $7$.",
            },
            {
              type: "try",
              prompt: "Write $2x-9x^2+5$ in standard form. State the degree, the leading coefficient and the two names.",
              hint: "The term with $x^2$ has the highest degree, so it goes first. Keep its minus sign.",
              answer: "Standard form is $-9x^2+2x+5$. The degree is $2$ (quadratic), the leading coefficient is $-9$, and there are $3$ terms (trinomial). It is a quadratic trinomial.",
            },
          ],
        },
      ],
    },
    {
      id: "like-terms",
      title: "Combining like terms",
      blocks: [
        {
          type: "text",
          text: "Three apples plus five apples is eight apples. The same idea works with letters: $3x+5x=8x$. You count how many of the same thing you have. But three apples plus five oranges is not eight of anything, and $3x+5x^2$ cannot be combined either.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Expression", "Like terms?", "Result"],
              rows: [
                ["$3x+5x$", "yes, both $x$", "$8x$"],
                ["$7x^2-2x^2$", "yes, both $x^2$", "$5x^2$"],
                ["$3x+5x^2$", "no, $x$ and $x^2$ differ", "cannot combine"],
                ["$4x+9$", "no, one has a variable", "cannot combine"],
              ],
            },
            caption: "Two terms can be combined only when their letter parts match exactly. Then you add the coefficients and keep the letter part.",
          },
        },
        {
          type: "equation",
          name: "Combining like terms",
          latex: "a x^n + b x^n = (a+b)\\,x^n",
          inWords: "When two terms have the same variable part, add their coefficients and keep the variable part the same.",
          symbols: [
            { symbol: "a", meaning: "The coefficient of the first term." },
            { symbol: "b", meaning: "The coefficient of the second term." },
            { symbol: "x^n", meaning: "The shared variable part: the same letter and the same exponent in both terms." },
            { symbol: "(a+b)", meaning: "The new coefficient: the two old coefficients added, with their signs." },
          ],
          use: "Use it to shorten any expression that has two or more like terms. The exponent stays the same. Only the coefficients are added.",
          example: "$7x^2-2x^2=(7-2)x^2=5x^2$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "This works because $3x$ means three $x$'s and $5x$ means five $x$'s, so together you have $3+5=8$ of them: $3x+5x=(3+5)x$. (This is the distributive property, taught in the multiplying section, read backward.) Each $x$ is the same \"unit\", so you count how many units you have. That is also why the exponent does not change: adding $3x^2$ and $5x^2$ gives $8x^2$, not $8x^4$.",
        },
        {
          type: "try",
          prompt: "Combine like terms: $6x^2+4x-x^2+9x-3$.",
          hint: "Group the $x^2$ terms, the $x$ terms and the constants. Remember that $-x^2$ has coefficient $-1$.",
          answer: "$x^2$ terms: $6-1=5$, so $5x^2$. $x$ terms: $4+9=13$, so $13x$. Constant: $-3$. The answer is $5x^2+13x-3$.",
        },
      ],
    },
    {
      id: "add-subtract",
      title: "Adding and subtracting polynomials",
      blocks: [
        {
          type: "text",
          text: "To add polynomials, drop the parentheses and combine like terms. To subtract, you must first deal with the minus sign in front of the second set of parentheses. That minus sign is attached to **every** term inside.",
        },
        {
          type: "equation",
          name: "Subtracting a polynomial",
          latex: "A - (B + C) = A - B - C",
          inWords: "A minus sign in front of parentheses flips the sign of every term inside.",
          symbols: [
            { symbol: "A", meaning: "Everything before the minus sign. It can be any expression." },
            { symbol: "B,\\ C", meaning: "Two terms inside the parentheses. There can be any number of terms." },
            { symbol: "-", meaning: "The minus sign in front of the parentheses. It means \"multiply by $-1$\", and $-1\\cdot B=-B$." },
          ],
          use: "Use it every time you subtract a polynomial. Change the sign of each term in the second polynomial, then combine like terms.",
          example: "$5-(2+3)=5-2-3=0$. Check: $5-5=0$. If you flip only the first term, you get $5-2+3=6$, which is wrong.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Write both polynomials in standard form so like terms line up.",
            "For addition, remove the parentheses. For subtraction, change the sign of every term in the second polynomial, then remove the parentheses.",
            "Combine like terms: add the coefficients of terms with the same variable part.",
            "Write the answer in standard form.",
          ],
        },
        {
          type: "example",
          title: "Add $(3x^2+5x-2)+(x^2-7x+9)$",
          problem: "Find the sum and write it in standard form.",
          steps: [
            { text: "Adding needs no sign changes, so you remove the parentheses and keep every sign as it is.", math: "3x^2+5x-2+x^2-7x+9" },
            { text: "Combine the $x^2$ terms: $3+1=4$.", math: "3x^2+x^2=4x^2" },
            { text: "Combine the $x$ terms: $5+(-7)=-2$.", math: "5x-7x=-2x" },
            { text: "Combine the constants: $-2+9=7$.", math: "-2+9=7" },
          ],
          answer: "$4x^2-2x+7$. Check with $x=1$: the original is $(3+5-2)+(1-7+9)=6+3=9$, and $4-2+7=9$.",
        },
        {
          type: "example",
          title: "Subtract $(5x^2+2x-6)-(2x^2-3x+4)$",
          problem: "Find the difference and write it in standard form.",
          steps: [
            { text: "The minus sign in front of the second parentheses changes the sign of all three terms inside: $2x^2$ becomes $-2x^2$, $-3x$ becomes $+3x$ and $+4$ becomes $-4$.", math: "5x^2+2x-6-2x^2+3x-4" },
            { text: "Combine the $x^2$ terms: $5-2=3$.", math: "5x^2-2x^2=3x^2" },
            { text: "Combine the $x$ terms: $2+3=5$.", math: "2x+3x=5x" },
            { text: "Combine the constants: $-6-4=-10$.", math: "-6-4=-10" },
          ],
          answer: "$3x^2+5x-10$. Check with $x=1$: the original is $(5+2-6)-(2-3+4)=1-3=-2$, and $3+5-10=-2$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "The most common error in subtraction is changing only the **first** term after the minus sign. In $(5x^2+2x-6)-(2x^2-3x+4)$, the wrong move $-2x^2-3x+4$ gives a different answer. Change **every** term: $-2x^2+3x-4$.",
        },
        {
          type: "try",
          prompt: "Subtract: $(2x^2-3x+1)-(x^2+4x-6)$.",
          hint: "Flip the sign of all three terms in the second parentheses before combining.",
          answer: "$2x^2-3x+1-x^2-4x+6$. The $x^2$ terms: $2-1=1$. The $x$ terms: $-3-4=-7$. The constants: $1+6=7$. The answer is $x^2-7x+7$.",
        },
      ],
    },
    {
      id: "multiplying",
      title: "Multiplying polynomials",
      blocks: [
        {
          type: "text",
          text: "Multiplying polynomials uses one idea over and over: the **distributive property**. It says that multiplying a sum by a number is the same as multiplying each piece of the sum by that number, and then adding.",
        },
        {
          type: "equation",
          name: "Distributive property",
          latex: "a(b+c)=ab+ac",
          inWords: "A number times a sum equals that number times each piece, added together.",
          symbols: [
            { symbol: "a", meaning: "The factor outside the parentheses. It can be a number, a variable or a term such as $3x$." },
            { symbol: "b,\\ c", meaning: "The terms inside the parentheses." },
            { symbol: "ab", meaning: "Letters written side by side mean multiply: $a$ times $b$." },
          ],
          use: "Use it to remove parentheses when something is multiplied by them. If a term inside has a minus sign, keep the sign with that term.",
          example: "$3(4+5)=3\\cdot4+3\\cdot5=12+15=27$. Check: $3\\cdot9=27$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Picture $3(4+5)$ as a rectangle that is 3 tall and $4+5$ wide. Cut it into two rectangles: one 3 by 4 with area 12 and one 3 by 5 with area 15. The whole area is the same either way, $12+15=27$.",
        },
      ],
      subsections: [
        {
          id: "monomial-times-poly",
          title: "A monomial times a polynomial",
          blocks: [
            {
              type: "text",
              text: "Multiply the outside term by every term inside. For each pair, multiply the coefficients and add the exponents of the same letter (the product rule). Keep track of every sign.",
            },
            {
              type: "example",
              title: "Multiply $3x(2x^2-5x+1)$",
              problem: "Expand $3x(2x^2-5x+1)$.",
              steps: [
                { text: "Distribute $3x$ to the first term. Coefficients: $3\\cdot2=6$. Exponents: $x\\cdot x^2=x^{1+2}=x^3$.", math: "3x\\cdot2x^2=6x^3" },
                { text: "Distribute $3x$ to the second term. Coefficients: $3\\cdot(-5)=-15$. Exponents: $x\\cdot x=x^2$.", math: "3x\\cdot(-5x)=-15x^2" },
                { text: "Distribute $3x$ to the third term. $3\\cdot1=3$, and $x$ stays.", math: "3x\\cdot1=3x" },
                { text: "Write the three products together. They are not like terms, so nothing combines.", math: "6x^3-15x^2+3x" },
              ],
              answer: "$6x^3-15x^2+3x$. Check with $x=2$: $3\\cdot2\\cdot(8-10+1)=6\\cdot(-1)=-6$, and $48-60+6=-6$.",
            },
          ],
        },
        {
          id: "foil-box",
          title: "Binomial times binomial: FOIL and the box",
          blocks: [
            {
              type: "text",
              text: "To multiply $(x+3)(x+5)$, every term in the first parentheses must be multiplied by every term in the second. That is 4 products. **FOIL** is a memory trick for the order: **F**irst, **O**uter, **I**nner, **L**ast.",
            },
            {
              type: "equation",
              name: "FOIL (binomial times binomial)",
              latex: "(a+b)(c+d)=ac+ad+bc+bd",
              inWords: "Multiply the first terms, then the outer terms, then the inner terms, then the last terms, and add all four products.",
              symbols: [
                { symbol: "a,\\ b", meaning: "The two terms of the first binomial." },
                { symbol: "c,\\ d", meaning: "The two terms of the second binomial." },
                { symbol: "ac", meaning: "First: first term times first term." },
                { symbol: "ad", meaning: "Outer: the two terms at the outside ends, $a$ and $d$." },
                { symbol: "bc", meaning: "Inner: the two terms in the middle, $b$ and $c$." },
                { symbol: "bd", meaning: "Last: last term times last term." },
              ],
              use: "Use it for two binomials. FOIL is only for this case. For longer polynomials, use the box or distribute every term. Then combine like terms. The outer and inner products often combine.",
              example: "$(2+3)(4+5)=2\\cdot4+2\\cdot5+3\\cdot4+3\\cdot5=8+10+12+15=45$. Check: $5\\cdot9=45$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Box", "$x$", "$+5$"],
                  rows: [
                    ["$x$", "$x\\cdot x=x^2$", "$x\\cdot5=5x$"],
                    ["$+3$", "$3\\cdot x=3x$", "$3\\cdot5=15$"],
                  ],
                },
                caption: "The box method for $(x+3)(x+5)$. Put one binomial across the top and the other down the side, and fill each cell with a product. Add all four cells: $x^2+5x+3x+15$.",
              },
            },
            {
              type: "text",
              text: "The box is the same area picture as before. A rectangle $x+3$ tall and $x+5$ wide is cut into four smaller rectangles, and you add their areas.",
            },
            {
              type: "example",
              title: "Multiply $(x+3)(x+5)$ and $(2x-3)(x+4)$",
              problem: "Expand both products and combine like terms.",
              steps: [
                { text: "First product, all four terms. First: $x\\cdot x=x^2$. Outer: $x\\cdot5=5x$. Inner: $3\\cdot x=3x$. Last: $3\\cdot5=15$.", math: "x^2+5x+3x+15" },
                { text: "Combine the like terms $5x+3x=8x$.", math: "x^2+8x+15" },
                { text: "Second product. First: $2x\\cdot x=2x^2$. Outer: $2x\\cdot4=8x$. Inner: $-3\\cdot x=-3x$. Last: $-3\\cdot4=-12$. The minus sign stays with the 3.", math: "2x^2+8x-3x-12" },
                { text: "Combine $8x-3x=5x$.", math: "2x^2+5x-12" },
              ],
              answer: "$(x+3)(x+5)=x^2+8x+15$ and $(2x-3)(x+4)=2x^2+5x-12$. Check the first with $x=1$: $4\\cdot6=24$ and $1+8+15=24$. Check the second with $x=1$: $(-1)\\cdot5=-5$ and $2+5-12=-5$.",
            },
            {
              type: "try",
              prompt: "Multiply $(x+2)(x+7)$ and $(2x-1)(x-5)$.",
              hint: "Four products each. Watch the signs in the second one: $(-1)(-5)=+5$.",
              answer: "$(x+2)(x+7)=x^2+7x+2x+14=x^2+9x+14$. $(2x-1)(x-5)=2x^2-10x-x+5=2x^2-11x+5$.",
            },
          ],
        },
        {
          id: "longer",
          title: "Multiplying longer polynomials",
          blocks: [
            {
              type: "text",
              text: "FOIL has four letters because there are only two terms times two terms. For a longer polynomial, the rule is the same: **every term in the first polynomial multiplies every term in the second**. A 2-term polynomial times a 3-term polynomial gives $2\\cdot3=6$ products before you combine.",
            },
            {
              type: "example",
              title: "Multiply $(x-2)(x^2+3x-4)$",
              problem: "Expand $(x-2)(x^2+3x-4)$ and write the answer in standard form.",
              steps: [
                { text: "Distribute the $x$ from the first parentheses to all three terms of the second. Add exponents when you multiply $x$ by an $x$ power.", math: "x\\cdot x^2+x\\cdot3x+x\\cdot(-4)=x^3+3x^2-4x" },
                { text: "Distribute the $-2$ to all three terms. The minus sign stays with the 2.", math: "-2\\cdot x^2-2\\cdot3x-2\\cdot(-4)=-2x^2-6x+8" },
                { text: "Write all six products together.", math: "x^3+3x^2-4x-2x^2-6x+8" },
                { text: "Combine like terms: $3x^2-2x^2=x^2$ and $-4x-6x=-10x$.", math: "x^3+x^2-10x+8" },
              ],
              answer: "$x^3+x^2-10x+8$. Check with $x=3$: $(3-2)(9+9-4)=1\\cdot14=14$, and $27+9-30+8=14$.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "To be sure you did not drop a term, count. A polynomial with $p$ terms times one with $q$ terms makes $p\\cdot q$ products before combining. Then plug in $x=1$ or $x=2$ into the original and your answer. The two values must match.",
            },
          ],
        },
      ],
    },
    {
      id: "special-products",
      title: "Special products",
      blocks: [
        {
          type: "text",
          text: "A **special product** is a multiplication whose answer follows a fixed pattern. Three of them come up so often that they are worth knowing by heart. Each one comes from FOIL, and the middle terms come out in a predictable way.",
        },
        {
          type: "equation",
          name: "Square of a sum",
          latex: "(a+b)^2=a^2+2ab+b^2",
          inWords: "Square the first term, add twice the product of the two terms, then add the square of the last term.",
          symbols: [
            { symbol: "a", meaning: "The first term of the binomial." },
            { symbol: "b", meaning: "The second term of the binomial." },
            { symbol: "a^2", meaning: "The first term squared." },
            { symbol: "2ab", meaning: "Two times $a$ times $b$. The 2 appears because the outer and inner products are equal, $ab+ab$." },
            { symbol: "b^2", meaning: "The last term squared." },
          ],
          use: "Use it to expand a binomial that is squared. The result is a trinomial.",
          example: "$(x+5)^2=x^2+2\\cdot x\\cdot5+5^2=x^2+10x+25$. For $x=1$: $6^2=36$ and $1+10+25=36$.",
        },
        {
          type: "equation",
          name: "Square of a difference",
          latex: "(a-b)^2=a^2-2ab+b^2",
          inWords: "Square the first term, subtract twice the product of the two terms, then add the square of the last term.",
          symbols: [
            { symbol: "a", meaning: "The first term." },
            { symbol: "b", meaning: "The second term, which is being subtracted." },
            { symbol: "-2ab", meaning: "The middle term has a minus sign, because the outer and inner products are both negative." },
            { symbol: "b^2", meaning: "The last term squared. It is always positive, since $(-b)(-b)=b^2$." },
          ],
          use: "Use it to expand a squared binomial with a minus sign. The last term stays positive.",
          example: "$(x-6)^2=x^2-2\\cdot x\\cdot6+6^2=x^2-12x+36$. For $x=1$: $(-5)^2=25$ and $1-12+36=25$.",
        },
        {
          type: "equation",
          name: "Difference of squares",
          latex: "(a+b)(a-b)=a^2-b^2",
          inWords: "A sum times a difference of the same two terms equals the first term squared minus the second term squared.",
          symbols: [
            { symbol: "a", meaning: "The term that is the same in both parentheses." },
            { symbol: "b", meaning: "The term that has opposite signs in the two parentheses." },
            { symbol: "a^2-b^2", meaning: "The answer: two squares with a minus between them. There is no middle term." },
          ],
          use: "Use it when the two binomials match except for the sign in the middle. The middle terms $-ab$ and $+ab$ cancel.",
          example: "$(x+4)(x-4)=x^2-4^2=x^2-16$. For $x=1$: $5\\cdot(-3)=-15$ and $1-16=-15$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Expand with FOIL to see where the patterns come from. $(a+b)(a+b)=a^2+ab+ba+b^2$. The two middle terms are the same because $ab=ba$, so they add to $2ab$. In $(a+b)(a-b)=a^2-ab+ba-b^2$ the middle terms are $-ab+ab=0$, so they cancel.",
        },
        {
          type: "table",
          headers: ["Pattern", "Expanded form", "Number of terms", "Example"],
          rows: [
            ["Square of a sum", "$a^2+2ab+b^2$", "3", "$(x+5)^2=x^2+10x+25$"],
            ["Square of a difference", "$a^2-2ab+b^2$", "3", "$(x-6)^2=x^2-12x+36$"],
            ["Difference of squares", "$a^2-b^2$", "2", "$(x+4)(x-4)=x^2-16$"],
          ],
          caption: "These all feed directly into factoring, where you run each pattern backward.",
        },
        {
          type: "example",
          title: "Use the special products with coefficients",
          problem: "Expand $(3x+5)^2$, $(5x-2)^2$ and $(4x-3)(4x+3)$.",
          steps: [
            { text: "$(3x+5)^2$ is a square of a sum with $a=3x$ and $b=5$. Square $a$: $(3x)^2=9x^2$. The middle term is $2ab=2\\cdot3x\\cdot5=30x$. Square $b$: $5^2=25$.", math: "9x^2+30x+25" },
            { text: "$(5x-2)^2$ is a square of a difference with $a=5x$ and $b=2$. Square $a$: $(5x)^2=25x^2$. The middle term is $-2ab=-2\\cdot5x\\cdot2=-20x$. Square $b$: $2^2=4$.", math: "25x^2-20x+4" },
            { text: "$(4x-3)(4x+3)$ is a difference of squares with $a=4x$ and $b=3$. Square each and subtract: $(4x)^2=16x^2$ and $3^2=9$.", math: "16x^2-9" },
          ],
          answer: "$9x^2+30x+25$, $25x^2-20x+4$ and $16x^2-9$. Check the first with $x=1$: $8^2=64$ and $9+30+25=64$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "$(a+b)^2$ is **not** $a^2+b^2$. The exponent does not spread over a sum. Test it: $(1+2)^2=9$ but $1^2+2^2=5$. The missing piece is the middle term $2ab=4$, and $5+4=9$. Also, $(a-b)^2$ is not $a^2-b^2$. That is a different pattern, with two different parentheses.",
        },
        {
          type: "try",
          prompt: "Expand $(x+5)^2$ and $(x+4)(x-4)$. Then use the pattern to find $51^2$ by writing $51=50+1$.",
          hint: "For $51^2$, take $a=50$ and $b=1$ in the square of a sum.",
          answer: "$(x+5)^2=x^2+10x+25$ and $(x+4)(x-4)=x^2-16$. For $51^2$: $50^2+2\\cdot50\\cdot1+1^2=2500+100+1=2601$.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: distribute a negative number",
          problem: "Expand $-2(3x-4)$.",
          steps: [
            { text: "Multiply $-2$ by the first term $3x$. A negative times a positive is negative.", math: "-2\\cdot3x=-6x" },
            { text: "Multiply $-2$ by the second term $-4$. A negative times a negative is positive.", math: "-2\\cdot(-4)=+8" },
          ],
          answer: "$-6x+8$. Check with $x=1$: $-2\\cdot(-1)=2$ and $-6+8=2$.",
        },
        {
          type: "example",
          title: "Medium: combine two operations",
          problem: "Simplify $(x+3)(x+5)-(x^2+2x)$.",
          steps: [
            { text: "Expand the product first, using FOIL, then combine the middle terms.", math: "(x+3)(x+5)=x^2+8x+15" },
            { text: "Subtract the second polynomial by changing the sign of each of its terms.", math: "x^2+8x+15-x^2-2x" },
            { text: "Combine like terms. The $x^2$ terms cancel: $1-1=0$. The $x$ terms: $8-2=6$.", math: "6x+15" },
          ],
          answer: "$6x+15$. Check with $x=1$: $24-3=21$ and $6+15=21$.",
        },
        {
          type: "example",
          title: "Medium: trinomial times binomial",
          problem: "Multiply $(2x+1)(3x^2-x+4)$.",
          steps: [
            { text: "Distribute $2x$ to every term of the trinomial. Coefficients: $2\\cdot3=6$, $2\\cdot(-1)=-2$, $2\\cdot4=8$. Exponents add: $x\\cdot x^2=x^3$ and $x\\cdot x=x^2$.", math: "6x^3-2x^2+8x" },
            { text: "Distribute $+1$ to every term of the trinomial. Multiplying by 1 changes nothing.", math: "3x^2-x+4" },
            { text: "Add the six products and combine like terms: $-2x^2+3x^2=x^2$ and $8x-x=7x$.", math: "6x^3+x^2+7x+4" },
          ],
          answer: "$6x^3+x^2+7x+4$. Check with $x=1$: $3\\cdot6=18$ and $6+1+7+4=18$.",
        },
        {
          type: "example",
          title: "Hard: a product and a square together",
          problem: "Simplify $(x-1)(x^2+x+1)+(x-2)^2$.",
          steps: [
            { text: "Expand the first product. Distribute $x$: $x^3+x^2+x$. Distribute $-1$: $-x^2-x-1$. Add and combine: the $x^2$ and $x$ terms cancel.", math: "x^3+x^2+x-x^2-x-1=x^3-1" },
            { text: "Expand $(x-2)^2$ with the square of a difference, $a=x$, $b=2$: $x^2-2\\cdot x\\cdot2+2^2$.", math: "x^2-4x+4" },
            { text: "Add the two results. Only the $x^2$, $x$ and constant terms line up, so $x^3$ stays alone.", math: "x^3-1+x^2-4x+4" },
            { text: "Write in standard form and combine the constants: $-1+4=3$.", math: "x^3+x^2-4x+3" },
          ],
          answer: "$x^3+x^2-4x+3$. Check with $x=3$: $2\\cdot13+1=27$ and $27+9-12+3=27$.",
        },
        {
          type: "try",
          prompt: "Add $(4x^2-x+6)$ and $(-3x^2+5x-2)$.",
          hint: "No sign changes. Combine the same powers.",
          answer: "$x^2$ terms: $4-3=1$. $x$ terms: $-1+5=4$. Constants: $6-2=4$. The sum is $x^2+4x+4$.",
        },
        {
          type: "try",
          prompt: "Multiply $(x-1)(x^2+x+1)$ and describe what you notice.",
          hint: "Six products. Several of them cancel.",
          answer: "$x^3+x^2+x-x^2-x-1=x^3-1$. The middle terms cancel, which leaves a difference of two cubes. You will use this pattern when factoring.",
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
            ["$x^2+x^3=x^5$", "Only multiplication adds exponents. Unlike terms cannot be combined.", "$x^2+x^3$ stays as it is"],
            ["$3x+4x^2=7x^3$", "Unlike terms. Combining needs the same variable part.", "$3x+4x^2$ stays as it is"],
            ["$(2x^2)(3x^3)=6x^6$", "Multiply coefficients, but add exponents.", "$6x^5$"],
            ["$(a+b)^2=a^2+b^2$", "The middle term $2ab$ is missing.", "$a^2+2ab+b^2$. For $a=1$, $b=2$: $(1+2)^2=9$, not $5$."],
            ["$(x-3)^2=x^2-9$", "Forgot the middle term, and the last term is $+9$.", "$x^2-6x+9$"],
            ["$(x+2)-(x+3)=x+2-x+3$", "The minus sign must change **both** terms in the second parentheses.", "$x+2-x-3=-1$"],
            ["$3(x+4)=3x+4$", "The 3 multiplies **every** term inside.", "$3x+12$"],
            ["Degree of $x^2+x^3$ is $5$", "The degree is the largest term degree, not the sum.", "$3$"],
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
            "**Polynomial operations and features (Unit 2):** naming a polynomial by degree and number of terms, adding and subtracting, and multiplying, are the first things you do in the unit. They follow the steps above.",
            "**Factoring (next notes):** factoring runs multiplication backward. You will turn $x^2+8x+15$ back into $(x+3)(x+5)$ and use the special products in reverse.",
            "**Quadratic equations and the vertex form:** expanding $(x-3)^2+4$ is the square of a difference plus combining like terms.",
            "**Graphs of polynomials:** the degree and the leading coefficient tell you which way the ends of the graph point.",
            "**Complex numbers:** multiplying $(2+3i)(1-i)$ is FOIL with one extra rule, $i^2=-1$.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Parts of a polynomial", "Term, coefficient, constant term, degree (largest term degree), standard form (highest degree first), leading coefficient (of the first term)", "$4x^3-5x+7$: degree $3$, leading coefficient $4$, constant $7$"],
      ["Names", "By number of terms (monomial, binomial, trinomial) and by degree (constant, linear, quadratic, cubic, ...)", "$2x^2-3x+1$ is a quadratic trinomial"],
      ["Like terms", "Same letter, same exponent. Add the coefficients, keep the variable part.", "$7x^2-2x^2=5x^2$"],
      ["Add", "Drop the parentheses and combine like terms", "$(3x^2+5x-2)+(x^2-7x+9)=4x^2-2x+7$"],
      ["Subtract", "Change the sign of every term in the second polynomial, then combine", "$(5x^2+2x-6)-(2x^2-3x+4)=3x^2+5x-10$"],
      ["Distribute", "$a(b+c)=ab+ac$. Multiply coefficients, add exponents of the same letter.", "$3x(2x^2-5x+1)=6x^3-15x^2+3x$"],
      ["FOIL / box", "$(a+b)(c+d)=ac+ad+bc+bd$. Every term times every term.", "$(x+3)(x+5)=x^2+8x+15$"],
      ["Longer products", "Every term times every term, then combine like terms", "$(x-2)(x^2+3x-4)=x^3+x^2-10x+8$"],
      ["Square of a sum or difference", "$(a\\pm b)^2=a^2\\pm2ab+b^2$", "$(3x+5)^2=9x^2+30x+25$"],
      ["Difference of squares", "$(a+b)(a-b)=a^2-b^2$, no middle term", "$(4x-3)(4x+3)=16x^2-9$"],
    ],
    caption: "To check any answer, plug in a small number such as $x=1$ or $x=2$ in the original and in your answer. The two values must be equal.",
  },
  practice: ["f.distribute-combine.distribute", "f.distribute-combine.combine-like-terms", "f.distribute-combine.negatives"],
};
