import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d7-long-synthetic-division",
  objectives: [
    "I can divide polynomials with long division, using 0 placeholders, and write the answer as quotient + remainder/divisor.",
    "I can divide by a linear factor x - c with synthetic division and read the quotient and remainder.",
    "I can use a zero remainder to conclude that the divisor is a factor and c is a zero.",
    "I can choose long division for non-linear or non-monic divisors and synthetic division for x - c.",
  ],
  intuition: r`Dividing polynomials works just like dividing whole numbers: $346\div4=86$ remainder $2$ because $4\cdot86+2=346$. A remainder of zero means the divisor goes in exactly, which for polynomials means the divisor is a factor, and a factor tells you a zero. Synthetic division is long division with all the variables stripped out, which works because dividing by $x-c$ only needs the coefficients and the number $c$.`,
  vocabulary: [
    { term: "Dividend, divisor, quotient, remainder", definition: r`In $f(x)\div d(x)$, $f$ is divided, $d$ divides, $q$ is the result and $r$ is what is left, with $f=d\cdot q+r$.` },
    { term: "Placeholder zero", definition: r`A $0$ coefficient written for each missing power, such as $0x^2$ in $x^3+10x-5$.` },
    { term: "Synthetic division", definition: r`A shortcut for dividing by a linear factor $x-c$. It uses only the coefficients and the number $c$.` },
    { term: "Factor and zero", definition: r`$x-2$ is a **factor**; $2$ is the corresponding **zero**. A zero remainder when dividing by $x-2$ shows both.` },
  ],
  formulaIds: ["u2.division-algorithm", "u2.synthetic-division-step", "u2.remainder-theorem", "u2.factor-theorem"],
  sections: [
    {
      id: "division-idea",
      title: "Division as 'how many times, and what is left'",
      body: r`If $f(x)\div d(x)$ gives quotient $q(x)$ and remainder $r(x)$, then $f(x)=d(x)\,q(x)+r(x)$ and the remainder has smaller degree than the divisor. We write the result as $q(x)+\dfrac{r(x)}{d(x)}$, with the remainder over the **divisor**.

A remainder of $0$ means $d(x)$ is a factor of $f(x)$.`,
    },
    {
      id: "long-division",
      title: "Long division, step by step",
      body: r`Set up the dividend in descending order and write a $0$ for every missing power. Then repeat: divide the leading terms, multiply the result by the whole divisor, subtract (distributing the minus sign), bring down the next term.

Watch the stepper divide $4x^3-8x^2+5x+7$ by $2x-1$.`,
      visual: {
        kind: "long-division-stepper",
        props: { dividend: [4, -8, 5, 7], divisor: [2, -1] },
        caption: r`Quotient $2x^2-3x+1$ with remainder $8$.`,
      },
      callout: { tone: "warning", text: r`Missing powers need placeholders: write $x^3+10x-5$ as $x^3+0x^2+10x-5$ before you divide.` },
    },
    {
      id: "synthetic-division",
      title: "Synthetic division by x - c",
      body: r`Synthetic division only works for a **linear** divisor $x-c$. Put the zero $c$ in the box (dividing by $x+2$ uses $-2$), list the coefficients with placeholder zeros, and then: bring down the first coefficient, multiply by $c$, add to the next coefficient, repeat. The last number is the **remainder**; the others are the quotient's coefficients, one degree lower.`,
      visual: {
        kind: "synthetic-division-stepper",
        props: { coefficients: [1, 0, -7, 6], k: -3 },
        caption: r`$x^3-7x+6$ divided by $x+3$ gives $x^2-3x+2$ with remainder $0$.`,
      },
    },
    {
      id: "remainder-factor",
      title: "What the remainder tells you",
      body: r`Dividing $f(x)$ by $x-c$ leaves a remainder equal to $f(c)$. So a remainder of $0$ means $f(c)=0$: $x-c$ is a factor and $c$ is a zero. A nonzero remainder means $x-c$ is **not** a factor.

Mr. Gloade writes exactly this: no remainder, so $x-2$ divides evenly; a remainder, so it is not an x-intercept.`,
      callout: { tone: "note", text: r`The notes use this idea without naming it. The **Remainder Theorem** and **Factor Theorem** are named and stated precisely in the supplemental section below.` },
    },
    {
      id: "which-method",
      title: "Which method to use",
      body: r`Use synthetic division when the divisor is $x-c$ with a leading coefficient of $1$. Use long division for anything else: $2x-1$, $3x+1$, or a quadratic like $x^2-3x+1$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Divisor", "Method", "Why"],
          rows: [
            [r`$x-4$, $x+2$`, "Synthetic (or long)", "Linear and monic"],
            [r`$2x-1$, $3x+1$`, "Long division", "Leading coefficient is not 1"],
            [r`$x^2-3x+1$`, "Long division", "Not linear"],
          ],
        },
      },
    },
  ],
  examples: [
    {
      id: "ex-synthetic-basic",
      title: "A first synthetic division",
      difficulty: 1,
      problem: r`Divide $x^2+3x-5$ by $x-2$ using synthetic division.`,
      diagram: { type: "synthetic", divisor: "2", top: ["1", "3", "-5"], middle: ["", "2", "10"], bottom: ["1", "5", "5"] },
      steps: [
        { text: "The divisor is $x-2$, so $c=2$. The coefficients are $1,\ 3,\ -5$.", math: r`c=2;\quad 1,\ 3,\ -5` },
        { text: "Bring down $1$. Multiply by $2$ and add to $3$.", math: r`1\cdot2=2,\quad 3+2=5` },
        { text: "Multiply $5$ by $2$ and add to $-5$.", math: r`5\cdot2=10,\quad -5+10=5` },
        { text: "The bottom row is $1,\ 5,\ 5$: quotient $x+5$ and remainder $5$.", math: r`x+5+\dfrac{5}{x-2}` },
      ],
      answer: r`$x+5+\dfrac{5}{x-2}$. The remainder is not $0$, so $x-2$ is not a factor.`,
    },
    {
      id: "ex-synthetic-zero",
      title: "Missing term and a zero remainder",
      difficulty: 2,
      problem: r`Divide $x^3-7x+6$ by $x+3$, and use the result to find all the zeros.`,
      steps: [
        { text: "The divisor $x+3$ means $c=-3$. The $x^2$ term is missing, so use a placeholder: $1,\ 0,\ -7,\ 6$.", math: r`c=-3;\quad 1,\ 0,\ -7,\ 6` },
        { text: "Bring down $1$. Multiply by $-3$, add to $0$, and repeat.", math: r`1;\ \ 0+(-3)=-3;\ \ -7+9=2;\ \ 6+(-6)=0` },
        { text: "The bottom row is $1,\ -3,\ 2,\ 0$. The remainder is $0$, so $x+3$ is a factor.", math: r`x^3-7x+6=(x+3)(x^2-3x+2)` },
        { text: "Factor the quotient to finish.", math: r`(x+3)(x-1)(x-2)` },
      ],
      answer: r`Quotient $x^2-3x+2$, remainder $0$. The zeros are $-3,\ 1,\ 2$.`,
    },
    {
      id: "ex-long-nonmonic",
      title: "Long division by 2x - 1",
      difficulty: 3,
      problem: r`Divide $4x^3-8x^2+5x+7$ by $2x-1$.`,
      steps: [
        { text: "Divide the leading terms: $4x^3\div2x=2x^2$. Multiply back and subtract.", math: r`2x^2(2x-1)=4x^3-2x^2;\quad(4x^3-8x^2)-(4x^3-2x^2)=-6x^2` },
        { text: "Bring down $+5x$. Divide $-6x^2\div2x=-3x$. Multiply back and subtract.", math: r`-3x(2x-1)=-6x^2+3x;\quad(-6x^2+5x)-(-6x^2+3x)=2x` },
        { text: "Bring down $+7$. Divide $2x\div2x=1$. Multiply back and subtract.", math: r`1(2x-1)=2x-1;\quad(2x+7)-(2x-1)=8` },
        { text: "The remainder $8$ has smaller degree than the divisor, so we stop. Write the remainder over the divisor.", math: r`2x^2-3x+1+\dfrac{8}{2x-1}` },
        { text: "Check: the remainder equals $f(\tfrac12)$.", math: r`4\cdot\tfrac18-8\cdot\tfrac14+\tfrac52+7=\tfrac12-2+\tfrac52+7=8` },
      ],
      answer: r`$2x^2-3x+1+\dfrac{8}{2x-1}$.`,
    },
    {
      id: "ex-long-quadratic-divisor",
      title: "A quadratic divisor with missing terms",
      difficulty: 4,
      problem: r`Divide $x^4-3x^2+2x-5$ by $x^2+x-1$.`,
      steps: [
        { text: "Insert the missing term: $x^4+0x^3-3x^2+2x-5$. Divide $x^4\div x^2=x^2$.", math: r`x^2(x^2+x-1)=x^4+x^3-x^2` },
        { text: "Subtract and bring down: $(x^4+0x^3-3x^2)-(x^4+x^3-x^2)=-x^3-2x^2$. Divide $-x^3\div x^2=-x$.", math: r`-x(x^2+x-1)=-x^3-x^2+x` },
        { text: "Subtract and bring down $-5$: $(-x^3-2x^2+2x)-(-x^3-x^2+x)=-x^2+x$. Divide $-x^2\div x^2=-1$.", math: r`-1(x^2+x-1)=-x^2-x+1` },
        { text: "Subtract: $(-x^2+x-5)-(-x^2-x+1)=2x-6$. Its degree is less than 2, so it is the remainder.", math: r`x^2-x-1+\dfrac{2x-6}{x^2+x-1}` },
        { text: "Check by multiplying back.", math: r`(x^2+x-1)(x^2-x-1)+2x-6=x^4-3x^2+1+2x-6` },
      ],
      answer: r`$x^2-x-1+\dfrac{2x-6}{x^2+x-1}$.`,
    },
    {
      id: "ex-find-k",
      title: "Using the remainder to find a missing coefficient",
      difficulty: 4,
      problem: r`For what value of $k$ is $x-2$ a factor of $x^3+kx^2-5x+6$? Then factor completely for $k$.`,
      steps: [
        { text: "$x-2$ is a factor exactly when the remainder $f(2)$ is $0$.", math: r`f(2)=8+4k-10+6=4k+4` },
        { text: "Set the remainder equal to zero.", math: r`4k+4=0\ \Rightarrow\ k=-1` },
        { text: "Divide $x^3-x^2-5x+6$ by $x-2$ synthetically with $c=2$.", math: r`1;\ \ -1+2=1;\ \ -5+2=-3;\ \ 6-6=0` },
        { text: "The quotient is $x^2+x-3$, which does not factor over the integers.", math: r`(x-2)(x^2+x-3)` },
      ],
      answer: r`$k=-1$, and $x^3-x^2-5x+6=(x-2)(x^2+x-3)$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-remainder",
      afterSection: "synthetic-division",
      question: {
        prompt: r`Find the remainder when $x^3-2x^2+4$ is divided by $x+1$.`,
        answer: { kind: "numeric", value: 1, exact: "1" },
        answerDisplay: "1",
        hints: [r`For $x+1$ the zero in the box is $c=-1$, and the remainder is $f(-1)$.`, r`With the placeholder, the coefficients are $1,\ -2,\ 0,\ 4$.`],
        solution: [
          { text: "Evaluate at $c=-1$ (or use synthetic division).", math: r`f(-1)=-1-2+4` },
          { text: "Simplify.", math: r`1` },
        ],
        distractors: [
          { value: "3", misconception: "sign-error", feedback: "That is $f(1)$. The divisor $x+1$ has zero $c=-1$." },
        ],
      },
    },
    {
      id: "cp-method",
      afterSection: "which-method",
      question: {
        prompt: r`Which method works for $\dfrac{x^3-4x+1}{2x-1}$?`,
        answer: {
          kind: "choice",
          correct: "b",
          options: [
            { id: "a", label: r`Synthetic division with $c=2$`, misconception: "formula-confusion", feedback: "The zero of $2x-1$ is $\tfrac12$, not $2$, and synthetic division needs a monic divisor." },
            { id: "b", label: "Long division, because the divisor is not monic" },
            { id: "c", label: r`Synthetic division with $c=-1$`, misconception: "sign-error", feedback: "The divisor is $2x-1$, not $x+1$." },
            { id: "d", label: "Neither works", misconception: "concept-misread", feedback: "Long division works for any polynomial divisor." },
          ],
        },
        answerDisplay: r`\text{long division}`,
        hints: [r`Is the divisor of the form $x-c$ with leading coefficient $1$?`, r`$2x-1$ has leading coefficient $2$.`],
        solution: [
          { text: "Synthetic division needs a divisor $x-c$ with leading coefficient $1$. Here the leading coefficient is $2$, so use long division.", math: r`2x-1\ne x-c` },
        ],
      },
    },
    { id: "cp-synthetic-template", afterSection: "synthetic-division", question: { templateId: "u2.synthetic-division.divide", difficulty: 2 } },
    { id: "cp-long-template", afterSection: "long-division", question: { templateId: "u2.long-division.by-polynomial", difficulty: 2 } },
    { id: "cp-factors", afterSection: "remainder-factor", question: { templateId: "u2.remainder-factor-theorem.which-factors", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Skipping the 0 placeholder: dividing $x^3+10x-5$ by $x-1$ with coefficients $1,\ 10,\ -5$.`,
      why: r`Without the $0x^2$ the coefficients shift into the wrong powers, and the quotient's degrees are wrong.`,
      fix: r`Write every power from the highest down to the constant, using $0$ for any that is missing: $1,\ 0,\ 10,\ -5$.`,
      id: "concept-misread",
    },
    {
      mistake: r`Using $c=2$ in the box when dividing by $x+2$.`,
      why: r`The box holds the zero of the divisor. $x+2=0$ when $x=-2$.`,
      fix: r`Set the divisor equal to $0$ and solve; put that number in the box.`,
      id: "sign-error",
    },
    {
      mistake: r`Using synthetic division for $x^2-3x+1$ or $2x-1$ without adjusting.`,
      why: r`Synthetic division is built for monic linear divisors only.`,
      fix: r`Use long division for non-linear or non-monic divisors.`,
      id: "formula-confusion",
    },
    {
      mistake: r`Subtracting only the first term of a line in long division, e.g. $(-6x^2+5x)-(-6x^2+3x)=-12x^2+2x$.`,
      why: r`The minus sign applies to every term of the line being subtracted.`,
      fix: r`Write the subtracted line in parentheses, flip every sign, then combine.`,
      id: "distribution",
    },
    {
      mistake: r`Reading the last number of a synthetic division as part of the quotient, or giving a quotient of the same degree as the dividend.`,
      why: r`The last number is the remainder, and the quotient is one degree lower than the dividend.`,
      fix: r`A cubic divided by $x-c$ has a quadratic quotient with three coefficients, plus one remainder.`,
    },
    {
      mistake: r`Writing the remainder over the quotient, or confusing 'factor' and 'zero'.`,
      why: r`The identity is $f=d\cdot q+r$, so $f/d=q+r/d$. And $x-2$ is the factor while $2$ is the zero.`,
      fix: r`Remainder over the divisor. Factor is $x-c$; zero is $c$.`,
    },
  ],
  practice: {
    templateIds: [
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
  },
  mastery: {
    templateIds: [
      "u2.long-division.by-polynomial",
      "u2.synthetic-division.divide",
      "u2.synthetic-division.fill-cell",
      "u2.remainder-factor-theorem.remainder",
      "u2.remainder-factor-theorem.which-factors",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`The notes open with long division of numbers ($12\div2$, $243\div3$, $346\div4=86.5$ with remainder $2$), then divide polynomials by $x-2$, $2x-1$, $x^2-3x+1$, $3x+1$ and $x-1$ (with a $0x^2$ placeholder). Order in long division: divide leading terms, multiply, subtract (write the subtracted line in parentheses), bring down the next term, repeat. Remainders are written $R/(x-c)$, as in $x-1-\tfrac{12}{x-2}$, and fractions are allowed in the quotient. Synthetic division is a shortcut for a **linear** factor $x-c$, with the zero of the divisor in a box (dividing by $x+2$ uses $-2$) and 0 placeholders for missing terms. Each answer is annotated '$(x-2)$ not an x-int' or '$x+2$ is an x-int' to link division to zeros. Homework 4 has six long divisions (divisors $x+2$, $x+5$, $2x-3$, $2x^2-1$, $2x-1$, $4x-2$) and six synthetic divisions of degree 2 to 6.`,
  supplemental: [
    {
      title: "The Remainder Theorem and the Factor Theorem, stated",
      body: r`**Remainder Theorem.** When $f(x)$ is divided by $x-c$, the remainder is $f(c)$. Reason: $f(x)=(x-c)q(x)+r$ with $r$ constant, so putting $x=c$ gives $f(c)=r$.

**Factor Theorem.** $x-c$ is a factor of $f(x)$ exactly when $f(c)=0$.

These let you test a candidate zero by evaluating $f(c)$ or running one synthetic division, and they let you find an unknown coefficient (see the worked example with $k$).`,
      reason: "The teacher uses 'remainder 0 means zero' without naming either theorem, but the student requested the Remainder and Factor Theorems and they are standard in NC Math 3.",
    },
  ],
  corrections: [
    {
      source: "Day 8-9 Long and Synthetic Division Notes key.pdf, p. 1 (box under 'Long division of polynomials' and the annotations '$x^2-3x+1$ not an x-int')",
      issue: r`The note says dividing tells whether 'the factor you divided' is a zero, and labels quadratic and $2x-1$ or $3x+1$ divisors as 'is / not an x-int'.`,
      correction: r`A factor is not a zero. A remainder of $0$ on division by $x-c$ shows that $c$ is a zero. For a quadratic divisor, a zero remainder means the quadratic divides $f$ evenly, not that it is an x-intercept. For $2x-1$ the corresponding zero is $x=\tfrac12$.`,
    },
  ],
};
