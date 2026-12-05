import type { LessonContent } from "@/lib/content/types";
import { chordsInside, r, secantsOutside, table, tangentChord, twoTangents } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d3-angles-and-arcs",
  objectives: [
    "I can find the angle formed by two chords inside a circle using half the sum of the intercepted arcs.",
    "I can find an angle formed outside the circle by two secants, a tangent and a secant, or two tangents using half of far minus near.",
    "I can find a tangent-chord angle as half of its intercepted arc.",
    "I can choose the right theorem by locating the vertex, and solve for x when arcs are expressions.",
  ],
  intuition: r`Where an angle's corner sits decides which formula to use. A corner inside the circle sees two arcs at once (its own and the one across from it), so the angle is their average. A corner outside the circle sees a big arc and a small arc, and the angle measures how much bigger the big one is, so you subtract and halve. A corner on the circle sees just one arc, and gets half.`,
  vocabulary: [
    { term: "Intercepted arc", definition: r`The arc that lies between the two sides of an angle, cut off by those sides.` },
    { term: "Vertical angles", definition: r`The opposite angles formed when two lines cross. They are equal, and in a circle they intercept a second arc.` },
    { term: "Far and near arcs", definition: r`For an angle with its vertex outside the circle: the far arc is the intercepted arc farther from the vertex, the near arc is the closer one.` },
    { term: "Secant-secant angle", definition: r`The angle where two secants meet outside the circle.` },
    { term: "Tangent-secant angle", definition: r`The angle where a tangent and a secant meet outside the circle.` },
    { term: "Tangent-chord angle", definition: r`The angle at the point of tangency between the tangent line and a chord.` },
  ],
  formulaIds: ["u5.chord-chord-angle", "u5.outside-angle", "u5.tangent-chord-angle", "u5.tangent-tangent-angle", "u5.inscribed-angle", "u5.arc-addition"],
  sections: [
    {
      id: "s1-vertex",
      title: "Step one: where is the vertex?",
      body: r`Every angle-and-arc problem starts by locating the vertex. Inside the circle, on the circle, or outside the circle tells you the formula.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Vertex", "Made by", "Formula"],
          [
            ["Center", "Two radii", "angle = arc"],
            ["On the circle", "Two chords, or a tangent and a chord", "angle = ½ arc"],
            ["Inside the circle", "Two chords", "angle = ½ (arc + arc)"],
            ["Outside the circle", "Two secants, tangent and secant, two tangents", "angle = ½ (far - near)"],
          ],
        ),
      },
      callout: { tone: "teacher", text: r`Mr. Gloade names the case first ("2 chords", "2 secants", "tangent-secant theorem") and only then writes the formula, with major arcs in blue and minor arcs in green.` },
    },
    {
      id: "s2-chords",
      title: "Two chords: add the arcs",
      body: r`When two chords cross inside a circle, the angle $\angle AEB$ and its vertical angle $\angle CED$ each cut off an arc. The angle is half the **sum** of those two arcs.

$$m\angle AEB = \tfrac12\left(m\widehat{AB} + m\widehat{CD}\right)$$`,
      visual: { kind: "circle-theorems", props: { theorem: "chords-inside" }, caption: r`Drag a point and watch how the angle follows the average of the two arcs.` },
    },
    {
      id: "s2b-chords-figure",
      title: "Reading a chord-chord figure",
      body: r`In this figure the arcs are $80^\circ$ and $110^\circ$. The angle at $E$ is $\tfrac12(80 + 110) = 95^\circ$.

Be careful to choose the arc of the angle **and** the arc of its vertical angle, not two neighboring arcs.`,
      visual: { kind: "diagram", diagram: chordsInside(80, 110) },
    },
    {
      id: "s3-outside",
      title: "Outside the circle: far minus near",
      body: r`When the vertex is outside, the two sides of the angle cut off a far arc and a near arc. The angle is half of the **difference**.

$$m\angle P = \tfrac12\left(m\widehat{\text{far}} - m\widehat{\text{near}}\right)$$

This one formula covers two secants, a tangent and a secant, and two tangents. For two tangents the far arc is the major arc and the near arc is the minor arc. Example: two secants with far arc $140^\circ$ and near arc $40^\circ$ give $\tfrac12(140 - 40) = 50^\circ$.`,
      visual: { kind: "circle-theorems", props: { theorem: "secants-outside" } },
      callout: { tone: "warning", text: r`For two secants or a tangent and a secant, both arcs are often smaller than $180^\circ$. The notes say "major minus minor", but the safe rule is **far minus near**. See the correction below.` },
    },
    {
      id: "s4-tangent-chord",
      title: "Tangent-chord: half the arc it cuts off",
      body: r`If the vertex is the point where a tangent touches the circle and one side is a chord, the angle behaves like an inscribed angle: **half its intercepted arc**.

The angle on the other side of the chord uses the rest of the circle, $360^\circ - \text{arc}$, and the two angles together make $180^\circ$.`,
      visual: { kind: "diagram", diagram: tangentChord(118), caption: r`The angle on the right, between the chord and the right-hand tangent ray, uses $\tfrac12(118) = 59^\circ$; the angle on the left uses $\tfrac12(242) = 121^\circ$.` },
    },
    {
      id: "s5-two-step",
      title: "Two-step problems and algebra",
      body: r`Many problems give an inscribed angle first and ask for an outside angle. Find the arc from the inscribed angle (double it), then use the outside formula.

When arcs are expressions, put every arc inside parentheses before halving. Isolate an unknown arc first when you can: from $35 = \tfrac12(160 - n)$ you get $70 = 160 - n$.`,
      visual: { kind: "diagram", diagram: twoTangents(142), caption: r`An inscribed angle of $71^\circ$ on the major arc means the minor arc is $142^\circ$, so the angle at $P$ is $\tfrac12(218 - 142) = 38^\circ$.` },
      callout: { tone: "tip", text: r`Parallel chords cut off equal arcs between them. When a problem draws parallel chords, write down that equality before anything else.` },
    },
  ],
  examples: [
    {
      id: "e1-two-chords",
      title: "Two chords",
      difficulty: 1,
      problem: r`Two chords intersect inside a circle. The angle and its vertical angle intercept arcs of $65^\circ$ and $75^\circ$. Find the angle.`,
      diagram: chordsInside(65, 75),
      steps: [
        { text: r`The vertex is inside the circle, so we add the arcs and halve.`, math: r`m\angle = \tfrac12\left(65^\circ + 75^\circ\right)` },
        { text: r`Add, then halve.`, math: r`\tfrac12(140^\circ) = 70^\circ` },
      ],
      answer: r`$70^\circ$.`,
    },
    {
      id: "e2-secants",
      title: "Two secants",
      difficulty: 2,
      problem: r`Two secants meet at $P$ outside a circle. They intercept a far arc of $128^\circ$ and a near arc of $46^\circ$. Find $m\angle P$.`,
      diagram: secantsOutside(23, 116),
      steps: [
        { text: r`The vertex is outside, so use far minus near, then halve.`, math: r`m\angle P = \tfrac12\left(128^\circ - 46^\circ\right)` },
        { text: r`Subtract inside the parentheses first.`, math: r`\tfrac12(82^\circ) = 41^\circ` },
      ],
      answer: r`$m\angle P = 41^\circ$.`,
    },
    {
      id: "e3-tangent-chord",
      title: "Tangent and chord at the touching point",
      difficulty: 2,
      problem: r`A chord $AB$ and a tangent at $A$ cut off an arc $\widehat{AB} = 118^\circ$. Find the two angles the chord makes with the tangent line.`,
      diagram: tangentChord(118),
      steps: [
        { text: r`The vertex $A$ is on the circle, so each angle is half of its own intercepted arc. The first angle uses the $118^\circ$ arc.`, math: r`\tfrac12(118^\circ) = 59^\circ` },
        { text: r`The other angle uses the rest of the circle.`, math: r`360^\circ - 118^\circ = 242^\circ,\quad \tfrac12(242^\circ) = 121^\circ` },
        { text: r`The two angles lie along a straight line, so they should add to $180^\circ$.`, math: r`59^\circ + 121^\circ = 180^\circ\ \checkmark` },
      ],
      answer: r`$59^\circ$ and $121^\circ$.`,
    },
    {
      id: "e4-unknown-arc",
      title: "Tangent-secant with an unknown arc",
      difficulty: 3,
      problem: r`A tangent and a secant meet at $P$ and $m\angle P = 28^\circ$. The far arc is $150^\circ$ and the near arc is $n$. Find $n$, then find the inscribed angle that intercepts the near arc.`,
      steps: [
        { text: r`Use the outside formula and isolate the unknown arc first.`, math: r`28 = \tfrac12(150 - n)` },
        { text: r`Multiply both sides by 2.`, math: r`56 = 150 - n` },
        { text: r`Solve for $n$.`, math: r`n = 150 - 56 = 94` },
        { text: r`An inscribed angle on that arc is half of it.`, math: r`\tfrac12(94^\circ) = 47^\circ` },
      ],
      answer: r`$n = 94^\circ$ and the inscribed angle is $47^\circ$.`,
    },
    {
      id: "e5-algebraic-chords",
      title: "Chords with algebraic arcs",
      difficulty: 4,
      problem: r`Two chords cross inside a circle. The angle intercepts an arc $(3x + 10)^\circ$ and its vertical angle intercepts $(5x - 2)^\circ$. The angle measures $52^\circ$. Find $x$ and both arcs.`,
      steps: [
        { text: r`Inside the circle: add the arcs and halve. Keep each arc in parentheses.`, math: r`52 = \tfrac12\left[(3x + 10) + (5x - 2)\right]` },
        { text: r`Combine like terms inside the brackets, then multiply both sides by 2.`, math: r`52 = \tfrac12(8x + 8) \;\Rightarrow\; 104 = 8x + 8` },
        { text: r`Solve for $x$.`, math: r`96 = 8x \;\Rightarrow\; x = 12` },
        { text: r`Find each arc and check that half of their sum is $52^\circ$.`, math: r`3(12) + 10 = 46^\circ,\quad 5(12) - 2 = 58^\circ,\quad \tfrac12(46 + 58) = 52^\circ\ \checkmark` },
      ],
      answer: r`$x = 12$, with arcs $46^\circ$ and $58^\circ$.`,
    },
    {
      id: "e6-two-step",
      title: "Inscribed angle first, then the tangent angle",
      difficulty: 4,
      problem: r`Tangents from $P$ touch a circle at $A$ and $B$. A point $C$ on the major arc makes an inscribed angle $m\angle ACB = 71^\circ$. Find $m\angle P$.`,
      steps: [
        { text: r`$\angle ACB$ is inscribed, so it intercepts the minor arc $\widehat{AB}$ and is half of it. Double it.`, math: r`m\widehat{AB} = 2(71^\circ) = 142^\circ` },
        { text: r`The major arc is the rest of the circle.`, math: r`360^\circ - 142^\circ = 218^\circ` },
        { text: r`Now the vertex $P$ is outside: far (major) minus near (minor), halved.`, math: r`m\angle P = \tfrac12(218^\circ - 142^\circ) = 38^\circ` },
        { text: r`Check: $180^\circ - 142^\circ = 38^\circ$.` },
      ],
      answer: r`$m\angle P = 38^\circ$.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-chords",
      afterSection: "s2b-chords-figure",
      question: {
        prompt: r`Two chords cross inside a circle. The angle and its vertical angle intercept arcs of $84^\circ$ and $116^\circ$. Find the angle.`,
        answer: { kind: "numeric", value: 100, display: r`100` },
        answerDisplay: r`100^\circ`,
        hints: [r`The vertex is inside the circle.`, r`Add the two arcs, then halve.`],
        solution: [{ text: r`Half of the sum.`, math: r`\tfrac12(84 + 116) = \tfrac12(200) = 100` }],
        distractors: [
          { value: "16", misconception: "angle-relationships", feedback: r`That is half the difference. Inside the circle you add.` },
          { value: "200", misconception: "angle-relationships", feedback: r`You added but forgot to halve.` },
        ],
      },
    },
    {
      id: "c2-tangent-secant",
      afterSection: "s3-outside",
      question: {
        prompt: r`A tangent and a secant meet at $P$ outside a circle. The far arc is $170^\circ$ and the near arc is $50^\circ$. Find $m\angle P$.`,
        answer: { kind: "numeric", value: 60, display: r`60` },
        answerDisplay: r`60^\circ`,
        hints: [r`The vertex is outside the circle.`, r`Subtract near from far, then halve.`],
        solution: [{ text: r`Half the difference.`, math: r`\tfrac12(170 - 50) = 60` }],
        distractors: [
          { value: "110", misconception: "angle-relationships", feedback: r`That is half the sum, the inside-the-circle rule.` },
          { value: "120", misconception: "angle-relationships", feedback: r`You subtracted but did not halve.` },
        ],
      },
    },
    { id: "c3-from-arcs", afterSection: "s3-outside", question: { templateId: "u5.angles-in-circles.from-arcs", difficulty: 2 } },
    { id: "c4-choose", afterSection: "s1-vertex", question: { templateId: "u5.angles-in-circles.choose-theorem", difficulty: 1 } },
    { id: "c5-algebra", afterSection: "s5-two-step", question: { templateId: "u5.angles-in-circles.algebra", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Subtracting the arcs for the inside (chord-chord) case, or adding them for the outside case.`,
      why: r`Inside the circle both arcs "count" toward the angle, so the angle averages them. Outside, the angle measures how much the far arc exceeds the near arc.`,
      fix: r`Locate the vertex first: inside means add, outside means subtract.`,
      id: "angle-relationships",
    },
    {
      mistake: r`Using $360^\circ$ as the major arc, or the arc on the wrong side, for the tangent-tangent angle.`,
      why: r`The arcs must be those between the two points of tangency.`,
      fix: r`Mark the two touching points and label both arcs between them. They add to $360^\circ$.`,
      id: "angle-relationships",
    },
    {
      mistake: r`Forgetting to halve, or halving only one of the two arcs.`,
      why: r`The $\tfrac12$ applies to the whole sum or difference.`,
      fix: r`Write $\tfrac12(\ \ )$ with the arcs inside parentheses before you compute anything.`,
    },
    {
      mistake: r`Mixing up which arc goes with the vertical angle in chord-chord problems.`,
      why: r`The second arc is the one cut off by the vertical angle, directly across from the first.`,
      fix: r`Extend the chords through $E$ with your eyes: the arcs you want are the two between the ends of the same crossing pair of rays, directly opposite each other.`,
    },
    {
      mistake: r`Dropping parentheses with algebraic arcs, for example halving only $3x$ in $\tfrac12(3x + 10)$.`,
      why: r`Half of a sum is half of each term.`,
      fix: r`Combine the arcs inside the parentheses first, then multiply by 2 to clear the fraction.`,
    },
    {
      mistake: r`Treating a line as tangent because it looks tangent.`,
      why: r`Tangent rules only apply if the line is stated or marked tangent. (Mr. Gloade's worksheets say when to assume it.)`,
      fix: r`Check the problem statement before using a tangent formula.`,
    },
  ],
  practice: {
    templateIds: [
      "u5.angles-in-circles.from-arcs",
      "u5.angles-in-circles.algebra",
      "u5.angles-in-circles.choose-theorem",
      "u5.central-inscribed-angles.basic",
      "u5.central-inscribed-angles.cyclic",
      "u5.arcs-chords.arc-addition",
      "u5.tangent-properties.two-tangents",
    ],
  },
  mastery: {
    templateIds: ["u5.angles-in-circles.from-arcs", "u5.angles-in-circles.algebra", "u5.angles-in-circles.choose-theorem", "u5.tangent-properties.two-tangents"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`This lesson is headed "Angles of the Power Theorem" in the notes. Mr. Gloade names the case first (2 chords, 2 secants, tangent-secant theorem), then writes the formula with major arcs in blue and minor arcs in green. For tangent-chord problems he writes "inscribed angle: $m\angle = \tfrac12$ arc" and then $360 -$ arc for the other arc. He isolates the unknown arc first (for example $70 = 160 - n$ gives $n = 90$) before computing the asked angle.

Nine worked examples cover tangent-secant, parallel chords, two chords and two secants, plus algebraic arcs such as $(3x + 3)$ and $(10x - 14)$ and $(4x - 5)$ with $50$. Homework is shared with Day 2 ("Day 2-3 Arc and Angle Homework 2"), with values in the $34$ to $306$ range, including a reflex arc found as $360$ minus the other arcs.`,
  corrections: [
    {
      source: r`Day 3 notes (key and slides), "major minus minor" wording for outside angles`,
      issue: r`The outside-angle rule is written as major minus minor, but for two secants or a tangent and a secant the intercepted arcs are usually both minor.`,
      correction: r`Use $\tfrac12(\text{far arc} - \text{near arc})$. The major-minus-minor wording is exactly right only for two tangents.`,
    },
    {
      source: r`Day 3 Angles and Arcs.ppt, inscribed and circumscribed polygon slide`,
      issue: r`The sentence "If a circle is drawn around a polygon, it is circumscribed about the circle" swaps the roles.`,
      correction: r`The circle is circumscribed about the polygon; equivalently the polygon is inscribed in the circle.`,
    },
  ],
};
