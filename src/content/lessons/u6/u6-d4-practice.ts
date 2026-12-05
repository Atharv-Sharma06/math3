import type { LessonContent } from "@/lib/content/types";

const T = String.raw;

export const content: LessonContent = {
  lessonId: "u6-d4-practice",
  objectives: [
    "I can decide which operation a problem is asking for and choose the matching method.",
    "I can state the restricted values for every problem, not just equations.",
    "I can tell when to solve for $x$ (there is an equals sign) and when to simplify.",
    "I can simplify a complex fraction.",
  ],
  intuition: T`Most mistakes on mixed rational practice are not algebra mistakes. They are "wrong tool" mistakes: finding a common denominator for a multiplication, or solving an expression that has no equals sign. Before you write anything, name the task, then use the method for that task. Then, for every problem, ask what $x$ is not allowed to be.`,
  vocabulary: [
    { term: "Operation", definition: T`What the problem asks you to do to the rational expressions: simplify, multiply, divide, add, subtract, or solve an equation.` },
    { term: "Restricted value", definition: T`A value of $x$ that makes an original denominator zero. State these for every problem.` },
    { term: "Common denominator", definition: T`Needed to add, subtract, or solve. It is NOT needed to multiply or divide.` },
    { term: "Complex fraction", definition: T`A fraction that contains fractions in its numerator or denominator.` },
  ],
  formulaIds: ["u6.cancel-factors", "u6.multiply-rational", "u6.divide-rational", "u6.add-rational", "u6.excluded-values", "u6.complex-fraction"],
  sections: [
    {
      id: "name-the-task",
      title: "Name the task first",
      body: T`Read the instruction and look for clues. The method follows from the operation.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Clue", "Task", "Method", "Answer is"],
          rows: [
            ["One fraction, \"simplify\"", "Simplify", "Factor, cancel", "an expression"],
            ["$\\cdot$ or $\\div$ between fractions", "Multiply or divide", "Factor, flip second (if $\\div$), cancel", "an expression"],
            ["$+$ or $-$ between fractions", "Add or subtract", "LCD, combine numerators", "an expression"],
            ["An $=$ sign", "Solve", "Multiply by LCD, solve, check", "values of $x$"],
            ["Fractions inside a fraction", "Complex fraction", "Simplify top and bottom, divide", "an expression"],
          ],
        },
      },
      callout: { tone: "teacher", text: T`The worksheet header says it all: "Pay attention to the operation. What are the restricted values? Only solve if you see an equal sign."` },
    },
    {
      id: "restrictions-always",
      title: "Restrictions for every problem",
      body: T`Excluded values come from the denominators of the ORIGINAL problem, and, in a division, also from the numerator of the divisor.

The graph shows why this matters. After cancelling, $\frac{x^2-9}{x^2+5x+6}$ becomes $\frac{x-3}{x+2}$. Their graphs are the same except for a hole at $x=-3$, the value you were told to exclude.`,
      visual: {
        kind: "graphing-calculator",
        props: { initial: ["(x^2-9)/(x^2+5*x+6)", "(x-3)/(x+2)"] },
        caption: T`Both curves overlap except at the cancelled factor's zero, where the original has a hole.`,
      },
    },
    {
      id: "solve-vs-simplify",
      title: "Same ingredients, different tasks",
      body: T`The expression $\frac{2}{x-1}+\frac{3}{x+1}$ simplifies to a single fraction. The equation $\frac{2}{x-1}+\frac{3}{x+1}=1$ is solved for $x$. The LCD is the same in both, but in the expression you keep the denominator, and in the equation you multiply it away.

Complex fractions (bonus problems) are a combination of skills: combine the small fractions, then divide.`,
    },
    {
      id: "mixed-strategy",
      title: "Check your own work",
      body: T`Pick a number that is not excluded, for example $x=2$, and evaluate the original problem and your answer. They should match.

For an equation, plug each answer into the ORIGINAL equation. For a fraction answer, make sure the denominator is left factored and no common factor remains.`,
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Simplify",
      difficulty: 1,
      problem: T`Simplify $\dfrac{x^2-4x}{x^2-16}$ and state the restrictions.`,
      steps: [
        { text: "The task is to simplify. Factor both polynomials; restrictions come from the denominator.", math: T`\frac{x(x-4)}{(x-4)(x+4)}\quad x\neq 4,\ x\neq -4` },
        { text: "Cancel the common factor $(x-4)$.", math: T`\frac{x}{x+4}` },
      ],
      answer: T`$\dfrac{x}{x+4}$, with $x\neq \pm 4$`,
    },
    {
      id: "e2",
      title: "Add",
      difficulty: 2,
      problem: T`Add: $\dfrac{2}{x-1}+\dfrac{3}{x+1}$.`,
      steps: [
        { text: "Plus sign means an LCD is needed. The denominators have no shared factor.", math: T`\text{LCD}=(x-1)(x+1),\quad x\neq \pm 1` },
        { text: "Rewrite each fraction over the LCD.", math: T`\frac{2(x+1)}{(x-1)(x+1)}+\frac{3(x-1)}{(x-1)(x+1)}` },
        { text: "Combine numerators.", math: T`\frac{2x+2+3x-3}{(x-1)(x+1)}=\frac{5x-1}{(x-1)(x+1)}` },
      ],
      answer: T`$\dfrac{5x-1}{(x-1)(x+1)}$, with $x\neq \pm 1$`,
    },
    {
      id: "e3",
      title: "Divide, with restrictions",
      difficulty: 3,
      problem: T`Divide: $\dfrac{x^2+3x}{x^2-1}\div\dfrac{x^2-9}{x^2+x}$. State every restriction.`,
      steps: [
        { text: "Factor everything.", math: T`\frac{x(x+3)}{(x-1)(x+1)}\div\frac{(x-3)(x+3)}{x(x+1)}` },
        { text: "Restrictions: zeros of the denominators $(x-1)(x+1)$ and $x(x+1)$, and of the divisor's numerator $(x-3)(x+3)$.", math: T`x\neq -3,\ -1,\ 0,\ 1,\ 3` },
        { text: "Flip only the second fraction and multiply.", math: T`\frac{x(x+3)}{(x-1)(x+1)}\cdot\frac{x(x+1)}{(x-3)(x+3)}` },
        { text: "Cancel $(x+3)$ and $(x+1)$.", math: T`\frac{x^2}{(x-1)(x-3)}` },
      ],
      answer: T`$\dfrac{x^2}{(x-1)(x-3)}$, with $x\neq -3,-1,0,1,3$`,
    },
    {
      id: "e4",
      title: "Solve: the same ingredients with an equals sign",
      difficulty: 4,
      problem: T`Solve $\dfrac{2}{x-1}+\dfrac{3}{x+1}=1$.`,
      steps: [
        { text: "There is an equals sign, so we solve. Restrictions first.", math: T`x\neq 1,\ x\neq -1` },
        { text: "Multiply every term by the LCD $(x-1)(x+1)$.", math: T`2(x+1)+3(x-1)=(x-1)(x+1)` },
        { text: "Expand and move everything to one side.", math: T`5x-1=x^2-1\ \Rightarrow\ x^2-5x=0` },
        { text: "Factor.", math: T`x(x-5)=0\ \Rightarrow\ x=0\ \text{or}\ x=5` },
        { text: "Neither $0$ nor $5$ is excluded. Check $x=5$: $\\frac{2}{4}+\\frac{3}{6}=\\frac{1}{2}+\\frac{1}{2}=1$. Check $x=0$: $-2+3=1$.", math: T`x=0,\ x=5` },
      ],
      answer: T`$x=0$ or $x=5$`,
    },
    {
      id: "e5",
      title: "Bonus: a complex fraction",
      difficulty: 4,
      problem: T`Simplify $\dfrac{1-\frac{4}{x^2}}{1-\frac{2}{x}}$.`,
      steps: [
        { text: "Combine each part over its own LCD. Restrictions: $x\\neq 0$, and $1-\\frac{2}{x}\\neq 0$, so $x\\neq 2$.", math: T`\frac{\frac{x^2-4}{x^2}}{\frac{x-2}{x}}` },
        { text: "Divide by flipping the bottom fraction.", math: T`\frac{x^2-4}{x^2}\cdot\frac{x}{x-2}` },
        { text: "Factor the difference of squares and cancel $(x-2)$ and one $x$.", math: T`\frac{(x-2)(x+2)}{x^2}\cdot\frac{x}{x-2}=\frac{x+2}{x}` },
      ],
      answer: T`$\dfrac{x+2}{x}$, with $x\neq 0,\,2$`,
    },
  ],
  checkpoints: [
    { id: "cp-valid", afterSection: "name-the-task", question: { templateId: "u6.simplify-rational.valid-step", difficulty: 2 } },
    {
      id: "cp-restrict",
      afterSection: "restrictions-always",
      question: {
        prompt: T`List every restriction for $\dfrac{x+2}{x-5}\div\dfrac{x-1}{x+3}$.`,
        answer: { kind: "set", values: [5, -3, 1], exact: ["5", "-3", "1"] },
        answerDisplay: T`x=5,\ x=-3,\ x=1`,
        hints: [T`Include the zeros of both denominators and of the numerator of the divisor.`, T`The divisor is $\frac{x-1}{x+3}$. Its numerator $x-1$ becomes a denominator after flipping.`],
        solution: [
          { text: "Original denominators: $x-5$ and $x+3$.", math: T`x\neq 5,\ x\neq -3` },
          { text: "Divisor's numerator: $x-1$ lands in a denominator after the flip.", math: T`x\neq 1` },
        ],
        distractors: [{ value: "5, -3", misconception: "domain-restriction", feedback: T`You still need the zero of the divisor's numerator, $x=1$.` }],
        inputHint: "Example: 2, -5, 7",
      },
    },
    { id: "cp-domain", afterSection: "solve-vs-simplify", question: { templateId: "u6.rational-domain.select", difficulty: 2 } },
    { id: "cp-add", afterSection: "mixed-strategy", question: { templateId: "u6.add-subtract-rational.combine", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: T`Solving an expression as if it were an equation: setting the sum $\frac{2}{x-1}+\frac{3}{x+1}$ equal to $0$ and finding $x$.`,
      why: T`With no equals sign there is nothing to solve for. The answer is an expression.`,
      fix: T`Circle the equals sign. No equals sign means simplify, combine, multiply or divide.`,
      id: "concept-misread",
    },
    {
      mistake: T`Finding a common denominator for a multiplication problem.`,
      why: T`Only addition and subtraction need matching pieces. For multiplication you simply multiply across.`,
      fix: T`Look at the operation symbol first, then choose the method.`,
      id: "fraction-arithmetic",
    },
    {
      mistake: T`Listing restrictions from the simplified answer only.`,
      why: T`The restrictions belong to the original problem. A cancelled factor still excludes its zero.`,
      fix: T`Factor all original denominators (and the divisor's numerator) before cancelling anything.`,
      id: "domain-restriction",
    },
    {
      mistake: T`Dropping a negative when a subtraction is distributed.`,
      why: T`$-(x-3)=-x+3$. The minus sign reaches both terms.`,
      fix: T`Put the second numerator in parentheses and distribute the minus sign explicitly.`,
      id: "sign-error",
    },
  ],
  practice: {
    templateIds: [
      "u6.rational-domain.excluded",
      "u6.rational-domain.select",
      "u6.simplify-rational.cancel",
      "u6.simplify-rational.valid-step",
      "u6.multiply-divide-rational.multiply",
      "u6.multiply-divide-rational.divide",
      "u6.add-subtract-rational.combine",
      "u6.add-subtract-rational.lcd",
      "u6.complex-fractions.simplify",
      "u6.solve-rational.linear",
      "u6.solve-rational.quadratic",
      "u6.extraneous-rational.reject",
    ],
  },
  mastery: {
    templateIds: [
      "u6.simplify-rational.cancel",
      "u6.multiply-divide-rational.multiply",
      "u6.multiply-divide-rational.divide",
      "u6.add-subtract-rational.combine",
      "u6.solve-rational.linear",
      "u6.solve-rational.quadratic",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: T`This is a mixed worksheet: 7 simplify, 6 multiply/divide, 9 add/subtract, 8 solve, and 4 bonus complex fractions. The header reads "Pay attention to the operation. What are the restricted values? Only solve if you see an equal sign." Mr. Gloade wants restricted values listed for every problem, rational outputs left in factored form, and equation answers written as "$x=\dots$". The hints page gives final answers only, so show all of your work.`,
};
