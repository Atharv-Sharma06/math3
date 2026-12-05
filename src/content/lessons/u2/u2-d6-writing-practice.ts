import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d6-writing-practice",
  objectives: [
    "I can combine every writing technique (multiplicity words, a from a point, graphs, conjugates) in one problem.",
    "I can decide whether a problem wants intercept form or standard form.",
    "I can check a finished polynomial against the degree, the given point and the end behavior.",
  ],
  intuition: r`Every writing problem is the same story: collect all the zeros (including hidden conjugates), assign multiplicities that add up to the degree, find $a$ from one extra point, and only then decide whether to leave the answer factored or multiply it out. The skill here is not a new method but choosing the right order and checking the result.`,
  vocabulary: [
    { term: "Intercept form", definition: r`$a(x-r_1)^{m_1}\cdots$. Use it when the question says 'represent the graph in intercept form' or does not ask for expansion.` },
    { term: "Standard form", definition: r`The expanded polynomial. Use it when the question says 'write in standard form'.` },
    { term: "Hidden zero", definition: r`A conjugate partner that the problem does not state but that real coefficients require.` },
  ],
  formulaIds: ["u2.intercept-form", "u2.solve-for-a", "u2.complex-conjugate-pair", "u2.radical-conjugate-pair", "u2.fundamental-theorem"],
  sections: [
    {
      id: "decision-path",
      title: "A checklist for any writing problem",
      body: r`1. **Zeros:** list the stated zeros, then add conjugates for any $i$ or square-root zeros.
2. **Multiplicities:** pass is 1, bounce is 2, curve is 3. Do they add to the named degree?
3. **Factors:** $(x-r)$ with the opposite sign; multiply each conjugate pair into a real quadratic.
4. **a:** substitute the extra point into the factored form and solve. If none is given, $a=1$.
5. **Form:** leave factored for 'intercept form', expand with $a$ distributed for 'standard form'.`,
      visual: {
        kind: "polynomial-explorer",
        props: { roots: [2, 5], multiplicities: [1, 2], leading: 0.2 },
        caption: r`$f(x)=\tfrac15(x-2)(x-5)^2$ passes through $(0,-10)$.`,
      },
    },
    {
      id: "check-work",
      title: "Three ways to check",
      body: r`After you write the polynomial: (1) **degree**: do the multiplicities (plus conjugate pairs) add up to the name? (2) **point**: plug the given point back into your final function. (3) **ends**: does the sign of $a$ with the parity of the degree match the end behavior the problem describes?`,
      callout: { tone: "tip", text: r`Checking a zero is quick: put it into your expanded polynomial and confirm it gives $0$.` },
    },
    {
      id: "imaginary-on-graph",
      title: "Imaginary zeros and the graph",
      body: r`Imaginary zeros such as $\pm 2i$ count toward the degree and appear in the polynomial as the factor $(x^2+4)$, but they are never x-intercepts. A graph description such as 'bounces at $-9i$' cannot be right. When a problem mixes real and imaginary zeros, only the real ones can pass, bounce or curve.`,
    },
  ],
  examples: [
    {
      id: "ex-standard-form-quartic",
      title: "Quartic from a description, standard form",
      difficulty: 2,
      problem: r`Write a quartic in standard form that passes through the axis at $x=1$ and curves through at $x=-3$.`,
      steps: [
        { text: "Pass means exponent 1 and curve means exponent 3, which total 4. With no $a$ given, $a=1$.", math: r`f(x)=(x-1)(x+3)^3` },
        { text: "Expand the cube first.", math: r`(x+3)^3=x^3+9x^2+27x+27` },
        { text: "Multiply by $(x-1)$.", math: r`x^4+9x^3+27x^2+27x-x^3-9x^2-27x-27` },
        { text: "Combine like terms.", math: r`x^4+8x^3+18x^2-27` },
        { text: "Check both zeros: $f(1)=1+8+18-27=0$ and $f(-3)=81-216+162-27=0$.", math: r`f(1)=0,\quad f(-3)=0` },
      ],
      answer: r`$f(x)=x^4+8x^3+18x^2-27$.`,
    },
    {
      id: "ex-from-graph-point",
      title: "Intercept form from a graph with the y-intercept",
      difficulty: 3,
      problem: r`A cubic graph passes through the x-axis at $x=2$ and bounces at $x=5$, and its y-intercept is $(0,-10)$. Write it in intercept form.`,
      diagram: {
        type: "graph",
        x: [-1, 8],
        y: [-12, 12],
        curves: [{ kind: "fn", expr: "0.2*(x-2)*(x-5)^2", tone: "accent" }],
        points: [{ x: 2, y: 0, label: "(2, 0)" }, { x: 5, y: 0, label: "(5, 0)" }, { x: 0, y: -10, label: "(0, -10)", tone: "success" }],
      },
      steps: [
        { text: "Pass at 2 gives multiplicity 1, bounce at 5 gives multiplicity 2. Total degree 3.", math: r`f(x)=a(x-2)(x-5)^2` },
        { text: "Use the y-intercept $(0,-10)$.", math: r`-10=a(0-2)(0-5)^2=a(-2)(25)=-50a` },
        { text: "Solve for $a$ and write the answer.", math: r`a=\tfrac15,\qquad f(x)=\tfrac15(x-2)(x-5)^2` },
      ],
      answer: r`$f(x)=\tfrac15(x-2)(x-5)^2$.`,
    },
    {
      id: "ex-mixed-quintic",
      title: "Mixed multiplicities through a point",
      difficulty: 4,
      problem: r`Write a quintic with a bounce at $x=-3$ and a curve at $x=1$ through the point $(2,100)$. Does it match left down, right up?`,
      steps: [
        { text: "Bounce is 2, curve is 3, total 5.", math: r`f(x)=a(x+3)^2(x-1)^3` },
        { text: "Substitute the point.", math: r`100=a(5)^2(1)^3=25a` },
        { text: "Solve for $a$.", math: r`a=4` },
        { text: "Check the ends: $a>0$ and odd degree gives left down, right up, as required.", math: r`f(x)=4(x+3)^2(x-1)^3` },
      ],
      answer: r`$f(x)=4(x+3)^2(x-1)^3$, which has left down, right up.`,
    },
    {
      id: "ex-imaginary-double",
      title: "Imaginary zeros with a bounce and a point",
      difficulty: 5,
      problem: r`A polynomial with real coefficients has zeros $2i$ and a bounce at $x=1$, and passes through $(0,-8)$. Write it in standard form, then say how many x-intercepts its graph has.`,
      steps: [
        { text: "The partner $-2i$ is also a zero. The pair multiplies to $x^2+4$. The bounce gives $(x-1)^2$, so the degree is 4.", math: r`f(x)=a(x^2+4)(x-1)^2` },
        { text: "Use $(0,-8)$.", math: r`-8=a(4)(1)=4a\ \Rightarrow\ a=-2` },
        { text: "Expand $(x-1)^2(x^2+4)$.", math: r`(x^2-2x+1)(x^2+4)=x^4-2x^3+5x^2-8x+4` },
        { text: "Distribute $a=-2$ to every term.", math: r`-2x^4+4x^3-10x^2+16x-8` },
        { text: "Only the real zero $x=1$ is an x-intercept.", math: r`1\ \text{x-intercept (a bounce)}` },
      ],
      answer: r`$f(x)=-2x^4+4x^3-10x^2+16x-8$. Its graph has one x-intercept, at $x=1$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-radical-standard",
      afterSection: "decision-path",
      question: {
        prompt: r`Write in standard form the quadratic with rational coefficients that has the zero $\sqrt3$ and leading coefficient $2$.`,
        answer: { kind: "expression", expr: "2*x^2-6", variables: ["x"], form: "expanded", display: "2x^2-6" },
        answerDisplay: "2x^2-6",
        hints: [r`The partner of $\sqrt3$ is $-\sqrt3$.`, r`$(x-\sqrt3)(x+\sqrt3)=x^2-3$. Then multiply by $2$.`],
        solution: [
          { text: "Include the conjugate and multiply the pair.", math: r`(x-\sqrt3)(x+\sqrt3)=x^2-3` },
          { text: "Distribute $a=2$.", math: r`2x^2-6` },
        ],
      },
    },
    {
      id: "cp-find-a-neg",
      afterSection: "check-work",
      question: {
        prompt: r`A cubic with zeros $-1$, $2$ and $4$ passes through $(3,-8)$. Find $a$.`,
        answer: { kind: "numeric", value: 2, exact: "2" },
        answerDisplay: "2",
        hints: [r`Write $f(x)=a(x+1)(x-2)(x-4)$.`, r`At $x=3$ the factors are $4$, $1$ and $-1$.`],
        solution: [
          { text: "Substitute into the factored form.", math: r`-8=a(3+1)(3-2)(3-4)=a(4)(1)(-1)` },
          { text: "Simplify and solve.", math: r`-8=-4a\ \Rightarrow\ a=2` },
        ],
        distractors: [
          { value: "-2", misconception: "sign-error", feedback: "Check the sign of $(3-4)=-1$. The product of the factors is $-4$, so $a=(-8)/(-4)=2$." },
        ],
      },
    },
    { id: "cp-write-poly", afterSection: "imaginary-on-graph", question: { templateId: "u2.complex-conjugates.write-polynomial", difficulty: 3 } },
    { id: "cp-build-std", afterSection: "imaginary-on-graph", question: { templateId: "u2.build-from-graph.standard-form", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Saying an imaginary root such as $-9i$ bounces or passes on the graph.`,
      why: r`Imaginary zeros are not x-intercepts, so the real graph has no shape to describe there.`,
      fix: r`Only real zeros get a pass, bounce or curve. Imaginary zeros contribute a factor like $x^2+81$.`,
      id: "multiplicity-behavior",
    },
    {
      mistake: r`Expanding $(x+9i)(x-9i)$ as $x^2-81$.`,
      why: r`$-(9i)^2=-81i^2=+81$, so the middle terms cancel and the constant is positive.`,
      fix: r`Remember $(x+qi)(x-qi)=x^2+q^2$.`,
      id: "sign-error",
    },
    {
      mistake: r`Solving for $a$ and then leaving it out of the final answer.`,
      why: r`Without $a$ the polynomial no longer passes through the given point.`,
      fix: r`Always rewrite the final function with the value of $a$ in front, then check the point.`,
    },
    {
      mistake: r`Not seeing which given zeros already imply a conjugate partner.`,
      why: r`$2i$, $1+\sqrt3$ and $4-i$ all need partners; $3$ and $-1$ do not.`,
      fix: r`Scan the zero list for $i$ and square-root terms before you start multiplying.`,
      id: "missed-solution",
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
      "u2.complex-conjugates.write-polynomial",
      "u2.complex-conjugates.missing-zeros",
    ],
  },
  mastery: {
    templateIds: [
      "u2.write-from-roots.standard-form",
      "u2.build-from-graph.intercept-form",
      "u2.solve-for-a.from-point",
      "u2.complex-conjugates.write-polynomial",
      "u2.complex-conjugates.missing-zeros",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`This is 'Writing Polynomial Worksheet 2' (eight problems): a quartic in standard form from two roots plus a bounce, a cubic from a graph with zeros $1$ and $6$ (bounce) and the point $(0,-4)$, a quartic in intercept form through $(1,-20)$, a quadratic with root $8i$ and $a=5$, a cubic with roots $3$ and $-\sqrt7$, a quintic bouncing at $-3$ and curving at $-8$ through $(-2,12)$, a quintic with zeros $\pm9i$ and a triple root at $0$ with $a=\tfrac13$, and a quadratic with $\sqrt2$ and $a=\tfrac17$. Complex roots are conjugated automatically. Answers are in intercept form when the question says 'represent the graph in intercept form' and in standard form otherwise.`,
  corrections: [
    {
      source: "Day 8 Review Writing Polynomial practice Hints.pdf and Key.pdf (worksheet header 'Unit 3 Writing Polynomial Worksheet 2')",
      issue: r`The file names and headers use the old numbering ('Day 8', 'Unit 3'). In the key, an imaginary root $-9i$ is first written as 'bounces' and then crossed out and replaced with 'pass'.`,
      correction: r`The worksheet belongs to Unit 2, Day 6 on this platform. Imaginary zeros are not x-intercepts, so neither 'bounce' nor 'pass' describes them.`,
    },
  ],
};
