import type { LessonContent } from "@/lib/content/types";
import { chordSegments, r, secantSegments, tangentSecantSegments } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d4-segments-in-circles",
  objectives: [
    "I can use the chord-chord product rule for two chords crossing inside a circle.",
    "I can use the secant-secant rule: outside part times whole secant is equal for both secants.",
    "I can use the tangent-secant rule: tangent squared equals outside part times whole secant.",
    "I can solve the linear and quadratic equations these rules create, reject negative lengths, and answer with the segment asked for.",
  ],
  intuition: r`Pick any point and draw lines through a circle from it. Wherever you draw them, a certain product of lengths always comes out the same. That surprising constancy is the "power" of the point. Inside the circle it is piece times piece along a chord. Outside the circle it is outside part times the whole secant. Once you know which product to write, every problem is an equation.`,
  vocabulary: [
    { term: "Chord segments", definition: r`The two pieces of a chord on either side of the point where it crosses another chord.` },
    { term: "Outside part", definition: r`The portion of a secant (or tangent) from the external point to the first point where it meets the circle.` },
    { term: "Whole secant", definition: r`The full length from the external point to the far point on the circle: outside part plus inside part.` },
    { term: "Tangent segment", definition: r`The part of a tangent between the external point and the point of tangency.` },
    { term: "Power of a point", definition: r`The constant product of lengths for all lines through a given point and a circle. Mr. Gloade groups the angle theorems and segment theorems under this name.` },
  ],
  formulaIds: ["u5.chord-chord-product", "u5.secant-secant-product", "u5.tangent-secant-product", "u5.tangent-segments-equal", "u5.tangent-radius"],
  sections: [
    {
      id: "s1-chords",
      title: "Two chords: piece times piece",
      body: r`When two chords cross inside a circle, multiply the two pieces of one chord, then the two pieces of the other. The products are equal.

$$a\cdot b = c\cdot d$$

Why? The crossing creates two similar triangles, and equal ratios cross-multiply into equal products.`,
      visual: { kind: "circle-segments", props: { case: "chord-chord" }, caption: r`Drag the crossing point: the products stay equal even though the pieces change.` },
    },
    {
      id: "s1b-chord-figure",
      title: "Setting up a chord-chord equation",
      body: r`Write the rule in words first, as Mr. Gloade does, then substitute. In the figure the pieces are $6$ and $10$ on one chord and $4$ and $x$ on the other:

$$6\cdot 10 = 4\cdot x \;\Rightarrow\; x = 15.$$`,
      visual: { kind: "diagram", diagram: chordSegments({ ae: "6", ec: "10", be: "4", ed: "x" }) },
    },
    {
      id: "s2-secants",
      title: "Two secants: outside times whole",
      body: r`For two secants from the same outside point, take the **outside part times the whole secant** for each, and set them equal.

$$a(a + b) = c(c + d)$$

Here $a$ and $c$ are the outside parts, and $a + b$ and $c + d$ are the whole secants.`,
      visual: { kind: "circle-segments", props: { case: "secant-secant" } },
      callout: { tone: "warning", text: r`Use the **whole** secant on each side, not just the inside chord. This is the most common mistake on this topic.` },
    },
    {
      id: "s3-tangent-secant",
      title: "Tangent and secant: tangent squared",
      body: r`A tangent is like a secant whose two points have merged, so its outside part and its whole length are the same segment. The rule becomes

$$a^2 = b(b + c)$$

where $a$ is the tangent segment, $b$ the outside part of the secant and $b + c$ the whole secant.`,
      visual: { kind: "circle-segments", props: { case: "tangent-secant" } },
    },
    {
      id: "s4-figures",
      title: "Reading the figures",
      body: r`Always label the outside parts and whole secants before writing the equation.`,
      visual: { kind: "diagram", diagram: secantSegments({ out1: "5", in1: "x", out2: "6", in2: "4" }), caption: r`$5(5 + x) = 6(6 + 4)$` },
    },
    {
      id: "s5-solve",
      title: "Solving and rejecting negatives",
      body: r`Some equations are linear, and some turn into quadratics, for example $12^2 = x(x + 7)$. Move everything to one side, factor or use the quadratic formula, and **reject any negative root**, since a length cannot be negative.

Finally read the question again. If it asks for a segment like $UW = 2x + 5$, substitute $x$ back in before you stop.`,
      visual: { kind: "diagram", diagram: tangentSecantSegments({ tan: "12", out: "x", inside: "7" }), caption: r`$12^2 = x(x + 7)$ gives $x = 9$ (the root $-16$ is rejected).` },
      callout: { tone: "teacher", text: r`Mr. Gloade writes "can we have a negative length? no!" beside the rejected root, and writes $\pm$ when taking a square root. His notes also say: assume lines that look tangent are tangent.` },
    },
  ],
  examples: [
    {
      id: "e1-chords",
      title: "Chord-chord with a missing piece",
      difficulty: 1,
      problem: r`Two chords cross inside a circle. One is cut into pieces of $6$ and $10$. The other is cut into pieces of $4$ and $x$. Find $x$.`,
      diagram: chordSegments({ ae: "6", ec: "10", be: "4", ed: "x" }),
      steps: [
        { text: r`Say the rule in words: piece times piece on one chord equals piece times piece on the other.`, math: r`6\cdot 10 = 4\cdot x` },
        { text: r`Multiply, then divide by $4$.`, math: r`60 = 4x \;\Rightarrow\; x = 15` },
      ],
      answer: r`$x = 15$.`,
    },
    {
      id: "e2-tangent-secant",
      title: "Tangent-secant, finding the inside part",
      difficulty: 2,
      problem: r`A tangent segment of length $12$ and a secant leave the same point. The secant's outside part is $8$ and its inside part is $x$. Find $x$.`,
      steps: [
        { text: r`Tangent squared equals outside part times whole secant. The whole secant is $8 + x$.`, math: r`12^2 = 8(8 + x)` },
        { text: r`Simplify $12^2$ and divide both sides by $8$.`, math: r`144 = 8(8 + x) \;\Rightarrow\; 18 = 8 + x` },
        { text: r`Subtract.`, math: r`x = 10` },
        { text: r`Check: whole secant is $18$ and $8\cdot 18 = 144$.` },
      ],
      answer: r`$x = 10$.`,
    },
    {
      id: "e3-secants",
      title: "Secant-secant",
      difficulty: 2,
      problem: r`Two secants leave a point $P$. The first has outside part $5$ and inside part $x$. The second has outside part $6$ and inside part $4$. Find $x$.`,
      diagram: secantSegments({ out1: "5", in1: "x", out2: "6", in2: "4" }),
      steps: [
        { text: r`Outside part times whole secant for each.`, math: r`5(5 + x) = 6(6 + 4)` },
        { text: r`Compute the right side, then divide by $5$ (keep the parentheses, do not drop the $5$).`, math: r`5(5 + x) = 60 \;\Rightarrow\; 5 + x = 12` },
        { text: r`Solve.`, math: r`x = 7` },
      ],
      answer: r`$x = 7$.`,
    },
    {
      id: "e4-quadratic",
      title: "A quadratic from the tangent rule",
      difficulty: 3,
      problem: r`A tangent of length $12$ and a secant leave the same point. The secant has outside part $x$ and inside part $7$. Find $x$.`,
      diagram: tangentSecantSegments({ tan: "12", out: "x", inside: "7" }),
      steps: [
        { text: r`Tangent squared equals outside part times whole secant ($x + 7$).`, math: r`12^2 = x(x + 7)` },
        { text: r`Distribute and move every term to one side.`, math: r`144 = x^2 + 7x \;\Rightarrow\; x^2 + 7x - 144 = 0` },
        { text: r`Factor: we need two numbers that multiply to $-144$ and add to $7$, which are $16$ and $-9$.`, math: r`(x + 16)(x - 9) = 0` },
        { text: r`The roots are $-16$ and $9$. A length cannot be negative, so we reject $-16$.`, math: r`x = 9` },
        { text: r`Check: whole secant is $9 + 7 = 16$ and $9\cdot 16 = 144 = 12^2$.` },
      ],
      answer: r`$x = 9$.`,
    },
    {
      id: "e5-chord-algebra",
      title: "Asked for a length, not x",
      difficulty: 4,
      problem: r`Two chords cross inside a circle. The first chord is cut into pieces $x$ and $x + 3$. The second is cut into pieces $4$ and $10$. Find the length of the first chord.`,
      steps: [
        { text: r`Piece times piece on each chord.`, math: r`x(x + 3) = 4\cdot 10` },
        { text: r`Distribute and set the equation equal to zero.`, math: r`x^2 + 3x - 40 = 0` },
        { text: r`Factor.`, math: r`(x + 8)(x - 5) = 0` },
        { text: r`Reject the negative root.`, math: r`x = 5` },
        { text: r`The question asks for the whole first chord, which is the sum of its pieces.`, math: r`x + (x + 3) = 5 + 8 = 13` },
      ],
      answer: r`The first chord has length $13$.`,
    },
    {
      id: "e6-same-variable",
      title: "The same variable in several segments",
      difficulty: 5,
      problem: r`Two secants leave $P$. The first has outside part $x$ and inside part $2x$. The second has outside part $3$ and inside part $22$. Find $x$ and the length of the whole first secant.`,
      steps: [
        { text: r`The whole first secant is $x + 2x = 3x$. The whole second secant is $3 + 22 = 25$.`, math: r`x\cdot 3x = 3\cdot 25` },
        { text: r`Simplify.`, math: r`3x^2 = 75` },
        { text: r`Divide by $3$ and take square roots, writing $\pm$.`, math: r`x^2 = 25 \;\Rightarrow\; x = \pm 5` },
        { text: r`Can a length be negative? No, so $x = 5$.` },
        { text: r`The question asks for the whole first secant.`, math: r`3x = 15` },
        { text: r`Check: $5\cdot 15 = 75 = 3\cdot 25$.` },
      ],
      answer: r`$x = 5$ and the whole first secant is $15$.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-chord-chord",
      afterSection: "s1b-chord-figure",
      question: {
        prompt: r`Two chords cross inside a circle. One has pieces $9$ and $4$. The other has pieces $6$ and $x$. Find $x$.`,
        answer: { kind: "numeric", value: 6, display: r`6` },
        answerDisplay: r`6`,
        hints: [r`Multiply the pieces of each chord.`, r`$9\cdot 4 = 6x$.`],
        solution: [
          { text: r`Piece times piece on each chord.`, math: r`9\cdot 4 = 6\cdot x` },
          { text: r`Solve.`, math: r`36 = 6x \Rightarrow x = 6` },
        ],
        distractors: [
          { value: "13.5", misconception: "formula-confusion", feedback: r`You multiplied across chords ($9\cdot 6 = 4x$). Multiply the pieces within each chord.` },
        ],
      },
    },
    { id: "c2-tangent-secant", afterSection: "s3-tangent-secant", question: { templateId: "u5.segments-in-circles.secant-tangent", difficulty: 2 } },
    {
      id: "c3-secant",
      afterSection: "s2-secants",
      question: {
        prompt: r`Two secants leave $P$. The first has outside part $4$ and whole length $10$. The second has outside part $5$. Find the whole length of the second secant.`,
        answer: { kind: "numeric", value: 8, display: r`8` },
        answerDisplay: r`8`,
        hints: [r`Outside part times whole secant is equal for both.`, r`$4\cdot 10 = 5\cdot w$.`],
        solution: [
          { text: r`Outside times whole for each secant.`, math: r`4\cdot 10 = 5\cdot w` },
          { text: r`Divide by $5$.`, math: r`w = 8` },
        ],
        distractors: [
          { value: "3", misconception: "formula-confusion", feedback: r`That is the inside part ($8 - 5$). The question asks for the whole secant.` },
        ],
      },
    },
    { id: "c4-chord-gen", afterSection: "s1-chords", question: { templateId: "u5.segments-in-circles.chord-chord", difficulty: 2 } },
    { id: "c5-ts-gen", afterSection: "s5-solve", question: { templateId: "u5.segments-in-circles.secant-tangent", difficulty: 4 } },
  ],
  misconceptions: [
    {
      mistake: r`Using only the inside part of a secant instead of the whole secant.`,
      why: r`The rule is outside part times the whole secant, from the external point to the far point on the circle.`,
      fix: r`Label each secant with its outside part and whole length ($a$ and $a + b$) before writing the equation.`,
      id: "formula-confusion",
    },
    {
      mistake: r`Multiplying across chords, for example one piece of the first chord times one piece of the second.`,
      why: r`The equal products are formed within each chord: its two pieces multiplied together.`,
      fix: r`Put a bracket around each chord's two pieces and multiply inside each bracket.`,
      id: "formula-confusion",
    },
    {
      mistake: r`Keeping a negative root, for example both $x = 9$ and $x = -16$.`,
      why: r`A length can never be negative. Solving a quadratic often produces one root that does not fit the picture.`,
      fix: r`List both roots, then cross out the negative and say why.`,
      id: "extraneous-solution",
    },
    {
      mistake: r`Dropping parentheses, such as writing $4(4 + x - 3)$ as $4 + x - 3$.`,
      why: r`The outside part multiplies the entire whole secant, including every term.`,
      fix: r`Simplify the inside of the parentheses first, then distribute.`,
      id: "distribution",
    },
    {
      mistake: r`Stopping after finding $x$ when the question asks for a segment such as $UW = 2x + 5$.`,
      why: r`$x$ is just a helper variable; the question asks for a length.`,
      fix: r`Underline what the question asks for, and substitute back before you box the answer.`,
    },
    {
      mistake: r`Applying the tangent-secant rule to a line that is not tangent.`,
      why: r`Only a tangent has the tangent-squared form.`,
      fix: r`Check that the figure or statement marks the line as tangent.`,
    },
  ],
  practice: {
    templateIds: [
      "u5.segments-in-circles.chord-chord",
      "u5.segments-in-circles.secant-tangent",
      "u5.tangent-properties.length",
      "u5.tangent-properties.two-tangents",
    ],
  },
  mastery: {
    templateIds: ["u5.segments-in-circles.chord-chord", "u5.segments-in-circles.secant-tangent", "u5.tangent-properties.length"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade writes each rule in words first and then substitutes: "$12 \cdot 8 = 10 \cdot x$." He labels the two parts of a secant "inside of circle" and "outside of circle" and writes "length of whole segment" under $(a + b)$. When he takes a square root he writes $\pm$ and then rejects the negative ("can we have a neg length? no!"). His notes carry the sentence "Assume that lines which appear tangent are tangent."

Examples include $12\cdot 8 = 10x$, $18(18 + x) = 16(16 + 24)$, $x^2 = 4(4 + 12)$, $20^2 = y(y + 30)$ (factored as $(y + 40)(y - 10)$) and $x(x + x) = 9(9 + 23)$. Homework asks for the **segment**, not only $x$ (for example $UW = 12 + 8\cdot 2 + 5$), and one problem needs $x^2 + 16x - 260 = 0$.`,
  corrections: [
    {
      source: r`Day 4 Segments in Circles Notes key.pdf, page 1 (secant-secant example $18(18 + x) = 16(16 + 24)$)`,
      issue: r`The right side is expanded as $254 + 384$ and written as $638$.`,
      correction: r`$16\cdot 16 = 256$ and $256 + 384 = 640$, so $324 + 18x = 640$, $18x = 316$ and $x = 17.\overline{5}$. The final answer written in the key is correct.`,
    },
    {
      source: r`Unit 5 Review Packet Key.pdf, page 2 (items 2a and 2c)`,
      issue: r`Item 2c ($72x^2 = 72$) is boxed as $x = -1, 1$ with the negative root left in. In 2a the root $-9$ is boxed with an unclear mark through it. The Hints file lists only $x = 4, 1, 1$.`,
      correction: r`A segment length cannot be negative: 2c is $x = 1$ only, and 2a is $x = 4$ only. The teacher models rejecting negatives on Day 4 and in 2b.`,
    },
    {
      source: r`Day 4 page captions on the website`,
      issue: r`The captions of the Notes key and Homework 3 key are swapped on the page.`,
      correction: r`The file named "Notes key" holds the lecture examples; "Homework 3 Key" holds the homework solutions.`,
    },
  ],
};
