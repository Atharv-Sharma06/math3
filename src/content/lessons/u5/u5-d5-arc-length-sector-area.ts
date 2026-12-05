import type { LessonContent } from "@/lib/content/types";
import { r, sectorFigure, table } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d5-arc-length-sector-area",
  objectives: [
    "I can find arc length as the fraction of the circumference given by the central angle over 360.",
    "I can find sector area as the same fraction of the circle's area.",
    "I can give exact answers in terms of pi and decimal answers rounded to the nearest tenth, with the right units.",
    "I can work backwards from an arc length or sector area to find an angle or radius.",
  ],
  intuition: r`A slice of pizza is the same fraction of the pizza's crust and of the pizza's area. The fraction is the central angle out of the full $360^\circ$. So arc length is that fraction of the circumference, and sector area is that fraction of the whole circle's area. Same fraction, different whole.`,
  vocabulary: [
    { term: "Arc length", definition: r`The distance along the curved part of the circle between two points, measured in length units (m, ft, in).` },
    { term: "Sector", definition: r`The region bounded by two radii and the arc between them, like a slice of pizza.` },
    { term: "Central angle", definition: r`The angle at the center of the circle that makes the arc or sector, in degrees.` },
    { term: "Exact answer", definition: r`An answer left in terms of $\pi$, such as $\tfrac{15\pi}{4}$ m.` },
    { term: "Arc measure vs arc length", definition: r`Arc measure is an angle in degrees; arc length is a distance in units. They are not the same thing.` },
  ],
  formulaIds: ["u5.arc-length", "u5.sector-area"],
  sections: [
    {
      id: "s1-fraction",
      title: "A slice is a fraction of the whole",
      body: r`Start with the fraction $\dfrac{\theta}{360^\circ}$. A $90^\circ$ angle is $\tfrac14$ of a circle, $60^\circ$ is $\tfrac16$, and $225^\circ$ simplifies to $\tfrac58$.

Simplify the fraction first. It keeps the numbers small and your answer exact.`,
      visual: { kind: "arc-sector-explorer", props: { units: "degrees" }, caption: r`Change the angle and radius and watch the arc length and sector area change by the same fraction.` },
    },
    {
      id: "s2-arc-length",
      title: "Arc length",
      body: r`The whole way around the circle is the circumference $2\pi r$. An arc takes only a fraction of that.

$$s = \frac{\theta}{360^\circ}\cdot 2\pi r$$

The answer is a **length**, so it carries units such as m, ft or in.`,
      visual: { kind: "diagram", diagram: sectorFigure(120, "r = 6", r`A $120^\circ$ central angle takes $\tfrac13$ of the circle, so the arc is $\tfrac13(12\pi) = 4\pi$.`) },
    },
    {
      id: "s3-sector-area",
      title: "Sector area",
      body: r`The whole disc has area $\pi r^2$. A sector takes the same fraction of it.

$$A = \frac{\theta}{360^\circ}\cdot \pi r^{2}$$

The answer is an **area**, so units are squared: m$^2$, ft$^2$, in$^2$.`,
      callout: { tone: "warning", text: r`Only the area formula squares the radius. Arc length uses $2\pi r$ (no square), sector area uses $\pi r^2$.` },
    },
    {
      id: "s4-exact-rounded",
      title: "Exact answers, rounded answers and units",
      body: r`Mr. Gloade's practice alternates two kinds of sets. For **exact** answers, leave $\pi$ in the answer and simplify the fraction (for example $\tfrac{15\pi}{4}$ m). For **rounded** answers, keep $\pi$ in your calculator until the very end and round once, to the nearest tenth.

If the problem gives a **diameter**, halve it before using either formula.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Quantity", "Formula", "Units"],
          [
            ["Arc length", "(θ/360) · 2πr", "m, ft, in"],
            ["Sector area", "(θ/360) · πr²", "m², ft², in²"],
            ["Arc measure", "equals the central angle", "degrees"],
          ],
        ),
      },
    },
    {
      id: "s5-backwards",
      title: "Working backwards",
      body: r`If you are given an arc or an area, set the formula equal to it and solve for the missing angle or radius.

A neat shortcut: divide the given arc by the full circumference (or the sector by the full area). The quotient is the fraction $\tfrac{\theta}{360}$, so $\theta = 360\times$ that fraction.`,
    },
  ],
  examples: [
    {
      id: "e1-arc-easy",
      title: "A friendly arc",
      difficulty: 1,
      problem: r`Find the exact length of an arc with a central angle of $60^\circ$ in a circle of radius $6$ cm.`,
      steps: [
        { text: r`Write the fraction of the circle and simplify it.`, math: r`\tfrac{60}{360} = \tfrac16` },
        { text: r`The circumference is $2\pi r$.`, math: r`2\pi(6) = 12\pi` },
        { text: r`Multiply the fraction by the circumference.`, math: r`s = \tfrac16\cdot 12\pi = 2\pi\ \text{cm}` },
      ],
      answer: r`$2\pi$ cm, about $6.3$ cm.`,
    },
    {
      id: "e2-arc-fraction",
      title: "Arc length with a messier fraction",
      difficulty: 2,
      problem: r`Find the exact arc length, and the length to the nearest tenth, for a $150^\circ$ arc in a circle of radius $12$ ft.`,
      steps: [
        { text: r`Simplify the fraction: divide top and bottom by $30$.`, math: r`\tfrac{150}{360} = \tfrac{5}{12}` },
        { text: r`Circumference of the full circle.`, math: r`2\pi(12) = 24\pi` },
        { text: r`Multiply. The $12$ cancels with the $24$.`, math: r`s = \tfrac{5}{12}\cdot 24\pi = 10\pi\ \text{ft}` },
        { text: r`For the decimal, multiply $10$ by $\pi$ only now.`, math: r`10\pi \approx 31.4\ \text{ft}` },
      ],
      answer: r`$10\pi$ ft, about $31.4$ ft.`,
    },
    {
      id: "e3-sector",
      title: "Sector area",
      difficulty: 2,
      problem: r`Find the exact area and the area to the nearest tenth of a sector with central angle $135^\circ$ in a circle of radius $10$ m.`,
      steps: [
        { text: r`Simplify the fraction: divide by $45$.`, math: r`\tfrac{135}{360} = \tfrac38` },
        { text: r`Area of the full circle.`, math: r`\pi(10)^2 = 100\pi` },
        { text: r`Multiply the fraction by the area.`, math: r`A = \tfrac38\cdot 100\pi = \tfrac{300\pi}{8} = \tfrac{75\pi}{2}\ \text{m}^2` },
        { text: r`Decimal, using the calculator's $\pi$.`, math: r`\tfrac{75\pi}{2} \approx 117.8\ \text{m}^2` },
      ],
      answer: r`$\dfrac{75\pi}{2}$ m$^2$, about $117.8$ m$^2$.`,
    },
    {
      id: "e4-diameter",
      title: "A diameter is given",
      difficulty: 3,
      problem: r`A circle has diameter $18$ in. Find the exact length of a $225^\circ$ arc.`,
      steps: [
        { text: r`Diameter is $18$, so the radius is half of that. Using $18$ as $r$ is a classic mistake.`, math: r`r = 9` },
        { text: r`Simplify the fraction: divide by $45$.`, math: r`\tfrac{225}{360} = \tfrac58` },
        { text: r`Circumference.`, math: r`2\pi(9) = 18\pi` },
        { text: r`Multiply.`, math: r`s = \tfrac58\cdot 18\pi = \tfrac{90\pi}{8} = \tfrac{45\pi}{4}\ \text{in}` },
      ],
      answer: r`$\dfrac{45\pi}{4}$ in, about $35.3$ in.`,
    },
    {
      id: "e5-radius-from-arc",
      title: "Find the radius from an arc",
      difficulty: 4,
      problem: r`A $140^\circ$ arc has length $7\pi$ cm. Find the radius.`,
      steps: [
        { text: r`Simplify the fraction.`, math: r`\tfrac{140}{360} = \tfrac{7}{18}` },
        { text: r`Write the arc length formula with the unknown radius.`, math: r`7\pi = \tfrac{7}{18}\cdot 2\pi r` },
        { text: r`Simplify the right side.`, math: r`7\pi = \tfrac{7\pi r}{9}` },
        { text: r`Divide both sides by $7\pi$ and then multiply by $9$.`, math: r`1 = \tfrac{r}{9} \;\Rightarrow\; r = 9` },
        { text: r`Check: $\tfrac{7}{18}\cdot 2\pi\cdot 9 = 7\pi$.` },
      ],
      answer: r`$r = 9$ cm.`,
    },
    {
      id: "e6-angle-from-area",
      title: "Find the angle from an area",
      difficulty: 4,
      problem: r`A sector of a circle with radius $8$ cm has area $24\pi$ cm$^2$. Find its central angle and its arc length.`,
      steps: [
        { text: r`The whole circle has area $\pi(8)^2 = 64\pi$.`, math: r`\text{full area} = 64\pi` },
        { text: r`The sector is this fraction of the circle.`, math: r`\tfrac{24\pi}{64\pi} = \tfrac38` },
        { text: r`The central angle is that fraction of $360^\circ$.`, math: r`\theta = \tfrac38\cdot 360^\circ = 135^\circ` },
        { text: r`The arc length is the same fraction of the circumference $16\pi$.`, math: r`s = \tfrac38\cdot 16\pi = 6\pi\ \text{cm}` },
      ],
      answer: r`$\theta = 135^\circ$ and the arc length is $6\pi$ cm.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-arc",
      afterSection: "s2-arc-length",
      question: {
        prompt: r`Find the exact length of a $40^\circ$ arc in a circle of radius $9$ in. Enter your answer in terms of $\pi$, for example 3pi.`,
        answer: { kind: "numeric", value: 2 * Math.PI, exact: "2*pi", display: r`2\pi`, requireExact: true },
        answerDisplay: r`2\pi\text{ in}`,
        hints: [r`The fraction is $\tfrac{40}{360} = \tfrac19$.`, r`The circumference is $2\pi(9) = 18\pi$.`],
        solution: [
          { text: r`Fraction of the circle times the circumference.`, math: r`\tfrac19\cdot 18\pi = 2\pi` },
        ],
        inputHint: r`Use pi, for example 2pi`,
        distractors: [
          { value: "18pi", misconception: "formula-confusion", feedback: r`That is the whole circumference. Multiply by the fraction $\tfrac19$ first.` },
        ],
      },
    },
    {
      id: "c2-sector",
      afterSection: "s3-sector-area",
      question: {
        prompt: r`A sector has central angle $300^\circ$ in a circle of radius $6$ m. Find its area to the nearest tenth of a square meter.`,
        answer: { kind: "numeric", value: 30 * Math.PI, places: 1, display: r`94.2` },
        answerDisplay: r`94.2\text{ m}^2`,
        hints: [r`$\tfrac{300}{360} = \tfrac56$.`, r`The full area is $\pi(6)^2 = 36\pi$.`],
        solution: [
          { text: r`Fraction of the full area.`, math: r`\tfrac56\cdot 36\pi = 30\pi` },
          { text: r`Use the calculator once at the end.`, math: r`30\pi \approx 94.2` },
        ],
        distractors: [
          { value: "31.4", misconception: "formula-confusion", feedback: r`That is the arc length $\tfrac56(12\pi) = 10\pi$. The question asks for area.` },
        ],
        inputHint: r`Round to the nearest tenth`,
      },
    },
    { id: "c3-exact-gen", afterSection: "s4-exact-rounded", question: { templateId: "u5.arc-length.exact", difficulty: 2 } },
    { id: "c4-sector-gen", afterSection: "s4-exact-rounded", question: { templateId: "u5.sector-area.exact", difficulty: 2 } },
    { id: "c5-back", afterSection: "s5-backwards", question: { templateId: "u5.arc-length.solve-back", difficulty: 4 } },
  ],
  misconceptions: [
    {
      mistake: r`Using the area formula $\pi r^2$ for arc length, or the circumference $2\pi r$ for sector area.`,
      why: r`Length and area are different quantities with different formulas.`,
      fix: r`Ask what the answer is measured in: a length (units) uses $2\pi r$; an area (square units) uses $\pi r^2$.`,
      id: "formula-confusion",
    },
    {
      mistake: r`Using the diameter in place of the radius.`,
      why: r`Both formulas are written with the radius. A diameter doubles every answer (and quadruples an area).`,
      fix: r`Circle the word radius or diameter in the problem. Halve a diameter first.`,
      id: "radius-diameter",
    },
    {
      mistake: r`Writing sector area in linear units, or arc length in square units.`,
      why: r`Area is measured in square units, length in plain units.`,
      fix: r`Put the unit on every final answer and look at its exponent.`,
    },
    {
      mistake: r`Rounding $\pi$ (to $3.14$) or the fraction early, then multiplying.`,
      why: r`Early rounding builds up error and may change the tenths digit.`,
      fix: r`Leave $\pi$ in your calculation until the last step, and round once.`,
      id: "rounding",
    },
    {
      mistake: r`Confusing arc length with arc measure.`,
      why: r`The arc measure is the central angle, in degrees. The arc length is a distance.`,
      fix: r`If the answer is in degrees it is a measure; if it is in feet or meters it is a length.`,
    },
    {
      mistake: r`Leaving the fraction unsimplified, for example $\tfrac{225}{360}$.`,
      why: r`Large numbers hide cancellations and invite arithmetic slips.`,
      fix: r`Divide by the greatest common factor: $\tfrac{225}{360} = \tfrac58$.`,
      id: "fraction-arithmetic",
    },
  ],
  practice: {
    templateIds: [
      "u5.arc-length.exact",
      "u5.arc-length.applied",
      "u5.arc-length.solve-back",
      "u5.sector-area.exact",
      "u5.sector-area.applied",
      "u5.sector-area.solve-back",
      "u4.circle-measures.formulas",
    ],
  },
  mastery: {
    templateIds: ["u5.arc-length.exact", "u5.arc-length.applied", "u5.sector-area.exact", "u5.sector-area.applied"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Problems are Kuta-style: a radius with units (m, ft, km, yd, in, mi) and a central angle in degrees (30, 45, 60, 90, 120, 135, 150, 210, 225, 240, 255, 270, 300, 315). Practice alternates sets that say "exact" (leave $\pi$, for example $\tfrac{15\pi}{4}$ m for a $45^\circ$ arc with radius $15$ m, or $\tfrac{289\pi}{3}$ m$^2$ for a $120^\circ$ sector with radius $17$ m) and sets that say "round to the nearest tenth." Units go on every answer. The review sheet includes an exact arc length with radius $11$ km and $225^\circ$, and an exact sector area with radius $13$ km and $210^\circ$.

Only degrees are used here. Arc length and sector area in radians ($s = r\theta$ and $A = \tfrac12 r^2\theta$) come back in Unit 7. The page offers a lesson video only, so the worked examples in this app are original.`,
  supplemental: [
    {
      title: "Perimeter of a sector",
      body: r`A sector's boundary has three parts: two radii and the arc. So its perimeter is $P = 2r + s$. For $r = 9$ and $\theta = 120^\circ$ the arc is $\tfrac13(18\pi) = 6\pi$, so $P = 18 + 6\pi \approx 36.8$.`,
      reason: r`Perimeter questions about a "slice" appear in applications (fencing a sprinkler region), but the notes cover only arc length and area.`,
    },
  ],
};
