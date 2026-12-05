import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u4-d4-pyramids-cones",
  objectives: [
    "I can tell the height of a pyramid or cone from its slant height, and name the right triangle that connects them.",
    "I can find the slant height of a cone or a regular pyramid with the Pythagorean theorem.",
    "I can find lateral area, total surface area and volume of regular pyramids and right cones.",
    "I can solve for an unknown dimension when a volume is given.",
    "I can find the volume of a composite solid that includes a cone or pyramid.",
  ],
  intuition:
    "A cone or pyramid is a prism that has been pulled up to a point, and it holds exactly one third as much as the matching prism or cylinder. Two different lengths run up the solid: the straight-up height $h$ (for volume) and the slanted distance $\\ell$ along a side (for lateral area). They are the sides of a right triangle with the base's radius or half-width, which is how you get one from the other.",
  vocabulary: [
    { term: "Pyramid", definition: "A solid with one polygon base and triangular lateral faces that meet at a single point, the apex (vertex). It is named by its base." },
    { term: "Regular pyramid", definition: "A pyramid whose base is a regular polygon and whose lateral faces are congruent isosceles triangles." },
    { term: "Right cone", definition: "A cone whose apex sits directly above the center of its circular base." },
    { term: "Altitude / height ($h$)", definition: "The perpendicular distance from the apex straight down to the plane of the base." },
    { term: "Slant height ($\\ell$)", definition: "The height of a lateral face of a regular pyramid, or the distance from the apex to a point on the edge of a cone's base, measured along the surface. It is longer than $h$." },
    { term: "Apothem ($a$)", definition: "The distance from the center of a regular polygon to the midpoint of one side." },
    { term: "Lateral area", definition: "The total area of the lateral faces (without the base)." },
  ],
  formulaIds: [
    "u4.cone-slant-height",
    "u4.pyramid-slant-height",
    "u4.regular-polygon-apothem",
    "u4.cone-lateral-area",
    "u4.cone-surface-area",
    "u4.cone-volume",
    "u4.pyramid-lateral-area",
    "u4.pyramid-surface-area",
    "u4.pyramid-volume",
    "u4.pythagorean",
  ],
  sections: [
    {
      id: "two-heights",
      title: "Height versus slant height",
      body:
        "Rotate the cone and the pyramid. The **height** $h$ goes from the apex straight down to the center of the base, making a right angle with it. The **slant height** $\\ell$ runs along the outside face, from the apex to the middle of a base edge (pyramid) or to the edge of the base circle (cone).\n\nBecause the slant height is a hypotenuse, $\\ell>h$ always.",
      visual: { kind: "solid-3d", props: { solid: "cone" }, caption: "Rotate the cone and find the right triangle formed by $h$, $r$ and $\\ell$." },
      callout: { tone: "warning", text: "A pyramid also has a LATERAL EDGE, the slanted line from the apex to a corner of the base. That is different from the slant height, which goes to the middle of a base edge." },
    },
    {
      id: "slant-height",
      title: "Finding the slant height",
      body:
        "Draw the right triangle inside the solid.\n\n- **Cone:** legs $r$ and $h$, hypotenuse $\\ell$. So $\\ell=\\sqrt{r^2+h^2}$.\n- **Square pyramid** with base edge $s$: legs are $h$ and half the base edge $s/2$ (this is the apothem of the square). So $\\ell=\\sqrt{h^2+(s/2)^2}$.\n- **Other regular pyramids:** the horizontal leg is the apothem $a$ of the base, so $\\ell=\\sqrt{h^2+a^2}$. For a regular hexagon with side $s$, $a=\\tfrac{\\sqrt3}{2}s$.\n\nIf you know $\\ell$ and need $h$, rearrange: $h=\\sqrt{\\ell^2-r^2}$.",
      visual: {
        kind: "diagram",
        diagram: { type: "solid", solid: "cone", labels: { r: "r", h: "h", l: "\u2113" }, caption: "$r^2+h^2=\\ell^2$." },
      },
      callout: { tone: "teacher", text: "Mr. Gloade redraws the inside right triangle next to the solid and solves it directly, for example $5^2+b^2=13^2$. His slant-height symbol is $\\ell$." },
    },
    {
      id: "area",
      title: "Lateral area and surface area",
      body:
        "Each lateral face of a regular pyramid is a triangle with base $s$ and height $\\ell$, so its area is $\\tfrac12s\\ell$. Add up all the faces and $\\tfrac12$ comes out as a common factor of the perimeter:\n\n$$LA_{\\text{pyramid}}=\\tfrac12P\\ell\\qquad SA=\\tfrac12P\\ell+B$$\n\nFor a cone the unrolled side is a sector with radius $\\ell$ and arc length $2\\pi r$, giving:\n\n$$LA_{\\text{cone}}=\\pi r\\ell\\qquad SA=\\pi r\\ell+\\pi r^2$$",
      callout: { tone: "warning", text: "Lateral area uses the SLANT height $\\ell$. Do not use $h$. And do not forget to add the base $B$ when the question asks for the total surface area." },
    },
    {
      id: "volume",
      title: "Volume: one third of the matching prism",
      body:
        "A pyramid fits into a prism with the same base and height exactly three times, so\n\n$$V_{\\text{pyramid}}=\\tfrac13Bh\\qquad V_{\\text{cone}}=\\tfrac13\\pi r^2h$$\n\nHere $h$ is the perpendicular height, never the slant height. If a problem gives you $\\ell$, find $h$ first.",
      callout: { tone: "tip", text: "Pointed solids get the $\\tfrac13$ for volume and the $\\tfrac12$ for pyramid lateral area. Quick sanity check: a cone with the same $r$ and $h$ as a cylinder must hold less, exactly a third." },
    },
    {
      id: "unknowns",
      title: "Solving for an unknown dimension",
      body:
        "When the volume is given and one dimension is missing, write the formula, substitute everything you know, and solve like any equation.\n\nExample: a cone has $V=75\\pi$ and $r=5$. Then $\\tfrac13\\pi(25)h=75\\pi$, so $h=9$. From there you can find $\\ell=\\sqrt{25+81}=\\sqrt{106}$ and any area.",
    },
  ],
  examples: [
    {
      id: "u4-d4-ex1",
      title: "A cone when the slant height is given",
      difficulty: 1,
      problem: "A cone has radius $5$ cm and slant height $13$ cm. Find the lateral area and the total surface area in terms of $\\pi$.",
      steps: [
        { text: "Use the cone's lateral area formula with $r$ and the slant height.", math: "LA=\\pi r\\ell=\\pi(5)(13)=65\\pi" },
        { text: "Add the circular base, $\\pi r^2$.", math: "SA=65\\pi+\\pi(5)^2=65\\pi+25\\pi=90\\pi" },
      ],
      answer: "$LA=65\\pi\\ \\text{cm}^2$ and $SA=90\\pi\\ \\text{cm}^2$.",
    },
    {
      id: "u4-d4-ex2",
      title: "Find the slant height first",
      difficulty: 2,
      problem: "A cone has radius $6$ in and height $8$ in. Find the slant height, the lateral area and the volume in terms of $\\pi$.",
      diagram: { type: "solid", solid: "cone", labels: { r: "6 in", h: "8 in", l: "?" } },
      steps: [
        { text: "$r$, $h$ and $\\ell$ form a right triangle with hypotenuse $\\ell$.", math: "\\ell=\\sqrt{6^2+8^2}=\\sqrt{100}=10" },
        { text: "Lateral area uses the slant height.", math: "LA=\\pi(6)(10)=60\\pi" },
        { text: "Volume uses the perpendicular height $8$, not $10$.", math: "V=\\tfrac13\\pi(36)(8)=96\\pi" },
      ],
      answer: "$\\ell=10$ in, $LA=60\\pi\\ \\text{in}^2$, $V=96\\pi\\ \\text{in}^3$.",
    },
    {
      id: "u4-d4-ex3",
      title: "A regular square pyramid",
      difficulty: 3,
      problem: "A regular square pyramid has a base edge of $16$ m and a height of $15$ m. Find its slant height, total surface area and volume.",
      diagram: { type: "solid", solid: "square-pyramid", labels: { s: "16 m", h: "15 m", l: "?" } },
      steps: [
        { text: "The horizontal leg of the slant triangle is HALF the base edge, not the whole edge.", math: "\\ell=\\sqrt{15^2+8^2}=\\sqrt{289}=17" },
        { text: "Lateral area: $\\tfrac12\\cdot$ perimeter $\\cdot$ slant height. The perimeter is $4\\cdot16=64$.", math: "LA=\\tfrac12(64)(17)=544" },
        { text: "Add the base area.", math: "SA=544+16^2=544+256=800" },
        { text: "Volume is a third of base times height.", math: "V=\\tfrac13(256)(15)=1280" },
      ],
      answer: "$\\ell=17$ m, $SA=800\\ \\text{m}^2$, $V=1280\\ \\text{m}^3$.",
    },
    {
      id: "u4-d4-ex4",
      title: "Work backward from the volume",
      difficulty: 4,
      problem: "A cone has volume $75\\pi\\ \\text{cm}^3$ and radius $5$ cm. Find its height, then its exact lateral area.",
      steps: [
        { text: "Substitute into the volume formula.", math: "\\tfrac13\\pi(5)^2h=75\\pi" },
        { text: "Simplify the left side and divide both sides by $\\pi$. Then multiply by $3$ and divide by $25$.", math: "\\tfrac{25}{3}h=75\\ \\Rightarrow\\ h=\\tfrac{75\\cdot3}{25}=9" },
        { text: "Slant height from the right triangle with legs $5$ and $9$.", math: "\\ell=\\sqrt{25+81}=\\sqrt{106}" },
        { text: "Lateral area. The radical does not simplify ($106=2\\cdot53$), so leave it.", math: "LA=\\pi(5)\\sqrt{106}=5\\sqrt{106}\\,\\pi\\approx161.7" },
      ],
      answer: "$h=9$ cm and $LA=5\\sqrt{106}\\,\\pi\\approx161.7\\ \\text{cm}^2$.",
    },
    {
      id: "u4-d4-ex5",
      title: "A regular hexagonal pyramid",
      difficulty: 5,
      problem: "A regular hexagonal pyramid has base edges of $6$ ft and a height of $3$ ft. Find its exact total surface area and volume.",
      steps: [
        { text: "The base is a regular hexagon, so we need its apothem. A regular hexagon is made of six equilateral triangles, so the apothem is the altitude of one of them.", math: "a=\\tfrac{\\sqrt3}{2}(6)=3\\sqrt3" },
        { text: "Slant height from the right triangle with legs $h=3$ and $a=3\\sqrt3$.", math: "\\ell=\\sqrt{3^2+(3\\sqrt3)^2}=\\sqrt{9+27}=6" },
        { text: "The perimeter is $6\\cdot6=36$. Lateral area:", math: "LA=\\tfrac12(36)(6)=108" },
        { text: "Base area of a regular polygon is $\\tfrac12aP$.", math: "B=\\tfrac12(3\\sqrt3)(36)=54\\sqrt3" },
        { text: "Total surface area and volume.", math: "SA=108+54\\sqrt3\\approx201.5,\\qquad V=\\tfrac13(54\\sqrt3)(3)=54\\sqrt3\\approx93.5" },
      ],
      answer: "$SA=108+54\\sqrt3\\ \\text{ft}^2\\ (\\approx201.5)$ and $V=54\\sqrt3\\ \\text{ft}^3\\ (\\approx93.5)$.",
    },
  ],
  checkpoints: [
    {
      id: "u4-d4-cp1",
      afterSection: "slant-height",
      question: {
        prompt: "A cone has radius $9$ and height $12$. What is its slant height?",
        diagram: { type: "solid", solid: "cone", labels: { r: "9", h: "12", l: "?" } },
        answer: { kind: "numeric", value: 15, exact: "15" },
        answerDisplay: "15",
        inputHint: "Enter a number",
        hints: ["$r$, $h$ and $\\ell$ make a right triangle. Which side is the hypotenuse?", "$9^2+12^2=81+144$."],
        solution: [
          { text: "The slant height is the hypotenuse.", math: "\\ell=\\sqrt{9^2+12^2}=\\sqrt{225}=15" },
        ],
        distractors: [
          { value: "21", misconception: "arithmetic", feedback: "You added the legs. Square them, add, then take the square root." },
          { value: "7.94", misconception: "formula-confusion", feedback: "That is $\\sqrt{12^2-9^2}$. The slant height is the HYPOTENUSE, so add." },
        ],
      },
    },
    {
      id: "u4-d4-cp2",
      afterSection: "volume",
      question: {
        prompt: "A cone has radius $3$, height $4$ and slant height $5$. What is its volume in terms of $\\pi$?",
        answer: { kind: "numeric", value: 12 * Math.PI, exact: "12pi", display: "12\\pi", requireExact: true, lowestTerms: true },
        answerDisplay: "12\\pi",
        inputHint: "Type something like 12pi",
        hints: ["Which of the three given lengths belongs in the volume formula, $4$ or $5$?", "$V=\\tfrac13\\pi r^2h=\\tfrac13\\pi(9)(4)$."],
        solution: [
          { text: "Use the perpendicular height $h=4$, not the slant height.", math: "V=\\tfrac13\\pi(3)^2(4)=12\\pi" },
        ],
        distractors: [
          { value: "15pi", misconception: "slant-vs-height", feedback: "You used the slant height $5$. Volume needs the perpendicular height $4$." },
          { value: "36pi", misconception: "formula-confusion", feedback: "You forgot the $\\tfrac13$." },
        ],
      },
    },
    { id: "u4-d4-cp3", afterSection: "slant-height", question: { templateId: "u4.slant-height.setup", difficulty: 2 } },
    { id: "u4-d4-cp4", afterSection: "area", question: { templateId: "u4.pyramid-cone.cone", difficulty: 3 } },
    { id: "u4-d4-cp5", afterSection: "unknowns", question: { templateId: "u4.pyramid-cone.pyramid", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Using the slant height in $V=\\tfrac13Bh$, or the height in the lateral area.",
      why: "Volume is about the perpendicular stack of layers, so it needs $h$. Lateral area is the area of slanted faces, so it needs $\\ell$.",
      fix: "Write both lengths on the sketch and label which formula each feeds: $h\\to V$, $\\ell\\to LA$.",
      id: "slant-vs-height",
    },
    {
      mistake: "Using the whole base edge instead of half the edge in the slant-height right triangle.",
      why: "The foot of the height is the center of the base, which is only half an edge from the base's side.",
      fix: "Mark the center, then measure to the MIDDLE of the side. For a square base that is $s/2$.",
      id: "slant-vs-height",
    },
    {
      mistake: "Forgetting the $\\tfrac13$ in volume or the $\\tfrac12$ in $\\tfrac12P\\ell$.",
      why: "A pointed solid is one third of its prism, and each lateral triangle is half of a rectangle.",
      fix: "Match the solid to a checklist: pointed means $\\tfrac13Bh$; a pyramid's lateral faces are triangles, so $\\tfrac12P\\ell$.",
      id: "formula-confusion",
    },
    {
      mistake: "Using the diameter for $r$ in a cone, such as a roof with a diameter of 40 ft.",
      why: "$r$ is half the diameter. Using $40$ makes the lateral area twice as large (and the base four times as large).",
      fix: "Halve the diameter before you do anything else.",
      id: "radius-diameter",
    },
    {
      mistake: "Dropping the base $B$ from the total surface area, or including it in the lateral area.",
      why: "Lateral area is only the sloped sides. Total surface area adds the base.",
      fix: "Circle the words \"lateral\" or \"total\" in the problem.",
    },
    {
      mistake: "Applying $LA=\\tfrac12P\\ell$ to a pyramid that is not regular, or mixing up the slant height with the lateral edge.",
      why: "The formula assumes all faces are congruent, each with height $\\ell$. A lateral edge runs to a corner, not to the middle of an edge.",
      fix: "Check that the pyramid is regular and that $\\ell$ is measured to the midpoint of a base edge.",
    },
  ],
  practice: {
    templateIds: [
      "u4.slant-height.solve",
      "u4.slant-height.setup",
      "u4.slant-height.match",
      "u4.pyramid-cone.cone",
      "u4.pyramid-cone.pyramid",
      "u4.pyramid-cone.word",
      "u4.composite-solids.volume",
      "u4.composite-solids.surface-area",
      "f.pythagorean.missing-side",
      "f.pythagorean.word",
    ],
  },
  mastery: {
    templateIds: ["u4.slant-height.solve", "u4.pyramid-cone.cone", "u4.pyramid-cone.pyramid", "u4.pyramid-cone.word"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade's key writes $SA=\\text{area of base}+\\tfrac12(\\text{perimeter}\\times\\text{slant})$ and $V=\\tfrac13(\\text{area of base}\\times\\text{height})$. For cones the notes use $LA=\\pi r\\ell$, $SA=\\pi r\\ell+\\pi r^2$ and $V=\\tfrac13\\pi r^2h$. He always redraws the interior right triangle (legs: the height and half the base or the radius; hypotenuse: the slant height) beside the solid.\n\nPractice sets are Pearson Practice 10-4 (lateral and total area, cones answered \"in terms of $\\pi$\") and Practice 10-6 (volume, including Algebra problems where you solve for a variable given the volume, such as $V=126$ with base $9$ and height $x$). Honors-level work is the hexagonal pyramid (get the apothem from a 30-60-90 triangle first) and pyramids where the height is hidden: a slant height of $45$ and a half base of $27$ give $h=\\sqrt{45^2-27^2}=36$.",
  corrections: [
    {
      source: "Your study guide — Unit 4, Days 2–4 table and pyramid example; glossary “Slant height”",
      issue: "$B+\\tfrac12Pl$ is written for any pyramid, \"half the base\" is used for the slant triangle, and the glossary says slant height is the \"length along the side\".",
      correction: "The formula is for a regular pyramid. The slant height $l$ is the height of a triangular face: $l^2=h^2+(\\text{apothem})^2$, where the apothem is $\\tfrac{s}{2}$ only for a square base. The lateral edge is longer than $l$.",
    },
    {
      source: "Days 3 and 4 slides; Unit 4 Review Packet #8b",
      issue: "$LA=\\tfrac12P\\ell$ and $LA=\\pi r\\ell$ are only for REGULAR pyramids and RIGHT cones. The packet's pyramid (8b) is never labeled regular, although the given slant height of $8.7$ ft implies it. The materials also do not say that the slant height depends on the solid.",
      correction: "Always say \"regular pyramid\" or \"right cone\". The slant height of a cone is $\\sqrt{r^2+h^2}$. For a pyramid it is $\\sqrt{h^2+a^2}$ with $a$ the apothem of the base (half the side for a square), NOT half of a lateral edge.",
    },
  ],
};
