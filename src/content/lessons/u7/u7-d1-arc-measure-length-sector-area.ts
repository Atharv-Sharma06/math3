import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u7-d1-arc-measure-length-sector-area",
  objectives: [
    "I can explain what a radian is: the central angle whose arc is exactly one radius long.",
    "I can convert between degrees and radians in both directions using $\\frac{\\pi}{180}$ and $\\frac{180}{\\pi}$.",
    "I can tell arc measure (an angle) from arc length (a distance) and find arc length with $s=\\theta r$.",
    "I can find sector area with $A=\\tfrac12\\theta r^2$ and solve for $r$ or $\\theta$ when they are unknown.",
  ],
  intuition: r`Degrees chop a circle into 360 arbitrary pieces. Radians measure an angle by something the circle already has: its own radius. Lay a piece of string the length of the radius along the edge of the circle, and the angle it opens up at the center is **one radian**. Because the circumference is $2\pi$ radii long, a full turn is $2\pi$ radians, and that is why $\pi$ keeps showing up. With radians, arc length and sector area need no conversion factors at all.`,
  vocabulary: [
    { term: "Central angle", definition: r`An angle whose vertex is the center of the circle. Its sides meet the circle at the ends of an arc.` },
    { term: "Radian", definition: r`The angle at the center that cuts off an arc exactly as long as the radius. A full turn is $2\pi$ radians, so $\pi$ radians $=180^\circ$.` },
    { term: "Arc measure", definition: r`The size of the central angle that cuts off the arc. It is an ANGLE, usually written in degrees in geometry and in radians in this unit.` },
    { term: "Arc length", definition: r`The distance along the curve of the circle between the arc's endpoints. It is a LENGTH, measured in cm, ft, etc.` },
    { term: "Sector", definition: r`The pizza-slice region bounded by two radii and the arc between them.` },
    { term: "Subtend", definition: r`An arc is subtended by a central angle when the angle's sides pass through the arc's endpoints.` },
  ],
  formulaIds: ["u7.deg-to-rad", "u7.rad-to-deg", "u7.arc-length-radians", "u7.sector-area-radians", "u7.sector-area-arc"],
  sections: [
    {
      id: "what-is-radian",
      title: "What is a radian?",
      body: r`Take a circle with radius $r$. Wrap a string of length $r$ along the circle. The angle at the center that this arc subtends is **1 radian**, about $57.3^\circ$.

A full circle has circumference $2\pi r$, which is $2\pi$ radii. So a full turn is $2\pi$ radians, a half turn is $\pi$ radians, and a quarter turn is $\dfrac{\pi}{2}$ radians. Drag the explorer to see how many radii of arc fit around.`,
      visual: { kind: "radian-explorer", caption: r`One radian is the angle where the arc length equals the radius. About $6.28$ of them make a full circle.` },
    },
    {
      id: "convert",
      title: "Converting between degrees and radians",
      body: r`Since $180^\circ=\pi$ radians, the two conversion factors are both equal to $1$:

- degrees to radians: multiply by $\dfrac{\pi}{180}$
- radians to degrees: multiply by $\dfrac{180}{\pi}$

A quick check: when you convert **to** radians, the answer should contain $\pi$. When you convert **to** degrees, the $\pi$ should cancel and disappear.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Degrees", "Radians", "Degrees", "Radians"],
          rows: [
            [r`$30^\circ$`, r`$\dfrac{\pi}{6}$`, r`$180^\circ$`, r`$\pi$`],
            [r`$45^\circ$`, r`$\dfrac{\pi}{4}$`, r`$210^\circ$`, r`$\dfrac{7\pi}{6}$`],
            [r`$60^\circ$`, r`$\dfrac{\pi}{3}$`, r`$270^\circ$`, r`$\dfrac{3\pi}{2}$`],
            [r`$90^\circ$`, r`$\dfrac{\pi}{2}$`, r`$315^\circ$`, r`$\dfrac{7\pi}{4}$`],
            [r`$120^\circ$`, r`$\dfrac{2\pi}{3}$`, r`$330^\circ$`, r`$\dfrac{11\pi}{6}$`],
            [r`$150^\circ$`, r`$\dfrac{5\pi}{6}$`, r`$360^\circ$`, r`$2\pi$`],
          ],
          caption: "Some of the angles you will use all unit. Notice each radian value is just the degree value as a fraction of 180, times pi.",
        },
      },
      callout: { tone: "teacher", text: r`Mr. Gloade does the conversion as a side calculation, $\theta=\text{deg}\cdot\dfrac{\pi}{180}$, and leaves the answer as an exact multiple of $\pi$. He does not turn it into a decimal.` },
    },
    {
      id: "measure-vs-length",
      title: "Arc measure is not arc length",
      body: r`These two sound alike but are different kinds of quantity. **Arc measure** is the central angle, in degrees or radians. **Arc length** is how far you would walk along the arc, in cm, inches, miles.

When the central angle $\theta$ is in radians, the arc length is just

$$s=\theta r$$

because $\theta$ already counts "how many radii of arc". So an angle of $2$ radians on a circle of radius $5$ cuts an arc of length $10$.`,
      visual: { kind: "arc-sector-explorer", props: { units: "radians" }, caption: r`Change the angle and the radius. Arc length is $\theta r$ when $\theta$ is in radians.` },
      callout: { tone: "warning", text: r`$s=\theta r$ only works with $\theta$ in **radians**. With $\theta=60$ degrees, $s=60r$ is meaningless. Convert to $\dfrac{\pi}{3}$ first.` },
    },
    {
      id: "solve-arc",
      title: "Solving for the radius or the angle",
      body: r`The formula $s=\theta r$ links three numbers, so you can find any one from the other two:

- length: $s=\theta r$
- radius: $r=\dfrac{s}{\theta}$
- angle: $\theta=\dfrac{s}{r}$ (in radians; multiply by $\dfrac{180}{\pi}$ if the problem wants degrees)

Watch for a **diameter**: halve it first. And when the unknown is a radius, it is a length, so it carries length units, not degrees.`,
      callout: { tone: "tip", text: r`When $\pi$ appears on both sides, it cancels. In $88\pi=\dfrac{4\pi}{9}r$ divide both sides by $\dfrac{4\pi}{9}$ and you get $r=88\cdot\dfrac94=198$. Do not cancel it only from one side.` },
    },
    {
      id: "sector-area",
      title: "Sector area",
      body: r`A sector is a fraction of the whole disk. The fraction is $\dfrac{\theta}{2\pi}$ of the circle, so its area is $\dfrac{\theta}{2\pi}\cdot\pi r^2$, which simplifies to

$$A=\tfrac12\,\theta\,r^2$$

Again $\theta$ must be in radians, and only the radius is squared. Because $s=\theta r$, you can also write $A=\tfrac12 r s$: a sector behaves like a triangle with base $s$ and height $r$.`,
      callout: { tone: "tip", text: r`Sanity check: for a full circle $\theta=2\pi$, the formula gives $\tfrac12\cdot2\pi\cdot r^2=\pi r^2$. It matches the area of a whole circle.` },
    },
  ],
  examples: [
    {
      id: "u7-d1-ex1",
      title: "Convert both ways",
      difficulty: 1,
      problem: r`Convert $150^\circ$ to radians and $\dfrac{5\pi}{4}$ radians to degrees.`,
      steps: [
        { text: "To go from degrees to radians, multiply by $\\pi/180$.", math: r`150\cdot\frac{\pi}{180}=\frac{150\pi}{180}` },
        { text: "Reduce the fraction. Both $150$ and $180$ divide by $30$.", math: r`\frac{150\pi}{180}=\frac{5\pi}{6}` },
        { text: "To go from radians to degrees, multiply by $180/\pi$. The $\\pi$ cancels.", math: r`\frac{5\pi}{4}\cdot\frac{180}{\pi}=\frac{5\cdot180}{4}` },
        { text: "Simplify: $180\\div4=45$, and $5\\cdot45=225$.", math: r`225^\circ` },
      ],
      answer: r`$150^\circ=\dfrac{5\pi}{6}$ radians and $\dfrac{5\pi}{4}$ radians $=225^\circ$.`,
    },
    {
      id: "u7-d1-ex2",
      title: "Arc length from a degree angle",
      difficulty: 2,
      problem: r`A central angle of $75^\circ$ cuts an arc on a circle of radius $12$ cm. Find the arc length.`,
      steps: [
        { text: "The angle is in degrees, so convert it to radians first.", math: r`\theta=75\cdot\frac{\pi}{180}=\frac{5\pi}{12}` },
        { text: "Use $s=\\theta r$ with the radian angle.", math: r`s=\frac{5\pi}{12}\cdot12` },
        { text: "The $12$s cancel.", math: r`s=5\pi` },
      ],
      answer: r`$s=5\pi$ cm, about $15.71$ cm.`,
    },
    {
      id: "u7-d1-ex3",
      title: "Find the central angle in degrees",
      difficulty: 3,
      problem: r`An arc of length $8\pi$ inches lies on a circle with diameter $36$ inches. Find the central angle in degrees.`,
      steps: [
        { text: "The formula needs the radius, not the diameter. Halve it.", math: r`r=\frac{36}{2}=18` },
        { text: "Solve $s=\\theta r$ for $\\theta$.", math: r`\theta=\frac{s}{r}=\frac{8\pi}{18}=\frac{4\pi}{9}` },
        { text: "The problem asks for degrees, so multiply by $180/\\pi$.", math: r`\frac{4\pi}{9}\cdot\frac{180}{\pi}=\frac{4\cdot180}{9}=80` },
        { text: "Check: $80^\circ$ is $\\tfrac{80}{360}=\\tfrac29$ of a circle, and $\\tfrac29$ of the circumference $36\\pi$ is $8\\pi$.", math: r`\frac29\cdot36\pi=8\pi\ \checkmark` },
      ],
      answer: r`The central angle is $80^\circ$ (that is $\dfrac{4\pi}{9}$ radians).`,
    },
    {
      id: "u7-d1-ex4",
      title: "Sector area, then arc length",
      difficulty: 4,
      problem: r`A sector has area $10\pi$ in$^2$ and radius $6$ in. Find the central angle in degrees and the arc length.`,
      steps: [
        { text: "Start from the sector-area formula and substitute what we know.", math: r`10\pi=\tfrac12\,\theta\,(6)^2=18\theta` },
        { text: "Solve for $\\theta$ in radians.", math: r`\theta=\frac{10\pi}{18}=\frac{5\pi}{9}` },
        { text: "Convert to degrees.", math: r`\frac{5\pi}{9}\cdot\frac{180}{\pi}=100^\circ` },
        { text: "Now use the arc-length formula with the radian angle.", math: r`s=\theta r=\frac{5\pi}{9}\cdot6=\frac{10\pi}{3}` },
        { text: "Check with $A=\\tfrac12rs$: it should give $10\\pi$.", math: r`\tfrac12\cdot6\cdot\frac{10\pi}{3}=10\pi\ \checkmark` },
      ],
      answer: r`$\theta=100^\circ=\dfrac{5\pi}{9}$ radians and $s=\dfrac{10\pi}{3}$ in, about $10.47$ in.`,
    },
    {
      id: "u7-d1-ex5",
      title: "Which slice is bigger?",
      difficulty: 5,
      problem: r`Pizza A has a $14$-inch diameter and is cut into $8$ equal slices. Pizza B has a $10$-inch diameter and is cut into $6$ equal slices. Which slice has more area, and how long is the crust edge of a slice of pizza A?`,
      steps: [
        { text: "For each pizza the central angle of one slice is a full turn divided by the number of slices.", math: r`\theta_A=\frac{2\pi}{8}=\frac{\pi}{4},\qquad \theta_B=\frac{2\pi}{6}=\frac{\pi}{3}` },
        { text: "Radii are half the diameters: $7$ in and $5$ in. Compute the sector area of A.", math: r`A_A=\tfrac12\cdot\frac{\pi}{4}\cdot7^2=\frac{49\pi}{8}\approx19.24` },
        { text: "Sector area of B.", math: r`A_B=\tfrac12\cdot\frac{\pi}{3}\cdot5^2=\frac{25\pi}{6}\approx13.09` },
        { text: "Compare. A slice of pizza A has about $6.15$ more square inches.", math: r`19.24>13.09` },
        { text: "The crust edge is the arc length of slice A.", math: r`s=\theta r=\frac{\pi}{4}\cdot7=\frac{7\pi}{4}\approx5.50\text{ in}` },
      ],
      answer: r`Pizza A's slice is bigger: $\dfrac{49\pi}{8}\approx19.24$ in$^2$ versus $\dfrac{25\pi}{6}\approx13.09$ in$^2$. Its crust edge is $\dfrac{7\pi}{4}\approx5.50$ in.`,
    },
  ],
  checkpoints: [
    {
      id: "u7-d1-cp1",
      afterSection: "convert",
      question: {
        prompt: r`Convert $210^\circ$ to radians. Give an exact answer in simplest form.`,
        answer: { kind: "numeric", value: (7 * Math.PI) / 6, exact: "7pi/6", display: r`\frac{7\pi}{6}`, requireExact: true, lowestTerms: true },
        answerDisplay: r`\frac{7\pi}{6}`,
        inputHint: "Type pi for π, e.g. 7pi/6",
        hints: [r`Multiply by $\dfrac{\pi}{180}$.`, r`$\dfrac{210}{180}$ reduces by dividing both by $30$.`],
        solution: [
          { text: "Multiply by the degrees-to-radians factor.", math: r`210\cdot\frac{\pi}{180}=\frac{210\pi}{180}` },
          { text: "Reduce by $30$.", math: r`\frac{7\pi}{6}` },
        ],
        distractors: [
          { value: "7pi/12", misconception: "degree-radian", feedback: r`That would be $105^\circ$. Divide by $180$, not $360$.` },
          { value: "6pi/7", misconception: "fraction-arithmetic", feedback: "The fraction is flipped. Degrees go over 180." },
        ],
      },
    },
    { id: "u7-d1-cp2", afterSection: "convert", question: { templateId: "u7.deg-rad.convert", difficulty: 2 } },
    {
      id: "u7-d1-cp3",
      afterSection: "measure-vs-length",
      question: {
        prompt: r`A circle has radius $9$ m. Find the length of an arc cut by a central angle of $40^\circ$. Give the exact value in meters.`,
        answer: { kind: "numeric", value: 2 * Math.PI, exact: "2pi", display: r`2\pi`, requireExact: true },
        answerDisplay: r`2\pi\text{ m}`,
        inputHint: "Exact, e.g. 3pi",
        hints: [r`Convert $40^\circ$ to radians first.`, r`$40\cdot\dfrac{\pi}{180}=\dfrac{2\pi}{9}$. Then $s=\theta r$.`],
        solution: [
          { text: "Convert the angle.", math: r`\theta=40\cdot\frac{\pi}{180}=\frac{2\pi}{9}` },
          { text: "Multiply by the radius.", math: r`s=\frac{2\pi}{9}\cdot9=2\pi` },
        ],
        distractors: [
          { value: "360", misconception: "degree-radian", feedback: r`You multiplied $40\cdot9$ using degrees. The angle must be in radians for $s=\theta r$.` },
          { value: "4pi", misconception: "radius-diameter", feedback: "Check that you used the radius, not twice the radius." },
        ],
      },
    },
    { id: "u7-d1-cp4", afterSection: "solve-arc", question: { templateId: "u7.arc-length-radians.find-s", difficulty: 2 } },
    { id: "u7-d1-cp5", afterSection: "sector-area", question: { templateId: "u7.sector-area-radians.find-area", difficulty: 2 } },
    { id: "u7-d1-cp6", afterSection: "sector-area", question: { templateId: "u7.sector-area-radians.find-unknown", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Plugging degrees straight into $s=\theta r$ or $A=\tfrac12\theta r^2$, for example $s=60\cdot6$.`,
      why: r`Both formulas are derived from the definition of a radian, so they only work when $\theta$ counts radians.`,
      fix: r`Convert first: $60^\circ=\dfrac{\pi}{3}$. Put that side calculation next to the problem before you touch the formula.`,
      id: "degree-radian",
    },
    {
      mistake: r`Using the diameter as $r$.`,
      why: r`Both formulas are built on the radius, the distance from the center to the circle.`,
      fix: "Underline whether the problem says radius or diameter. If it is a diameter, halve it first.",
      id: "radius-diameter",
    },
    {
      mistake: r`Multiplying by the wrong conversion factor, giving something like $\dfrac{\pi^2}{4}$ or a degree answer that still has $\pi$.`,
      why: r`Only one of the factors cancels the unit you are leaving. Degrees must cancel when converting to radians, and $\pi$ must cancel when converting to degrees.`,
      fix: r`Radians answer: contains $\pi$. Degrees answer: no $\pi$. If that is not true, flip the factor.`,
      id: "degree-radian",
    },
    {
      mistake: r`Forgetting the $\tfrac12$ in sector area, or squaring $\theta$ instead of $r$.`,
      why: r`Sector area is half of $\theta r^2$ because it is $\dfrac{\theta}{2\pi}$ of $\pi r^2$. The square comes from area being two-dimensional, so it belongs on the length $r$.`,
      fix: r`Test with $\theta=2\pi$: the formula must give $\pi r^2$.`,
      id: "formula-confusion",
    },
    {
      mistake: "Treating arc measure and arc length as the same quantity.",
      why: "Arc measure is an angle, arc length is a distance. A $90^\\circ$ arc on a small circle is shorter than a $90^\\circ$ arc on a big circle, but both have the same measure.",
      fix: "Ask: is the answer an angle (no length unit) or a distance (cm, in, ft)? Pick the formula to match.",
      id: "concept-misread",
    },
    {
      mistake: r`Writing a radius or arc length with a degree symbol, such as $r=30^\circ$.`,
      why: "A radius is a length. Degrees measure angles only.",
      fix: "Attach length units to lengths and degrees (or nothing, for radians) to angles.",
      id: "concept-misread",
    },
  ],
  practice: {
    templateIds: [
      "u7.deg-rad.convert",
      "u7.deg-rad.match",
      "u7.arc-length-radians.find-s",
      "u7.arc-length-radians.find-unknown",
      "u7.arc-length-radians.application",
      "u7.sector-area-radians.find-area",
      "u7.sector-area-radians.find-unknown",
    ],
  },
  mastery: {
    templateIds: [
      "u7.deg-rad.convert",
      "u7.arc-length-radians.find-s",
      "u7.arc-length-radians.find-unknown",
      "u7.sector-area-radians.find-area",
      "u7.sector-area-radians.find-unknown",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade opens with a fill-in sheet: so far angles were in degrees, a new unit is the radian, and one radian is the angle where arc length equals the radius. He writes the two conversion boxes (multiply by $\dfrac{\pi}{180}$ or $\dfrac{180}{\pi}$) and always does the degree-to-radian conversion as a side calculation before plugging into a formula.

He writes arc length as $s=\theta r$ and sector area as $A=\tfrac12\theta r^2$, labelling $\theta$ as the "central angle written in radians". Answers stay exact (for example $\dfrac{35\pi}{9}$), and a central-angle answer is converted back to degrees when the question asks for degrees. He underlines the keywords in each word problem to decide whether it is arc measure, arc length or sector area. The homework includes reverse problems (given length find radius, given area find angle) and a pizza-slice comparison.`,
  corrections: [
    {
      source: "Your study guide — Vocabulary glossary, “Radian”",
      issue: "The glossary says a radian is an \"angle measure where $\\pi=180^\\circ$\".",
      correction: "A radian is the measure of a central angle whose arc length equals the radius. $\\pi$ radians $=180^\\circ$.",
    },
    {
      source: "Day 1 Arc Measure.Length and Sector Area Notes key.pdf, p.2, arc-length example 3",
      issue: r`The radius is found as $r=30$ and written with a degree symbol, as if it were an angle.`,
      correction: r`A radius is a length. It should be written $r=30$ in the figure's length units, with no degree symbol.`,
    },
    {
      source: "Day 1 Arc Measure.Length and Sector Area Notes key.pdf, p.3, sector-area example 7",
      issue: r`The work starts from $S=\theta r$ (the arc-length formula) although the problem is about sector area, and the last line reads like $\dfrac{900\pi}{180\pi}$, which would equal $5$ rather than $50$. The answer $50^\circ$ is correct.`,
      correction: r`Start from $A=\tfrac12\theta r^2$: $5\pi=18\theta$, so $\theta=\dfrac{5\pi}{18}$ rad $=50^\circ$.`,
    },
    {
      source: "Day 1 Arc Measure.Length and Sector Area Notes key.pdf, p.2, comparison box",
      issue: r`The box says arc measure "is in degrees". That is a convention, not a rule: arc measure is the central angle and can be written in radians, which this very unit introduces.`,
      correction: r`Arc measure is an angle measure (degrees in geometry, radians here). Arc length is a distance.`,
    },
  ],
};
