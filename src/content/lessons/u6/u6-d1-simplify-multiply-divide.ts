import type { LessonContent } from "@/lib/content/types";

const T = String.raw;

export const content: LessonContent = {
  lessonId: "u6-d1-simplify-multiply-divide",
  objectives: [
    "I can factor the numerator and denominator completely (GCF first) and cancel common factors to simplify a rational expression.",
    "I can list the excluded values of an expression from its ORIGINAL denominators before I cancel anything.",
    "I can multiply rational expressions by factoring everything and cancelling across the numerators and denominators.",
    "I can divide rational expressions by flipping the second fraction, and I know that its numerator becomes a new restriction.",
    "I can spot opposite binomials such as $(3-x)$ and $(x-3)$ and the sum and difference of cubes inside rational expressions.",
  ],
  intuition: T`A rational expression is a fraction whose top and bottom are polynomials, and it behaves exactly like a numeric fraction. You simplify $\frac{6}{15}$ by seeing $\frac{2\cdot 3}{5\cdot 3}$ and cancelling the shared factor $3$. Algebra works the same way, so the whole skill is to factor until the shared factors show themselves. You can only cancel factors (things multiplied together), never terms (things added together).`,
  vocabulary: [
    { term: "Rational expression", definition: T`A fraction $\frac{N(x)}{D(x)}$ where $N$ and $D$ are polynomials and $D$ is not the zero polynomial.` },
    { term: "Excluded value (restriction)", definition: T`A value of $x$ that makes a denominator equal $0$. The expression is not defined there. Written like $x\neq 3$.` },
    { term: "Factor", definition: T`A piece that is multiplied. In $(x+2)(x-5)$ the factors are $(x+2)$ and $(x-5)$. The terms of $x+2$ are $x$ and $2$, and they cannot be cancelled one at a time.` },
    { term: "Greatest common factor (GCF)", definition: T`The largest expression that divides every term. Pull it out first, because it can hide a common binomial factor.` },
    { term: "Reciprocal", definition: T`The flipped fraction. The reciprocal of $\frac{A}{B}$ is $\frac{B}{A}$. Dividing by a fraction means multiplying by its reciprocal.` },
    { term: "Opposite binomials", definition: T`Two binomials that differ only in sign order, like $(a-x)$ and $(x-a)$. They are negatives of each other: $a-x=-(x-a)$.` },
  ],
  formulaIds: ["u6.excluded-values", "u6.cancel-factors", "u6.multiply-rational", "u6.divide-rational", "u6.opposite-binomials", "u6.cubes-factoring"],
  sections: [
    {
      id: "numbers-first",
      title: "It is just fraction arithmetic",
      body: T`Start with numbers. To simplify $\frac{12}{18}$ you write $\frac{2\cdot 6}{3\cdot 6}$ and the $6$'s cancel, leaving $\frac{2}{3}$.

A rational expression is the same idea with polynomials. The only new job is **factoring**, because the shared piece is usually hidden inside a trinomial or a difference of squares.`,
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
      },
      callout: { tone: "warning", text: T`You may cancel a shared **factor** only. In $\frac{x+5}{x}$ nothing cancels, because $x$ is a term of the top, not a factor of it.` },
    },
    {
      id: "excluded-values",
      title: "Excluded values come first",
      body: T`A fraction is not defined when its denominator is $0$. So before you cancel anything, set each ORIGINAL denominator equal to $0$ and list the values of $x$ that are not allowed.

For $\frac{x^2-9}{x^2+5x+6}$ the denominator factors as $(x+2)(x+3)$, so $x\neq -2$ and $x\neq -3$. Notice that $x=-3$ is still excluded even though the factor $(x+3)$ cancels.`,
      visual: {
        kind: "rational-explorer",
        props: { numeratorRoots: [2], denominatorRoots: [2, -3], leading: 1 },
        caption: T`The factor $(x-2)$ cancels, but the graph still has a gap (a hole) at $x=2$. A cancelled factor still leaves a restriction.`,
      },
      callout: { tone: "teacher", text: T`Mr. Gloade's slides list "state any restrictions on the domain" as step 1, and his Kuta answer keys list the excluded values as a set built from every zero of every original denominator.` },
    },
    {
      id: "simplify-steps",
      title: "Simplify: factor, then cancel",
      body: T`Use the same steps every time.

1. State the excluded values.
2. Factor the GCF out of every polynomial.
3. Factor what is left (trinomials, difference of squares, cubes).
4. Cancel factors that appear on both the top and the bottom.
5. Reduce the numeric coefficients and leave the answer factored.

Pulling out the GCF first matters. In $\frac{2x^2-2x-12}{4x(x-3)}$ the top is $2(x^2-x-6)=2(x-3)(x+2)$, and only after that can you see the $(x-3)$.`,
    },
    {
      id: "opposites-cubes",
      title: "Opposite factors and cubes",
      body: T`Two special situations show up in Honors problems.

**Opposite binomials.** $(3-x)$ and $(x-3)$ look alike but are negatives of each other, so $\frac{3-x}{x-3}=-1$. Factor a $-1$ out of one of them to make them match.

**Sum and difference of cubes.** $a^3+b^3=(a+b)(a^2-ab+b^2)$ and $a^3-b^3=(a-b)(a^2+ab+b^2)$. The trinomial piece does not factor over the reals, so it never cancels with anything except an identical copy of itself.`,
      callout: { tone: "tip", text: T`Same-sign trap: in $x^3-8=(x-2)(x^2+2x+4)$ the trinomial has a $+$ in front of $2x$ and a $+$ before the $4$. The signs are "same, opposite, always positive" (SOAP).` },
    },
    {
      id: "multiply",
      title: "Multiply: factor everything, cancel across",
      body: T`Multiplying needs no common denominator. Write each numerator and denominator in factored form, then cancel any factor on the top against any factor on the bottom, even if they came from different fractions.

Then multiply what is left across. Leave the answer in factored form. If every factor cancels, the answer is $1$.`,
    },
    {
      id: "divide",
      title: "Divide: flip the second fraction",
      body: T`To divide, circle the divisor, flip it, and change the problem into a multiplication. Only the second fraction flips.

**Restrictions need extra care.** Once you flip, the divisor's numerator moves into a denominator. If it equals $0$, the original division would be by $0$. So the excluded values are the zeros of: both original denominators AND the numerator of the divisor.`,
      callout: { tone: "warning", text: T`Flip the second fraction, not the first. And do not forget the numerator of the divisor when you list the excluded values.` },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Difference of squares over a trinomial",
      difficulty: 1,
      problem: T`Simplify $\dfrac{x^2-9}{x^2+5x+6}$ and state the excluded values.`,
      steps: [
        { text: "Factor the denominator and set each factor to zero to find the excluded values.", math: T`x^2+5x+6=(x+2)(x+3)\quad\Rightarrow\quad x\neq -2,\ x\neq -3` },
        { text: "Factor the numerator. It is a difference of squares.", math: T`x^2-9=(x-3)(x+3)` },
        { text: "Write the whole fraction in factored form.", math: T`\frac{(x-3)(x+3)}{(x+2)(x+3)}` },
        { text: "Cancel the common factor $(x+3)$.", math: T`\frac{x-3}{x+2}` },
      ],
      answer: T`$\dfrac{x-3}{x+2}$, with $x\neq -2,\,-3$`,
    },
    {
      id: "e2",
      title: "A GCF hides the common factor",
      difficulty: 2,
      problem: T`Simplify $\dfrac{2x^2-2x-12}{4x(x-3)}$ and state the excluded values.`,
      steps: [
        { text: "The denominator is already factored. Its zeros give the restrictions.", math: T`4x(x-3)=0\quad\Rightarrow\quad x\neq 0,\ x\neq 3` },
        { text: "Pull the GCF $2$ out of the numerator first.", math: T`2x^2-2x-12=2(x^2-x-6)` },
        { text: "Now factor the trinomial.", math: T`2(x-3)(x+2)` },
        { text: "Cancel $(x-3)$, then reduce the numbers $\\tfrac{2}{4}=\\tfrac{1}{2}$.", math: T`\frac{2(x-3)(x+2)}{4x(x-3)}=\frac{x+2}{2x}` },
      ],
      answer: T`$\dfrac{x+2}{2x}$, with $x\neq 0,\,3$`,
    },
    {
      id: "e3",
      title: "Multiplying four polynomials",
      difficulty: 3,
      problem: T`Multiply and simplify: $\dfrac{x^2-x-12}{x^2-4}\cdot\dfrac{x^2+5x+6}{x^2-9}$. State the excluded values.`,
      steps: [
        { text: "Factor all four polynomials.", math: T`\frac{(x-4)(x+3)}{(x-2)(x+2)}\cdot\frac{(x+2)(x+3)}{(x-3)(x+3)}` },
        { text: "The original denominators are $(x-2)(x+2)$ and $(x-3)(x+3)$, so the excluded values are $x\\neq \\pm 2$ and $x\\neq \\pm 3$." },
        { text: "Cancel across the fractions. $(x+2)$ appears once on top and once on the bottom, and so does $(x+3)$, so one copy of each cancels.", math: T`\frac{(x-4)\,(x+3)\,\cancel{(x+2)}\,\cancel{(x+3)}}{(x-2)\,\cancel{(x+2)}\,(x-3)\,\cancel{(x+3)}}` },
        { text: "Multiply what is left and keep it factored.", math: T`\frac{(x-4)(x+3)}{(x-2)(x-3)}` },
      ],
      answer: T`$\dfrac{(x-4)(x+3)}{(x-2)(x-3)}$, with $x\neq \pm 2,\ \pm 3$`,
    },
    {
      id: "e4",
      title: "Division with a difference of cubes",
      difficulty: 4,
      problem: T`Divide: $\dfrac{x^3-8}{x^2-4}\div\dfrac{x^2+2x+4}{x^2+4x+4}$. State the excluded values.`,
      steps: [
        { text: "Factor everything. The first numerator is a difference of cubes.", math: T`\frac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}\div\frac{x^2+2x+4}{(x+2)^2}` },
        { text: "Restrictions come from the ORIGINAL denominators, $(x-2)(x+2)$ and $(x+2)^2$, and from the zeros of the divisor's numerator. The trinomial $x^2+2x+4$ is never $0$ for real $x$, so it adds nothing.", math: T`x\neq 2,\quad x\neq -2` },
        { text: "Flip the second fraction (only the second) and change to multiplication.", math: T`\frac{(x-2)(x^2+2x+4)}{(x-2)(x+2)}\cdot\frac{(x+2)^2}{x^2+2x+4}` },
        { text: "Cancel $(x-2)$, $(x^2+2x+4)$ and one copy of $(x+2)$.", math: T`\frac{\cancel{(x-2)}\,\cancel{(x^2+2x+4)}\,(x+2)\cancel{(x+2)}}{\cancel{(x-2)}\,\cancel{(x+2)}\,\cancel{(x^2+2x+4)}}=x+2` },
        { text: "The answer $x+2$ looks fine at $x=2$, but the original problem was not defined there, so the restriction stays." },
      ],
      answer: T`$x+2$, with $x\neq 2,\,-2$`,
    },
  ],
  checkpoints: [
    {
      id: "cp-excluded",
      afterSection: "excluded-values",
      question: {
        prompt: T`List every excluded value of $\dfrac{x+1}{(x-4)(x+6)}$. Enter them separated by commas.`,
        answer: { kind: "set", values: [4, -6], exact: ["4", "-6"] },
        answerDisplay: T`x=4,\ x=-6`,
        hints: [T`Set each factor of the denominator equal to $0$.`, T`$x-4=0$ gives $x=4$. What does $x+6=0$ give?`],
        solution: [
          { text: "Set each denominator factor equal to zero.", math: T`x-4=0,\quad x+6=0` },
          { text: "Solve each one.", math: T`x=4,\quad x=-6` },
        ],
        distractors: [{ value: "-4, 6", misconception: "sign-error", feedback: T`Check the signs: $x-4=0$ means $x=+4$.` }],
        inputHint: "Example: 2, -5",
      },
    },
    { id: "cp-simplify", afterSection: "simplify-steps", question: { templateId: "u6.simplify-rational.cancel", difficulty: 2 } },
    {
      id: "cp-cancel-terms",
      afterSection: "opposites-cubes",
      question: {
        prompt: T`Simplify $\dfrac{x^2-16}{x^2+x-12}$.`,
        answer: { kind: "expression", expr: "(x-4)/(x-3)", variables: ["x"], mustBeDefinedAt: [-4] },
        answerDisplay: T`\frac{x-4}{x-3}`,
        hints: [T`Factor both the top (difference of squares) and the bottom (trinomial).`, T`$x^2+x-12=(x+4)(x-3)$.`],
        solution: [
          { text: "Factor both polynomials.", math: T`\frac{(x-4)(x+4)}{(x+4)(x-3)}` },
          { text: "Cancel the common factor $(x+4)$.", math: T`\frac{x-4}{x-3}` },
        ],
        distractors: [{ value: "-16/(x-12)", misconception: "fraction-arithmetic", feedback: T`That cancelled the $x^2$ TERMS. Only common factors cancel. Factor first.` }],
        inputHint: "Type a fraction like (x+1)/(x-2)",
      },
    },
    { id: "cp-multiply", afterSection: "multiply", question: { templateId: "u6.multiply-divide-rational.multiply", difficulty: 2 } },
    { id: "cp-divide", afterSection: "divide", question: { templateId: "u6.multiply-divide-rational.divide", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: T`Cancelling terms: $\dfrac{x+5}{x}=5$ or $\dfrac{x^2+4}{x^2+9}=\dfrac{4}{9}$.`,
      why: T`Cancelling means dividing the top and bottom by a common FACTOR. $x$ is added to $5$, so it is not a factor of $x+5$.`,
      fix: T`Factor first. If you cannot write the top and bottom as products with a shared piece, nothing cancels.`,
      id: "fraction-arithmetic",
    },
    {
      mistake: T`Not pulling out the GCF first, then deciding the fraction "does not simplify".`,
      why: T`A numeric GCF such as $2$ can hide a trinomial whose factors match the denominator. $2x^2-2x-12$ looks stuck until you see $2(x-3)(x+2)$.`,
      fix: T`Always factor the GCF out of every polynomial before trying to factor anything else.`,
      id: "factoring-error",
    },
    {
      mistake: T`Finding the excluded values from the simplified answer. For $\frac{(x-3)(x+3)}{(x+2)(x+3)}=\frac{x-3}{x+2}$ writing only $x\neq -2$.`,
      why: T`The original expression is not defined at $x=-3$ either. Cancelling does not make it defined.`,
      fix: T`Write the restrictions from the ORIGINAL denominators before you cancel.`,
      id: "domain-restriction",
    },
    {
      mistake: T`In a division, forgetting that the divisor's numerator is also restricted, or flipping the first fraction.`,
      why: T`Dividing by $\frac{C}{D}$ means multiplying by $\frac{D}{C}$, and $C=0$ would be division by $0$. Only the second fraction is flipped.`,
      fix: T`Circle the divisor, flip only it, and list zeros of all three polynomials that were ever in a denominator.`,
      id: "domain-restriction",
    },
    {
      mistake: T`Treating $(3-x)$ and $(x-3)$ as equal and cancelling them to get $1$.`,
      why: T`They are opposites: $3-x=-(x-3)$. Cancelling them gives $-1$, not $1$.`,
      fix: T`Factor $-1$ out of one binomial so they match, and keep track of the sign.`,
      id: "sign-error",
    },
    {
      mistake: T`Trying to factor $x^2+2x+4$ (or $x^2+3x+9$) and cancelling pieces of it.`,
      why: T`The trinomial left by a sum or difference of cubes has no real factors. It cancels only against an identical trinomial.`,
      fix: T`Check the discriminant $b^2-4ac$. If it is negative, leave the trinomial alone.`,
      id: "factoring-error",
    },
  ],
  practice: {
    templateIds: [
      "u6.rational-domain.excluded",
      "u6.rational-domain.select",
      "u6.rational-domain.interval",
      "u6.simplify-rational.cancel",
      "u6.simplify-rational.special",
      "u6.simplify-rational.valid-step",
      "u6.multiply-divide-rational.multiply",
      "u6.multiply-divide-rational.divide",
    ],
  },
  mastery: {
    templateIds: [
      "u6.rational-domain.excluded",
      "u6.simplify-rational.cancel",
      "u6.simplify-rational.special",
      "u6.multiply-divide-rational.multiply",
      "u6.multiply-divide-rational.divide",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: T`Mr. Gloade's rule list is: state restrictions, factor (GCF first), cancel like factors top and bottom, reduce coefficients. His boxed answers are in **factored form**, so you can leave $\frac{(x-4)(x+3)}{(x-2)(x-3)}$ unmultiplied. For division he circles the divisor, flips it, and cancels across. His Kuta practice sheets (10 multiply, 10 divide) ask you to state the excluded values on every problem, and the answer key builds that set from every zero of every original denominator. The Honors examples include a sum or difference of cubes (a margin note points back to the polynomial unit). He calls these objects "rational functions" and "rational expressions" interchangeably.`,
  corrections: [
    {
      source: "Your study guide — Unit 6, Day 1 multiply example; Day 2 add and subtract examples; Day 6 practice answer 2",
      issue: "The worked examples drop the restrictions the guide's own step 3 asks for.",
      correction: "Keep every excluded value: $\\dfrac{x}{x+2}\\cdot\\dfrac{x^2-4}{x^2}=\\dfrac{x-2}{x}$ with $x\\ne0,-2$; the subtract example needs $x\\ne-3$; $\\dfrac1x+\\dfrac{2}{x+1}=\\dfrac{3x+1}{x(x+1)}$ needs $x\\ne0,-1$. Restrictions come from every original denominator.",
    },
    {
      source: "Day 1 Rational Operations Notes.pdf, pages 1-2 (simplify and multiply keys) and Unit 6 Day 1.pptx",
      issue: T`The slides make "state any restrictions on the domain" step 1, but the handwritten examples cancel factors (for example, multiply example 4 cancels everything to $1$) without listing excluded values. Written alone, "$=1$" suggests the expression equals $1$ for every $x$.`,
      correction: T`The result equals $1$ only for $x$ not equal to a zero of an original denominator. This app lists the excluded values next to every simplified answer, matching the slides.`,
    },
    {
      source: "Handwritten notes pages in Day 1, 2, 3, 6-7 (headers read \"Unit 5\")",
      issue: T`The notes are headed "Unit 5" (the old numbering) although the unit is now Unit 6.`,
      correction: T`Treat them as Unit 6. This is a labeling difference only; the mathematics is unaffected.`,
    },
  ],
};
