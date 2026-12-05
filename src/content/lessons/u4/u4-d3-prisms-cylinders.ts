import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u4-d3-prisms-cylinders",
  objectives: [
    "I can identify the bases, lateral faces and height of a right prism or cylinder.",
    "I can find lateral area, total surface area and volume of prisms and cylinders using $LA=Ph$, $SA=Ph+2B$ and $V=Bh$.",
    "I can find a missing base dimension with the Pythagorean theorem before computing area or volume.",
    "I can find the volume of a composite solid by adding or subtracting simpler solids.",
  ],
  intuition:
    "A prism or cylinder is a flat shape (the base) pushed straight up through a height. Stack $h$ layers of the base and you have the volume: $V=B\\cdot h$. Unroll the sides and you get one big rectangle as wide as the base's perimeter and as tall as the solid, so the lateral area is $P\\cdot h$. Two bases cap the top and bottom. Every formula in this lesson is that one picture.",
  vocabulary: [
    { term: "Prism", definition: "A solid with two congruent, parallel bases joined by rectangles (in a right prism). It is named by its base: a triangular prism has triangle bases." },
    { term: "Cylinder", definition: "A solid with two congruent, parallel circular bases and a curved side." },
    { term: "Lateral face / lateral area", definition: "The side faces, not including the bases. The lateral area $LA$ is the total area of the sides." },
    { term: "Base area $B$", definition: "The area of ONE base. A solid has two bases." },
    { term: "Height $h$", definition: "The perpendicular distance between the two bases. In a right solid it equals the length of a lateral edge." },
    { term: "Right solid", definition: "A solid whose lateral edges are perpendicular to the bases. The formulas in this lesson are for right prisms and right cylinders." },
    { term: "Composite solid", definition: "A solid made by joining or removing simpler solids." },
  ],
  formulaIds: [
    "u4.prism-lateral-area",
    "u4.prism-surface-area",
    "u4.prism-volume",
    "u4.cylinder-lateral-area",
    "u4.cylinder-surface-area",
    "u4.cylinder-volume",
    "u4.rect-prism-surface-area",
    "u4.rect-prism-volume",
    "u4.pythagorean",
    "u4.triangle-area",
    "u4.washer-volume",
  ],
  sections: [
    {
      id: "anatomy",
      title: "Bases, sides and height",
      body:
        "Every prism has two identical bases on opposite ends and rectangular side faces. Every cylinder has two circular bases and one curved side.\n\nThe **height** is the straight, perpendicular distance between the bases, not the slanted side of a base triangle. Rotate the cylinder and identify its bases, its radius and its height.",
      visual: { kind: "solid-3d", props: { solid: "cylinder" }, caption: "Two circular bases and one curved lateral surface." },
      callout: { tone: "warning", text: "A triangular prism has TWO different heights: the height of the triangle (inside the base) and the height of the prism (the length between the triangles). Label them differently." },
    },
    {
      id: "lateral-surface",
      title: "Lateral area and surface area",
      body:
        "Cut a side face and unroll the lateral surface. You get a rectangle whose width is the perimeter of the base and whose height is $h$.\n\n$$LA=Ph\\qquad\\text{and for a cylinder}\\qquad LA=2\\pi rh$$\n\nThe **total surface area** adds the two bases:\n\n$$SA=LA+2B=Ph+2B\\qquad\\text{cylinder: } SA=2\\pi rh+2\\pi r^2$$",
      visual: {
        kind: "diagram",
        diagram: { type: "solid", solid: "cylinder", labels: { r: "r", h: "h" }, caption: "Unrolled, the curved side is a rectangle $2\\pi r$ wide and $h$ tall." },
      },
      callout: { tone: "teacher", text: "For a box Mr. Gloade writes $SA=2lw+2hw+2lh$. For a cylinder he writes $2(\\pi r^2)+2\\pi r\\cdot h$. For a triangular prism he writes $2(\\tfrac12bh)$ for the two bases and then each rectangle separately (for example $3\\cdot8$, $4\\cdot8$, $5\\cdot8$)." },
    },
    {
      id: "volume",
      title: "Volume is base times height",
      body:
        "Imagine the base as a thin sheet and stack copies of it $h$ high. The volume is $V=Bh$, no matter what shape the base is.\n\n- Rectangular prism: $V=lwh$.\n- Triangular prism: $V=\\tfrac12bh_{\\triangle}\\cdot\\ell$, where $\\ell$ is the length between the triangles.\n- Cylinder: $V=\\pi r^2h$.\n\nIn a problem, always ask first: what is the base, what is its area, and how tall is the stack?",
    },
    {
      id: "missing-dimension",
      title: "When a base dimension is missing",
      body:
        "Triangle bases often hide a dimension. The area of a triangle needs the perpendicular height $h_\\triangle$, which is not the slanted side.\n\n- A right triangle with legs $a, b$ and hypotenuse $c$: use $a^2+b^2=c^2$ to get a missing side.\n- An equilateral triangle of side $s$: drop an altitude. It splits the base into two halves, so $h_\\triangle=\\sqrt{s^2-(s/2)^2}=\\tfrac{\\sqrt3}{2}s$.\n\nLeave answers exact, like $9\\sqrt3$, when a radical appears, unless the problem asks for a decimal.",
    },
    {
      id: "composite",
      title: "Composite solids: add, subtract, and watch the hidden faces",
      body:
        "To find the volume of a composite solid, split it into pieces you know, find each volume and **add**. If a piece is removed (a hole, a notch) **subtract** it.\n\nSurface area needs more care. Faces that are glued together are no longer on the outside, so they do not count. A hole adds new inside surface that must be counted.",
      callout: { tone: "tip", text: "For a pipe or washer (a cylinder with a smaller cylinder removed), the base is a ring with area $\\pi R^2-\\pi r^2=\\pi(R^2-r^2)$. Do not write $\\pi(R-r)^2$." },
    },
  ],
  examples: [
    {
      id: "u4-d3-ex1",
      title: "A rectangular box",
      difficulty: 1,
      problem: "A box is $8$ cm long, $5$ cm wide and $3$ cm tall. Find its surface area and volume.",
      diagram: { type: "solid", solid: "rect-prism", labels: { l: "8 cm", w: "5 cm", h: "3 cm" } },
      steps: [
        { text: "Find the area of each pair of faces: top and bottom $lw$, front and back $lh$, left and right $wh$.", math: "lw=40,\\quad lh=24,\\quad wh=15" },
        { text: "Surface area counts each pair twice.", math: "SA=2(40+24+15)=2(79)=158" },
        { text: "Volume is base area times height.", math: "V=40\\cdot3=120" },
      ],
      answer: "$SA=158\\ \\text{cm}^2$ and $V=120\\ \\text{cm}^3$.",
    },
    {
      id: "u4-d3-ex2",
      title: "A cylinder from its diameter",
      difficulty: 2,
      problem: "A cylinder has diameter $8$ m and height $10$ m. Find its lateral area, total surface area and volume in terms of $\\pi$.",
      diagram: { type: "solid", solid: "cylinder", labels: { d: "8 m", h: "10 m" } },
      steps: [
        { text: "Halve the diameter to get the radius.", math: "r=4" },
        { text: "Lateral area is circumference times height.", math: "LA=2\\pi(4)(10)=80\\pi" },
        { text: "Add the two circular bases, each $\\pi r^2=16\\pi$.", math: "SA=80\\pi+2(16\\pi)=112\\pi" },
        { text: "Volume is the base area times the height.", math: "V=\\pi(4)^2(10)=160\\pi" },
      ],
      answer: "$LA=80\\pi\\ \\text{m}^2$, $SA=112\\pi\\ \\text{m}^2$, $V=160\\pi\\ \\text{m}^3$.",
    },
    {
      id: "u4-d3-ex3",
      title: "A triangular prism",
      difficulty: 3,
      problem: "A right triangular prism has a base that is a right triangle with legs $5$ in and $12$ in. The prism is $10$ in long. Find its surface area and volume.",
      diagram: { type: "solid", solid: "tri-prism", labels: { a: "5 in", b: "12 in", c: "?", l: "10 in" } },
      steps: [
        { text: "The base's hypotenuse is missing. Use the Pythagorean theorem.", math: "c=\\sqrt{5^2+12^2}=\\sqrt{169}=13" },
        { text: "Perimeter and area of the triangular base.", math: "P=5+12+13=30,\\quad B=\\tfrac12(5)(12)=30" },
        { text: "Lateral area is perimeter times the length of the prism, then add the two bases.", math: "SA=Ph+2B=30(10)+2(30)=360" },
        { text: "Volume is base area times length.", math: "V=30\\cdot10=300" },
      ],
      answer: "$SA=360\\ \\text{in}^2$ and $V=300\\ \\text{in}^3$.",
    },
    {
      id: "u4-d3-ex4",
      title: "An equilateral triangular prism (exact radicals)",
      difficulty: 4,
      problem: "A prism's base is an equilateral triangle with side $6$ cm. The prism is $10$ cm long. Find the exact surface area and volume.",
      steps: [
        { text: "The height of the base triangle is not $6$. Drop an altitude to split the triangle into two right triangles with hypotenuse $6$ and one leg $3$.", math: "h_\\triangle=\\sqrt{6^2-3^2}=\\sqrt{27}=3\\sqrt3" },
        { text: "Area of one base.", math: "B=\\tfrac12(6)(3\\sqrt3)=9\\sqrt3" },
        { text: "The perimeter is $18$, so the lateral area is $18\\cdot10=180$. Add the two bases.", math: "SA=180+2(9\\sqrt3)=180+18\\sqrt3" },
        { text: "Volume is base area times length.", math: "V=9\\sqrt3\\cdot10=90\\sqrt3" },
        { text: "Decimal check: $18\\sqrt3\\approx31.2$ and $90\\sqrt3\\approx155.9$.", math: "SA\\approx211.2,\\quad V\\approx155.9" },
      ],
      answer: "$SA=180+18\\sqrt3\\ \\text{cm}^2\\ (\\approx211.2)$ and $V=90\\sqrt3\\ \\text{cm}^3\\ (\\approx155.9)$.",
    },
    {
      id: "u4-d3-ex5",
      title: "A pipe: composite with a hole",
      difficulty: 5,
      problem: "A metal pipe is $12$ cm long with outer diameter $10$ cm and inner diameter $4$ cm (open at both ends). Find the volume of metal and the total surface area, including the inside, in terms of $\\pi$.",
      steps: [
        { text: "Radii: outer $R=5$, inner $r=2$. The solid is a big cylinder with a smaller cylinder removed, so subtract.", math: "V=\\pi(5^2)(12)-\\pi(2^2)(12)=300\\pi-48\\pi=252\\pi" },
        { text: "Surface area has four parts: the outer curved surface, the inner curved surface, and the two ring-shaped ends.", math: "\\text{outer}=2\\pi(5)(12)=120\\pi,\\quad\\text{inner}=2\\pi(2)(12)=48\\pi" },
        { text: "Each end is a ring: the big circle minus the hole.", math: "\\text{one ring}=\\pi(25)-\\pi(4)=21\\pi" },
        { text: "Add everything, counting both rings.", math: "SA=120\\pi+48\\pi+2(21\\pi)=210\\pi" },
      ],
      answer: "$V=252\\pi\\ \\text{cm}^3$ and $SA=210\\pi\\ \\text{cm}^2$.",
    },
  ],
  checkpoints: [
    {
      id: "u4-d3-cp1",
      afterSection: "lateral-surface",
      question: {
        prompt: "A cylinder has radius $3$ and height $7$. What is its LATERAL area?",
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: "$42\\pi$" },
            { id: "b", label: "$21\\pi$", misconception: "formula-confusion", feedback: "You used $\\pi r h$. The circumference is $2\\pi r$, so lateral area is $2\\pi rh$." },
            { id: "c", label: "$63\\pi$", misconception: "formula-confusion", feedback: "That is the volume $\\pi r^2h$." },
            { id: "d", label: "$60\\pi$", misconception: "formula-confusion", feedback: "That is the total surface area, which includes the two bases." },
          ],
        },
        answerDisplay: "42\\pi",
        hints: ["The lateral surface unrolls into a rectangle. How wide is it?", "Width is the circumference $2\\pi(3)=6\\pi$ and height is $7$."],
        solution: [
          { text: "Unrolled width is the circumference.", math: "2\\pi r=6\\pi" },
          { text: "Multiply by the height.", math: "LA=6\\pi\\cdot7=42\\pi" },
        ],
      },
    },
    {
      id: "u4-d3-cp2",
      afterSection: "volume",
      question: {
        prompt: "A prism is $5$ units long and its base is a right triangle with legs $6$ and $8$. What is its volume?",
        answer: { kind: "numeric", value: 120, exact: "120" },
        answerDisplay: "120",
        inputHint: "Enter a number",
        hints: ["Find the area of the triangular base first.", "$B=\\tfrac12(6)(8)=24$."],
        solution: [
          { text: "Area of the base.", math: "B=\\tfrac12(6)(8)=24" },
          { text: "Multiply by the length of the prism.", math: "V=24\\cdot5=120" },
        ],
        distractors: [
          { value: "240", misconception: "formula-confusion", feedback: "You forgot the $\\tfrac12$ in the triangle's area." },
        ],
      },
    },
    { id: "u4-d3-cp3", afterSection: "missing-dimension", question: { templateId: "u4.prism-cylinder.prism", difficulty: 3 } },
    { id: "u4-d3-cp4", afterSection: "composite", question: { templateId: "u4.composite-solids.volume", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Putting the diameter into $2\\pi rh$ or $\\pi r^2h$.",
      why: "Both use the radius. A diameter of $8$ means $r=4$; using $8$ makes the volume four times too large.",
      fix: "Write \"$r=$\" first and halve a diameter immediately.",
      id: "radius-diameter",
    },
    {
      mistake: "Forgetting a base (or counting only one) in the total surface area, or including bases in the lateral area.",
      why: "$LA$ is only the sides. $SA=LA+2B$ has exactly two bases.",
      fix: "Ask whether the question wants lateral or total, and count the bases separately: two circles for a cylinder, two congruent polygons for a prism.",
      id: "formula-confusion",
    },
    {
      mistake: "Using the slanted side of the base triangle as its height, or $bh$ instead of $\\tfrac12bh$ for the triangle's area.",
      why: "A triangle's area needs the perpendicular height, and it is half of a rectangle's.",
      fix: "Draw the altitude. Find it with the Pythagorean theorem if necessary, and always include the $\\tfrac12$.",
    },
    {
      mistake: "Using perimeter as if it were area for the base (or area where perimeter belongs), as in $LA=Bh$.",
      why: "The lateral rectangle is $P$ wide, so $LA=Ph$. Area $B$ belongs in $V=Bh$ and in the two bases.",
      fix: "Perimeter goes with lateral area; base area goes with volume and with the end caps.",
      id: "formula-confusion",
    },
    {
      mistake: "Adding volumes when a piece has been cut out (a hole), or forgetting the new inside surface when counting surface area.",
      why: "A hole removes volume and exposes extra surface.",
      fix: "Sketch each piece and mark it \"add\" or \"remove\" before computing anything.",
    },
    {
      mistake: "Writing a surface area in cubic units or a volume in square units.",
      why: "Units follow the dimension: area is $\\text{units}^2$, volume is $\\text{units}^3$.",
      fix: "Check the exponent of your unit against what you computed.",
    },
  ],
  practice: {
    templateIds: [
      "u4.prism-cylinder.cylinder",
      "u4.prism-cylinder.prism",
      "u4.prism-cylinder.word",
      "u4.composite-solids.volume",
      "u4.composite-solids.surface-area",
      "u4.circle-measures.formulas",
      "u4.circle-measures.word",
      "f.pythagorean.missing-side",
    ],
  },
  mastery: {
    templateIds: ["u4.prism-cylinder.cylinder", "u4.prism-cylinder.prism", "u4.prism-cylinder.word", "u4.composite-solids.volume"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade writes $LA=ph$ (perimeter times height), $SA=LA+2B$ and $V=Bh$ (\"base times height\"). For a cylinder the lateral area comes from the net, a rectangle: $LA=2\\pi rh$, $SA=2\\pi rh+2\\pi r^2$ and $V=\\pi r^2h$. The homework is Pearson Practice 10-3 (lateral and surface area in terms of $\\pi$) and Practice 10-5 (volume, including composite figures). Sheets tell you the rounding: nearest tenth for cylinders and nearest whole number for prisms.\n\nIf a triangular base has an unlabeled side or altitude he finds it with the Pythagorean theorem, for example $4^2+(4\\sqrt3)^2=c^2$ gives $c=8$. The Honors-level pieces are exactly those hidden lengths (irrational values like $4\\sqrt3$) and composite volumes with three or more pieces.",
  corrections: [
    {
      source: "Day 3 Volume WS Key.pdf, page 1 (#4)",
      issue: "A triangular prism with an equilateral base of side $3$ ft and length $9$ ft is given the base area $3\\cdot2.6$, which leaves out the $\\tfrac12$, so the key's volume is about $70.2\\ \\text{ft}^3$.",
      correction: "$B=\\tfrac12(3)(2.598)\\approx3.9$ and $V\\approx3.9\\cdot9\\approx35.1\\ \\text{ft}^3$.",
    },
    {
      source: "Days 3 and 4 slides, Unit 4 Review Packet #8",
      issue: "$LA=Ph$ is stated for prisms and $LA=2\\pi rh$ for cylinders without saying the solids must be RIGHT (the sides perpendicular to the bases).",
      correction: "These lateral area formulas apply to right prisms and right cylinders. Volume $V=Bh$ also holds for oblique ones if $h$ is the perpendicular height, but lateral area does not.",
    },
  ],
};
