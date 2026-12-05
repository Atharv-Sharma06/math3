import type { LessonContent } from "@/lib/content/types";

const T = String.raw;

export const content: LessonContent = {
  lessonId: "u6-d2-add-subtract",
  objectives: [
    "I can find the least common denominator (LCD) of polynomial denominators by factoring them.",
    "I can rewrite each rational expression over the LCD, then add or subtract the numerators.",
    "I can distribute a subtraction sign over the whole second numerator.",
    "I can recognise opposite binomials like $(3-x)$ and $(x-3)$ and use a factor of $-1$ to get a common denominator.",
    "I can simplify a complex fraction by combining the top and bottom into single fractions and then dividing.",
  ],
  intuition: T`You cannot add $\frac{1}{4}+\frac{1}{6}$ by adding tops and bottoms. You first rewrite both fractions so they have the same size pieces, the LCD of $12$, and only then add the pieces. Rational expressions work the same way. Factor each denominator, build the smallest expression that contains every factor, rewrite each fraction over it, and combine the numerators.`,
  vocabulary: [
    { term: "Least common denominator (LCD)", definition: T`The simplest expression that every denominator divides into. Build it from each distinct factor, using the highest power it appears with.` },
    { term: "Equivalent fraction", definition: T`A fraction with the same value written over a new denominator, made by multiplying the top and bottom by the same nonzero expression.` },
    { term: "Complex fraction", definition: T`A fraction whose numerator, denominator, or both contain fractions. The big fraction bar means "divide".` },
    { term: "Opposite binomials", definition: T`Binomials like $(a-x)$ and $(x-a)$. They are negatives: $a-x=-(x-a)$.` },
  ],
  formulaIds: ["u6.add-rational", "u6.lcd-build", "u6.opposite-binomials", "u6.complex-fraction"],
  sections: [
    {
      id: "same-size-pieces",
      title: "Why you need a common denominator",
      body: T`Multiplying and dividing never needed matching denominators, but adding and subtracting do. The denominator tells the size of the pieces, and you can only add pieces of the same size.

With numbers: $\frac{1}{4}+\frac{1}{6}=\frac{3}{12}+\frac{2}{12}=\frac{5}{12}$. The LCD $12$ is the smallest number both $4$ and $6$ divide into.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["", "Numbers", "Algebra"],
          rows: [
            ["Different denominators", "$\\frac{1}{4}+\\frac{1}{6}$", "$\\frac{1}{x}+\\frac{1}{x+1}$"],
            ["Rewrite over the LCD", "$\\frac{3}{12}+\\frac{2}{12}$", "$\\frac{x+1}{x(x+1)}+\\frac{x}{x(x+1)}$"],
            ["Combine numerators", "$\\frac{5}{12}$", "$\\frac{2x+1}{x(x+1)}$"],
          ],
        },
      },
    },
    {
      id: "build-lcd",
      title: "Build the LCD by factoring",
      body: T`Factor every denominator completely. The LCD contains each **distinct** factor once, raised to the highest power it has in any denominator.

Example: for $x^2-x-6=(x-3)(x+2)$ and $x^2+x-2=(x+2)(x-1)$, the LCD is $(x-3)(x+2)(x-1)$. The shared factor $(x+2)$ appears only once.`,
      callout: { tone: "teacher", text: T`Mr. Gloade leaves the LCD in factored form and writes the excluded values next to it, for example $x\neq -1,\,-3$. Only the numerator is multiplied out.` },
    },
    {
      id: "rewrite-combine",
      title: "Rewrite, combine, then simplify",
      body: T`Follow five steps.

1. Factor the denominators.
2. Multiply each fraction's top and bottom by whatever its denominator is missing from the LCD.
3. Add or subtract the numerators.
4. Factor the new numerator and cancel if you can.
5. Reduce coefficients and leave the denominator factored.

When you subtract, put the entire second numerator in parentheses first: $(x+4)-(x-3)=x+4-x+3$, not $x+4-x-3$.`,
      visual: {
        kind: "graphing-calculator",
        props: { initial: ["1/x+1/(x+1)", "(2*x+1)/(x*(x+1))"] },
        caption: T`A check you can use on any problem. Graph the original sum and your answer. If they trace the same curve, your algebra is right.`,
      },
    },
    {
      id: "opposites",
      title: "Opposite denominators",
      body: T`If one denominator is $(x-3)$ and another is $(3-x)$, they are not new, unrelated factors. They are opposites. Rewrite $(3-x)$ as $-(x-3)$ and move the negative to the numerator.

For example $\frac{5}{3-x}=\frac{5}{-(x-3)}=\frac{-5}{x-3}$. Now both fractions share the denominator $(x-3)$.`,
      callout: { tone: "teacher", text: T`In class this is the "rewrite!" step: flip the sign of the denominator binomial and flip the sign of the numerator at the same time.` },
    },
    {
      id: "complex-fractions",
      title: "Complex fractions",
      body: T`A complex fraction has fractions inside its numerator or denominator. Treat the long fraction bar as a division sign.

Simplify the top into a single fraction, simplify the bottom into a single fraction, then divide by flipping the bottom one and multiplying. Cancel factors at the end.`,
      callout: { tone: "tip", text: T`A shortcut: multiply the top and bottom of the whole complex fraction by the LCD of all the small fractions. Every inner fraction clears at once.` },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Same denominator",
      difficulty: 1,
      problem: T`Add and simplify: $\dfrac{x+5}{x^2-x-12}+\dfrac{2x+4}{x^2-x-12}$. State the excluded values.`,
      steps: [
        { text: "The denominators already match. Factor it to find the restrictions.", math: T`x^2-x-12=(x-4)(x+3)\quad\Rightarrow\quad x\neq 4,\ x\neq -3` },
        { text: "Add the numerators and keep the common denominator.", math: T`\frac{(x+5)+(2x+4)}{(x-4)(x+3)}=\frac{3x+9}{(x-4)(x+3)}` },
        { text: "Factor the numerator with its GCF.", math: T`3x+9=3(x+3)` },
        { text: "Cancel $(x+3)$.", math: T`\frac{3(x+3)}{(x-4)(x+3)}=\frac{3}{x-4}` },
      ],
      answer: T`$\dfrac{3}{x-4}$, with $x\neq 4,\,-3$`,
    },
    {
      id: "e2",
      title: "Two different linear denominators",
      difficulty: 2,
      problem: T`Subtract: $\dfrac{3}{x-2}-\dfrac{2}{x+4}$.`,
      steps: [
        { text: "The denominators share no factors, so the LCD is their product. The restrictions are $x\\neq 2,\\,-4$.", math: T`\text{LCD}=(x-2)(x+4)` },
        { text: "Multiply each fraction's top and bottom by the factor it is missing.", math: T`\frac{3(x+4)}{(x-2)(x+4)}-\frac{2(x-2)}{(x-2)(x+4)}` },
        { text: "Put the second numerator in parentheses so the subtraction reaches both of its terms.", math: T`\frac{3(x+4)-2(x-2)}{(x-2)(x+4)}=\frac{3x+12-2x+4}{(x-2)(x+4)}` },
        { text: "Combine like terms. The numerator $x+16$ does not factor, so we are done.", math: T`\frac{x+16}{(x-2)(x+4)}` },
      ],
      answer: T`$\dfrac{x+16}{(x-2)(x+4)}$, with $x\neq 2,\,-4$`,
    },
    {
      id: "e3",
      title: "A linear denominator and a quadratic that contains it",
      difficulty: 3,
      problem: T`Subtract: $\dfrac{2}{x-3}-\dfrac{x+7}{x^2-x-6}$.`,
      steps: [
        { text: "Factor the quadratic denominator.", math: T`x^2-x-6=(x-3)(x+2)\quad\Rightarrow\quad x\neq 3,\ x\neq -2` },
        { text: "The LCD is $(x-3)(x+2)$. Only the first fraction is missing a factor, $(x+2)$.", math: T`\frac{2(x+2)}{(x-3)(x+2)}-\frac{x+7}{(x-3)(x+2)}` },
        { text: "Combine the numerators, distributing the minus sign over $x+7$.", math: T`\frac{2x+4-(x+7)}{(x-3)(x+2)}=\frac{2x+4-x-7}{(x-3)(x+2)}=\frac{x-3}{(x-3)(x+2)}` },
        { text: "The numerator is now a copy of a denominator factor, so cancel.", math: T`\frac{1}{x+2}` },
      ],
      answer: T`$\dfrac{1}{x+2}$, with $x\neq 3,\,-2$`,
    },
    {
      id: "e4",
      title: "A complex fraction from a difference quotient",
      difficulty: 4,
      problem: T`Simplify $\dfrac{\frac{1}{x}-\frac{1}{3}}{x-3}$.`,
      steps: [
        { text: "Combine the small fractions in the numerator over the LCD $3x$.", math: T`\frac{1}{x}-\frac{1}{3}=\frac{3}{3x}-\frac{x}{3x}=\frac{3-x}{3x}` },
        { text: "The long bar means divide. Write the bottom $x-3$ as a fraction over $1$ and flip it.", math: T`\frac{3-x}{3x}\div\frac{x-3}{1}=\frac{3-x}{3x}\cdot\frac{1}{x-3}` },
        { text: "$(3-x)$ and $(x-3)$ are opposites, so $3-x=-(x-3)$.", math: T`\frac{-(x-3)}{3x(x-3)}` },
        { text: "Cancel $(x-3)$. The restrictions come from the original: $x\\neq 0$ and $x\\neq 3$.", math: T`-\frac{1}{3x}` },
      ],
      answer: T`$-\dfrac{1}{3x}$, with $x\neq 0,\,3$`,
    },
    {
      id: "e5",
      title: "Complex fraction with two different denominators",
      difficulty: 5,
      problem: T`Simplify $\dfrac{\frac{1}{x+2}+\frac{1}{x-2}}{\frac{1}{x+2}-\frac{1}{x-2}}$.`,
      steps: [
        { text: "Both small fractions use the LCD $(x+2)(x-2)$. Restrictions: $x\\neq 2,\\,-2$." },
        { text: "Combine the numerator.", math: T`\frac{(x-2)+(x+2)}{(x+2)(x-2)}=\frac{2x}{(x+2)(x-2)}` },
        { text: "Combine the denominator, being careful to distribute the minus sign.", math: T`\frac{(x-2)-(x+2)}{(x+2)(x-2)}=\frac{x-2-x-2}{(x+2)(x-2)}=\frac{-4}{(x+2)(x-2)}` },
        { text: "Divide: flip the bottom fraction and multiply.", math: T`\frac{2x}{(x+2)(x-2)}\cdot\frac{(x+2)(x-2)}{-4}` },
        { text: "Cancel the common factors and reduce $\\frac{2}{-4}$.", math: T`\frac{2x}{-4}=-\frac{x}{2}` },
      ],
      answer: T`$-\dfrac{x}{2}$, with $x\neq 2,\,-2$`,
    },
  ],
  checkpoints: [
    { id: "cp-lcd", afterSection: "build-lcd", question: { templateId: "u6.add-subtract-rational.lcd", difficulty: 2 } },
    {
      id: "cp-subtract",
      afterSection: "rewrite-combine",
      question: {
        prompt: T`Subtract and simplify: $\dfrac{4}{x+1}-\dfrac{3}{x-2}$.`,
        answer: { kind: "expression", expr: "(x-11)/((x+1)*(x-2))", variables: ["x"] },
        answerDisplay: T`\frac{x-11}{(x+1)(x-2)}`,
        hints: [T`The LCD is $(x+1)(x-2)$. Multiply the first fraction by $(x-2)$ and the second by $(x+1)$.`, T`Numerator: $4(x-2)-3(x+1)$. Distribute the minus to both terms.`],
        solution: [
          { text: "Rewrite over the LCD.", math: T`\frac{4(x-2)-3(x+1)}{(x+1)(x-2)}` },
          { text: "Distribute and combine.", math: T`\frac{4x-8-3x-3}{(x+1)(x-2)}=\frac{x-11}{(x+1)(x-2)}` },
        ],
        distractors: [{ value: "(x-5)/((x+1)*(x-2))", misconception: "sign-error", feedback: T`The minus sign must also change the $+3$ to $-3$: $-3(x+1)=-3x-3$.` }],
        inputHint: "Type a fraction like (x+1)/((x-2)*(x+3))",
      },
    },
    {
      id: "cp-opposites",
      afterSection: "opposites",
      question: {
        prompt: T`Simplify $\dfrac{3}{x-6}+\dfrac{5}{6-x}$.`,
        answer: { kind: "expression", expr: "-2/(x-6)", variables: ["x"] },
        answerDisplay: T`\frac{-2}{x-6}`,
        hints: [T`Rewrite $\frac{5}{6-x}$ as $\frac{-5}{x-6}$.`, T`Now both fractions share the denominator $x-6$.`],
        solution: [
          { text: "Flip the second denominator by factoring out $-1$.", math: T`\frac{5}{6-x}=\frac{-5}{x-6}` },
          { text: "Add the numerators over the common denominator.", math: T`\frac{3-5}{x-6}=\frac{-2}{x-6}` },
        ],
        distractors: [{ value: "8/(x-6)", misconception: "sign-error", feedback: T`$(6-x)$ is the OPPOSITE of $(x-6)$, so the $5$ must become $-5$.` }],
        inputHint: "Type a fraction like 2/(x-1)",
      },
    },
    { id: "cp-combine", afterSection: "opposites", question: { templateId: "u6.add-subtract-rational.combine", difficulty: 3 } },
    { id: "cp-complex", afterSection: "complex-fractions", question: { templateId: "u6.complex-fractions.simplify", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: T`Adding straight across: $\dfrac{a}{b}+\dfrac{c}{d}=\dfrac{a+c}{b+d}$.`,
      why: T`Pieces of different sizes cannot be counted together. Test with numbers: $\frac{1}{2}+\frac{1}{2}=1$, but $\frac{1+1}{2+2}=\frac{1}{2}$.`,
      fix: T`Rewrite over a common denominator first. Only the numerators are added.`,
      id: "fraction-arithmetic",
    },
    {
      mistake: T`Using the product of the denominators when they share a factor, and leaving a giant unsimplified answer.`,
      why: T`The product contains the shared factor twice. The LCD needs it only once, so the product is correct but not simplest.`,
      fix: T`Factor each denominator and take each distinct factor once at its highest power.`,
      id: "factoring-error",
    },
    {
      mistake: T`Forgetting to distribute the minus: $(x+4)-(x-3)$ becomes $x+4-x-3$.`,
      why: T`The minus sign applies to the whole second numerator, so $-(x-3)=-x+3$.`,
      fix: T`Always write the second numerator in parentheses with a minus in front, then distribute.`,
      id: "sign-error",
    },
    {
      mistake: T`Building the LCD for a whole-number term but multiplying only the fraction, e.g. leaving $5$ alone when combining $\frac{2}{x}+5$.`,
      why: T`A whole number is a fraction with denominator $1$. It needs the missing factor too: $5=\frac{5x}{x}$.`,
      fix: T`Write $5$ as $\frac{5}{1}$ and multiply its top and bottom by whatever it is missing.`,
      id: "fraction-arithmetic",
    },
    {
      mistake: T`Treating $(x-3)$ and $(3-x)$ as unrelated, so the LCD becomes $(x-3)(3-x)$.`,
      why: T`They are opposites, so one copy of $(x-3)$ is enough once you factor out a $-1$.`,
      fix: T`Rewrite $3-x$ as $-(x-3)$ and flip the sign of that fraction's numerator.`,
      id: "sign-error",
    },
    {
      mistake: T`Cancelling terms in the final answer, such as $\dfrac{x+3}{x+5}=\dfrac{3}{5}$.`,
      why: T`After combining you again have a sum on the top and bottom. Only a shared factor can cancel.`,
      fix: T`Factor the final numerator. If no factor matches the denominator, you are done.`,
      id: "fraction-arithmetic",
    },
  ],
  practice: {
    templateIds: [
      "u6.add-subtract-rational.combine",
      "u6.add-subtract-rational.lcd",
      "u6.complex-fractions.simplify",
      "u6.complex-fractions.nested",
      "u6.rational-domain.excluded",
      "u6.rational-domain.select",
    ],
  },
  mastery: {
    templateIds: [
      "u6.add-subtract-rational.combine",
      "u6.add-subtract-rational.lcd",
      "u6.complex-fractions.simplify",
      "u6.rational-domain.excluded",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: T`Mr. Gloade writes an add or subtract problem as a vertical set of steps: factor the denominators, write the multiplier above each fraction in a different color, build the LCD, then combine the numerators. He leaves the denominator in **factored form** and multiplies out only the numerator. For a reversed binomial he writes "rewrite!" and replaces $(3-x)$ by $-(x-3)$, flipping the sign of that numerator. For complex fractions he turns the big bar into a division sign with parentheses, simplifies each part separately, then flips and multiplies. The slides list excluded values next to the LCD. Practice includes a Kuta set of 20 problems and a ten-problem homework with a bonus.`,
  corrections: [
    {
      source: "Your study guide — Unit 6, Day 1 multiply example; Day 2 add and subtract examples; Day 6 practice answer 2",
      issue: "The worked examples drop the restrictions the guide's own step 3 asks for.",
      correction: "Keep every excluded value: $\\dfrac{x}{x+2}\\cdot\\dfrac{x^2-4}{x^2}=\\dfrac{x-2}{x}$ with $x\\ne0,-2$; the subtract example needs $x\\ne-3$; $\\dfrac1x+\\dfrac{2}{x+1}=\\dfrac{3x+1}{x(x+1)}$ needs $x\\ne0,-1$. Restrictions come from every original denominator.",
    },
    {
      source: "Day 2 Rational Operations Notes.pdf, page 3 (complex fraction example 9, final answer)",
      issue: T`The step $\frac{3x}{x^2-4}+5$ is combined with a wrong middle term: the key shows $5x^2-3x-20$ in the numerator.`,
      correction: T`$3x+5(x^2-4)=5x^2+3x-20$, so $\frac{3x}{x^2-4}+5=\frac{5x^2+3x-20}{(x-2)(x+2)}$ — the middle term is $+3x$. The rest of the key's method is right: the bottom simplifies to $\frac{8x+27}{x+2}$, so the boxed final answer should read $\frac{5x^2+3x-20}{(x-2)(8x+27)}$.`,
    },
    {
      source: "Day 2 Rational Operations Notes.pdf, page 4 (example 10, final answer)",
      issue: T`For $\frac{2}{x}+\frac{4}{x+3}-6$ the key's numerator has the wrong leading sign ($6x^2-12x+6$).`,
      correction: T`$2(x+3)+4x-6x(x+3)=-6x^2-12x+6$, so the answer is $\frac{-6x^2-12x+6}{x(x+3)}=\frac{-6(x^2+2x-1)}{x(x+3)}$. The $-6x(x+3)$ term makes the leading coefficient negative.`,
    },
    {
      source: "Day 2 Rational Operations Notes.pdf, page 1 (example 5)",
      issue: T`The final answer is written $2(2x+3)$ in the variable $x$, but the problem is in $y$ (a typo).`,
      correction: T`Factoring $4y+6$ gives $2(2y+3)$, so the numerator is $2(2y+3)$ over $(y+2)(y+5)$.`,
    },
  ],
};
