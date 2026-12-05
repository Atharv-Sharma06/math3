import type { LessonContent } from "@/lib/content/types";

const T = String.raw;

export const content: LessonContent = {
  lessonId: "u6-d7-review",
  objectives: [
    "I can simplify, multiply, divide, add and subtract rational expressions, and state restrictions and the LCD.",
    "I can solve rational equations and reject extraneous solutions.",
    "I can find the inverse of a function of the form $y=\\frac{ax+b}{cx+d}$ and tell an inverse from a reciprocal.",
    "I can list every key feature of a rational function and classify its asymptotes as horizontal, slant, or neither.",
    "I can match rational functions to their graphs.",
  ],
  intuition: T`Unit 6 has two halves that fit together. The first half is **algebra**: factor, cancel, find a common denominator, clear fractions, and always keep track of what $x$ cannot be. The second half is **graphs**: the factored form tells you the zeros, the vertical asymptotes, the holes and the end behavior. The same habit powers both halves. Factor completely, and look at what cancels.`,
  vocabulary: [
    { term: "Excluded value", definition: T`A value of $x$ that makes an original denominator $0$.` },
    { term: "LCD", definition: T`The least common denominator, written in factored form with each distinct factor at its highest power.` },
    { term: "Extraneous solution", definition: T`A value that comes from the algebra but makes an original denominator $0$.` },
    { term: "Reciprocal vs. inverse", definition: T`The reciprocal of $f(x)$ is $\frac{1}{f(x)}$. The inverse $f^{-1}$ undoes $f$ by swapping $x$ and $y$. They are different things.` },
    { term: "Hole vs. asymptote", definition: T`A hole is a single missing point from a factor that cancels. A vertical asymptote comes from a denominator factor that remains.` },
  ],
  formulaIds: [
    "u6.excluded-values",
    "u6.cancel-factors",
    "u6.multiply-rational",
    "u6.divide-rational",
    "u6.add-rational",
    "u6.lcd-build",
    "u6.complex-fraction",
    "u6.cross-multiply",
    "u6.combined-work",
    "u6.mobius-inverse",
    "u6.vertical-asymptote",
    "u6.hole-coordinates",
    "u6.horizontal-asymptote-rules",
    "u6.slant-asymptote",
  ],
  sections: [
    {
      id: "test-map",
      title: "What the review covers",
      body: T`The review packet has ten questions. You are asked to do some of the parts of each (for example "complete 4 of 6"), and when hints are given you must still show your work.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Skill", "Typical question", "Key move"],
          rows: [
            ["Simplify", "Sum or difference of cubes over a trinomial; common numeric factor; monomials", "Factor GCF, then special patterns, then cancel"],
            ["Add and subtract", "Perfect-square denominators; unlike linear; trinomial LCDs", "Factor, build the LCD, distribute the minus"],
            ["Multiply and divide", "Monomial times binomial; GCFs", "Flip only the second; restrictions from all denominators"],
            ["Reciprocal and LCD", "Write the reciprocal; state the LCD", "Flip the fraction; factored LCD"],
            ["Solve", "Integer answers or two valid answers; shared factor in a denominator", "Clear with the LCD, then check"],
            ["Inverse", "$y=\\frac{ax+b}{cx+d}$", "Swap $x,y$; collect the $y$ terms; factor"],
            ["Features", "Zeros, pass or bounce, y-intercept, VAs, approach, holes, HA", "Factor and keep the features template"],
            ["Asymptote types", "Numerator degrees $2,1,0,3$ over a linear", "Compare degrees; exactly $+1$ is slant"],
            ["Matching", "Functions to graphs", "Check holes, asymptotes and intercepts"],
          ],
        },
      },
    },
    {
      id: "algebra-recap",
      title: "Algebra recap: one habit",
      body: T`Every operation starts the same way: **factor everything completely, GCF first**, and list the excluded values from the original denominators.

- **Simplify.** Cancel shared factors.
- **Multiply.** Factor, cancel across, multiply what is left.
- **Divide.** Flip the second fraction. Include the divisor's numerator in the restrictions.
- **Add or subtract.** Build the LCD, rewrite, combine numerators, distribute the minus, factor again.
- **Complex fractions.** Combine the top and the bottom, then divide.`,
    },
    {
      id: "equations-recap",
      title: "Equations: clear, solve, check",
      body: T`With an equals sign, multiply every term by the LCD, solve what remains (linear, or move everything to one side and factor), and compare every answer with the excluded values. Cross out any extraneous root.

Do not solve when there is no equals sign. Write the LCD in factored form when asked for it.`,
    },
    {
      id: "inverse-recap",
      title: "Inverses of y = (ax + b)/(cx + d)",
      body: T`The reciprocal of a function flips the fraction. The **inverse** swaps $x$ and $y$ and solves for $y$.

Procedure: swap, multiply out the denominator, gather every $y$ term on one side, factor $y$ out, and divide. For $y=\frac{ax+b}{cx+d}$ the result is $y^{-1}=\frac{b-dx}{cx-a}$.

This function is one-to-one when $ad-bc\neq 0$, so it has an inverse. Without that condition (for example $\frac{2x+4}{x+2}=2$ for all $x\neq -2$) the function is constant and has no inverse.`,
    },
    {
      id: "graph-recap",
      title: "Graph recap and asymptote types",
      body: T`From the factored form, read in order: zeros and pass or bounce, y-intercept, vertical asymptotes and same or opposite approach, holes, and the horizontal asymptote.

To classify end behavior, compare degrees $n$ (numerator) and $d$ (denominator). $n<d$: horizontal $y=0$. $n=d$: horizontal at the ratio of leading coefficients. $n=d+1$: slant. $n\ge d+2$: neither.`,
      visual: {
        kind: "rational-explorer",
        props: { numeratorRoots: [-3, 1], denominatorRoots: [1, 2], leading: 1 },
        caption: T`The shared root $1$ becomes a hole. Try moving it to see how the hole becomes a vertical asymptote when it is no longer shared.`,
      },
    },
    {
      id: "strategy",
      title: "Strategy for the test",
      body: T`1. Read the operation word and the symbols. Is there an equals sign?
2. Factor everything first.
3. Write restrictions before you cancel.
4. For graphs, use the features template in the same order every time.
5. If hints or answers are given, you still must show the work.
6. Check one value. Pick a non-excluded $x$ and test the original against your answer.`,
      callout: { tone: "teacher", text: T`The review packet uses "complete 4 of 6" and "3 of 4" formats, so spend your time on the parts you can do cleanly and carefully rather than rushing all of them.` },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Simplify with a difference of cubes",
      difficulty: 2,
      problem: T`Simplify $\dfrac{2x-8}{x^3-64}$ and state the excluded value(s).`,
      steps: [
        { text: "Factor the denominator as a difference of cubes and the numerator with its GCF.", math: T`\frac{2(x-4)}{(x-4)(x^2+4x+16)}` },
        { text: "The trinomial $x^2+4x+16$ has discriminant $16-64<0$, so it is never $0$. The only restriction is from $(x-4)$.", math: T`x\neq 4` },
        { text: "Cancel $(x-4)$.", math: T`\frac{2}{x^2+4x+16}` },
      ],
      answer: T`$\dfrac{2}{x^2+4x+16}$, with $x\neq 4$`,
    },
    {
      id: "e2",
      title: "Subtract with a perfect-square denominator",
      difficulty: 3,
      problem: T`Subtract: $\dfrac{5}{(x-3)^2}-\dfrac{2}{x-3}$.`,
      steps: [
        { text: "The LCD takes the highest power of $(x-3)$.", math: T`\text{LCD}=(x-3)^2,\quad x\neq 3` },
        { text: "Only the second fraction needs a multiplier, $(x-3)$.", math: T`\frac{5}{(x-3)^2}-\frac{2(x-3)}{(x-3)^2}` },
        { text: "Combine numerators, distributing the minus over $(x-3)$.", math: T`\frac{5-2(x-3)}{(x-3)^2}=\frac{5-2x+6}{(x-3)^2}=\frac{11-2x}{(x-3)^2}` },
      ],
      answer: T`$\dfrac{11-2x}{(x-3)^2}$, with $x\neq 3$`,
    },
    {
      id: "e3",
      title: "Solve with a shared factor in the denominators",
      difficulty: 3,
      problem: T`Solve $\dfrac{4}{x^2-7x}+\dfrac{1}{x}=\dfrac{3}{x-7}$.`,
      steps: [
        { text: "Factor $x^2-7x=x(x-7)$. Restrictions:", math: T`x\neq 0,\ x\neq 7` },
        { text: "The LCD is $x(x-7)$. Multiply every term.", math: T`4+(x-7)=3x` },
        { text: "Solve.", math: T`x-3=3x\ \Rightarrow\ -3=2x\ \Rightarrow\ x=-\tfrac{3}{2}` },
        { text: "It is not $0$ or $7$. Verify: the left side is $\\frac{16}{51}-\\frac{2}{3}=-\\frac{6}{17}$ and the right is $\\frac{3}{-17/2}=-\\frac{6}{17}$.", math: T`x=-\tfrac{3}{2}\ \checkmark` },
      ],
      answer: T`$x=-\dfrac{3}{2}$`,
    },
    {
      id: "e4",
      title: "Inverse of a rational function",
      difficulty: 4,
      problem: T`Find the inverse of $f(x)=\dfrac{2x+1}{x-3}$.`,
      steps: [
        { text: "Replace $f(x)$ with $y$, then swap $x$ and $y$.", math: T`x=\frac{2y+1}{y-3}` },
        { text: "Multiply both sides by $(y-3)$ and distribute.", math: T`x(y-3)=2y+1\ \Rightarrow\ xy-3x=2y+1` },
        { text: "Gather every $y$ term on one side and the rest on the other.", math: T`xy-2y=3x+1` },
        { text: "Factor out $y$ and divide.", math: T`y(x-2)=3x+1\ \Rightarrow\ y=\frac{3x+1}{x-2}` },
        { text: "Check with the formula: $a=2,b=1,c=1,d=-3$ gives $\\frac{b-dx}{cx-a}=\\frac{1+3x}{x-2}$.", math: T`f^{-1}(x)=\frac{3x+1}{x-2}` },
      ],
      answer: T`$f^{-1}(x)=\dfrac{3x+1}{x-2}$`,
    },
    {
      id: "e5",
      title: "Features of a function with a hole",
      difficulty: 4,
      problem: T`Describe the features of $f(x)=\dfrac{2(x-1)(x+3)}{(x-1)(x-5)}$.`,
      steps: [
        { text: "$(x-1)$ is on the top and bottom, so it cancels. That gives a hole.", math: T`g(x)=\frac{2(x+3)}{x-5},\quad x\neq 1` },
        { text: "The hole's y-coordinate uses the simplified function.", math: T`g(1)=\frac{2(4)}{-4}=-2\ \Rightarrow\ (1,-2)` },
        { text: "Zero from $(x+3)$, which has odd multiplicity, so the graph passes. The y-intercept is $g(0)=\\frac{6}{-5}$.", math: T`(-3,0),\qquad \left(0,-\tfrac{6}{5}\right)` },
        { text: "The vertical asymptote comes from $(x-5)$, with odd multiplicity, so the graph goes to opposite infinities on the two sides.", math: T`x=5` },
        { text: "Degrees $2$ and $2$ give $y=\\frac{2}{1}$. The hole does not change it.", math: T`y=2` },
      ],
      answer: T`Hole $(1,-2)$; zero $(-3,0)$ (pass); y-intercept $\left(0,-\frac{6}{5}\right)$; VA $x=5$ (opposite); HA $y=2$.`,
    },
    {
      id: "e6",
      title: "Classify the asymptote",
      difficulty: 5,
      problem: T`Classify the end-behavior asymptote of each function as horizontal, slant, or neither: (a) $\dfrac{x^2+3}{x-1}$, (b) $\dfrac{x+3}{x-1}$, (c) $\dfrac{5}{x-1}$, (d) $\dfrac{2x^3+3}{x-1}$.`,
      steps: [
        { text: "Compare the numerator degree $n$ with the denominator degree $d=1$ for each.", math: T`n=2,\ 1,\ 0,\ 3` },
        { text: "(a) $n=d+1$, so it is a slant asymptote. Divide: $x^2+3=(x-1)(x+1)+4$, so the line is $y=x+1$." },
        { text: "(b) $n=d$, horizontal at $y=\\frac{1}{1}=1$. (c) $n<d$, horizontal at $y=0$." },
        { text: "(d) $n=d+2$. There is no horizontal and no slant asymptote; the ends behave like $2x^2$." },
      ],
      answer: T`(a) slant $y=x+1$. (b) horizontal $y=1$. (c) horizontal $y=0$. (d) neither.`,
    },
  ],
  checkpoints: [
    { id: "cp-simplify", afterSection: "algebra-recap", question: { templateId: "u6.simplify-rational.special", difficulty: 3 } },
    { id: "cp-addsub", afterSection: "algebra-recap", question: { templateId: "u6.add-subtract-rational.combine", difficulty: 3 } },
    { id: "cp-solve", afterSection: "equations-recap", question: { templateId: "u6.extraneous-rational.reject", difficulty: 3 } },
    {
      id: "cp-inverse",
      afterSection: "inverse-recap",
      question: {
        prompt: T`Find the inverse of $f(x)=\dfrac{x+1}{x-2}$.`,
        answer: { kind: "expression", expr: "(2*x+1)/(x-1)", variables: ["x"], labels: ["y", "f^-1(x)"] },
        answerDisplay: T`f^{-1}(x)=\frac{2x+1}{x-1}`,
        hints: [T`Swap $x$ and $y$: $x=\frac{y+1}{y-2}$.`, T`Clear the denominator: $xy-2x=y+1$. Then gather the $y$ terms.`],
        solution: [
          { text: "Swap $x$ and $y$, then clear the denominator.", math: T`x(y-2)=y+1\ \Rightarrow\ xy-2x=y+1` },
          { text: "Gather the $y$ terms, factor and divide.", math: T`xy-y=2x+1\ \Rightarrow\ y(x-1)=2x+1\ \Rightarrow\ y=\frac{2x+1}{x-1}` },
        ],
        distractors: [{ value: "(x-2)/(x+1)", misconception: "inverse-procedure", feedback: T`That is the RECIPROCAL, $\frac{1}{f(x)}$. The inverse swaps $x$ and $y$ and solves.` }],
        inputHint: "Type a fraction like (2x+1)/(x-1)",
      },
    },
    { id: "cp-holes", afterSection: "graph-recap", question: { templateId: "u6.holes-va.classify", difficulty: 3 } },
    { id: "cp-ha", afterSection: "graph-recap", question: { templateId: "u6.horizontal-asymptotes.compare-degrees", difficulty: 2 } },
    { id: "cp-match", afterSection: "graph-recap", question: { templateId: "u6.rational-graph.match-equation", difficulty: 3 } },
    { id: "cp-work", afterSection: "strategy", question: { templateId: "u6.work-problems.together", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: T`Mixing up the reciprocal and the inverse of a rational function.`,
      why: T`The reciprocal of $f$ is $\frac{1}{f(x)}$, one over the function. The inverse swaps the roles of $x$ and $y$ and undoes $f$.`,
      fix: T`For an inverse, swap $x$ and $y$ first, then solve for $y$ by collecting the $y$ terms.`,
      id: "inverse-procedure",
    },
    {
      mistake: T`Forgetting to write the LCD in factored form, or multiplying it out.`,
      why: T`The factored LCD shows which factors of each denominator are present and makes cancellation visible.`,
      fix: T`Keep denominators factored. Multiply out only the numerator.`,
      id: "factoring-error",
    },
    {
      mistake: T`Dropping a hole after simplifying: writing $g(x)=\frac{2(x+3)}{x-5}$ and saying nothing about $x=1$.`,
      why: T`The original function is not defined at $x=1$, so the graph has an open circle there.`,
      fix: T`Always note cancelled factors as holes and compute the y-coordinate from the simplified function.`,
      id: "asymptote-hole",
    },
    {
      mistake: T`Thinking a hole changes the horizontal asymptote.`,
      why: T`Cancelling a common factor lowers both the numerator and denominator degrees by the same amount, so the comparison (and the leading coefficients) are unchanged.`,
      fix: T`Find the HA from the degrees and leading coefficients; the hole is separate.`,
      id: "asymptote-hole",
    },
    {
      mistake: T`Calling a function with a numerator two degrees higher a "slant/oblique" asymptote case.`,
      why: T`Slant needs a gap of exactly $1$. With a gap of $2$ the end behavior is like a parabola or cubic, not a line.`,
      fix: T`Compare $n$ and $d$: $n=d+1$ is slant; $n\ge d+2$ is neither.`,
      id: "end-behavior",
    },
    {
      mistake: T`Keeping an excluded value as a solution, or ignoring restrictions from a shared factor like $x^2-7x=x(x-7)$.`,
      why: T`Every original denominator must be factored to find all restrictions; extraneous roots are exactly the values that violate them.`,
      fix: T`Write the restrictions first and test each root against them.`,
      id: "extraneous-solution",
    },
  ],
  practice: {
    templateIds: [
      "u6.rational-domain.excluded",
      "u6.simplify-rational.cancel",
      "u6.simplify-rational.special",
      "u6.multiply-divide-rational.multiply",
      "u6.multiply-divide-rational.divide",
      "u6.add-subtract-rational.combine",
      "u6.add-subtract-rational.lcd",
      "u6.complex-fractions.simplify",
      "u6.solve-rational.linear",
      "u6.solve-rational.quadratic",
      "u6.extraneous-rational.reject",
      "u6.extraneous-rational.identify",
      "u6.holes-va.vertical-asymptotes",
      "u6.holes-va.hole-coordinates",
      "u6.holes-va.classify",
      "u6.horizontal-asymptotes.value",
      "u6.slant-asymptote.equation",
      "u6.slant-asymptote.which-have",
      "u6.rational-intercepts.x-intercepts",
      "u6.rational-intercepts.y-intercept",
      "u6.rational-graph.features",
      "u6.rational-graph.match-equation",
      "u6.work-problems.together",
      "u1.inverse-algebraic.linear",
    ],
  },
  mastery: {
    templateIds: [
      "u6.simplify-rational.special",
      "u6.multiply-divide-rational.divide",
      "u6.add-subtract-rational.combine",
      "u6.solve-rational.quadratic",
      "u6.extraneous-rational.reject",
      "u6.holes-va.hole-coordinates",
      "u6.horizontal-asymptotes.value",
      "u6.rational-graph.features",
    ],
    count: 5,
    difficulties: [2, 3, 4],
  },
  teacherNotes: T`The review packet has ten questions: Q1 simplify (do 3), Q2 add or subtract (do 4 of 6), Q3 multiply or divide (do 4 of 6), Q4 write the reciprocal, Q5 state the (least) common denominator (do 4 of 6), Q6 solve (do 3 of 4), Q7 inverses of $y=\frac{ax+b}{cx+d}$, Q8 features of three functions, Q9 classify as horizontal, slant or oblique, and Q10 match three functions to three graphs. Mr. Gloade's inverse method is to swap $x$ and $y$, clear the denominator, collect the $y$ terms, factor $y$, divide, and write the result with $y^{-1}$ notation. Answers for simplified expressions are in factored form. The hints PDF gives answers for Q1 to Q8; you must still show your work. The test is Day 8 on the syllabus.`,
  corrections: [
    {
      source: "Unit 6 Review Packet Key.pdf, page 4 (Q9d)",
      issue: T`$\frac{2x^3+3}{x-1}$ is labeled "oblique". The degree gap is $2$, so there is no oblique asymptote. Also "slant" and "oblique" are synonyms, yet the question lists them as separate choices.`,
      correction: T`The answer is "neither horizontal nor slant": the ends behave like $2x^2$. The slant case would be $\frac{2x^2+3}{x-1}$.`,
    },
    {
      source: "Unit 6 Review Packet Hints.pdf, page 4 (Q8b hole)",
      issue: T`The hint lists the hole as $(4,4)$, while the key shows $(4,-4)$.`,
      correction: T`For $-2(x+2)/(x-1)$ at $x=4$ the value is $\frac{-2(6)}{3}=-4$, so the hole is $(4,-4)$.`,
    },
    {
      source: "Unit 6 Review Packet (Q7) and the inverse concept in Unit 1",
      issue: T`A function has an inverse FUNCTION only if it is one-to-one (or has a restricted domain). The packet states Q7 inverses without this qualification.`,
      correction: T`Each function $\frac{ax+b}{cx+d}$ with $ad-bc\neq 0$ is one-to-one on its domain, so its inverse is a function. If $ad-bc=0$ the function is constant and has no inverse.`,
    },
  ],
};
