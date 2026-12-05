import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u7-d2-unit-circle",
  objectives: [
    "I can label the unit circle with angles in degrees and radians and the point $(\\cos\\theta,\\sin\\theta)$ at each special angle.",
    "I can read $\\cos\\theta$ and $\\sin\\theta$ straight from a point on the unit circle.",
    "I can give exact sine and cosine values for $30^\\circ$, $45^\\circ$, $60^\\circ$ multiples and the axis angles, in degrees or radians.",
    "I can use reference angles and quadrant signs to evaluate any special angle without memorising 16 separate points.",
  ],
  intuition: r`Put a point on a circle of radius $1$ centered at the origin and swing it counterclockwise by an angle $\theta$. Where it ends up has an x-coordinate and a y-coordinate, and those two numbers ARE the cosine and sine of $\theta$. So the unit circle is a map: angle in, point out. Only a handful of angles give nice exact points (multiples of $30^\circ$ and $45^\circ$), and symmetry means you only need to truly learn the first quadrant.`,
  vocabulary: [
    { term: "Unit circle", definition: r`The circle $x^2+y^2=1$: center at the origin, radius $1$.` },
    { term: "Standard position", definition: r`An angle whose vertex is at the origin and whose initial side lies along the positive x-axis. Positive angles turn counterclockwise.` },
    { term: "Terminal side", definition: "The ray where the rotation stops. It meets the unit circle at the point for that angle." },
    { term: "Cosine, $\\cos\\theta$", definition: "The x-coordinate of the point on the unit circle at angle $\\theta$." },
    { term: "Sine, $\\sin\\theta$", definition: "The y-coordinate of the point on the unit circle at angle $\\theta$." },
    { term: "Quadrantal angle", definition: r`An angle whose terminal side lies on an axis: $0^\circ,90^\circ,180^\circ,270^\circ,360^\circ$ (or $0,\frac{\pi}{2},\pi,\frac{3\pi}{2},2\pi$).` },
    { term: "Reference angle", definition: r`The acute angle between the terminal side and the x-axis. It tells you the size of the sine and cosine; the quadrant tells you the signs.` },
  ],
  formulaIds: [
    "u7.unit-circle-coordinates",
    "u7.deg-to-rad",
    "u7.rad-to-deg",
    "u7.reference-angle",
    "u7.coterminal",
    "u7.tangent-quotient",
    "u7.reciprocal-trig",
    "u7.pythagorean-identity",
    "u7.trig-from-point",
  ],
  sections: [
    {
      id: "circle-coordinates",
      title: "Cosine is x, sine is y",
      body: r`Start at the point $(1,0)$ and travel counterclockwise along the circle through an angle $\theta$. You land on the point

$$(x,y)=(\cos\theta,\ \sin\theta)$$

So $\cos\theta$ is the horizontal position and $\sin\theta$ is the vertical position. Because the circle has radius $1$, both are always between $-1$ and $1$. Drag the point around and watch the two coordinates change sign as you cross the axes.`,
      visual: { kind: "unit-circle", props: { units: "radians" }, caption: r`The terminal side meets the circle at $(\cos\theta,\sin\theta)$.` },
      callout: { tone: "tip", text: r`Alphabetical order helps: in $(x,y)$ the letter x comes before y, and in $(\cos,\sin)$ the c comes before s.` },
    },
    {
      id: "special-triangles",
      title: "Where the exact values come from",
      body: r`The special angles come from two right triangles, scaled so the hypotenuse is $1$.

- The $45^\circ$-$45^\circ$-$90^\circ$ triangle has equal legs, each $\dfrac{\sqrt2}{2}$. So the point at $45^\circ$ is $\left(\dfrac{\sqrt2}{2},\dfrac{\sqrt2}{2}\right)$.
- The $30^\circ$-$60^\circ$-$90^\circ$ triangle has legs $\dfrac12$ and $\dfrac{\sqrt3}{2}$. The shorter leg is opposite the smaller angle, so at $30^\circ$ the point is $\left(\dfrac{\sqrt3}{2},\dfrac12\right)$ and at $60^\circ$ it is $\left(\dfrac12,\dfrac{\sqrt3}{2}\right)$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: [r`$\theta$ (degrees)`, r`$\theta$ (radians)`, r`$\cos\theta$`, r`$\sin\theta$`],
          rows: [
            [r`$0^\circ$`, r`$0$`, r`$1$`, r`$0$`],
            [r`$30^\circ$`, r`$\dfrac{\pi}{6}$`, r`$\dfrac{\sqrt3}{2}$`, r`$\dfrac12$`],
            [r`$45^\circ$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{\sqrt2}{2}$`, r`$\dfrac{\sqrt2}{2}$`],
            [r`$60^\circ$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac12$`, r`$\dfrac{\sqrt3}{2}$`],
            [r`$90^\circ$`, r`$\dfrac{\pi}{2}$`, r`$0$`, r`$1$`],
          ],
          caption: "The first quadrant. Cosine counts down 1, then the radicals shrink; sine counts up.",
        },
      },
      callout: { tone: "tip", text: r`Memory pattern: sine at $0^\circ,30^\circ,45^\circ,60^\circ,90^\circ$ is $\dfrac{\sqrt0}{2},\dfrac{\sqrt1}{2},\dfrac{\sqrt2}{2},\dfrac{\sqrt3}{2},\dfrac{\sqrt4}{2}$. Cosine is the same list backwards.` },
    },
    {
      id: "whole-circle",
      title: "The rest of the circle by symmetry",
      body: r`Every other special angle is a mirror image of a first-quadrant angle. The point at $150^\circ$ is the reflection of the $30^\circ$ point across the y-axis, so it has the same height but the x-coordinate is negated: $\left(-\dfrac{\sqrt3}{2},\dfrac12\right)$.

The recipe is always the same: (1) find the angle's **reference angle** (its acute angle to the x-axis); (2) take sine and cosine from the first-quadrant table; (3) attach the signs for the quadrant. In Quadrant II, $x<0$ and $y>0$; in III both are negative; in IV, $x>0$ and $y<0$.`,
      visual: { kind: "diagram", diagram: { type: "unit-circle", angleDeg: 210, showPoint: true, showReference: true, caption: r`$210^\circ$ is in Quadrant III. Its reference angle is $30^\circ$, so the point is $\left(-\dfrac{\sqrt3}{2},-\dfrac12\right)$.` } },
    },
    {
      id: "full-table",
      title: "All sixteen special angles",
      body: r`This is the whole circle. Notice the denominators in radians: $6$ (multiples of $30^\circ$), $4$ (multiples of $45^\circ$), $3$ and $2$. If you recognise the denominator, you know which family of angles you are in, and every point in that family uses the same radical: $\dfrac12$ and $\dfrac{\sqrt3}{2}$ for sixths and thirds, $\dfrac{\sqrt2}{2}$ for fourths.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: [r`$\theta$`, "Radians", r`$(\cos\theta,\ \sin\theta)$`, r`$\theta$`, "Radians", r`$(\cos\theta,\ \sin\theta)$`],
          rows: [
            [r`$0^\circ$`, r`$0$`, r`$(1,\ 0)$`, r`$180^\circ$`, r`$\pi$`, r`$(-1,\ 0)$`],
            [r`$30^\circ$`, r`$\frac{\pi}{6}$`, r`$\left(\frac{\sqrt3}{2},\ \frac12\right)$`, r`$210^\circ$`, r`$\frac{7\pi}{6}$`, r`$\left(-\frac{\sqrt3}{2},\ -\frac12\right)$`],
            [r`$45^\circ$`, r`$\frac{\pi}{4}$`, r`$\left(\frac{\sqrt2}{2},\ \frac{\sqrt2}{2}\right)$`, r`$225^\circ$`, r`$\frac{5\pi}{4}$`, r`$\left(-\frac{\sqrt2}{2},\ -\frac{\sqrt2}{2}\right)$`],
            [r`$60^\circ$`, r`$\frac{\pi}{3}$`, r`$\left(\frac12,\ \frac{\sqrt3}{2}\right)$`, r`$240^\circ$`, r`$\frac{4\pi}{3}$`, r`$\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$`],
            [r`$90^\circ$`, r`$\frac{\pi}{2}$`, r`$(0,\ 1)$`, r`$270^\circ$`, r`$\frac{3\pi}{2}$`, r`$(0,\ -1)$`],
            [r`$120^\circ$`, r`$\frac{2\pi}{3}$`, r`$\left(-\frac12,\ \frac{\sqrt3}{2}\right)$`, r`$300^\circ$`, r`$\frac{5\pi}{3}$`, r`$\left(\frac12,\ -\frac{\sqrt3}{2}\right)$`],
            [r`$135^\circ$`, r`$\frac{3\pi}{4}$`, r`$\left(-\frac{\sqrt2}{2},\ \frac{\sqrt2}{2}\right)$`, r`$315^\circ$`, r`$\frac{7\pi}{4}$`, r`$\left(\frac{\sqrt2}{2},\ -\frac{\sqrt2}{2}\right)$`],
            [r`$150^\circ$`, r`$\frac{5\pi}{6}$`, r`$\left(-\frac{\sqrt3}{2},\ \frac12\right)$`, r`$330^\circ$`, r`$\frac{11\pi}{6}$`, r`$\left(\frac{\sqrt3}{2},\ -\frac12\right)$`],
          ],
          caption: r`Every point is $(\cos\theta,\sin\theta)$. $360^\circ=2\pi$ returns to $(1,0)$.`,
        },
      },
      callout: { tone: "teacher", text: r`Mr. Gloade writes every point as $(x,y)=(\cos,\sin)$ and puts radicals in the numerator over a denominator of $2$, so write $\dfrac{\sqrt3}{2}$, never $\frac12\sqrt3$. His answers are always exact, never decimals.` },
    },
    {
      id: "units-and-axes",
      title: "Degrees or radians, and the axes",
      body: r`Problems mix units, and some worksheets leave off the unit symbol. A bare $\cos(30)$ in a degrees problem is meant as $30^\circ$, while $\cos\dfrac{\pi}{6}$ is already in radians. In this app degrees always carry the symbol ($\cos30^\circ$). Convert whenever you are unsure.

The axis angles are easy to flip: at $90^\circ$ and $270^\circ$ the point is on the y-axis so $\cos=0$; at $0^\circ$ and $180^\circ$ it is on the x-axis so $\sin=0$. Ask "which coordinate is zero?" before you answer.`,
      visual: { kind: "unit-circle", props: { units: "degrees", showGraphs: true }, caption: "Switch to degrees and turn on the graphs: the height of the point is the sine graph being drawn." },
      callout: { tone: "warning", text: r`On a calculator, $\cos(30)$ gives the right answer only in degree mode. In radian mode it treats $30$ as $30$ radians. Match the mode to the unit.` },
    },
  ],
  examples: [
    {
      id: "u7-d2-ex1",
      title: "Read the point",
      difficulty: 1,
      problem: r`The terminal side of an angle meets the unit circle at $\left(-\dfrac12,\ \dfrac{\sqrt3}{2}\right)$. Find $\cos\theta$, $\sin\theta$ and the angle $\theta$ in $[0^\circ,360^\circ)$.`,
      steps: [
        { text: "The point is $(\\cos\\theta,\\sin\\theta)$, so the x-coordinate is the cosine.", math: r`\cos\theta=-\frac12` },
        { text: "The y-coordinate is the sine.", math: r`\sin\theta=\frac{\sqrt3}{2}` },
        { text: "The point is in Quadrant II (negative x, positive y). The reference angle has sine $\\frac{\\sqrt3}{2}$ and cosine $\\frac12$, so it is $60^\\circ$. In Quadrant II the angle is $180^\\circ$ minus that.", math: r`\theta=180^\circ-60^\circ=120^\circ=\frac{2\pi}{3}` },
      ],
      answer: r`$\cos\theta=-\dfrac12$, $\sin\theta=\dfrac{\sqrt3}{2}$, $\theta=120^\circ=\dfrac{2\pi}{3}$.`,
    },
    {
      id: "u7-d2-ex2",
      title: "Exact values in radians",
      difficulty: 2,
      problem: r`Find the exact values of $\sin\dfrac{5\pi}{4}$ and $\cos\dfrac{11\pi}{6}$.`,
      steps: [
        { text: "Place $\\frac{5\\pi}{4}$. It is more than $\\pi$ and less than $\\frac{3\\pi}{2}$, so it is in Quadrant III. The reference angle is the distance past $\\pi$.", math: r`\frac{5\pi}{4}-\pi=\frac{\pi}{4}` },
        { text: "Sine at $\\frac{\\pi}{4}$ is $\\frac{\\sqrt2}{2}$. In Quadrant III sine (the y-coordinate) is negative.", math: r`\sin\frac{5\pi}{4}=-\frac{\sqrt2}{2}` },
        { text: "Now $\\frac{11\\pi}{6}$ is just short of $2\\pi$, so it is in Quadrant IV, and its reference angle is the distance to $2\\pi$.", math: r`2\pi-\frac{11\pi}{6}=\frac{\pi}{6}` },
        { text: "Cosine at $\\frac{\\pi}{6}$ is $\\frac{\\sqrt3}{2}$. In Quadrant IV the x-coordinate is positive.", math: r`\cos\frac{11\pi}{6}=\frac{\sqrt3}{2}` },
      ],
      answer: r`$\sin\dfrac{5\pi}{4}=-\dfrac{\sqrt2}{2}$ and $\cos\dfrac{11\pi}{6}=\dfrac{\sqrt3}{2}$.`,
    },
    {
      id: "u7-d2-ex3",
      title: "Combine two values",
      difficulty: 3,
      problem: r`Evaluate $\cos135^\circ\cdot\sin225^\circ$ and $\sin\dfrac{7\pi}{6}+\cos\dfrac{2\pi}{3}$.`,
      steps: [
        { text: "$135^\\circ$ is in Quadrant II with reference angle $45^\\circ$, so its cosine is negative.", math: r`\cos135^\circ=-\frac{\sqrt2}{2}` },
        { text: "$225^\\circ$ is in Quadrant III with reference angle $45^\\circ$, so its sine is negative.", math: r`\sin225^\circ=-\frac{\sqrt2}{2}` },
        { text: "Multiply. A negative times a negative is positive, and $\\sqrt2\\cdot\\sqrt2=2$.", math: r`\left(-\frac{\sqrt2}{2}\right)\left(-\frac{\sqrt2}{2}\right)=\frac{2}{4}=\frac12` },
        { text: "$\\frac{7\\pi}{6}$ is in Quadrant III with reference angle $\\frac{\\pi}{6}$; $\\frac{2\\pi}{3}$ is in Quadrant II with reference angle $\\frac{\\pi}{3}$.", math: r`\sin\frac{7\pi}{6}=-\frac12,\qquad\cos\frac{2\pi}{3}=-\frac12` },
        { text: "Add them.", math: r`-\frac12+\left(-\frac12\right)=-1` },
      ],
      answer: r`$\cos135^\circ\cdot\sin225^\circ=\dfrac12$ and $\sin\dfrac{7\pi}{6}+\cos\dfrac{2\pi}{3}=-1$.`,
    },
    {
      id: "u7-d2-ex4",
      title: "Work backward from a value",
      difficulty: 4,
      problem: r`Find all angles $\theta$ with $0\le\theta<2\pi$ such that $\sin\theta=-\dfrac{\sqrt3}{2}$.`,
      steps: [
        { text: "Ignore the sign for a moment. Which first-quadrant angle has sine $\\frac{\\sqrt3}{2}$? That is the reference angle.", math: r`\alpha=\frac{\pi}{3}` },
        { text: "Sine is the y-coordinate. It is negative in Quadrants III and IV, so there are two solutions.", math: r`\text{QIII and QIV}` },
        { text: "Quadrant III: add the reference angle to $\\pi$.", math: r`\theta=\pi+\frac{\pi}{3}=\frac{4\pi}{3}` },
        { text: "Quadrant IV: subtract the reference angle from $2\\pi$.", math: r`\theta=2\pi-\frac{\pi}{3}=\frac{5\pi}{3}` },
        { text: "Check on the table: both points have y-coordinate $-\\frac{\\sqrt3}{2}$.", math: r`\left(-\tfrac12,-\tfrac{\sqrt3}{2}\right)\ \text{and}\ \left(\tfrac12,-\tfrac{\sqrt3}{2}\right)` },
      ],
      answer: r`$\theta=\dfrac{4\pi}{3}$ or $\theta=\dfrac{5\pi}{3}$.`,
    },
    {
      id: "u7-d2-ex5",
      title: "A point that is not on the unit circle",
      difficulty: 5,
      problem: r`The terminal side of $\theta$ passes through $(-5,-12)$. Find $\sin\theta$, $\cos\theta$ and $\tan\theta$, and check your answer.`,
      steps: [
        { text: "The point is not on the unit circle, so first find its distance from the origin.", math: r`r=\sqrt{(-5)^2+(-12)^2}=\sqrt{169}=13` },
        { text: "Dividing the coordinates by $r$ moves the point onto the unit circle. So $\\cos\\theta=\\frac{x}{r}$ and $\\sin\\theta=\\frac{y}{r}$.", math: r`\cos\theta=-\frac{5}{13},\qquad\sin\theta=-\frac{12}{13}` },
        { text: "Tangent is sine over cosine, which is $y/x$ (the slope of the terminal side). Both are negative, so it is positive.", math: r`\tan\theta=\frac{-12/13}{-5/13}=\frac{12}{5}` },
        { text: "Check with the Pythagorean identity $\\sin^2\\theta+\\cos^2\\theta=1$.", math: r`\frac{144}{169}+\frac{25}{169}=\frac{169}{169}=1\ \checkmark` },
      ],
      answer: r`$\sin\theta=-\dfrac{12}{13}$, $\cos\theta=-\dfrac{5}{13}$, $\tan\theta=\dfrac{12}{5}$ (an angle in Quadrant III).`,
    },
  ],
  checkpoints: [
    {
      id: "u7-d2-cp1",
      afterSection: "circle-coordinates",
      question: {
        prompt: r`The terminal side of $\theta$ meets the unit circle at $\left(-\dfrac35,\ \dfrac45\right)$. What is $\sin\theta$?`,
        answer: { kind: "numeric", value: 0.8, exact: "4/5", display: r`\frac45`, lowestTerms: true },
        answerDisplay: r`\frac45`,
        inputHint: "A fraction like 4/5",
        hints: ["Sine is the y-coordinate.", r`The point is $(\cos\theta,\sin\theta)$, so the second number is the sine.`],
        solution: [
          { text: r`The point is $(x,y)=(\cos\theta,\sin\theta)$.` },
          { text: "The y-coordinate is the second number.", math: r`\sin\theta=\frac45` },
        ],
        distractors: [
          { value: "-3/5", misconception: "trig-values", feedback: "That is the x-coordinate, which is the cosine, not the sine." },
        ],
      },
    },
    { id: "u7-d2-cp2", afterSection: "special-triangles", question: { templateId: "u7.unit-circle-values.exact", difficulty: 1 } },
    {
      id: "u7-d2-cp3",
      afterSection: "whole-circle",
      question: {
        prompt: r`Find the exact value of $\cos135^\circ$.`,
        answer: { kind: "numeric", value: -Math.SQRT2 / 2, exact: "-sqrt(2)/2", display: r`-\frac{\sqrt2}{2}`, requireExact: true },
        answerDisplay: r`-\frac{\sqrt2}{2}`,
        inputHint: "Exact, e.g. -sqrt(3)/2",
        hints: [r`$135^\circ$ is in Quadrant II. Its reference angle is $45^\circ$.`, "In Quadrant II the x-coordinate is negative."],
        solution: [
          { text: r`Reference angle: $180^\circ-135^\circ=45^\circ$, and $\cos45^\circ=\dfrac{\sqrt2}{2}$.` },
          { text: "Cosine is the x-coordinate, negative in Quadrant II.", math: r`\cos135^\circ=-\frac{\sqrt2}{2}` },
        ],
        distractors: [
          { value: "sqrt(2)/2", misconception: "quadrant-sign", feedback: "The size is right but Quadrant II has a negative x-coordinate." },
          { value: "-1/2", misconception: "trig-values", feedback: r`$\frac12$ belongs to $30^\circ$ and $60^\circ$. At $45^\circ$ both coordinates are $\frac{\sqrt2}{2}$.` },
        ],
      },
    },
    { id: "u7-d2-cp4", afterSection: "whole-circle", question: { templateId: "u7.unit-circle-values.read-point", difficulty: 2 } },
    {
      id: "u7-d2-cp5",
      afterSection: "full-table",
      question: {
        prompt: r`Find the exact value of $\sin\dfrac{7\pi}{6}$.`,
        answer: { kind: "numeric", value: -0.5, exact: "-1/2", display: r`-\frac12`, lowestTerms: true },
        answerDisplay: r`-\frac12`,
        inputHint: "A fraction like -1/2",
        hints: [r`$\dfrac{7\pi}{6}$ is $\dfrac{\pi}{6}$ past $\pi$. Which quadrant?`, "Sine is the y-coordinate. Is it positive or negative there?"],
        solution: [
          { text: r`$\dfrac{7\pi}{6}=210^\circ$, in Quadrant III with reference angle $\dfrac{\pi}{6}$. $\sin\dfrac{\pi}{6}=\dfrac12$.` },
          { text: "The y-coordinate is negative in Quadrant III.", math: r`\sin\frac{7\pi}{6}=-\frac12` },
        ],
        distractors: [
          { value: "1/2", misconception: "quadrant-sign", feedback: "The y-coordinate is negative below the x-axis." },
          { value: "-sqrt(3)/2", misconception: "trig-values", feedback: r`At the $\frac{\pi}{6}$ family, sine is $\frac12$ and cosine is $\frac{\sqrt3}{2}$.` },
        ],
      },
    },
    { id: "u7-d2-cp6", afterSection: "units-and-axes", question: { templateId: "u7.unit-circle-values.exact", difficulty: 3 } },
    { id: "u7-d2-cp7", afterSection: "units-and-axes", question: { templateId: "u7.quadrant-signs.which-quadrant", difficulty: 2 } },
    { id: "u7-d2-cp8", afterSection: "units-and-axes", question: { templateId: "u7.trig-from-point.from-point", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: r`Swapping the coordinates: saying $\sin\theta$ is the x-coordinate.`,
      why: r`The unit circle is defined by $(x,y)=(\cos\theta,\sin\theta)$. Cosine is horizontal, sine is vertical.`,
      fix: r`Remember "$\cos$ comes first, like x". At $90^\circ$ the point is straight up, so $\sin=1$ and $\cos=0$.`,
      id: "trig-values",
    },
    {
      mistake: r`Losing the sign outside Quadrant I, such as $\sin\dfrac{7\pi}{6}=+\dfrac12$.`,
      why: "The reference angle gives only the size. The quadrant decides whether x and y are positive or negative.",
      fix: "After finding the size, ask: is the point left or right of the y-axis (cos sign), above or below the x-axis (sin sign)?",
      id: "quadrant-sign",
    },
    {
      mistake: r`Mixing up $30^\circ$ and $60^\circ$: giving $\sin60^\circ=\dfrac12$.`,
      why: r`The $30^\circ$ angle is close to the x-axis so the point is low (small sine, large cosine). At $60^\circ$ it is high.`,
      fix: r`Sine grows as you go up: $\sin30^\circ<\sin45^\circ<\sin60^\circ$, so $\tfrac12<\tfrac{\sqrt2}{2}<\tfrac{\sqrt3}{2}$.`,
      id: "trig-values",
    },
    {
      mistake: r`Reading $\cos270^\circ$ or $\sin180^\circ$ as $1$ or $-1$.`,
      why: "On the axes one coordinate is $0$. At $270^\\circ$ the point is $(0,-1)$ so the cosine (x) is $0$; at $180^\\circ$ the point is $(-1,0)$ so the sine (y) is $0$.",
      fix: "Sketch the point on the axis and read the coordinate you need.",
      id: "trig-values",
    },
    {
      mistake: r`Mismatching radian multiples, such as treating $\dfrac{5\pi}{6}$ as $\dfrac{5\pi}{3}$.`,
      why: r`The denominator tells the family of angle: sixths are multiples of $30^\circ$, thirds are multiples of $60^\circ$.`,
      fix: r`Convert to degrees as a check: $\dfrac{5\pi}{6}=150^\circ$ but $\dfrac{5\pi}{3}=300^\circ$.`,
      id: "degree-radian",
    },
    {
      mistake: r`Evaluating $\cos(30)$ in radian mode, or writing $\cos(30)$ when the angle is $30$ radians.`,
      why: "The calculator uses whatever angle mode it is in; the number $30$ means different angles in the two modes.",
      fix: r`Set the mode to match the problem, and write the degree symbol: $\cos30^\circ$.`,
      id: "degree-radian",
    },
  ],
  practice: {
    templateIds: [
      "u7.unit-circle-values.exact",
      "u7.unit-circle-values.read-point",
      "u7.unit-circle-values.combine",
      "u7.unit-circle-values.solve-angle",
      "u7.trig-from-point.from-point",
      "u7.trig-from-point.from-ratio",
      "u7.deg-rad.convert",
      "u7.deg-rad.match",
      "u7.reference-angles.find",
      "u7.quadrant-signs.which-quadrant",
      "u7.quadrant-signs.select-signs",
      "u7.coterminal.principal",
      "u7.pythagorean-identity.find-other",
      "u7.pythagorean-identity.true-statements",
    ],
  },
  mastery: {
    templateIds: [
      "u7.unit-circle-values.exact",
      "u7.unit-circle-values.read-point",
      "u7.deg-rad.convert",
      "u7.reference-angles.find",
      "u7.quadrant-signs.which-quadrant",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade gives a printed unit circle with all 16 special angles in degrees and radians (degrees in light grey inside) and the header "$\cos\theta=x$, $\sin\theta=y$, $(x,y)=(\text{cosine},\text{sine})$". Angles run counterclockwise from the positive x-axis, with radian denominators $6,4,3,2$.

In class students read the point off four sketches (one per quadrant), say which function equals $-\frac12$, and then evaluate 18 exact values of $\sin$ and $\cos$ in mixed degrees and radians. The homework converts $45^\circ,30^\circ,150^\circ,210^\circ$ and fills a table of degrees, radians and decimal radians (for example $\frac{\pi}{3}\approx1.047$). He tabulates only sine and cosine; tangent, reference angles and identities are not taught, so they appear below as supplemental topics.`,
  supplemental: [
    {
      title: "Reference angles and quadrant signs",
      reason: "Requested by the student and not explicit in Mr. Gloade's notes, which read values off the printed circle. This turns the circle into a method you can run in your head.",
      body: r`For an angle $\theta$ in $[0,2\pi)$, the reference angle $\alpha$ is the acute angle to the x-axis:

- Quadrant I: $\alpha=\theta$
- Quadrant II: $\alpha=\pi-\theta$ (or $180^\circ-\theta$)
- Quadrant III: $\alpha=\theta-\pi$ (or $\theta-180^\circ$)
- Quadrant IV: $\alpha=2\pi-\theta$ (or $360^\circ-\theta$)

The signs follow the coordinates. Sine is $y$, cosine is $x$, tangent is $y/x$. So Quadrant I: all positive. II: only sine positive. III: only tangent positive (both $x$ and $y$ are negative, so the quotient is positive). IV: only cosine positive. A mnemonic is **A**ll **S**tudents **T**ake **C**alculus, read counterclockwise from Quadrant I.

Example: $\cos\dfrac{5\pi}{3}$: Quadrant IV, $\alpha=2\pi-\dfrac{5\pi}{3}=\dfrac{\pi}{3}$, cosine positive there, so $\cos\dfrac{5\pi}{3}=\cos\dfrac{\pi}{3}=\dfrac12$.`,
    },
    {
      title: "Coterminal and negative angles",
      reason: "Angles beyond $360^\\circ$ or below $0$ appear on the NC Math 3 standards but not in Mr. Gloade's materials, which stay inside one turn.",
      body: r`Two angles are **coterminal** if they end at the same terminal side. Add or subtract full turns: $\theta\pm360^\circ k$ or $\theta\pm2\pi k$. Coterminal angles have identical sine, cosine and tangent.

- $\dfrac{13\pi}{6}-2\pi=\dfrac{\pi}{6}$, so $\sin\dfrac{13\pi}{6}=\sin\dfrac{\pi}{6}=\dfrac12$.
- A negative angle turns clockwise. $-50^\circ+360^\circ=310^\circ$. Likewise $-\dfrac{\pi}{4}$ is coterminal with $\dfrac{7\pi}{4}$, so $\cos\left(-\dfrac{\pi}{4}\right)=\dfrac{\sqrt2}{2}$.

When the angle is large, divide by a full turn and keep the remainder: $1000^\circ=2\cdot360^\circ+280^\circ$, so $1000^\circ$ is coterminal with $280^\circ$.`,
    },
    {
      title: "Tangent and the reciprocal functions",
      reason: "Tangent is on the NC Math 3 standards and in the question bank but the teacher's circle shows only sine and cosine.",
      body: r`Tangent is the slope of the terminal side, $\tan\theta=\dfrac{\sin\theta}{\cos\theta}=\dfrac{y}{x}$. So $\tan\dfrac{\pi}{3}=\dfrac{\sqrt3/2}{1/2}=\sqrt3$ and $\tan135^\circ=\dfrac{\sqrt2/2}{-\sqrt2/2}=-1$.

When $\cos\theta=0$ (at $90^\circ$ and $270^\circ$) the denominator is $0$, so $\tan\theta$ **does not exist** there. Tangent is $0$ when $\sin\theta=0$.

The reciprocal functions flip the ratio: $\csc\theta=\dfrac{1}{\sin\theta}$, $\sec\theta=\dfrac{1}{\cos\theta}$, $\cot\theta=\dfrac{\cos\theta}{\sin\theta}$. For example $\sec\dfrac{\pi}{3}=\dfrac{1}{1/2}=2$ and $\csc\dfrac{\pi}{4}=\dfrac{2}{\sqrt2}=\sqrt2$. Each one fails to exist wherever its denominator is $0$.`,
    },
    {
      title: "The Pythagorean identity",
      reason: "Identities are not in the teacher's materials but they are the fastest way to get the other function when only one is given.",
      body: r`Every point on the unit circle satisfies $x^2+y^2=1$. Replacing $x$ and $y$ gives the identity

$$\sin^2\theta+\cos^2\theta=1$$

Use it to find one function from the other, then use the quadrant to pick the sign. If $\sin\theta=\dfrac{5}{13}$ and $\theta$ is in Quadrant II, then $\cos^2\theta=1-\dfrac{25}{169}=\dfrac{144}{169}$, so $\cos\theta=\pm\dfrac{12}{13}$. Quadrant II has negative x, so $\cos\theta=-\dfrac{12}{13}$ and $\tan\theta=\dfrac{5/13}{-12/13}=-\dfrac{5}{12}$.`,
    },
    {
      title: "Trig values from a point or a ratio",
      reason: "The state standards ask for this (right-triangle style problems on the coordinate plane), but the teacher only uses points on the unit circle.",
      body: r`If the terminal side passes through any point $(x,y)\ne(0,0)$, let $r=\sqrt{x^2+y^2}$ (always positive). Then $\sin\theta=\dfrac{y}{r}$, $\cos\theta=\dfrac{x}{r}$, $\tan\theta=\dfrac{y}{x}$.

If instead a ratio and a quadrant are given, build a triangle. Suppose $\tan\theta=-\dfrac34$ with $\theta$ in Quadrant IV. In Quadrant IV $x>0$, $y<0$, so take $x=4$, $y=-3$, giving $r=5$. Then $\sin\theta=-\dfrac35$ and $\cos\theta=\dfrac45$.`,
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 7, Day 2",
      issue: "The guide gives $\\tan=\\dfrac{y}{x}$ with no exceptions.",
      correction: "$\\tan\\theta$ does not exist where $x=0$: at $\\dfrac{\\pi}{2}+k\\pi$ (the points $(0,\\pm1)$).",
    },
    {
      source: "U7D3 Radians and Degrees Homework.doc and the unit-circle worksheets (notation)",
      issue: r`Problems such as $\cos(30)$ or $\sin(270)$ omit the degree symbol, so the unit has to be guessed. Nothing in the material says whether $30$ means $30^\circ$ or $30$ radians.`,
      correction: r`In this app degrees are always written with the symbol ($\cos30^\circ$) and radians are written as multiples of $\pi$. A bare number in a calculator needs the calculator's mode to match.`,
    },
  ],
};
