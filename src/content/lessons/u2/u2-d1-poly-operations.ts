import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d1-poly-operations",
  objectives: [
    "I can find the degree of a term (the sum of its exponents) and the degree and leading coefficient of a polynomial.",
    "I can write a polynomial in standard form and name it by degree and number of terms.",
    "I can add and subtract polynomials by combining like terms, distributing the minus sign.",
    "I can multiply monomials, binomials and trinomials, including squaring a binomial.",
  ],
  intuition: r`A polynomial is a sum of terms like $4x^3$ or $-7xy^2$, where every exponent is a whole number. Like terms are the same 'kind of thing' (the same variables with the same exponents), so you can only add them the way you add apples to apples: the amount changes, the kind does not. Multiplying works the opposite way: coefficients multiply, but exponents add, because $x^2\cdot x^3$ is five factors of $x$ in a row.`,
  vocabulary: [
    { term: "Term", definition: r`One piece of an expression that is added or subtracted, such as $-7xy^2$.` },
    { term: "Coefficient", definition: r`The number multiplied by the variables in a term. In $-7xy^2$ it is $-7$.` },
    { term: "Degree of a term", definition: r`The **sum** of the exponents on all the variables in the term. $8x^4y^3$ has degree $7$; a constant has degree $0$.` },
    { term: "Degree of a polynomial", definition: r`The largest degree of any of its terms.` },
    { term: "Standard form", definition: r`Terms written from highest degree to lowest. Ties between terms of equal degree go in alphabetical order.` },
    { term: "Leading coefficient", definition: r`The coefficient of the first term once the polynomial is in standard form (keep its sign).` },
    { term: "Like terms", definition: r`Terms with exactly the same variables raised to exactly the same exponents. Only like terms can be combined.` },
    { term: "Monomial, binomial, trinomial", definition: r`A polynomial with 1, 2 or 3 terms. With 4 or more terms we say '4-term polynomial', '5-term polynomial' and so on.` },
  ],
  formulaIds: ["u2.degree-of-term", "u2.combine-like-terms", "u2.product-of-powers", "u2.binomial-square"],
  sections: [
    {
      id: "terms-and-degree",
      title: "Terms, coefficients and degree",
      body: r`A term is one piece of the expression between the plus and minus signs. Its **degree** is the sum of the exponents on all its variables, so $5xy$ is degree $2$ and $8x^4y^3$ is degree $7$.

The degree of the whole polynomial is the biggest term degree. You do **not** add the degrees of different terms.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Term", "Coefficient", "Degree of the term"],
          rows: [
            [r`$5xy$`, "5", "2"],
            [r`$8x^4y^3$`, "8", "7"],
            [r`$-x^2$`, "-1", "2"],
            [r`$12$`, "12", "0"],
          ],
        },
        caption: r`The degree counts every variable's exponent in that one term.`,
      },
      callout: { tone: "note", text: r`A polynomial only has whole-number exponents, with no variables in a denominator or under a radical. So $x^{-2}+3$ and $\sqrt{x}+1$ are not polynomials.` },
    },
    {
      id: "standard-form-naming",
      title: "Standard form and naming",
      body: r`Write the terms from the highest degree down. If two terms have the same degree, put them in alphabetical order, as in $6xy-3x-5y$. Only then read off the **leading coefficient**.

Name a polynomial by degree first, then by number of terms: a *cubic trinomial*, a *quintic binomial*, a *constant monomial*.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Degree", "Name", "Terms", "Name"],
          rows: [
            ["0", "constant", "1", "monomial"],
            ["1", "linear", "2", "binomial"],
            ["2", "quadratic", "3", "trinomial"],
            ["3", "cubic", "4", "4-term polynomial"],
            ["4", "quartic", "5", "5-term polynomial"],
            ["5", "quintic", "6 or more", "n-term polynomial"],
          ],
        },
        caption: r`The left two columns (degree) and the right two columns (number of terms) are independent: a cubic can have any number of terms. Degree 6 and up are said '6th degree', '7th degree', and so on.`,
      },
      callout: { tone: "teacher", text: r`Mr. Gloade names polynomials as '[degree name] [term-count name]', for example 'cubic polynomial of 4 terms' or 'quintic binomial', and a bare number such as $-10$ is a 'constant monomial'.` },
    },
    {
      id: "adding-subtracting",
      title: "Adding and subtracting",
      body: r`Combine **like terms** by adding or subtracting their coefficients. The variable part stays exactly the same, so $5x+7x=12x$ (not $12x^2$).

For subtraction, write the second polynomial in parentheses and flip **every** sign inside it before combining.`,
      callout: { tone: "warning", text: r`$8j^2-7j^3$ and $6a^2b^7+14a^7b^2$ cannot be combined. The exponents (or which variable carries them) differ.` },
    },
    {
      id: "multiplying",
      title: "Multiplying polynomials",
      body: r`Multiply every term of the first polynomial by every term of the second. Multiply the coefficients and **add** the exponents of the same variable. Then collect like terms.

An area model keeps track of the pieces. For $(x+5)(x+3)$ the four boxes are $x^2,\ 3x,\ 5x,\ 15$.`,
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
        caption: r`$(x+5)(x+3)=x^2+3x+5x+15=x^2+8x+15$`,
      },
      callout: { tone: "tip", text: r`Squaring a binomial means writing it twice. $(3x+5)^2=(3x+5)(3x+5)=9x^2+30x+25$. The middle term $2ab$ is never optional.` },
    },
  ],
  examples: [
    {
      id: "ex-standard-name",
      title: "Standard form and name",
      difficulty: 1,
      problem: r`Write $3x-5x^4+2+x^2$ in standard form. Name it, and state the leading coefficient.`,
      steps: [
        { text: "List the degree of each term.", math: r`3x:\ 1,\quad -5x^4:\ 4,\quad 2:\ 0,\quad x^2:\ 2` },
        { text: "Order the terms from highest degree to lowest.", math: r`-5x^4+x^2+3x+2` },
        { text: "The largest degree is 4 and there are four terms.", math: r`\text{quartic polynomial of 4 terms}` },
        { text: "The leading coefficient is the coefficient of the first term, with its sign.", math: r`-5` },
      ],
      answer: r`$-5x^4+x^2+3x+2$, a quartic polynomial of 4 terms with leading coefficient $-5$.`,
    },
    {
      id: "ex-subtract",
      title: "Subtracting polynomials",
      difficulty: 2,
      problem: r`Simplify $(5x^2-3x+4)-(2x^2+x-9)$.`,
      steps: [
        { text: "Distribute the minus sign to every term in the second polynomial.", math: r`5x^2-3x+4-2x^2-x+9` },
        { text: "Group the like terms.", math: r`(5x^2-2x^2)+(-3x-x)+(4+9)` },
        { text: "Combine the coefficients.", math: r`3x^2-4x+13` },
      ],
      answer: r`$3x^2-4x+13$, a quadratic trinomial.`,
    },
    {
      id: "ex-binomial-trinomial",
      title: "Binomial times trinomial",
      difficulty: 3,
      problem: r`Multiply $(2x-3)(x^2+4x-5)$.`,
      steps: [
        { text: "Distribute $2x$ across the trinomial.", math: r`2x\cdot x^2+2x\cdot 4x+2x\cdot(-5)=2x^3+8x^2-10x` },
        { text: "Distribute $-3$ across the trinomial.", math: r`-3\cdot x^2-3\cdot 4x-3\cdot(-5)=-3x^2-12x+15` },
        { text: "Add the two rows and group like terms.", math: r`2x^3+(8x^2-3x^2)+(-10x-12x)+15` },
        { text: "Combine.", math: r`2x^3+5x^2-22x+15` },
      ],
      answer: r`$2x^3+5x^2-22x+15$, a cubic polynomial of 4 terms.`,
    },
    {
      id: "ex-two-variable-square",
      title: "A two-variable square, then naming",
      difficulty: 4,
      problem: r`Expand $(3x-4y)^2$, then name the result and give the degree of each term.`,
      steps: [
        { text: "Write the square as two copies and distribute, or use $a^2-2ab+b^2$ with $a=3x$ and $b=4y$.", math: r`(3x)^2-2(3x)(4y)+(4y)^2` },
        { text: "Square the first and last terms, including their coefficients.", math: r`9x^2\quad\text{and}\quad 16y^2` },
        { text: "The middle term is twice the product, with the sign from the minus.", math: r`-2(3x)(4y)=-24xy` },
        { text: "Write the result. The terms have degrees $2$, $2$ and $1+1=2$, so every term has degree $2$.", math: r`9x^2-24xy+16y^2` },
      ],
      answer: r`$9x^2-24xy+16y^2$, a quadratic trinomial. Alphabetical order puts $x^2$ before $xy$ before $y^2$.`,
    },
    {
      id: "ex-trinomial-product",
      title: "Trinomial times trinomial",
      difficulty: 5,
      problem: r`Multiply $(2n^2-3n+1)(n^2+4n-2)$ and name the product.`,
      steps: [
        { text: "Distribute $2n^2$.", math: r`2n^4+8n^3-4n^2` },
        { text: "Distribute $-3n$.", math: r`-3n^3-12n^2+6n` },
        { text: "Distribute $1$.", math: r`n^2+4n-2` },
        { text: "Add the three rows and combine like terms by degree.", math: r`2n^4+(8-3)n^3+(-4-12+1)n^2+(6+4)n-2` },
        { text: "Simplify the coefficients.", math: r`2n^4+5n^3-15n^2+10n-2` },
      ],
      answer: r`$2n^4+5n^3-15n^2+10n-2$, a quartic polynomial of 5 terms with leading coefficient $2$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-degree",
      afterSection: "standard-form-naming",
      question: {
        prompt: r`What is the degree of the term $8x^4y^3$?`,
        answer: { kind: "numeric", value: 7, exact: "7" },
        answerDisplay: "7",
        hints: [r`For one term with several variables, look at every exponent, not just the biggest.`, r`Add the exponents on $x$ and on $y$.`],
        solution: [
          { text: "Add the exponents of all the variables in the term.", math: "4+3=7" },
        ],
        distractors: [
          { value: "4", misconception: "concept-misread", feedback: "That is just the largest exponent. The degree of a term is the sum of all its exponents." },
          { value: "12", misconception: "exponent-rules", feedback: "That multiplies the exponents. Add them." },
        ],
      },
    },
    { id: "cp-name", afterSection: "standard-form-naming", question: { templateId: "u2.poly-classify.name-it", difficulty: 2 } },
    {
      id: "cp-multiply",
      afterSection: "multiplying",
      question: {
        prompt: r`Multiply and write in standard form: $(x-6)(x+2)$.`,
        answer: { kind: "expression", expr: "x^2-4*x-12", variables: ["x"], form: "expanded", display: "x^2-4x-12" },
        answerDisplay: "x^2-4x-12",
        hints: [r`Distribute: every term of $(x-6)$ times every term of $(x+2)$.`, r`You get $x^2+2x-6x-12$. Combine the middle terms.`],
        solution: [
          { text: "Distribute.", math: r`x\cdot x+x\cdot 2-6\cdot x-6\cdot 2` },
          { text: "Combine like terms.", math: r`x^2-4x-12` },
        ],
        inputHint: "Type with ^ for exponents, like x^2-4x-12.",
      },
    },
    { id: "cp-add-sub", afterSection: "adding-subtracting", question: { templateId: "u2.poly-operations.add-subtract", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`$5x+7x=12x^2$`,
      why: r`Adding like terms counts how many of the same kind you have, so only the coefficients add. $5x+7x$ is five $x$'s plus seven $x$'s, which is twelve $x$'s.`,
      fix: r`Add coefficients, keep the variable part exactly as it is. Only multiplication adds exponents.`,
      id: "exponent-rules",
    },
    {
      mistake: r`$(3x+5)^2=9x^2+25$`,
      why: r`Squaring means multiplying the binomial by itself, which creates two cross terms ($15x$ and $15x$) that were dropped.`,
      fix: r`Write $(3x+5)(3x+5)$ and distribute, or use $a^2+2ab+b^2$: $9x^2+30x+25$.`,
      id: "distribution",
    },
    {
      mistake: r`$(4x-1)-(2x-5)=2x-6$`,
      why: r`The minus sign applies to the whole second polynomial. $-(2x-5)=-2x+5$, so the $-5$ becomes $+5$.`,
      fix: r`Rewrite the subtraction with every sign flipped before you combine: $4x-1-2x+5=2x+4$.`,
      id: "sign-error",
    },
    {
      mistake: r`Saying $8x^4y^3$ is a 4th-degree term, or that $3x^2+5x^4$ has degree $6$.`,
      why: r`The degree of one term is the sum of its exponents. The degree of a polynomial is the largest term degree, not the sum of them.`,
      fix: r`$8x^4y^3$: $4+3=7$. $3x^2+5x^4$: the degrees are $2$ and $4$, so the degree is $4$.`,
      id: "concept-misread",
    },
    {
      mistake: r`Reading the leading coefficient of $3x-5x^4+2$ as $3$.`,
      why: r`The leading coefficient belongs to the term of highest degree, which is only visible after writing the polynomial in standard form.`,
      fix: r`Reorder first: $-5x^4+3x+2$. The leading coefficient is $-5$.`,
    },
  ],
  practice: {
    templateIds: [
      "u2.poly-operations.add-subtract",
      "u2.poly-operations.multiply",
      "u2.poly-operations.area-volume-word",
      "u2.poly-classify.name-it",
      "u2.poly-classify.leading-coefficient",
      "f.exponent-rules.simplify",
    ],
  },
  mastery: {
    templateIds: ["u2.poly-operations.add-subtract", "u2.poly-operations.multiply", "u2.poly-classify.name-it", "u2.poly-classify.leading-coefficient", "u2.poly-operations.area-volume-word"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade's guided notes define a term by what is added or subtracted, give the degree of a term as the **sum of all the exponents** (a constant is degree 0), and have you put polynomials in standard form before naming them. Naming is '[degree] [number of terms]' with '4th term polynomial', '5th term polynomial' beyond three terms. For subtraction he writes the second polynomial in parentheses and flips every sign; some students write $0x^n$ placeholders for terms that cancel. Homework covers naming (exponents up to 6), addition, subtraction, multiplication including $(3x+5)^2$ and a trinomial times a trinomial, plus a block of simplify-only items with two variables.`,
  corrections: [
    {
      source: "Day 1 Polynomial Operations Notes key.pdf, p. 1",
      issue: r`The notes define a term as 'the number of expressions combined by addition or subtraction' and a polynomial as 'a sum of terms', with no mention that exponents must be whole numbers and that variables cannot be in denominators or under radicals.`,
      correction: r`A term is one of the expressions being added. A polynomial additionally has whole-number (non-negative integer) exponents on its variables, with no variable in a denominator or radicand. That is what this lesson uses.`,
    },
  ],
};
