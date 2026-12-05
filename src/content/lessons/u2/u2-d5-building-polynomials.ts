import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d5-building-polynomials",
  objectives: [
    "I can name the conjugate of a radical, imaginary or complex root.",
    "I can multiply a conjugate pair into a real quadratic using $i^2=-1$ or $\\sqrt{a}\\sqrt{a}=a$.",
    "I can build a polynomial in standard form from real, radical and imaginary zeros by including every conjugate.",
    "I can apply a leading coefficient, including fractions and negatives, and count the final degree.",
  ],
  intuition: r`When a polynomial has ordinary (real) coefficients, its non-real zeros cannot travel alone: a zero like $3i$ always brings its partner $-3i$ with it, and a zero like $\sqrt7$ brings $-\sqrt7$. Multiplying a partner pair together makes the $i$ or the radical disappear, which is exactly why the final polynomial has clean real coefficients. So building a polynomial means collecting all the zeros, including the ones the problem does not say out loud.`,
  vocabulary: [
    { term: "Conjugate", definition: r`The partner of $p+qi$ is $p-qi$ (only the sign of the $i$ part flips); the partner of $p+q\sqrt{s}$ is $p-q\sqrt{s}$.` },
    { term: "Imaginary unit i", definition: r`The number with $i^2=-1$, so $\sqrt{-9}=3i$.` },
    { term: "Complex number", definition: r`A number $a+bi$ with real part $a$ and imaginary part $b$.` },
    { term: "Conjugate pair", definition: r`Two zeros that are conjugates of each other. Their factors multiply to a real quadratic.` },
  ],
  formulaIds: ["u2.complex-conjugate-pair", "u2.radical-conjugate-pair", "u2.complex-multiply", "u2.imaginary-unit", "u2.fundamental-theorem", "u2.intercept-form"],
  sections: [
    {
      id: "conjugate-rule",
      title: "Every radical or imaginary zero brings a partner",
      body: r`If a polynomial has real (rational, for radicals) coefficients and $p+qi$ is a zero, then so is $p-qi$. For radicals, if $p+q\sqrt{s}$ is a zero, so is $p-q\sqrt{s}$. Only the sign of the $i$-part or the radical part flips; the rest stays.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Given zero", "Its conjugate"],
          rows: [
            [r`$\sqrt7$`, r`$-\sqrt7$`],
            [r`$3i$`, r`$-3i$`],
            [r`$-2i$`, r`$2i$`],
            [r`$1+5i$`, r`$1-5i$`],
            [r`$3i-7$`, r`$-3i-7$`],
          ],
        },
        caption: r`For $3i-7$ the real part $-7$ does not change. Only the sign on the $i$ flips.`,
      },
      callout: { tone: "warning", text: r`The rule needs a hypothesis: the polynomial must have real coefficients (rational coefficients for radical partners). It also applies to square-root radicals only. A cube root has no sign-flip partner: $-\sqrt[3]{11}$ is not a zero of $x^3-11$, which has the one real zero $\sqrt[3]{11}$ and two complex ones.` },
    },
    {
      id: "multiply-pairs",
      title: "Multiply a conjugate pair first",
      body: r`A pair of conjugate zeros $p\pm qi$ multiplies to $x^2-2px+(p^2+q^2)$. A pair of radical zeros $p\pm q\sqrt{s}$ gives $x^2-2px+(p^2-q^2s)$.

For pure imaginary zeros $\pm3i$ this is $(x-3i)(x+3i)=x^2-9i^2=x^2+9$. Careful: it is a **plus** 9, because $i^2=-1$.`,
      callout: { tone: "tip", text: r`For a zero like $1-3i$, write $(x-1)^2+9$: $x^2-2x+1+9=x^2-2x+10$. That is much faster than multiplying four terms.` },
    },
    {
      id: "assemble",
      title: "Assemble: collect, multiply, apply a",
      body: r`1. List every zero, **adding the missing conjugates**.
2. Multiply each conjugate pair into a real quadratic.
3. Multiply by the remaining linear factors.
4. Multiply the whole product by $a$, distributing to every term.

Check the degree: the number of zeros (counting conjugates) must match the degree of the polynomial.`,
    },
    {
      id: "graph-view",
      title: "What the graph shows",
      body: r`Imaginary zeros are **not** x-intercepts. The cubic $f(x)=\tfrac12(x-2)(x^2+9)$ has three zeros ($2$, $3i$, $-3i$), but its graph crosses the x-axis only once.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-5, 6],
          y: [-30, 40],
          curves: [{ kind: "fn", expr: "0.5*(x-2)*(x^2+9)", tone: "accent" }],
          points: [{ x: 2, y: 0, label: "(2, 0)" }],
          step: 10,
        },
        caption: r`Three zeros in total, but only one x-intercept.`,
      },
    },
  ],
  examples: [
    {
      id: "ex-conjugates",
      title: "Name the conjugate",
      difficulty: 1,
      problem: r`Name the conjugate of each zero: (a) $-\sqrt5$, (b) $-4i$, (c) $6-2\sqrt3$, (d) $-4+i$.`,
      steps: [
        { text: "For a lone radical, the conjugate flips the sign of the radical.", math: r`-\sqrt5\ \to\ \sqrt5` },
        { text: "For a lone imaginary number, flip the sign of the $i$ term.", math: r`-4i\ \to\ 4i` },
        { text: "For a sum, keep the real part and flip only the radical or imaginary part.", math: r`6-2\sqrt3\ \to\ 6+2\sqrt3,\qquad -4+i\ \to\ -4-i` },
      ],
      answer: r`(a) $\sqrt5$, (b) $4i$, (c) $6+2\sqrt3$, (d) $-4-i$.`,
    },
    {
      id: "ex-imaginary",
      title: "A cubic with a real and an imaginary zero",
      difficulty: 2,
      problem: r`Write a cubic polynomial with zeros $1$ and $2i$ and leading coefficient $3$.`,
      steps: [
        { text: "Add the missing conjugate. The zero $2i$ brings $-2i$, so the three zeros are $1,\ 2i,\ -2i$ (degree 3).", math: r`f(x)=3(x-1)(x-2i)(x+2i)` },
        { text: "Multiply the conjugate pair first: $(x-2i)(x+2i)=x^2-4i^2$ with $i^2=-1$.", math: r`x^2+4` },
        { text: "Multiply by the remaining factor.", math: r`(x-1)(x^2+4)=x^3-x^2+4x-4` },
        { text: "Distribute $a=3$ to every term.", math: r`3x^3-3x^2+12x-12` },
      ],
      answer: r`$f(x)=3x^3-3x^2+12x-12$.`,
    },
    {
      id: "ex-radical-quartic",
      title: "A quartic with a radical zero",
      difficulty: 3,
      problem: r`Write a polynomial in standard form with zeros $0$, $-2$ and $\sqrt5$ and leading coefficient $-1$. It should have rational coefficients.`,
      steps: [
        { text: "Rational coefficients force the partner $-\sqrt5$. Four zeros in all, so a quartic.", math: r`f(x)=-1\cdot x\,(x+2)(x-\sqrt5)(x+\sqrt5)` },
        { text: "Multiply the radical pair with difference of squares.", math: r`(x-\sqrt5)(x+\sqrt5)=x^2-5` },
        { text: "Multiply $x(x+2)$ by that quadratic.", math: r`(x^2+2x)(x^2-5)=x^4+2x^3-5x^2-10x` },
        { text: "Multiply by $a=-1$, which flips every sign.", math: r`-x^4-2x^3+5x^2+10x` },
      ],
      answer: r`$f(x)=-x^4-2x^3+5x^2+10x$.`,
    },
    {
      id: "ex-complex-root",
      title: "A complex zero a + bi",
      difficulty: 4,
      problem: r`Write a cubic in standard form with zeros $3$ and $2+i$ and leading coefficient $2$.`,
      steps: [
        { text: "The conjugate $2-i$ is also a zero, giving three zeros.", math: r`f(x)=2(x-3)\bigl(x-(2+i)\bigr)\bigl(x-(2-i)\bigr)` },
        { text: "Multiply the pair as $(x-2)^2-i^2=(x-2)^2+1$.", math: r`x^2-4x+4+1=x^2-4x+5` },
        { text: "Multiply by $(x-3)$.", math: r`(x-3)(x^2-4x+5)=x^3-4x^2+5x-3x^2+12x-15=x^3-7x^2+17x-15` },
        { text: "Distribute $a=2$.", math: r`2x^3-14x^2+34x-30` },
        { text: "Check the zero $3$: $2(27)-14(9)+34(3)-30=54-126+102-30=0$.", math: r`f(3)=0\ \checkmark` },
      ],
      answer: r`$f(x)=2x^3-14x^2+34x-30$.`,
    },
    {
      id: "ex-point-and-conjugate",
      title: "Conjugates and a point together",
      difficulty: 5,
      problem: r`A cubic with real coefficients has zeros $2$ and $3i$ and passes through $(1,-20)$. Find the polynomial in standard form.`,
      steps: [
        { text: "Include the conjugate $-3i$. Multiply the pair: $(x-3i)(x+3i)=x^2+9$.", math: r`f(x)=a(x-2)(x^2+9)` },
        { text: "Substitute $(1,-20)$ into the factored form.", math: r`-20=a(1-2)(1+9)=a(-1)(10)=-10a` },
        { text: "Solve for $a$.", math: r`a=2` },
        { text: "Expand: $(x-2)(x^2+9)=x^3-2x^2+9x-18$, then multiply by $2$.", math: r`2x^3-4x^2+18x-36` },
      ],
      answer: r`$f(x)=2x^3-4x^2+18x-36$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-conjugate-choice",
      afterSection: "conjugate-rule",
      question: {
        prompt: r`A polynomial with real coefficients has the zero $3i-7$. What other zero must it have?`,
        answer: {
          kind: "choice",
          correct: "c",
          options: [
            { id: "a", label: r`$3i+7$`, misconception: "sign-error", feedback: "You flipped the real part too. Only the sign of the $i$ part changes." },
            { id: "b", label: r`$-3i+7$`, misconception: "sign-error", feedback: "You flipped both parts. The real part $-7$ stays." },
            { id: "c", label: r`$-3i-7$` },
            { id: "d", label: r`$-3i$`, misconception: "concept-misread", feedback: "The real part $-7$ must stay. The conjugate keeps it and flips only the $i$ part." },
          ],
        },
        answerDisplay: r`-3i-7`,
        hints: [r`Which part of $3i-7$ is imaginary?`, r`Only the imaginary part flips sign.`],
        solution: [
          { text: "The real part is $-7$ and the imaginary part is $3i$.", math: r`-7+3i` },
          { text: "Flip only the imaginary part.", math: r`-7-3i` },
        ],
      },
    },
    {
      id: "cp-pair-product",
      afterSection: "multiply-pairs",
      question: {
        prompt: r`Multiply $(x-(1+\sqrt3))(x-(1-\sqrt3))$ and write the result in standard form.`,
        answer: { kind: "expression", expr: "x^2-2*x-2", variables: ["x"], form: "expanded", display: "x^2-2x-2" },
        answerDisplay: "x^2-2x-2",
        hints: [r`Rewrite as $(x-1-\sqrt3)(x-1+\sqrt3)=(x-1)^2-(\sqrt3)^2$.`, r`$(\sqrt3)^2=3$.`],
        solution: [
          { text: "Group the real part: difference of squares.", math: r`(x-1)^2-3` },
          { text: "Expand and combine.", math: r`x^2-2x+1-3=x^2-2x-2` },
        ],
      },
    },
    { id: "cp-name-conj", afterSection: "multiply-pairs", question: { templateId: "u2.complex-conjugates.name-conjugate", difficulty: 2 } },
    { id: "cp-write-poly", afterSection: "assemble", question: { templateId: "u2.complex-conjugates.write-polynomial", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Forgetting the conjugate, so the polynomial has an $i$ in its coefficients or the wrong degree.`,
      why: r`A cubic with zeros $2$ and $3i$ and no partner would be $(x-2)(x-3i)$, which is quadratic and has a complex coefficient.`,
      fix: r`Add every conjugate partner before you multiply, then check the zero count against the degree.`,
      id: "missed-solution",
    },
    {
      mistake: r`Changing the sign of the real part too, so the conjugate of $3i-7$ becomes $-3i+7$.`,
      why: r`The conjugate only negates the imaginary (or radical) part.`,
      fix: r`Underline the $i$ term, flip its sign, leave everything else alone.`,
      id: "sign-error",
    },
    {
      mistake: r`Expanding $(x+9i)(x-9i)$ as $x^2-81$.`,
      why: r`$(9i)^2=81i^2=-81$, so $-(9i)^2=+81$. The result is $x^2+81$.`,
      fix: r`Replace $i^2$ with $-1$ and watch the sign: $(x-qi)(x+qi)=x^2+q^2$.`,
      id: "sign-error",
    },
    {
      mistake: r`Applying a conjugate to a cube root or assuming a conjugate exists with no 'real coefficients' condition.`,
      why: r`The pairing theorem needs real coefficients (rational coefficients for radicals) and a square-root radical.`,
      fix: r`Only add $-\sqrt{s}$ for $\sqrt{s}$ (square root). A cube root stays alone.`,
    },
    {
      mistake: r`Distributing the leading coefficient to only the first term.`,
      why: r`$a$ multiplies the whole product, so every term gets multiplied.`,
      fix: r`Write $a(\ldots)$ and distribute last, term by term.`,
      id: "distribution",
    },
    {
      mistake: r`Thinking an imaginary zero like $-9i$ can bounce or pass on the graph.`,
      why: r`The graph lives in the real plane, so a non-real zero is not an x-intercept.`,
      fix: r`Count imaginary zeros toward the degree but do not draw them as intercepts.`,
      id: "multiplicity-behavior",
    },
  ],
  practice: {
    templateIds: [
      "u2.complex-conjugates.name-conjugate",
      "u2.complex-conjugates.write-polynomial",
      "u2.complex-conjugates.missing-zeros",
      "u2.complex-solutions.arithmetic",
      "u2.complex-solutions.powers-of-i",
      "u2.write-from-roots.standard-form",
      "u2.solve-for-a.from-point",
    ],
  },
  mastery: {
    templateIds: [
      "u2.complex-conjugates.name-conjugate",
      "u2.complex-conjugates.write-polynomial",
      "u2.complex-conjugates.missing-zeros",
      "u2.complex-solutions.arithmetic",
      "u2.write-from-roots.standard-form",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade's rule is 'any root with a radical or $i$ will have a conjugate root', shown with the table $\sqrt7\to-\sqrt7$, $-\sqrt3\to\sqrt3$, $3i\to-3i$, $1+5i\to1-5i$, $3i-7\to-3i-7$ ('only the $i$ will change signs'). The student must add the conjugates on their own: the problem says only 'roots at 2 and $3i$' and the degree is reached once $-3i$ is included. He multiplies the conjugate pair first (the difference-of-squares pattern, remembering $i\cdot i=-1$), then the remaining linear factor, then $a$. Final answers are in standard form with fractional coefficients written as separate terms such as $\tfrac{x^3}{2}-x^2+\tfrac{9x}{2}-9$. Homework has four problems with a point condition and six conjugate problems with $\sqrt{11}$, $i$, $-7i$, $\sqrt2$, $-\sqrt5$ and $4i$.`,
  supplemental: [
    {
      title: "Why conjugates come in pairs",
      body: r`Take a real-coefficient polynomial $f$ and suppose $f(p+qi)=0$. Taking the conjugate of both sides, and noting that conjugation respects sums and products of real-coefficient expressions, gives $f(p-qi)=0$. That is the whole reason the pair travels together. The same argument works for $p\pm q\sqrt{s}$ when the coefficients are rational. If the coefficients are not real (for example $(x-i)$ alone) the rule does not apply.`,
      reason: "The teacher states the rule by example without its hypothesis; knowing why it needs real (rational) coefficients prevents misuse.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 2, Days 4–6",
      issue: "The guide says complex zeros and zeros like $a\\pm\\sqrt{b}$ come in pairs, with no condition on the coefficients.",
      correction: "Complex zeros pair up as conjugates when the coefficients are real. Zeros $a\\pm\\sqrt{b}$ pair up when the coefficients are rational ($b$ not a perfect square). Without that, no pairing: $x-(3+2i)$ has the single zero $3+2i$.",
    },
    {
      source: "Day 7 Building Polynomials Notes key.pdf, p. 1; Day 7 Writing.Building Poly homework.pdf, items 5, 8, 9",
      issue: r`'Any root with a radical or $i$ will have a conjugate root' has no hypothesis. Homework items such as 'cubic with $x$-intercepts at 3 and $-\sqrt5$' quietly assume rational coefficients, and would really have the three x-intercepts $3$, $-\sqrt5$, $\sqrt5$.`,
      correction: r`If $f$ has real (rational) coefficients and $a+bi$ ($a+b\sqrt{c}$) is a zero, then $a-bi$ ($a-b\sqrt{c}$) is also a zero. This lesson assumes real coefficients, and rational coefficients for radical zeros.`,
    },
    {
      source: "Day 9 Review Packet Key.pdf, p. 5, item 6 (conjugate table)",
      issue: r`The cube root of 11 is given the 'conjugate root' $-\sqrt[3]{11}$.`,
      correction: r`The conjugate idea applies to square roots. $\sqrt[3]{11}$ is real, and $f(x)=x^3-11$ has the real zero $\sqrt[3]{11}$ and two complex zeros $\sqrt[3]{11}\bigl(-\tfrac12\pm\tfrac{\sqrt3}{2}i\bigr)$.`,
    },
    {
      source: "Day 4-5 Writing Polynomials Guided Notes.pdf, p. 1 (Fundamental Theorem of Algebra box)",
      issue: r`'Any polynomial raised to the nth power will have n roots.'`,
      correction: r`A non-constant polynomial of degree $n$ has exactly $n$ complex zeros, counting multiplicity.`,
    },
  ],
};
