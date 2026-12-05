import type { LessonContent } from "@/lib/content/types";
import { centralInscribed, circleParts, r, semicircle, table, twoTangents } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d2-angles-in-circles",
  objectives: [
    "I can name the parts of a circle: chord, secant, tangent, minor arc, major arc and semicircle.",
    "I can find an arc from a central angle (equal) and from an inscribed angle (double).",
    "I can find a tangent-tangent (circumscribed) angle using half of major minus minor.",
    "I can combine central and inscribed angle facts and solve when arcs and angles are algebraic expressions.",
  ],
  intuition: r`An angle in a circle is a measuring device for an arc. If the angle sits at the center, it reads the arc exactly. If its vertex sits on the circle instead, it reads only half of that arc, no matter where on the circle the vertex is. Angles formed by tangents work the same way: they compare how far apart the touching points are.`,
  vocabulary: [
    { term: "Chord", definition: r`A segment whose endpoints are both on the circle. A diameter is the longest chord.` },
    { term: "Secant", definition: r`A line that passes through a circle, meeting it in two points.` },
    { term: "Tangent", definition: r`A line that touches the circle in exactly one point.` },
    { term: "Minor arc", definition: r`An arc less than $180^\circ$, named with two letters such as $\widehat{KL}$.` },
    { term: "Major arc", definition: r`An arc greater than $180^\circ$, named with three letters such as $\widehat{LMO}$.` },
    { term: "Semicircle", definition: r`An arc of exactly $180^\circ$, cut off by a diameter.` },
    { term: "Central angle", definition: r`An angle whose vertex is the center of the circle. It equals its intercepted arc.` },
    { term: "Inscribed angle", definition: r`An angle whose vertex is on the circle and whose sides are chords. It equals half its intercepted arc.` },
    { term: "Circumscribed angle", definition: r`Mr. Gloade's name for the angle formed by two tangents meeting outside the circle (most books say tangent-tangent angle).` },
  ],
  formulaIds: ["u5.central-angle", "u5.inscribed-angle", "u5.arc-addition", "u5.tangent-tangent-angle", "u5.tangent-radius", "u5.tangent-segments-equal", "u5.inscribed-quadrilateral", "u5.chord-distance"],
  sections: [
    {
      id: "s1-parts",
      title: "Parts of a circle",
      body: r`A **chord** joins two points of the circle. A **secant** is the whole line through them. A **tangent** touches at just one point.

An **arc** is a piece of the circle. The short way around between two points is the minor arc ($<180^\circ$) and the long way is the major arc ($>180^\circ$).`,
      visual: { kind: "diagram", diagram: circleParts() },
      callout: { tone: "warning", text: r`Mr. Gloade's notes key writes the inequalities backwards on page 1. Correct: **minor arc $<180^\circ$, major arc $>180^\circ$**, semicircle exactly $180^\circ$.` },
    },
    {
      id: "s2-central",
      title: "Central angles equal their arcs",
      body: r`If the vertex of an angle is the center, the angle and the arc between its sides have the same measure. A $120^\circ$ central angle cuts off a $120^\circ$ arc.

Watch for a "Note: D = center" label. It tells you a central angle is present.`,
      visual: { kind: "circle-theorems", props: { theorem: "central-inscribed" }, caption: r`Move the points and compare the central angle with the inscribed angle on the same arc.` },
    },
    {
      id: "s3-inscribed",
      title: "Inscribed angles are half their arcs",
      body: r`An angle whose vertex is on the circle (and whose sides are chords) measures only **half** of the arc it cuts off, wherever the vertex sits on the rest of the circle.

$$m\angle(\text{inscribed}) = \tfrac12\, m\widehat{\text{arc}}$$

Three consequences: inscribed angles on the same arc are equal, a central angle is double any inscribed angle on its arc, and an inscribed angle on a diameter is a right angle.`,
      visual: { kind: "diagram", diagram: centralInscribed() },
    },
    {
      id: "s4-semicircle",
      title: "Angles in a semicircle and arc arithmetic",
      body: r`A diameter cuts off a semicircle of $180^\circ$, so any angle inscribed on it is $\tfrac12(180^\circ) = 90^\circ$.

Arcs add: if $B$ is on arc $AC$, then $m\widehat{AB} + m\widehat{BC} = m\widehat{AC}$. A full circle is $360^\circ$, so a major arc is $360^\circ$ minus its minor arc.`,
      visual: { kind: "diagram", diagram: semicircle() },
    },
    {
      id: "s5-tangent-tangent",
      title: "Two tangents: the circumscribed angle",
      body: r`When two tangent lines meet at a point outside the circle, the angle they form is half of the major arc minus the minor arc between the touching points.

$$m\angle P = \tfrac12\left(m\widehat{\text{major}} - m\widehat{\text{minor}}\right)$$

If only the minor arc is given, find the major arc first with $360^\circ - \text{minor}$.`,
      visual: { kind: "diagram", diagram: twoTangents(100), caption: r`Minor arc $100^\circ$, major arc $260^\circ$, so the angle at $P$ is $\tfrac12(260 - 100) = 80^\circ$.` },
      callout: { tone: "teacher", text: r`Mr. Gloade always writes the word formula first, then substitutes the numbers, and boxes the final answer with a degree symbol.` },
    },
    {
      id: "s6-tangent-facts",
      title: "Radius and tangent facts (supplemental)",
      body: r`Two facts about tangents are used constantly even though the notes do not state them as separate rules. A tangent is **perpendicular to the radius** at the point of touching. Two tangent segments from the same outside point are **congruent**.

Together they explain the tangent-tangent angle: in quadrilateral $OAPB$ the angles at $A$ and $B$ are $90^\circ$ each, so $\angle P = 180^\circ - m\angle AOB$.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Vertex of the angle", "Rule", "Where it appears"],
          [
            ["At the center", "Equal to the arc", "Today"],
            ["On the circle", "Half the arc", "Today"],
            ["Outside, two tangents", "Half of (major - minor)", "Today"],
            ["Inside or outside, chords and secants", "Next lesson", "Day 3"],
          ],
          "A preview of how the vertex location decides the rule.",
        ),
      },
    },
  ],
  examples: [
    {
      id: "e1-inscribed",
      title: "Inscribed angle from an arc",
      difficulty: 1,
      problem: r`An inscribed angle $\angle ABC$ intercepts arc $\widehat{AC}$ of $146^\circ$. Find $m\angle ABC$.`,
      steps: [
        { text: r`The vertex $B$ is on the circle, so this is an inscribed angle: half the intercepted arc.`, math: r`m\angle ABC = \tfrac12\, m\widehat{AC}` },
        { text: r`Substitute and halve.`, math: r`\tfrac12(146^\circ) = 73^\circ` },
      ],
      answer: r`$m\angle ABC = 73^\circ$.`,
    },
    {
      id: "e2-center",
      title: "Central and inscribed together",
      difficulty: 2,
      problem: r`$O$ is the center and an inscribed angle $\angle ABC$ measures $38^\circ$. Find the central angle $\angle AOC$ on the same arc, and the major arc $\widehat{AC}$.`,
      steps: [
        { text: r`The inscribed angle is half the arc, so the arc is double the inscribed angle.`, math: r`m\widehat{AC} = 2(38^\circ) = 76^\circ` },
        { text: r`A central angle equals its arc.`, math: r`m\angle AOC = 76^\circ` },
        { text: r`The major arc is the rest of the circle.`, math: r`360^\circ - 76^\circ = 284^\circ` },
      ],
      answer: r`$m\angle AOC = 76^\circ$ and the major arc is $284^\circ$.`,
    },
    {
      id: "e3-tangents",
      title: "Circumscribed angle from the minor arc",
      difficulty: 3,
      problem: r`Tangents from $P$ touch a circle at $A$ and $B$, and the minor arc $\widehat{AB}$ is $124^\circ$. Find $m\angle P$.`,
      steps: [
        { text: r`The formula needs the major arc, so subtract the minor arc from the full circle.`, math: r`m\widehat{\text{major}} = 360^\circ - 124^\circ = 236^\circ` },
        { text: r`Write the word formula, then substitute.`, math: r`m\angle P = \tfrac12\left(236^\circ - 124^\circ\right)` },
        { text: r`Subtract inside the parentheses, then halve.`, math: r`\tfrac12(112^\circ) = 56^\circ` },
        { text: r`Quick check with the quadrilateral $OAPB$: the right angles at $A$ and $B$ leave $180^\circ - 124^\circ$ for $\angle P$.`, math: r`180^\circ - 124^\circ = 56^\circ\ \checkmark` },
      ],
      answer: r`$m\angle P = 56^\circ$.`,
    },
    {
      id: "e4-algebra",
      title: "Arcs and angles as expressions",
      difficulty: 3,
      problem: r`An inscribed angle measures $(2x + 6)^\circ$ and intercepts an arc of $(6x - 2)^\circ$. Find $x$, the angle and the arc.`,
      steps: [
        { text: r`The inscribed angle is half its arc.`, math: r`2x + 6 = \tfrac12(6x - 2)` },
        { text: r`Distribute the half to both terms (do not forget the second one).`, math: r`2x + 6 = 3x - 1` },
        { text: r`Solve for $x$.`, math: r`7 = x` },
        { text: r`Substitute back to find the measures the question asked for.`, math: r`\text{angle} = 2(7) + 6 = 20^\circ,\quad \text{arc} = 6(7) - 2 = 40^\circ` },
      ],
      answer: r`$x = 7$, the angle is $20^\circ$ and the arc is $40^\circ$.`,
    },
    {
      id: "e5-center-tangents",
      title: "Tangents with a marked center",
      difficulty: 4,
      problem: r`Tangents from $P$ touch the circle with center $O$ at $A$ and $B$, and $m\angle AOB = 140^\circ$. Find $m\angle P$ in two different ways.`,
      steps: [
        { text: r`The central angle equals the minor arc.`, math: r`m\widehat{AB} = 140^\circ,\quad m\widehat{\text{major}} = 360^\circ - 140^\circ = 220^\circ` },
        { text: r`Method 1: use the circumscribed-angle formula.`, math: r`m\angle P = \tfrac12(220^\circ - 140^\circ) = 40^\circ` },
        { text: r`Method 2: the tangents are perpendicular to the radii, so the quadrilateral $OAPB$ has angles $90^\circ$, $90^\circ$, $140^\circ$ and $P$.`, math: r`90 + 90 + 140 + m\angle P = 360 \Rightarrow m\angle P = 40^\circ` },
        { text: r`Both methods agree.` },
      ],
      answer: r`$m\angle P = 40^\circ$.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-inscribed",
      afterSection: "s3-inscribed",
      question: {
        prompt: r`An inscribed angle intercepts an arc of $94^\circ$. What is the angle?`,
        answer: { kind: "numeric", value: 47, display: r`47` },
        answerDisplay: r`47^\circ`,
        hints: [r`The vertex is on the circle.`, r`An inscribed angle is half the arc.`],
        solution: [{ text: r`Half of the arc:`, math: r`\tfrac12(94^\circ) = 47^\circ` }],
        distractors: [
          { value: "94", misconception: "angle-relationships", feedback: r`That is the arc. An inscribed angle is only half of it.` },
          { value: "188", misconception: "angle-relationships", feedback: r`Doubling is for going from an inscribed angle to its arc, not the other way.` },
        ],
      },
    },
    { id: "c2-basic", afterSection: "s3-inscribed", question: { templateId: "u5.central-inscribed-angles.basic", difficulty: 1 } },
    {
      id: "c3-tangents",
      afterSection: "s5-tangent-tangent",
      question: {
        prompt: r`Two tangents meet at $P$. The major arc between the points of tangency is $250^\circ$. Find $m\angle P$.`,
        answer: { kind: "numeric", value: 70, display: r`70` },
        answerDisplay: r`70^\circ`,
        hints: [r`First find the minor arc: $360^\circ$ minus the major arc.`, r`Then use half of (major minus minor).`],
        solution: [
          { text: r`The minor arc is the rest of the circle.`, math: r`360^\circ - 250^\circ = 110^\circ` },
          { text: r`Apply the circumscribed-angle formula.`, math: r`\tfrac12(250^\circ - 110^\circ) = 70^\circ` },
        ],
        distractors: [
          { value: "140", misconception: "angle-relationships", feedback: r`You subtracted but did not halve.` },
          { value: "180", misconception: "angle-relationships", feedback: r`Adding the arcs gives $360$, and half is $180$. For tangents you subtract.` },
        ],
      },
    },
    { id: "c4-cyclic", afterSection: "s4-semicircle", question: { templateId: "u5.central-inscribed-angles.choice", difficulty: 2 } },
    { id: "c5-two-tangents", afterSection: "s5-tangent-tangent", question: { templateId: "u5.tangent-properties.length", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Writing an inscribed angle equal to its arc, or doubling a central angle.`,
      why: r`Only the central angle equals the arc. The inscribed angle is half of it.`,
      fix: r`Ask where the vertex is: at the center, the angle equals the arc; on the circle, the angle is half the arc.`,
      id: "angle-relationships",
    },
    {
      mistake: r`Adding the arcs or using the minor arc twice in the tangent-tangent formula.`,
      why: r`The angle outside the circle measures how much bigger the far arc is than the near arc, so you subtract.`,
      fix: r`Write $\tfrac12(\text{major} - \text{minor})$ and fill in both arcs. Check against $180^\circ - \text{minor}$.`,
      id: "angle-relationships",
    },
    {
      mistake: r`Using the wrong arc: the one on the far side of the circle instead of the one inside the angle.`,
      why: r`The intercepted arc is the arc that lies between the two sides of the angle.`,
      fix: r`Trace the arc with your pencil from one side of the angle to the other without crossing the vertex.`,
    },
    {
      mistake: r`Forgetting "$360^\circ$ minus" when the picture gives the minor arc but the formula needs the major arc.`,
      why: r`The circumscribed formula needs both arcs between the touching points.`,
      fix: r`Whenever you see tangents, write both arcs on the diagram first.`,
    },
    {
      mistake: r`Calling the arc greater than $180^\circ$ the minor arc (following the reversed inequality in the notes key).`,
      why: r`The key has a typo. Minor arcs are the shorter ones.`,
      fix: r`Minor: less than $180^\circ$, two-letter name. Major: more than $180^\circ$, three-letter name.`,
    },
  ],
  practice: {
    templateIds: [
      "u5.central-inscribed-angles.basic",
      "u5.central-inscribed-angles.cyclic",
      "u5.central-inscribed-angles.choice",
      "u5.arcs-chords.arc-addition",
      "u5.arcs-chords.chord-distance",
      "u5.tangent-properties.length",
      "u5.tangent-properties.two-tangents",
    ],
  },
  mastery: {
    templateIds: ["u5.central-inscribed-angles.basic", "u5.central-inscribed-angles.choice", "u5.arcs-chords.arc-addition", "u5.tangent-properties.two-tangents"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade writes the word formula first and then substitutes: $m\angle(\text{inscribed}) = \tfrac12 m\,\text{arc}$, $m\angle(\text{circumscribed}) = \tfrac12(m\,\text{major} - m\,\text{minor})$ and $m\angle(\text{central}) = m\,\text{arc}$. Minor arcs are colored green and major arcs blue on diagrams. When only the minor arc is given he computes the major arc as $360$ minus it before using the circumscribed formula, and he labels "Note: D = center" to flag a central angle.

Angles are named with three letters ($\angle ABC$, $\angle DOG$) and arcs with two letters (minor) or three letters (major), such as $\widehat{LMO}$. His notes call the tangent-tangent angle the "circumscribed angle." Homework mixes tangent-secant, chord-chord and algebraic arcs (such as $360 - x$ and $x$), with answers from about $34^\circ$ to $208^\circ$.`,
  supplemental: [
    {
      title: "Why an inscribed angle is half its arc",
      body: r`Take the simplest case where one side of the inscribed angle $\angle ABC$ is a diameter $BD$ through the center $O$. Triangle $AOB$ is isosceles ($OA = OB$), so its base angles at $A$ and $B$ are equal. The central angle $\angle AOD$ is an exterior angle of that triangle, so it equals the sum of the two base angles: $m\angle AOD = 2\,m\angle ABD$. Since $m\angle AOD = m\widehat{AD}$, we get $m\angle ABD = \tfrac12 m\widehat{AD}$. Other positions of the angle are made by adding or subtracting two such cases.`,
      reason: r`The notes state the inscribed angle theorem without a proof, and the student asked why it works.`,
    },
    {
      title: "Chord theorems and tangent facts",
      body: r`Three facts used in problems with chords and tangents:

- **Equal chords, equal arcs.** In one circle, congruent chords cut off congruent arcs, and congruent arcs have congruent chords.
- **Perpendicular from the center.** A radius or diameter perpendicular to a chord **bisects** the chord and its arc. This gives the right triangle $r^2 = d^2 + (c/2)^2$.
- **Tangents.** A tangent is perpendicular to the radius at the touching point, and two tangent segments from one outside point are equal.

For example, a chord of length $16$ lying $6$ units from the center has $r = \sqrt{6^2 + 8^2} = 10$.`,
      reason: r`Mr. Gloade's materials do not state these separately, but they are used in the textbook-style problems and in the tangent-secant segment rules.`,
    },
  ],
  corrections: [
    {
      source: r`Day 2 Angles in Circles Notes key.pdf, page 1`,
      issue: r`The key writes "minor arc ($>180$)" and "major arc ($<180$)", reversing the inequalities.`,
      correction: r`A minor arc is less than $180^\circ$, a major arc is more than $180^\circ$, and a semicircle is exactly $180^\circ$ (as the Day 2 slides state).`,
    },
    {
      source: r`Day 3 Angles and Arcs.ppt (inscribed and circumscribed slide)`,
      issue: r`A sentence reads "If a circle is drawn around a polygon, it is circumscribed about the circle," swapping the roles of the polygon and circle.`,
      correction: r`The circle is circumscribed about the polygon (the polygon is inscribed in the circle).`,
    },
    {
      source: r`Day 2 Chords and Arcs.ppt (central versus inscribed slide)`,
      issue: r`Says that joining "the endpoints of a circle" to the center makes a central angle.`,
      correction: r`It should read "the endpoints of an arc."`,
    },
    {
      source: r`Day 2 Angles in Circles Notes key.pdf ("circumscribed angle")`,
      issue: r`"Circumscribed angle" is used for the angle between two tangent lines. Most textbooks reserve "circumscribed" for a polygon or circle and call this the tangent-tangent angle.`,
      correction: r`This app uses Mr. Gloade's name (circumscribed angle) and mentions the standard name, tangent-tangent angle. The formula $\tfrac12(\text{major} - \text{minor})$ is correct.`,
    },
  ],
};
