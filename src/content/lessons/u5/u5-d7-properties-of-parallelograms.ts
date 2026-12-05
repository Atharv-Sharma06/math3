import type { LessonContent } from "@/lib/content/types";
import { parallelogram, r, table } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d7-properties-of-parallelograms",
  objectives: [
    "I can state and use the four parallelogram properties: opposite sides congruent, opposite angles congruent, consecutive angles supplementary, diagonals bisect each other.",
    "I can set up and solve linear equations (and two-variable systems) from those properties.",
    "I can find angle measures, side lengths and diagonal pieces in a labeled parallelogram.",
    "I can explain why consecutive angles add to 180 degrees.",
  ],
  intuition: r`Two pairs of parallel sides force a lot of structure. Opposite sides are the same length, opposite angles match, neighbors in a row add up to a straight line, and the diagonals cut each other exactly in half. Every problem in this lesson uses one of those four facts to build an equation, solve it, and then substitute back to get the measure asked for.`,
  vocabulary: [
    { term: "Opposite sides / angles", definition: r`Sides (or angles) that do not touch each other, like $AB$ and $CD$, or $\angle A$ and $\angle C$.` },
    { term: "Consecutive angles", definition: r`Two angles that share a side, like $\angle A$ and $\angle B$.` },
    { term: "Supplementary", definition: r`Two angles whose measures add to $180^\circ$.` },
    { term: "Diagonal", definition: r`A segment joining two opposite vertices of a quadrilateral.` },
    { term: "Bisect", definition: r`To cut into two equal parts.` },
  ],
  formulaIds: ["u5.parallelogram-opposite", "u5.parallelogram-consecutive", "u5.parallelogram-diagonals", "u5.quad-angle-sum"],
  sections: [
    {
      id: "s1-explore",
      title: "Explore a parallelogram",
      body: r`Drag the vertices of the parallelogram below and watch what stays the same. Opposite sides keep equal lengths, opposite angles keep equal measures, and the diagonals always meet at each other's midpoint.`,
      visual: { kind: "parallelogram-properties", caption: r`Mark parallel sides with arrowheads and congruent parts with tick marks and arcs.` },
    },
    {
      id: "s2-opposite",
      title: "Opposite sides and opposite angles",
      body: r`In parallelogram $ABCD$:

- Opposite sides are congruent: $AB = CD$ and $BC = DA$.
- Opposite angles are congruent: $\angle A \cong \angle C$ and $\angle B \cong \angle D$.

To use this, set the two expressions equal, solve, then substitute into the one the question asks for.`,
      visual: { kind: "diagram", diagram: parallelogram({ caption: r`$ABCD$ with diagonals meeting at $E$.` }) },
    },
    {
      id: "s3-consecutive",
      title: "Consecutive angles are supplementary",
      body: r`Angles that share a side add to $180^\circ$:

$$m\angle A + m\angle B = 180^\circ.$$

Why? Sides $AD$ and $BC$ are parallel and $AB$ is a transversal. $\angle A$ and $\angle B$ are same-side interior angles, which are supplementary.`,
      callout: { tone: "warning", text: r`Do not set consecutive angles **equal**. They are supplementary, not congruent (unless the parallelogram is a rectangle).` },
    },
    {
      id: "s4-diagonals",
      title: "Diagonals bisect each other",
      body: r`The diagonals meet at $E$ and each is cut in half there:

$$AE = EC\qquad BE = ED.$$

Set the two halves of the **same** diagonal equal. With two variables you get a small system, usually solved by substitution.`,
      visual: { kind: "diagram", diagram: parallelogram({ caption: r`Equal halves: $AE = EC$ and $BE = ED$. The diagonals themselves need not be equal.` }) },
    },
    {
      id: "s5-system",
      title: "A system from the diagonals",
      body: r`When both $x$ and $y$ appear, write one equation for each diagonal.

Mr. Gloade solves these by substitution, replacing one variable by an equal expression. For example, from $y = 3x - 7$ and $y = x + 3$ you get $3x - 7 = x + 3$, so $x = 5$ and $y = 8$.`,
    },
    {
      id: "s6-special",
      title: "Special parallelograms add rules",
      body: r`A rectangle adds congruent diagonals and four right angles; a rhombus adds perpendicular diagonals that bisect the angles and four equal sides; a square has all of these. A plain parallelogram has none of those extras.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Property", "Parallelogram", "Rectangle", "Rhombus", "Square"],
          [
            ["Opposite sides congruent", "Yes", "Yes", "Yes", "Yes"],
            ["Consecutive angles supplementary", "Yes", "Yes", "Yes", "Yes"],
            ["Diagonals bisect each other", "Yes", "Yes", "Yes", "Yes"],
            ["Diagonals congruent", "No", "Yes", "No", "Yes"],
            ["Diagonals perpendicular", "No", "No", "Yes", "Yes"],
          ],
          "Yes means it is always true; No means it need not be true.",
        ),
      },
    },
  ],
  examples: [
    {
      id: "e1-sides",
      title: "Opposite sides",
      difficulty: 1,
      problem: r`In parallelogram $ABCD$, $AB = 3x + 7$ and $CD = 5x - 9$. Find $AB$.`,
      steps: [
        { text: r`$AB$ and $CD$ are opposite sides, so they are equal.`, math: r`3x + 7 = 5x - 9` },
        { text: r`Solve for $x$.`, math: r`16 = 2x \;\Rightarrow\; x = 8` },
        { text: r`Substitute into the side the question asks for.`, math: r`AB = 3(8) + 7 = 31` },
        { text: r`Check with the other side.`, math: r`CD = 5(8) - 9 = 31\ \checkmark` },
      ],
      answer: r`$AB = 31$.`,
    },
    {
      id: "e2-opposite-angles",
      title: "Opposite angles",
      difficulty: 2,
      problem: r`In parallelogram $ABCD$, $m\angle A = (2x - 9)^\circ$ and $m\angle C = (x + 31)^\circ$. Find $m\angle A$ and $m\angle B$.`,
      steps: [
        { text: r`Opposite angles are congruent.`, math: r`2x - 9 = x + 31 \;\Rightarrow\; x = 40` },
        { text: r`Substitute.`, math: r`m\angle A = 2(40) - 9 = 71^\circ` },
        { text: r`$\angle B$ is consecutive to $\angle A$, so they are supplementary.`, math: r`m\angle B = 180^\circ - 71^\circ = 109^\circ` },
      ],
      answer: r`$m\angle A = 71^\circ$ and $m\angle B = 109^\circ$.`,
    },
    {
      id: "e3-consecutive",
      title: "Consecutive angles",
      difficulty: 2,
      problem: r`In parallelogram $ABCD$, $m\angle A = (4x + 10)^\circ$ and $m\angle B = (2x + 20)^\circ$. Find both angles.`,
      steps: [
        { text: r`$\angle A$ and $\angle B$ are consecutive, so they add to $180^\circ$.`, math: r`(4x + 10) + (2x + 20) = 180` },
        { text: r`Combine like terms and solve.`, math: r`6x + 30 = 180 \;\Rightarrow\; x = 25` },
        { text: r`Substitute into each angle.`, math: r`m\angle A = 4(25) + 10 = 110^\circ,\quad m\angle B = 2(25) + 20 = 70^\circ` },
      ],
      answer: r`$110^\circ$ and $70^\circ$.`,
    },
    {
      id: "e4-diagonals-system",
      title: "Diagonals and a system",
      difficulty: 3,
      problem: r`The diagonals of parallelogram $ABCD$ meet at $E$. $AE = 3x - 1$, $EC = y + 6$, $BE = 2y - x$ and $ED = y + 3$. Find $x$, $y$ and the lengths of both diagonals.`,
      diagram: parallelogram(),
      steps: [
        { text: r`The halves of diagonal $AC$ are equal.`, math: r`3x - 1 = y + 6 \;\Rightarrow\; y = 3x - 7` },
        { text: r`The halves of diagonal $BD$ are equal.`, math: r`2y - x = y + 3 \;\Rightarrow\; y = x + 3` },
        { text: r`Both equal $y$, so set them equal (substitution).`, math: r`3x - 7 = x + 3 \;\Rightarrow\; x = 5` },
        { text: r`Find $y$.`, math: r`y = 5 + 3 = 8` },
        { text: r`Find the pieces, then double each for the whole diagonal.`, math: r`AE = 3(5) - 1 = 14,\ BE = 2(8) - 5 = 11` },
        { text: r`Whole diagonals.`, math: r`AC = 2(14) = 28,\quad BD = 2(11) = 22` },
      ],
      answer: r`$x = 5$, $y = 8$, $AC = 28$ and $BD = 22$.`,
    },
    {
      id: "e5-perimeter",
      title: "Two pairs of sides and a perimeter",
      difficulty: 3,
      problem: r`In parallelogram $ABCD$, $AB = 4x - 5$, $CD = 2x + 9$, $BC = 3y + 2$ and $AD = 5y - 10$. Find the perimeter.`,
      steps: [
        { text: r`Opposite sides $AB$ and $CD$ are equal.`, math: r`4x - 5 = 2x + 9 \;\Rightarrow\; x = 7,\quad AB = 4(7) - 5 = 23` },
        { text: r`Opposite sides $BC$ and $AD$ are equal.`, math: r`3y + 2 = 5y - 10 \;\Rightarrow\; y = 6,\quad BC = 3(6) + 2 = 20` },
        { text: r`The perimeter counts each side length twice.`, math: r`P = 2(23 + 20) = 86` },
      ],
      answer: r`The perimeter is $86$.`,
    },
    {
      id: "e6-diagonal-triangle",
      title: "What the diagonal pieces reveal",
      difficulty: 4,
      problem: r`The diagonals of parallelogram $ABCD$ meet at $E$. $AC = 24$, $BD = 18$ and $AB = 15$. Find the perimeter of $\triangle ABE$, and decide what special parallelogram $ABCD$ is.`,
      steps: [
        { text: r`The diagonals bisect each other, so each piece is half the diagonal.`, math: r`AE = 12,\quad BE = 9` },
        { text: r`Perimeter of $\triangle ABE$.`, math: r`12 + 9 + 15 = 36` },
        { text: r`Test whether $\triangle ABE$ is a right triangle: is $9^2 + 12^2 = 15^2$?`, math: r`81 + 144 = 225 = 15^2` },
        { text: r`The right angle is at $E$, so the diagonals are perpendicular. A parallelogram with perpendicular diagonals is a rhombus. (Its diagonals are not congruent, so it is not a square.)` },
      ],
      answer: r`The perimeter of $\triangle ABE$ is $36$, and $ABCD$ is a rhombus.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-consecutive",
      afterSection: "s3-consecutive",
      question: {
        prompt: r`In parallelogram $PQRS$, $m\angle P = 68^\circ$. Find $m\angle Q$.`,
        answer: { kind: "numeric", value: 112, display: r`112` },
        answerDisplay: r`112^\circ`,
        hints: [r`$\angle P$ and $\angle Q$ share a side.`, r`Consecutive angles add to $180^\circ$.`],
        solution: [{ text: r`Supplementary angles.`, math: r`180 - 68 = 112` }],
        distractors: [
          { value: "68", misconception: "angle-relationships", feedback: r`That is the opposite angle $\angle R$. $\angle Q$ is consecutive to $\angle P$.` },
          { value: "292", misconception: "angle-relationships", feedback: r`You subtracted from $360^\circ$. Consecutive angles are supplementary: use $180^\circ$.` },
        ],
      },
    },
    {
      id: "c2-diagonals",
      afterSection: "s4-diagonals",
      question: {
        prompt: r`The diagonals of a parallelogram meet at $E$. $AE = 2x + 3$ and $EC = 4x - 7$. Find the length of diagonal $AC$.`,
        answer: { kind: "numeric", value: 26, display: r`26` },
        answerDisplay: r`26`,
        hints: [r`The diagonals bisect each other: $AE = EC$.`, r`After finding $x$, double a half to get the whole diagonal.`],
        solution: [
          { text: r`Equal halves.`, math: r`2x + 3 = 4x - 7 \Rightarrow x = 5` },
          { text: r`Each half is $2(5) + 3 = 13$, so the whole diagonal is twice that.`, math: r`AC = 26` },
        ],
        distractors: [{ value: "13", misconception: "concept-misread", feedback: r`That is half of the diagonal ($AE$). The question asks for all of $AC$.` }],
      },
    },
    { id: "c3-sides-angles", afterSection: "s2-opposite", question: { templateId: "u5.parallelogram-properties.sides-angles", difficulty: 2 } },
    { id: "c4-diag-gen", afterSection: "s5-system", question: { templateId: "u5.parallelogram-properties.diagonals", difficulty: 3 } },
    { id: "c5-true", afterSection: "s6-special", question: { templateId: "u5.parallelogram-properties.true-statements", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Assuming the diagonals of every parallelogram are congruent or perpendicular.`,
      why: r`Congruent diagonals belong to rectangles and perpendicular diagonals to rhombi. A general parallelogram has neither.`,
      fix: r`Use only "bisect each other" unless the figure is marked as a rectangle, rhombus or square.`,
    },
    {
      mistake: r`Setting consecutive angles equal instead of supplementary.`,
      why: r`Consecutive angles are same-side interior angles between parallel lines, which sum to $180^\circ$.`,
      fix: r`Opposite angles are equal; neighbors add to $180^\circ$.`,
      id: "angle-relationships",
    },
    {
      mistake: r`Equating a piece of one diagonal with a piece of the other diagonal.`,
      why: r`Each diagonal is split into two equal halves at $E$; the two diagonals themselves can be different lengths.`,
      fix: r`Pair the pieces by diagonal: $AE = EC$ and $BE = ED$.`,
    },
    {
      mistake: r`Equating adjacent sides instead of opposite sides.`,
      why: r`Adjacent sides of a general parallelogram have different lengths.`,
      fix: r`Pair $AB$ with $CD$ and $BC$ with $DA$ (the sides across from each other).`,
    },
    {
      mistake: r`Solving for $x$ and reporting $x$ instead of the side or angle asked for.`,
      why: r`$x$ is a helper variable.`,
      fix: r`Re-read the question, then substitute $x$ into the correct expression.`,
    },
    {
      mistake: r`Subtracting from $360^\circ$ when only $180^\circ$ is needed for consecutive angles.`,
      why: r`$360^\circ$ is the sum of all four angles; two consecutive ones sum to $180^\circ$.`,
      fix: r`Use $180^\circ$ for pairs and $360^\circ$ for all four.`,
    },
  ],
  practice: {
    templateIds: [
      "u5.parallelogram-properties.sides-angles",
      "u5.parallelogram-properties.diagonals",
      "u5.parallelogram-properties.true-statements",
    ],
  },
  mastery: {
    templateIds: ["u5.parallelogram-properties.sides-angles", "u5.parallelogram-properties.diagonals", "u5.parallelogram-properties.true-statements"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`The handwritten key shows linear equation chains with the variable isolated, and every example is "find $x$, then find the measure" by substituting back. Parallel sides are marked with arrowheads, congruent segments and angles with tick marks and arcs. Opposite-side problems use side lengths of roughly $20$ to $40$. A margin sketch shows consecutive angles of $145^\circ$ and $35^\circ$. For opposite angles the example uses $\angle A = 105^\circ$ with the other angles written $x + 15$ and $135 - x$.

Diagonal problems give a two-variable system, solved by substitution (for example $x + 1 = y$ and $3y - 7 = 2x$ leads to $x = 4$, $y = 5$). The practice set has 24 problems with angles in the $40^\circ$ to $115^\circ$ range and diagonal lengths such as $IE$ and $TR$.`,
  corrections: [
    {
      source: r`day7noteskey.pdf (extracted text label)`,
      issue: r`The extracted text is labeled "Unit 1 Day 2 Part 2 key," and the second page is a one-line unfinished diagonal example ($2x + 5 = 5y$ and $7y - 16 = x$).`,
      correction: r`The scan itself is the Day 7 parallelogram notes. The unfinished system solves by substituting $x = 7y - 16$: $2(7y - 16) + 5 = 5y$ gives $9y = 27$, so $y = 3$ and $x = 5$.`,
    },
  ],
};
