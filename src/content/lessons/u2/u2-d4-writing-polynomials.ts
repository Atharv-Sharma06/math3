import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d4-writing-polynomials",
  objectives: [
    "I can write a polynomial in intercept form from its zeros and a description of pass, bounce and curve.",
    "I can choose multiplicities so the total degree matches the name (quadratic, cubic, quartic, quintic...).",
    "I can multiply intercept form out to standard form.",
    "I can find a from a given point and write the final function.",
    "I can write a polynomial from a graph by reading zeros, multiplicities and one extra point.",
  ],
  intuition: r`Writing a polynomial is reading intercept form backward. Each zero becomes a factor, each 'bounce' or 'curve' becomes an exponent, and one extra point tells you how tall to stretch the graph. If the point is missing, the stretch is just $1$.`,
  vocabulary: [
    { term: "Intercept form", definition: r`$f(x)=a(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots$. Built from zeros $r$, multiplicities $m$, and the stretch $a$.` },
    { term: "Leading coefficient a", definition: r`The constant out front. It sets the sign of the end behavior and the vertical stretch.` },
    { term: "Standard form", definition: r`The expanded polynomial $a_nx^n+\cdots+a_1x+a_0$, written from the highest degree down.` },
    { term: "Fundamental Theorem of Algebra", definition: r`A non-constant polynomial of degree $n\ge1$ has exactly $n$ complex zeros (the real ones are included) when you count multiplicity.` },
  ],
  formulaIds: ["u2.intercept-form", "u2.solve-for-a", "u2.fundamental-theorem", "u2.multiplicity-behavior"],
  sections: [
    {
      id: "roots-to-factors",
      title: "Zeros become factors, with the opposite sign",
      body: r`A zero of $-8$ makes the factor $(x+8)$ equal $0$, so a zero $r$ gives the factor $(x-r)$. A zero of $4$ gives $(x-4)$.

If no $a$-value or point is given, use $a=1$. For example, a cubic with zeros $-2$, $1$ and $5$ is $f(x)=(x+2)(x-1)(x-5)$.`,
      callout: { tone: "warning", text: r`A zero of $-8$ gives $(x+8)$, never $(x-8)$.` },
    },
    {
      id: "multiplicity-words",
      title: "Pass, bounce and curve become exponents",
      body: r`'Passes' means exponent $1$, 'bounces' means exponent $2$ (or any even number), and 'curves' means exponent $3$ (or any odd number of at least $3$).

The exponents must add to the degree the problem names: quartic means total $4$, quintic means total $5$. A quintic that bounces at $9$ and curves at $3$ is $(x-9)^2(x-3)^3$ because $2+3=5$.`,
      callout: { tone: "teacher", text: r`If a problem names more degree than the zeros you are given (a quartic with only two zeros), spread the extra degree over the given zeros. Mr. Gloade accepts any valid answer.` },
    },
    {
      id: "standard-form",
      title: "Multiplying out to standard form",
      body: r`Multiply two factors at a time, collect like terms, and then multiply by the next factor. Do not forget the $a$-value at the end.

For $(x+2)(x-1)(x-5)$: first $(x+2)(x-1)=x^2+x-2$, then $(x^2+x-2)(x-5)=x^3-4x^2-7x+10$.`,
    },
    {
      id: "solve-for-a",
      title: "Finding a from a point",
      body: r`1. Write a factor for each zero.
2. Put an $a$ in front.
3. Substitute the given point $(x_0,y_0)$ into the **factored** form.
4. Solve for $a$.
5. Write the final function with $a$ plugged in.

The explorer shows $f(x)=\tfrac43(x+2)(x-3)$, which passes through $(1,-8)$.`,
      visual: {
        kind: "polynomial-explorer",
        props: { roots: [-2, 3], multiplicities: [1, 1], leading: 1.3333 },
        caption: r`Zeros $-2$ and $3$; the point $(1,-8)$ gives $-8=a(3)(-2)$, so $a=\tfrac43$.`,
      },
      callout: { tone: "warning", text: r`The given point cannot be a zero: if $x_0$ is a root, every $a$ works and you learn nothing.` },
    },
    {
      id: "from-graph",
      title: "Writing from a graph",
      body: r`Read each x-intercept and decide pass, bounce or curve from its shape. The end behavior tells you the sign of $a$. Then use a clearly marked point (often the y-intercept) to find $a$ exactly as in the last step.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-5, 5],
          y: [-8, 8],
          curves: [{ kind: "fn", expr: "-0.5*(x+2)^2*(x-1)*(x-3)", tone: "accent" }],
          points: [
            { x: -2, y: 0, label: "(-2, 0)" },
            { x: 1, y: 0, label: "(1, 0)" },
            { x: 3, y: 0, label: "(3, 0)" },
            { x: 0, y: -6, label: "(0, -6)", tone: "success" },
          ],
        },
        caption: r`Bounce at $-2$, passes at $1$ and $3$, both ends down, and the point $(0,-6)$.`,
      },
    },
  ],
  examples: [
    {
      id: "ex-cubic-three-zeros",
      title: "Cubic from three zeros, to standard form",
      difficulty: 1,
      problem: r`Write a cubic with zeros $-2$, $1$ and $5$ in intercept form and in standard form.`,
      steps: [
        { text: "Each zero becomes a factor with the opposite sign. No $a$ is given, so $a=1$.", math: r`f(x)=(x+2)(x-1)(x-5)` },
        { text: "Multiply the first two factors.", math: r`(x+2)(x-1)=x^2+x-2` },
        { text: "Multiply that by the third factor.", math: r`(x^2+x-2)(x-5)=x^3-5x^2+x^2-5x-2x+10` },
        { text: "Combine like terms.", math: r`x^3-4x^2-7x+10` },
      ],
      answer: r`$f(x)=(x+2)(x-1)(x-5)=x^3-4x^2-7x+10$.`,
    },
    {
      id: "ex-quartic-bounce",
      title: "Quartic with a bounce",
      difficulty: 2,
      problem: r`Write a quartic that bounces at $x=3$ and passes through the axis at $x=-1$ and $x=4$. Give it in intercept form, then standard form.`,
      steps: [
        { text: "A bounce means multiplicity $2$. The multiplicities $2+1+1$ add to the degree $4$.", math: r`f(x)=(x-3)^2(x+1)(x-4)` },
        { text: "Expand the square and the two linear factors separately.", math: r`(x-3)^2=x^2-6x+9,\qquad(x+1)(x-4)=x^2-3x-4` },
        { text: "Multiply the two trinomials.", math: r`x^4-3x^3-4x^2-6x^3+18x^2+24x+9x^2-27x-36` },
        { text: "Combine like terms by degree.", math: r`x^4-9x^3+23x^2-3x-36` },
      ],
      answer: r`$f(x)=(x-3)^2(x+1)(x-4)=x^4-9x^3+23x^2-3x-36$.`,
    },
    {
      id: "ex-find-a",
      title: "Finding a from a point",
      difficulty: 3,
      problem: r`A cubic has zeros $-1$, $2$ and $5$ and passes through $(3,16)$. Write the function.`,
      steps: [
        { text: "Build the factors and put an $a$ in front.", math: r`f(x)=a(x+1)(x-2)(x-5)` },
        { text: "Substitute the point $(3,16)$ into the factored form.", math: r`16=a(3+1)(3-2)(3-5)` },
        { text: "Simplify the factors, watching the signs: $(4)(1)(-2)=-8$.", math: r`16=-8a` },
        { text: "Solve for $a$.", math: r`a=-2` },
        { text: "Write the function, and check that $a<0$ with odd degree gives left up, right down.", math: r`f(x)=-2(x+1)(x-2)(x-5)` },
      ],
      answer: r`$f(x)=-2(x+1)(x-2)(x-5)$.`,
    },
    {
      id: "ex-quintic-graph",
      title: "Quintic from a graph",
      difficulty: 4,
      problem: r`A graph has a bounce at $x=-3$ and a flat curve-through at $x=1$, and is a quintic. It passes through $(2,100)$. Find the function.`,
      diagram: {
        type: "graph",
        x: [-6, 4],
        y: [-60, 160],
        curves: [{ kind: "fn", expr: "4*(x+3)^2*(x-1)^3", tone: "accent" }],
        points: [{ x: -3, y: 0, label: "(-3, 0)" }, { x: 1, y: 0, label: "(1, 0)" }, { x: 2, y: 100, label: "(2, 100)", tone: "success" }],
        step: 20,
      },
      steps: [
        { text: "Bounce means multiplicity $2$, curve means $3$. Together $2+3=5$, matching 'quintic'.", math: r`f(x)=a(x+3)^2(x-1)^3` },
        { text: "Substitute $(2,100)$ into the factored form.", math: r`100=a(5)^2(1)^3=25a` },
        { text: "Solve.", math: r`a=4` },
        { text: "Check the ends: $a>0$ and odd degree should give left down, right up, which matches the graph.", math: r`f(x)=4(x+3)^2(x-1)^3` },
      ],
      answer: r`$f(x)=4(x+3)^2(x-1)^3$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-write-factored",
      afterSection: "multiplicity-words",
      question: {
        prompt: r`Write a quartic in intercept form that has a zero of $2$ with multiplicity $3$ (it curves) and passes through the axis at $x=-5$. Use $a=1$.`,
        answer: { kind: "expression", expr: "(x-2)^3*(x+5)", variables: ["x"], form: "factored", display: "(x-2)^3(x+5)" },
        answerDisplay: "(x-2)^3(x+5)",
        hints: [r`A zero of $2$ gives the factor $(x-2)$, and a curve means exponent $3$.`, r`A zero of $-5$ gives $(x+5)$ with exponent $1$. The total degree is $3+1=4$.`],
        solution: [
          { text: "Zero $2$ with a curve gives $(x-2)^3$.", math: r`(x-2)^3` },
          { text: "Zero $-5$ passes through, so it is $(x+5)^1$. Multiply with $a=1$.", math: r`f(x)=(x-2)^3(x+5)` },
        ],
        inputHint: "Type like (x-2)^3(x+5).",
      },
    },
    {
      id: "cp-find-a",
      afterSection: "solve-for-a",
      question: {
        prompt: r`A quadratic has zeros $-2$ and $3$ and passes through $(1,-8)$. What is $a$? (Enter a fraction.)`,
        answer: { kind: "numeric", value: 4 / 3, exact: "4/3", lowestTerms: true, display: "\\frac{4}{3}" },
        answerDisplay: r`\frac{4}{3}`,
        hints: [r`Write $f(x)=a(x+2)(x-3)$ and substitute $x=1$, $y=-8$.`, r`$(1+2)(1-3)=3\cdot(-2)=-6$.`],
        solution: [
          { text: "Substitute the point into the factored form.", math: r`-8=a(1+2)(1-3)` },
          { text: "Simplify the product of the factors.", math: r`-8=-6a` },
          { text: "Divide both sides by $-6$.", math: r`a=\tfrac{4}{3}` },
        ],
        distractors: [
          { value: "-3/4", misconception: "fraction-arithmetic", feedback: "You inverted the fraction. $a=-8/(-6)$, so $a=4/3$." },
          { value: "8/6", misconception: "arithmetic", feedback: "Simplify to lowest terms: $4/3$." },
        ],
      },
    },
    { id: "cp-intercept-template", afterSection: "from-graph", question: { templateId: "u2.build-from-graph.intercept-form", difficulty: 2 } },
    { id: "cp-from-point-template", afterSection: "solve-for-a", question: { templateId: "u2.solve-for-a.from-point", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Writing $(x-8)$ for a zero of $-8$, or $(x+4)$ for a zero of $4$.`,
      why: r`The factor must be $0$ at the zero. $(x+8)=0$ when $x=-8$.`,
      fix: r`Write $(x-r)$ with the zero $r$ in place, so a negative zero becomes a plus sign in the factor.`,
      id: "sign-error",
    },
    {
      mistake: r`Plugging the point into the expanded polynomial, or dropping $a$ when multiplying out.`,
      why: r`Substituting into the factored form is a one-step equation. After solving, $a$ must multiply every term of the expanded polynomial.`,
      fix: r`Find $a$ in factored form, then write $f(x)=a(\ldots)$. If you expand, distribute $a$ to every term.`,
      id: "distribution",
    },
    {
      mistake: r`Choosing multiplicities so the degree does not match the name, like a quintic with $(x-9)^2(x-3)^2$.`,
      why: r`The exponents add up to the degree. $2+2=4$ makes a quartic, not a quintic.`,
      fix: r`After you choose exponents, add them and compare with the degree in the problem.`,
      id: "multiplicity-behavior",
    },
    {
      mistake: r`Sign errors when substituting the point, such as computing $(3+1)(3-2)(3-5)=8$.`,
      why: r`$(3-5)=-2$ is negative, so the product $4\cdot1\cdot(-2)=-8$ is negative.`,
      fix: r`Evaluate each factor on its own line before multiplying.`,
      id: "sign-error",
    },
    {
      mistake: r`Making a graph bounce at a multiplicity-3 zero or curve at a multiplicity-2 zero.`,
      why: r`Even multiplicity bounces and odd multiplicity of at least 3 curves through.`,
      fix: r`Match the graph's shape at each intercept to the exponent before you write the factor.`,
      id: "multiplicity-behavior",
    },
    {
      mistake: r`Thinking a polynomial through given zeros is always unique when the problem leaves multiplicities open.`,
      why: r`A quartic with zeros $1$ and $-2$ can be $(x-1)(x+2)^3$, $(x-1)^2(x+2)^2$ or $(x-1)^3(x+2)$. All are valid.`,
      fix: r`Check that your answer meets every stated condition; many answers may be correct.`,
    },
  ],
  practice: {
    templateIds: [
      "u2.write-from-roots.intercept-form",
      "u2.write-from-roots.standard-form",
      "u2.solve-for-a.from-point",
      "u2.solve-for-a.then-evaluate",
      "u2.build-from-graph.intercept-form",
      "u2.build-from-graph.standard-form",
      "u2.poly-operations.multiply",
    ],
  },
  mastery: {
    templateIds: [
      "u2.write-from-roots.intercept-form",
      "u2.write-from-roots.standard-form",
      "u2.solve-for-a.from-point",
      "u2.build-from-graph.intercept-form",
      "u2.build-from-graph.standard-form",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Intercept form comes first: $y=a(x-r_1)^{m_1}\cdots$ with roots inside the factors with the opposite sign. If no $a$-value or point is given, use $a=1$. 'Passes' is multiplicity 1, 'bounces' is 2 (or even), and 'curves' is 3 (or odd). Mr. Gloade's five steps for a leading coefficient other than 1 are: use the roots for factors, write an $a$ in front, plug in a point $(x,y)$, solve for $a$, put $a$ into the function. For a point the work is shown as $y_0=a(x_0-r_1)^{m_1}\cdots$. Standard form is built by multiplying two factors at a time, and fractions are left as separate terms such as $\tfrac{x^3}{2}-\tfrac{3x^2}{2}$. Graph problems use the zeros and a clearly marked point, often the y-intercept; end behavior tells you the sign of $a$. Homework 3 has ten problems plus a bonus, and some are open-ended ('write three different quartics through a point').`,
  corrections: [
    {
      source: "Day 4-5 Writing Polynomials Guided Notes.pdf, p. 1 (Fundamental Theorem of Algebra box)",
      issue: r`The box says 'Any polynomial raised to the nth power will have n roots (real or complex)'.`,
      correction: r`The precise statement is: a non-constant polynomial of **degree $n$** has exactly $n$ complex zeros, counting multiplicity. The notes' own examples (a quartic has 4 roots, a cubic has 3) match this version.`,
    },
    {
      source: "Day 7 Writing.Building Poly homework.pdf, items 1 and 4 (and the hints sheet)",
      issue: r`Item 1 ('cubic with one root at 6') does not say the root is triple. Item 4 ('two zeroes at $-3$ and $-6$') gives no pass or bounce information, though the hint assumes a double root at $-3$.`,
      correction: r`Both have more than one correct answer. State the multiplicities (for example 'triple root at 6' or 'bounces at $-3$, passes at $-6$'), or accept any answer that satisfies every stated condition.`,
    },
  ],
};
