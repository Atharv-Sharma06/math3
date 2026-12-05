import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u2-d8-finding-zeroes",
  objectives: [
    "I can simplify square roots of negative numbers using i, such as √-48 = 4i√3.",
    "I can factor a sum or difference of cubes (after pulling out the GCF) and find all of its zeros, real and complex.",
    "I can use a known zero and synthetic division to reduce a cubic or quartic to a quadratic and finish with the quadratic formula.",
    "I can check that the number of zeros I found equals the degree.",
  ],
  intuition: r`A degree-$n$ polynomial always has exactly $n$ zeros once complex ones are counted. Real zeros are the x-intercepts; the rest come as complex conjugate pairs that never touch the x-axis. To find them all you peel the polynomial down: use a special pattern or a known zero to split off a linear factor, then solve the remaining quadratic with the quadratic formula. When the discriminant is negative the quadratic's two zeros are the complex pair.`,
  vocabulary: [
    { term: "Complex number", definition: r`A number $a+bi$ with real part $a$ and imaginary part $b$, where $i^2=-1$.` },
    { term: "Discriminant", definition: r`$b^2-4ac$ from the quadratic formula. If it is negative the quadratic has two non-real (complex conjugate) zeros.` },
    { term: "Sum / difference of cubes", definition: r`$a^3+b^3=(a+b)(a^2-ab+b^2)$ and $a^3-b^3=(a-b)(a^2+ab+b^2)$.` },
    { term: "GCF", definition: r`The greatest common factor. Always factor it out first, for example $8x^3+1000=8(x^3+125)$.` },
    { term: "Multiplicity of a zero", definition: r`The number of times it repeats. A double zero is written twice when you list all zeros.` },
  ],
  formulaIds: [
    "u2.imaginary-unit",
    "u2.complex-quadratic-formula",
    "u2.sum-of-cubes",
    "u2.difference-of-cubes",
    "u2.synthetic-division-step",
    "u2.factor-theorem",
    "u2.fundamental-theorem",
    "u2.rational-root-theorem",
    "u2.difference-of-squares",
  ],
  sections: [
    {
      id: "square-roots-negatives",
      title: "Square roots of negatives and the quadratic formula",
      body: r`$i$ is defined by $i^2=-1$, so $\sqrt{-k}=i\sqrt{k}$. Simplify as usual, then pull the $i$ out front: $\sqrt{-48}=\sqrt{16\cdot3\cdot(-1)}=4i\sqrt3$.

In the quadratic formula a negative discriminant gives complex zeros. Divide **both** parts of the numerator by $2a$: $\dfrac{4\pm4i\sqrt3}{2}=2\pm2i\sqrt3$.`,
      callout: { tone: "warning", text: r`Don't divide only one term by 2: $\dfrac{4+4i\sqrt3}{2}$ is $2+2i\sqrt3$, not $4+2i\sqrt3$.` },
    },
    {
      id: "cubes",
      title: "Sum and difference of cubes",
      body: r`Always pull out the GCF first. Then use the pattern ('square, square'): $a^3+b^3=(a+b)(a^2-ab+b^2)$ and $a^3-b^3=(a-b)(a^2+ab+b^2)$.

The linear factor gives one real zero. The quadratic factor never factors over the reals, so use the quadratic formula for the other two zeros, which are complex.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Pattern", "Factored form", "Signs"],
          rows: [
            [r`$a^3+b^3$`, r`$(a+b)(a^2-ab+b^2)$`, "same, opposite, always plus"],
            [r`$a^3-b^3$`, r`$(a-b)(a^2+ab+b^2)$`, "same, opposite, always plus"],
          ],
        },
        caption: r`In the quadratic factor the last sign is always $+$; the middle sign is opposite to the original.`,
      },
    },
    {
      id: "given-zero",
      title: "When a zero is given: synthetic division",
      body: r`If a cubic or quartic comes with a known zero $c$, divide by $x-c$ with synthetic division. This lowers the degree by one. Repeat if needed, until a quadratic is left, then factor it or use the quadratic formula.

Insert a $0$ placeholder for any missing power before dividing. For $f(x)=x^3-2x^2-5x+6$ with the zero $1$, the stepper shows a quotient $x^2-x-6$.`,
      visual: {
        kind: "synthetic-division-stepper",
        props: { coefficients: [1, -2, -5, 6], k: 1 },
        caption: r`Remainder $0$, so $x-1$ is a factor. The rest is $x^2-x-6=(x-3)(x+2)$.`,
      },
    },
    {
      id: "count-check",
      title: "Count and write your zeros properly",
      body: r`A cubic has 3 zeros, a quartic 4, counting repeats. If you have fewer, you missed one: usually the second of a conjugate pair or a double zero.

Complex zeros are not x-intercepts and are not points $(x,0)$ on the real graph. Write them as $x=3i,\ -3i$.`,
    },
  ],
  examples: [
    {
      id: "ex-sqrt-negative",
      title: "Square roots of negatives and a quadratic",
      difficulty: 1,
      problem: r`(a) Simplify $\sqrt{-72}$. (b) Solve $x^2+6x+13=0$.`,
      steps: [
        { text: "Factor out the largest perfect square, then pull out the $i$.", math: r`\sqrt{-72}=\sqrt{36\cdot2}\,i=6i\sqrt2` },
        { text: "For (b), compute the discriminant.", math: r`D=6^2-4(1)(13)=36-52=-16` },
        { text: "Apply the quadratic formula with $\sqrt{-16}=4i$.", math: r`x=\dfrac{-6\pm4i}{2}` },
        { text: "Divide both parts of the numerator by 2.", math: r`x=-3\pm2i` },
      ],
      answer: r`(a) $6i\sqrt2$. (b) $x=-3+2i$ and $x=-3-2i$.`,
    },
    {
      id: "ex-sum-of-cubes-gcf",
      title: "Sum of cubes with a GCF",
      difficulty: 2,
      problem: r`Find all zeros of $2x^3+54$.`,
      steps: [
        { text: "Factor out the GCF, $2$.", math: r`2(x^3+27)` },
        { text: "Use the sum of cubes with $a=x$, $b=3$.", math: r`2(x+3)(x^2-3x+9)` },
        { text: "The linear factor gives the real zero.", math: r`x+3=0\ \Rightarrow\ x=-3` },
        { text: "The quadratic does not factor, so use the quadratic formula on $x^2-3x+9=0$. The discriminant is $9-36=-27$ and $\sqrt{-27}=3i\sqrt3$.", math: r`x=\dfrac{3\pm3i\sqrt3}{2}` },
      ],
      answer: r`$x=-3,\ \dfrac{3+3i\sqrt3}{2},\ \dfrac{3-3i\sqrt3}{2}$.`,
    },
    {
      id: "ex-cube-with-x",
      title: "A common factor of x and a difference of cubes",
      difficulty: 3,
      problem: r`Find all zeros of $16x^4-2x$.`,
      steps: [
        { text: "Pull out the GCF, $2x$.", math: r`2x(8x^3-1)` },
        { text: "Difference of cubes with $a=2x$, $b=1$.", math: r`2x(2x-1)(4x^2+2x+1)` },
        { text: "The first two factors give $x=0$ and $x=\tfrac12$.", math: r`x=0,\quad x=\tfrac12` },
        { text: "For $4x^2+2x+1=0$: $D=4-16=-12$ and $\sqrt{-12}=2i\sqrt3$.", math: r`x=\dfrac{-2\pm2i\sqrt3}{8}=\dfrac{-1\pm i\sqrt3}{4}` },
        { text: "Count: a quartic should have 4 zeros, and we have $0$, $\tfrac12$ and the pair.", math: r`1+1+2=4` },
      ],
      answer: r`$x=0,\ \tfrac12,\ \dfrac{-1+i\sqrt3}{4},\ \dfrac{-1-i\sqrt3}{4}$.`,
    },
    {
      id: "ex-given-root",
      title: "A cubic with a given zero",
      difficulty: 4,
      problem: r`Given that $x=-1$ is a zero of $f(x)=x^3-x^2+x+3$, find all zeros.`,
      steps: [
        { text: "Divide synthetically by $x+1$ with $c=-1$.", math: r`1;\ \ -1-1=-2;\ \ 1+2=3;\ \ 3-3=0` },
        { text: "The remainder is $0$, which confirms $-1$ is a zero, and the quotient is a quadratic.", math: r`f(x)=(x+1)(x^2-2x+3)` },
        { text: "Solve $x^2-2x+3=0$: $D=4-12=-8$ and $\sqrt{-8}=2i\sqrt2$.", math: r`x=\dfrac{2\pm2i\sqrt2}{2}=1\pm i\sqrt2` },
      ],
      answer: r`$x=-1,\ 1+i\sqrt2,\ 1-i\sqrt2$.`,
    },
    {
      id: "ex-double-root",
      title: "A quartic with a repeated zero",
      difficulty: 5,
      problem: r`Find all zeros of $f(x)=x^4-2x^3+5x^2-8x+4$, given that $x=1$ is a zero (it repeats).`,
      steps: [
        { text: "Divide by $x-1$ with $c=1$.", math: r`1;\ \ -2+1=-1;\ \ 5-1=4;\ \ -8+4=-4;\ \ 4-4=0` },
        { text: "The quotient is $x^3-x^2+4x-4$. Test $c=1$ again.", math: r`1;\ \ -1+1=0;\ \ 4+0=4;\ \ -4+4=0` },
        { text: "Dividing twice leaves a quadratic.", math: r`f(x)=(x-1)^2(x^2+4)` },
        { text: "Solve $x^2+4=0$.", math: r`x=\pm2i` },
        { text: "Count the zeros with multiplicity: $1$ twice, plus $2i$ and $-2i$.", math: r`2+2=4` },
      ],
      answer: r`$x=1$ (multiplicity 2), $x=2i$, $x=-2i$. The graph has only one x-intercept, $(1,0)$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-sqrt-neg",
      afterSection: "square-roots-negatives",
      question: {
        prompt: r`Simplify $\sqrt{-50}$.`,
        answer: { kind: "set", values: [{ re: 0, im: 5 * Math.SQRT2 }], exact: ["5*sqrt(2)*i"], display: "5i\\sqrt{2}" },
        answerDisplay: r`5i\sqrt{2}`,
        hints: [r`Pull out the $i$ first: $\sqrt{-50}=i\sqrt{50}$.`, r`$50=25\cdot2$.`],
        solution: [
          { text: "Write the square root of a negative with $i$.", math: r`\sqrt{-50}=i\sqrt{50}` },
          { text: "Simplify the radical.", math: r`i\sqrt{25\cdot2}=5i\sqrt2` },
        ],
        inputHint: "Type like 5*sqrt(2)*i.",
      },
    },
    {
      id: "cp-cubes-choice",
      afterSection: "cubes",
      question: {
        prompt: r`Which is the correct factorization of $x^3-64$?`,
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: r`$(x-4)(x^2+4x+16)$` },
            { id: "b", label: r`$(x-4)(x^2-4x+16)$`, misconception: "factoring-error", feedback: "In a difference of cubes the middle term of the quadratic factor is $+ab$, not $-ab$." },
            { id: "c", label: r`$(x-4)^3$`, misconception: "factoring-error", feedback: r`$(x-4)^3$ expands to $x^3-12x^2+48x-64$.` },
            { id: "d", label: r`$(x+4)(x^2-4x+16)$`, misconception: "factoring-error", feedback: "That is the sum of cubes pattern for $x^3+64$." },
          ],
        },
        answerDisplay: r`(x-4)(x^2+4x+16)`,
        hints: [r`$64=4^3$, so $a=x$ and $b=4$.`, r`Difference of cubes: $(a-b)(a^2+ab+b^2)$.`],
        solution: [
          { text: "Identify $a$ and $b$.", math: r`a=x,\ b=4` },
          { text: "Apply the difference of cubes pattern.", math: r`(x-4)(x^2+4x+16)` },
        ],
      },
    },
    {
      id: "cp-given-zero",
      afterSection: "given-zero",
      question: {
        prompt: r`The polynomial $x^3-2x^2-5x+6$ has the zero $x=1$. Find all of its zeros.`,
        answer: { kind: "set", values: [1, 3, -2], exact: ["1", "3", "-2"], display: "1,\\ 3,\\ -2" },
        answerDisplay: r`1,\ 3,\ -2`,
        hints: [r`Divide synthetically by $x-1$ (put $c=1$ in the box).`, r`The quotient is $x^2-x-6$. Factor it.`],
        solution: [
          { text: "Synthetic division with $c=1$.", math: r`1,\ -1,\ -6,\ 0` },
          { text: "Factor the quotient $x^2-x-6$.", math: r`(x-3)(x+2)` },
          { text: "The zeros are $1$, $3$ and $-2$.", math: r`x=1,\ 3,\ -2` },
        ],
        inputHint: "Separate zeros with commas.",
      },
    },
    { id: "cp-cubes-template", afterSection: "cubes", question: { templateId: "u2.find-all-zeros.cubes", difficulty: 2 } },
    { id: "cp-given-zero-template", afterSection: "given-zero", question: { templateId: "u2.find-all-zeros.given-zero", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Using the wrong sign pattern: $a^3+b^3=(a+b)(a^2+ab+b^2)$.`,
      why: r`If the quadratic factor had $+ab$ for a sum, the product would not cancel to leave only $a^3+b^3$.`,
      fix: r`Sum of cubes has $-ab$ in the quadratic factor; difference has $+ab$. The last term is always $+b^2$.`,
      id: "factoring-error",
    },
    {
      mistake: r`Trying to factor $x^2-4x+16$ over the reals instead of using the quadratic formula.`,
      why: r`Its discriminant is $16-64=-48<0$, so it has no real factors.`,
      fix: r`When the quadratic factor of a cube does not factor, use the quadratic formula.`,
      id: "factoring-error",
    },
    {
      mistake: r`Skipping the GCF, so the cubes pattern runs on bigger numbers or is not allowed at all (for example $8x^3+1000$ or $2x^3+54$).`,
      why: r`Without pulling out the 8, you must write $(2x)^3+10^3$ and get $(2x+10)(4x^2-20x+100)$, which is easy to botch and still has a common factor. In $2x^3+54$ the $2$ is not a perfect cube, so the pattern fails until it is removed.`,
      fix: r`Factor out the GCF first: $8(x^3+125)$.`,
    },
    {
      mistake: r`Stopping after the real zero of a cube and missing the two complex zeros.`,
      why: r`A cubic has three zeros. The leftover quadratic factor gives the other two.`,
      fix: r`Always count: cubic = 3, quartic = 4.`,
      id: "missed-solution",
    },
    {
      mistake: r`Not simplifying $\sqrt{-48}$ fully, or dividing only part of the numerator by $2$.`,
      why: r`$\frac{4+4i\sqrt3}{2}$ requires both $4$ and $4i\sqrt3$ to be halved.`,
      fix: r`Write $\sqrt{-48}=4i\sqrt3$ and factor the numerator or divide each term: $2+2i\sqrt3$.`,
      id: "arithmetic",
    },
    {
      mistake: r`Listing a double zero only once, or writing the factor $(x-8)$ when the zero is $x=8$ (or vice versa).`,
      why: r`The count of zeros equals the degree, and the factor and the zero are different objects.`,
      fix: r`List a double zero twice (or say multiplicity 2). The factor is $x-8$; the zero is $8$.`,
    },
  ],
  practice: {
    templateIds: [
      "u2.complex-solutions.solve-quadratic",
      "u2.complex-solutions.arithmetic",
      "u2.complex-solutions.discriminant",
      "u2.special-factoring.squares-cubes",
      "u2.special-factoring.grouping-quadratic-form",
      "u2.special-factoring.identify-pattern",
      "u2.find-all-zeros.cubes",
      "u2.find-all-zeros.given-zero",
      "u2.find-all-zeros.quartic-quadratic-form",
      "u2.rational-root-theorem.possible-zeros",
      "u2.rational-root-theorem.find-zeros",
      "u2.synthetic-division.divide",
      "f.factoring-basics.trinomial",
      "f.radicals.simplify",
    ],
  },
  mastery: {
    templateIds: [
      "u2.find-all-zeros.cubes",
      "u2.find-all-zeros.given-zero",
      "u2.special-factoring.squares-cubes",
      "u2.complex-solutions.solve-quadratic",
      "u2.rational-root-theorem.possible-zeros",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`The lesson starts by reviewing $x-1=0$ and $x^2-2x-15=0$ by factoring. Mr. Gloade always factors out the **GCF first** ($8x^3+1000\to8(x^3+125)$), uses the cubes pattern ('square, square'), sets the linear factor equal to $0$, and notes that the quadratic factor 'does not factor' so the quadratic formula (circled in his notes) is used, giving answers like $\tfrac{4\pm4i\sqrt3}{2}$. For imaginary results he rewrites $\sqrt{-48}$ as $\sqrt{i^2\cdot16\cdot3}=4i\sqrt3$. When a cubic or quartic has a given zero ('if $x-8$ is a factor', 'if $x=-3$ is a root') he drops it to a quadratic with synthetic division, using $0x^2$ placeholders. He reminds you of the count: a cubic gives 3 zeros, a quartic 4, and a double root is written twice. Homework 7 to 10 are sum and difference of cubes after a GCF (some with a common factor of $x$); 11 to 16 are cubics and quartics with rational or irrational zeros. In items 14 to 16 you must find a rational zero yourself (graph the polynomial or test values), which is where the supplemental Rational Root Theorem below helps.`,
  supplemental: [
    {
      title: "Rational Root Theorem: finding the first zero yourself",
      body: r`For a polynomial with integer coefficients, every rational zero has the form $\pm\dfrac{p}{q}$, where $p$ divides the constant term and $q$ divides the leading coefficient.

For $f(x)=2x^3+x^2-13x+6$: $p\in\{1,2,3,6\}$ and $q\in\{1,2\}$, so the candidates are $\pm1,\ \pm2,\ \pm3,\ \pm6,\ \pm\tfrac12,\ \pm\tfrac32$. Testing $x=2$: $16+4-26+6=0$. Synthetic division by $2$ gives $2,\ 5,\ -3,\ 0$, so $f(x)=(x-2)(2x^2+5x-3)=(x-2)(2x-1)(x+3)$ and the zeros are $2,\ \tfrac12,\ -3$. The theorem only lists *possible rational* zeros; irrational and complex zeros come from the quadratic that remains.`,
      reason: "Homework items 14 to 16 need a rational zero found without a hint, but the Rational Root Theorem is never taught in the teacher's materials.",
    },
    {
      title: "More factoring patterns: difference of squares, grouping, quadratic form",
      body: r`**Difference of squares:** $a^2-b^2=(a-b)(a+b)$. For example $x^4-16=(x^2-4)(x^2+4)=(x-2)(x+2)(x^2+4)$, with zeros $\pm2$ and $\pm2i$.

**Grouping:** for four terms, factor pairs. $x^3+3x^2-4x-12=x^2(x+3)-4(x+3)=(x+3)(x^2-4)=(x+3)(x-2)(x+2)$.

**Quadratic form:** $x^4-13x^2+36=(x^2-4)(x^2-9)$ has zeros $\pm2,\ \pm3$. Treat $x^2$ as a single unknown. This is the structure of review item 10a and the final quartic in the Day 9 packet.`,
      reason: "The unit only teaches sum and difference of cubes as named patterns, but several homework and review items (and the NC standards) use these patterns.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 2, Days 4–6",
      issue: "The guide says complex zeros and zeros like $a\\pm\\sqrt{b}$ come in pairs, with no condition on the coefficients.",
      correction: "Complex zeros pair up as conjugates when the coefficients are real. Zeros $a\\pm\\sqrt{b}$ pair up when the coefficients are rational ($b$ not a perfect square). Without that, no pairing: $x-(3+2i)$ has the single zero $3+2i$.",
    },
    {
      source: "Your study guide — Unit 2, Day 8 step 1; Formula sheet “Rational Root Theorem”",
      issue: "Step 1 lists $\\pm\\dfrac{\\text{factors of constant}}{\\text{factors of leading coefficient}}$ without conditions.",
      correction: "The theorem needs integer coefficients (clear fractions first) and a nonzero constant term (if it is $0$, factor out $x$ first). The list gives only candidates for rational zeros; find irrational and complex zeros from the quotient.",
    },
    {
      source: "Your study guide — Unit 2, Days 2–3 bullets",
      issue: "The guide says \"Zeros = x-intercepts\".",
      correction: "Real zeros are x-intercepts. Non-real zeros have no x-intercept. A degree-$n$ polynomial has $n$ zeros counting multiplicity and complex ones.",
    },
    {
      source: "Day 10-11 Finding Zeroes Notes key.pdf, p. 1 and p. 2 (answers to 8 and 9)",
      issue: r`Complex zeros are written as ordered pairs, such as $\left(\tfrac{-3+3i\sqrt3}{4},0\right)$ and $(3i,0),(-3i,0)$, and a repeated real zero as $(1,0),(1,0)$.`,
      correction: r`Complex zeros are not x-intercepts and are not points on the real graph. Write them as $x=3i,\ -3i$, and a repeated real zero once with its multiplicity (or twice in a list of all zeros).`,
    },
    {
      source: "Day 10-11 Finding Zeroes Worksheet Hints.pdf, p. 1 item 10",
      issue: r`The zeros of $27x^3-64$ are given as $\tfrac43$ and $\tfrac{-12\pm12i\sqrt3}{3}$.`,
      correction: r`$27x^3-64=(3x-4)(9x^2+12x+16)$, and $9x^2+12x+16=0$ gives $\dfrac{-12\pm12i\sqrt3}{18}=\dfrac{-2\pm2i\sqrt3}{3}$. The denominator is $18$, not $3$.`,
    },
    {
      source: "Day 10-11 Finding Zeroes Worksheet Hints.pdf, p. 1 items 7 and 8",
      issue: r`Complex zeros are printed as '4 + 4 sqrt3' and '-3 + 3 sqrt3', with the $i$ missing on one of each conjugate pair.`,
      correction: r`They should read $4\pm4i\sqrt3$ and $-3\pm3i\sqrt3$.`,
    },
    {
      source: "Day 10-11 Finding Zeroes Worksheet Hints.pdf, p. 2 item 11",
      issue: r`The hint for $x^3+3x^2-14x-20$ reads '$x=0-5$, $1-5i$, $1+5i$'.`,
      correction: r`$x^3+3x^2-14x-20=(x+5)(x^2-2x-4)$, so the zeros are $x=-5$ and $x=1\pm\sqrt5$, all real.`,
    },
  ],
};
