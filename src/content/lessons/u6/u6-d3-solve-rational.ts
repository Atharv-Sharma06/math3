import type { LessonContent } from "@/lib/content/types";

const T = String.raw;

export const content: LessonContent = {
  lessonId: "u6-d3-solve-rational",
  objectives: [
    "I can find excluded values by setting every original denominator equal to zero.",
    "I can clear the fractions by multiplying EVERY term by the LCD (or cross-multiply when each side is one fraction).",
    "I can solve the resulting linear or quadratic equation.",
    "I can check every answer against the excluded values and reject extraneous solutions.",
  ],
  intuition: T`An equation with fractions is hard to work with, so we remove the fractions. Multiplying both sides by the LCD cancels every denominator and leaves an ordinary polynomial equation. But multiplying by an expression that can be $0$ is a risky move. It can create a "solution" that makes an original denominator zero. That is why every rational equation ends with a check.`,
  vocabulary: [
    { term: "Rational equation", definition: T`An equation containing at least one rational expression, such as $\frac{3}{x}+\frac{1}{2}=\frac{5}{2x}$. It has an equals sign, so you solve it.` },
    { term: "Excluded (restricted) value", definition: T`A value of $x$ that makes an original denominator $0$. It can never be a solution.` },
    { term: "Extraneous solution", definition: T`A value that comes out of the algebra but fails in the original equation, usually because it is an excluded value.` },
    { term: "Cross-multiplication", definition: T`For $\frac{a}{b}=\frac{c}{d}$, rewrite as $ad=bc$. Use it only when each side is a single fraction.` },
    { term: "LCD method", definition: T`Multiply every term on both sides by the LCD so all denominators cancel.` },
  ],
  formulaIds: ["u6.excluded-values", "u6.cross-multiply", "u6.lcd-build"],
  sections: [
    {
      id: "why-clear",
      title: "Clear the fractions",
      body: T`Compare an expression with an equation. $\frac{1}{x}+\frac{1}{3}$ has no equals sign, so you combine it and you never "solve" it. $\frac{1}{x}+\frac{1}{3}=\frac{1}{2}$ is an equation, so you find $x$.

For an equation, you do not need to keep the denominators. Multiply every term by the LCD, let each denominator cancel, and solve what remains.`,
      callout: { tone: "note", text: T`Only solve when there is an equals sign. With no equals sign the job is to simplify or combine, and the answer is an expression.` },
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Looks like", "Task", "Answer is"],
          rows: [
            ["$\\frac{1}{x}+\\frac{1}{3}$", "Combine", "an expression"],
            ["$\\frac{1}{x}+\\frac{1}{3}=\\frac{1}{2}$", "Solve", "a value of $x$"],
          ],
        },
      },
    },
    {
      id: "six-steps",
      title: "The six steps",
      body: T`1. Factor the denominators.
2. Write the excluded values, $x\neq\dots$, next to the problem.
3. Find the LCD.
4. Multiply EVERY term by the LCD and cancel the denominators.
5. Solve the equation that remains (linear, or move everything to one side and factor if quadratic).
6. Check each answer against the restrictions. Cross out any that are excluded.

Step 4 is where points are lost. Multiply **every** term, including whole numbers and the other side of the equation.`,
    },
    {
      id: "check-extraneous",
      title: "Check: extraneous solutions",
      body: T`A solution that makes a denominator zero is extraneous. Consider $\frac{x}{x-2}=\frac{2}{x-2}+3$. Multiplying by $(x-2)$ gives $x=2+3(x-2)$, so $x=2$. But $x=2$ is excluded, so it is rejected and the equation has **no solution**.

A quadratic often gives two answers, and one of them may be extraneous. Never assume both survive.`,
      visual: {
        kind: "graphing-calculator",
        props: { initial: ["x/(x-2)", "2/(x-2)+3"] },
        caption: T`Graph both sides. A real solution is a point where the curves meet. These two curves never meet, matching the algebra: the only candidate, $x=2$, is excluded.`,
      },
    },
    {
      id: "cross-multiply",
      title: "Cross-multiplying, with care",
      body: T`When each side is a single fraction, $\frac{a}{b}=\frac{c}{d}$, you can cross-multiply to get $ad=bc$. For example $\frac{2x+1}{x-3}=\frac{3}{2}$ becomes $2(2x+1)=3(x-3)$.

Do not cross-multiply when a side has two or more fractions. First combine each side into one fraction, or use the LCD method. Also, cross-multiplying can create a root equal to an excluded value, so you still must check.`,
      callout: { tone: "teacher", text: T`In Mr. Gloade's notes, cross-multiplication is used only for "one fraction equals one fraction". He shows a side-by-side example where cross-multiplying produces a quadratic with a restricted root, while the LCD method gives only the valid answer.` },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Same denominators",
      difficulty: 1,
      problem: T`Solve $\dfrac{7}{x-1}-\dfrac{3}{x-1}=2$.`,
      steps: [
        { text: "Excluded value: the denominator is zero at $x=1$.", math: T`x\neq 1` },
        { text: "Multiply every term by the LCD, $(x-1)$. Each fraction loses its denominator.", math: T`7-3=2(x-1)` },
        { text: "Solve the linear equation.", math: T`4=2x-2\ \Rightarrow\ 6=2x\ \Rightarrow\ x=3` },
        { text: "Check: $3\\neq 1$, and $\\frac{7}{2}-\\frac{3}{2}=2$. It works.", math: T`\frac{4}{2}=2\ \checkmark` },
      ],
      answer: T`$x=3$`,
    },
    {
      id: "e2",
      title: "Different denominators, including a number",
      difficulty: 2,
      problem: T`Solve $\dfrac{2}{x}-\dfrac{1}{3}=\dfrac{1}{6}$.`,
      steps: [
        { text: "Excluded value:", math: T`x\neq 0` },
        { text: "The LCD of $x$, $3$ and $6$ is $6x$. Multiply each term by it.", math: T`6x\cdot\frac{2}{x}-6x\cdot\frac{1}{3}=6x\cdot\frac{1}{6}` },
        { text: "Cancel the denominators.", math: T`12-2x=x` },
        { text: "Solve.", math: T`12=3x\ \Rightarrow\ x=4` },
        { text: "Check in the original: $\\frac{2}{4}-\\frac{1}{3}=\\frac{3}{6}-\\frac{2}{6}=\\frac{1}{6}$.", math: T`x=4\ \checkmark` },
      ],
      answer: T`$x=4$`,
    },
    {
      id: "e3",
      title: "A quadratic with one extraneous root",
      difficulty: 3,
      problem: T`Solve $\dfrac{x}{x-2}-\dfrac{3}{x+2}=\dfrac{8}{x^2-4}$.`,
      steps: [
        { text: "Factor the last denominator and list the restrictions.", math: T`x^2-4=(x-2)(x+2)\quad\Rightarrow\quad x\neq 2,\ x\neq -2` },
        { text: "The LCD is $(x-2)(x+2)$. Multiply every term by it.", math: T`x(x+2)-3(x-2)=8` },
        { text: "Expand and collect everything on one side.", math: T`x^2+2x-3x+6=8\ \Rightarrow\ x^2-x-2=0` },
        { text: "Factor and solve.", math: T`(x-2)(x+1)=0\ \Rightarrow\ x=2\ \text{or}\ x=-1` },
        { text: "Check against the restrictions. $x=2$ is excluded, so it is extraneous. Verify $x=-1$ in the original: $\\frac{-1}{-3}-\\frac{3}{1}=\\frac{1}{3}-3=-\\frac{8}{3}$ and $\\frac{8}{1-4}=-\\frac{8}{3}$.", math: T`x=-1\ \checkmark,\qquad x=2\ \times` },
      ],
      answer: T`$x=-1$ only ($x=2$ is extraneous)`,
    },
    {
      id: "e4",
      title: "Two valid solutions, one a fraction",
      difficulty: 4,
      problem: T`Solve $\dfrac{1}{x-1}+\dfrac{1}{x+1}=\dfrac{4}{3}$.`,
      steps: [
        { text: "Restrictions:", math: T`x\neq 1,\ x\neq -1` },
        { text: "The LCD is $3(x-1)(x+1)$. Multiply every term, including the constant on the right.", math: T`3(x+1)+3(x-1)=4(x-1)(x+1)` },
        { text: "Simplify each side. Remember $(x-1)(x+1)=x^2-1$.", math: T`6x=4x^2-4` },
        { text: "Move everything to one side and factor.", math: T`4x^2-6x-4=0\ \Rightarrow\ 2x^2-3x-2=0\ \Rightarrow\ (2x+1)(x-2)=0` },
        { text: "Both $x=2$ and $x=-\\frac{1}{2}$ avoid $\\pm 1$. Check $x=2$: $1+\\frac{1}{3}=\\frac{4}{3}$. Check $x=-\\frac{1}{2}$: $-\\frac{2}{3}+2=\\frac{4}{3}$.", math: T`x=2,\ \ x=-\tfrac{1}{2}` },
      ],
      answer: T`$x=2$ or $x=-\dfrac{1}{2}$`,
    },
  ],
  checkpoints: [
    {
      id: "cp-excluded",
      afterSection: "why-clear",
      question: {
        prompt: T`List the excluded values of the equation $\dfrac{5}{x+3}+\dfrac{2}{x^2}=1$.`,
        answer: { kind: "set", values: [-3, 0], exact: ["-3", "0"] },
        answerDisplay: T`x=-3,\ x=0`,
        hints: [T`Check every denominator, including $x^2$.`, T`$x+3=0$ gives $x=-3$, and $x^2=0$ gives $x=0$.`],
        solution: [
          { text: "Set each denominator equal to zero.", math: T`x+3=0,\quad x^2=0` },
          { text: "Solve.", math: T`x=-3,\quad x=0` },
        ],
        distractors: [{ value: "-3", misconception: "domain-restriction", feedback: T`$x^2$ is a denominator too, and it is $0$ when $x=0$.` }],
        inputHint: "Example: 2, -5",
      },
    },
    { id: "cp-linear", afterSection: "six-steps", question: { templateId: "u6.solve-rational.linear", difficulty: 2 } },
    { id: "cp-extraneous", afterSection: "check-extraneous", question: { templateId: "u6.extraneous-rational.reject", difficulty: 3 } },
    { id: "cp-no-solution", afterSection: "check-extraneous", question: { templateId: "u6.extraneous-rational.no-solution", difficulty: 2 } },
    { id: "cp-quadratic", afterSection: "cross-multiply", question: { templateId: "u6.solve-rational.quadratic", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: T`Keeping every answer: solving a rational equation, getting $x=4$, and not noticing that $x=4$ makes a denominator $0$.`,
      why: T`The original equation is not defined at an excluded value, so it cannot be a solution even if it satisfies the cleared equation.`,
      fix: T`Write $x\neq\dots$ next to the problem first and compare every answer with it at the end.`,
      id: "extraneous-solution",
    },
    {
      mistake: T`Multiplying only some terms by the LCD, for example leaving the constant on the right-hand side unchanged.`,
      why: T`Multiplying one term and not the others changes the equation. All terms on both sides must be multiplied by the same thing.`,
      fix: T`Draw an LCD multiplier in front of each term, including whole numbers.`,
      id: "distribution",
    },
    {
      mistake: T`Cross-multiplying an equation like $\frac{1}{x}+\frac{1}{2}=\frac{3}{4}$ as if each side were a single fraction.`,
      why: T`Cross-multiplication is a shortcut for one fraction equal to one fraction. It does not apply to sums.`,
      fix: T`Use the LCD method, or first combine each side into a single fraction.`,
      id: "fraction-arithmetic",
    },
    {
      mistake: T`Thinking a quadratic always gives two valid answers.`,
      why: T`Each root of the cleared quadratic must also pass the restriction check. One of them may be excluded.`,
      fix: T`Check every root of the quadratic against the excluded values.`,
      id: "extraneous-solution",
    },
    {
      mistake: T`Finding restrictions after cancelling a factor instead of from the original denominators.`,
      why: T`A cancelled factor still made the original equation not defined at its zero. Cancelling does not remove the restriction.`,
      fix: T`Factor all denominators first and write the restrictions from those factors.`,
      id: "domain-restriction",
    },
    {
      mistake: T`Dropping the denominators and treating an equation as an expression to simplify, or solving an expression that has no equals sign.`,
      why: T`An equation is solved for $x$. An expression is simplified. Mixing the tasks gives answers that do not match the question.`,
      fix: T`Look for the equals sign before you start.`,
      id: "concept-misread",
    },
  ],
  practice: {
    templateIds: [
      "u6.rational-domain.excluded",
      "u6.solve-rational.linear",
      "u6.solve-rational.quadratic",
      "u6.extraneous-rational.no-solution",
      "u6.extraneous-rational.reject",
      "u6.extraneous-rational.identify",
    ],
  },
  mastery: {
    templateIds: [
      "u6.solve-rational.linear",
      "u6.solve-rational.quadratic",
      "u6.extraneous-rational.no-solution",
      "u6.extraneous-rational.reject",
      "u6.extraneous-rational.identify",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: T`Mr. Gloade always writes "$x\neq\dots$" beside the problem before solving, then draws a red arrow from the restriction to the final answer with a check mark or an X. He multiplies each term by LCD over itself, writes the cancelled form, and solves what is left. His six steps are: factor denominators, find excluded values, get a common denominator, cancel all denominators, solve, check against restrictions. An extraneous root gets a red X. Homework 2 has ten equations with integer answers (several negative), and the hints page gives the answers, so show your work.`,
  corrections: [
    {
      source: "Handwritten notes pages in Day 1, 2, 3, 6-7 (headers read \"Unit 5\")",
      issue: T`The solving notes are headed "Unit 5: Solving Rational Equations" (old numbering).`,
      correction: T`Treat them as Unit 6. This is a labeling difference only.`,
    },
  ],
};
