import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u2-d1-poly-operations",
  unitId: "u2",
  title: "Polynomial Operations",
  subtitle: "Naming polynomials, then adding, subtracting and multiplying them.",
  bigIdea: r`A **polynomial** is a sum of terms built from numbers and variables with whole-number exponents, such as $3x^2-5x+4$. You need to name them, add them, subtract them and multiply them before you can factor, graph or solve anything in the rest of this unit. Every operation comes down to two moves: combine pieces that are the same kind, and multiply every piece by every piece.`,
  before: ["f-variables-expressions", "f-signed-arithmetic", "f-exponents-roots", "f-polynomials"],
  videos: [
    {
      youtubeId: "ZvL9aDGNHqA",
      title: "Polynomials - Adding, Subtracting, Multiplying and Dividing Algebraic Expressions",
      seconds: 1073,
      why: r`Adding, subtracting and multiplying polynomials (the video also covers dividing, which comes later in this unit). Watch it with **Adding and subtracting** and **Multiplying**.`,
    },
    {
      youtubeId: "Rxx4HepHI_E",
      title: "Polynomials - Classifying Monomials, Binomials & Trinomials - Degree & Leading Coefficient",
      seconds: 673,
      why: r`Classifying polynomials as monomials, binomials and trinomials, and finding the degree and the leading coefficient. Goes with **The words you need** and **Standard form and naming**.`,
    },
    {
      youtubeId: "nyk3UGwCAms",
      title: "Foil Method Algebra, Binomials, Trinomials, Polynomials, Multiplication With Exponents",
      seconds: 1089,
      why: r`Multiplying binomials and trinomials, including terms with exponents. Goes with **Multiplying** and **Special case: squaring a binomial**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a polynomial is and why you care",
      blocks: [
        {
          type: "text",
          text: r`An **expression** is a group of numbers, letters and operations, such as $3x+5$. A **variable** is a letter, such as $x$, that stands for a number we do not know yet or that can change. A polynomial is a special kind of expression. A **whole number** is one of $0,1,2,3,\dots$ (no fractions, no negatives). An **exponent** is the small raised number, as in $x^3$.`,
        },
        {
          type: "text",
          text: r`Polynomials describe areas, volumes, profit and the paths of thrown objects. Later in this unit you will graph them, split them into factors and find where they equal zero. All of that starts with handling them correctly. This page covers the handling: how to read one, how to name one, and how to add, subtract and multiply.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: r`A sum of **terms**. In each term, a number is multiplied by variables, and every exponent on a variable is a whole number ($0,1,2,3,\dots$).`,
          example: r`$4x^3-7x+2$ is a polynomial.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`These are **not** polynomials: $x^{-2}+3$ (a negative exponent), $\sqrt{x}+1$ (a variable under a root) and $\dfrac{5}{x}+2$ (a variable in a denominator). Each one breaks the rule that exponents are whole numbers.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: r`Every word below is used on Mr. Gloade's tests, so learn them before the rules.`,
        },
        {
          type: "term",
          term: "Term",
          meaning: r`One piece of an expression that is added or subtracted. The pieces are separated by plus and minus signs.`,
          example: r`$3x^2-5x+4$ has three terms: $3x^2$, $-5x$ and $4$. The sign in front belongs to the term.`,
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: r`The number multiplied by the variables in a term. If no number is written, the coefficient is $1$. A minus sign alone means $-1$.`,
          example: r`In $-7xy^2$ the coefficient is $-7$. In $x^2$ it is $1$. In $-x^2$ it is $-1$.`,
        },
        {
          type: "term",
          term: "Constant term",
          meaning: r`A term with no variable. It is only a number. You can think of it as having the variable to the power $0$.`,
          example: r`In $3x^2-5x+4$ the constant term is $4$.`,
        },
        {
          type: "term",
          term: "Monomial, binomial, trinomial",
          meaning: r`A polynomial with exactly **1 term**, **2 terms** or **3 terms**. With 4 or more terms we say "4-term polynomial", "5-term polynomial" and so on.`,
          example: r`$5x^2$ is a monomial. $x-3$ is a binomial. $x^2+4x-1$ is a trinomial.`,
        },
        {
          type: "term",
          term: "Exponent",
          meaning: r`A small raised number that says how many copies of a number to multiply together.`,
          example: r`$x^3=x\cdot x\cdot x$ (three copies of $x$).`,
        },
        {
          type: "term",
          term: "Degree of a term",
          meaning: r`The **sum of the exponents** on all the variables in that one term. A variable with no written exponent has exponent $1$. A constant has degree $0$.`,
          example: r`$5xy$ has degree $1+1=2$. $8x^4y^3$ has degree $4+3=7$.`,
        },
        {
          type: "term",
          term: "Degree of a polynomial",
          meaning: r`The **largest** degree of any one of its terms. You do not add the degrees of different terms.`,
          example: r`$3x^2+5x^4$ has term degrees $2$ and $4$, so the polynomial has degree $4$ (not $6$).`,
        },
        {
          type: "term",
          term: "Standard form",
          meaning: r`The terms written from the highest degree to the lowest. If two terms have the same degree, put them in alphabetical order by variable.`,
          example: r`$6xy-3x-5y$: the $xy$ term has degree $2$, and the $x$ and $y$ terms both have degree $1$, so $x$ comes before $y$.`,
        },
        {
          type: "term",
          term: "Leading term and leading coefficient",
          meaning: r`The leading term is the **first** term once the polynomial is in standard form. The leading coefficient is its coefficient, with its sign.`,
          example: r`In $-5x^4+3x+2$ the leading term is $-5x^4$ and the leading coefficient is $-5$.`,
        },
        {
          type: "term",
          term: "Like terms",
          meaning: r`Terms with exactly the same variables raised to exactly the same exponents. Only the coefficients may differ.`,
          example: r`$5x^2$ and $-9x^2$ are like terms. $5x^2$ and $5x^3$ are not, and neither are $4ab^2$ and $4a^2b$.`,
        },
      ],
      subsections: [
        {
          id: "term-table",
          title: "Reading the parts of a term",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Term", "Coefficient", "Variables and exponents", "Degree of the term"],
                  rows: [
                    [r`$5xy$`, "5", r`$x^1,\ y^1$`, "1 + 1 = 2"],
                    [r`$8x^4y^3$`, "8", r`$x^4,\ y^3$`, "4 + 3 = 7"],
                    [r`$-x^2$`, "-1", r`$x^2$`, "2"],
                    [r`$10wx^2y^4z$`, "10", r`$w^1,\ x^2,\ y^4,\ z^1$`, "1 + 2 + 4 + 1 = 8"],
                    [r`$12$`, "12", "none", "0"],
                  ],
                },
                caption: r`The degree counts every variable's exponent in that one term, including the invisible exponents of $1$.`,
              },
            },
            {
              type: "equation",
              name: "Degree of a term and of a polynomial",
              latex: r`\deg\!\left(c\,x^{m}y^{n}\right)=m+n,\qquad \deg f=\max\text{ over its terms}`,
              inWords: r`The degree of a term is the sum of the exponents on its variables. The degree of the whole polynomial is the largest of its term degrees.`,
              symbols: [
                { symbol: r`\deg`, meaning: r`Short for "degree".` },
                { symbol: r`c`, meaning: r`The coefficient of the term. It does not affect the degree.` },
                { symbol: r`x,\ y`, meaning: r`The variables in the term.` },
                { symbol: r`m,\ n`, meaning: r`The exponents on $x$ and on $y$. They are added.` },
                { symbol: r`f`, meaning: r`The whole polynomial.` },
                { symbol: r`\max`, meaning: r`Short for "maximum": the largest value in the list.` },
              ],
              use: r`Use it to name a polynomial, to find the leading term and to pick out the biggest degree. The exponents must be whole numbers. A nonzero constant has degree $0$.`,
              example: r`For $3x^2y-5x^4+2xy^3+7$: the term degrees are $2+1=3$, $4$, $1+3=4$ and $0$. The largest is $4$, so the polynomial has degree $4$.`,
              formulaId: "u2.degree-of-term",
            },
            {
              type: "try",
              prompt: r`Find the degree of the term $10wx^2y^4z$.`,
              hint: r`Write the invisible exponent $1$ on $w$ and $z$, then add all four exponents.`,
              answer: r`$w^1x^2y^4z^1$, so $1+2+4+1=8$. The term has degree $8$.`,
            },
          ],
        },
      ],
    },
    {
      id: "standard-form-naming",
      title: "Standard form and naming",
      blocks: [
        {
          type: "text",
          text: r`Names tell you the size and shape of a polynomial at a glance. Mr. Gloade names a polynomial by **degree first, then number of terms**. For example, "cubic trinomial". Before you name or read anything off a polynomial, put it in standard form.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`Find the degree of every term.`,
            r`Write the terms from highest degree to lowest. Keep each term's sign with it.`,
            r`For a tie in degree, put the variables in alphabetical order.`,
            r`The first term is the leading term. Its coefficient is the leading coefficient.`,
            r`The degree of the first term is the degree of the polynomial. Count the terms.`,
          ],
        },
      ],
      subsections: [
        {
          id: "name-tables",
          title: "The two naming tables",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Degree", "Name by degree", "Number of terms", "Name by terms"],
                  rows: [
                    ["0", "constant", "1", "monomial"],
                    ["1", "linear", "2", "binomial"],
                    ["2", "quadratic", "3", "trinomial"],
                    ["3", "cubic", "4", "4-term polynomial"],
                    ["4", "quartic", "5", "5-term polynomial"],
                    ["5", "quintic", "6 or more", "n-term polynomial"],
                  ],
                },
                caption: r`The two sides are independent. A cubic can have 1, 2, 3 or more terms. Degree $6$ and up is said "6th degree", "7th degree" and so on.`,
              },
            },
            {
              type: "callout",
              tone: "remember",
              text: r`Name format: **[degree name] [term-count name]**. Examples: "quintic binomial", "cubic polynomial of 4 terms", "constant monomial" (for a bare number such as $-10$ or $1{,}050$), "8th degree monomial".`,
            },
            {
              type: "example",
              title: "Standard form and name",
              problem: r`Write $3x-5x^4+2+x^2$ in standard form. Name it and give the leading coefficient.`,
              steps: [
                { text: r`List the degree of each term so you know how to order them.`, math: r`3x:\ 1,\quad -5x^4:\ 4,\quad 2:\ 0,\quad x^2:\ 2` },
                { text: r`Write the terms from highest degree to lowest, keeping each sign with its term.`, math: r`-5x^4+x^2+3x+2` },
                { text: r`The biggest degree is $4$ and there are four terms, so the name is "quartic" plus "4-term polynomial".`, math: r`\text{quartic polynomial of 4 terms}` },
                { text: r`The leading coefficient is the coefficient of the first term, with its sign.`, math: r`-5` },
              ],
              answer: r`$-5x^4+x^2+3x+2$, a quartic polynomial of 4 terms with leading coefficient $-5$.`,
            },
            {
              type: "example",
              title: "Two variables and a tie in degree",
              problem: r`Write $-5y+6xy-3x$ in standard form. Name it.`,
              steps: [
                { text: r`Find the degrees. For $6xy$ add the exponents.`, math: r`-5y:\ 1,\quad 6xy:\ 1+1=2,\quad -3x:\ 1` },
                { text: r`$6xy$ has the highest degree, so it goes first.`, math: r`6xy` },
                { text: r`$-3x$ and $-5y$ tie at degree $1$. Alphabetical order puts $x$ before $y$.`, math: r`6xy-3x-5y` },
                { text: r`The largest degree is $2$ and there are three terms.`, math: r`\text{quadratic trinomial}` },
              ],
              answer: r`$6xy-3x-5y$, a quadratic trinomial with leading coefficient $6$.`,
            },
            {
              type: "try",
              prompt: r`Name $7x^5-x$ and give its leading coefficient.`,
              hint: r`It is already in standard form. Count the terms and read the biggest degree.`,
              answer: r`Degree $5$ is quintic and there are $2$ terms, so it is a quintic binomial. The leading coefficient is $7$.`,
            },
            {
              type: "try",
              prompt: r`Reading the leading coefficient of $3x-5x^4+2$ as $3$ is a mistake. What is the correct answer?`,
              hint: r`Put the polynomial in standard form first.`,
              answer: r`In standard form it is $-5x^4+3x+2$, so the leading coefficient is $-5$.`,
            },
          ],
        },
      ],
    },
    {
      id: "adding-subtracting",
      title: "Adding and subtracting polynomials",
      blocks: [
        {
          type: "text",
          text: r`You can add apples to apples, but not apples to oranges. In the same way you can add $5x$ to $7x$ because both count the same kind of thing (copies of $x$). **Combining like terms** means adding or subtracting their coefficients while the variable part stays exactly the same.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Pair", "Like terms?", "Why", "Result"],
              rows: [
                [r`$5x+7x$`, "Yes", r`Same variable, same exponent`, r`$12x$`],
                [r`$3a^2b-8a^2b$`, "Yes", r`Same variables, same exponents`, r`$-5a^2b$`],
                [r`$8j^2-7j^3$`, "No", r`Exponents differ ($2$ and $3$)`, r`cannot combine`],
                [r`$6a^2b^7+14a^7b^2$`, "No", r`Exponents sit on different variables`, r`cannot combine`],
              ],
            },
            caption: r`Like terms need the same variables and the same exponent on each variable.`,
          },
        },
        {
          type: "equation",
          name: "Combining like terms",
          latex: r`ax^{n}+bx^{n}=(a+b)\,x^{n}`,
          inWords: r`Two terms with the same variable part add up to one term whose coefficient is the sum of the two coefficients.`,
          symbols: [
            { symbol: r`a,\ b`, meaning: r`The coefficients of the two like terms. They are added (or subtracted, if the sign is minus).` },
            { symbol: r`x^{n}`, meaning: r`The shared variable part: the same variable raised to the same exponent $n$. It does not change.` },
            { symbol: r`(a+b)`, meaning: r`The new coefficient. The parentheses show that $a+b$ is worked out first.` },
          ],
          use: r`Use it whenever you add or subtract polynomials, or tidy up after multiplying. The terms must be like terms. Only coefficients add. The exponent stays the same.`,
          example: r`$5x+7x=(5+7)x=12x$. The answer is not $12x^2$, because you counted $12$ copies of $x$ and did not multiply any $x$'s together.`,
          formulaId: "u2.combine-like-terms",
        },
        {
          type: "callout",
          tone: "why",
          text: r`Adding counts how many of one kind you have. $5x+7x$ is five $x$'s plus seven $x$'s, which is twelve $x$'s. Exponents only change when you **multiply**, because $x^2$ means two $x$'s multiplied together.`,
        },
      ],
      subsections: [
        {
          id: "adding",
          title: "Method: add",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                r`Remove the parentheses. When you are adding, the signs inside do not change.`,
                r`Group the like terms (same variables, same exponents).`,
                r`Add the coefficients of each group. Keep the variable part.`,
                r`Write the answer in standard form.`,
              ],
            },
            {
              type: "example",
              title: "Adding polynomials",
              problem: r`Simplify $(4x^2+3x-7)+(2x^2-5x+9)$.`,
              steps: [
                { text: r`Adding does not change any sign, so drop the parentheses.`, math: r`4x^2+3x-7+2x^2-5x+9` },
                { text: r`Group the like terms: the $x^2$ terms, the $x$ terms and the constants.`, math: r`(4x^2+2x^2)+(3x-5x)+(-7+9)` },
                { text: r`Add the coefficients in each group: $4+2=6$, $3-5=-2$, $-7+9=2$.`, math: r`6x^2-2x+2` },
              ],
              answer: r`$6x^2-2x+2$, a quadratic trinomial.`,
            },
          ],
        },
        {
          id: "subtracting",
          title: "Method: subtract",
          blocks: [
            {
              type: "text",
              text: r`Subtracting a polynomial means subtracting **every** term of it. The minus sign in front of the parentheses multiplies each term inside by $-1$, so every sign inside flips. Plus becomes minus and minus becomes plus.`,
            },
            {
              type: "example",
              title: "Subtracting polynomials",
              problem: r`Simplify $(5x^2-3x+4)-(2x^2+x-9)$.`,
              steps: [
                { text: r`The minus sign applies to the whole second polynomial. Flip each sign inside: $+2x^2$ becomes $-2x^2$, $+x$ becomes $-x$, $-9$ becomes $+9$.`, math: r`5x^2-3x+4-2x^2-x+9` },
                { text: r`Group the like terms.`, math: r`(5x^2-2x^2)+(-3x-x)+(4+9)` },
                { text: r`Combine the coefficients: $5-2=3$, $-3-1=-4$, $4+9=13$.`, math: r`3x^2-4x+13` },
              ],
              answer: r`$3x^2-4x+13$, a quadratic trinomial.`,
            },
            {
              type: "example",
              title: "Two variables",
              problem: r`Simplify $(3xy+2x-y)-(xy-4x+5y)$.`,
              steps: [
                { text: r`Flip every sign in the second polynomial.`, math: r`3xy+2x-y-xy+4x-5y` },
                { text: r`Group like terms. $xy$, $x$ and $y$ are three different kinds, so each group is separate.`, math: r`(3xy-xy)+(2x+4x)+(-y-5y)` },
                { text: r`Combine the coefficients: $3-1=2$, $2+4=6$, $-1-5=-6$. Remember $-y$ has coefficient $-1$.`, math: r`2xy+6x-6y` },
              ],
              answer: r`$2xy+6x-6y$, a quadratic trinomial.`,
            },
            {
              type: "example",
              title: "A term that cancels",
              problem: r`Simplify $(5x^3-2x+1)-(3x^3+x^2-2x+6)$.`,
              steps: [
                { text: r`Flip every sign in the second polynomial.`, math: r`5x^3-2x+1-3x^3-x^2+2x-6` },
                { text: r`Group like terms. There is no $x^2$ term in the first polynomial, so $-x^2$ stands alone.`, math: r`(5x^3-3x^3)+(-x^2)+(-2x+2x)+(1-6)` },
                { text: r`Combine. $-2x+2x=0$, so the $x$ term disappears. Do not write it. (Some people keep a placeholder such as $0x$. It is allowed but not needed.)`, math: r`2x^3-x^2+0-5` },
              ],
              answer: r`$2x^3-x^2-5$, a cubic trinomial.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Flipping only the first sign is the most common subtraction mistake. $(4x-1)-(2x-5)$ is **not** $2x-6$. The $-5$ must become $+5$, giving $4x-1-2x+5=2x+4$.`,
            },
            {
              type: "try",
              prompt: r`Simplify $(7x^2+x-3)-(4x^2-6x+2)$.`,
              hint: r`Flip all three signs in the second polynomial, then group.`,
              answer: r`$7x^2+x-3-4x^2+6x-2=(7-4)x^2+(1+6)x+(-3-2)=3x^2+7x-5$.`,
            },
          ],
        },
      ],
    },
    {
      id: "multiplying",
      title: "Multiplying polynomials",
      blocks: [
        {
          type: "text",
          text: r`Multiplication works differently from addition. You multiply the coefficients and **add** the exponents of the same variable. This follows from what an exponent means: $x^2\cdot x^3=(x\cdot x)(x\cdot x\cdot x)$ has five $x$'s in a row, so it equals $x^5$.`,
        },
        {
          type: "equation",
          name: "Multiplying monomials",
          latex: r`(a\,x^{m})(b\,x^{n})=ab\,x^{m+n}`,
          inWords: r`To multiply two terms, multiply the numbers in front, and add the exponents of the matching variable.`,
          symbols: [
            { symbol: r`a,\ b`, meaning: r`The coefficients. They are multiplied. Watch the signs.` },
            { symbol: r`x`, meaning: r`The shared variable. It could be any letter.` },
            { symbol: r`m,\ n`, meaning: r`The exponents on $x$ in each term. They are added.` },
            { symbol: r`ab`, meaning: r`The two coefficients multiplied together: $a\times b$.` },
            { symbol: r`x^{m+n}`, meaning: r`$x$ raised to the sum of the exponents.` },
          ],
          use: r`Use it every time you multiply terms: during distribution, FOIL (a memory trick for multiplying two binomials: First, Outer, Inner, Last products) and area models. A variable that appears in only one of the two terms is copied over unchanged: $x^2\cdot y^3$ stays $x^2y^3$.`,
          example: r`$(7x^2)(13x^4)=(7\cdot13)\,x^{2+4}=91x^6$. For two variables: $(-3x^2y)(4xy^5)=(-3)(4)\,x^{2+1}\,y^{1+5}=-12x^3y^6$, because $x$ means $x^1$ and $y$ means $y^1$.`,
          formulaId: "u2.product-of-powers",
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Do not multiply the exponents: $x^2\cdot x^3=x^5$, not $x^6$. Do not add exponents of different variables: $x^2\cdot y^3$ stays $x^2y^3$.`,
        },
        {
          type: "equation",
          name: "Distributive property",
          latex: r`a(b+c)=ab+ac`,
          inWords: r`A number or term outside parentheses multiplies every term inside.`,
          symbols: [
            { symbol: r`a`, meaning: r`The term outside the parentheses.` },
            { symbol: r`b,\ c`, meaning: r`The terms inside the parentheses.` },
            { symbol: r`ab,\ ac`, meaning: r`Each inside term multiplied by $a$. The sign stays with its term.` },
          ],
          use: r`Use it to multiply a monomial by a polynomial. It works for any number of terms inside. For a minus inside, multiply by the negative number.`,
          example: r`$3x(2x^2-5x+4)=3x\cdot2x^2+3x\cdot(-5x)+3x\cdot4=6x^3-15x^2+12x$.`,
        },
      ],
      subsections: [
        {
          id: "area-model",
          title: "Picture first: the area model",
          blocks: [
            {
              type: "text",
              text: r`Picture a rectangle with side lengths $x+5$ and $x+3$. Its area is the product $(x+5)(x+3)$. Cut each side into its two pieces and the rectangle splits into four boxes. The area of each box is one row piece times one column piece.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["", r`$x$`, r`$+3$`],
                  rows: [
                    [r`$x$`, r`$x^2$`, r`$3x$`],
                    [r`$+5$`, r`$5x$`, r`$15$`],
                  ],
                },
                caption: r`$(x+5)(x+3)=x^2+3x+5x+15=x^2+8x+15$. The two middle boxes are like terms, so they combine: $3x+5x=8x$.`,
              },
            },
            {
              type: "callout",
              tone: "why",
              text: r`Distribution says "every piece times every piece". The boxes are exactly those pieces, so none can be skipped. A binomial times a binomial always gives $2\times2=4$ products. A binomial times a trinomial gives $2\times3=6$. A trinomial times a trinomial gives $3\times3=9$.`,
            },
          ],
        },
        {
          id: "binomial-times-binomial",
          title: "Method: multiply any two polynomials",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                r`Multiply the first term of the first polynomial by every term of the second. Use the monomial rule on each product.`,
                r`Repeat for each remaining term of the first polynomial. Keep the signs with the terms.`,
                r`Write all the products in one line.`,
                r`Group the like terms and combine them.`,
                r`Write the answer in standard form.`,
              ],
            },
            {
              type: "example",
              title: "Binomial times binomial",
              problem: r`Multiply $(x-7)(x+5)$.`,
              steps: [
                { text: r`Multiply $x$ by each term of the second binomial.`, math: r`x\cdot x+x\cdot5=x^2+5x` },
                { text: r`Multiply $-7$ by each term of the second binomial. Keep the minus sign.`, math: r`-7\cdot x-7\cdot5=-7x-35` },
                { text: r`Write all four products together and group the like terms.`, math: r`x^2+(5x-7x)-35` },
                { text: r`Combine the middle terms: $5-7=-2$.`, math: r`x^2-2x-35` },
              ],
              answer: r`$x^2-2x-35$, a quadratic trinomial.`,
            },
            {
              type: "example",
              title: "Two variables",
              problem: r`Multiply $(2x+3y)(x-4y)$.`,
              steps: [
                { text: r`Multiply $2x$ by each term of the second binomial.`, math: r`2x\cdot x+2x\cdot(-4y)=2x^2-8xy` },
                { text: r`Multiply $3y$ by each term. Here $3y\cdot(-4y)=-12y^2$ because $y\cdot y=y^2$.`, math: r`3y\cdot x+3y\cdot(-4y)=3xy-12y^2` },
                { text: r`Group the like terms. $-8xy$ and $3xy$ both have variable part $xy$.`, math: r`2x^2+(-8xy+3xy)-12y^2` },
                { text: r`Combine: $-8+3=-5$.`, math: r`2x^2-5xy-12y^2` },
              ],
              answer: r`$2x^2-5xy-12y^2$, a quadratic trinomial.`,
            },
            {
              type: "example",
              title: "Binomial times trinomial",
              problem: r`Multiply $(2x-3)(x^2+4x-5)$.`,
              steps: [
                { text: r`Multiply $2x$ by each of the three terms.`, math: r`2x\cdot x^2+2x\cdot4x+2x\cdot(-5)=2x^3+8x^2-10x` },
                { text: r`Multiply $-3$ by each of the three terms.`, math: r`-3\cdot x^2-3\cdot4x-3\cdot(-5)=-3x^2-12x+15` },
                { text: r`Write the two rows together and group the like terms by degree.`, math: r`2x^3+(8x^2-3x^2)+(-10x-12x)+15` },
                { text: r`Combine: $8-3=5$ and $-10-12=-22$.`, math: r`2x^3+5x^2-22x+15` },
              ],
              answer: r`$2x^3+5x^2-22x+15$, a cubic polynomial of 4 terms.`,
            },
            {
              type: "example",
              title: "Trinomial times trinomial",
              problem: r`Multiply $(2n^2-3n+1)(n^2+4n-2)$.`,
              steps: [
                { text: r`Multiply $2n^2$ by each term of the second trinomial. Add exponents: $2n^2\cdot n^2=2n^4$.`, math: r`2n^4+8n^3-4n^2` },
                { text: r`Multiply $-3n$ by each term.`, math: r`-3n^3-12n^2+6n` },
                { text: r`Multiply $1$ by each term.`, math: r`n^2+4n-2` },
                { text: r`Group like terms by degree.`, math: r`2n^4+(8-3)n^3+(-4-12+1)n^2+(6+4)n-2` },
                { text: r`Work out each bracket: $8-3=5$, $-4-12+1=-15$, $6+4=10$.`, math: r`2n^4+5n^3-15n^2+10n-2` },
              ],
              answer: r`$2n^4+5n^3-15n^2+10n-2$, a quartic polynomial of 5 terms with leading coefficient $2$. All $9$ products were used and $9$ products became $5$ terms after combining.`,
            },
            {
              type: "try",
              prompt: r`Multiply $(x-6)(x+2)$.`,
              hint: r`Four products: $x\cdot x$, $x\cdot2$, $-6\cdot x$, $-6\cdot2$.`,
              answer: r`$x^2+2x-6x-12=x^2-4x-12$.`,
            },
            {
              type: "try",
              prompt: r`Multiply $(3x)(2x^2-5)$.`,
              hint: r`Distribute $3x$ to each term. Add the exponents when you multiply the $x$'s.`,
              answer: r`$3x\cdot2x^2=6x^3$ and $3x\cdot(-5)=-15x$, so the answer is $6x^3-15x$.`,
            },
          ],
        },
        {
          id: "binomial-square",
          title: "Special case: squaring a binomial",
          blocks: [
            {
              type: "text",
              text: r`Squaring means multiplying by itself, so $(a+b)^2=(a+b)(a+b)$. Distributing gives $a\cdot a+a\cdot b+b\cdot a+b\cdot b=a^2+ab+ab+b^2$. The two middle products are like terms, so they combine to $2ab$.`,
            },
            {
              type: "equation",
              name: "Squaring a binomial",
              latex: r`(a\pm b)^2=a^2\pm 2ab+b^2`,
              inWords: r`The square of a binomial is the first term squared, plus or minus twice the product of the two terms, plus the last term squared.`,
              symbols: [
                { symbol: r`a,\ b`, meaning: r`The two terms of the binomial. Each can include a coefficient and variables, such as $3x$.` },
                { symbol: r`\pm`, meaning: r`"Plus or minus". Read the top sign for $(a+b)$ and the bottom sign for $(a-b)$. The middle term takes the same sign as the binomial.` },
                { symbol: r`a^2,\ b^2`, meaning: r`The first and last terms, each squared. Square the coefficient too: $(3x)^2=9x^2$.` },
                { symbol: r`2ab`, meaning: r`The middle (cross) term: $2\times a\times b$. It is never optional.` },
              ],
              use: r`Use it to expand any binomial squared quickly. It is the same as writing the binomial twice and distributing.`,
              example: r`$(3x+5)^2$: $a=3x$ and $b=5$. Then $a^2=9x^2$, $2ab=2\cdot3x\cdot5=30x$ and $b^2=25$. The answer is $9x^2+30x+25$.`,
              formulaId: "u2.binomial-square",
            },
            {
              type: "example",
              title: "A two-variable square",
              problem: r`Expand $(3x-4y)^2$ and name the result.`,
              steps: [
                { text: r`Use $a^2-2ab+b^2$ with $a=3x$ and $b=4y$.`, math: r`(3x)^2-2(3x)(4y)+(4y)^2` },
                { text: r`Square the first and last terms, including the coefficients: $3^2=9$ and $4^2=16$.`, math: r`9x^2\quad\text{and}\quad16y^2` },
                { text: r`The middle term is $2\cdot3\cdot4=24$ times $xy$, with a minus sign because the binomial has a minus.`, math: r`-24xy` },
                { text: r`Write the terms in standard form. Each term has degree $2$.`, math: r`9x^2-24xy+16y^2` },
              ],
              answer: r`$9x^2-24xy+16y^2$, a quadratic trinomial.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`$(3x+5)^2$ is **not** $9x^2+25$. Squaring a sum does not square each piece separately. The two cross products $15x$ and $15x$ disappear if you do that. Check with $x=1$: $(3+5)^2=64$, and $9+30+25=64$, but $9+25=34$.`,
            },
            {
              type: "try",
              prompt: r`Expand $(x+4)^2$.`,
              hint: r`Here $a=x$ and $b=4$. Find $a^2$, $2ab$ and $b^2$.`,
              answer: r`$x^2+2\cdot x\cdot4+16=x^2+8x+16$.`,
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
            [r`$5x+7x=12x^2$`, r`Adding counts copies of $x$. No $x$'s are multiplied.`, r`Add coefficients only: $12x$.`],
            [r`$x^2\cdot x^3=x^6$`, r`Five $x$'s multiplied, not six.`, r`Add exponents: $x^5$.`],
            [r`$(4x-1)-(2x-5)=2x-6$`, r`The minus sign applies to the whole second polynomial.`, r`Flip every sign: $4x-1-2x+5=2x+4$.`],
            [r`$(3x+5)^2=9x^2+25$`, r`The two cross products are missing.`, r`$9x^2+30x+25$.`],
            [r`$8x^4y^3$ is a 4th-degree term`, r`The degree adds all the exponents.`, r`$4+3=7$.`],
            [r`$3x^2+5x^4$ has degree $6$`, r`The polynomial degree is the biggest term degree.`, r`The largest is $4$.`],
            [r`Leading coefficient of $3x-5x^4+2$ is $3$`, r`It is read from the first term only after standard form.`, r`Reorder first: $-5$.`],
          ],
          caption: r`Check any answer by plugging in a small number such as $x=1$ or $x=2$ in the start and the end. Both must give the same value.`,
        },
      ],
    },
    {
      id: "on-the-test",
      title: "How it shows up on tests and the EOC",
      blocks: [
        {
          type: "text",
          text: r`**Mr. Gloade's tests** use the same item types as his homework:`,
        },
        {
          type: "list",
          items: [
            r`Degree of single terms with 1 to 4 variables, such as $10wx^2y^4z$ (degree $8$).`,
            r`Standard form with an alphabetical tie-break, naming by "degree then number of terms", and the leading coefficient with its sign.`,
            r`Add and subtract polynomials, with parentheses and negative coefficients.`,
            r`Multiply a monomial by a polynomial, $(x-7)(x+5)$, $(3x+5)^2$ and a trinomial times a trinomial.`,
          ],
        },
        {
          type: "text",
          text: r`**On the EOC** you meet the same operations in multiple choice questions, and in word problems that ask for an area or volume written as a polynomial. After you multiply, check your answer's degree: a trinomial times a trinomial of degrees $2$ and $2$ must have degree $4$, because $2+2=4$.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Fast check for any answer: multiplying two polynomials gives a degree equal to the **sum** of their degrees. Adding or subtracting gives a degree no bigger than the larger of the two.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Degree of a term", r`Add all the exponents on the variables. A constant is degree $0$.`, r`$8x^4y^3$ has degree $7$`],
      ["Degree of a polynomial", r`The largest term degree. Never add degrees of different terms.`, r`$3x^2+5x^4$ has degree $4$`],
      ["Standard form", r`Highest degree first. Ties go in alphabetical order.`, r`$6xy-3x-5y$`],
      ["Naming", r`[degree name] [term-count name]. Degree names: constant, linear, quadratic, cubic, quartic, quintic.`, r`$-10$ is a constant monomial`],
      ["Leading coefficient", r`The first term's coefficient after standard form, with its sign.`, r`$-5x^4+3x+2$ gives $-5$`],
      ["Like terms", r`Same variables and same exponents. Only coefficients differ.`, r`$5x^2$ and $-9x^2$`],
      ["Add", r`Drop the parentheses, then combine like terms.`, r`$(4x^2+3x-7)+(2x^2-5x+9)=6x^2-2x+2$`],
      ["Subtract", r`Flip every sign in the second polynomial, then combine.`, r`$(5x^2-3x+4)-(2x^2+x-9)=3x^2-4x+13$`],
      ["Multiply terms", r`Multiply coefficients, add exponents of the same variable.`, r`$(-3x^2y)(4xy^5)=-12x^3y^6$`],
      ["Multiply polynomials", r`Every term times every term, then combine like terms.`, r`$(x-7)(x+5)=x^2-2x-35$`],
      ["Square a binomial", r`$(a\pm b)^2=a^2\pm2ab+b^2$. The middle term is required.`, r`$(3x+5)^2=9x^2+30x+25$`],
    ],
    caption: r`Add and subtract: only coefficients change. Multiply: coefficients multiply and exponents add.`,
  },
  practice: [
    "u2.poly-operations.add-subtract",
    "u2.poly-operations.multiply",
    "u2.poly-operations.area-volume-word",
    "u2.poly-classify.name-it",
    "u2.poly-classify.leading-coefficient",
  ],
};
