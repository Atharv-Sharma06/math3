import type { LessonContent } from "@/lib/content/types";
import { coordPolygon, r, table } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d6-classifying-quadrilaterals",
  objectives: [
    "I can define parallelogram, rhombus, rectangle, square, kite, trapezoid and isosceles trapezoid.",
    "I can give the most precise name for a figure and list every name that fits it.",
    "I can classify a quadrilateral on a coordinate grid using slopes and the distance formula.",
    "I can use the family tree to decide Always, Sometimes or Never statements and to solve for variables.",
  ],
  intuition: r`Quadrilateral names are a family tree: each special shape is a quadrilateral with extra rules added. A square follows every rule of a rectangle and every rule of a rhombus, so it earns both names. To name a figure, collect the facts you are sure of (from marks or coordinates, never from how the picture looks) and give the name whose rules they satisfy.`,
  vocabulary: [
    { term: "Parallelogram", definition: r`A quadrilateral with two pairs of parallel sides.` },
    { term: "Rhombus", definition: r`A parallelogram with four congruent sides.` },
    { term: "Rectangle", definition: r`A parallelogram with four right angles.` },
    { term: "Square", definition: r`A quadrilateral with four congruent sides and four right angles (a rectangle and a rhombus at once).` },
    { term: "Kite", definition: r`A quadrilateral with two pairs of adjacent congruent sides and no opposite sides congruent (Mr. Gloade's definition).` },
    { term: "Trapezoid", definition: r`A quadrilateral with exactly one pair of parallel sides (Mr. Gloade's definition).` },
    { term: "Isosceles trapezoid", definition: r`A trapezoid whose non-parallel sides (legs) are congruent.` },
    { term: "Most precise name", definition: r`The single best, most specific name for a figure, such as "square" rather than "quadrilateral."` },
  ],
  formulaIds: ["u5.coordinate-tests", "u5.trapezoid-median", "u5.quad-angle-sum"],
  sections: [
    {
      id: "s1-definitions",
      title: "The seven shapes",
      body: r`Learn the definitions exactly. Each one is a short list of conditions.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Shape", "Definition"],
          [
            ["Parallelogram", "Two pairs of parallel sides"],
            ["Rhombus", "Parallelogram with 4 congruent sides"],
            ["Rectangle", "Parallelogram with 4 right angles"],
            ["Square", "4 congruent sides and 4 right angles"],
            ["Kite", "Two pairs of adjacent congruent sides; no opposite sides congruent"],
            ["Trapezoid", "Exactly one pair of parallel sides"],
            ["Isosceles trapezoid", "Trapezoid with congruent legs"],
          ],
        ),
      },
      callout: { tone: "note", text: r`This course uses the **exclusive** trapezoid definition ("exactly one pair"), so a parallelogram is not a trapezoid here. Many other books say "at least one pair"; the Common Core standards do not force one choice. Follow Mr. Gloade's convention on his tests.` },
    },
    {
      id: "s2-tree",
      title: "The family tree",
      body: r`Read the tree from the top down: every shape inherits the properties of the shapes above it.

- Quadrilateral splits into **trapezoid**, **kite** and **parallelogram**.
- Parallelogram splits into **rectangle** and **rhombus**.
- A **square** is both a rectangle and a rhombus.
- An isosceles trapezoid is a trapezoid.`,
      visual: { kind: "quadrilateral-classifier", caption: r`Drag the vertices. The classifier updates the names that fit.` },
    },
    {
      id: "s3-names",
      title: "Most precise name or all names",
      body: r`Two kinds of question appear. "Name the figure" wants the **single most precise** name. "List all possible names" wants every name that fits.

A figure with four congruent sides and four right angles is a square, and also a rectangle, a rhombus, a parallelogram and a quadrilateral. Follow the tree up from the most specific name.`,
    },
    {
      id: "s4-diagonals",
      title: "Diagonals chart: always, sometimes, never",
      body: r`Diagonals tell shapes apart. Study this chart, and notice the "sometimes" entries come from a special case, usually a square.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Shape", "Congruent", "Perpendicular", "Bisect each other", "Bisect the angles"],
          [
            ["Parallelogram", "Sometimes", "Sometimes", "Always", "Sometimes"],
            ["Rectangle", "Always", "Sometimes", "Always", "Sometimes"],
            ["Rhombus", "Sometimes", "Always", "Always", "Always"],
            ["Square", "Always", "Always", "Always", "Always"],
            ["Kite", "Sometimes", "Always", "Never", "Never"],
            ["Trapezoid", "Sometimes", "Sometimes", "Never", "Never"],
            ["Isosceles trapezoid", "Always", "Sometimes", "Never", "Never"],
          ],
          "Sometimes means: only for a special case (a rhombus has congruent diagonals only when it is a square). Bisect the angles means both diagonals each bisect the two angles at their ends. A kite has one diagonal that does this, so its entry is Never.",
        ),
      },
      callout: { tone: "warning", text: r`This chart corrects three entries on the Day 6 summary sheet. See the corrections section.` },
    },
    {
      id: "s5-coordinates",
      title: "Classifying on a coordinate grid",
      body: r`On a grid, use numbers rather than the picture.

1. Compute slopes of **all four sides**: equal slopes mean parallel, slopes with product $-1$ mean perpendicular.
2. Compute the four side lengths with the distance formula.
3. Compute the diagonals if needed.

Then match the results to a definition.`,
      visual: { kind: "diagram", diagram: coordPolygon([{ l: "A", p: [0, 0] }, { l: "B", p: [3, 4] }, { l: "C", p: [8, 4] }, { l: "D", p: [5, 0] }], [-1, 9], [-1, 6], r`$ABCD$ with $A(0,0)$, $B(3,4)$, $C(8,4)$, $D(5,0)$.`) },
    },
    {
      id: "s6-algebra",
      title: "Solving for variables in special quadrilaterals",
      body: r`Once you know the type, its properties give equations. Rhombus and square: all sides are equal. Rectangle: diagonals are equal. Parallelogram: opposite sides equal, consecutive angles supplementary, diagonals bisect each other. Solve for $x$, then **substitute** to get the measure asked for.`,
    },
  ],
  examples: [
    {
      id: "e1-name",
      title: "Most precise name and all names",
      difficulty: 1,
      problem: r`A quadrilateral has four congruent sides, and its angles are not right angles. Give its most precise name and list all names that fit.`,
      steps: [
        { text: r`Four congruent sides forces opposite sides to be parallel, so it is a parallelogram.` },
        { text: r`A parallelogram with four congruent sides is a rhombus. The angles are not right angles, so it is not a square.` },
        { text: r`Most precise name: rhombus. All names go up the tree.`, math: r`\text{rhombus},\ \text{parallelogram},\ \text{quadrilateral}` },
      ],
      answer: r`Most precise: rhombus. All names: rhombus, parallelogram, quadrilateral.`,
    },
    {
      id: "e2-square-names",
      title: "All names of a square",
      difficulty: 2,
      problem: r`List every name that fits a square, using this course's definitions.`,
      steps: [
        { text: r`A square has two pairs of parallel sides, so it is a parallelogram and a quadrilateral.` },
        { text: r`It has four right angles: a rectangle. It has four congruent sides: a rhombus.` },
        { text: r`It is not a kite (a kite cannot have opposite sides congruent) and not a trapezoid (exactly one pair of parallel sides).` },
        { text: r`So the names are:`, math: r`\text{square, rectangle, rhombus, parallelogram, quadrilateral}` },
      ],
      answer: r`Square, rectangle, rhombus, parallelogram, quadrilateral.`,
    },
    {
      id: "e3-algebra",
      title: "Rhombus with algebraic sides",
      difficulty: 2,
      problem: r`In rhombus $ABCD$, $AB = 3x + 4$ and $BC = 5x - 10$. Find the side length.`,
      steps: [
        { text: r`All four sides of a rhombus are congruent, so adjacent sides are equal.`, math: r`3x + 4 = 5x - 10` },
        { text: r`Solve for $x$.`, math: r`14 = 2x \;\Rightarrow\; x = 7` },
        { text: r`Substitute to get the length (the question asks for the side, not $x$).`, math: r`AB = 3(7) + 4 = 25,\qquad BC = 5(7) - 10 = 25` },
      ],
      answer: r`Each side is $25$.`,
    },
    {
      id: "e4-coord-rhombus",
      title: "Classifying a quadrilateral on a grid",
      difficulty: 3,
      problem: r`Classify the quadrilateral with vertices $A(0,0)$, $B(3,4)$, $C(8,4)$ and $D(5,0)$.`,
      diagram: coordPolygon([{ l: "A", p: [0, 0] }, { l: "B", p: [3, 4] }, { l: "C", p: [8, 4] }, { l: "D", p: [5, 0] }], [-1, 9], [-1, 6]),
      steps: [
        { text: r`Slopes of all four sides.`, math: r`m_{AB} = \tfrac{4}{3},\ m_{BC} = 0,\ m_{CD} = \tfrac{0 - 4}{5 - 8} = \tfrac43,\ m_{DA} = 0` },
        { text: r`Both pairs of opposite sides are parallel, so $ABCD$ is a parallelogram.` },
        { text: r`Side lengths with the distance formula.`, math: r`AB = \sqrt{3^2 + 4^2} = 5,\ BC = 5,\ CD = \sqrt{(-3)^2 + (-4)^2} = 5,\ DA = 5` },
        { text: r`Four congruent sides make it a rhombus. Is it a square? $m_{AB}\cdot m_{BC} = \tfrac43\cdot 0 = 0 \ne -1$, so the angles are not right angles.` },
        { text: r`Check with the diagonals: $AC$ has slope $\tfrac12$ and $BD$ has slope $-2$. The product is $-1$, so they are perpendicular, as a rhombus requires.` },
      ],
      answer: r`A rhombus (not a square).`,
    },
    {
      id: "e5-isosceles-trapezoid",
      title: "Trapezoid or isosceles trapezoid?",
      difficulty: 3,
      problem: r`Classify the quadrilateral with vertices $P(0,0)$, $Q(6,0)$, $R(5,3)$ and $S(1,3)$.`,
      diagram: coordPolygon([{ l: "P", p: [0, 0] }, { l: "Q", p: [6, 0] }, { l: "R", p: [5, 3] }, { l: "S", p: [1, 3] }], [-1, 7], [-1, 4]),
      steps: [
        { text: r`Test both pairs of opposite sides. $PQ$ and $SR$ are both horizontal (slope $0$).`, math: r`m_{PQ} = 0,\quad m_{SR} = 0` },
        { text: r`The other pair is not parallel.`, math: r`m_{QR} = \tfrac{3 - 0}{5 - 6} = -3,\quad m_{SP} = \tfrac{3 - 0}{1 - 0} = 3` },
        { text: r`Exactly one pair of parallel sides: a trapezoid. Compare the legs.`, math: r`QR = \sqrt{(-1)^2 + 3^2} = \sqrt{10},\quad SP = \sqrt{1^2 + 3^2} = \sqrt{10}` },
        { text: r`The legs are congruent, so it is an isosceles trapezoid. (The diagonals agree: $PR = QS = \sqrt{34}$.)` },
      ],
      answer: r`An isosceles trapezoid.`,
    },
    {
      id: "e6-reasoning",
      title: "Naming from diagonal facts",
      difficulty: 4,
      problem: r`The diagonals of a quadrilateral bisect each other and are perpendicular. What is the most precise name? Is it always a square?`,
      steps: [
        { text: r`Diagonals that bisect each other make the quadrilateral a parallelogram (a test from Day 8).` },
        { text: r`In a parallelogram, perpendicular diagonals mean the parallelogram is a rhombus.` },
        { text: r`It need not be a square. A square needs congruent diagonals too (or right angles). A rhombus that is not a square has perpendicular diagonals of different lengths.` },
      ],
      answer: r`A rhombus. It is a square only if the diagonals are also congruent.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-always",
      afterSection: "s2-tree",
      question: {
        prompt: r`Which statement is **always** true?`,
        answer: {
          kind: "choice",
          options: [
            { id: "a", label: r`Every square is a rhombus.` },
            { id: "b", label: r`Every rhombus is a square.`, misconception: "concept-misread", feedback: r`A rhombus has four congruent sides but its angles need not be right angles.` },
            { id: "c", label: r`Every rectangle is a rhombus.`, misconception: "concept-misread", feedback: r`A rectangle need not have four congruent sides.` },
            { id: "d", label: r`Every parallelogram is a rectangle.`, misconception: "concept-misread", feedback: r`A parallelogram need not have right angles.` },
          ],
          correct: "a",
        },
        answerDisplay: r`\text{Every square is a rhombus.}`,
        hints: [r`Follow the tree: arrows point from specific shapes to general ones.`, r`A square has four congruent sides and four right angles.`],
        solution: [
          { text: r`A square has four congruent sides, so it satisfies the definition of a rhombus.` },
          { text: r`The other statements go the wrong way up the tree.` },
        ],
      },
    },
    { id: "c2-names", afterSection: "s3-names", question: { templateId: "u5.classify-quadrilaterals.name", difficulty: 2 } },
    {
      id: "c3-rectangle",
      afterSection: "s6-algebra",
      question: {
        prompt: r`In rectangle $ABCD$ the diagonals are $AC = 5x - 3$ and $BD = 3x + 13$. Find the length of a diagonal.`,
        answer: { kind: "numeric", value: 37, display: r`37` },
        answerDisplay: r`37`,
        hints: [r`The diagonals of a rectangle are congruent.`, r`Solve $5x - 3 = 3x + 13$, then substitute.`],
        solution: [
          { text: r`Congruent diagonals.`, math: r`5x - 3 = 3x + 13 \Rightarrow x = 8` },
          { text: r`Substitute.`, math: r`AC = 5(8) - 3 = 37` },
        ],
        distractors: [{ value: "8", misconception: "concept-misread", feedback: r`That is $x$. The question asks for the length.` }],
      },
    },
    { id: "c4-asn", afterSection: "s4-diagonals", question: { templateId: "u5.classify-quadrilaterals.always-sometimes-never", difficulty: 2 } },
    { id: "c5-all", afterSection: "s5-coordinates", question: { templateId: "u5.classify-quadrilaterals.all-names", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Judging the shape by how the picture looks.`,
      why: r`A drawing can be slightly off. Only marks, given measures or coordinates count.`,
      fix: r`Name only what the tick marks, arrows, right-angle boxes or numbers prove.`,
      id: "concept-misread",
    },
    {
      mistake: r`Saying a square is not a rectangle or not a rhombus.`,
      why: r`A square satisfies every condition of both definitions.`,
      fix: r`Use the inclusive family tree: a square is a rectangle, a rhombus and a parallelogram.`,
    },
    {
      mistake: r`Calling any quadrilateral with four equal sides a square.`,
      why: r`Four equal sides only prove a rhombus. A square also needs right angles.`,
      fix: r`Check a right angle (slopes with product $-1$) before saying "square."`,
    },
    {
      mistake: r`Calling a quadrilateral with perpendicular diagonals a rhombus.`,
      why: r`A kite also has perpendicular diagonals. The diagonals must also bisect each other for a rhombus.`,
      fix: r`Ask: do the diagonals bisect each other? If yes, it is a parallelogram.`,
    },
    {
      mistake: r`Testing only one pair of opposite sides on the coordinate plane.`,
      why: r`One parallel pair gives a trapezoid, two pairs give a parallelogram.`,
      fix: r`Compute all four slopes and, when needed, all four lengths.`,
    },
    {
      mistake: r`Giving only the most precise name when asked for all names, or the reverse.`,
      why: r`The two question types ask for different things.`,
      fix: r`Underline "most precise" or "all possible names" before you answer.`,
    },
  ],
  practice: {
    templateIds: [
      "u5.classify-quadrilaterals.name",
      "u5.classify-quadrilaterals.all-names",
      "u5.classify-quadrilaterals.always-sometimes-never",
      "f.pythagorean.distance",
    ],
  },
  mastery: {
    templateIds: ["u5.classify-quadrilaterals.name", "u5.classify-quadrilaterals.all-names", "u5.classify-quadrilaterals.always-sometimes-never"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`The slides use the **exclusive** trapezoid definition (exactly one pair of parallel sides), so a rectangle or rhombus is never listed as a trapezoid. The kite definition requires no opposite sides congruent, so a rhombus is not a kite in this course. Classification is split into "most precise name" (a single best name) and "all possible names" (a list such as quadrilateral, parallelogram, rhombus). A relationship diagram runs Quadrilateral to Trapezoid, Kite and Parallelogram, then Rectangle and Rhombus, then Square.

The summary sheet has an Always/Sometimes/Never chart for diagonals (congruent, perpendicular, bisect each other, bisect angles). Coordinate problems use small integer vertices, including axis-aligned rectangles. Algebra problems ask for $x$ and $y$ in a rhombus, parallelogram or square and then side lengths. The test review asks you to name eight figures and list all names for three of them.`,
  corrections: [
    {
      source: r`Day 6 Summary_Sheet_2007.pdf, page 2 (diagonals chart, trapezoids)`,
      issue: r`Lists trapezoid and isosceles trapezoid diagonals as "Never" perpendicular. That is too strong: some trapezoids have perpendicular diagonals.`,
      correction: r`Use "Sometimes" for perpendicular diagonals in a trapezoid and in an isosceles trapezoid, as this lesson's chart does.`,
    },
    {
      source: r`Day 6 Summary_Sheet_2007.pdf, page 2 (diagonals chart, kite row)`,
      issue: r`Lists kite diagonals as "Never" congruent. A kite can have congruent diagonals.`,
      correction: r`Use "Sometimes." A kite's diagonals are perpendicular and one is bisected, but their lengths are independent.`,
    },
    {
      source: r`Day 6 Summary_Sheet_2007.pdf, pages 1-2 (property comparison table)`,
      issue: r`Says "Rhombus: diagonals NOT congruent," "Rectangle: diagonals perpendicular No," "Rectangle equilateral No" and "Rhombus equiangular No," which conflict with the Always/Sometimes/Never chart and with a square being both.`,
      correction: r`These are "Sometimes (when it is a square)": a rhombus has congruent diagonals only if it is a square, and a rectangle has perpendicular diagonals only if it is a square.`,
    },
    {
      source: r`Day 5 Classifying Quadrilaterals Notes.ppt versus Test 5 Review answers 39-41`,
      issue: r`Trapezoid is defined with "exactly one pair" of parallel sides, which makes a parallelogram not a trapezoid. The summary diagram does not state this choice, and many other courses use "at least one pair."`,
      correction: r`Keep the exclusive definition for Unit 5 questions, and know that other books differ. This app states the course convention wherever it matters.`,
    },
  ],
};
