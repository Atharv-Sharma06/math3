import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d6-inverses-algebraic",
  objectives: [
    "I can find an inverse by switching x and y and solving for y (linear, rational, square root, cube root and quadratic functions).",
    "I can state the domain restriction that makes an inverse a function.",
    "I can evaluate and simplify a composition f(g(x)).",
    "I can verify two functions are inverses by showing both compositions equal x.",
  ],
  intuition: r`If $f$ is a recipe, the inverse is the recipe run backward. To build it, undo the operations **in reverse order**: the last thing $f$ did is the first thing $f^{-1}$ undoes. Switching $x$ and $y$ and solving for $y$ does exactly that. If $f$ and $g$ really are inverses, feeding one into the other cancels everything and leaves just $x$.`,
  vocabulary: [
    { term: "Inverse function", definition: r`$f^{-1}$ satisfies $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$ on the appropriate domains.` },
    { term: "Composition", definition: r`$(f \circ g)(x) = f(g(x))$: put the output of $g$ into $f$. Work from the inside out.` },
    { term: "Identity function", definition: r`$y = x$. Both compositions of true inverses equal this.` },
    { term: "Restricted domain", definition: r`A limit such as $x \ge 8$ written next to a rule so the function is one-to-one or so the inverse's inputs make sense.` },
    { term: "Extraneous branch", definition: r`The $\pm$ you get when undoing a square; keep only the branch that matches the original function's domain.` },
  ],
  formulaIds: ["u1.inverse-steps", "u1.inverse-composition", "u1.composition"],
  sections: [
    {
      id: "four-steps",
      title: "The four-step method",
      body: r`1. Replace $f(x)$ with $y$.
2. **Switch** $x$ and $y$.
3. Solve for $y$.
4. Replace $y$ with $f^{-1}(x)$.

Undo in reverse order, and apply each undo to **both whole sides**: when you divide, divide every term.`,
      visual: { kind: "inverse-visualizer", props: { preset: "linear" }, caption: "Check any inverse you find against the mirror image over y = x." },
    },
    {
      id: "undo-order",
      title: "Undoing powers and roots",
      body: r`To undo $\sqrt{\;}$, square both sides. To undo a square, take $\pm\sqrt{\;}$ (after completing the square, if needed). To undo a cube, take the cube root. Rational functions need you to gather the $y$ terms on one side and factor $y$ out.

Whenever a square or square root is involved, check the domain: the **range of $f$ becomes the domain of $f^{-1}$**.`,
      visual: { kind: "inverse-visualizer", props: { preset: "sqrt" }, caption: "The inverse of the square root is half a parabola; its domain starts where the root's range starts." },
      callout: { tone: "warning", text: r`Squaring can add solutions that the original function never produced. Write the restriction next to the inverse: $f^{-1}(x) = (x - 8)^2 + 5$, $x \ge 8$.` },
    },
    {
      id: "composition",
      title: "Composition of functions",
      body: r`$(f \circ g)(x) = f(g(x))$. Replace every $x$ in $f$ with the **entire** rule for $g$, then simplify. The order matters: $f(g(x))$ and $g(f(x))$ are usually different.

To evaluate $(f \circ g)(a)$, find $g(a)$ first, then put that number in $f$.`,
    },
    {
      id: "verify",
      title: "Verifying that two functions are inverses",
      body: r`Two functions $f$ and $g$ are inverses exactly when both $f(g(x)) = x$ **and** $g(f(x)) = x$. Check both compositions; one is not enough in general, especially when domains are restricted.

If either composition leaves anything other than $x$, they are not inverses.`,
    },
  ],
  examples: [
    {
      id: "ex-linear-inverse",
      title: "Inverse of a linear function",
      difficulty: 1,
      problem: r`Find the inverse of $f(x) = 3x - 5$.`,
      steps: [
        { text: "Replace f(x) with y, then switch x and y.", math: r`y = 3x - 5 \;\to\; x = 3y - 5` },
        { text: "Undo the subtraction by adding 5 to both sides.", math: r`x + 5 = 3y` },
        { text: "Undo the multiplication by dividing **both** terms by 3.", math: r`y = \frac{x + 5}{3}` },
        { text: "Check one point: f(2) = 1, and the inverse of 1 should be 2.", math: r`f^{-1}(1) = \frac{6}{3} = 2 \checkmark` },
      ],
      answer: r`$f^{-1}(x) = \dfrac{x + 5}{3}$`,
    },
    {
      id: "ex-sqrt-inverse",
      title: "Inverse of a square root with its restriction",
      difficulty: 2,
      problem: r`Find the inverse of $f(x) = \sqrt{x + 2} - 3$ and state its domain.`,
      steps: [
        { text: "Switch x and y.", math: r`x = \sqrt{y + 2} - 3` },
        { text: "Isolate the root first by adding 3.", math: r`x + 3 = \sqrt{y + 2}` },
        { text: "Square both sides, then subtract 2.", math: r`(x + 3)^2 = y + 2 \;\Rightarrow\; y = (x + 3)^2 - 2` },
        { text: r`The range of $f$ is $[-3, \infty)$ because a root is never negative. That becomes the domain of $f^{-1}$.`, math: r`x \ge -3` },
        { text: "Check: f(7) = 3 - 3 = 0, and the inverse at 0 gives 9 - 2 = 7.", math: r`f^{-1}(0) = 7 \checkmark` },
      ],
      answer: r`$f^{-1}(x) = (x + 3)^2 - 2$, for $x \ge -3$.`,
    },
    {
      id: "ex-compose-verify",
      title: "Verify two functions are inverses",
      difficulty: 3,
      problem: r`Are $f(x) = 3x - 5$ and $g(x) = \dfrac{x + 5}{3}$ inverses? What about $f$ and $h(x) = \dfrac{x - 5}{3}$?`,
      steps: [
        { text: "Compute f(g(x)): replace the x in f with the whole rule for g.", math: r`f(g(x)) = 3\left(\frac{x + 5}{3}\right) - 5 = x + 5 - 5 = x` },
        { text: "Compute g(f(x)).", math: r`g(f(x)) = \frac{(3x - 5) + 5}{3} = \frac{3x}{3} = x` },
        { text: "Both are x, so f and g are inverses." },
        { text: "For h: the first composition does not return x.", math: r`f(h(x)) = 3\left(\frac{x - 5}{3}\right) - 5 = x - 5 - 5 = x - 10 \ne x` },
      ],
      answer: r`$f$ and $g$ are inverses (both compositions equal $x$). $f$ and $h$ are not (since $f(h(x)) = x - 10$).`,
    },
    {
      id: "ex-complete-square-inverse",
      title: "Inverse of a restricted quadratic",
      difficulty: 4,
      problem: r`Find the inverse of $f(x) = x^2 - 6x + 5$ for $x \ge 3$. State the domain of $f^{-1}$.`,
      steps: [
        { text: r`Complete the square to make the quadratic a perfect square plus a constant: $x^2 - 6x + 9 - 9 + 5$.`, math: r`f(x) = (x - 3)^2 - 4` },
        { text: "Switch x and y.", math: r`x = (y - 3)^2 - 4` },
        { text: "Add 4, then take the square root of both sides.", math: r`x + 4 = (y - 3)^2 \;\Rightarrow\; y - 3 = \pm\sqrt{x + 4}` },
        { text: r`The original had $x \ge 3$, so the inverse's outputs must be $y \ge 3$. Keep the **plus** branch.`, math: r`f^{-1}(x) = 3 + \sqrt{x + 4}` },
        { text: r`The vertex $(3, -4)$ means the range of $f$ is $[-4, \infty)$, so the domain of $f^{-1}$ is $x \ge -4$. Check: $f(5) = 0$ and $f^{-1}(0) = 3 + 2 = 5$.`, math: r`x \ge -4` },
      ],
      answer: r`$f^{-1}(x) = 3 + \sqrt{x + 4}$, domain $[-4, \infty)$.`,
    },
    {
      id: "ex-rational-inverse",
      title: "Inverse of a rational function (Honors)",
      difficulty: 5,
      problem: r`Find the inverse of $f(x) = \dfrac{2x + 1}{x - 3}$.`,
      steps: [
        { text: "Switch x and y.", math: r`x = \frac{2y + 1}{y - 3}` },
        { text: "Clear the denominator by multiplying both sides by (y - 3), and distribute.", math: r`x(y - 3) = 2y + 1 \;\Rightarrow\; xy - 3x = 2y + 1` },
        { text: "Gather every y-term on one side and everything else on the other.", math: r`xy - 2y = 3x + 1` },
        { text: "Factor y out, then divide.", math: r`y(x - 2) = 3x + 1 \;\Rightarrow\; y = \frac{3x + 1}{x - 2}` },
        { text: "Check: f(4) = 9/1 = 9, and the inverse at 9 is 28/7 = 4.", math: r`f^{-1}(9) = \frac{28}{7} = 4 \checkmark` },
      ],
      answer: r`$f^{-1}(x) = \dfrac{3x + 1}{x - 2}$, with $x \ne 2$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-eval-inverse",
      afterSection: "four-steps",
      question: {
        prompt: r`If $f(x) = 4x - 1$, find $f^{-1}(7)$.`,
        answer: { kind: "numeric", value: 2, exact: "2", display: "2" },
        answerDisplay: "2",
        hints: [r`Find $f^{-1}(x)$ first, or ask: what input of $f$ gives output 7?`, "Solve 4x - 1 = 7."],
        solution: [
          { text: r`$f^{-1}(7)$ is the input that $f$ sends to 7. Solve $f(x) = 7$.`, math: r`4x - 1 = 7 \;\Rightarrow\; 4x = 8 \;\Rightarrow\; x = 2` },
          { text: r`Check with the inverse rule $f^{-1}(x) = \frac{x + 1}{4}$.`, math: r`f^{-1}(7) = \frac{8}{4} = 2` },
        ],
        distractors: [
          { value: "27", misconception: "inverse-procedure", feedback: "You evaluated f(7) = 27. The inverse asks which input gives 7." },
          { value: "1/27", misconception: "inverse-procedure", feedback: "The -1 in f^-1 does not mean reciprocal." },
        ],
      },
    },
    { id: "cp-inverse-gen", afterSection: "four-steps", question: { templateId: "u1.inverse-algebraic.linear", difficulty: 2 } },
    { id: "cp-radical", afterSection: "undo-order", question: { templateId: "u1.inverse-algebraic.radical-power", difficulty: 3 } },
    { id: "cp-composition", afterSection: "composition", question: { templateId: "u1.composition.evaluate", difficulty: 2 } },
    { id: "cp-verify", afterSection: "verify", question: { templateId: "u1.inverse-verify.compose-both", difficulty: 2 } },
  ],
  misconceptions: [
    { mistake: r`Writing $f^{-1} = \dfrac{1}{f}$.`, why: r`$f^{-1}$ is the inverse function, not the reciprocal.`, fix: "Swap x and y and solve for y.", id: "inverse-procedure" },
    { mistake: r`Dividing only some terms when solving: $x + 5 = 3y$ becomes $y = x + \dfrac{5}{3}$.`, why: "Every term on that side must be divided by 3.", fix: r`Write $y = \dfrac{x + 5}{3}$ or $y = \dfrac{x}{3} + \dfrac{5}{3}$.`, id: "fraction-arithmetic" },
    { mistake: r`Forgetting the $\pm$ when undoing a square, or leaving it in without restricting the domain.`, why: "The inverse is a function only on one branch.", fix: "Use the original's domain to decide which sign survives, and write that restriction.", id: "domain-restriction" },
    { mistake: "Checking only one composition.", why: r`Both $f(g(x))$ and $g(f(x))$ must equal $x$, especially when the domain is restricted.`, fix: "Always compute both before you claim the functions are inverses." },
    { mistake: r`Not restricting the domain of the inverse of a square root, for example leaving $f^{-1}(x) = (x - 8)^2 + 5$ with no condition.`, why: r`The full parabola goes beyond the inputs the root could produce. The range of $f$ ($y \ge 8$) must be the domain of $f^{-1}$.`, fix: r`Write $x \ge 8$ next to the rule.`, id: "domain-restriction" },
    { mistake: r`Computing $f(g(x))$ by multiplying the two rules.`, why: "Composition means substitute, not multiply.", fix: "Replace x in f with the full rule of g, in parentheses." },
  ],
  practice: {
    templateIds: [
      "u1.composition.operations",
      "u1.inverse-algebraic.linear",
      "u1.inverse-algebraic.evaluate-inverse",
      "u1.inverse-algebraic.radical-power",
      "u1.inverse-algebraic.rational",
      "u1.composition.evaluate",
      "u1.composition.expression",
      "u1.inverse-verify.choose-inverse",
      "u1.inverse-verify.compose-both",
      "f.solve-linear.literal-equations",
      "f.fractions.multiply-divide",
    ],
  },
  mastery: { templateIds: ["u1.inverse-algebraic.linear", "u1.inverse-algebraic.radical-power", "u1.composition.evaluate", "u1.composition.expression", "u1.inverse-verify.compose-both"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`The Day 6 notes are mostly worked examples as images, with no key, so this lesson follows the stated procedure: "change $f(x)$ to $y$, switch $x$ and $y$, solve for $y$, change $y$ to $f^{-1}(x)$." Mr. Gloade proves inverses by showing $f(f^{-1}(x))$ and $f^{-1}(f(x))$ both equal the identity $x$ (his example is $f(x) = 4x$). A domain restriction is written next to the function, such as "where $x \ge -3$". The homework gives original and inverse domain and range from graphs, then inverses of five functions: a rational function, a linear function, a quadratic needing completing the square, a square root with a stated restriction and a squared binomial plus a constant. Honors does #1-3 (including the rational function); regular Math 3 does #2-3. The unit test key (#6) also asks for the inverse and whether it is a function.`,
  supplemental: [
    {
      title: "Function operations: f + g, fg and f/g",
      body: "For $f$ and $g$, $(f+g)(x)=f(x)+g(x)$, $(f-g)(x)=f(x)-g(x)$, $(fg)(x)=f(x)\\cdot g(x)$ and $\\left(\\dfrac{f}{g}\\right)(x)=\\dfrac{f(x)}{g(x)}$.\n\nExample: $f(x)=x+3$ and $g(x)=x-2$. Then $(f+g)(x)=2x+1$, $(fg)(x)=x^2+x-6$ and $\\left(\\dfrac fg\\right)(x)=\\dfrac{x+3}{x-2}$.\n\nThe domain of $f+g$, $f-g$ and $fg$ is where both $f$ and $g$ are defined. For $\\dfrac fg$ it also excludes every $x$ where $g(x)=0$. Here that is $x\\ne2$, so the domain is $(-\\infty,2)\\cup(2,\\infty)$. If a factor cancels, as in $\\dfrac{(x-1)(x+3)}{x-1}$, the cancelled zero is still excluded from the domain.",
      reason: "In your study guide; not in Mr. Gloade's notes",
    },
    {
      title: "Composition as its own skill",
      body: r`The teacher uses composition only to check inverses, but it appears on its own in the NC Math 3 standards. $(f \circ g)(x)$ means $f(g(x))$.

Example: $f(x) = 2x + 3$ and $g(x) = x^2 - 1$. Then $f(g(x)) = 2(x^2 - 1) + 3 = 2x^2 + 1$ but $g(f(x)) = (2x + 3)^2 - 1 = 4x^2 + 12x + 8$. These are different, so composition is **not commutative**. Check: $f(g(2)) = f(3) = 9$ and $2(2)^2 + 1 = 9$.

The domain of $f \circ g$ is every $x$ in the domain of $g$ whose output $g(x)$ is allowed in $f$. For $f(x) = \sqrt{x}$ and $g(x) = x - 4$, $f(g(x)) = \sqrt{x - 4}$ needs $x \ge 4$.`,
      reason: "Function composition beyond the f(f^-1(x)) = x check is a research coverage gap: it is a stated standard and a skill (u1.composition) in this platform, but Mr. Gloade's Day 6 materials never teach it on its own.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 1, Days 5–6 “Check”",
      issue: "Days 5 and 6 check only $f(f^{-1}(x))=x$.",
      correction: "Check both $f(f^{-1}(x))=x$ and $f^{-1}(f(x))=x$. With $f(x)=x^2$ and $g(x)=\\sqrt{x}$, $f(g(x))=x$ for $x\\ge0$ but $g(f(x))=|x|$, so they are inverses only when $f$ is restricted to $x\\ge0$.",
    },
    {
      source: "u1testkey.pdf, p.2 (#6d, y = x^2 - 12x + 32)",
      issue: r`The inverse $y = \pm\sqrt{x + 4} + 6$ is labeled "not a function (does not exist)". The inverse relation does exist; it just is not a function.`,
      correction: r`Say "the inverse is a relation but not a function". Restricting $x \ge 6$ gives the function $y = \sqrt{x + 4} + 6$ (compare Example 4).`,
    },
    {
      source: "u1testkey.pdf, p.2 (#6b) and Day 5/6 notes",
      issue: r`The inverse $y = (x - 8)^2 + 5$ is only the inverse of $\sqrt{x - 5} + 8$ when restricted to $x \ge 8$, but the formula alone does not show that restriction (the teacher lists $[8, \infty)$ separately).`,
      correction: r`Write $f^{-1}(x) = (x - 8)^2 + 5$, $x \ge 8$. More generally, an inverse is a function only for a one-to-one original or after an explicit domain restriction.`,
    },
  ],
};
