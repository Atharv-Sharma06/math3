import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u4-d6-cross-sections",
  objectives: [
    "I can identify the 2-D shape formed when a plane slices a prism, cylinder, pyramid, cone or sphere, horizontally or vertically.",
    "I can predict the cross section of a solid that has a hole or cut-out in it.",
    "I can read a side-view drawing of a plane cutting a solid and name the shape of the slice.",
    "I can name the solid formed by rotating a 2-D shape about a line, and find its volume.",
  ],
  intuition:
    "A cross section is what you would see if you sliced a solid with a flat knife and looked at the cut face. The face is a flat, 2-D shape, and its shape depends on two things: what the solid looks like, and the angle of the knife. Parallel to the base you get a copy of the base (scaled for pointed solids); straight down you get a profile of the side. If you instead spin a flat shape around a line, you sweep out a solid, which is the reverse process.",
  vocabulary: [
    { term: "Cross section", definition: "The 2-D shape where a plane meets a solid." },
    { term: "Horizontal cross section", definition: "A slice made by a plane parallel to the base (or the floor)." },
    { term: "Vertical cross section", definition: "A slice made by a plane perpendicular to the base. It may or may not pass through the apex or the axis." },
    { term: "Axis of rotation", definition: "The line a 2-D shape is spun around to sweep out a solid." },
    { term: "Solid of revolution", definition: "The 3-D solid produced by rotating a 2-D region 360 degrees about an axis." },
  ],
  formulaIds: ["u4.cylinder-volume", "u4.cone-volume", "u4.sphere-volume", "u4.washer-volume", "u4.sphere-slice-radius"],
  sections: [
    {
      id: "slice-idea",
      title: "Slicing a solid",
      body:
        "Picture slicing a loaf of bread. A cut across the loaf shows the shape of the loaf's end. A cut along the length shows the length and thickness.\n\nUse the explorer to slice a solid with a plane. Move and tilt the plane and watch the shape of the cut face change.",
      visual: { kind: "cross-section-explorer", caption: "Move and tilt the plane. Predict the slice shape BEFORE you look." },
      callout: { tone: "tip", text: "Ask two questions: Is the cut parallel to the base or does it tilt? Does it pass through the apex or the axis? Those answer most problems." },
    },
    {
      id: "standard-slices",
      title: "The standard slices",
      body:
        "Memorize this table. A slice parallel to the base is the same shape as the base (a prism stays the same size; a pyramid or cone shrinks toward the apex).",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Solid", "Horizontal slice", "Vertical slice through axis or apex", "Tilted slice"],
          rows: [
            ["Cube or rectangular prism", "Rectangle (a square for a cube)", "Rectangle", "Rectangle, triangle, trapezoid, pentagon or hexagon"],
            ["Cylinder", "Circle", "Rectangle", "Ellipse (if the plane stays on the curved side)"],
            ["Cone", "Circle", "Isosceles triangle", "Ellipse (or part of an ellipse, parabola or hyperbola if the plane also cuts the base)"],
            ["Square pyramid", "Square", "Isosceles triangle", "Trapezoid (or a triangle, another quadrilateral or a pentagon)"],
            ["Sphere", "Circle", "Circle", "Circle"],
          ],
          caption: "A vertical slice that misses the axis of a cylinder is still a rectangle, just a narrower one.",
        },
      },
    },
    {
      id: "holes",
      title: "Solids with holes",
      body:
        "If a solid has a hole or a cut-out, the slice must show it. A cube with a round hole drilled straight down through the top has a **square with a circular hole** as a horizontal slice through the hole.\n\nA vertical slice through the middle of that hole passes through empty space, so you see **two rectangles separated by a gap**. A vertical slice that misses the hole entirely is one full square.",
      callout: { tone: "warning", text: "Test papers draw hidden parts as dashed lines. A dashed circle or rectangle inside a solid means a hole or an inner part that the slice may cut through." },
    },
    {
      id: "side-views",
      title: "Reading a side-view drawing",
      body:
        "Many test questions show the solid from the side with the cutting plane drawn as a line. A horizontal line is a horizontal slice. A vertical line through the top point (apex) of a cone or pyramid gives a triangle. A vertical line through the middle of a cylinder gives a rectangle.\n\nIf the plane line is slanted or off-center, picture which faces it crosses: each face it crosses gives one edge of the slice. A vertical plane parallel to a base edge of a square pyramid, missing the apex, crosses the base and three slanted faces, so the slice has four edges and is a trapezoid. A tilted plane that stays on the curved side of a cylinder gives an ellipse.",
    },
    {
      id: "rotation",
      title: "Rotating a flat shape into a solid",
      body:
        "Spinning a 2-D region 360 degrees about a line sweeps out a solid. Which solid depends on the shape and on where the axis is.\n\n- Rectangle about one of its sides: **cylinder**.\n- Right triangle about a leg: **cone**. About its hypotenuse: two cones joined base to base (a **double cone**).\n- Quarter circle about one of its straight edges: **hemisphere**.\n- Right trapezoid about its perpendicular leg: a cone with its tip cut off (a **frustum**).\n- Semicircle about its diameter (or circle about a diameter): **sphere**.\n- Rectangle about a line that does NOT touch it: **hollow cylinder** (a pipe), with volume $\\pi(R^2-r^2)h$.\n- Circle about a line outside it: a **torus** (donut).\n\nThe volume then comes from the formulas you already know. A right triangle with legs $3$ and $4$ rotated about the leg of length $4$ makes a cone with $r=3$, $h=4$, so $V=\\tfrac13\\pi(9)(4)=12\\pi$.",
      visual: { kind: "solid-3d", props: { solid: "cone" }, caption: "A right triangle spun about one leg makes this cone." },
    },
  ],
  examples: [
    {
      id: "u4-d6-ex1",
      title: "Cut parallel to the base of a cone",
      difficulty: 1,
      problem: "A plane cuts a cone parallel to its circular base. What shape is the cross section? What if the cut passes through the apex perpendicular to the base?",
      steps: [
        { text: "A cut parallel to the base is a horizontal slice. At every height the cone is circular, only smaller than the base.", math: "\\text{horizontal slice}=\\text{circle}" },
        { text: "A vertical cut through the apex goes straight down the middle and shows the cone's side profile: two slanted sides and the width of the base.", math: "\\text{vertical slice through apex}=\\text{isosceles triangle}" },
      ],
      answer: "A circle for the parallel cut; an isosceles triangle for the vertical cut through the apex.",
    },
    {
      id: "u4-d6-ex2",
      title: "Slices of a square pyramid",
      difficulty: 2,
      problem: "Name the cross section of a square pyramid for (a) a plane parallel to the base, (b) a vertical plane through the apex and the midpoints of two opposite base edges, (c) a vertical plane parallel to a base edge that does not pass through the apex.",
      steps: [
        { text: "(a) Parallel to the base: the slice has the same shape as the base, only smaller, so it is a square. (It is NOT a triangle: the triangles are the lateral faces.)", math: "\\text{square}" },
        { text: "(b) The plane contains the apex and the center line of the base, so it slices through two opposite lateral faces and cuts the base in a segment. We see the base segment and the two slanted slant-height edges.", math: "\\text{isosceles triangle}" },
        { text: "(c) The plane stands on the base along a segment parallel to a base edge. Its two sides run up along the two lateral faces that slope inward, and its top is a flat segment where it meets the lateral face that leans toward the plane. The top and bottom are parallel and the two sides are not, so it is a trapezoid.", math: "\\text{trapezoid}" },
      ],
      answer: "(a) square, (b) isosceles triangle, (c) trapezoid.",
    },
    {
      id: "u4-d6-ex3",
      title: "A cube with a hole",
      difficulty: 3,
      problem: "A cube has a cylindrical hole drilled straight through from the top face to the bottom face, through its center. Describe (a) a horizontal slice halfway up, (b) a vertical slice through the center of the hole, (c) a vertical slice near one face that misses the hole.",
      steps: [
        { text: "(a) A horizontal slice is a square (the cube's cross section) with a circle removed from the middle (the hole).", math: "\\text{square with a circular hole}" },
        { text: "(b) The plane passes through the middle of the hole. The part of the plane inside the hole is empty, so what is left is a rectangle on the left and a rectangle on the right with a gap between them.", math: "\\text{two rectangles with a gap}" },
        { text: "(c) The plane does not reach the hole, so we see the solid face of the cube.", math: "\\text{a full square}" },
      ],
      answer: "(a) a square with a circular hole; (b) two rectangles separated by a gap; (c) a solid square.",
    },
    {
      id: "u4-d6-ex4",
      title: "Rotate a right triangle",
      difficulty: 4,
      problem: "A right triangle with legs $3$ cm and $4$ cm is rotated $360^\\circ$ about its $4$ cm leg. Name the solid, and find its volume and its slant height.",
      steps: [
        { text: "The $4$ cm leg is the axis, so it becomes the height. The $3$ cm leg, perpendicular to the axis, sweeps a circle: it becomes the radius. The hypotenuse sweeps the slanted surface.", math: "r=3,\\ h=4" },
        { text: "That solid is a cone. Its volume uses $\\tfrac13\\pi r^2h$.", math: "V=\\tfrac13\\pi(3)^2(4)=12\\pi" },
        { text: "The slant height is the hypotenuse of the original triangle.", math: "\\ell=\\sqrt{3^2+4^2}=5" },
        { text: "Rotating about the 3 cm leg instead would give $r=4$, $h=3$ and $V=16\\pi$. The axis matters.", math: "\\tfrac13\\pi(16)(3)=16\\pi" },
      ],
      answer: "A cone with $V=12\\pi\\ \\text{cm}^3$ and slant height $5$ cm.",
    },
    {
      id: "u4-d6-ex5",
      title: "A rectangle that does not touch the axis",
      difficulty: 5,
      problem: "A rectangle $2$ cm wide and $5$ cm tall sits $3$ cm to the right of a vertical line and is rotated $360^\\circ$ about that line. Name the solid, find its volume, and describe its horizontal and vertical cross sections.",
      steps: [
        { text: "There is a gap of $3$ between the axis and the rectangle, so the solid has a hole through the middle: a hollow cylinder. Inner radius is the gap; outer radius adds the width.", math: "r=3,\\quad R=3+2=5,\\quad h=5" },
        { text: "Volume is the big cylinder minus the hole.", math: "V=\\pi(5^2)(5)-\\pi(3^2)(5)=125\\pi-45\\pi=80\\pi" },
        { text: "A horizontal slice is a ring (washer): the circle of radius $5$ with the circle of radius $3$ removed. Its area is $\\pi(25-9)=16\\pi$.", math: "\\text{ring},\\ A=16\\pi" },
        { text: "A vertical slice through the axis is two $2\\times5$ rectangles separated by a gap of width $6$ (the diameter of the hole).", math: "2\\ \\text{rectangles}" },
        { text: "Sanity check: ring area times height gives the volume.", math: "16\\pi\\cdot5=80\\pi" },
      ],
      answer: "A hollow cylinder with $V=80\\pi\\ \\text{cm}^3$; horizontal slices are rings and vertical slices through the axis are two rectangles.",
    },
  ],
  checkpoints: [
    {
      id: "u4-d6-cp1",
      afterSection: "standard-slices",
      question: {
        prompt: "A plane passes through the apex of a cone and cuts straight down perpendicular to the base. What shape is the cross section?",
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: "An isosceles triangle" },
            { id: "b", label: "A circle", misconception: "concept-misread", feedback: "A circle comes from a cut parallel to the base." },
            { id: "c", label: "An ellipse", misconception: "concept-misread", feedback: "An ellipse comes from a tilted cut that does not go through the apex." },
            { id: "d", label: "A rectangle", misconception: "concept-misread", feedback: "A cone has no flat vertical sides, so the profile is not a rectangle. A cylinder gives a rectangle." },
          ],
        },
        answerDisplay: "\\text{isosceles triangle}",
        hints: ["Imagine cutting a party hat straight down the middle.", "The two cut edges follow the cone's slanted sides."],
        solution: [{ text: "A vertical slice through the apex shows the cone's profile: two slanted sides and the base diameter, which is an isosceles triangle." }],
      },
    },
    {
      id: "u4-d6-cp2",
      afterSection: "holes",
      question: {
        prompt: "A cube has a round hole drilled vertically through its center. A horizontal plane slices the cube halfway up. What does the cross section look like?",
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: "A square with a circular hole in the middle" },
            { id: "b", label: "A circle", misconception: "concept-misread", feedback: "The circle is the hole, which is removed. The cube's square remains around it." },
            { id: "c", label: "A solid square", misconception: "concept-misread", feedback: "You forgot the hole. The plane passes through it, so that part is empty." },
            { id: "d", label: "Two rectangles separated by a gap", misconception: "concept-misread", feedback: "That is a VERTICAL slice through the hole. This slice is horizontal." },
          ],
        },
        answerDisplay: "\\text{square with a circular hole}",
        hints: ["A horizontal slice looks like the top view of the solid.", "Look down at the cube from above: what do you see?"],
        solution: [{ text: "From above, the cube is a square and the hole is a circle in the middle. The slice keeps the square and removes the circle." }],
      },
    },
    { id: "u4-d6-cp3", afterSection: "side-views", question: { templateId: "u4.cross-sections.slices", difficulty: 2 } },
    { id: "u4-d6-cp4", afterSection: "rotation", question: { templateId: "u4.cross-sections.rotation", difficulty: 2 } },
    { id: "u4-d6-cp5", afterSection: "rotation", question: { templateId: "u4.cross-sections.rotation-volume", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Confusing the 2-D cross section with the 3-D solid or with its net.",
      why: "A cross section is the flat face exposed by one cut. It is neither the whole solid nor the unfolded surface.",
      fix: "Imagine the cut and then look straight at the cut face. Only that face is the answer.",
      id: "concept-misread",
    },
    {
      mistake: "Thinking every horizontal cut of a pyramid is a triangle.",
      why: "A cut parallel to the base looks like the base. A square pyramid gives a square, a triangular pyramid gives a triangle.",
      fix: "Triangles appear for vertical cuts through the apex, not for cuts parallel to the base.",
      id: "concept-misread",
    },
    {
      mistake: "Saying every slice of a cone is a circle (or that a tilted cut of a cylinder is a rectangle).",
      why: "Only a cut parallel to the base gives a circle. A tilted cut crossing the curved side of a cone or cylinder gives an ellipse.",
      fix: "Ask whether the plane is parallel to the base, vertical, or tilted before answering.",
      id: "concept-misread",
    },
    {
      mistake: "Ignoring holes, cut-outs and dashed hidden lines.",
      why: "A plane passing through an empty part of a solid shows nothing there, so the slice has a gap or a hole.",
      fix: "Mark the hole on your sketch and see whether the cutting plane crosses it.",
      id: "concept-misread",
    },
    {
      mistake: "Rotating a triangle or rectangle about the wrong axis, or assuming that the axis always touches the shape.",
      why: "Which side is the axis becomes the height of the solid, and the perpendicular distance from the axis becomes the radius. A gap between shape and axis makes a hole.",
      fix: "Draw the axis, then label the height (parallel to the axis) and the radius (perpendicular distance from the axis).",
    },
  ],
  practice: {
    templateIds: [
      "u4.cross-sections.slices",
      "u4.cross-sections.possible",
      "u4.cross-sections.rotation",
      "u4.cross-sections.rotation-volume",
    ],
  },
  mastery: {
    templateIds: ["u4.cross-sections.slices", "u4.cross-sections.possible", "u4.cross-sections.rotation", "u4.cross-sections.rotation-volume"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "There are no worked notes for this day, only a multiple-choice \"Cross Section Worksheet\" (18 questions, four options each, answers letters only) in a test format. The questions are typical: a plane through a square pyramid, a cube with a cylindrical hole cut horizontally and vertically, a cone cut horizontally (a circle), and a side view of a plane through the apex of a pyramid (a triangle). The unit overview page titles this day \"Cross Sections and Rotations\", but no rotation materials were provided. Cross sections are not on the Unit 4 review packet, though they can still appear on the test.",
  supplemental: [
    {
      title: "Rotations of 2-D shapes (solids of revolution)",
      body:
        "The unit overview lists \"Rotations\" for this day but supplies no materials. A rotated shape sweeps out a solid: rectangle about a side gives a cylinder, a right triangle about a leg gives a cone, a semicircle about its diameter gives a sphere, and a rectangle about an outside line gives a hollow cylinder. Volumes come from $\\pi r^2h$, $\\tfrac13\\pi r^2h$, $\\tfrac43\\pi r^3$ and $\\pi(R^2-r^2)h$.",
      reason: "The teacher names rotations on the unit overview, and NC Math 3 standards ask students to identify solids generated by rotating 2-D objects, so the topic is taught here even though no class material exists.",
    },
    {
      title: "How big is a slice of a sphere?",
      body:
        "Every plane slice of a sphere is a circle. If the sphere has radius $R$ and the plane is $d$ units from the center, the right triangle formed by $R$, $d$ and the slice's radius $\\rho$ gives $\\rho=\\sqrt{R^2-d^2}$. For $R=5$ and $d=3$, $\\rho=4$ and the slice has area $16\\pi$. The biggest slice ($d=0$) has radius $R$ and is called a great circle.",
      reason: "The sphere cross-section radius is not taught in the teacher's materials, but it combines the Pythagorean theorem and circle area from this unit and often appears in solid-geometry problems.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 4, Day 6 cross-section table, Sphere",
      issue: "The table says any plane cuts a sphere in a circle.",
      correction: "A plane tangent to the sphere gives one point and a plane that misses it gives nothing. Any plane that cuts through gives a circle; the largest (through the center) is a great circle.",
    },
    {
      source: "Cross Section Worksheet Form A (Progress Testing) and its key",
      issue: "The key is letters only and the figures are images, so no reasoning is shown for any answer.",
      correction: "Use the standard-slices table and the \"parallel to the base / through the apex / tilted\" questions to justify each answer.",
    },
    {
      source: "Unit 4 overview page vs navigation",
      issue: "The overview lists Day 6 as \"Cross Sections and Rotations\", but no rotation materials exist, and a tilted slice of a cone is described only as an ellipse.",
      correction: "Rotations are included here as supplemental. A tilted slice of a cone is an ellipse only if the plane crosses every slant edge; a plane parallel to a slant edge gives a parabola, and a steeper one gives a hyperbola.",
    },
  ],
};
