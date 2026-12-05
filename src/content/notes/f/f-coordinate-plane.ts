import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-coordinate-plane",
  unitId: "f",
  title: "The Coordinate Plane",
  subtitle: "A grid that gives every point an address, and two formulas for measuring between points.",
  bigIdea:
    "The **coordinate plane** is a flat grid where every point has an address made of two numbers, written $(x,y)$. Once points have addresses, you can draw equations as pictures and use two formulas to find the **distance** between two points and the **midpoint** (the exact middle) between them. In Math 3 you use this grid for graphs of every kind, and for the equations of circles.",
  before: ["f-signed-arithmetic", "f-exponents-roots"],
  videos: [
    {
      youtubeId: "yaOf7ioCgFQ",
      title: "Graphing On The Coordinate Plane Explained!",
      seconds: 759,
      why: "Shows how to graph points on the coordinate plane. Watch it with **The grid and its parts** and **Plotting points** to see the axes, quadrants and plotting done on screen.",
    },
    {
      youtubeId: "YDvUy5VYm9E",
      title: "Distance Formula",
      seconds: 392,
      why: "Works through the distance formula. Watch it after **Distance between two points** to see more examples of the formula in use.",
    },
    {
      youtubeId: "pzDfd8NXRXk",
      title: "Midpoint Formula",
      seconds: 671,
      why: "Works through the midpoint formula. Watch it after **Midpoint: the exact middle** to see more examples.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What the coordinate plane is and why you care",
      blocks: [
        {
          type: "text",
          text: "Think of a street map with a grid. To tell a friend where a shop is, you say \"3 blocks east and 2 blocks north of the corner\". Two numbers are enough to find any spot. The coordinate plane does the same for math.",
        },
        {
          type: "list",
          items: [
            "A **plane** is a flat surface that goes on forever in every direction, like an endless sheet of paper.",
            "The **coordinate plane** puts a grid of numbers on that sheet, so each point has a two-number address.",
            "Graphs of equations are drawn on it, so you can **see** how two quantities are linked.",
            "Two formulas on it, **distance** and **midpoint**, turn pictures into exact arithmetic.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you graph quadratics, exponentials, logarithms and trig functions on this grid. The equation of a circle in Unit 4 is the distance formula in disguise. This page builds those tools from the start.",
        },
      ],
    },
    {
      id: "grid-parts",
      title: "The grid and its parts",
      blocks: [
        {
          type: "text",
          text: "Start with a number line: a straight line with numbers placed at equal spacing, negatives on the left of 0 and positives on the right. The coordinate plane uses **two** number lines that cross at right angles. One runs left to right. The other runs up and down.",
        },
        {
          type: "term",
          term: "x-axis",
          meaning: "The horizontal (left to right) number line. Moving right means positive, moving left means negative.",
          example: "The point $4$ units right of the center is at $x=4$.",
        },
        {
          type: "term",
          term: "y-axis",
          meaning: "The vertical (up and down) number line. Moving up means positive, moving down means negative.",
          example: "The point $3$ units below the center is at $y=-3$.",
        },
        {
          type: "term",
          term: "Origin",
          meaning: "The point where the two axes cross. Both of its numbers are 0, so its address is $(0,0)$.",
          example: "Every trip on the grid can start by standing at the origin.",
        },
        {
          type: "term",
          term: "Quadrant",
          meaning: "One of the four regions the axes cut the plane into. They are numbered I, II, III, IV, going counterclockwise (the opposite way a clock hand turns), starting at the top right.",
          example: "The top-right region is Quadrant I.",
        },
        {
          type: "term",
          term: "Ordered pair",
          meaning: "Two numbers in parentheses, $(x,y)$, that give a point's address. **Order matters**: the first number is the move along the x-axis, the second is the move along the y-axis. Each of the two numbers is called a **coordinate**.",
          example: "In $(3,2)$ the x-coordinate is 3 and the y-coordinate is 2.",
        },
      ],
      subsections: [
        {
          id: "quadrants",
          title: "Quadrants and the signs of the coordinates",
          blocks: [
            {
              type: "text",
              text: "Picture first. The points $A(3,2)$, $B(-2,4)$, $C(-3,-1)$ and $D(4,-3)$ are in four different quadrants. The graph below shows them.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-5, 5],
                  y: [-5, 5],
                  points: [
                    { x: 3, y: 2, label: "A(3, 2)", tone: "accent" },
                    { x: -2, y: 4, label: "B(-2, 4)", tone: "success" },
                    { x: -3, y: -1, label: "C(-3, -1)", tone: "warning" },
                    { x: 4, y: -3, label: "D(4, -3)", tone: "danger" },
                  ],
                  xLabel: "x",
                  yLabel: "y",
                },
                caption: "One point in each quadrant. A is top right (I), B is top left (II), C is bottom left (III), D is bottom right (IV).",
              },
            },
            {
              type: "table",
              headers: ["Quadrant", "Where", "Sign of $x$", "Sign of $y$", "Example"],
              rows: [
                ["I", "top right", "positive", "positive", "$(3,2)$"],
                ["II", "top left", "negative", "positive", "$(-2,4)$"],
                ["III", "bottom left", "negative", "negative", "$(-3,-1)$"],
                ["IV", "bottom right", "positive", "negative", "$(4,-3)$"],
              ],
              caption: "A point on an axis is in no quadrant. $(5,0)$ is on the x-axis. $(0,-2)$ is on the y-axis.",
            },
          ],
        },
      ],
    },
    {
      id: "plotting",
      title: "Plotting points",
      blocks: [
        {
          type: "text",
          text: "To **plot** a point means to mark it on the grid. The ordered pair is a set of directions starting from the origin. The rule below says how to read them.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Start at the origin $(0,0)$.",
            "Look at the **first** number (x). Move that far along the x-axis: right if positive, left if negative. If it is 0, do not move.",
            "Look at the **second** number (y). From where you stopped, move that far up if positive, down if negative.",
            "Draw a dot. Label it with its pair.",
          ],
        },
        {
          type: "example",
          title: "Plot $B(-2,4)$ and $D(4,-3)$",
          problem: "Describe how to reach $B(-2,4)$ and $D(4,-3)$ from the origin.",
          steps: [
            { text: "Start at the origin. For $B$ the x-coordinate is $-2$. It is negative, so move 2 units left. You are now at $x=-2$ on the x-axis.", math: "(0,0)\\to(-2,0)" },
            { text: "The y-coordinate of $B$ is $4$. It is positive, so move 4 units up from where you stopped. Mark the point. It is left of the y-axis and above the x-axis, so it is in Quadrant II.", math: "(-2,0)\\to(-2,4)" },
            { text: "For $D$, start at the origin again. The x-coordinate is $4$, so move 4 units right.", math: "(0,0)\\to(4,0)" },
            { text: "The y-coordinate of $D$ is $-3$. It is negative, so move 3 units down. Mark the point. It is right of the y-axis and below the x-axis, so it is in Quadrant IV.", math: "(4,0)\\to(4,-3)" },
          ],
          answer: "$B$ is 2 left and 4 up (Quadrant II). $D$ is 4 right and 3 down (Quadrant IV).",
        },
        {
          type: "callout",
          tone: "warning",
          text: "$(3,2)$ and $(2,3)$ are **different** points. The pair is ordered. Move along x first, then y. A good memory aid: you walk along the hallway (x) before you climb the stairs (y), and in the dictionary x comes before y.",
        },
        {
          type: "try",
          prompt: "Which quadrant is $(-5,-2)$ in? Which axis is $(0,6)$ on?",
          hint: "Check the signs of the two numbers. A coordinate of 0 means you did not move in that direction.",
          answer: "Both numbers are negative, so $(-5,-2)$ is in Quadrant III. $(0,6)$ has x equal to 0 and moves 6 up, so it is on the y-axis.",
        },
      ],
    },
    {
      id: "equations",
      title: "Graphing an equation with a table of values",
      blocks: [
        {
          type: "text",
          text: "An equation in two letters, such as $y=2x-1$, links two numbers. A **variable** is a letter that stands for a number, and here $x$ and $y$ are the variables. A **solution** of the equation is an ordered pair $(x,y)$ that makes the equation true. There are infinitely many solutions. Each one is a point. The **graph** of the equation is the picture of all its solution points.",
        },
        {
          type: "term",
          term: "Table of values",
          meaning: "A list of chosen $x$ numbers, each paired with the $y$ number the equation gives for it. Each row is one point to plot.",
          example: "For $y=2x-1$, choosing $x=3$ gives $y=2(3)-1=5$, so the row is $(3,5)$.",
        },
      ],
      subsections: [
        {
          id: "table-method",
          title: "Method: graph from a table",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Pick several $x$ values. Use small whole numbers, such as $-2,-1,0,1,2$, and include negatives and 0.",
                "For each one, put the $x$ value into the equation and calculate $y$. Follow the order of operations: powers first, then multiply, then add or subtract.",
                "Write each result as a pair $(x,y)$.",
                "Plot the pairs.",
                "Join them. For a line, use a straight edge. For a curve, draw a smooth curve through the points. Add arrows on the ends, because the graph continues.",
              ],
            },
            {
              type: "example",
              title: "Graph $y=2x-1$",
              problem: "Make a table of values for $y=2x-1$ using $x=-2,-1,0,1,2$, and describe the graph.",
              steps: [
                { text: "Put $x=-2$ into the equation. Multiply first, then subtract.", math: "y=2(-2)-1=-4-1=-5" },
                { text: "Put $x=-1$ in.", math: "y=2(-1)-1=-2-1=-3" },
                { text: "Put $x=0$ in. Anything times 0 is 0.", math: "y=2(0)-1=0-1=-1" },
                { text: "Put $x=1$ and $x=2$ in.", math: "y=2(1)-1=1\\quad\\text{and}\\quad y=2(2)-1=3" },
                { text: "Write the pairs and plot them. They sit on one straight line, so the graph is a line.", math: "(-2,-5),\\ (-1,-3),\\ (0,-1),\\ (1,1),\\ (2,3)" },
              ],
              answer: "The five points lie on a straight line. Each step of 1 to the right raises $y$ by 2.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-4, 4],
                  y: [-6, 6],
                  curves: [{ kind: "fn", expr: "2*x-1", tone: "accent", label: "y = 2x - 1" }],
                  points: [
                    { x: -2, y: -5, label: "(-2, -5)", tone: "accent" },
                    { x: -1, y: -3, tone: "accent" },
                    { x: 0, y: -1, label: "(0, -1)", tone: "accent" },
                    { x: 1, y: 1, tone: "accent" },
                    { x: 2, y: 3, label: "(2, 3)", tone: "accent" },
                  ],
                  xLabel: "x",
                  yLabel: "y",
                },
                caption: "The points from the table, joined by a straight line.",
              },
            },
            {
              type: "text",
              text: "Not every equation gives a line. Try $y=x^2$. The exponent means $x$ times itself, so a negative number squared gives a positive result.",
            },
            {
              type: "table",
              headers: ["$x$", "Work", "$y$", "Point"],
              rows: [
                ["$-2$", "$(-2)(-2)$", "$4$", "$(-2,4)$"],
                ["$-1$", "$(-1)(-1)$", "$1$", "$(-1,1)$"],
                ["$0$", "$(0)(0)$", "$0$", "$(0,0)$"],
                ["$1$", "$(1)(1)$", "$1$", "$(1,1)$"],
                ["$2$", "$(2)(2)$", "$4$", "$(2,4)$"],
              ],
              caption: "These points make a U shape called a parabola, which you study in Unit 1 of Math 3. A straight edge would be wrong here: join the points with a smooth curve.",
            },
          ],
        },
      ],
    },
    {
      id: "reading-graphs",
      title: "Reading a graph",
      blocks: [
        {
          type: "text",
          text: "A graph is a picture of an equation. The key fact is this.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "A point is **on the graph** exactly when its coordinates make the equation true. Every point on the graph is a solution. Every solution is a point on the graph.",
        },
        {
          type: "text",
          text: "So you can use the graph in two directions. Pick any point on it and read its pair: that pair satisfies the equation. Or take a pair and substitute it into the equation (put the numbers in place of the letters): if both sides come out equal, the point is on the graph.",
        },
        {
          type: "example",
          title: "Is a point on the graph?",
          problem: "For the graph of $y=2x-1$, decide whether $(3,5)$ and $(2,4)$ are on it.",
          steps: [
            { text: "Test $(3,5)$. Here $x=3$ and $y=5$. Put $x=3$ into the right side.", math: "2(3)-1=6-1=5" },
            { text: "The right side is 5, and $y$ is 5. Both sides are equal, so $(3,5)$ is on the graph.", math: "5=5" },
            { text: "Test $(2,4)$. Here $x=2$ and $y=4$. Put $x=2$ into the right side.", math: "2(2)-1=4-1=3" },
            { text: "The right side is 3, but $y$ is 4. The two sides are not equal, so $(2,4)$ is not on the graph. The graph passes through $(2,3)$ instead.", math: "4\\neq3" },
          ],
          answer: "$(3,5)$ is on the graph. $(2,4)$ is not.",
        },
        {
          type: "text",
          text: "Graphs also tell a story. If $y$ is a money total and $x$ is the number of weeks, the point $(4,30)$ says \"after 4 weeks the total is 30 dollars\". The x-coordinate is the **input** and the y-coordinate is the **output**. This idea is the base of functions (a later foundation page) and of everything graphed in Math 3.",
        },
        {
          type: "try",
          prompt: "Is the point $(4,7)$ on the graph of $y=3x-5$? Is $(0,-5)$?",
          hint: "Put the x-coordinate into $3x-5$ and compare with the y-coordinate.",
          answer: "For $(4,7)$: $3(4)-5=12-5=7$, which equals $y=7$, so it is on the graph. For $(0,-5)$: $3(0)-5=-5$, which equals $y=-5$, so it is also on the graph.",
        },
      ],
    },
    {
      id: "distance",
      title: "Distance between two points",
      blocks: [
        {
          type: "text",
          text: "How far apart are $(1,2)$ and $(4,6)$? A ruler does not give an exact answer on a drawing. The picture below shows a better idea: build a right triangle on the segment, then use the Pythagorean theorem (explained in the next part).",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-1, 7],
              y: [-1, 8],
              curves: [
                { kind: "segment", from: [1, 2], to: [4, 6], tone: "accent" },
                { kind: "segment", from: [1, 2], to: [4, 2], tone: "muted", dashed: true },
                { kind: "segment", from: [4, 2], to: [4, 6], tone: "muted", dashed: true },
              ],
              points: [
                { x: 1, y: 2, label: "(1, 2)", tone: "accent" },
                { x: 4, y: 6, label: "(4, 6)", tone: "accent" },
                { x: 4, y: 2, label: "(4, 2)", tone: "muted" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "The solid segment is the distance we want. The dashed sides are the horizontal leg (3 units) and vertical leg (4 units) of a right triangle.",
          },
        },
      ],
      subsections: [
        {
          id: "pythagorean",
          title: "The tool: the Pythagorean theorem",
          blocks: [
            {
              type: "text",
              text: "A **segment** is a straight piece of a line between two points, its **endpoints**. A **right triangle** has one square corner (a 90 degree angle). The two sides next to that corner are the **legs**. The longest side, opposite the corner, is the **hypotenuse**. The theorem links the three sides.",
            },
            {
              type: "equation",
              name: "Pythagorean theorem",
              latex: "a^2+b^2=c^2",
              inWords: "In a right triangle, the square of one leg plus the square of the other leg equals the square of the hypotenuse.",
              symbols: [
                { symbol: "a", meaning: "The length of one leg." },
                { symbol: "b", meaning: "The length of the other leg." },
                { symbol: "c", meaning: "The length of the hypotenuse, the longest side." },
                { symbol: "a^2", meaning: "$a$ squared: $a\\cdot a$." },
              ],
              use: "Use it for right triangles only. If you know two sides, you can find the third. To get $c$ itself, take the positive square root of both sides: $c=\\sqrt{a^2+b^2}$.",
              example: "Legs 3 and 4: $3^2+4^2=9+16=25$, so $c=\\sqrt{25}=5$.",
              formulaId: "u4.pythagorean",
            },
          ],
        },
        {
          id: "distance-formula",
          title: "The distance formula",
          blocks: [
            {
              type: "text",
              text: "Take two points $(x_1,y_1)$ and $(x_2,y_2)$. The small numbers 1 and 2 are **subscripts**. They only say \"first point\" and \"second point\". They are not multiplied or added. Draw the right triangle on the segment as in the picture. The horizontal leg has length $|x_2-x_1|$ (the bars $|\ |$ mean **absolute value**: the size of a number with its sign dropped, so $|-3|=3$ and $|3|=3$; it is how far you move across). The vertical leg has length $|y_2-y_1|$ (how far you move up or down). Put those in the Pythagorean theorem.",
            },
            {
              type: "equation",
              name: "Distance formula",
              latex: "d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
              inWords: "The distance is the square root of: the change in x, squared, plus the change in y, squared.",
              symbols: [
                { symbol: "d", meaning: "The distance between the two points, in the same units as the grid." },
                { symbol: "(x_1,y_1)", meaning: "The first point. $x_1$ is read \"x sub 1\"." },
                { symbol: "(x_2,y_2)", meaning: "The second point." },
                { symbol: "x_2-x_1", meaning: "The change in x: how far you go sideways. It may be negative, but squaring removes the sign." },
                { symbol: "y_2-y_1", meaning: "The change in y: how far you go up or down." },
                { symbol: "\\sqrt{\\ \\ }", meaning: "The principal (non-negative) square root. A distance is never negative." },
              ],
              use: "Use it for the straight-line distance between any two points. It does not matter which point you call first, as long as you subtract in the same order for x and y.",
              example: "From $(1,2)$ to $(4,6)$: $d=\\sqrt{(4-1)^2+(6-2)^2}=\\sqrt{9+16}=\\sqrt{25}=5$.",
              formulaId: "u4.distance-formula",
            },
            {
              type: "equation",
              name: "Distance formula, squared form",
              latex: "d^2=(x_2-x_1)^2+(y_2-y_1)^2",
              inWords: "The distance squared equals the change in x squared plus the change in y squared.",
              symbols: [
                { symbol: "d^2", meaning: "The distance times itself. Leaving off the root keeps the number whole." },
                { symbol: "(x_2-x_1)^2", meaning: "The change in x, squared." },
                { symbol: "(y_2-y_1)^2", meaning: "The change in y, squared." },
              ],
              use: "Use it when you only need $d^2$. For a circle of radius $r$ around a center, the equation in Math 3 is this formula with $d=r$.",
              example: "From $(1,2)$ to $(4,6)$: $d^2=3^2+4^2=25$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why does squaring fix the sign problem? Going from $(4,6)$ back to $(1,2)$ gives changes of $-3$ and $-4$. But $(-3)^2=9$ and $(-4)^2=16$, the same as $3^2$ and $4^2$. A negative times a negative is positive, so the order of the points never changes the answer.",
            },
            {
              type: "text",
              text: "A shortcut: if two points have the same y-coordinate, they are on a horizontal line and the distance is only the change in x, with the sign dropped. Between $(-2,5)$ and $(6,5)$ the distance is $6-(-2)=8$. If the x-coordinates match, use the change in y in the same way.",
            },
          ],
        },
        {
          id: "distance-method",
          title: "Method: use the distance formula",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Label the points: first point $(x_1,y_1)$, second point $(x_2,y_2)$.",
                "Find the change in x: $x_2-x_1$. Put negative numbers in parentheses when you subtract.",
                "Find the change in y: $y_2-y_1$.",
                "Square each change.",
                "Add the two squares.",
                "Take the square root. If it is not a perfect square (such as 45), either simplify the root (a **radical** is a number written with a root sign, like $3\sqrt5$) or give a decimal.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "midpoint",
      title: "Midpoint: the exact middle",
      blocks: [
        {
          type: "text",
          text: "The **midpoint** of a segment is the point exactly halfway between its two endpoints. Start on a number line. The point halfway between 2 and 8 is 5, because the gap is 6, half of it is 3, and $2+3=5$. Notice that $5=\\dfrac{2+8}{2}$: the midpoint is the **average** of the two numbers (add them, then divide by 2).",
        },
        {
          type: "text",
          text: "On the plane there are two directions, so you average the x-coordinates and average the y-coordinates separately.",
        },
        {
          type: "equation",
          name: "Midpoint formula",
          latex: "M=\\left(\\dfrac{x_1+x_2}{2},\\ \\dfrac{y_1+y_2}{2}\\right)",
          inWords: "The midpoint has an x-coordinate that is the average of the two x-coordinates, and a y-coordinate that is the average of the two y-coordinates.",
          symbols: [
            { symbol: "M", meaning: "The midpoint, written as an ordered pair." },
            { symbol: "(x_1,y_1)", meaning: "One endpoint of the segment." },
            { symbol: "(x_2,y_2)", meaning: "The other endpoint." },
            { symbol: "\\dfrac{x_1+x_2}{2}", meaning: "Add the two x-coordinates, then divide by 2: the average x." },
            { symbol: "\\dfrac{y_1+y_2}{2}", meaning: "Add the two y-coordinates, then divide by 2: the average y." },
          ],
          use: "Use it to find the center of a segment. In Math 3, the center of a circle is the midpoint of any diameter (a segment across the circle through its center).",
          example: "Endpoints $(2,-3)$ and $(8,5)$: $x=\\dfrac{2+8}{2}=5$ and $y=\\dfrac{-3+5}{2}=1$, so $M=(5,1)$.",
          formulaId: "u4.midpoint-formula",
        },
        {
          type: "callout",
          tone: "warning",
          text: "The midpoint **adds** the coordinates (then halves). The distance **subtracts** them (then squares). Mixing these up is the most common error. Also, the midpoint is a **point** with two coordinates, while the distance is a single number.",
        },
        {
          type: "table",
          headers: ["Feature", "Distance formula", "Midpoint formula"],
          rows: [
            ["Answer is", "one number $d$", "an ordered pair $(x,y)$"],
            ["Uses the coordinates by", "subtracting, squaring, adding, square root", "adding and dividing by 2"],
            ["Question it answers", "How far apart are the points?", "What point is exactly halfway between?"],
            ["Example for $(1,2)$ and $(4,6)$", "$d=5$", "$M=\\left(\\dfrac52,\\ 4\\right)$"],
          ],
          caption: "For $(1,2)$ and $(4,6)$ the midpoint is $\\left(\\dfrac{1+4}{2},\\dfrac{2+6}{2}\\right)=(2.5,4)$.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: horizontal distance and a quadrant",
          problem: "Find the distance between $(-2,5)$ and $(6,5)$. In which quadrant is $(-2,5)$?",
          steps: [
            { text: "The y-coordinates match (both 5), so the points are on a horizontal line. The distance is the gap between the x-coordinates. Subtract the smaller from the larger. Subtracting a negative adds, so $6-(-2)=6+2$.", math: "6-(-2)=8" },
            { text: "Check with the formula: the change in x is 8 and the change in y is 0.", math: "d=\\sqrt{8^2+0^2}=\\sqrt{64}=8" },
            { text: "For the quadrant, look at the signs of $(-2,5)$: x is negative, y is positive. That is the top left.", math: "(-,+)\\Rightarrow\\text{Quadrant II}" },
          ],
          answer: "The distance is $8$. The point $(-2,5)$ is in Quadrant II.",
        },
        {
          type: "example",
          title: "Medium: distance that is not a whole number",
          problem: "Find the distance between $(-2,1)$ and $(4,4)$ as an exact radical and as a decimal.",
          steps: [
            { text: "Label the points: $(x_1,y_1)=(-2,1)$ and $(x_2,y_2)=(4,4)$.", math: "x_1=-2,\\ y_1=1,\\ x_2=4,\\ y_2=4" },
            { text: "Find the change in x. Subtracting $-2$ means adding 2.", math: "x_2-x_1=4-(-2)=6" },
            { text: "Find the change in y.", math: "y_2-y_1=4-1=3" },
            { text: "Square each change, then add.", math: "6^2+3^2=36+9=45" },
            { text: "Take the square root: $d=\\sqrt{45}$. Simplify by pulling out the largest perfect square that divides 45, which is 9, since $45=9\\cdot5$.", math: "\\sqrt{45}=\\sqrt{9}\\cdot\\sqrt{5}=3\\sqrt{5}" },
            { text: "For a decimal, $\\sqrt5\\approx2.2361$, so multiply by 3. The sign $\\approx$ means \"is approximately\".", math: "3\\sqrt5\\approx6.708" },
          ],
          answer: "$d=3\\sqrt5\\approx6.708$. Check: $6.708^2\\approx45.0$.",
        },
        {
          type: "example",
          title: "Medium: distance with both coordinates changing sign",
          problem: "Find the distance between $(-3,5)$ and $(2,-7)$.",
          steps: [
            { text: "Label the points: $(x_1,y_1)=(-3,5)$ and $(x_2,y_2)=(2,-7)$.", math: "x_1=-3,\\ y_1=5,\\ x_2=2,\\ y_2=-7" },
            { text: "Change in x: subtracting $-3$ adds 3.", math: "2-(-3)=5" },
            { text: "Change in y: going from 5 down to $-7$ is a change of $-12$. The negative sign is fine.", math: "-7-5=-12" },
            { text: "Square each change. A negative squared is positive.", math: "5^2=25\\quad\\text{and}\\quad(-12)^2=144" },
            { text: "Add, then take the square root. $169=13\\cdot13$.", math: "d=\\sqrt{25+144}=\\sqrt{169}=13" },
          ],
          answer: "$d=13$.",
        },
        {
          type: "example",
          title: "Hard: find a missing endpoint from the midpoint",
          problem: "The midpoint of a segment is $M=(3,1)$. One endpoint is $(-1,4)$. Find the other endpoint $(x,y)$.",
          steps: [
            { text: "Write the midpoint formula for the x-coordinates, with the unknown $x$ in place of $x_2$. The average of $-1$ and $x$ must be 3.", math: "\\dfrac{-1+x}{2}=3" },
            { text: "Multiply both sides by 2 to undo the division.", math: "-1+x=6" },
            { text: "Add 1 to both sides to get $x$ alone.", math: "x=7" },
            { text: "Do the same for the y-coordinates. The average of 4 and $y$ must be 1.", math: "\\dfrac{4+y}{2}=1\\Rightarrow4+y=2" },
            { text: "Subtract 4 from both sides.", math: "y=-2" },
            { text: "Check by taking the midpoint of $(-1,4)$ and $(7,-2)$.", math: "\\left(\\dfrac{-1+7}{2},\\dfrac{4+(-2)}{2}\\right)=(3,1)" },
          ],
          answer: "The other endpoint is $(7,-2)$.",
        },
        {
          type: "try",
          prompt: "Find the distance between $(-1,-2)$ and $(5,6)$.",
          hint: "The changes are $5-(-1)$ and $6-(-2)$. Square each, add, then take the root.",
          answer: "$x$ change: $5-(-1)=6$. $y$ change: $6-(-2)=8$. $d=\\sqrt{36+64}=\\sqrt{100}=10$.",
        },
        {
          type: "try",
          prompt: "Find the midpoint of $(-4,7)$ and $(2,-1)$.",
          hint: "Add the x-coordinates and halve. Then add the y-coordinates and halve.",
          answer: "$x=\\dfrac{-4+2}{2}=\\dfrac{-2}{2}=-1$ and $y=\\dfrac{7+(-1)}{2}=\\dfrac{6}{2}=3$. The midpoint is $(-1,3)$.",
        },
        {
          type: "try",
          prompt: "Complete the table for $y=x^2-3$ at $x=-2,0,3$ and write the three points.",
          hint: "Square first, then subtract 3.",
          answer: "$x=-2$: $(-2)^2-3=4-3=1$. $x=0$: $0-3=-3$. $x=3$: $9-3=6$. The points are $(-2,1)$, $(0,-3)$, $(3,6)$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Correct"],
          rows: [
            ["Plotting $(3,2)$ as 2 right and 3 up", "The first number is x (sideways), the second is y (up and down).", "Move 3 right, then 2 up."],
            ["Writing $5-(-1)=4$", "Subtracting a negative adds.", "$5-(-1)=6$"],
            ["$d=(x_2-x_1)+(y_2-y_1)$", "You must square each change, add, then take the root.", "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$"],
            ["$\\sqrt{9+16}=3+4=7$", "A root does not split over a sum.", "$\\sqrt{9+16}=\\sqrt{25}=5$"],
            ["Midpoint by subtracting", "The middle is the average, so add then halve.", "$\\dfrac{2+8}{2}=5$"],
            ["Joining $y=x^2$ points with a straight line", "Not every equation is a line.", "Use a smooth curve."],
            ["Putting $(0,6)$ in a quadrant", "Points on an axis are in no quadrant.", "$(0,6)$ is on the y-axis."],
          ],
        },
      ],
    },
    {
      id: "in-math-3",
      title: "Where this shows up in Math 3",
      blocks: [
        {
          type: "list",
          items: [
            "**Graphs of functions (Units 1 to 3):** every graph of a quadratic, exponential or logarithm is built from points $(x,y)$ and read the way you read $y=2x-1$ here.",
            "**Circles (Unit 4):** the circle of radius $r$ centered at $(h,k)$ is all points whose distance from $(h,k)$ equals $r$. That is the squared distance formula $(x-h)^2+(y-k)^2=r^2$.",
            "**Diameter and center (Unit 4):** the center of a circle is the midpoint of a diameter, found with the midpoint formula.",
            "**Next foundation page:** slope and lines use the changes $y_2-y_1$ and $x_2-x_1$ you met in the distance formula, divided instead of squared.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Axes and origin", "The x-axis is horizontal, the y-axis is vertical, and they cross at the origin $(0,0)$.", "$(5,0)$ is on the x-axis"],
      ["Ordered pair", "$(x,y)$: move along x first, then y. Order matters.", "$(3,2)\\neq(2,3)$"],
      ["Quadrants", "I $(+,+)$, II $(-,+)$, III $(-,-)$, IV $(+,-)$, counterclockwise from top right.", "$(-3,-1)$ is in III"],
      ["Table of values", "Choose $x$, compute $y$, plot the pairs, join them.", "$y=2x-1$: $(0,-1),(1,1)$"],
      ["Point on a graph", "A point is on the graph exactly when its coordinates make the equation true.", "$(3,5)$ is on $y=2x-1$"],
      ["Distance formula", "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, from the Pythagorean theorem.", "$(1,2)$ to $(4,6)$: $d=5$"],
      ["Midpoint formula", "Average the x's and average the y's: $M=\\left(\\dfrac{x_1+x_2}{2},\\dfrac{y_1+y_2}{2}\\right)$.", "$(2,-3),(8,5)$: $M=(5,1)$"],
    ],
    caption: "Distance gives one number. The midpoint gives a point.",
  },
};
