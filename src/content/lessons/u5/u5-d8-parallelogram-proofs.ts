import type { LessonContent } from "@/lib/content/types";
import { parallelogram, parallelogramProof, r, table } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d8-parallelogram-proofs",
  objectives: [
    "I can write two-column proofs that opposite sides are congruent, diagonals bisect each other, and opposite angles are congruent in a parallelogram.",
    "I can use ASA, AAS and CPCTC with alternate interior angles, vertical angles and the reflexive property.",
    "I can state and apply the five ways to prove a quadrilateral is a parallelogram.",
    "I can solve for x and y so that a figure must be a parallelogram and decide whether given information is enough.",
  ],
  intuition: r`Day 7 listed what is true of a parallelogram. Today we prove it, and also run the proof backwards: which facts are enough to guarantee a parallelogram? The engine of every proof is the same. Cut the figure into triangles, show the triangles are congruent using facts about parallel lines, then read off the pieces you want with CPCTC.`,
  vocabulary: [
    { term: "Two-column proof", definition: r`A table with a Statement column and a Reason column. Every statement has a reason: given information, a definition, a property or a theorem.` },
    { term: "Given and Prove", definition: r`Given is what you may assume; Prove (often starred) is the last line you must reach.` },
    { term: "Alternate interior angles", definition: r`Angles on opposite sides of a transversal, between two parallel lines. They are congruent when the lines are parallel.` },
    { term: "Reflexive property", definition: r`Any segment or angle is congruent to itself. It supplies the shared side of two triangles.` },
    { term: "CPCTC", definition: r`Corresponding parts of congruent triangles are congruent. Use it only after proving the triangles congruent.` },
    { term: "Converse", definition: r`A statement turned around. "If a quadrilateral is a parallelogram, its diagonals bisect each other" has the converse "if the diagonals bisect each other, it is a parallelogram."` },
  ],
  formulaIds: ["u5.parallelogram-tests", "u5.congruence-criteria", "u5.parallelogram-opposite", "u5.parallelogram-diagonals"],
  sections: [
    {
      id: "s1-tools",
      title: "The toolbox",
      body: r`Triangle congruence needs three matching parts in the right pattern: **SSS**, **SAS**, **ASA** or **AAS**. The patterns **SSA** and **AAA** do not prove congruence. (The one case where SSA works is **HL**, for right triangles: hypotenuse and a leg.)

In a parallelogram proof the matching parts come from three places: the definition (opposite sides parallel gives alternate interior angles), the diagram (vertical angles at the crossing of diagonals) and the shared side (reflexive property).`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Reason", "What it gives you"],
          [
            ["Definition of parallelogram", "Both pairs of opposite sides are parallel"],
            ["Alternate interior angles", "A pair of congruent angles from parallel lines and a transversal"],
            ["Vertical angles", "A pair of congruent angles where lines cross"],
            ["Reflexive property", "A shared side or angle is congruent to itself"],
            ["ASA / AAS / SAS / SSS", "The triangles are congruent"],
            ["CPCTC", "The remaining matching parts are congruent"],
          ],
        ),
      },
      callout: { tone: "teacher", text: r`Mr. Gloade lists the Given first, definition of parallelogram second, and stars the Prove statement. Standard reasons he uses: alt. int. angles, vertical angles, reflexive, ASA, AAS, CPCTC, same-side int. angles thm, and substitution/subtraction property.` },
    },
    {
      id: "s2-opposite-sides",
      title: "Proof 1: opposite sides are congruent",
      body: r`Given: $ABCD$ is a parallelogram. Prove: $AB \cong CD$ and $BC \cong DA$.

Draw diagonal $BD$. It splits the parallelogram into $\triangle ABD$ and $\triangle CDB$. The alternate interior angles at $B$ and $D$ are congruent, and $BD$ is shared, so the triangles are congruent by ASA.`,
      visual: { kind: "diagram", diagram: parallelogramProof() },
    },
    {
      id: "s3-diagonals",
      title: "Proof 2: diagonals bisect each other",
      body: r`Given: $ABCD$ is a parallelogram with diagonals meeting at $E$. Prove: $AE \cong CE$ and $BE \cong DE$.

Use $\triangle ABE$ and $\triangle CDE$. Two angles come from parallel lines or crossing lines, and $AB \cong CD$ is the result of Proof 1 (citing a previous proof or "property of parallelogram" is an accepted shortcut).`,
      visual: { kind: "parallelogram-properties", caption: r`Compare $\triangle ABE$ and $\triangle CDE$ as you move the vertices.` },
    },
    {
      id: "s4-opposite-angles",
      title: "Proof 3: opposite angles are congruent",
      body: r`Given: $ABCD$ is a parallelogram. Prove: $\angle A \cong \angle C$.

This one needs no triangles. Consecutive angles are supplementary (same-side interior angles), so $m\angle A + m\angle B = 180^\circ$ and $m\angle B + m\angle C = 180^\circ$. Substituting and subtracting $m\angle B$ gives $m\angle A = m\angle C$.`,
    },
    {
      id: "s5-converses",
      title: "Proving a quadrilateral IS a parallelogram",
      body: r`Any one of these five conditions is enough:

1. Both pairs of opposite sides are parallel (the definition).
2. Both pairs of opposite sides are congruent.
3. Both pairs of opposite angles are congruent.
4. One pair of sides is both parallel **and** congruent (the same pair).
5. The diagonals bisect each other.`,
      visual: { kind: "diagram", diagram: parallelogram({ caption: r`Test 5: if $AE = EC$ and $BE = ED$, then $ABCD$ is a parallelogram.` }) },
      callout: { tone: "warning", text: r`In test 4 it must be the **same** pair of sides. Only one pair of congruent sides, or congruent sides plus a different pair of parallel sides, is not enough. An isosceles trapezoid has one pair parallel and the legs congruent, and is not a parallelogram.` },
    },
    {
      id: "s6-sufficiency",
      title: "Is it enough? Solving for x and y",
      body: r`For "yes or no" questions, check whether the given facts match one of the five tests exactly, then say which test.

For "find $x$ and $y$ so that the figure is a parallelogram," pick a test, set the expressions equal, and solve. If the equations involve two variables, solve one, substitute back for the other, and verify both pairs.`,
    },
  ],
  examples: [
    {
      id: "e1-name-criterion",
      title: "Name the congruence theorem",
      difficulty: 1,
      problem: r`In $\triangle ABD$ and $\triangle CDB$: $\angle ABD \cong \angle CDB$, $\overline{BD} \cong \overline{DB}$ and $\angle ADB \cong \angle CBD$. Which theorem proves the triangles congruent, and why?`,
      steps: [
        { text: r`List the parts in order around the triangle: angle, side, angle.`, math: r`\angle ABD,\ \overline{BD},\ \angle ADB` },
        { text: r`The side $BD$ lies **between** the two angles. Two angles with the side between them is ASA.` },
        { text: r`($\overline{BD}\cong\overline{DB}$ is justified by the reflexive property.)` },
      ],
      answer: r`ASA.`,
    },
    {
      id: "e2-sufficiency",
      title: "Is the information sufficient?",
      difficulty: 2,
      problem: r`In quadrilateral $ABCD$, $\overline{AB} \parallel \overline{CD}$ and $AD = BC$. Is $ABCD$ definitely a parallelogram?`,
      steps: [
        { text: r`Compare with the five tests. Test 4 needs the **same** pair of sides to be parallel and congruent. Here one pair ($AB$, $CD$) is parallel and a different pair ($AD$, $BC$) is congruent.` },
        { text: r`That does not match any test. In fact an isosceles trapezoid with $AB \parallel CD$ and congruent legs $AD$ and $BC$ fits the facts but is not a parallelogram.` },
      ],
      answer: r`No. The information is not sufficient.`,
    },
    {
      id: "e3-solve-xy",
      title: "Make it a parallelogram",
      difficulty: 3,
      problem: r`In quadrilateral $ABCD$, $AB = 4x - 3$, $CD = 2x + 9$, $BC = y + 8$ and $AD = 3y - 4$. Find $x$ and $y$ so that $ABCD$ must be a parallelogram, and give the side lengths.`,
      steps: [
        { text: r`Use test 2: both pairs of opposite sides congruent. Set the first pair equal.`, math: r`4x - 3 = 2x + 9 \;\Rightarrow\; x = 6` },
        { text: r`Set the second pair equal.`, math: r`y + 8 = 3y - 4 \;\Rightarrow\; y = 6` },
        { text: r`Find the lengths and check both pairs.`, math: r`AB = CD = 21,\qquad BC = AD = 14` },
      ],
      answer: r`$x = 6$ and $y = 6$, with sides $21$ and $14$.`,
    },
    {
      id: "e4-proof-opposite-angles",
      title: "Proof: opposite angles",
      difficulty: 3,
      problem: r`Given: $ABCD$ is a parallelogram. Prove: $\angle A \cong \angle C$.`,
      diagram: parallelogram(),
      steps: [
        { text: r`Reason: Given.`, math: r`1.\ ABCD\text{ is a parallelogram}` },
        { text: r`Reason: Definition of a parallelogram (opposite sides parallel).`, math: r`2.\ \overline{AD}\parallel\overline{BC},\quad \overline{AB}\parallel\overline{CD}` },
        { text: r`Reason: Same-side interior angles theorem (parallel lines, transversal $AB$ then $BC$).`, math: r`3.\ m\angle A + m\angle B = 180^\circ,\quad m\angle B + m\angle C = 180^\circ` },
        { text: r`Reason: Substitution (both sums equal $180^\circ$).`, math: r`4.\ m\angle A + m\angle B = m\angle B + m\angle C` },
        { text: r`Reason: Subtraction property (subtract $m\angle B$ from both sides).`, math: r`5.\ m\angle A = m\angle C` },
      ],
      answer: r`Therefore $\angle A \cong \angle C$. $\blacksquare$`,
    },
    {
      id: "e5-proof-sides",
      title: "Proof: opposite sides are congruent",
      difficulty: 3,
      problem: r`Given: $ABCD$ is a parallelogram. Prove: $\overline{AB} \cong \overline{CD}$ and $\overline{BC} \cong \overline{DA}$.`,
      diagram: parallelogramProof(),
      steps: [
        { text: r`Reason: Given.`, math: r`1.\ ABCD\text{ is a parallelogram}` },
        { text: r`Reason: Definition of a parallelogram.`, math: r`2.\ \overline{AB}\parallel\overline{CD},\quad \overline{BC}\parallel\overline{AD}` },
        { text: r`Reason: Alternate interior angles (parallel sides $AB$ and $CD$, transversal $BD$).`, math: r`3.\ \angle ABD \cong \angle CDB` },
        { text: r`Reason: Alternate interior angles (parallel sides $BC$ and $AD$, transversal $BD$).`, math: r`4.\ \angle ADB \cong \angle CBD` },
        { text: r`Reason: Reflexive property (the shared diagonal).`, math: r`5.\ \overline{BD} \cong \overline{DB}` },
        { text: r`Reason: ASA (angle, the side between, angle).`, math: r`6.\ \triangle ABD \cong \triangle CDB` },
        { text: r`Reason: CPCTC (only now, after the triangles are proved congruent).`, math: r`7.\ \overline{AB} \cong \overline{CD},\ \overline{BC} \cong \overline{DA}` },
      ],
      answer: r`Therefore opposite sides of a parallelogram are congruent. $\blacksquare$`,
    },
    {
      id: "e6-proof-diagonals",
      title: "Proof: diagonals bisect each other",
      difficulty: 4,
      problem: r`Given: $ABCD$ is a parallelogram with diagonals $\overline{AC}$ and $\overline{BD}$ meeting at $E$. Prove: $\overline{AE} \cong \overline{CE}$ and $\overline{BE} \cong \overline{DE}$.`,
      diagram: parallelogram(),
      steps: [
        { text: r`Reason: Given and definition of a parallelogram.`, math: r`1.\ ABCD\text{ is a parallelogram};\quad \overline{AB}\parallel\overline{CD}` },
        { text: r`Reason: Alternate interior angles (parallel lines $AB$ and $CD$, transversal $AC$).`, math: r`2.\ \angle BAE \cong \angle DCE` },
        { text: r`Reason: Vertical angles (the diagonals cross at $E$).`, math: r`3.\ \angle AEB \cong \angle CED` },
        { text: r`Reason: Opposite sides of a parallelogram are congruent (previous proof).`, math: r`4.\ \overline{AB} \cong \overline{CD}` },
        { text: r`Reason: AAS. Two angles and a non-included side: $AB$ is opposite $\angle AEB$, not between $\angle BAE$ and $\angle AEB$.`, math: r`5.\ \triangle ABE \cong \triangle CDE` },
        { text: r`Reason: CPCTC.`, math: r`6.\ \overline{AE} \cong \overline{CE},\quad \overline{BE} \cong \overline{DE}` },
      ],
      answer: r`Therefore the diagonals bisect each other. $\blacksquare$`,
    },
  ],
  checkpoints: [
    {
      id: "c1-conditions",
      afterSection: "s5-converses",
      question: { templateId: "u5.parallelogram-proofs.conditions", difficulty: 2 },
    },
    {
      id: "c2-reasons",
      afterSection: "s2-opposite-sides",
      question: { templateId: "u5.triangle-congruence-proofs.proof-reasons", difficulty: 3 },
    },
    {
      id: "c3-one-pair",
      afterSection: "s5-converses",
      question: {
        prompt: r`In quadrilateral $WXYZ$, $\overline{WX} \parallel \overline{ZY}$ and $WX = ZY$. Is $WXYZ$ a parallelogram?`,
        answer: {
          kind: "choice",
          options: [
            { id: "a", label: r`Yes. One pair of sides is both parallel and congruent.` },
            { id: "b", label: r`No. Both pairs of opposite sides must be parallel.`, misconception: "concept-misread", feedback: r`Parallel and congruent for one pair is a complete test, because it forces the other pair to be parallel too.` },
            { id: "c", label: r`Cannot tell. The diagonals are not given.`, misconception: "concept-misread", feedback: r`The diagonals are not needed when one pair is both parallel and congruent.` },
          ],
          correct: "a",
        },
        answerDisplay: r`\text{Yes: one pair both parallel and congruent}`,
        hints: [r`Look at which pair of sides has both properties.`, r`Is it the same pair, $WX$ and $ZY$?`],
        solution: [
          { text: r`The same pair of sides, $WX$ and $ZY$, is both parallel and congruent. That is test 4.` },
          { text: r`So $WXYZ$ is a parallelogram.` },
        ],
      },
    },
    { id: "c4-cpctc", afterSection: "s3-diagonals", question: { templateId: "u5.triangle-congruence-proofs.cpctc", difficulty: 2 } },
    { id: "c5-special", afterSection: "s6-sufficiency", question: { templateId: "u5.parallelogram-proofs.algebra", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Using the conclusion (for example $AB = CD$) as a reason for the triangles being congruent.`,
      why: r`That is circular reasoning. The proof must show the triangles are congruent first and only then use CPCTC.`,
      fix: r`Check each reason: is it Given, a definition, a theorem, or a statement already proved above it?`,
    },
    {
      mistake: r`Believing one pair of opposite sides congruent is enough to prove a parallelogram.`,
      why: r`An isosceles trapezoid has a pair of congruent sides (the legs) and is not a parallelogram. The one-pair test needs that pair to be parallel too.`,
      fix: r`For test 4, say "the same pair of sides is parallel and congruent."`,
    },
    {
      mistake: r`Citing SSA (or ASS) as a triangle congruence rule.`,
      why: r`Two sides and a non-included angle can make two different triangles.`,
      fix: r`Only SSS, SAS, ASA and AAS (and HL for right triangles) are allowed. Check the order of the parts.`,
    },
    {
      mistake: r`Forgetting the reflexive property when two triangles share a diagonal.`,
      why: r`The shared side is a pair of congruent sides, but it needs a reason.`,
      fix: r`Whenever two triangles share a side, write "reflexive property" for that pair.`,
    },
    {
      mistake: r`Mixing up alternate interior angles with corresponding angles.`,
      why: r`Alternate interior angles are on opposite sides of the transversal and between the parallel lines.`,
      fix: r`Trace a "Z" shape: the two angles inside the corners of the Z are alternate interior angles.`,
    },
    {
      mistake: r`Claiming opposite angles congruent is sufficient when only one pair is given.`,
      why: r`Both pairs of opposite angles must be congruent.`,
      fix: r`Count pairs: tests 2 and 3 each need two pairs.`,
    },
  ],
  practice: {
    templateIds: [
      "u5.parallelogram-proofs.conditions",
      "u5.parallelogram-proofs.algebra",
      "u5.parallelogram-proofs.special",
      "u5.triangle-congruence-proofs.theorem",
      "u5.triangle-congruence-proofs.proof-reasons",
      "u5.triangle-congruence-proofs.cpctc",
    ],
  },
  mastery: {
    templateIds: ["u5.parallelogram-proofs.conditions", "u5.parallelogram-proofs.algebra", "u5.triangle-congruence-proofs.theorem", "u5.triangle-congruence-proofs.cpctc"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade defines a parallelogram as a quadrilateral with both pairs of opposite sides parallel. Proofs are Statement/Reason tables: the Given first, the definition of parallelogram second, a star beside the Prove statement. Abbreviations: "alt. int. angles," "vertical angles," "reflexive," "ASA," "AAS," "CPCTC," "same-side int. angles thm," and "substitution/subtraction property." When a previous proof gives opposite sides congruent, citing "property of parallelogram" or the earlier proof is an acceptable shortcut.

Worksheet proofs include LMNO (Given $LMNO$ parallelogram, $LM \parallel NO$; prove $LM = NO$ and $LO = MN$) and MATH (diagonals through a point $X$). Other items ask "is SMTP a parallelogram?" for sets of given congruent sides, angles or diagonals, and "solve for $x$ and $y$ so the figure is a parallelogram," sometimes with a supplementary-angle equation and then substituting back. The homework key gives short answers such as "Yes, diagonals bisect" or "No" with a reason.`,
  supplemental: [
    {
      title: "Tests for rectangles, rhombi and squares",
      body: r`The same converse idea gives tests for special parallelograms. A parallelogram with **one right angle** is a rectangle; a parallelogram with **congruent diagonals** is a rectangle. A parallelogram with **two adjacent congruent sides** is a rhombus; a parallelogram with **perpendicular diagonals** is a rhombus; a parallelogram whose **diagonal bisects an angle** is a rhombus. A quadrilateral that is both a rectangle and a rhombus is a square.

For example, a parallelogram with diagonals $AC = 24$ and $BD = 18$ that are perpendicular must be a rhombus, but not a square, because $24 \ne 18$.`,
      reason: r`Mr. Gloade's materials prove only three parallelogram properties and list five parallelogram tests. Proofs for rectangle and rhombus diagonals and for kites and trapezoids are not covered, and the Test 5 Review asks to classify figures.`,
    },
    {
      title: "Triangle congruence and similarity review",
      body: r`The review packet (problems 5 to 10) uses triangle congruence and similarity, though they are not taught in a numbered Unit 5 lesson. Congruent triangles: SSS, SAS, ASA, AAS (and HL for right triangles). Similar triangles: AA, SAS$\sim$ (two sides in proportion with the included angle congruent), and SSS$\sim$. Corresponding sides of similar triangles are proportional: $\tfrac{a}{a'} = \tfrac{b}{b'} = \tfrac{c}{c'}$. Write the proportion in a consistent order (small over large for both, or the reverse).`,
      reason: r`The unit review packet expects these skills even though the unit lessons do not teach them directly.`,
    },
  ],
};
