import type { LessonContent } from "@/lib/content/types";
import { centroidPieces, coordPolygon, obtuseOrtho, r, table, triangleCenter } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d1-points-of-concurrency",
  objectives: [
    "I can name the four points of concurrency and the lines that create each one.",
    "I can say what is special about each point and whether it lies inside, on or outside an acute, right or obtuse triangle.",
    "I can use the centroid's 2:1 split to find missing parts of a median, including with algebra.",
    "I can use equal distances from the circumcenter (to vertices) and incenter (to sides) to find lengths and angles.",
  ],
  intuition: r`Every triangle hides four special points, and each one is the meeting place of three lines of the same kind. Three lines that pass through one point are called **concurrent**, and the shared point is a **point of concurrency**. Each center solves a real problem: the point equally far from all three corners, the point equally far from all three sides, the balance point, and the point where the three heights cross.`,
  vocabulary: [
    { term: "Concurrent lines", definition: r`Three or more lines that all pass through the same point.` },
    { term: "Perpendicular bisector", definition: r`A line that cuts a side in half and meets it at a right angle. It need not pass through a vertex.` },
    { term: "Angle bisector", definition: r`A ray from a vertex that splits that angle into two equal angles.` },
    { term: "Median", definition: r`A segment from a vertex to the midpoint of the opposite side.` },
    { term: "Altitude", definition: r`A segment from a vertex perpendicular to the line containing the opposite side. It can fall outside the triangle.` },
    { term: "Circumcenter", definition: r`Where the three perpendicular bisectors meet. It is equally far from the three vertices and is the center of the circle through them.` },
    { term: "Incenter", definition: r`Where the three angle bisectors meet. It is equally far from the three sides and is the center of the largest circle that fits inside.` },
    { term: "Centroid", definition: r`Where the three medians meet. It is the balance point (center of gravity) and splits each median 2:1.` },
    { term: "Orthocenter", definition: r`Where the three altitudes meet. It has no equal-distance property.` },
  ],
  formulaIds: ["u5.centroid-ratio", "u5.circumcenter-equidistant", "u5.incenter-equidistant", "u5.centroid-coordinates"],
  sections: [
    {
      id: "s1-concurrent",
      title: "Four centers, four kinds of line",
      body: r`A triangle has four classic centers. Each is built from a different family of lines, so the first job is to match the line to the center.

- Perpendicular bisectors meet at the **circumcenter**.
- Angle bisectors meet at the **incenter**.
- Medians meet at the **centroid**.
- Altitudes meet at the **orthocenter**.`,
      visual: { kind: "triangle-concurrency", props: { center: "all" }, caption: r`Drag the vertices and watch each center move. Notice which ones can leave the triangle.` },
      callout: { tone: "teacher", text: r`Mr. Gloade's notes use a four-row table for each center: Definition (special feature), How is it created, Location (acute, right, obtuse) and Purpose. Use those four headings when you study.` },
    },
    {
      id: "s2-circumcenter",
      title: "Circumcenter: equally far from the corners",
      body: r`Any point on the perpendicular bisector of a side is equally far from that side's two endpoints. Where two bisectors cross, that point is equally far from all three vertices, so $OA = OB = OC$.

That common distance is the radius of the **circumscribed circle**, the circle through all three vertices.`,
      visual: { kind: "diagram", diagram: triangleCenter("circumcenter", r`The circumcenter O is the center of the circle through A, B and C.`) },
      callout: { tone: "warning", text: r`The circumcenter is inside an acute triangle, **on** a right triangle (at the midpoint of the hypotenuse) and **outside** an obtuse triangle.` },
    },
    {
      id: "s3-incenter",
      title: "Incenter: equally far from the sides",
      body: r`Every point on an angle bisector is equally far from the two sides of that angle. Where the bisectors cross, the point is equally far from all three sides.

Distances to a side are measured at a right angle. That distance is the radius of the largest circle that fits inside, the **inscribed circle**. The incenter is always inside the triangle.`,
      visual: { kind: "diagram", diagram: triangleCenter("incenter", r`The three short segments from I to the sides are perpendicular and equal.`) },
    },
    {
      id: "s4-centroid",
      title: "Centroid: the 2:1 balance point",
      body: r`A median goes from a vertex to the midpoint of the opposite side. The three medians meet at the centroid $G$, and $G$ cuts every median so that the piece next to the vertex is **twice** as long as the piece next to the midpoint.

Label the short piece $x$ and the long piece $2x$. The whole median is $x + 2x = 3x$.`,
      visual: { kind: "diagram", diagram: centroidPieces() },
      callout: { tone: "tip", text: r`The long piece always touches the vertex. If you put $2x$ next to the midpoint, your answer will be backwards.` },
    },
    {
      id: "s5-orthocenter",
      title: "Orthocenter: where the heights cross",
      body: r`An altitude is a segment from a vertex that meets the opposite side's line at a right angle. The three altitudes meet at the orthocenter $H$, which has no equal-distance property (that is why the notes write "None" for its definition).

For an obtuse triangle the altitudes must be drawn to the **extended** sides, and they meet outside the triangle.`,
      visual: { kind: "diagram", diagram: obtuseOrtho() },
    },
    {
      id: "s6-location",
      title: "Inside, on or outside?",
      body: r`Where a center lands depends on the shape of the triangle. This chart is a favorite test question.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Center", "Acute", "Right", "Obtuse"],
          [
            ["Circumcenter", "Inside", "On (midpoint of hypotenuse)", "Outside"],
            ["Incenter", "Inside", "Inside", "Inside"],
            ["Centroid", "Inside", "Inside", "Inside"],
            ["Orthocenter", "Inside", "On (the right-angle vertex)", "Outside"],
          ],
        ),
      },
      callout: { tone: "note", text: r`On a coordinate grid, the centroid is the average of the vertices: $G = \left(\tfrac{x_1+x_2+x_3}{3}, \tfrac{y_1+y_2+y_3}{3}\right)$. This is supplemental, since the notes only say "average position."` },
    },
  ],
  examples: [
    {
      id: "e1-centroid-lengths",
      title: "Median pieces from one length",
      difficulty: 1,
      problem: r`The medians of $\triangle ABC$ meet at $G$. Median $AD$ has $AG = 14$. Find $GD$ and the whole median $AD$.`,
      steps: [
        { text: r`$G$ is the centroid, so it splits the median 2:1 with the long piece at the vertex. $AG$ is the long piece.`, math: r`AG = 2\cdot GD` },
        { text: r`Divide the long piece by 2 to get the short piece.`, math: r`GD = \tfrac{14}{2} = 7` },
        { text: r`Add the pieces for the whole median.`, math: r`AD = 14 + 7 = 21` },
      ],
      answer: r`$GD = 7$ and $AD = 21$.`,
    },
    {
      id: "e2-centroid-algebra",
      title: "Centroid with algebra",
      difficulty: 2,
      problem: r`In $\triangle ABC$ the centroid $G$ lies on median $BE$. $BG = 5x - 2$ and $GE = 2x + 1$. Find $BE$.`,
      steps: [
        { text: r`$BG$ is next to the vertex $B$, so it is the long piece: it is twice $GE$.`, math: r`5x - 2 = 2(2x + 1)` },
        { text: r`Distribute and solve for $x$.`, math: r`5x - 2 = 4x + 2 \;\Rightarrow\; x = 4` },
        { text: r`Substitute to find each piece.`, math: r`BG = 5(4) - 2 = 18,\qquad GE = 2(4) + 1 = 9` },
        { text: r`The question asks for the whole median, not $x$.`, math: r`BE = 18 + 9 = 27` },
      ],
      answer: r`$BE = 27$.`,
    },
    {
      id: "e3-circumcenter",
      title: "Circumcenter and equal distances",
      difficulty: 3,
      problem: r`$O$ is the circumcenter of $\triangle ABC$. $OA = 4x - 9$ and $OC = 2x + 11$. Find the radius of the circle through $A$, $B$ and $C$.`,
      steps: [
        { text: r`The circumcenter is equally far from all three vertices, so $OA = OC$.`, math: r`4x - 9 = 2x + 11` },
        { text: r`Solve.`, math: r`2x = 20 \;\Rightarrow\; x = 10` },
        { text: r`Substitute into either expression. Both must agree.`, math: r`OA = 4(10) - 9 = 31,\qquad OC = 2(10) + 11 = 31` },
        { text: r`The radius of the circumscribed circle is this common distance.`, math: r`R = 31` },
      ],
      answer: r`The radius is $31$ (so also $OB = 31$).`,
    },
    {
      id: "e4-incenter",
      title: "Incenter and a bisected angle",
      difficulty: 3,
      problem: r`$I$ is the incenter of $\triangle ABC$ and ray $AI$ bisects $\angle A$. The whole angle is $m\angle A = (6x - 4)^\circ$ and each half is $(2x + 10)^\circ$. Find $m\angle A$.`,
      steps: [
        { text: r`A bisector splits the angle into two equal halves, so the whole angle is twice a half.`, math: r`6x - 4 = 2(2x + 10)` },
        { text: r`Distribute and solve.`, math: r`6x - 4 = 4x + 20 \;\Rightarrow\; 2x = 24 \;\Rightarrow\; x = 12` },
        { text: r`Find the whole angle and check with the half.`, math: r`m\angle A = 6(12) - 4 = 68^\circ,\quad \text{half} = 2(12) + 10 = 34^\circ` },
      ],
      answer: r`$m\angle A = 68^\circ$.`,
    },
    {
      id: "e5-grid-centers",
      title: "All the centers of a right triangle on a grid",
      difficulty: 4,
      problem: r`A triangle has vertices $O(0,0)$, $P(8,0)$ and $Q(0,6)$. Find its circumcenter and circumradius, its orthocenter and its centroid.`,
      diagram: coordPolygon([{ l: "O", p: [0, 0] }, { l: "P", p: [8, 0] }, { l: "Q", p: [0, 6] }], [-2, 10], [-2, 8]),
      steps: [
        { text: r`The right angle is at the origin, because the legs lie along the axes. For a right triangle the circumcenter is the midpoint of the hypotenuse $PQ$.`, math: r`\left(\tfrac{8+0}{2},\ \tfrac{0+6}{2}\right) = (4, 3)` },
        { text: r`The circumradius is the distance from that midpoint to any vertex, for example to $O$.`, math: r`\sqrt{4^2 + 3^2} = 5` },
        { text: r`The altitudes from $P$ and $Q$ are the legs themselves, and they meet at the right-angle vertex.`, math: r`\text{orthocenter} = (0, 0)` },
        { text: r`The centroid is the average of the vertices.`, math: r`G = \left(\tfrac{0+8+0}{3},\ \tfrac{0+0+6}{3}\right) = \left(\tfrac83, 2\right)` },
      ],
      answer: r`Circumcenter $(4,3)$ with radius $5$; orthocenter $(0,0)$; centroid $\left(\tfrac83, 2\right)$.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-match",
      afterSection: "s1-concurrent",
      question: { templateId: "u5.concurrency-identify.match", difficulty: 1 },
    },
    {
      id: "c2-circ-right",
      afterSection: "s2-circumcenter",
      question: {
        prompt: r`Where is the circumcenter of a right triangle?`,
        answer: {
          kind: "choice",
          options: [
            { id: "a", label: r`At the midpoint of the hypotenuse` },
            { id: "b", label: r`Inside the triangle, at the average of the vertices`, misconception: "concurrency-confusion", feedback: r`That describes the centroid.` },
            { id: "c", label: r`Outside the triangle`, misconception: "concurrency-confusion", feedback: r`That happens for an obtuse triangle, not a right one.` },
            { id: "d", label: r`At the right-angle vertex`, misconception: "concurrency-confusion", feedback: r`That is the orthocenter of a right triangle.` },
          ],
          correct: "a",
        },
        answerDisplay: r`\text{midpoint of the hypotenuse}`,
        hints: [r`The circumcenter is equally far from all three vertices.`, r`Which point on a right triangle is equally far from both ends of the hypotenuse and from the right-angle vertex?`],
        solution: [
          { text: r`The hypotenuse of a right triangle is a diameter of its circumscribed circle, so the center is its midpoint.` },
          { text: r`That midpoint is the same distance from the two ends of the hypotenuse, and also from the right-angle vertex.` },
        ],
      },
    },
    {
      id: "c3-centroid",
      afterSection: "s4-centroid",
      question: {
        prompt: r`The medians of a triangle meet at $G$. Median $RS$ is $30$ cm long with $R$ a vertex. How far is the centroid from the vertex $R$?`,
        answer: { kind: "numeric", value: 20, display: r`20` },
        answerDisplay: r`20\text{ cm}`,
        hints: [r`The long piece touches the vertex.`, r`The whole median is $3x$, so the long piece is $\tfrac{2}{3}$ of it.`],
        solution: [
          { text: r`The vertex piece is $2x$ and the midpoint piece is $x$, so $3x = 30$ and $x = 10$.`, math: r`3x = 30 \Rightarrow x = 10` },
          { text: r`The distance from the vertex to $G$ is the long piece.`, math: r`2x = 20` },
        ],
        distractors: [
          { value: "10", misconception: "concurrency-confusion", feedback: r`That is the short piece, next to the midpoint.` },
          { value: "15", misconception: "concurrency-confusion", feedback: r`That splits the median in half. The centroid is not the midpoint of the median.` },
        ],
      },
    },
    { id: "c4-centroid-gen", afterSection: "s4-centroid", question: { templateId: "u5.concurrency-properties.centroid", difficulty: 2 } },
    { id: "c5-equidistant", afterSection: "s6-location", question: { templateId: "u5.concurrency-properties.equidistant", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Matching the wrong center to the wrong line (for example, calling the meeting point of the medians the circumcenter).`,
      why: r`Each center comes from a different kind of line, and the names do not hint at the lines.`,
      fix: r`Memorize the pairs: perpendicular bisectors give the circum**center** (circle around), angle bisectors give the **in**center (circle in), medians give the **centroid**, altitudes give the **ortho**center.`,
      id: "concurrency-confusion",
    },
    {
      mistake: r`Saying the circumcenter is always inside the triangle.`,
      why: r`Its position depends on the triangle. For a right triangle it sits on the hypotenuse, and for an obtuse triangle it is outside.`,
      fix: r`Sketch the shape first. Check the chart: only the incenter and centroid are always inside.`,
    },
    {
      mistake: r`Putting the long piece of the median next to the midpoint.`,
      why: r`The centroid is closer to the midpoint than to the vertex, so the vertex piece is the longer one.`,
      fix: r`Write $2x$ at the vertex and $x$ at the midpoint before you set up the equation.`,
    },
    {
      mistake: r`Drawing all altitudes inside the triangle, even for an obtuse triangle.`,
      why: r`An altitude must be perpendicular to the line containing the opposite side, which can be an extension of that side.`,
      fix: r`Extend the side with a dashed line, then drop the perpendicular to the extension.`,
    },
    {
      mistake: r`Assigning an equal-distance property to the centroid or orthocenter.`,
      why: r`Only the circumcenter (to vertices) and incenter (to sides) are equidistant from anything.`,
      fix: r`When a problem marks equal distances, ask: to vertices (circumcenter) or to sides (incenter)?`,
    },
  ],
  practice: {
    templateIds: [
      "u5.concurrency-identify.match",
      "u5.concurrency-identify.facts",
      "u5.concurrency-properties.centroid",
      "u5.concurrency-properties.centroid-coords",
      "u5.concurrency-properties.equidistant",
    ],
  },
  mastery: {
    templateIds: ["u5.concurrency-identify.facts", "u5.concurrency-properties.centroid", "u5.concurrency-properties.equidistant", "u5.concurrency-identify.match"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade's guided notes use a four-row table for each center: Definition (the special feature), How is it created, Location in acute, right and obtuse triangles, and Purpose. He writes "In-Center" with a hyphen and says "concurrent point" and "concurrent lines." Different colors mark perpendicular bisectors and angle bisectors, with tick marks for congruent segments and square corners for right angles.

For the centroid he labels the short piece $x$ and the long piece $2x$ and writes $x + 2x = $ the whole median. For the orthocenter the "Definition" row says **None**. Homework includes identifying the center from a marked diagram, centroid lengths (values 8 to 18), circumcenter and incenter equations, two word problems (equal walking distance to three playground pieces, and the center of gravity of an aircraft) and coordinate-grid centers.`,
  supplemental: [
    {
      title: "Centroid coordinates and centers on a grid",
      body: r`On a grid the centroid is the average of the vertices: $G = \left(\tfrac{x_1+x_2+x_3}{3}, \tfrac{y_1+y_2+y_3}{3}\right)$. For a right triangle the circumcenter is the midpoint of the hypotenuse and the orthocenter is the right-angle vertex, so those two need no algebra.

For other triangles the circumcenter is where two perpendicular bisectors cross: find each side's midpoint, use the negative-reciprocal slope, and solve the two line equations. The circumcenter, centroid and orthocenter always lie on one line (the Euler line), and the centroid sits between the other two with $OG : GH = 1 : 2$.`,
      reason: r`The notes say the centroid is the "average position" but only an outside worksheet uses coordinates, and the student asked for a method to find centers by algebra.`,
    },
  ],
  corrections: [
    {
      source: r`Day 1 Points of Concurrency Notes key.pdf, page 2 (Orthocenter "Purpose")`,
      issue: r`The purpose is written as "find the shortest distance from a triangle to the opposite side," which is not a property of the orthocenter.`,
      correction: r`The orthocenter is simply where the three altitudes meet. Each altitude's length is the distance from a vertex to the opposite side, but the point itself has no equidistance property.`,
    },
    {
      source: r`Day 1 Points of Concurrency Notes key.pdf, page 1 (circumcenter of a right triangle)`,
      issue: r`Says the circumcenter of a right triangle is "on" the triangle without saying where.`,
      correction: r`It is the midpoint of the hypotenuse, so the hypotenuse is a diameter of the circumscribed circle.`,
    },
    {
      source: r`Day 1 Practice2.pdf, questions 8 and 9`,
      issue: r`The wording "to inscribe a circle about a triangle" mixes inscribe with "about."`,
      correction: r`A circle is **inscribed in** a triangle (incenter) and **circumscribed about** a triangle (circumcenter).`,
    },
  ],
};
