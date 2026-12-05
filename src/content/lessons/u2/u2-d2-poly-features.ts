import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d2-poly-features",
  objectives: [
    "I can read the degree, the sign of a, the zeros and their multiplicities from intercept form.",
    "I can describe end behavior using x → -∞ and x → +∞ notation from the sign of a and the parity of the degree.",
    "I can predict whether the graph passes through, bounces off, or curves through the x-axis at each zero.",
    "I can explain why only the sign of a, not its size, matters for end behavior.",
  ],
  intuition: r`A polynomial in intercept form, $f(x)=a(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots$, tells you its whole personality up front. Far from the origin the highest power wins, so the two ends of the graph behave like $y=x^2$, $y=x^3$, $y=-x^2$ or $y=-x^3$. Near each zero, the exponent on its factor decides the shape: an odd exponent crosses the axis and an even exponent turns around.`,
  vocabulary: [
    { term: "Intercept form", definition: r`A polynomial written as $a(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots$, showing its zeros and multiplicities directly.` },
    { term: "Zero (root, x-intercept)", definition: r`A value $r$ with $f(r)=0$. On the graph it is the point $(r,0)$.` },
    { term: "Multiplicity", definition: r`How many times a factor repeats: the exponent on $(x-r)$.` },
    { term: "End behavior", definition: r`What $y$ does as $x\to-\infty$ (far left) and as $x\to+\infty$ (far right).` },
    { term: "Pass, bounce, curve", definition: r`Multiplicity 1: the graph passes straight through. Even multiplicity: it bounces (touches and turns back). Odd multiplicity 3 or more: it curves through with a flat spot.` },
  ],
  formulaIds: ["u2.intercept-form", "u2.multiplicity-behavior", "u2.end-behavior-rule", "u2.fundamental-theorem"],
  sections: [
    {
      id: "read-intercept-form",
      title: "Read intercept form first",
      body: r`In $f(x)=a(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots$ the number $a$ out front sets the sign, each $r$ is a zero, and each exponent $m$ is that zero's **multiplicity**.

The **degree** is the sum of the multiplicities, not the number of factors. For $f(x)=2(x-1)^2(x-3)^3$ the degree is $2+3=5$.`,
      callout: { tone: "warning", text: r`The factor $(x+4)$ means the zero is $x=-4$. Set the factor equal to $0$ to find it: $x+4=0$.` },
    },
    {
      id: "multiplicity-shapes",
      title: "Multiplicity: pass, bounce or curve",
      body: r`Try changing the multiplicity of each zero in the explorer. Multiplicity $1$ **passes** straight through the axis. Even multiplicity **bounces** because the sign of the factor does not change. Odd multiplicity of $3$ or more **curves** through the axis with a flat spot.

The graph below is the investigation function $f(x)=2(x-1)^2(x-3)^3$.`,
      visual: {
        kind: "polynomial-explorer",
        props: { roots: [1, 3], multiplicities: [2, 3], leading: 2 },
        caption: r`At $x=1$ (multiplicity 2) the graph bounces. At $x=3$ (multiplicity 3) it curves through.`,
      },
      callout: { tone: "teacher", text: r`Mr. Gloade's summary: first power is 'pass', even power is 'bounce', odd power (3 or more) is 'curve'. Say 'pass' for multiplicity 1, not 'straight' or 'curve'.` },
    },
    {
      id: "end-behavior",
      title: "End behavior: sign of a, parity of the degree",
      body: r`Far from the origin the term with the highest power dominates, so only two facts matter: whether the degree is **even or odd**, and whether $a$ is **positive or negative**. The size of $a$ (0.001 or 2) never changes the shape of the ends.

Write it as two lines, left then right: $x\to-\infty,\ y\to\;?$ and $x\to+\infty,\ y\to\;?$.`,
      visual: { kind: "end-behavior-explorer", caption: r`Change the degree and the sign of $a$ and watch both ends.` },
    },
    {
      id: "four-cases",
      title: "The four cases",
      body: r`Match your polynomial to one of the four reference graphs: $y=x^2$, $y=x^3$, $y=-x^2$, $y=-x^3$. Even degree means the two ends point the same way; odd degree means they point opposite ways.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["", r`$a>0$`, r`$a<0$`],
          rows: [
            [r`Even degree (like $y=\pm x^2$)`, r`left up, right up`, r`left down, right down`],
            [r`Odd degree (like $y=\pm x^3$)`, r`left down, right up`, r`left up, right down`],
          ],
        },
        caption: "Left up means y goes to +∞ as x goes to −∞.",
      },
      callout: { tone: "tip", text: r`Say 'y goes to +∞' or 'y goes to −∞' rather than 'increasing' or 'decreasing' for the ends. 'Increasing' also means something about intervals, and mixing them up is a common slip.` },
    },
  ],
  examples: [
    {
      id: "ex-quadratic",
      title: "Two simple zeros",
      difficulty: 1,
      problem: r`For $f(x)=2(x-1)(x-3)$, give the degree, end behavior, and the zeros with what the graph does at each.`,
      steps: [
        { text: "Add the multiplicities for the degree.", math: r`1+1=2\ \text{(quadratic)}` },
        { text: "The sign of $a$ is positive and the degree is even, so both ends go up.", math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to+\infty` },
        { text: "Set each factor to zero. Both have multiplicity 1, so the graph passes through.", math: r`(1,0)\ \text{pass},\quad(3,0)\ \text{pass}` },
      ],
      answer: r`Degree 2; both ends up; zeros $(1,0)$ and $(3,0)$ both pass.`,
    },
    {
      id: "ex-cubic-negative",
      title: "Negative a, mixed multiplicities",
      difficulty: 2,
      problem: r`For $g(x)=-0.5(x+4)(x-2)^2$, give the degree, end behavior, and the behavior at each zero.`,
      steps: [
        { text: "Degree is the sum of the multiplicities.", math: r`1+2=3\ \text{(cubic)}` },
        { text: "The degree is odd and $a=-0.5<0$, so it matches $y=-x^3$: left up, right down. Only the sign mattered, not the $0.5$.", math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to-\infty` },
        { text: "$x+4=0$ gives $x=-4$ with multiplicity 1: pass.", math: r`(-4,0)\ \text{pass}` },
        { text: "$x-2=0$ gives $x=2$ with multiplicity 2 (even): bounce.", math: r`(2,0)\ \text{bounce}` },
      ],
      answer: r`Cubic; left up, right down; passes at $(-4,0)$ and bounces at $(2,0)$.`,
    },
    {
      id: "ex-sixth-degree",
      title: "Three zeros, degree 6",
      difficulty: 3,
      problem: r`For $h(x)=0.02(x+6)^3(x-1)^2(x-5)$, find the degree, end behavior and behavior at every zero.`,
      steps: [
        { text: "Add multiplicities: $3+2+1$.", math: r`\text{degree } 6` },
        { text: "Even degree with $a=0.02>0$ behaves like $y=x^2$: both ends up. A small $a$ is still positive.", math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to+\infty` },
        { text: "$x=-6$ has multiplicity 3 (odd, at least 3): the graph curves through with a flat spot.", math: r`(-6,0)^3\ \text{curve}` },
        { text: "$x=1$ has multiplicity 2: bounce. $x=5$ has multiplicity 1: pass.", math: r`(1,0)^2\ \text{bounce},\quad(5,0)\ \text{pass}` },
      ],
      answer: r`6th degree; both ends up; curves at $-6$, bounces at $1$, passes at $5$.`,
    },
    {
      id: "ex-eighth-degree",
      title: "High degree and a standard-form check",
      difficulty: 4,
      problem: r`(a) For $p(x)=-\tfrac{1}{10}\,x\,(x+3)^4(x-7)^3$, give the degree, end behavior and behavior at each zero. (b) Give the end behavior of $q(x)=-2x^5+5x^3+10$.`,
      steps: [
        { text: "The factor $x$ is $(x-0)^1$, so the zero $0$ has multiplicity 1. Degree is $1+4+3$.", math: r`\text{degree }8` },
        { text: "Even degree and $a=-\tfrac1{10}<0$ behaves like $y=-x^2$: both ends down.", math: r`x\to\pm\infty,\ y\to-\infty` },
        { text: "Zeros: $0$ (multiplicity 1) passes, $-3$ (multiplicity 4) bounces, $7$ (multiplicity 3) curves.", math: r`(0,0)\ \text{pass},\ (-3,0)^4\ \text{bounce},\ (7,0)^3\ \text{curve}` },
        { text: "For (b) the leading term is $-2x^5$: odd degree and negative coefficient, like $y=-x^3$.", math: r`x\to-\infty,\ y\to+\infty;\quad x\to+\infty,\ y\to-\infty` },
      ],
      answer: r`(a) 8th degree, both ends down, pass at 0, bounce at $-3$, curve at 7. (b) Left up, right down.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-degree-count",
      afterSection: "read-intercept-form",
      question: {
        prompt: r`What is the degree of $f(x)=4(x-1)^2(x+5)^3\,x$?`,
        answer: { kind: "numeric", value: 6, exact: "6" },
        answerDisplay: "6",
        hints: [r`The degree is the sum of the multiplicities, not the number of factors.`, r`The factor $x$ has multiplicity $1$.`],
        solution: [{ text: "Add the multiplicities.", math: "2+3+1=6" }],
        distractors: [
          { value: "3", misconception: "end-behavior", feedback: "That counts the number of distinct factors. Add the exponents instead." },
          { value: "5", misconception: "end-behavior", feedback: "Don't forget the lone factor $x$, which has multiplicity 1." },
        ],
      },
    },
    { id: "cp-multiplicity-match", afterSection: "multiplicity-shapes", question: { templateId: "u2.zeros-multiplicity.list-zeros", difficulty: 2 } },
    {
      id: "cp-end-choice",
      afterSection: "four-cases",
      question: {
        prompt: r`Which statement describes the end behavior of $f(x)=-3(x-2)^2(x+1)^3$?`,
        answer: {
          kind: "choice",
          correct: "b",
          options: [
            { id: "a", label: r`$x\to-\infty,\ y\to-\infty$ and $x\to+\infty,\ y\to+\infty$`, misconception: "end-behavior", feedback: "That is an odd-degree graph with a positive $a$. Here $a=-3$ is negative." },
            { id: "b", label: r`$x\to-\infty,\ y\to+\infty$ and $x\to+\infty,\ y\to-\infty$` },
            { id: "c", label: r`Both ends go to $+\infty$`, misconception: "end-behavior", feedback: "Both ends the same direction needs an even degree. The degree here is $2+3=5$." },
            { id: "d", label: r`Both ends go to $-\infty$`, misconception: "end-behavior", feedback: "Both ends the same direction needs an even degree. The degree here is $2+3=5$." },
          ],
        },
        answerDisplay: r`\text{left up, right down}`,
        hints: [r`Add the multiplicities to get the degree.`, r`Degree 5 is odd, like $y=x^3$, and $a$ is negative, which flips it.`],
        solution: [
          { text: "Degree is $2+3=5$ (odd) and $a=-3<0$.", math: r`\text{like } y=-x^3` },
          { text: "A negative odd function rises on the left and falls on the right.", math: r`x\to-\infty,\ y\to+\infty;\ x\to+\infty,\ y\to-\infty` },
        ],
      },
    },
    { id: "cp-end-template", afterSection: "four-cases", question: { templateId: "u2.end-behavior.statements", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Using the size of $a$: 'since $a=0.001$ the graph is almost flat and goes to $0$.'`,
      why: r`A positive number, however small, is multiplied by something that grows without bound. The sign of $a$ decides the direction; its size only stretches the graph.`,
      fix: r`Ignore the size of $a$ for end behavior. Ask only: even or odd degree, and is $a$ positive or negative?`,
      id: "end-behavior",
    },
    {
      mistake: r`Calling $2(x-1)^2(x-3)^3$ a cubic because it has two factors, or because the biggest exponent is $3$.`,
      why: r`Each factor contributes its multiplicity to the degree. Multiplying out would give a leading term $2x^5$.`,
      fix: r`Add the exponents on every factor: $2+3=5$.`,
      id: "end-behavior",
    },
    {
      mistake: r`Reading $(x+4)$ as a zero at $x=4$.`,
      why: r`A zero makes the factor equal $0$. $x+4=0$ when $x=-4$.`,
      fix: r`Set the factor equal to $0$ and solve. The zero has the opposite sign to the number inside the factor.`,
      id: "sign-error",
    },
    {
      mistake: r`Calling a multiplicity-1 zero a 'curve' because $1$ is odd, or making a multiplicity-3 zero bounce.`,
      why: r`Odd multiplicity always crosses the axis. Multiplicity 1 crosses at a normal slope; multiplicity 3 or more crosses with a flat spot. Only even multiplicity bounces.`,
      fix: r`1 means pass, even means bounce, odd 3 or more means curve.`,
      id: "multiplicity-behavior",
    },
    {
      mistake: r`Writing the end behavior of a negative cubic as 'left down, right up'.`,
      why: r`The parent $y=x^3$ falls on the left and rises on the right. A negative $a$ reflects it across the x-axis.`,
      fix: r`Sketch the reference graph $y=-x^3$ beside your work: left up, right down.`,
      id: "end-behavior",
    },
  ],
  practice: {
    templateIds: [
      "u2.end-behavior.statements",
      "u2.end-behavior.match",
      "u2.end-behavior.select-all",
      "u2.zeros-multiplicity.list-zeros",
      "u2.zeros-multiplicity.behavior-match",
      "u2.zeros-multiplicity.degree-and-intercepts",
    ],
  },
  mastery: {
    templateIds: [
      "u2.end-behavior.statements",
      "u2.end-behavior.select-all",
      "u2.zeros-multiplicity.list-zeros",
      "u2.zeros-multiplicity.behavior-match",
      "u2.zeros-multiplicity.degree-and-intercepts",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`This is a graphing-calculator investigation: you compare $f(x)=2(x-1)(x-3)$ with $f(x)=2(x-1)^2(x-3)^3$, then fill a table of six functions (degree 3 to 7, small $a$-values like $-0.6$ to $0.2$) with the sign of $a$, the degree, left and right behavior, the x-intercepts and 'what happens'. End behavior is written on two lines, left then right ($x\to-\infty,\ y\to+\infty$). Zeros are written as ordered pairs such as $(1,0)$. Homework 1 asks for the same table for six factored polynomials **without a calculator**; the hardest items combine multiplicity 3 or 4 with a negative $a$.`,
  corrections: [
    {
      source: "Your study guide — Unit 2, Days 2–3 bullets",
      issue: "The guide says \"Zeros = x-intercepts\".",
      correction: "Real zeros are x-intercepts. Non-real zeros have no x-intercept. A degree-$n$ polynomial has $n$ zeros counting multiplicity and complex ones.",
    },
    {
      source: "Day 2 Polynomials Features Guided Notes.docx and Notes key p. 3",
      issue: r`The end-behavior section lists three possible outcomes (+∞, −∞, 'specific value'), and describes the ends as 'increasing' or 'decreasing'. The multiplicity summary says 'first power: pass; even: bounce; odd: curve', although a first power is also odd. The Day 2 homework key calls multiplicity 1 'straight'.`,
      correction: r`For every non-constant polynomial the ends always go to $+\infty$ or $-\infty$; 'specific value' applies to other function families. This lesson says 'y goes to +∞/−∞' for ends, 'pass' for multiplicity 1, and 'curve' for odd multiplicity of at least 3.`,
    },
  ],
};
