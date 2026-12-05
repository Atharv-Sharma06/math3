import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u4-d2-surface-area-spheres",
  objectives: [
    "I can define a sphere and tell its radius from its diameter on a labeled figure.",
    "I can find the surface area and volume of a sphere from its radius or diameter, exactly in terms of $\\pi$ or rounded.",
    "I can find a sphere's radius from its circumference, its volume or its surface area, and then find the other measure.",
    "I can avoid rounding too early, and I can keep track of square units versus cubic units.",
  ],
  intuition:
    "A sphere is the 3-D version of a circle: every point on its surface is the same distance, $r$, from the center. Surface area measures the skin and is counted in square units; volume measures the space inside and is counted in cubic units. Both depend only on $r$, so the whole game is finding $r$ reliably and then putting it in the right formula.",
  vocabulary: [
    { term: "Sphere", definition: "The set of all points in space that are the same distance from a fixed point, the center." },
    { term: "Radius", definition: "The distance from the center of the sphere to any point on its surface." },
    { term: "Diameter", definition: "A segment through the center joining two points on the sphere. Its length is $2r$." },
    { term: "Surface area", definition: "The total area of the outside surface, measured in square units such as $\\text{cm}^2$." },
    { term: "Volume", definition: "The amount of space inside, measured in cubic units such as $\\text{cm}^3$." },
    { term: "In terms of $\\pi$", definition: "An exact answer that leaves $\\pi$ as a symbol, like $144\\pi$, instead of rounding to a decimal." },
  ],
  formulaIds: ["u4.sphere-surface-area", "u4.sphere-volume", "u4.circle-circumference", "u4.sphere-radius-from-volume", "u4.hemisphere"],
  sections: [
    {
      id: "what-is-sphere",
      title: "What is a sphere?",
      body:
        "Take the definition of a circle and let it live in space: a **sphere** is every point at distance $r$ from a center. A basketball, a globe and a golf ball are all (approximately) spheres.\n\nSpin the sphere below. Every line from the center to the surface has the same length, and a line straight through the center is a diameter.",
      visual: { kind: "solid-3d", props: { solid: "sphere" }, caption: "Rotate the sphere. Which length is $r$ and which is $d=2r$?" },
      callout: { tone: "warning", text: "On a labeled figure, an arrow ending at the center is the radius. A label stretched all the way across is the diameter. Check which one you are given before you use a formula." },
    },
    {
      id: "formulas",
      title: "The two sphere formulas",
      body:
        "$$SA=4\\pi r^2\\qquad V=\\tfrac43\\pi r^3$$\n\nThe surface area is exactly four times the area of the sphere's biggest circle, $\\pi r^2$. Volume has $r^3$ because it is three-dimensional.\n\nSquare only the $r$: $4\\pi r^2$ means $4\\pi\\cdot r\\cdot r$, not $(4r)^2$.",
      visual: {
        kind: "diagram",
        diagram: { type: "solid", solid: "sphere", labels: { r: "r" }, caption: "A sphere is described completely by its radius." },
      },
    },
    {
      id: "exact-rounded",
      title: "Exact answers and rounded answers",
      body:
        "Plug in, simplify, and stop. A sphere with $r=6$ cm has $SA=4\\pi(36)=144\\pi\\ \\text{cm}^2$. That is the exact answer, \"in terms of $\\pi$\". If the problem asks for a decimal, multiply by $\\pi$ on your calculator at the very END and round to the place requested.\n\nIf the problem gives the diameter, halve it first. A sphere with diameter 14 in has $r=7$ in.",
      callout: { tone: "teacher", text: "Mr. Gloade has you round sphere answers to the nearest tenth, and to the nearest whole number when you work backward from a volume or a circumference. Always carry units: $\\text{in}^2$ for area, $\\text{cm}^3$ for volume." },
    },
    {
      id: "work-backward",
      title: "Working backward to find the radius",
      body:
        "Often the radius is hidden. Solve for it from whatever is given:\n\n- **Circumference:** $r=\\dfrac{C}{2\\pi}$.\n- **Volume:** $r=\\sqrt[3]{\\dfrac{3V}{4\\pi}}$. Use a cube root, because the volume formula has $r^3$.\n- **Surface area:** $r=\\sqrt{\\dfrac{SA}{4\\pi}}$. Use a square root here.\n\nThen put $r$ in the formula for the quantity you want. Keep $r$ unrounded in your calculator until the last step.",
      callout: { tone: "tip", text: "Test your radius. If $V=2304\\pi$ gives $r=12$, then $\\tfrac43\\pi(12)^3=\\tfrac43\\pi(1728)=2304\\pi$. A quick check catches a square root used where a cube root belongs." },
    },
    {
      id: "scaling",
      title: "How the measures change with the radius",
      body:
        "Because $SA$ has $r^2$ and $V$ has $r^3$, scaling the radius by a factor $k$ scales the surface area by $k^2$ and the volume by $k^3$.\n\nTripling the radius multiplies the surface area by $9$ and the volume by $27$. You can answer questions like this without computing either one.",
    },
  ],
  examples: [
    {
      id: "u4-d2-ex1",
      title: "Sphere from a radius, exact",
      difficulty: 1,
      problem: "A sphere has radius $6$ cm. Find its surface area and volume in terms of $\\pi$.",
      diagram: { type: "solid", solid: "sphere", labels: { r: "6 cm" } },
      steps: [
        { text: "Surface area uses $4\\pi r^2$. Square the radius first.", math: "SA=4\\pi(6)^2=4\\pi(36)=144\\pi" },
        { text: "Volume uses $\\tfrac43\\pi r^3$. Cube the radius: $6^3=216$. Then $\\tfrac43\\cdot216=288$.", math: "V=\\tfrac43\\pi(216)=288\\pi" },
        { text: "Attach the right units: square units for area, cubic units for volume." },
      ],
      answer: "$SA=144\\pi\\ \\text{cm}^2$ and $V=288\\pi\\ \\text{cm}^3$.",
    },
    {
      id: "u4-d2-ex2",
      title: "Sphere from a diameter, rounded",
      difficulty: 2,
      problem: "A sphere has diameter $14$ in. Find its surface area and volume, rounded to the nearest tenth.",
      steps: [
        { text: "The formulas need the radius. Halve the diameter.", math: "r=\\tfrac{14}{2}=7" },
        { text: "Surface area, exact first and then decimal.", math: "SA=4\\pi(49)=196\\pi\\approx615.8" },
        { text: "Volume, exact first and then decimal. $7^3=343$.", math: "V=\\tfrac43\\pi(343)=\\tfrac{1372}{3}\\pi\\approx1436.8" },
      ],
      answer: "$SA\\approx615.8\\ \\text{in}^2$ and $V\\approx1436.8\\ \\text{in}^3$.",
    },
    {
      id: "u4-d2-ex3",
      title: "From a circumference",
      difficulty: 3,
      problem: "The circumference of a rubber ball is $24$ cm. Find its surface area and volume to the nearest whole number.",
      steps: [
        { text: "Use the circumference formula $C=2\\pi r$ to find the radius. Keep it as a fraction of $\\pi$ rather than rounding.", math: "r=\\dfrac{24}{2\\pi}=\\dfrac{12}{\\pi}\\approx3.82" },
        { text: "Surface area: $r^2=\\dfrac{144}{\\pi^2}$, and one $\\pi$ cancels.", math: "SA=4\\pi\\cdot\\dfrac{144}{\\pi^2}=\\dfrac{576}{\\pi}\\approx183.3" },
        { text: "Volume: $r^3=\\dfrac{1728}{\\pi^3}$, and now two $\\pi$'s cancel.", math: "V=\\tfrac43\\pi\\cdot\\dfrac{1728}{\\pi^3}=\\dfrac{2304}{\\pi^2}\\approx233.4" },
        { text: "Round as the problem asked." },
      ],
      answer: "$SA\\approx183\\ \\text{cm}^2$ and $V\\approx233\\ \\text{cm}^3$.",
    },
    {
      id: "u4-d2-ex4",
      title: "From a volume to a surface area",
      difficulty: 4,
      problem: "A sphere has volume $2304\\pi\\ \\text{in}^3$. Find its surface area in terms of $\\pi$.",
      steps: [
        { text: "Set the volume formula equal to the given volume.", math: "\\tfrac43\\pi r^3=2304\\pi" },
        { text: "Divide both sides by $\\pi$ and multiply by $\\tfrac34$ to isolate $r^3$.", math: "r^3=2304\\cdot\\tfrac34=1728" },
        { text: "Undo the cube with a CUBE root, not a square root.", math: "r=\\sqrt[3]{1728}=12" },
        { text: "Now use the surface area formula.", math: "SA=4\\pi(12)^2=576\\pi" },
      ],
      answer: "$SA=576\\pi\\ \\text{in}^2$ (about $1809.6\\ \\text{in}^2$).",
    },
    {
      id: "u4-d2-ex5",
      title: "Volume in plain decimals, no early rounding",
      difficulty: 5,
      problem: "A solid sphere has volume $500\\ \\text{cm}^3$. Find its surface area to the nearest tenth.",
      steps: [
        { text: "There is no $\\pi$ in the volume, so isolate $r^3$ with $\\pi$ left in.", math: "r^3=\\dfrac{3(500)}{4\\pi}=\\dfrac{375}{\\pi}\\approx119.366" },
        { text: "Take the cube root. Keep every digit in the calculator.", math: "r=\\sqrt[3]{119.366}\\approx4.9237" },
        { text: "Use the unrounded $r$ in the surface area formula.", math: "SA=4\\pi(4.9237)^2\\approx304.6" },
        { text: "Why not round $r$ first? With $r=4.92$ you would get about $304.2$, which is off in the tenths place. Round only at the end." },
      ],
      answer: "$SA\\approx304.6\\ \\text{cm}^2$.",
    },
  ],
  checkpoints: [
    {
      id: "u4-d2-cp1",
      afterSection: "formulas",
      question: {
        prompt: "A sphere has radius $9$. What is its volume in terms of $\\pi$?",
        answer: { kind: "numeric", value: 972 * Math.PI, exact: "972pi", display: "972\\pi", requireExact: true, lowestTerms: true },
        answerDisplay: "972\\pi",
        inputHint: "Type something like 972pi",
        hints: ["Use $V=\\tfrac43\\pi r^3$ and cube the radius first.", "$9^3=729$ and $\\tfrac43\\cdot729=972$."],
        solution: [
          { text: "Cube the radius.", math: "r^3=729" },
          { text: "Multiply by $\\tfrac43\\pi$.", math: "V=\\tfrac43\\pi(729)=972\\pi" },
        ],
        distractors: [
          { value: "324pi", misconception: "formula-confusion", feedback: "That is the surface area $4\\pi r^2$. Volume is $\\tfrac43\\pi r^3$." },
          { value: "108pi", misconception: "exponent-rules", feedback: "You squared the radius instead of cubing it." },
        ],
      },
    },
    {
      id: "u4-d2-cp2",
      afterSection: "exact-rounded",
      question: {
        prompt: "A sphere has a diameter of $10$ m. Which expression gives its surface area?",
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: "$4\\pi(5)^2$" },
            { id: "b", label: "$4\\pi(10)^2$", misconception: "radius-diameter", feedback: "That uses the diameter where the radius belongs. Halve it first." },
            { id: "c", label: "$\\tfrac43\\pi(5)^3$", misconception: "formula-confusion", feedback: "That is the volume formula, not surface area." },
            { id: "d", label: "$(4\\cdot5)^2\\pi$", misconception: "order-of-operations", feedback: "Only the radius is squared: $4\\pi r^2$, not $(4r)^2\\pi$." },
          ],
        },
        answerDisplay: "4\\pi(5)^2",
        hints: ["Which of the two numbers goes into the formula, the radius or the diameter?", "$r=10\\div2=5$."],
        solution: [
          { text: "The radius is half the diameter.", math: "r=5" },
          { text: "Surface area is $4\\pi r^2$.", math: "SA=4\\pi(5)^2=100\\pi" },
        ],
      },
    },
    { id: "u4-d2-cp3", afterSection: "work-backward", question: { templateId: "u4.sphere.inverse", difficulty: 3 } },
    { id: "u4-d2-cp4", afterSection: "scaling", question: { templateId: "u4.sphere.measures", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Plugging the diameter into $4\\pi r^2$ or $\\tfrac43\\pi r^3$.",
      why: "Both formulas are written with the radius. A diameter of $10$ means $r=5$, and using $10$ makes the surface area 4 times too big and the volume 8 times too big.",
      fix: "Write $r=$ on your paper before doing anything else and halve the diameter if needed.",
      id: "radius-diameter",
    },
    {
      mistake: "Computing $(4r)^2$ instead of $4r^2$, or $(\\tfrac43\\pi r)^3$ instead of $\\tfrac43\\pi r^3$.",
      why: "The exponent applies only to $r$. The $4$, $\\pi$ and $\\tfrac43$ are multipliers that are not squared or cubed.",
      fix: "Do the exponent on $r$ first, then multiply by the constants.",
      id: "order-of-operations",
    },
    {
      mistake: "Solving $V=\\tfrac43\\pi r^3$ for $r$ with a square root.",
      why: "$r^3$ is undone by a cube root. A square root gives a wrong radius.",
      fix: "Match the root to the exponent: $r^2$ pairs with a square root, $r^3$ pairs with a cube root.",
      id: "formula-confusion",
    },
    {
      mistake: "Finding $r=C/\\pi$ from the circumference, or rounding $r$ before computing the surface area.",
      why: "$C=2\\pi r$, so $r=C/(2\\pi)$. And a rounded radius is then squared or cubed, which magnifies the error.",
      fix: "Divide by $2\\pi$, store the full value in your calculator, and round only the final answer.",
      id: "rounding",
    },
    {
      mistake: "Writing $\\text{cm}^2$ for a volume or $\\text{cm}^3$ for an area, or giving a radius in square units.",
      why: "Area counts squares and volume counts cubes, so the unit's exponent tells what you measured.",
      fix: "Ask: is this the skin (units$^2$), the space inside (units$^3$), or a length (units)?",
    },
  ],
  practice: {
    templateIds: [
      "u4.sphere.measures",
      "u4.sphere.inverse",
      "u4.circle-measures.formulas",
      "u4.circle-measures.word",
    ],
  },
  mastery: {
    templateIds: ["u4.sphere.measures", "u4.sphere.inverse", "u4.circle-measures.word"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "This day is labeled \"Volume of Spheres\" on the unit overview page, and the problems come from Pearson Geometry Practice 10-7. A sphere is defined as the set of points equidistant from a center, with radius and diameter defined from there. Mr. Gloade asks for answers either \"in terms of $\\pi$\" or rounded (to the nearest tenth for direct problems, to the nearest whole number when you first work back from a volume or circumference), and he expects units on every answer.\n\nHomework mixes figures labeled with a radius arrow and figures labeled across the middle with a diameter, so read the label before using a formula. Honors-level work is going backward from a volume (with a cube root) to a surface area, and from a circumference to a volume.",
  supplemental: [
    {
      title: "Hemispheres",
      body:
        "A **hemisphere** is half a sphere. Its volume is half of the sphere's: $V=\\tfrac23\\pi r^3$. Its curved surface is $2\\pi r^2$, and if the flat circular face is included, the total surface area is $2\\pi r^2+\\pi r^2=3\\pi r^2$.\n\nExample: a dome with radius $5$ m has a curved surface of $2\\pi(25)=50\\pi\\ \\text{m}^2$ and a volume of $\\tfrac23\\pi(125)=\\tfrac{250}{3}\\pi\\ \\text{m}^3$. If the question is about a bowl or a dome sitting on the ground, decide whether the flat face counts before you add it.",
      reason: "The teacher's materials give only the whole-sphere formulas, but hemispheres appear in composite solids (a cylinder or cone with a rounded cap) and on state tests, so they are included here.",
    },
  ],
  corrections: [
    {
      source: "Day 3 Surface Area WS Key.pdf, page 2 (#12)",
      issue: "A sphere with surface area $11.19\\ \\text{ft}^2$ is solved correctly ($r^2=0.89$, $r=0.94$) but the radius is labeled in $\\text{yd}^2$, which is a squared unit for a length and the wrong unit besides.",
      correction: "The radius is $r\\approx0.94$ ft.",
    },
    {
      source: "Unit 4 Review Packet, #8a (sphere) and its key",
      issue: "The label on the sphere figure is across the whole sphere, so the $4$ m is the diameter, and a quick read can take it as the radius.",
      correction: "A label stretching across the middle is a diameter. Use $r=2$ m, which gives $SA=16\\pi\\approx50.3\\ \\text{m}^2$.",
    },
  ],
};
