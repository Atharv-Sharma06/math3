import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d8-abs-value-inequalities",
  objectives: [
    "I can solve absolute value inequalities by isolating, deciding AND vs OR, and splitting.",
    "I can graph the solution on a number line and write it in interval notation.",
    "I can recognize when the answer is no solution or all real numbers.",
    "I can solve compound absolute value inequalities such as 2 < |x - 3| <= 5.",
  ],
  intuition: r`Because $|x - c|$ is the distance from $x$ to $c$, an absolute value inequality is a statement about distance. $|x - 3| < 2$ means "within 2 of 3", which is one connected interval around 3. $|x - 3| > 2$ means "farther than 2 from 3", which is two pieces pointing away from 3. Everything else is bookkeeping.`,
  vocabulary: [
    { term: "AND (intersection)", definition: r`Both inequalities must hold, which gives the overlap, a single interval between the two values. Used for $<$ and $\le$.` },
    { term: "OR (union)", definition: r`At least one inequality holds, which gives two rays that point away from each other. Used for $>$ and $\ge$.` },
    { term: "No solution / empty set", definition: r`No $x$ works. The empty set is written $\emptyset$.` },
    { term: "All real numbers", definition: r`Every $x$ works. Written $(-\infty, \infty)$ or $\mathbb{R}$.` },
    { term: "Compound absolute value inequality", definition: r`Two bounds on one absolute value, like $2 < |x - 3| \le 5$; solve each part and intersect.` },
  ],
  formulaIds: ["u1.abs-less-than", "u1.abs-greater-than"],
  sections: [
    {
      id: "distance",
      title: "Think distance",
      body: r`$|x - 3| \le 2$ asks for every number within 2 units of 3: from 1 to 5, endpoints included. $|x - 3| \ge 2$ asks for every number at least 2 units from 3: everything at or below 1, together with everything at or above 5.

This picture tells you the shape of the answer before you do any algebra.`,
      visual: { kind: "abs-value-explorer", props: { mode: "inequality" }, caption: "Change the center and the distance and see how the shaded region changes." },
    },
    {
      id: "steps-and-or",
      title: "The steps, and AND vs OR",
      body: r`1. **Isolate** the absolute value (flip the inequality if you divide by a negative).
2. Ask: can it happen? (See the special cases below.)
3. Split: for $|A| < b$ write $-b < A < b$; for $|A| > b$ write $A > b$ **or** $A < -b$.
4. Solve and graph.

Mr. Gloade's memory aid: "greater-than" is **GREATOR** (OR, graphs go in opposite directions) and "less-than" is **LESS THAN-D** (AND, the overlap between the two values).`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "number-line",
          min: -6,
          max: 10,
          parts: [
            { lo: -Infinity, hi: -3, loClosed: false, hiClosed: true },
            { lo: 7, hi: Infinity, loClosed: true, hiClosed: false },
          ],
          caption: r`$|x - 2| \ge 5$ gives $x \le -3$ or $x \ge 7$: two rays pointing away from 2.`,
        },
      },
    },
    {
      id: "special-cases",
      title: "No solution and all real numbers",
      body: r`After isolating, compare with the number on the right:

- $|A| < $ or $\le$ a **negative** number: impossible, no solution.
- $|A| > $ or $\ge$ a **negative** number: always true, all real numbers.
- $|A| \le 0$ gives the single point where $A = 0$; $|A| < 0$ is impossible; $|A| \ge 0$ is all reals.
- $|A| > 0$ is every $x$ **except** the one where $A = 0$ (for example $|x - 3| > 0$ means $x \ne 3$).`,
      callout: { tone: "warning", text: r`$|x| > -4$ is **not** "no solution". Distances are always at least 0, so it is true for every $x$.` },
    },
    {
      id: "compound",
      title: "Compound absolute value inequalities",
      body: r`For $2 < |x - 3| \le 5$, split into two separate absolute value inequalities, $|x - 3| > 2$ and $|x - 3| \le 5$, solve each, graph both on the same number line, and keep only the overlap.`,
    },
  ],
  examples: [
    {
      id: "ex-greater",
      title: "Greater than: OR",
      difficulty: 1,
      problem: r`Solve $|x - 2| \ge 5$ and graph the solution.`,
      steps: [
        { text: "The absolute value is isolated. Greater-than means OR: the inside is at least 5 or at most -5.", math: r`x - 2 \ge 5 \quad\text{or}\quad x - 2 \le -5` },
        { text: "Solve each inequality.", math: r`x \ge 7 \quad\text{or}\quad x \le -3` },
        { text: "Closed circles at -3 and 7, shaded away from 2. In interval notation:", math: r`(-\infty, -3] \cup [7, \infty)` },
      ],
      answer: r`$(-\infty, -3] \cup [7, \infty)$`,
    },
    {
      id: "ex-less",
      title: "Less than: AND",
      difficulty: 2,
      problem: r`Solve $2|x + 5| - 3 < 9$.`,
      steps: [
        { text: "Isolate the absolute value: add 3, then divide by 2.", math: r`2|x + 5| < 12 \;\Rightarrow\; |x + 5| < 6` },
        { text: "Less-than means AND: between -6 and 6.", math: r`-6 < x + 5 < 6` },
        { text: "Subtract 5 from all three parts.", math: r`-11 < x < 1` },
        { text: "Open endpoints because the inequality is strict." },
      ],
      answer: r`$(-11, 1)$`,
    },
    {
      id: "ex-negative-coef",
      title: "A negative coefficient flips the sign",
      difficulty: 3,
      problem: r`Solve $-2|3x + 1| + 9 > 3$.`,
      steps: [
        { text: "Subtract 9 from both sides.", math: r`-2|3x + 1| > -6` },
        { text: "Divide by -2. A negative divisor **flips** the inequality.", math: r`|3x + 1| < 3` },
        { text: "Now it is less-than: AND.", math: r`-3 < 3x + 1 < 3` },
        { text: "Subtract 1, then divide all parts by 3.", math: r`-4 < 3x < 2 \;\Rightarrow\; -\frac{4}{3} < x < \frac{2}{3}` },
      ],
      answer: r`$\left(-\tfrac{4}{3}, \tfrac{2}{3}\right)$`,
    },
    {
      id: "ex-special",
      title: "Special cases",
      difficulty: 4,
      problem: r`Solve (a) $|x + 4| + 6 \le 2$, (b) $3|x| + 5 > -1$, (c) $|x - 1| \le 0$.`,
      steps: [
        { text: r`(a) Isolate: $|x + 4| \le -4$. A distance cannot be at most $-4$, so there is **no solution**.` },
        { text: r`(b) Isolate: $3|x| > -6$, so $|x| > -2$. Every absolute value is at least 0, so this is true for **all real numbers**.` },
        { text: r`(c) Only a distance of exactly 0 works, so $x - 1 = 0$.`, math: r`x = 1` },
      ],
      answer: r`(a) no solution, $\emptyset$; (b) all real numbers, $(-\infty, \infty)$; (c) $x = 1$ only.`,
    },
    {
      id: "ex-compound",
      title: "A compound inequality",
      difficulty: 5,
      problem: r`Solve $2 < |x - 3| \le 5$.`,
      steps: [
        { text: "Split into two absolute value inequalities.", math: r`|x - 3| > 2 \quad\text{and}\quad |x - 3| \le 5` },
        { text: "The first is OR (greater-than).", math: r`x < 1 \;\text{ or }\; x > 5` },
        { text: "The second is AND (less-than-or-equal).", math: r`-2 \le x \le 8` },
        { text: "Intersect: keep the part of [-2, 8] that is also in the two rays.", math: r`[-2, 1) \cup (5, 8]` },
        { text: r`Spot check: $x = 0$ gives $|{-3}| = 3$, which is between 2 and 5 (included). $x = 1$ gives 2, which is not greater than 2.`, math: r`0 \in [-2, 1) \checkmark,\quad 1 \notin \checkmark` },
      ],
      answer: r`$[-2, 1) \cup (5, 8]$`,
    },
  ],
  checkpoints: [
    {
      id: "cp-less-than",
      afterSection: "steps-and-or",
      question: {
        prompt: r`Solve $|x + 1| < 4$ and write the answer in interval notation.`,
        answer: { kind: "interval", parts: [{ lo: -5, hi: 3, loClosed: false, hiClosed: false }], display: "(-5, 3)" },
        answerDisplay: "(-5, 3)",
        hints: ["Is it AND or OR? Less-than is AND, so the answer is one interval.", r`Write $-4 < x + 1 < 4$ and subtract 1 from every part.`],
        solution: [
          { text: "Less-than means AND (between).", math: r`-4 < x + 1 < 4` },
          { text: "Subtract 1 from all parts.", math: r`-5 < x < 3` },
        ],
        distractors: [
          { value: "(-inf, -5) U (3, inf)", misconception: "inequality-direction", feedback: "That is the answer to |x + 1| > 4. A less-than inequality is the region between." },
        ],
        inputHint: "Enter an interval like (-2, 5]",
      },
    },
    { id: "cp-solve-write", afterSection: "steps-and-or", question: { templateId: "u1.abs-inequalities.solve-and-write", difficulty: 2 } },
    { id: "cp-special-gen", afterSection: "special-cases", question: { templateId: "u1.abs-inequalities.special-and-compound", difficulty: 3 } },
    {
      id: "cp-special-choice",
      afterSection: "special-cases",
      question: {
        prompt: r`What is the solution of $|x - 7| \ge -3$?`,
        answer: {
          kind: "choice",
          correct: "c",
          options: [
            { id: "a", label: "No solution", misconception: "concept-misread", feedback: "A distance is never negative, so it is always at least -3. That makes it true for every x." },
            { id: "b", label: r`$x \ge 4$`, misconception: "inequality-direction", feedback: "Do not split yet: first ask whether the right side is negative." },
            { id: "c", label: "All real numbers" },
            { id: "d", label: r`$x = 7$ only`, misconception: "concept-misread", feedback: "Only |x - 7| = 0 gives x = 7; here every x works." },
          ],
        },
        answerDisplay: r`(-\infty, \infty)`,
        hints: ["What is the smallest value an absolute value can take?", "Compare that with -3."],
        solution: [
          { text: r`An absolute value is always $\ge 0$.` },
          { text: r`Since $0 \ge -3$, $|x - 7| \ge -3$ holds for every $x$.`, math: r`(-\infty, \infty)` },
        ],
      },
    },
  ],
  misconceptions: [
    { mistake: r`Using AND for a greater-than inequality, which gives an empty overlap such as $x > 7$ and $x < -3$.`, why: "Greater-than means the inside is far from 0 in either direction, which is OR.", fix: "GREATOR: greater-than is OR. Less-than is AND.", id: "inequality-direction" },
    { mistake: "Not flipping the inequality when dividing by a negative number before splitting.", why: r`Dividing both sides by a negative reverses the order.`, fix: r`Isolate first, flipping the sign when dividing by a negative: $-2|A| > -6$ becomes $|A| < 3$.`, id: "inequality-direction" },
    { mistake: "Splitting into two cases before isolating the absolute value.", why: r`The AND/OR rule needs $|A|$ alone on one side.`, fix: r`Undo adding and multiplying around $|A|$ first.` },
    { mistake: r`Answering 'no solution' for $|A| > $ a negative number.`, why: "An absolute value is always non-negative, so it is always greater than a negative.", fix: "Greater-than a negative: all reals. Less-than a negative: no solution.", id: "concept-misread" },
    { mistake: r`Writing the union of two rays as one interval, such as $(-11, 5)$ for $x < -11$ or $x > 5$.`, why: "That interval is exactly the gap, the part that does NOT work.", fix: "Check one number inside the gap and one outside, and join separate rays with a union symbol.", id: "interval-notation" },
  ],
  practice: {
    templateIds: [
      "f.solve-linear.inequality",
      "u1.abs-inequalities.solve-and-write",
      "u1.abs-inequalities.special-and-compound",
      "u1.abs-equations.isolate-and-split",
      "u1.interval-notation.convert",
      "u1.interval-notation.number-line",
      "f.solve-linear.multi-step",
    ],
  },
  mastery: { templateIds: ["u1.abs-inequalities.solve-and-write", "u1.abs-inequalities.special-and-compound"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade's steps are: isolate; decide whether it can happen (if not, the empty set); set up two inequalities (the positive version and the negative version with the inequality flipped); solve; graph. His mnemonic is "GREATOR" for greater-than (OR) and "LESS THAN-D" for less-than (AND). He writes the empty set symbol for no solution and $R$ for all real numbers, and the homework requires labeling the whole number line. Compound inequalities such as $5 < |3x - 1| \le 8$ are written as two separate absolute value inequalities and then combined on one number line. Honors adds #14 ($-3|2x + 3| + 10 > 1$); regular Math 3 does #12, 13, 17, 19, 20.`,
  supplemental: [
    {
      title: "Linear inequalities: flip the sign",
      body: "A linear inequality is solved like an equation with one extra rule: **multiplying or dividing by a negative number flips the inequality sign**.\n\nExample: $-3x+4\\le13$. Subtract $4$: $-3x\\le9$. Divide by $-3$ and flip: $x\\ge-3$. In interval notation that is $[-3,\\infty)$.\n\nAdding or subtracting never flips the sign. Check a test point: $x=0$ gives $4\\le13$, which is true, and $0\\ge-3$ is in the solution. This is the same step you use after isolating the absolute value in $-2|x+1|>-8$.",
      reason: "In your study guide; not in Mr. Gloade's notes",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 1, Days 7–8 rules",
      issue: "The rules cover $|A|=k$ for $k>0$ and $k<0$ but skip $k=0$ and what $k\\le 0$ means for inequalities.",
      correction: "$|A|=0$ means $A=0$. $|A|<k$ has no solution when $k\\le0$, and $|A|\\le0$ means $A=0$. $|A|>k$ is all real numbers when $k<0$ (every $A\\ne0$ when $k=0$); $|A|\\ge k$ is all reals when $k\\le0$. Isolate the absolute value first.",
    },
    {
      source: "Day 8 Abs Value Ineq. Notes Key.pdf, p.1 (steps)",
      issue: r`Step 2 says "if it cannot happen then empty set" but omits the opposite case: $|A| > $ (or $\ge$) a negative number is always true. Problems 6 and 10 give $\mathbb{R}$, so it is only covered by example.`,
      correction: r`State both: $|A| < $ (or $\le$) a negative number has **no solution**; $|A| > $ (or $\ge$) a negative number is **all real numbers**.`,
    },
    {
      source: "Day 8 Abs Value Ineq. Notes Key.pdf, p.1 ('LESS THAN-D' box)",
      issue: r`"Less than inequality graphs will overlap between the 2 values; if not, then no solution" is imprecise.`,
      correction: r`The solution is the **intersection** (AND) of the two inequalities. It is empty only when the right-hand side is negative (or zero with a strict $<$).`,
    },
  ],
};
