import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-quiz-review",
  objectives: [
    "I can simplify, standardize and name polynomials, including two-variable ones, and state the leading coefficient.",
    "I can write polynomials from descriptions and graphs, finding a from a point.",
    "I can complete the full 12-row feature table for a factored polynomial.",
    "I can tell which skill a quiz problem is testing and choose the matching method.",
  ],
  intuition: r`The Days 1 to 4 quiz is really four skills in one: handle the algebra of polynomials, name and read them, graph them, and write them. Each skill uses the same short toolkit: standard form to name, intercept form to read and write, and substitution to find $a$ and the y-intercept. Review by asking, for each problem, 'which of those four is this?'`,
  vocabulary: [
    { term: "Standard form", definition: r`Terms written from highest degree to lowest, ties in alphabetical order.` },
    { term: "Intercept form", definition: r`$a(x-r_1)^{m_1}(x-r_2)^{m_2}\cdots$, with zeros and multiplicities visible.` },
    { term: "Local extremum", definition: r`A local maximum or minimum: a turning point of the graph. A bounce zero is also a local extremum.` },
    { term: "Feature table", definition: r`The 12 rows Mr. Gloade uses for every graph: $a$, degree, end behavior, zeros, what happens, y-int, local max, local min, increase, decrease, domain, range.` },
  ],
  formulaIds: [
    "u2.degree-of-term",
    "u2.combine-like-terms",
    "u2.binomial-square",
    "u2.intercept-form",
    "u2.solve-for-a",
    "u2.y-intercept",
    "u2.end-behavior-rule",
    "u2.multiplicity-behavior",
  ],
  sections: [
    {
      id: "whats-on-it",
      title: "What the quiz covers",
      body: r`Based on the review sheet there are four families of questions: simplify and rewrite in standard form, name and give the leading coefficient, write polynomials (from descriptions and graphs), and graph with a full table. Some sheets let you choose which items to complete, so spend your time on the ones you can finish accurately.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Skill", "Method", "Watch for"],
          rows: [
            ["Operations", "Distribute, then collect like terms", "Flip every sign when subtracting; middle term of a square"],
            ["Naming", "Standard form, then degree and number of terms", "Total degree of multi-variable terms; leading coefficient sign"],
            ["Writing", "Zeros to factors, a from a point", "Opposite sign inside factors; degree must match"],
            ["Graphing", "Ends, zeros, y-int, turning points, intervals", "x-values for intervals; brackets only where reached"],
          ],
        },
      },
    },
    {
      id: "recap-by-skill",
      title: "Key ideas, skill by skill",
      body: r`**Operations.** Add coefficients, keep variable parts; multiply coefficients and add exponents.

**Naming.** Degree of a term is the sum of exponents; degree of the polynomial is the largest of those. Name it '[degree] [number of terms]' and read the leading coefficient after reordering.

**Features.** Degree is the sum of multiplicities; sign of $a$ plus parity of degree gives the ends; multiplicity 1 passes, even bounces, odd 3 or more curves.

**Writing.** Zero $r$ becomes $(x-r)$; substitute the extra point into the factored form to solve for $a$.`,
      visual: {
        kind: "polynomial-explorer",
        props: { roots: [-2, 1], multiplicities: [2, 3], leading: 0.25 },
        caption: r`$f(x)=\tfrac14(x+2)^2(x-1)^3$: bounce at $-2$, curve at $1$. We use it in the worked examples below.`,
      },
    },
    {
      id: "strategy",
      title: "Strategy for quiz day",
      body: r`Work the items you are sure of first. For any table question write the degree before anything else, because it gives the end behavior and the number of turning points. Always check a written polynomial three ways: the degree matches the name, the given point makes the equation true, and the end behavior matches the graph.

Two checks catch most errors: re-evaluate the y-intercept with each sign on its own line, and make sure every interval uses x-values.`,
      callout: { tone: "tip", text: r`If a problem says only 'a quartic with roots at $1$ and $-2$' there are several correct answers. Pick one that clearly satisfies every stated condition.` },
    },
    {
      id: "traps",
      title: "Traps the answer keys fall into",
      body: r`Teacher keys occasionally contain errors, so verify against the rule rather than copying. The review key expands $(3x-4y)^2$ with a leading $3x^2$ instead of $9x^2$, and the Day 3 key writes the interval of decrease with an open bracket at a turning point. If your answer differs from a key, redo it by the rule before assuming you are wrong.`,
    },
  ],
  examples: [
    {
      id: "ex-simplify-name",
      title: "Simplify and name",
      difficulty: 2,
      problem: r`Simplify $(4x^2-3x+7)-(x^2+5x-2)+(2x-6)$ and name the result.`,
      steps: [
        { text: "Distribute the minus sign to the second polynomial only. The plus before the third is already fine.", math: r`4x^2-3x+7-x^2-5x+2+2x-6` },
        { text: "Combine like terms by degree.", math: r`(4x^2-x^2)+(-3x-5x+2x)+(7+2-6)` },
        { text: "Simplify.", math: r`3x^2-6x+3` },
      ],
      answer: r`$3x^2-6x+3$, a quadratic trinomial with leading coefficient $3$.`,
    },
    {
      id: "ex-name-multivariable",
      title: "Naming a two-variable polynomial",
      difficulty: 3,
      problem: r`Name $2-5x^2y^3+0.7x^6$ and give its leading coefficient.`,
      steps: [
        { text: "Find the degree of each term. For two variables, add the exponents.", math: r`2:\ 0,\quad -5x^2y^3:\ 2+3=5,\quad 0.7x^6:\ 6` },
        { text: "The largest is 6, and there are three terms.", math: r`\text{6th degree trinomial}` },
        { text: "Put it in standard form, highest degree first, then read the first coefficient.", math: r`0.7x^6-5x^2y^3+2` },
      ],
      answer: r`A 6th degree trinomial with leading coefficient $0.7$.`,
    },
    {
      id: "ex-write-from-description",
      title: "Write a quintic from a description",
      difficulty: 4,
      problem: r`Write a quintic that bounces at $x=-2$ and curves at $x=1$ and passes through $(3,50)$.`,
      steps: [
        { text: "Bounce means multiplicity 2, curve means 3. The sum is 5, matching quintic.", math: r`f(x)=a(x+2)^2(x-1)^3` },
        { text: "Substitute $(3,50)$ into the factored form.", math: r`50=a(5)^2(2)^3=200a` },
        { text: "Solve for $a$.", math: r`a=\tfrac{50}{200}=\tfrac14` },
        { text: "Write the function. $a>0$ with odd degree gives left down, right up.", math: r`f(x)=\tfrac14(x+2)^2(x-1)^3` },
      ],
      answer: r`$f(x)=\tfrac14(x+2)^2(x-1)^3$.`,
    },
    {
      id: "ex-full-table",
      title: "The full feature table",
      difficulty: 5,
      problem: r`Complete the 12-row table for $f(x)=\tfrac14(x+2)^2(x-1)^3$ from the previous example.`,
      steps: [
        { text: "Rows 1 to 3: $a=\tfrac14$, degree $2+3=5$, odd with $a>0$: left down, right up.", math: r`x\to-\infty,\ y\to-\infty;\quad x\to+\infty,\ y\to+\infty` },
        { text: "Rows 4 and 5: zeros and what happens.", math: r`(-2,0)^2\ \text{bounce},\quad(1,0)^3\ \text{curve}` },
        { text: "Row 6, y-intercept: keep the sign of the odd power.", math: r`f(0)=\tfrac14(4)(-1)=-1\ \Rightarrow\ (0,-1)` },
        { text: "Rows 7 and 8: the bounce at $-2$ touches the axis from below, so it is a local max. Between $-2$ and $1$ the graph dips to a local min. The calculator gives its value.", math: r`\text{local max }(-2,0),\quad\text{local min }(-0.8,\,-2.100)` },
        { text: "Rows 9 and 10: use x-values. The flat zero at $1$ is not a turning point.", math: r`\uparrow\ (-\infty,-2]\cup[-0.8,\infty),\quad\downarrow\ [-2,-0.8]` },
        { text: "Rows 11 and 12: odd degree.", math: r`D=(-\infty,\infty),\quad R=(-\infty,\infty)` },
      ],
      answer: r`Left down, right up; bounce at $(-2,0)$, curve at $(1,0)$; y-int $(0,-1)$; local max $(-2,0)$, local min $(-0.8,-2.100)$; increasing $(-\infty,-2]\cup[-0.8,\infty)$, decreasing $[-2,-0.8]$; domain and range all reals.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-total-zeros",
      afterSection: "recap-by-skill",
      question: {
        prompt: r`How many zeros (counting multiplicity) does $f(x)=-3x(x-2)^2(x+7)^3$ have?`,
        answer: { kind: "numeric", value: 6, exact: "6" },
        answerDisplay: "6",
        hints: [r`By the Fundamental Theorem of Algebra the number of zeros equals the degree.`, r`Add the multiplicities, remembering that $x$ is $(x-0)^1$.`],
        solution: [{ text: "Add the multiplicities $1+2+3$.", math: "1+2+3=6" }],
        distractors: [{ value: "3", misconception: "concept-misread", feedback: "That counts the distinct zeros. Count each zero as many times as its multiplicity." }],
      },
    },
    { id: "cp-name", afterSection: "recap-by-skill", question: { templateId: "u2.poly-classify.name-it", difficulty: 3 } },
    { id: "cp-end", afterSection: "strategy", question: { templateId: "u2.end-behavior.statements", difficulty: 3 } },
    { id: "cp-from-point", afterSection: "strategy", question: { templateId: "u2.solve-for-a.from-point", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Expanding $(3x-4y)^2$ as $9x^2+16y^2$ or $3x^2-24xy+16y^2$.`,
      why: r`The square needs the cross term $-2(3x)(4y)=-24xy$, and $(3x)^2=9x^2$, not $3x^2$.`,
      fix: r`Use $a^2-2ab+b^2$ with $a=3x$, $b=4y$: $9x^2-24xy+16y^2$.`,
      id: "distribution",
    },
    {
      mistake: r`Not collecting all like terms when three polynomials are added or subtracted, for example missing a cancellation.`,
      why: r`Terms that cancel (like $+2x^3-2x^3$) can leave a constant or lower-degree answer, which changes the name.`,
      fix: r`Group like terms by degree in columns and check each column before naming the result.`,
      id: "arithmetic",
    },
    {
      mistake: r`Using the largest exponent of one variable for the degree of a multi-variable term, or reading the y-intercept from the first factor.`,
      why: r`Degree of a term is the sum of all exponents. The y-intercept needs every factor evaluated at $0$.`,
      fix: r`Add exponents within each term; substitute $0$ into every factor and multiply with signs.`,
      id: "concept-misread",
    },
    {
      mistake: r`Writing 'bounces at the origin and passes at 4' as $x(x-4)$.`,
      why: r`A bounce needs multiplicity 2, so the factor is $x^2$, not $x$.`,
      fix: r`$x^2(x-4)$: bounce means exponent 2.`,
      id: "multiplicity-behavior",
    },
  ],
  practice: {
    templateIds: [
      "u2.poly-operations.add-subtract",
      "u2.poly-operations.multiply",
      "u2.poly-classify.name-it",
      "u2.poly-classify.leading-coefficient",
      "u2.end-behavior.statements",
      "u2.zeros-multiplicity.list-zeros",
      "u2.poly-graph.match-graph",
      "u2.poly-extrema-intervals.increasing-intervals",
      "u2.poly-extrema-intervals.range-from-graph",
      "u2.write-from-roots.intercept-form",
      "u2.write-from-roots.standard-form",
      "u2.solve-for-a.from-point",
      "u2.build-from-graph.intercept-form",
    ],
  },
  mastery: {
    templateIds: [
      "u2.poly-operations.multiply",
      "u2.poly-classify.name-it",
      "u2.poly-graph.match-graph",
      "u2.poly-extrema-intervals.increasing-intervals",
      "u2.solve-for-a.from-point",
      "u2.build-from-graph.intercept-form",
      "u2.write-from-roots.standard-form",
    ],
    count: 5,
    difficulties: [2, 3, 4],
  },
  teacherNotes: r`The Days 1 to 4 quiz review has 31 items: 1 to 10 simplify and write in standard form (subtraction, a binomial squared, binomial times trinomial, products of three-variable terms), 11 to 19 name the polynomial and give its leading coefficient (including fractions and decimals like $-0.75x$), 20 to 29 write polynomials in intercept or standard form (four from graphs, and an open-ended 8th-degree item with several correct answers), and 30 to 31 graph and complete the 12-row table (a quartic with four simple zeros and a negative $a$, and a 6th-degree with two triple zeros). Extrema on this sheet are given to 2 decimals and intervals use closed brackets at the extrema. The unit page places a quiz on Days 1 to 4 on the Day 6 class.`,
  corrections: [
    {
      source: "Day 4 Quiz 3.1 Review WS Key.pdf, p. 1, item 2",
      issue: r`$(3x-4y)^2$ is expanded as $3x^2-12xy-12xy+16y^2=3x^2-24xy+16y^2$.`,
      correction: r`$(3x)(3x)=9x^2$, so the correct result is $9x^2-24xy+16y^2$. The Hints sheet has the correct $9x^2$.`,
    },
    {
      source: "Day 3 Graphing Polynomials Notes key.pdf, p. 2, item 4",
      issue: r`The intervals of decrease are written with an open bracket at a turning point while the matching increase interval uses a closed bracket.`,
      correction: r`Use a closed bracket at turning points in both intervals, as in the rest of the key.`,
    },
  ],
};
