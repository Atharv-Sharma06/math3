import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u4-d6-cross-sections",
  unitId: "u4",
  title: "Cross Sections",
  subtitle: "What you see when you slice a solid with a flat knife, and what you build when you spin a flat shape.",
  bigIdea:
    "A **cross section** is the flat shape you get when a flat cut passes through a solid. Its shape depends on the solid and on the direction of the cut, so you can predict it by picturing the cut instead of memorizing. The reverse idea, spinning a flat shape around a line, sweeps out a solid, and the volume formulas you already know then give its size.",
  before: ["f-geometry-basics", "f-exponents-roots", "f-right-triangles", "u4-d2-surface-area-spheres", "u4-d3-prisms-cylinders", "u4-d4-pyramids-cones"],
  videos: [
    {
      youtubeId: "wWL03U_BgvU",
      title: "3D Shapes - Basic Introduction",
      seconds: 842,
      why: "An introduction to 3D shapes. Watch it first if the names of the solids (cube, cylinder, cone, pyramid, sphere) are new, then use **The words you need** and **The standard slices**. It does not cover slicing, so the notes teach that.",
    },
    {
      youtubeId: "JN3LhO0YXw8",
      title: "Volume and Surface Area of a Cone & Lateral Area Formula- Basic Geometry",
      seconds: 827,
      why: "Volume and surface area of a cone, including the slant height. Goes with **Spinning a flat shape into a solid** and **Method: rotate a shape and find the volume**.",
    },
    {
      youtubeId: "EbiwNnyDUoM",
      title: "Volume and Surface Area of a Sphere Formula, Examples, Word Problems, Geometry",
      seconds: 669,
      why: "The sphere volume formula with examples. Goes with **The volume formulas you need** and **Slicing a sphere**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a cross section is and why you care",
      blocks: [
        {
          type: "text",
          text: "Slice a loaf of bread and look at the cut face. That flat face is a cross section. Doctors read scans that are cross sections of the body. Engineers draw cross sections of pipes and buildings. On your tests, you are shown a solid and a cut and asked what shape the cut face has.",
        },
        { type: "term", term: "Solid", meaning: "A 3-D shape that takes up space, such as a box, a can or a ball. 3-D means it has length, width and height.", example: "A cube is a solid." },
        { type: "term", term: "Plane", meaning: "A perfectly flat surface that goes on forever. Think of a flat knife blade made huge and infinitely thin.", example: "A sheet of glass, extended in every direction, is a plane." },
        { type: "term", term: "Cross section", meaning: "The flat 2-D shape where a plane meets a solid. 2-D means flat, with only length and width.", example: "Cutting a can of soup straight across the middle shows a circle." },
        {
          type: "list",
          items: [
            "The cross section is **only the cut face**. It is not the whole solid and it is not the unfolded surface.",
            "Its shape depends on **two things**: the shape of the solid and the **direction** of the cut.",
            "You answer by **picturing the cut**, then looking straight at the cut face.",
          ],
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        { type: "term", term: "Parallel", meaning: "Always the same distance apart, never meeting. Two parallel lines or planes point the same way.", example: "The top and bottom of a can." },
        { type: "term", term: "Midpoint", meaning: "The point exactly halfway along a line piece.", example: "The midpoint of a line piece 10 cm long is 5 cm from each end." },
        { type: "term", term: "Base", meaning: "The face a solid sits on. A can sits on a circular base. A box sits on a rectangular base.", example: "A cone's base is a circle." },
        { type: "term", term: "Apex", meaning: "The pointed top of a cone or a pyramid, where the slanted sides meet.", example: "The tip of a party hat." },
        { type: "term", term: "Axis", meaning: "The straight line through the middle of a solid, from the center of the base to the apex or to the center of the top.", example: "The vertical line through the middle of a can." },
        { type: "term", term: "Horizontal cut", meaning: "A cut by a plane parallel to the base, like slicing a cake into layers.", example: "A flat cut across the middle of a can." },
        { type: "term", term: "Vertical cut", meaning: "A cut by a plane standing straight up, perpendicular to the base. Perpendicular means meeting at a right angle (90 degrees). It may pass through the axis or miss it.", example: "Cutting a can lengthwise from top to bottom." },
        { type: "term", term: "Tilted cut", meaning: "A cut that is neither parallel nor perpendicular to the base. It leans.", example: "A diagonal slice of a carrot." },
      ],
    },
    {
      id: "picture",
      title: "The picture: slice first, then name",
      blocks: [
        { type: "text", text: "Use the explorer below before reading the rules. Move and tilt the plane and watch the cut face change. Try to predict the shape before you look." },
        { type: "visual", visual: { kind: "cross-section-explorer", caption: "Move and tilt the plane. Predict the slice shape before you look." } },
        {
          type: "list",
          items: [
            "Ask: is the cut **parallel to the base**, **vertical**, or **tilted**?",
            "Ask: does it pass through the **apex** or the **axis**?",
            "Ask: does the solid have a **hole**? If the plane crosses the hole, the hole shows in the slice.",
          ],
        },
        { type: "callout", tone: "tip", text: "Those three questions answer most test problems. Say them out loud before you pick an answer." },
      ],
    },
    {
      id: "standard-slices",
      title: "The standard slices",
      blocks: [
        { type: "term", term: "Ellipse", meaning: "A stretched circle, shaped like an oval. A circle is an ellipse that is not stretched.", example: "Tilt a glass of water and look at the water's top surface: it is an ellipse." },
        { type: "term", term: "Isosceles triangle", meaning: "A triangle with two sides of equal length.", example: "The side view of a party hat." },
        { type: "term", term: "Trapezoid", meaning: "A four-sided shape with exactly one pair of parallel sides.", example: "A lampshade seen from the side." },
        { type: "text", text: "Here is the full table for the five solids on your tests. Read each row as: this solid, cut this way, gives this shape." },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Solid", "Horizontal cut", "Vertical cut through the axis or apex", "Tilted cut"],
              rows: [
                ["Cube or rectangular prism", "Rectangle (a square for a cube)", "Rectangle", "Rectangle, triangle, trapezoid, parallelogram, pentagon or hexagon"],
                ["Cylinder", "Circle", "Rectangle", "Ellipse (if the plane stays on the curved side)"],
                ["Cone", "Circle", "Isosceles triangle", "Ellipse (other curves if the plane also cuts the base)"],
                ["Square pyramid", "Square", "Isosceles triangle", "Trapezoid (or a triangle, another four-sided shape, or a pentagon)"],
                ["Sphere", "Circle", "Circle", "Circle"],
              ],
              caption: "A vertical cut that misses the axis of a cylinder is still a rectangle, only a narrower one.",
            },
          },
        },
      ],
      subsections: [
        {
          id: "reasons",
          title: "Why each slice looks that way",
          blocks: [
            {
              type: "list",
              items: [
                "**Prism or cylinder, horizontal:** every layer has the same size and shape as the base. A cylinder gives a circle, a box gives a rectangle.",
                "**Prism or cylinder, vertical:** you see the side profile, which is a rectangle. Its height is the solid's height.",
                "**Cone or pyramid, horizontal:** each layer has the shape of the base but is **smaller as you go up**, shrinking to a point at the apex.",
                "**Cone or pyramid, vertical through the apex:** you see the side profile, a triangle. For a cone it is isosceles, with two slanted sides equal.",
                "**Sphere:** it is round in every direction, so any plane that cuts through it leaves a circle.",
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "A horizontal cut of a cone is a circle because every point of the cone's side at the same height is the same distance from the axis. All the points of the cut edge are then the same distance from one center, which is exactly what a circle is.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "A cut parallel to the base of a pyramid is NOT a triangle. It copies the base, so a square pyramid gives a square. The triangles are the slanted side faces, and they show up in vertical cuts through the apex.",
            },
          ],
        },
        {
          id: "compare",
          title: "Parallel cut or vertical cut: side by side",
          blocks: [
            {
              type: "table",
              headers: ["Feature", "Cut parallel to the base", "Vertical cut through the apex or axis"],
              rows: [
                ["Direction of the plane", "Flat, like a floor", "Standing up, like a wall"],
                ["What you see", "A copy of the base (smaller for a cone or pyramid)", "The side profile"],
                ["Cone", "Circle", "Isosceles triangle"],
                ["Square pyramid", "Square", "Isosceles triangle"],
                ["Cylinder", "Circle", "Rectangle"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "size-of-slices",
      title: "How big is a slice?",
      blocks: [
        { type: "text", text: "Sometimes you need the size of a cut face, not only its name. Two cases come up: a parallel cut of a cone or pyramid, and any cut of a sphere." },
      ],
      subsections: [
        {
          id: "shrinking",
          title: "A parallel cut of a cone or pyramid",
          blocks: [
            { type: "text", text: "A cone gets narrower at a steady rate from its base up to its apex. So at the halfway height the radius is half of the base radius. At one third of the way up, it is two thirds of the base radius. The same works for the side length of a square pyramid." },
            {
              type: "equation",
              name: "Radius of a parallel slice of a cone",
              latex: "r_x=r\\cdot\\dfrac{h-x}{h}",
              inWords: "The slice radius equals the base radius times the fraction of the height that is left above the cut.",
              symbols: [
                { symbol: "r_x", meaning: "the radius of the circular slice at height $x$. The small $x$ after the $r$ is a label, not a multiplication." },
                { symbol: "r", meaning: "the radius of the cone's base." },
                { symbol: "h", meaning: "the height of the cone, from base to apex." },
                { symbol: "x", meaning: "how far above the base the cut is, in the same units as $h$." },
                { symbol: "h-x", meaning: "the height remaining between the cut and the apex." },
                { symbol: "\\dfrac{h-x}{h}", meaning: "the fraction of the height that remains. It is $1$ at the base ($x=0$) and $0$ at the apex ($x=h$)." },
              ],
              use: "Use it for a cut parallel to the base of a cone. For a square pyramid, replace $r$ by the base side length to get the side length of the square slice. Condition: $0\\le x\\le h$.",
              example: "A cone has $r=6$ and $h=9$. A cut $3$ above the base has $r_x=6\\cdot\\dfrac{9-3}{9}=6\\cdot\\dfrac{6}{9}=4$.",
            },
            { type: "callout", tone: "why", text: "The cone's side is a straight line from the edge of the base up to the apex. A straight line rises at a steady rate, so the radius drops by the same amount for each unit of height. Dropping from $r$ to $0$ over height $h$ means the fraction of the radius left matches the fraction of the height left." },
          ],
        },
        {
          id: "sphere-slices",
          title: "Slicing a sphere",
          blocks: [
            { type: "text", text: "Every cut through a sphere is a circle, but not every circle is the same size. The biggest circle comes from a cut through the center." },
            { type: "term", term: "Pythagorean theorem", meaning: "A rule for a right triangle (one with a 90 degree corner). If the two shorter sides are $a$ and $b$ and the longest side is $c$, then $a^2+b^2=c^2$.", example: "Sides $3$ and $4$ give $9+16=25$, so the longest side is $5$." },
            { type: "term", term: "Great circle", meaning: "The largest circle you can get from a plane cutting a sphere. The plane passes through the center, so the circle has the same radius as the sphere.", example: "The equator of the Earth." },
            { type: "visual", visual: { kind: "diagram", diagram: { type: "solid", solid: "sphere", labels: { r: "R" }, caption: "A sphere of radius $R$. A plane at distance $d$ from the center cuts a circle of radius $\\rho$." } } },
            { type: "text", text: "Draw a right triangle: one leg goes from the center to the middle of the slice (length $d$), the other leg goes across the slice from its middle to its edge (length $\\rho$), and the hypotenuse goes from the center to that edge point, which lies on the sphere (length $R$). The Pythagorean theorem, $d^2+\\rho^2=R^2$, then gives the slice radius." },
            {
              type: "equation",
              name: "Radius of a plane slice of a sphere",
              formulaId: "u4.sphere-slice-radius",
              latex: "\\rho=\\sqrt{R^2-d^2}",
              inWords: "The slice radius is the square root of the sphere's radius squared minus the distance squared.",
              symbols: [
                { symbol: "\\rho", meaning: "the Greek letter rho, said \"row\". Here it is the radius of the circular slice." },
                { symbol: "R", meaning: "the radius of the sphere, the distance from its center to its surface." },
                { symbol: "d", meaning: "the distance from the center of the sphere to the cutting plane, measured straight (at a right angle to the plane)." },
                { symbol: "R^2,\\ d^2", meaning: "each number multiplied by itself." },
                { symbol: "\\sqrt{\\ }", meaning: "the square root sign: the positive number that gives the value inside when multiplied by itself." },
              ],
              use: "Use it when a plane cuts a sphere and you need the slice's radius or area. Condition: $0\\le d<R$. At $d=0$ you get a great circle ($\\rho=R$). At $d=R$ the plane only touches the sphere at one point, and for $d>R$ it misses the sphere.",
              example: "$R=13$, $d=5$: $\\rho=\\sqrt{13^2-5^2}=\\sqrt{169-25}=\\sqrt{144}=12$.",
            },
            { type: "callout", tone: "warning", text: "The answer is NOT $R-d$. For $R=13$ and $d=5$, $R-d=8$, but the correct radius is $12$. The slice radius comes from the Pythagorean theorem." },
            { type: "text", text: "The area of a circle is $\\pi$ times its radius squared, so the slice has area $\\pi\\rho^2$. Here $\\pi\\approx3.14159$ is the fixed number that links a circle's size to its radius." },
            {
              type: "equation",
              name: "Area of a circular slice",
              latex: "A=\\pi\\rho^2",
              inWords: "The area equals pi times the slice radius squared.",
              symbols: [
                { symbol: "A", meaning: "the area of the slice, in square units." },
                { symbol: "\\pi", meaning: "pi, about $3.14159$. Leave it as the symbol $\\pi$ when the answer is asked \"in terms of $\\pi$\"." },
                { symbol: "\\rho", meaning: "the radius of the slice." },
              ],
              use: "Use it for the area of any circular cross section, once you know its radius.",
              example: "Slice radius $12$: $A=\\pi(12)^2=144\\pi$.",
            },
          ],
        },
      ],
    },
    {
      id: "holes",
      title: "Solids with holes",
      blocks: [
        { type: "text", text: "If a solid has a hole, a cut that crosses the hole shows empty space where the hole is. Think of a cube with a round hole drilled straight down through the top to the bottom." },
        {
          type: "table",
          headers: ["Cut of the cube with a round hole", "Does it cross the hole?", "Cross section"],
          rows: [
            ["Horizontal, at any height", "Yes, the hole runs top to bottom", "A **square with a circular hole** in the middle"],
            ["Vertical through the center of the hole", "Yes, through the middle", "**Two rectangles** with a gap between them"],
            ["Vertical, parallel to a face, near it and missing the hole", "No", "One full **square**"],
          ],
        },
        {
          type: "list",
          items: [
            "A horizontal cut looks like the **top view**. From above you see the square and the circle, so the cut keeps the square and removes the circle.",
            "A vertical cut through the middle of the hole passes through empty space in the middle, so the solid material shows up only on the left and right.",
            "A **dashed line** in a drawing means a hidden part inside the solid, such as the edge of a hole.",
          ],
        },
        { type: "callout", tone: "warning", text: "Do not forget the hole. If the plane passes through empty space, nothing is drawn there. A horizontal cut of the holed cube is not a solid square, and it is not a circle: the circle is the part that is missing." },
      ],
    },
    {
      id: "side-views",
      title: "Reading a side-view drawing",
      blocks: [
        { type: "text", text: "Many tests show the solid from the side and draw the cutting plane as a line. You then picture the plane as a sheet coming straight out of the page along that line." },
        {
          type: "list",
          items: [
            "A **horizontal line** is a cut parallel to the base: use the horizontal column of the table.",
            "A **vertical line through the apex** of a cone or pyramid gives a **triangle**.",
            "A **vertical line through the middle** of a cylinder gives a **rectangle**.",
            "A **slanted or off-center line**: count which faces the plane crosses. Each face it crosses gives **one edge** of the slice.",
          ],
        },
        { type: "text", text: "For example, a vertical plane parallel to a base edge of a square pyramid, missing the apex, crosses the base and three slanted faces. That is four edges, so the slice is a **trapezoid**. A tilted plane that stays on the curved side of a cylinder gives an ellipse." },
        { type: "callout", tone: "tip", text: "If a drawing is hard to picture, hold a pencil as the cutting line and imagine the sheet it sweeps out. Count the faces it crosses." },
      ],
    },
    {
      id: "rotation",
      title: "Spinning a flat shape into a solid",
      blocks: [
        { type: "text", text: "Cross sections turn a solid into a flat shape. Rotation does the reverse: you spin a flat shape and it sweeps out a solid." },
        { type: "term", term: "Axis of rotation", meaning: "The fixed line the flat shape is spun around.", example: "A door spins around its hinge line." },
        { type: "term", term: "Rotate 360 degrees", meaning: "Turn all the way around once, back to the start. A full turn is $360^\\circ$ (360 degrees).", example: "A spinning top making one full turn." },
        { type: "term", term: "Solid of revolution", meaning: "The 3-D solid produced by rotating a 2-D shape $360^\\circ$ about an axis.", example: "A rectangle spun about one of its sides gives a cylinder." },
        { type: "term", term: "Leg and hypotenuse", meaning: "In a right triangle, the two sides that meet at the right angle are the legs. The longest side, across from the right angle, is the hypotenuse.", example: "A triangle with sides $3$, $4$, $5$ has legs $3$ and $4$ and hypotenuse $5$." },
        { type: "term", term: "Diameter", meaning: "The full width across a circle, through its center. It is twice the radius. The radius is the distance from the center to the edge.", example: "A circle of radius $5$ has diameter $10$." },
        { type: "text", text: "Which solid you get depends on the shape and on where the axis is." },
        {
          type: "table",
          headers: ["Flat shape", "Axis", "Solid"],
          rows: [
            ["Rectangle", "One of its sides", "**Cylinder**"],
            ["Right triangle", "A leg (a side next to the right angle)", "**Cone**"],
            ["Right triangle", "The hypotenuse (the longest side)", "Two cones joined base to base (a **double cone**)"],
            ["Semicircle", "Its diameter (the straight edge)", "**Sphere**"],
            ["Quarter circle", "One of its straight edges", "**Hemisphere** (half a sphere)"],
            ["Right trapezoid", "The leg perpendicular to the parallel sides", "A cone with its tip cut off (a **frustum**)"],
            ["Rectangle", "A line parallel to one side that does NOT touch it", "**Hollow cylinder** (a pipe)"],
            ["Circle", "A line outside it", "**Torus** (a donut)"],
          ],
        },
        { type: "visual", visual: { kind: "solid-3d", props: { solid: "cone" }, caption: "A right triangle spun about one leg makes this cone." } },
      ],
      subsections: [
        {
          id: "radius-and-height",
          title: "Reading the radius and height from the flat shape",
          blocks: [
            {
              type: "list",
              items: [
                "The side that lies **along the axis** becomes the **height** $h$.",
                "A side **perpendicular to the axis** sweeps a circle. Its distance from the axis becomes the **radius** $r$.",
                "If there is a **gap** between the shape and the axis, the solid has a **hole** (a hollow solid).",
              ],
            },
            { type: "callout", tone: "warning", text: "Which side you choose as the axis matters. A right triangle with legs $3$ and $4$ gives volume $12\\pi$ about the leg $4$, but $16\\pi$ about the leg $3$. Always draw the axis first." },
          ],
        },
        {
          id: "volume-formulas",
          title: "The volume formulas you need",
          blocks: [
            { type: "text", text: "Volume is how much space a solid takes up, in cubic units such as cm$^3$. Four formulas cover the rotation problems. In each one, $\\pi\\approx3.14159$, and $r$ is a radius, not a diameter. A diameter is the full width across a circle, so halve it to get the radius." },
            {
              type: "equation",
              name: "Volume of a cylinder",
              formulaId: "u4.cylinder-volume",
              latex: "V=\\pi r^2h",
              inWords: "The volume equals pi times the radius squared times the height.",
              symbols: [
                { symbol: "V", meaning: "volume, in cubic units." },
                { symbol: "\\pi", meaning: "pi, about $3.14159$." },
                { symbol: "r", meaning: "the radius of the circular base." },
                { symbol: "r^2", meaning: "$r\\times r$. Square the radius, not $\\pi r$." },
                { symbol: "h", meaning: "the height. $\\pi r^2$ is the area of the base, and multiplying by height stacks that area up." },
              ],
              use: "Use it for any cylinder, such as the solid from spinning a rectangle about one of its sides.",
              example: "$r=4$, $h=10$: $V=\\pi(4)^2(10)=\\pi(16)(10)=160\\pi$.",
            },
            {
              type: "equation",
              name: "Volume of a cone",
              formulaId: "u4.cone-volume",
              latex: "V=\\tfrac13\\pi r^2h",
              inWords: "The volume equals one third times pi times the radius squared times the height.",
              symbols: [
                { symbol: "V", meaning: "volume, in cubic units." },
                { symbol: "\\tfrac13", meaning: "one third. A cone holds exactly one third as much as the cylinder with the same base and height." },
                { symbol: "\\pi r^2", meaning: "the area of the circular base." },
                { symbol: "r", meaning: "the radius of the base." },
                { symbol: "h", meaning: "the perpendicular height, from the base straight up to the apex. It is not the slant height." },
              ],
              use: "Use it for a cone, such as the solid from spinning a right triangle about a leg. If only the slant height $\\ell$ is given, find $h$ first.",
              example: "$r=3$, $h=7$: $V=\\tfrac13\\pi(9)(7)=\\tfrac13\\pi(63)=21\\pi$.",
            },
            {
              type: "equation",
              name: "Slant height of a cone",
              latex: "\\ell=\\sqrt{r^2+h^2}",
              inWords: "The slant height is the square root of the radius squared plus the height squared.",
              symbols: [
                { symbol: "\\ell", meaning: "the slant height: the length along the cone's side from the edge of the base to the apex. This is the hypotenuse of the triangle that was spun." },
                { symbol: "r", meaning: "the base radius, one leg of the right triangle." },
                { symbol: "h", meaning: "the height, the other leg." },
              ],
              use: "Use it when the triangle that makes the cone has its hypotenuse unknown. It is the Pythagorean theorem.",
              example: "$r=3$, $h=4$: $\\ell=\\sqrt{9+16}=\\sqrt{25}=5$.",
            },
            {
              type: "equation",
              name: "Volume of a sphere",
              formulaId: "u4.sphere-volume",
              latex: "V=\\tfrac43\\pi r^3",
              inWords: "The volume equals four thirds times pi times the radius cubed.",
              symbols: [
                { symbol: "V", meaning: "volume, in cubic units." },
                { symbol: "\\tfrac43", meaning: "four thirds, a fixed number." },
                { symbol: "\\pi", meaning: "pi, about $3.14159$." },
                { symbol: "r^3", meaning: "$r\\times r\\times r$. Cube the radius." },
                { symbol: "r", meaning: "the radius of the sphere." },
              ],
              use: "Use it for a ball, or for the solid from spinning a semicircle about its diameter.",
              example: "$r=6$: $V=\\tfrac43\\pi(216)=288\\pi$, because $\\tfrac43\\times216=288$.",
            },
            {
              type: "equation",
              name: "Hollow cylinder (washer) volume",
              formulaId: "u4.washer-volume",
              latex: "V=\\pi\\left(R^2-r^2\\right)h",
              inWords: "The volume equals pi times the outer radius squared minus the inner radius squared, times the height.",
              symbols: [
                { symbol: "V", meaning: "volume, in cubic units." },
                { symbol: "R", meaning: "the outer radius, the distance from the axis to the far edge of the shape." },
                { symbol: "r", meaning: "the inner radius, the distance from the axis to the near edge (the size of the hole)." },
                { symbol: "R^2-r^2", meaning: "outer radius squared minus inner radius squared. Subtract the squares; do not square the difference." },
                { symbol: "\\pi\\left(R^2-r^2\\right)", meaning: "the area of the ring-shaped base, called a washer." },
                { symbol: "h", meaning: "the height (the length of the pipe along the axis)." },
              ],
              use: "Use it for pipes and for a rectangle spun about a line that does not touch it. Condition: $R>r\\ge0$. It equals the big cylinder minus the cylinder-shaped hole.",
              example: "$R=5$, $r=3$, $h=4$: $V=\\pi(25-9)(4)=\\pi(16)(4)=64\\pi$.",
            },
            { type: "callout", tone: "why", text: "The hollow cylinder is the big cylinder with the hole cut out: $\\pi R^2h-\\pi r^2h$. Factoring out the common $\\pi h$ gives $\\pi h(R^2-r^2)$, which is the same as the formula." },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Methods",
      blocks: [],
      subsections: [
        {
          id: "method-name-slice",
          title: "Method: name a cross section",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "**Name the solid** and mark any hole or cut-out.",
                "**Find the direction** of the plane: parallel to the base, vertical, or tilted.",
                "**Check** whether it passes through the apex or axis, and whether it crosses a hole.",
                "**Picture the cut face**, or count the faces the plane crosses (one edge per face).",
                "**Match** it to the table of standard slices and name the shape.",
              ],
            },
          ],
        },
        {
          id: "method-rotate",
          title: "Method: rotate a shape and find the volume",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "**Draw the shape and the axis.**",
                "**Name the solid** from the table of rotations.",
                "**Read $r$ and $h$**: height along the axis, radius perpendicular to it. If there is a gap, find $R$ and $r$.",
                "**Pick the formula**, plug in, and square or cube with care.",
                "**Write the units cubed** (for example cm$^3$).",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Cuts of a cone",
          problem: "A plane cuts a cone parallel to its circular base. What is the cross section? What if the plane is vertical and passes through the apex?",
          steps: [
            { text: "A cut parallel to the base is horizontal. At every height the cone is round, only smaller than the base. So the slice is a circle.", math: "\\text{horizontal cut}=\\text{circle}" },
            { text: "A vertical cut through the apex goes straight down the middle and shows the cone's side profile: two slanted sides and the width of the base. Two equal slanted sides and a base make an isosceles triangle.", math: "\\text{vertical cut through apex}=\\text{isosceles triangle}" },
          ],
          answer: "A circle for the parallel cut. An isosceles triangle for the vertical cut through the apex.",
        },
        {
          type: "example",
          title: "Three cuts of a square pyramid",
          problem: "Name the cross section of a square pyramid for (a) a plane parallel to the base, (b) a vertical plane through the apex and the midpoints of two opposite base edges, (c) a vertical plane parallel to a base edge that does not pass through the apex.",
          steps: [
            { text: "(a) A cut parallel to the base copies the base, smaller. The base is a square, so the slice is a square. It is not a triangle: the triangles are the slanted faces.", math: "\\text{square}" },
            { text: "(b) This plane contains the apex and the center line of the base. It runs through the middle of two opposite slanted faces and cuts the base along one line piece. You see the base line piece and two slanted edges, which makes a triangle with two equal sides.", math: "\\text{isosceles triangle}" },
            { text: "(c) The plane stands on the base along a line piece parallel to a base edge. It crosses the base, two slanted faces on its sides, and the slanted face that leans toward it. That is four edges. The bottom and the top are parallel (both are parallel to the base edge), and the two sides lean toward each other, so they are not parallel.", math: "\\text{trapezoid}" },
          ],
          answer: "(a) square, (b) isosceles triangle, (c) trapezoid.",
        },
        {
          type: "example",
          title: "A cube with a hole",
          problem: "A cube has a cylindrical hole drilled straight through from the top face to the bottom face, through its center. Describe (a) a horizontal slice halfway up, (b) a vertical slice through the center of the hole, (c) a vertical slice near one face that misses the hole.",
          steps: [
            { text: "(a) A horizontal slice is a square, the shape of the cube's layer, with a circle removed from the middle because the hole runs through every layer.", math: "\\text{square with a circular hole}" },
            { text: "(b) The plane passes through the middle of the hole. The part of the plane inside the hole is empty, so material remains on the left and on the right only: two rectangles with a gap between them.", math: "\\text{two rectangles with a gap}" },
            { text: "(c) This plane never reaches the hole, so it cuts only solid material. The cut is the whole face-shaped slice of the cube.", math: "\\text{a full square}" },
          ],
          answer: "(a) a square with a circular hole. (b) two rectangles separated by a gap. (c) a solid square.",
        },
        {
          type: "example",
          title: "A slice of a sphere",
          problem: "A sphere has radius $10$ cm. A plane cuts it $6$ cm from the center. Find the radius and area of the slice, in terms of $\\pi$.",
          steps: [
            { text: "The slice is a circle. Its radius comes from the right triangle with hypotenuse $R=10$ and one leg $d=6$. Write the formula.", math: "\\rho=\\sqrt{R^2-d^2}" },
            { text: "Substitute the numbers. Square each first: $10^2=100$ and $6^2=36$.", math: "\\rho=\\sqrt{100-36}" },
            { text: "Subtract inside the root, then take the square root: $64=8\\times8$.", math: "\\rho=\\sqrt{64}=8" },
            { text: "The area of a circle is $\\pi$ times the radius squared. $8^2=64$.", math: "A=\\pi(8)^2=64\\pi" },
          ],
          answer: "Radius $8$ cm, area $64\\pi\\ \\text{cm}^2$ (about $201.06\\ \\text{cm}^2$).",
        },
        {
          type: "example",
          title: "Rotate a right triangle",
          problem: "A right triangle with legs $3$ cm and $4$ cm is rotated $360^\\circ$ about its $4$ cm leg. Name the solid, and find its volume and slant height.",
          steps: [
            { text: "The $4$ cm leg lies along the axis, so it is the height. The $3$ cm leg is perpendicular to the axis and sweeps a circle, so it is the radius.", math: "r=3,\\quad h=4" },
            { text: "A right triangle spun about a leg makes a cone. Use the cone volume formula. $3^2=9$ and $9\\times4=36$.", math: "V=\\tfrac13\\pi(3)^2(4)=\\tfrac13\\pi(36)" },
            { text: "One third of $36$ is $12$.", math: "V=12\\pi" },
            { text: "The slant height is the hypotenuse of the original triangle. By the Pythagorean theorem, $3^2+4^2=9+16=25$ and $\\sqrt{25}=5$.", math: "\\ell=\\sqrt{3^2+4^2}=5" },
            { text: "Check the other axis. About the $3$ cm leg, $r=4$ and $h=3$, so $V=\\tfrac13\\pi(16)(3)=16\\pi$. The axis changes the answer.", math: "\\tfrac13\\pi(16)(3)=16\\pi" },
          ],
          answer: "A cone with $V=12\\pi\\ \\text{cm}^3$ (about $37.70\\ \\text{cm}^3$) and slant height $5$ cm.",
        },
        {
          type: "example",
          title: "A rectangle that does not touch the axis",
          problem: "A rectangle $2$ cm wide and $5$ cm tall sits $3$ cm to the right of a vertical line. It is rotated $360^\\circ$ about that line. Name the solid, find its volume, and describe its horizontal and vertical cross sections.",
          steps: [
            { text: "There is a $3$ cm gap between the axis and the rectangle, so the solid has a hole down the middle: a hollow cylinder. The inner radius is the gap. The outer radius adds the width of the rectangle. The height is along the axis.", math: "r=3,\\quad R=3+2=5,\\quad h=5" },
            { text: "Use the washer formula. Square the radii first: $5^2=25$ and $3^2=9$.", math: "V=\\pi(25-9)(5)" },
            { text: "Subtract inside the bracket, then multiply: $16\\times5=80$.", math: "V=\\pi(16)(5)=80\\pi" },
            { text: "A horizontal slice is a ring: the circle of radius $5$ with the circle of radius $3$ removed. Its area is $\\pi(25-9)$.", math: "A=16\\pi" },
            { text: "A vertical slice through the axis is two $2\\times5$ rectangles separated by a gap $6$ wide, the diameter of the hole.", math: "6=2\\times3" },
            { text: "Check: ring area times height should equal the volume.", math: "16\\pi\\cdot5=80\\pi" },
          ],
          answer: "A hollow cylinder with $V=80\\pi\\ \\text{cm}^3$ (about $251.33\\ \\text{cm}^3$). Horizontal slices are rings, and vertical slices through the axis are two rectangles with a gap.",
        },
        {
          type: "example",
          title: "A slice of a cone, with the size",
          problem: "A cone has base radius $6$ and height $9$. A plane parallel to the base cuts it $3$ above the base. Find the slice radius and area.",
          steps: [
            { text: "A parallel cut of a cone is a circle. Find how much height remains above the cut: $9-3=6$.", math: "h-x=9-3=6" },
            { text: "The slice radius is the base radius times the fraction of height remaining, $\\tfrac{6}{9}=\\tfrac23$. Then $6\\times\\tfrac23=4$.", math: "r_x=6\\cdot\\dfrac{6}{9}=4" },
            { text: "The area of a circle is $\\pi r^2$, and $4^2=16$.", math: "A=\\pi(4)^2=16\\pi" },
          ],
          answer: "A circle of radius $4$ and area $16\\pi$.",
        },
        {
          type: "try",
          prompt: "A plane cuts a cylinder with a vertical cut straight through its axis. What is the cross section?",
          answer: "A rectangle.",
          hint: "Picture slicing a can lengthwise. You see the side profile.",
        },
        {
          type: "try",
          prompt: "A sphere has radius $5$. A plane is $3$ from its center. Find the slice's radius and area.",
          answer: "$\\rho=\\sqrt{25-9}=\\sqrt{16}=4$, so $A=\\pi(4)^2=16\\pi$.",
          hint: "Use $\\rho=\\sqrt{R^2-d^2}$. Do not use $R-d$.",
        },
        {
          type: "try",
          prompt: "A rectangle $4$ wide and $6$ tall touches a vertical line along one of its $6$-tall sides and is rotated $360^\\circ$ about that line. Name the solid and find its volume in terms of $\\pi$.",
          answer: "A cylinder with $r=4$ and $h=6$: $V=\\pi(16)(6)=96\\pi$.",
          hint: "The side along the axis is the height. The width is the radius.",
        },
        {
          type: "try",
          prompt: "A cone has base radius $6$ and height $9$. What is the radius of the slice $6$ above the base? Compare with the cut $3$ above.",
          answer: "$r_x=6\\cdot\\dfrac{9-6}{9}=6\\cdot\\dfrac{3}{9}=2$. The cut $3$ above gave $4$, so higher cuts are smaller.",
          hint: "Find $h-x$ first.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Giving the whole solid or its net as the answer", "A cross section is only the flat face exposed by the cut", "Imagine the cut, then look straight at the cut face"],
            ["Saying every cut of a pyramid is a triangle", "A cut parallel to the base copies the base", "Triangles come from vertical cuts through the apex"],
            ["Saying every cut of a cone is a circle", "Only a cut parallel to the base is a circle; a tilted cut gives an ellipse", "Ask whether the cut is parallel, vertical or tilted"],
            ["Ignoring holes and dashed lines", "A plane through empty space shows nothing there", "Mark the hole and see whether the plane crosses it"],
            ["Using the wrong axis in a rotation", "The side along the axis becomes the height; the other becomes the radius", "Draw the axis first, then label $h$ and $r$"],
            ["Slice radius $=R-d$ for a sphere", "The radius comes from the right triangle, not subtraction", "Use $\\rho=\\sqrt{R^2-d^2}$"],
            ["Squaring the difference: $\\pi(R-r)^2h$", "The ring area is a difference of two circle areas", "Write $\\pi(R^2-r^2)h$"],
          ],
        },
        { type: "callout", tone: "warning", text: "Do not say that a tilted cut of a cone is always an ellipse. It is an ellipse only when the plane crosses every slanted side. A plane parallel to one slanted side gives a parabola, and a steeper plane gives a hyperbola. Tests at this level use the ellipse." },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            "Mr. Gloade's **Cross Section Worksheet** is multiple choice, with figures and letter answers. It has a plane through a square pyramid, a cube with a cylindrical hole cut horizontally and vertically, a cone cut horizontally (a circle), and a side view of a plane through the apex of a pyramid (a triangle).",
            "Work out each answer from the **three questions** (parallel, vertical or tilted; through the apex or axis; crosses a hole?) so that you can explain it, not only guess a letter.",
            "Cross sections are not on the Unit 4 review packet, but they can still appear on the test.",
            "Rotation problems are listed on the unit overview as **supplemental**. The same cone, cylinder and sphere formulas apply.",
            "Show the radius and height you read from the figure, and write **cubic units** for volume.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to remember", "Example"],
    rows: [
      ["Cross section", "The flat 2-D shape where a plane meets a solid", "A cut across a can gives a circle"],
      ["Parallel to the base", "Copy of the base, smaller for cones and pyramids", "Cone gives a circle; square pyramid gives a square"],
      ["Vertical through axis or apex", "The side profile", "Cylinder: rectangle. Cone or pyramid: isosceles triangle"],
      ["Sphere", "Every cut is a circle; $\\rho=\\sqrt{R^2-d^2}$", "$R=13$, $d=5$ gives $\\rho=12$"],
      ["Solids with holes", "A plane through the hole shows a gap", "Horizontal cut of a holed cube: square with a circular hole"],
      ["Rotation", "Axis side becomes the height, perpendicular side becomes the radius", "Right triangle (legs 3 and 4) about the 4 leg: $V=12\\pi$"],
      ["Hollow cylinder", "$V=\\pi(R^2-r^2)h$", "$R=5$, $r=3$, $h=5$ gives $80\\pi$"],
    ],
  },
  practice: ["u4.cross-sections.slices", "u4.cross-sections.possible", "u4.cross-sections.rotation", "u4.cross-sections.rotation-volume"],
};
