import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u4-d1-circles",
  unitId: "u4",
  title: "Circles",
  subtitle: "How to write a circle as an equation, read one, and change it between its two forms.",
  bigIdea:
    "A **circle** is every point that is the same distance from one fixed point. Writing that sentence with coordinates gives the circle equation $(x-h)^2+(y-k)^2=r^2$, which tells you the center and the size at a glance. Once you can read it, write it from clues (a point, a diameter, an area, a tangent line) and move it to and from its expanded form, circles become routine.",
  before: ["f-coordinate-plane", "f-geometry-basics", "f-signed-arithmetic", "f-exponents-roots", "f-right-triangles", "f-factoring", "f-quadratics"],
  videos: [
    {
      youtubeId: "u_39J-syjB0",
      title: "Graphing Circles and Writing Equations of Circles In Standard Form - Conic Sections",
      seconds: 604,
      why: "Graphing a circle and writing its equation in standard form, which is the center-radius form used in these notes. Watch it with **The circle equation** and **Writing the equation from clues**.",
    },
    {
      youtubeId: "WOb25i8FBBw",
      title: "How To Solve Quadratic Equations By Completing The Square",
      seconds: 787,
      why: "Shows the completing-the-square method on quadratic equations. In these notes you use the same move on the $x$ terms and then on the $y$ terms of a circle. Watch it with **General form and completing the square**.",
    },
    {
      youtubeId: "D4nGkWOPb6M",
      title: "Circles - Area, Circumference, Radius & Diameter Explained!",
      seconds: 1040,
      why: "The basic circle measures: radius, diameter, circumference and area. Goes with **Measuring a circle**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a circle is and why you care",
      blocks: [
        {
          type: "text",
          text: "You know a circle by its shape: a round loop, like a coin or a wheel. In math class a circle is described by one exact rule, and that rule can be written as an equation. With the equation, a computer or a calculator can draw the circle, and you can find out whether any point is on it, inside it or outside it. Wheels, clocks, radar ranges and satellite dishes all use this idea. These notes follow the course of Mr. Gloade, the teacher whose lessons this unit is built on, so you will see his name where he has a special way of writing things.",
        },
        {
          type: "term",
          term: "Circle",
          meaning: "The set of all points in a flat surface (a **plane**) that are the same distance from one fixed point.",
          example: "A coin lying flat: the edge of the coin is the circle.",
        },
        {
          type: "term",
          term: "Center",
          meaning: "The fixed point in the middle. Every point of the circle is the same distance from it. The center is **not** part of the circle itself.",
        },
        {
          type: "term",
          term: "Radius ($r$)",
          meaning: "The distance from the center to any point on the circle. Its plural is *radii*. All radii of one circle are equal.",
          example: "If the center of a pizza is 6 inches from the crust, then $r=6$ inches.",
        },
        {
          type: "term",
          term: "Diameter ($d$)",
          meaning: "A straight segment that goes through the center and has both ends on the circle. Its length is **twice the radius**, $d=2r$. So the radius is half the diameter, $r=d\\div2$.",
          example: "A circle with diameter 10 has $r=10\\div2=5$.",
        },
        {
          type: "term",
          term: "Coordinate plane",
          meaning: "A flat grid with a horizontal number line (the **x-axis**) and a vertical number line (the **y-axis**). Each point is named by an **ordered pair** $(x,y)$: first how far left or right, then how far up or down. The **origin** is the point $(0,0)$ where the axes cross.",
          example: "The point $(3,-2)$ is 3 steps right of the origin and 2 steps down.",
        },
        {
          type: "term",
          term: "Circumference ($C$)",
          meaning: "The distance **around** the circle, like the length of a string wrapped once around a coin. It is a length.",
        },
        {
          type: "term",
          term: "Area ($A$)",
          meaning: "The amount of flat space **inside** the circle, measured in square units (for example square feet).",
        },
        {
          type: "term",
          term: "Pi ($\\pi$)",
          meaning: "A constant number, about $3.14159$, that never ends and never repeats. It is the circumference of any circle divided by its diameter. On a calculator, use the $\\pi$ key. Many answers are left as a multiple of $\\pi$, such as $10\\pi$, to be exact.",
        },
      ],
    },
    {
      id: "tools",
      title: "Tools you need first: squares, roots and absolute value",
      blocks: [
        {
          type: "text",
          text: "Circle equations use squares and square roots all the time. Learn these four small ideas first and the rest of the page will make sense.",
        },
        {
          type: "term",
          term: "Square (squared)",
          meaning: "To square a number, multiply it by itself. We write a small $2$ up high: $5^2$ means $5\\times5=25$. A squared number is never negative, because a negative times a negative is positive.",
          example: "$(-4)^2=(-4)\\times(-4)=16$.",
        },
        {
          type: "term",
          term: "Square root ($\\sqrt{\\ \\ }$)",
          meaning: "The square root undoes squaring. $\\sqrt{25}$ asks: what positive number times itself gives $25$? The answer is $5$.",
          example: "$\\sqrt{49}=7$ because $7\\times7=49$.",
        },
        {
          type: "term",
          term: "Simplifying a square root",
          meaning: "Many numbers are not perfect squares (such as $12$), so their roots do not come out even. To simplify, split the number into a perfect square times another number, then take the root of the perfect square: $\\sqrt{12}=\\sqrt{4\\cdot3}=\\sqrt4\\cdot\\sqrt3=2\\sqrt3$. If no perfect square (4, 9, 16, 25, 36, ...) divides the number, leave it alone, such as $\\sqrt{47}$.",
          example: "$\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt2$.",
        },
        {
          type: "term",
          term: "Absolute value ($|\\ \\ |$)",
          meaning: "The distance of a number from $0$ on the number line, so it is never negative. Drop the minus sign if there is one.",
          example: "$|-5|=5$ and $|5|=5$. Also $|4-(-1)|=|5|=5$.",
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: a circle on a grid",
      blocks: [
        {
          type: "text",
          text: "Look at the picture before reading any rule. The circle below has its center at $(2,-1)$. The dot on the right is 3 steps from the center, so the radius is 3. Count 3 steps up, 3 steps down and 3 steps left from the center and you reach three more points of the circle.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-5, 7],
              y: [-6, 5],
              curves: [{ kind: "parametric", x: "2+3*cos(t)", y: "-1+3*sin(t)", t: [0, 6.283185307], tone: "accent" }],
              points: [{ x: 2, y: -1, label: "(2, -1)", tone: "accent" }, { x: 5, y: -1, label: "r = 3", tone: "muted" }],
              caption: "Center $(2,-1)$, radius $3$. Every point on the curve is 3 units from the center.",
            },
            caption: "Center $(2,-1)$, radius $3$. Every point on the curve is 3 units from the center.",
          },
        },
        {
          type: "list",
          items: [
            "The **center** tells you where the circle sits. Moving the center moves the whole circle without changing its size.",
            "The **radius** tells you how big it is. A bigger radius gives a bigger circle.",
            "To **graph** a circle, plot the center, then plot four points: $r$ units right, left, up and down. Draw a smooth round curve through them. Mr. Gloade graphs this way.",
            "To **read** a circle from a graph, find the center point, then count the steps from the center to the edge in one direction. That count is $r$.",
          ],
        },
        {
          type: "try",
          prompt: "The picture above shows center $(2,-1)$ and radius $3$. Name the four points you would plot to graph it.",
          hint: "Add 3 to $x$ for right, subtract 3 from $x$ for left, add 3 to $y$ for up, subtract 3 from $y$ for down. Start at $(2,-1)$.",
          answer: "Right $(5,-1)$, left $(-1,-1)$, up $(2,2)$, down $(2,-4)$.",
        },
        {
          type: "visual",
          visual: {
            kind: "circle-equation-explorer",
            caption: "Move the center and change the radius. Watch how the equation changes, especially the signs inside the parentheses.",
          },
        },
      ],
    },
    {
      id: "measuring",
      title: "Measuring a circle: circumference and area",
      blocks: [
        {
          type: "text",
          text: "Two measures come from the radius. Mr. Gloade also asks you to work **backward**: given a circumference or an area, find $r$, because the circle equation needs the radius.",
        },
      ],
      subsections: [
        {
          id: "circumference",
          title: "Circumference",
          blocks: [
            {
              type: "equation",
              name: "Circumference of a circle",
              latex: "C=2\\pi r=\\pi d",
              inWords: "The distance around a circle equals two times pi times the radius, which is the same as pi times the diameter.",
              symbols: [
                { symbol: "C", meaning: "the circumference, the distance around the circle. It has length units (inches, meters)." },
                { symbol: "\\pi", meaning: "pi, about $3.14159$. Keep it as the symbol $\\pi$ for an exact answer." },
                { symbol: "r", meaning: "the radius, the distance from the center to the circle." },
                { symbol: "d", meaning: "the diameter, $d=2r$. This is why $2\\pi r$ and $\\pi d$ are the same." },
                { symbol: "2\\pi r", meaning: "the numbers $2$, $\\pi$ and $r$ multiplied together. When symbols sit next to each other, they are multiplied." },
              ],
              use: "Use it to go from a radius or diameter to the distance around, or backward: $r=\\dfrac{C}{2\\pi}$. Requires $r>0$.",
              example: "Radius $5$: $C=2\\pi(5)=10\\pi\\approx31.42$. Backward: $C=18\\pi$ gives $18\\pi=2\\pi r$, so $r=\\dfrac{18\\pi}{2\\pi}=9$.",
              formulaId: "u4.circle-circumference",
            },
          ],
        },
        {
          id: "area",
          title: "Area",
          blocks: [
            {
              type: "equation",
              name: "Area of a circle",
              latex: "A=\\pi r^2",
              inWords: "The area of a circle equals pi times the radius squared.",
              symbols: [
                { symbol: "A", meaning: "the area inside the circle, in square units." },
                { symbol: "\\pi", meaning: "pi, about $3.14159$." },
                { symbol: "r^2", meaning: "$r$ squared: $r\\times r$. Square the radius first, then multiply by $\\pi$. The $\\pi$ is not squared." },
              ],
              use: "Use it for the space inside a circle. Backward, $r^2=\\dfrac{A}{\\pi}$ gives the right side of the circle equation directly. Requires $r>0$.",
              example: "Radius $3$: $A=\\pi(3)^2=9\\pi\\approx28.27$ square units. Backward: $A=47\\pi$ gives $47\\pi=\\pi r^2$, so $r^2=47$.",
              formulaId: "u4.circle-area",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do not mix up the two. Circumference is a **length** (units like cm) and grows with $r$. Area is **square units** (cm$^2$) and grows with $r^2$. Also do not put $\\pi$ in a circle equation: an area of $47\\pi$ gives $r^2=47$, not $47\\pi$.",
            },
          ],
        },
        {
          id: "measure-practice",
          title: "Practice: work backward",
          blocks: [
        {
          type: "try",
          prompt: "A circle has circumference $22\\pi$. Find $r$ and $r^2$.",
          hint: "Set $22\\pi=2\\pi r$ and divide both sides by $2\\pi$.",
          answer: "$r=\\dfrac{22\\pi}{2\\pi}=11$, so $r^2=11^2=121$.",
        },
        {
          type: "try",
          prompt: "A circle has area $84\\pi$. Find $r^2$ and $r$ (simplified).",
          hint: "Set $84\\pi=\\pi r^2$ and divide both sides by $\\pi$.",
          answer: "$r^2=84$. Then $r=\\sqrt{84}=\\sqrt{4\\cdot21}=2\\sqrt{21}$.",
        },
          ],
        },
      ],
    },
    {
      id: "helper-formulas",
      title: "Two helper formulas: distance and midpoint",
      blocks: [
        {
          type: "text",
          text: "To write a circle equation you often need the distance between two points, or the point exactly halfway between them. Both come from the coordinates.",
        },
        {
          type: "term",
          term: "Segment",
          meaning: "The straight piece of a line between two points, called its **endpoints**.",
        },
        {
          type: "term",
          term: "Midpoint",
          meaning: "The point exactly halfway between the two endpoints of a segment.",
        },
        {
          type: "term",
          term: "Subscript",
          meaning: "A small number written low and to the right of a letter, as in $x_1$. It is a label that tells the first $x$ from the second $x$. It is not a power and not a multiplication.",
          example: "$(x_1,y_1)$ is the first point and $(x_2,y_2)$ is the second point.",
        },
      ],
      subsections: [
        {
          id: "distance",
          title: "Distance formula",
          blocks: [
            {
              type: "text",
              text: "Draw the two points, then draw a horizontal step and a vertical step between them. These make the two short sides of a **right triangle** (a triangle with one square corner). The short sides are called **legs**, and the long slanted side is the **hypotenuse**. The distance between the points is the hypotenuse. The **Pythagorean theorem** says that for a right triangle with legs $a$ and $b$ and hypotenuse $c$, $a^2+b^2=c^2$. That is what gives the distance.",
            },
            {
              type: "callout",
              tone: "why",
              text: "The horizontal leg has length $|x_2-x_1|$ and the vertical leg has length $|y_2-y_1|$. The Pythagorean theorem says (leg)$^2$ + (leg)$^2$ = (hypotenuse)$^2$. Squaring removes any minus sign, so the absolute value bars are not needed once you square. Take the square root of the sum and you have the distance.",
            },
            {
              type: "equation",
              name: "Distance formula",
              latex: "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
              inWords: "The distance equals the square root of the sum of the squared horizontal difference and the squared vertical difference.",
              symbols: [
                { symbol: "d", meaning: "the distance between the two points." },
                { symbol: "(x_1,y_1)", meaning: "the first point. $x_1$ is its left-right position and $y_1$ is its up-down position." },
                { symbol: "(x_2,y_2)", meaning: "the second point." },
                { symbol: "x_2-x_1", meaning: "the horizontal gap: second $x$ minus first $x$." },
                { symbol: "y_2-y_1", meaning: "the vertical gap." },
                { symbol: "\\sqrt{\\ \\ }", meaning: "the square root sign: the positive number that, multiplied by itself, gives the number inside." },
              ],
              use: "Use it to find a radius from a center and a point on the circle. For a circle you often need only $d^2=(x_2-x_1)^2+(y_2-y_1)^2$, because that is $r^2$ and the equation needs $r^2$.",
              example: "From $(-1,2)$ to $(5,10)$: horizontal gap $5-(-1)=6$, vertical gap $10-2=8$. $d=\\sqrt{6^2+8^2}=\\sqrt{36+64}=\\sqrt{100}=10$.",
              formulaId: "u4.distance-formula",
            },
          ],
        },
        {
          id: "midpoint",
          title: "Midpoint formula",
          blocks: [
            {
              type: "text",
              text: "The halfway point is the average of the two $x$ values and the average of the two $y$ values. To average two numbers, add them and divide by 2.",
            },
            {
              type: "equation",
              name: "Midpoint formula",
              latex: "M=\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)",
              inWords: "The midpoint has an x-coordinate that is the average of the two x-coordinates, and a y-coordinate that is the average of the two y-coordinates.",
              symbols: [
                { symbol: "M", meaning: "the midpoint, written as an ordered pair." },
                { symbol: "(x_1,y_1),\\ (x_2,y_2)", meaning: "the two endpoints of the segment." },
                { symbol: "\\dfrac{x_1+x_2}{2}", meaning: "add the two $x$ values, then divide by 2: the average." },
              ],
              use: "The **center of a circle is the midpoint of any diameter**, so use it when a circle is given by the two ends of a diameter. Add, do not subtract.",
              example: "Endpoints $(-4,1)$ and $(2,5)$: $x$: $\\dfrac{-4+2}{2}=\\dfrac{-2}{2}=-1$. $y$: $\\dfrac{1+5}{2}=3$. So $M=(-1,3)$.",
              formulaId: "u4.midpoint-formula",
            },
          ],
        },
        {
          id: "helper-practice",
          title: "Practice: distance",
          blocks: [
        {
          type: "try",
          prompt: "Find the distance between $(2,-3)$ and $(-4,5)$.",
          hint: "Horizontal gap: $-4-2$. Vertical gap: $5-(-3)$.",
          answer: "Gaps are $-6$ and $8$. $d=\\sqrt{(-6)^2+8^2}=\\sqrt{36+64}=\\sqrt{100}=10$.",
        },
          ],
        },
      ],
    },
    {
      id: "circle-equation",
      title: "The circle equation (center-radius form)",
      blocks: [
        {
          type: "text",
          text: "Now the main idea. Pick a center $(h,k)$ and a radius $r$. A point $(x,y)$ is on the circle exactly when its distance to the center equals $r$. The distance formula, with the center as the first point, says $\\sqrt{(x-h)^2+(y-k)^2}=r$. Squaring both sides removes the square root and gives the circle equation.",
        },
        {
          type: "equation",
          name: "Circle in center-radius form",
          latex: "(x-h)^2+(y-k)^2=r^2",
          inWords: "The squared horizontal gap from the center plus the squared vertical gap from the center equals the radius squared.",
          symbols: [
            { symbol: "(x,y)", meaning: "any point on the circle. These two letters stay as letters in the final equation." },
            { symbol: "(h,k)", meaning: "the center. $h$ is its x-coordinate and $k$ is its y-coordinate. These are numbers you fill in." },
            { symbol: "r", meaning: "the radius." },
            { symbol: "r^2", meaning: "the radius squared. The right side is the **square** of the radius, not the radius." },
            { symbol: "x-h", meaning: "how far $x$ is to the right of the center. It is negative when the point is left of the center." },
            { symbol: "y-k", meaning: "how far $y$ is above the center." },
          ],
          use: "Use it to write a circle's equation once you know the center and $r^2$, and to read the center and radius from an equation. Requires $r^2>0$. Mr. Gloade also calls this \"center-radius form\"; some of his keys say \"standard form\". It is the same equation.",
          example: "Center $(-3,2)$, radius $5$: $h=-3$, $k=2$, $r^2=25$. Then $(x-(-3))^2+(y-2)^2=25$, which is $(x+3)^2+(y-2)^2=25$.",
          formulaId: "u4.circle-standard",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why squares and a sum? $(x-h)^2$ is the squared horizontal gap and $(y-k)^2$ is the squared vertical gap, exactly the two squares in the distance formula. The circle rule \"distance equals $r$\" becomes \"squared gaps add to $r^2$\". Squaring both sides is allowed because both sides are never negative.",
        },
      ],
      subsections: [
        {
          id: "origin-case",
          title: "When the center is the origin",
          blocks: [
            {
              type: "text",
              text: "If the center is $(0,0)$, then $h=0$ and $k=0$. Subtracting 0 changes nothing, so the equation shortens. Mr. Gloade writes the short form and does not write $(x-0)^2$.",
            },
            {
              type: "equation",
              name: "Circle centered at the origin",
              latex: "x^2+y^2=r^2",
              inWords: "x squared plus y squared equals the radius squared.",
              symbols: [
                { symbol: "x,\\ y", meaning: "the coordinates of any point on the circle." },
                { symbol: "r^2", meaning: "the radius squared." },
              ],
              use: "Use it only when the center is $(0,0)$.",
              example: "$x^2+y^2=9$: center $(0,0)$ and $r=\\sqrt9=3$. The point $(3,0)$ works: $9+0=9$.",
            },
          ],
        },
        {
          id: "reading",
          title: "Reading an equation: the sign flip",
          blocks: [
            {
              type: "text",
              text: "The parentheses hold $x-h$ and $y-k$, so what you see is the **opposite** of the coordinate.\n\n- $(x+3)^2$ is $(x-(-3))^2$, so $h=-3$.\n- $(y-5)^2$ means $k=5$.\n- $(x-2)^2$ means $h=2$ and $(y+1)^2$ means $k=-1$.\n\nThe number on the right is $r^2$. Take its square root for the radius, and simplify the root if it is not a perfect square: $r^2=12$ gives $r=\\sqrt{12}=\\sqrt{4\\cdot3}=2\\sqrt3$.",
            },
            {
              type: "table",
              headers: ["Equation", "Center $(h,k)$", "$r^2$", "Radius $r$"],
              rows: [
                ["$(x-2)^2+(y+1)^2=9$", "$(2,-1)$", "$9$", "$3$"],
                ["$(x+4)^2+(y-7)^2=20$", "$(-4,7)$", "$20$", "$\\sqrt{20}=2\\sqrt5$"],
                ["$x^2+(y-3)^2=16$", "$(0,3)$", "$16$", "$4$"],
                ["$(x+6)^2+(y+3)^2=12$", "$(-6,-3)$", "$12$", "$2\\sqrt3$"],
                ["$x^2+y^2=47$", "$(0,0)$", "$47$", "$\\sqrt{47}$ (cannot simplify)"],
              ],
              caption: "A missing $x$ or $y$ term in the parentheses means that coordinate of the center is 0.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "To avoid sign mistakes, do what Mr. Gloade does: when writing an equation, put the center's number in with a minus first, such as $(x-(-3))^2$, and only then simplify. When reading, rewrite $(y+1)$ as $(y-(-1))$ so that $k=-1$ is easy to see.",
            },
            {
              type: "try",
              prompt: "Give the center and radius of $(x+9)^2+(y-4)^2=50$.",
              hint: "Flip both signs for the center. Simplify $\\sqrt{50}$.",
              answer: "Center $(-9,4)$. $r=\\sqrt{50}=\\sqrt{25\\cdot2}=5\\sqrt2$.",
            },
          ],
        },
      ],
    },
    {
      id: "writing-equations",
      title: "Writing the equation from clues",
      blocks: [
        {
          type: "text",
          text: "Every writing problem is a hunt for two things: the center $(h,k)$ and $r^2$. The clues change, the goal does not.",
        },
        {
          type: "table",
          headers: ["You are given", "Center", "Find $r^2$ by"],
          rows: [
            ["Center and radius", "given", "squaring the radius"],
            ["Center and diameter", "given", "halving the diameter to get $r$, then squaring"],
            ["Center and a point on the circle", "given", "plugging the point into $(x-h)^2+(y-k)^2$. You never need the root."],
            ["Circumference $C$", "given", "$r=\\dfrac{C}{2\\pi}$, then square"],
            ["Area $A$", "given", "$r^2=\\dfrac{A}{\\pi}$"],
            ["Endpoints of a diameter", "the midpoint of the endpoints", "plugging one endpoint and the center into the left side"],
            ["Tangent line", "given", "the gap from the center to the line, squared (next section)"],
          ],
          caption: "Mr. Gloade's problem types for writing an equation.",
        },
        {
          type: "equation",
          name: "Finding r squared from the center and a point on the circle",
          latex: "r^2=(x_p-h)^2+(y_p-k)^2",
          inWords: "The radius squared equals the squared horizontal gap plus the squared vertical gap between the point and the center.",
          symbols: [
            { symbol: "r^2", meaning: "the radius squared, which goes on the right side of the circle equation." },
            { symbol: "(x_p,y_p)", meaning: "the known point on the circle. The small $p$ is a label for \"point\"." },
            { symbol: "(h,k)", meaning: "the center." },
          ],
          use: "Use it when a point on the circle is given instead of the radius. It is the distance formula with the square root left off.",
          example: "Center $(2,-1)$, point $(5,6)$: $r^2=(5-2)^2+(6-(-1))^2=3^2+7^2=9+49=58$.",
        },
        {
          type: "example",
          title: "Center and radius",
          problem: "Write the equation of the circle with center $(-2,3)$ and radius $4$.",
          steps: [
            { text: "Name the parts. $h$ is the x-coordinate of the center and $k$ is the y-coordinate.", math: "h=-2,\\quad k=3,\\quad r=4" },
            { text: "Substitute into the center-radius form. Use parentheses around $-2$ so the minus sign is not lost.", math: "(x-(-2))^2+(y-3)^2=4^2" },
            { text: "Subtracting a negative adds, so $x-(-2)=x+2$. Square the radius: $4^2=16$.", math: "(x+2)^2+(y-3)^2=16" },
          ],
          answer: "$(x+2)^2+(y-3)^2=16$",
        },
        {
          type: "example",
          title: "Center and a point on the circle",
          problem: "A circle has center $(2,-1)$ and passes through $(5,6)$. Write its equation.",
          steps: [
            { text: "The point is on the circle, so its distance from the center is exactly $r$. Plug the point into the left side of the equation to get $r^2$. Take each gap as (point minus center).", math: "r^2=(5-2)^2+(6-(-1))^2" },
            { text: "Work out the gaps: $5-2=3$ and $6-(-1)=6+1=7$. Then square: $3^2=9$ and $7^2=49$.", math: "r^2=9+49=58" },
            { text: "Write the equation. Leave $r^2$ as $58$. There is no need for $\\sqrt{58}$, because the equation uses $r^2$.", math: "(x-2)^2+(y+1)^2=58" },
          ],
          answer: "$(x-2)^2+(y+1)^2=58$",
        },
        {
          type: "example",
          title: "Endpoints of a diameter",
          problem: "The endpoints of a diameter are $(-4,1)$ and $(2,5)$. Write the equation of the circle.",
          steps: [
            { text: "The center of a circle is the midpoint of any diameter. Average the $x$ values and the $y$ values.", math: "\\left(\\tfrac{-4+2}{2},\\ \\tfrac{1+5}{2}\\right)=\\left(\\tfrac{-2}{2},\\ \\tfrac62\\right)=(-1,3)" },
            { text: "The radius is the distance from the center to an endpoint. Use $(2,5)$. The gaps are $2-(-1)=3$ and $5-3=2$.", math: "r^2=3^2+2^2=9+4=13" },
            { text: "Check with the other endpoint. The gaps are $-4-(-1)=-3$ and $1-3=-2$. Squaring removes the minus signs, so the result must be the same.", math: "(-3)^2+(-2)^2=9+4=13" },
            { text: "Write the equation. The center $(-1,3)$ gives $(x+1)$ and $(y-3)$.", math: "(x+1)^2+(y-3)^2=13" },
          ],
          answer: "$(x+1)^2+(y-3)^2=13$",
        },
        {
          type: "example",
          title: "Circumference and area",
          problem: "Write the equation of (a) the circle with center $(1,-2)$ and circumference $10\\pi$, and (b) the circle with center $(0,0)$ and area $47\\pi$.",
          steps: [
            { text: "(a) Set the circumference formula equal to the given value and divide both sides by $2\\pi$ to get $r$.", math: "10\\pi=2\\pi r\\ \\Rightarrow\\ r=\\dfrac{10\\pi}{2\\pi}=5" },
            { text: "Square it: $5^2=25$. Center $(1,-2)$ gives $(x-1)$ and $(y+2)$.", math: "(x-1)^2+(y+2)^2=25" },
            { text: "(b) Set the area formula equal to the given value and divide both sides by $\\pi$. This gives $r^2$ directly, which is what the equation needs.", math: "47\\pi=\\pi r^2\\ \\Rightarrow\\ r^2=47" },
            { text: "The center is the origin, so use the short form. Do not write $47\\pi$ on the right.", math: "x^2+y^2=47" },
          ],
          answer: "(a) $(x-1)^2+(y+2)^2=25$. (b) $x^2+y^2=47$.",
        },
        {
          type: "try",
          prompt: "Write the equation of the circle with center $(0,3)$ and diameter $10$.",
          hint: "Halve the diameter first. The center has $h=0$, so there is no $x$ shift.",
          answer: "$r=10\\div2=5$ and $r^2=25$. The equation is $x^2+(y-3)^2=25$.",
        },
        {
          type: "try",
          prompt: "Write the equation of the circle with center $(-1,2)$ that passes through $(2,6)$.",
          hint: "Gaps: $2-(-1)$ and $6-2$.",
          answer: "$r^2=3^2+4^2=9+16=25$. The equation is $(x+1)^2+(y-2)^2=25$.",
        },
      ],
      subsections: [
        {
          id: "points",
          title: "Is a point on, inside or outside the circle?",
          blocks: [
            {
              type: "text",
              text: "Plug the point into the left side of the equation and compare the result with $r^2$.\n\n- **Equal to $r^2$:** the point is on the circle.\n- **Less than $r^2$:** the point is inside.\n- **More than $r^2$:** the point is outside.\n\nFor $(x-2)^2+(y+2)^2=25$: the point $(6,1)$ gives $4^2+3^2=16+9=25$, so it is on the circle. The point $(2,1)$ gives $0^2+3^2=9<25$, so it is inside.",
            },
          ],
        },
        {
          id: "tangent",
          title: "Tangent lines",
          blocks: [
            {
              type: "term",
              term: "Tangent line",
              meaning: "A line that touches a circle at exactly one point, called the **point of tangency**. It does not cross into the circle. The radius drawn to the point of tangency is **perpendicular** (makes a right angle) to the tangent line.",
            },
            {
              type: "text",
              text: "Because of that right angle, the shortest path from the center to a tangent line is the radius itself. So **the radius equals the distance from the center to the tangent line**. For a horizontal or a vertical line, that distance is easy to count on the grid.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-10, 6],
                  y: [-3, 10],
                  curves: [
                    { kind: "parametric", x: "-3+5*cos(t)", y: "4+5*sin(t)", t: [0, 6.283185307], tone: "accent" },
                    { kind: "segment", from: [-3, 4], to: [-3, -1], tone: "secondary" },
                  ],
                  hlines: [{ y: -1, tone: "danger", label: "y = -1" }],
                  points: [
                    { x: -3, y: 4, label: "center", tone: "accent" },
                    { x: -3, y: -1, label: "tangent point", tone: "danger" },
                  ],
                  caption: "Center $(-3,4)$ and the line $y=-1$. The radius to the point of tangency is vertical, perpendicular to the horizontal line.",
                },
                caption: "Center $(-3,4)$ and the line $y=-1$. The radius to the point of tangency is vertical, perpendicular to the horizontal line.",
              },
            },
            {
              type: "equation",
              name: "Radius from a tangent line",
              latex: "r=|k-c|\\ \\ (\\text{tangent to } y=c),\\qquad r=|h-c|\\ \\ (\\text{tangent to } x=c)",
              inWords: "If the line is horizontal, the radius is the distance between the center's y-coordinate and the line's number. If the line is vertical, it is the distance between the center's x-coordinate and the line's number.",
              symbols: [
                { symbol: "(h,k)", meaning: "the center of the circle." },
                { symbol: "c", meaning: "the number in the line's equation. The line $y=c$ is horizontal and $x=c$ is vertical." },
                { symbol: "|\\ \\ |", meaning: "absolute value bars: the distance of a number from 0, which is always positive or zero. $|-5|=5$." },
                { symbol: "r", meaning: "the radius, which is a distance and so is never negative." },
              ],
              use: "Use it when the center is known and the circle touches a horizontal or vertical line. The point of tangency is $(h,c)$ for $y=c$ and $(c,k)$ for $x=c$. For slanted lines you need a different distance formula. The $y$-axis is the line $x=0$, so a circle tangent to the $y$-axis has $r=|h|$. The $x$-axis is the line $y=0$, so a circle tangent to it has $r=|k|$.",
              example: "Center $(-3,4)$, tangent to $y=-1$: $r=|4-(-1)|=|5|=5$. The point of tangency is $(-3,-1)$.",
              formulaId: "u4.tangent-radius",
            },
            {
              type: "example",
              title: "Two parallel tangent lines",
              problem: "A circle is tangent to the lines $x=-3$ and $x=9$, and its center lies on the line $y=-2$. Write its equation and give both points of tangency.",
              steps: [
                { text: "Two parallel tangent lines touch opposite ends of a diameter. So the distance between the lines is the diameter.", math: "9-(-3)=12\\ \\Rightarrow\\ r=12\\div2=6" },
                { text: "The center is halfway between the lines, so average $-3$ and $9$. The center is on $y=-2$, so $k=-2$.", math: "h=\\dfrac{-3+9}{2}=3,\\quad k=-2" },
                { text: "Write the equation. $r^2=6^2=36$.", math: "(x-3)^2+(y+2)^2=36" },
                { text: "A vertical tangent line touches the circle at the same height as the center. So both points have $y=-2$.", math: "(-3,-2)\\ \\text{and}\\ (9,-2)" },
              ],
              answer: "$(x-3)^2+(y+2)^2=36$, touching the lines at $(-3,-2)$ and $(9,-2)$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Measure from the **center** to the line, not from the origin. For center $(-2,5)$ tangent to $x=4$, $r=|-2-4|=6$, not $4$ and not $2$. Draw a quick sketch of the center and the line, then count the gap.",
            },
            {
              type: "example",
              title: "Tangent to the y-axis",
              problem: "A circle has center $(-4,1)$ and is tangent to the $y$-axis. Find its radius, point of tangency and equation.",
              steps: [
                { text: "The $y$-axis is the vertical line $x=0$, so $c=0$. Use $r=|h-c|$.", math: "r=|-4-0|=4" },
                { text: "The point of tangency of a vertical line is $(c,k)$.", math: "(0,1)" },
                { text: "Square the radius: $4^2=16$. Center $(-4,1)$ gives $(x+4)$ and $(y-1)$.", math: "(x+4)^2+(y-1)^2=16" },
              ],
              answer: "$r=4$, point of tangency $(0,1)$, equation $(x+4)^2+(y-1)^2=16$.",
            },
            {
              type: "try",
              prompt: "A circle has center $(1,5)$ and is tangent to $x=-3$. Find $r$, the point of tangency and the equation.",
              hint: "A vertical line means use $|h-c|$.",
              answer: "$r=|1-(-3)|=4$. The point of tangency is $(-3,5)$. The equation is $(x-1)^2+(y-5)^2=16$.",
            },
          ],
        },
      ],
    },
    {
      id: "general-form",
      title: "General form and completing the square",
      blocks: [
        {
          type: "text",
          text: "Sometimes a circle is given with the squares already multiplied out. That is **general form**. It hides the center and radius, so you convert it back to center-radius form. The tool for that is completing the square.",
        },
        {
          type: "term",
          term: "Variable, coefficient and constant",
          meaning: "A **variable** is a letter that stands for a number that can change, like $x$ or $y$. A **coefficient** is the number multiplying a variable, with its sign: in $8x$ the coefficient is $8$, and in $-10y$ it is $-10$. A **constant** is a plain number with no letter, like $13$.",
        },
        {
          type: "term",
          term: "Binomial and expanding",
          meaning: "A **binomial** is an expression with two parts, such as $x+4$ or $y-9$. To **expand** $(x+4)^2$ is to multiply it out: $(x+4)(x+4)=x^2+8x+16$. Squaring a binomial is **not** the same as squaring each part.",
        },
        {
          type: "term",
          term: "General form of a circle",
          meaning: "The expanded equation with everything on the left and $0$ on the right: $x^2+y^2+Dx+Ey+F=0$. Mr. Gloade writes the letters as $x^2+y^2+cx+dy+e=0$.",
          example: "$x^2+y^2-6x+2y-10=0$.",
        },
        {
          type: "term",
          term: "Perfect square",
          meaning: "An expression that is something multiplied by itself, such as $(x+4)^2=x^2+8x+16$. It always has the pattern $x^2+bx+(b/2)^2$. (Perfect square also names a number like $25=5^2$.)",
        },
        {
          type: "term",
          term: "Completing the square",
          meaning: "Adding the missing number to $x^2+bx$ so that it becomes a perfect square.",
        },
      ],
      subsections: [
        {
          id: "complete-square-rule",
          title: "The completing-the-square rule",
          blocks: [
            {
              type: "text",
              text: "Expand $(x+4)^2$ by multiplying $(x+4)(x+4)$: $x^2+4x+4x+16=x^2+8x+16$. Look at the pieces. The middle number $8$ (the coefficient of $x$) is twice $4$, and the last number $16$ is $4^2$. So, to turn $x^2+8x$ into a perfect square, take **half** of the middle number (half of $8$ is $4$) and **square** it ($4^2=16$).",
            },
            {
              type: "equation",
              name: "Completing the square",
              latex: "x^2+bx+\\left(\\tfrac b2\\right)^2=\\left(x+\\tfrac b2\\right)^2",
              inWords: "x squared plus b x, plus the square of half of b, equals the square of the quantity x plus half of b.",
              symbols: [
                { symbol: "x", meaning: "the variable. The same rule works on $y$." },
                { symbol: "b", meaning: "the number multiplying $x$ (its coefficient), with its sign." },
                { symbol: "\\tfrac b2", meaning: "half of $b$." },
                { symbol: "\\left(\\tfrac b2\\right)^2", meaning: "half of $b$, squared. This is the number you add. It is always positive." },
              ],
              use: "Use it on the $x$ terms, and then on the $y$ terms, one at a time. Whatever you add to the left side you must also add to the right side, so the equation stays true.",
              example: "$x^2-10x$: half of $-10$ is $-5$, and $(-5)^2=25$. So $x^2-10x+25=(x-5)^2$.",
              formulaId: "u4.complete-square",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why add to both sides? An equation is a balance. If you add 25 to the left and not the right, the two sides are no longer equal. Adding the same number to both keeps them equal. Mr. Gloade's rule: add $(b/2)^2$ to **both sides**.",
            },
          ],
        },
        {
          id: "to-center-radius",
          title: "Method: general form to center-radius form",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "If any squared term is on the right side, move everything to one side first. Example: $x^2=-y^2-10x$ becomes $x^2+y^2+10x=0$.",
                "Group the $x$ terms together and the $y$ terms together. Move the plain number to the right side.",
                "Take half of the number in front of $x$ and half of the number in front of $y$, then square each one. Add both numbers to **both** sides.",
                "Factor each group as a perfect square: $(x+\\tfrac b2)^2$ and $(y+\\tfrac b2)^2$. Add up the right side.",
                "Read the center (flip the signs) and $r^2$ (take the square root for $r$). Check that $r^2>0$.",
              ],
            },
            {
              type: "example",
              title: "Complete the square on both variables",
              problem: "Find the center and radius of $x^2+y^2+8x-10y+13=0$.",
              steps: [
                { text: "Group the $x$ terms and the $y$ terms. Move the constant $13$ to the right by subtracting 13 from both sides.", math: "(x^2+8x)+(y^2-10y)=-13" },
                { text: "Half of $8$ is $4$, and $4^2=16$. Half of $-10$ is $-5$, and $(-5)^2=25$. Add $16$ and $25$ to both sides.", math: "(x^2+8x+16)+(y^2-10y+25)=-13+16+25" },
                { text: "Factor each group using the half numbers $4$ and $-5$. Add the right side: $-13+16=3$, then $3+25=28$.", math: "(x+4)^2+(y-5)^2=28" },
                { text: "Read the center by flipping signs. The radius is the square root of $28$, simplified: $\\sqrt{28}=\\sqrt{4\\cdot7}=2\\sqrt7$.", math: "\\text{center }(-4,5),\\quad r=2\\sqrt7" },
              ],
              answer: "Center $(-4,5)$, $r^2=28$, $r=2\\sqrt7$.",
            },
            {
              type: "example",
              title: "A scrambled equation",
              problem: "Find the center and radius of $x^2+y^2-9=8y$.",
              steps: [
                { text: "The $8y$ is on the right. Subtract $8y$ from both sides and add $9$ to both sides, so the squared terms and the $y$ term are together on the left.", math: "x^2+y^2-8y=9" },
                { text: "There is no $x$ term, so $x^2$ is already a perfect square. For $y$: half of $-8$ is $-4$, and $(-4)^2=16$. Add $16$ to both sides.", math: "x^2+(y^2-8y+16)=9+16" },
                { text: "Factor and add: $9+16=25$.", math: "x^2+(y-4)^2=25" },
                { text: "$x^2$ means $h=0$. $r=\\sqrt{25}=5$.", math: "\\text{center }(0,4),\\quad r=5" },
              ],
              answer: "Center $(0,4)$, radius $5$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "After completing the square, check that the right side is **positive**. If it is $0$, the graph is a single point (a circle of radius 0). If it is negative, no real point works and there is no graph. Example: $x^2+y^2-4x+6y+13=0$ gives $(x-2)^2+(y+3)^2=-13+4+9=0$, the single point $(2,-3)$.",
            },
          ],
        },
        {
          id: "to-general",
          title: "Method: center-radius form to general form",
          blocks: [
            {
              type: "text",
              text: "To go the other way, **expand** each square by multiplying the binomial by itself, then move everything to the left so the right side is $0$.",
            },
            {
              type: "equation",
              name: "General form of a circle and its center and radius",
              latex: "x^2+y^2+Dx+Ey+F=0\\ \\Rightarrow\\ \\text{center}\\left(-\\tfrac D2,-\\tfrac E2\\right),\\quad r^2=\\tfrac{D^2}{4}+\\tfrac{E^2}{4}-F",
              inWords: "In general form, the center is the negative half of D and the negative half of E. The radius squared is D squared over four plus E squared over four minus F.",
              symbols: [
                { symbol: "D", meaning: "the number multiplying $x$ (with its sign)." },
                { symbol: "E", meaning: "the number multiplying $y$." },
                { symbol: "F", meaning: "the plain number (constant term)." },
                { symbol: "-\\tfrac D2,\\ -\\tfrac E2", meaning: "the center's coordinates: the negative of half of each coefficient." },
                { symbol: "r^2", meaning: "the radius squared. It must be greater than 0 for the graph to be a circle." },
                { symbol: "\\Rightarrow", meaning: "\"leads to\" or \"implies\"." },
              ],
              use: "Use it to check a completing-the-square answer quickly, or to expand: from center-radius form, $D=-2h$, $E=-2k$ and $F=h^2+k^2-r^2$. The $x^2$ and $y^2$ terms must both have coefficient 1 here.",
              example: "$x^2+y^2-6x+2y-10=0$: $D=-6$, $E=2$, $F=-10$. Center $\\left(\\tfrac{6}{2},-\\tfrac22\\right)=(3,-1)$. $r^2=\\tfrac{36}{4}+\\tfrac44+10=9+1+10=20$.",
              formulaId: "u4.circle-general",
            },
            {
              type: "example",
              title: "Expand to general form",
              problem: "Write $(x-3)^2+(y+1)^2=20$ in general form.",
              steps: [
                { text: "Expand $(x-3)^2$ by multiplying $(x-3)(x-3)$: $x^2-3x-3x+9$.", math: "(x-3)^2=x^2-6x+9" },
                { text: "Expand $(y+1)^2=(y+1)(y+1)=y^2+y+y+1$.", math: "(y+1)^2=y^2+2y+1" },
                { text: "Replace the squares and subtract 20 from both sides so the right side is $0$.", math: "x^2-6x+9+y^2+2y+1-20=0" },
                { text: "Combine the plain numbers: $9+1-20=-10$. Put the squares first.", math: "x^2+y^2-6x+2y-10=0" },
                { text: "Check with the quick rule: $D=-6$, $E=2$ give center $(3,-1)$ and $r^2=9+1+10=20$. This matches.", math: "D=-6,\\ E=2,\\ F=-10" },
              ],
              answer: "$x^2+y^2-6x+2y-10=0$",
            },
            {
              type: "try",
              prompt: "Find the center and radius of $x^2+y^2+2x-4y-4=0$.",
              hint: "Half of $2$ is $1$ and half of $-4$ is $-2$. Add $1$ and $4$ to both sides.",
              answer: "$(x^2+2x+1)+(y^2-4y+4)=4+1+4$ gives $(x+1)^2+(y-2)^2=9$. Center $(-1,2)$, $r=3$.",
            },
            {
              type: "try",
              prompt: "Write $x^2+(y-9)^2=30$ in general form.",
              hint: "$(y-9)^2=y^2-18y+81$. There is no middle term to find for $x^2$.",
              answer: "$x^2+y^2-18y+81-30=0$, so $x^2+y^2-18y+51=0$.",
            },
          ],
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes and how to avoid them",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Reading $(x+3)^2$ as center $x=3$", "The parentheses hold $x-h$, so a plus sign means $h$ is negative.", "Rewrite $(x+3)$ as $(x-(-3))$."],
            ["Writing $r$ (or the diameter) on the right side", "The equation has $r^2$ on the right.", "Going to the radius: take a square root. Going to the equation: square once."],
            ["Using the diameter as the radius", "$r$ is half the diameter.", "Halve first. A diameter of $10$ gives $r=5$ and $r^2=25$."],
            ["Writing $47\\pi$ on the right side for an area of $47\\pi$", "The $\\pi$ divides out: $r^2=A/\\pi$.", "Divide the area by $\\pi$."],
            ["Adding $b/2$ instead of $(b/2)^2$", "The missing term of a perfect square is the square of half.", "Half of $-10$ is $-5$. Add $25$."],
            ["Adding the number to only the left side", "The equation is no longer balanced.", "Write the same number on the right."],
            ["Expanding $(y-9)^2$ as $y^2-81$", "Squaring a binomial makes a middle term.", "$(y-9)^2=y^2-18y+81$."],
            ["Forgetting to check $r^2>0$", "Zero is a point and a negative number has no graph.", "Check the right side after completing the square."],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "Check any equation you write by plugging the given point into it. For center $(2,-1)$ and the point $(5,6)$ with equation $(x-2)^2+(y+1)^2=58$: $(5-2)^2+(6+1)^2=9+49=58$. It works.",
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            "**Reading:** given an equation or a graph, state the center and radius, including a non-perfect-square radius like $2\\sqrt3$.",
            "**Writing:** given a center and a radius, diameter, point, circumference or area, write the equation.",
            "**Diameter endpoints:** midpoint for the center, one distance squared for $r^2$. Some centers are half-integers, and $r^2$ can be a fraction. For endpoints $(0,0)$ and $(1,3)$ the center is $(\\tfrac12,\\tfrac32)$ and $r^2=\\tfrac14+\\tfrac94=\\tfrac52$.",
            "**Converting:** complete the square (general to center-radius) or expand (center-radius to general). Some problems hide a squared term on the right, so rearrange first.",
            "**Tangents:** given a center and a horizontal or vertical tangent line, find $r$ and the point of tangency.",
            "**Format:** Mr. Gloade writes the right side as $r^2$ and leaves it unsimplified when it is not a perfect square (such as $=12$ or $=47$). Some review problems say \"complete 4/6\": do any four of the six parts.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "On multiple-choice items, check the options quickly by flipping the signs in each parentheses and square-rooting the right side. A wrong option often has the center's signs unflipped or has $r$ instead of $r^2$.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Formula or rule", "How to use it"],
    rows: [
      ["Circle", "Every point is the same distance $r$ from the center $(h,k)$", "The radius is half of the diameter, $r=d\\div2$."],
      ["Circumference", "$C=2\\pi r=\\pi d$", "A length. Backward: $r=C/(2\\pi)$."],
      ["Area", "$A=\\pi r^2$", "Square units. Backward: $r^2=A/\\pi$, which goes straight into the equation."],
      ["Distance", "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$", "Gives $r$ from a center and a point. For $r^2$, skip the root."],
      ["Midpoint", "$M=\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)$", "The center of a circle is the midpoint of a diameter."],
      ["Center-radius form", "$(x-h)^2+(y-k)^2=r^2$", "The center is the opposite of the signs. The right side is $r^2$. Origin: $x^2+y^2=r^2$."],
      ["Tangent line", "$r=|k-c|$ for $y=c$; $r=|h-c|$ for $x=c$", "The radius is the gap from the center to the line. Point of tangency: $(h,c)$ or $(c,k)$."],
      ["Completing the square", "Add $(b/2)^2$ to both sides for each variable", "Group, move the constant, add, factor, read. Check $r^2>0$."],
      ["General form", "$x^2+y^2+Dx+Ey+F=0$, center $(-D/2,-E/2)$, $r^2=D^2/4+E^2/4-F$", "Expand each square to get here. Use the center rule to check."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u4.circle-measures.formulas",
    "u4.circle-measures.word",
    "u4.circle-equation.read",
    "u4.circle-equation.write",
    "u4.circle-equation.points-on",
    "u4.circle-from-conditions.center-point",
    "u4.circle-from-conditions.diameter",
    "u4.circle-from-conditions.tangent",
    "u4.circle-complete-square.center-radius",
    "u4.circle-complete-square.standard-form",
    "u4.circle-complete-square.expand",
    "u4.circle-complete-square.classify",
    "f.pythagorean.distance",
  ],
};
