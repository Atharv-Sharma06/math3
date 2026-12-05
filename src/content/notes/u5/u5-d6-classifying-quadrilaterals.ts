import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u5-d6-classifying-quadrilaterals",
  unitId: "u5",
  title: "Classifying Quadrilaterals",
  subtitle: "Seven four-sided shapes, the rules that name them, and how to prove which one you have.",
  bigIdea:
    "A **quadrilateral** is a flat shape with four straight sides. The special ones (parallelogram, rhombus, rectangle, square, kite, trapezoid, isosceles trapezoid) are each a quadrilateral with extra rules added, so they form a family tree. To name a shape you collect facts you can prove (from tick marks, angle marks or coordinates, never from how the picture looks) and give the name whose rules those facts satisfy.",
  before: ["f-geometry-basics", "f-coordinate-plane", "f-lines", "f-right-triangles"],
  videos: [
    {
      youtubeId: "WxqNG1E_pi8",
      title: "Quadrilaterals - Trapezoids, Parallelograms, Rectangles, Squares, and Rhombuses!",
      seconds: 662,
      why: "Covers trapezoids, parallelograms, rectangles, squares and rhombuses, which are most of the shapes in **The seven shapes**. It does not use this course's exact trapezoid and kite rules, so follow the notes where they differ.",
    },
    {
      youtubeId: "ogcH3eM5beM",
      title: "Quadrilaterals - Geometry",
      seconds: 1306,
      why: "A longer geometry lesson on quadrilaterals. Watch it after the notes, alongside **Diagonals: always, sometimes, never**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a quadrilateral is and why you care",
      blocks: [
        {
          type: "text",
          text: "Doors, screens, floor tiles, kites and roofs are all four-sided shapes. Geometry sorts them into groups with exact names, because the name tells you what is guaranteed to be true about the shape. If you know a shape is a rectangle, you know without measuring that its diagonals are equal. Tests ask you to give the right name, to list every name that fits, and to use the name to solve for a missing number.",
        },
        {
          type: "term",
          term: "Polygon",
          meaning: "A flat, closed shape made only of straight line segments.",
          example: "A triangle (3 sides) and a pentagon (5 sides) are polygons. A circle is not, because it has no straight sides.",
        },
        {
          type: "term",
          term: "Quadrilateral",
          meaning: "A polygon with exactly **four sides** and four corners. The word comes from *quad* (four) and *lateral* (side).",
        },
        {
          type: "term",
          term: "Vertex (plural: vertices)",
          meaning: "A corner of a shape, where two sides meet. Vertices are named with capital letters, such as $A$, $B$, $C$, $D$, going around the shape in order.",
        },
        {
          type: "term",
          term: "Diagonal",
          meaning: "A segment that joins two vertices that are **not** next to each other. A quadrilateral $ABCD$ has two diagonals: $AC$ and $BD$.",
        },
        {
          type: "term",
          term: "Congruent",
          meaning: "Having exactly the same size and shape. Two segments are congruent when they have the same length. Two angles are congruent when they have the same measure. In a diagram, matching tick marks on two sides mean those sides are congruent.",
        },
        {
          type: "term",
          term: "Parallel",
          meaning: "Two lines in the same flat surface that never meet, however far they go. They always stay the same distance apart. On a graph, parallel lines have the same slope (the steepness of a line, explained in **Classifying on a coordinate grid**).",
        },
        {
          type: "term",
          term: "Perpendicular",
          meaning: "Two lines that meet at a right angle ($90^\\circ$, the corner of a square sheet of paper). A small square drawn in a corner marks a right angle.",
        },
        {
          type: "term",
          term: "Bisect",
          meaning: "To cut into two equal parts. If two diagonals bisect each other, each one cuts the other exactly in half at the point where they cross.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "Only the **marks** (ticks, arrows, right-angle boxes), the **given numbers** and the **coordinates** count as facts. A drawing can be slightly off, so never decide a shape's name because it \"looks like\" a square.",
        },
      ],
    },
    {
      id: "seven-shapes",
      title: "The seven shapes",
      blocks: [
        {
          type: "text",
          text: "Each shape below is defined by a short list of conditions. A shape has that name when it meets **all** of the conditions. Learn the list exactly.",
        },
        {
          type: "term",
          term: "Parallelogram",
          meaning: "A quadrilateral with **two pairs of parallel sides**. Opposite sides are the sides that do not touch each other.",
        },
        {
          type: "term",
          term: "Rhombus",
          meaning: "A parallelogram with **four congruent sides**.",
        },
        {
          type: "term",
          term: "Rectangle",
          meaning: "A parallelogram with **four right angles**.",
        },
        {
          type: "term",
          term: "Square",
          meaning: "A quadrilateral with **four congruent sides and four right angles**. It meets the rules of a rectangle and of a rhombus at the same time.",
        },
        {
          type: "term",
          term: "Kite",
          meaning: "A quadrilateral with **two pairs of adjacent congruent sides** and **no opposite sides congruent** (Mr. Gloade's definition). Adjacent sides are sides that touch at a vertex.",
        },
        {
          type: "term",
          term: "Trapezoid",
          meaning: "A quadrilateral with **exactly one pair of parallel sides** (Mr. Gloade's definition). The parallel sides are the **bases**. The other two sides are the **legs**.",
        },
        {
          type: "term",
          term: "Isosceles trapezoid",
          meaning: "A trapezoid whose two legs are congruent.",
        },
        {
          type: "table",
          headers: ["Shape", "Sides", "Angles", "Quick picture"],
          rows: [
            ["Parallelogram", "2 pairs of parallel sides", "Opposite angles equal", "A slanted rectangle"],
            ["Rhombus", "Parallelogram with 4 congruent sides", "Opposite angles equal", "A slanted square (a diamond)"],
            ["Rectangle", "Parallelogram (opposite sides congruent)", "4 right angles", "A door"],
            ["Square", "4 congruent sides", "4 right angles", "A floor tile"],
            ["Kite", "2 pairs of adjacent congruent sides, no opposite sides congruent", "One pair of opposite angles equal", "A flying kite"],
            ["Trapezoid", "Exactly 1 pair of parallel sides", "Not fixed", "A lamp-shade side"],
            ["Isosceles trapezoid", "Exactly 1 pair of parallel sides, legs congruent", "Angles at each base equal", "A symmetric trapezoid"],
          ],
          caption: "Read each row as a checklist. The shape has the name only when every condition holds.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "This course uses the **exclusive** trapezoid definition: **exactly one** pair of parallel sides. So in this course a parallelogram is **not** a trapezoid. Many other books say \"at least one pair\". Follow Mr. Gloade's definition on his tests.",
        },
      ],
    },
    {
      id: "family-tree",
      title: "The family tree",
      blocks: [
        {
          type: "text",
          text: "The shapes are not separate boxes. Each special shape is a more general shape with **extra rules added**. A shape with extra rules still follows every rule of the shape above it, so it keeps that name too.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Level", "Shapes", "Rule added to the level above"],
              rows: [
                ["1 (most general)", "Quadrilateral", "Four sides"],
                ["2", "Trapezoid, Kite, Parallelogram", "Trapezoid: exactly 1 parallel pair. Kite: 2 adjacent congruent pairs. Parallelogram: 2 parallel pairs"],
                ["3", "Rectangle, Rhombus (both are parallelograms)", "Rectangle: 4 right angles. Rhombus: 4 congruent sides"],
                ["4 (most specific)", "Square", "Both rules: 4 right angles and 4 congruent sides"],
                ["Under trapezoid", "Isosceles trapezoid", "Legs congruent"],
              ],
              caption: "Read from the top down. Every shape has all the names above it on its own branch.",
            },
          },
        },
        {
          type: "visual",
          visual: { kind: "quadrilateral-classifier", caption: "Drag the vertices. The classifier lists the names that fit the shape you make." },
        },
        {
          type: "list",
          items: [
            "A **square** is a rectangle, a rhombus, a parallelogram and a quadrilateral.",
            "A **rectangle** is a parallelogram and a quadrilateral. It is **not** always a rhombus.",
            "A **rhombus** is a parallelogram and a quadrilateral. It is **not** always a rectangle.",
            "An **isosceles trapezoid** is a trapezoid and a quadrilateral.",
            "A **kite** is a quadrilateral only. In this course a rhombus is **not** a kite, because a kite may not have opposite sides congruent.",
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "A square has four congruent sides, so it passes the rhombus test. It has four right angles, so it passes the rectangle test. The definitions only ask for these conditions, so a square earns both names. The reverse does not work: a rhombus with no right angle fails the rectangle test, so not every rhombus is a square.",
        },
      ],
      subsections: [
        {
          id: "precise-vs-all",
          title: "Most precise name versus all names",
          blocks: [
            {
              type: "text",
              text: "Two kinds of question appear.\n\n- **\"Name the figure\"** or **\"most precise name\"** wants one name: the one lowest on the tree that fits.\n- **\"List all possible names\"** wants every name on the path from that shape up to quadrilateral.",
            },
            {
              type: "table",
              headers: ["Figure", "Most precise name", "All names"],
              rows: [
                ["4 congruent sides, 4 right angles", "Square", "Square, rectangle, rhombus, parallelogram, quadrilateral"],
                ["4 congruent sides, no right angles", "Rhombus", "Rhombus, parallelogram, quadrilateral"],
                ["2 pairs parallel sides, 4 right angles, sides not all equal", "Rectangle", "Rectangle, parallelogram, quadrilateral"],
                ["Exactly 1 pair parallel sides, congruent legs", "Isosceles trapezoid", "Isosceles trapezoid, trapezoid, quadrilateral"],
              ],
            },
            {
              type: "callout",
              tone: "tip",
              text: "Underline \"most precise\" or \"all possible names\" before you answer. Giving a list when one name is asked for, or the reverse, loses the point.",
            },
          ],
        },
      ],
    },
    {
      id: "diagonals",
      title: "Diagonals: always, sometimes, never",
      blocks: [
        {
          type: "text",
          text: "The diagonals help tell the shapes apart. For each property, a shape gets **Always** (true for every shape with that name), **Never** (true for none) or **Sometimes** (true for some, usually because a special case such as a square is hiding inside the shape).",
        },
        {
          type: "table",
          headers: ["Shape", "Congruent", "Perpendicular", "Bisect each other", "Bisect the angles"],
          rows: [
            ["Parallelogram", "Sometimes", "Sometimes", "Always", "Sometimes"],
            ["Rectangle", "Always", "Sometimes", "Always", "Sometimes"],
            ["Rhombus", "Sometimes", "Always", "Always", "Always"],
            ["Square", "Always", "Always", "Always", "Always"],
            ["Kite", "Sometimes", "Always", "Never", "Never"],
            ["Trapezoid", "Sometimes", "Sometimes", "Never", "Never"],
            ["Isosceles trapezoid", "Always", "Sometimes", "Never", "Never"],
          ],
          caption: "\"Bisect the angles\" means **both** diagonals each cut the two angles at their ends in half. In a kite only the diagonal that joins the two vertices where the congruent sides meet does this, so \"Never\" here means \"not both diagonals\".",
        },
        {
          type: "callout",
          tone: "warning",
          text: "The Day 6 summary sheet marks trapezoid and isosceles trapezoid diagonals as \"Never\" perpendicular and kite diagonals as \"Never\" congruent. Both are too strong, because some of these shapes do have those properties. Use **Sometimes**, as in the chart above.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why \"Sometimes\" for congruent diagonals of a rhombus: a rhombus with equal diagonals is also a rectangle, and a rhombus that is a rectangle is a square. So only the square case works. In the same way, a rectangle has perpendicular diagonals only when it is a square, so \"perpendicular\" is Sometimes for a rectangle.",
        },
        {
          type: "list",
          items: [
            "**Test for a parallelogram:** if the diagonals of a quadrilateral **bisect each other**, it is a parallelogram.",
            "**Test for a rhombus:** a parallelogram whose diagonals are **perpendicular** is a rhombus.",
            "**Test for a rectangle:** a parallelogram whose diagonals are **congruent** is a rectangle.",
            "**Test for a square:** it passes both the rhombus test and the rectangle test.",
          ],
        },
        {
          type: "text",
          text: "To judge an Always/Sometimes/Never statement, try to draw one **counterexample** (one example that breaks the statement). If a non-square rhombus exists, \"every rhombus is a square\" is not Always. If you cannot draw a counterexample and the definition forces it, the answer is Always. If no example can work, the answer is Never.",
        },
      ],
    },
    {
      id: "coordinates",
      title: "Classifying on a coordinate grid",
      blocks: [
        {
          type: "text",
          text: "On a graph you do not trust the picture. You use numbers. Slopes show parallel and perpendicular sides, and the distance formula shows side lengths.",
        },
        {
          type: "term",
          term: "Slope",
          meaning: "How steep a line is: the change up or down divided by the change across, going from one point to another. A flat line has slope $0$. A vertical line has no slope number at all, because its run is $0$ and you cannot divide by $0$.",
        },
        {
          type: "equation",
          name: "Slope, distance and the parallel/perpendicular tests",
          latex: "m = \\frac{y_2 - y_1}{x_2 - x_1};\\quad m_1 = m_2 \\Rightarrow \\parallel;\\quad m_1 m_2 = -1 \\Rightarrow \\perp;\\quad d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
          inWords:
            "The slope is the change in y divided by the change in x. Two lines with equal slopes are parallel. Two lines whose slopes multiply to negative one are perpendicular. The distance between two points is the square root of the sum of the squared x change and the squared y change.",
          symbols: [
            { symbol: "m", meaning: "The slope of a side or a diagonal." },
            { symbol: "(x_1, y_1)", meaning: "The coordinates of the first endpoint: x is how far across, y is how far up. The small 1 only labels this as the first point." },
            { symbol: "(x_2, y_2)", meaning: "The coordinates of the second endpoint. The small 2 labels it as the second point." },
            { symbol: "y_2 - y_1", meaning: "The rise: how far you go up (positive) or down (negative) from the first point to the second." },
            { symbol: "x_2 - x_1", meaning: "The run: how far you go right (positive) or left (negative). It must not be 0 in the slope formula." },
            { symbol: "m_1,\\ m_2", meaning: "The slopes of two different lines. The small 1 and 2 label the lines." },
            { symbol: "\\parallel", meaning: "The symbol for \"is parallel to\"." },
            { symbol: "\\perp", meaning: "The symbol for \"is perpendicular to\"." },
            { symbol: "\\Rightarrow", meaning: "An arrow meaning \"so\" or \"therefore\"." },
            { symbol: "d", meaning: "The distance between the two points, which is the length of the segment." },
            { symbol: "\\sqrt{\\ \\ }", meaning: "The square root: the positive number that gives the number under the sign when multiplied by itself." },
            { symbol: "(\\ )^2", meaning: "Squared: multiplied by itself. A negative number squared is positive." },
          ],
          use: "Use it to classify a quadrilateral from its vertices. Slope tests need sides that are not vertical. Two vertical lines are parallel, and a vertical line is perpendicular to a horizontal line (slope $0$), even though the product test does not apply.",
          example: "Points $(0,0)$ and $(3,4)$. Slope: $\\frac{4-0}{3-0}=\\frac43$. Distance: $\\sqrt{(3-0)^2+(4-0)^2}=\\sqrt{9+16}=\\sqrt{25}=5$.",
          formulaId: "u5.coordinate-tests",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Compute the slopes of **all four sides**. Two pairs of equal slopes mean a parallelogram. Exactly one pair means a trapezoid. None means it may be a kite or a plain quadrilateral.",
            "Compute the **four side lengths** with the distance formula. Four equal lengths on a parallelogram mean a rhombus. Two pairs of adjacent sides equal, with no opposite sides equal, means a kite.",
            "Check for a **right angle**: two touching sides whose slopes multiply to $-1$ (or one vertical and one horizontal). A right angle on a rhombus means a square. A right angle on a parallelogram means a rectangle.",
            "If needed, compute the **diagonals** (their lengths and slopes) to confirm.",
          ],
        },
      ],
    },
    {
      id: "algebra",
      title: "Solving for variables in special quadrilaterals",
      blocks: [
        {
          type: "text",
          text: "Once you know the type, its properties turn into equations. You solve the equation for the letter, and then you **substitute** to get the measure the question asks for. The letter is often not the final answer.",
        },
        {
          type: "table",
          headers: ["Shape", "Property that gives an equation"],
          rows: [
            ["Rhombus, square", "All four sides are equal, so set two side expressions equal."],
            ["Rectangle", "The diagonals are equal. All four angles are $90^\\circ$."],
            ["Parallelogram", "Opposite sides equal. Opposite angles equal. Consecutive angles add to $180^\\circ$. The diagonals bisect each other."],
            ["Any quadrilateral", "The four angles add to $360^\\circ$."],
            ["Trapezoid", "The median (the segment joining the middle points of the legs) is half the sum of the bases."],
          ],
        },
        {
          type: "term",
          term: "Median of a trapezoid",
          meaning: "The segment that joins the **midpoints** (middle points) of the two legs. It is parallel to the bases.",
        },
        {
          type: "term",
          term: "Supplementary angles",
          meaning: "Two angles whose measures add to $180^\\circ$.",
          example: "$110^\\circ$ and $70^\\circ$ are supplementary, because $110+70=180$.",
        },
        {
          type: "term",
          term: "Consecutive angles",
          meaning: "Two angles of a polygon that share a side, so they sit next to each other.",
        },
        {
          type: "equation",
          name: "Angle sum of a quadrilateral",
          latex: "m\\angle A + m\\angle B + m\\angle C + m\\angle D = 360^\\circ",
          inWords: "The four angle measures of any quadrilateral add up to three hundred sixty degrees.",
          symbols: [
            { symbol: "m\\angle A", meaning: "The measure of angle $A$, the angle at vertex $A$, in degrees. The $m$ stands for \"measure\" and the $\\angle$ sign means \"angle\"." },
            { symbol: "B,\\ C,\\ D", meaning: "The other three vertices, so $m\\angle B$, $m\\angle C$ and $m\\angle D$ are the other three angle measures." },
            { symbol: "^\\circ", meaning: "The degree sign. A full turn is $360^\\circ$ and a right angle is $90^\\circ$." },
            { symbol: "360", meaning: "The total. A diagonal cuts a quadrilateral into two triangles, and each triangle has angles that add to $180^\\circ$, so $2\\times180=360$." },
          ],
          use: "Use it to find a missing angle of any simple (non-self-crossing) quadrilateral, such as a kite or a trapezoid.",
          example: "Three angles are $95^\\circ$, $80^\\circ$ and $110^\\circ$. Their sum is $95+80+110=285$. The fourth angle is $360-285=75^\\circ$.",
          formulaId: "u5.quad-angle-sum",
        },
        {
          type: "equation",
          name: "Trapezoid median",
          latex: "m = \\tfrac{1}{2}\\,(b_1 + b_2)",
          inWords: "The median of a trapezoid is one half of the sum of the two bases. In other words, it is the average of the bases.",
          symbols: [
            { symbol: "m", meaning: "The length of the median: the segment that joins the midpoints (middle points) of the two legs." },
            { symbol: "b_1,\\ b_2", meaning: "The lengths of the two parallel sides (the bases). The small 1 and 2 only label them." },
            { symbol: "\\tfrac{1}{2}", meaning: "One half: the same as dividing by 2." },
          ],
          use: "Use it to find the median from the bases, or to find a missing base when the median and the other base are given. The $b$ values are the parallel sides, never the legs.",
          example: "Bases $10$ and $18$. The sum is $10+18=28$. Half of $28$ is $14$, so $m=14$.",
          formulaId: "u5.trapezoid-median",
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Most precise name and all names",
          problem: "A quadrilateral has four congruent sides, and its angles are not right angles. Give its most precise name and list all names that fit.",
          steps: [
            { text: "A quadrilateral whose opposite sides are equal in length is a parallelogram. Four congruent sides make both pairs of opposite sides equal, so it is a parallelogram." },
            { text: "A parallelogram with four congruent sides is a rhombus. The angles are not right angles, so it fails the square test and is not a square." },
            { text: "The most precise name is the lowest one on the tree. All names are the names on the path up to quadrilateral.", math: "\\text{rhombus},\\ \\text{parallelogram},\\ \\text{quadrilateral}" },
          ],
          answer: "Most precise: **rhombus**. All names: rhombus, parallelogram, quadrilateral.",
        },
        {
          type: "example",
          title: "Rhombus with algebra in the sides",
          problem: "In rhombus $ABCD$, $AB = 3x + 4$ and $BC = 5x - 10$. Find the side length.",
          steps: [
            { text: "All four sides of a rhombus are congruent, so these adjacent sides are equal. Set the expressions equal.", math: "3x + 4 = 5x - 10" },
            { text: "Subtract $3x$ from both sides so the $x$ terms are on one side.", math: "4 = 2x - 10" },
            { text: "Add $10$ to both sides to get $2x$ alone.", math: "14 = 2x" },
            { text: "Divide both sides by $2$.", math: "x = 7" },
            { text: "The question asks for the side length, not $x$, so substitute $7$ into either side. Both should match.", math: "AB = 3(7) + 4 = 21 + 4 = 25,\\qquad BC = 5(7) - 10 = 35 - 10 = 25" },
          ],
          answer: "Each side is $25$.",
        },
        {
          type: "example",
          title: "Rectangle diagonals",
          problem: "In rectangle $ABCD$ the diagonals are $AC = 5x - 3$ and $BD = 3x + 13$. Find the length of a diagonal.",
          steps: [
            { text: "The diagonals of a rectangle are congruent, so set the two expressions equal.", math: "5x - 3 = 3x + 13" },
            { text: "Subtract $3x$ from both sides.", math: "2x - 3 = 13" },
            { text: "Add $3$ to both sides.", math: "2x = 16" },
            { text: "Divide by $2$.", math: "x = 8" },
            { text: "Substitute into one diagonal, then check with the other.", math: "AC = 5(8) - 3 = 37,\\qquad BD = 3(8) + 13 = 37" },
          ],
          answer: "A diagonal is $37$ long.",
        },
        {
          type: "example",
          title: "Classifying a quadrilateral on a grid",
          problem: "Classify the quadrilateral with vertices $A(0,0)$, $B(3,4)$, $C(8,4)$ and $D(5,0)$.",
          steps: [
            { text: "Find the slope of every side with the slope formula (rise over run).", math: "m_{AB} = \\tfrac{4-0}{3-0} = \\tfrac43,\\ m_{BC} = \\tfrac{4-4}{8-3} = 0,\\ m_{CD} = \\tfrac{0-4}{5-8} = \\tfrac43,\\ m_{DA} = \\tfrac{0-0}{0-5} = 0" },
            { text: "$AB$ and $CD$ have equal slopes and $BC$ and $DA$ have equal slopes. Both pairs of opposite sides are parallel, so $ABCD$ is a parallelogram." },
            { text: "Find the side lengths with the distance formula.", math: "AB = \\sqrt{3^2 + 4^2} = 5,\\ BC = \\sqrt{5^2+0^2} = 5,\\ CD = \\sqrt{(-3)^2 + (-4)^2} = 5,\\ DA = \\sqrt{5^2+0^2} = 5" },
            { text: "A parallelogram with four congruent sides is a rhombus. To test for a square, check for a right angle: multiply the slopes of two touching sides.", math: "m_{AB}\\cdot m_{BC} = \\tfrac43 \\cdot 0 = 0 \\ne -1" },
            { text: "The product is $0$, not $-1$, so $AB$ is not perpendicular to $BC$ and the angles are not right angles. It is not a square. As a check, the diagonals $AC$ (slope $\\tfrac{4}{8}=\\tfrac12$) and $BD$ (slope $\\tfrac{0-4}{5-3}=-2$) have product $-1$, so they are perpendicular, as a rhombus requires.", math: "\\tfrac12 \\cdot (-2) = -1" },
          ],
          answer: "A **rhombus** (not a square).",
        },
        {
          type: "example",
          title: "Trapezoid or isosceles trapezoid",
          problem: "Classify the quadrilateral with vertices $P(0,0)$, $Q(6,0)$, $R(5,3)$ and $S(1,3)$.",
          steps: [
            { text: "Slopes of the top and bottom sides.", math: "m_{PQ} = \\tfrac{0-0}{6-0} = 0,\\quad m_{SR} = \\tfrac{3-3}{5-1} = 0" },
            { text: "Slopes of the other two sides. They are not equal, so these sides are not parallel.", math: "m_{QR} = \\tfrac{3-0}{5-6} = -3,\\quad m_{SP} = \\tfrac{0-3}{0-1} = 3" },
            { text: "Exactly one pair of parallel sides, so it is a trapezoid. Next compare the legs $QR$ and $SP$ with the distance formula.", math: "QR = \\sqrt{(5-6)^2 + (3-0)^2} = \\sqrt{1+9} = \\sqrt{10},\\quad SP = \\sqrt{(1-0)^2 + (3-0)^2} = \\sqrt{10}" },
            { text: "The legs are congruent, so it is an isosceles trapezoid. The diagonals agree, since they must be equal in an isosceles trapezoid.", math: "PR = \\sqrt{5^2+3^2} = \\sqrt{34},\\quad QS = \\sqrt{(1-6)^2+3^2} = \\sqrt{34}" },
          ],
          answer: "An **isosceles trapezoid**.",
        },
        {
          type: "example",
          title: "Naming a shape from diagonal facts",
          problem: "The diagonals of a quadrilateral bisect each other and are perpendicular. What is the most precise name? Is it always a square?",
          steps: [
            { text: "Diagonals that bisect each other make the quadrilateral a parallelogram (the first test in the list above)." },
            { text: "A parallelogram with perpendicular diagonals is a rhombus (the second test in the list above)." },
            { text: "It need not be a square. A square also needs congruent diagonals (or right angles). A rhombus that is not a square has perpendicular diagonals of different lengths, for example lengths $6$ and $8$." },
          ],
          answer: "A **rhombus**. It is a square only if the diagonals are also congruent.",
        },
        {
          type: "example",
          title: "Angles in a parallelogram",
          problem: "In parallelogram $ABCD$, consecutive angles $A$ and $B$ have measures $(2x + 10)^\\circ$ and $(3x - 20)^\\circ$. Find both angles.",
          steps: [
            { text: "Consecutive angles of a parallelogram are supplementary, so they add to $180$. Write the equation.", math: "(2x + 10) + (3x - 20) = 180" },
            { text: "Combine like terms: $2x+3x=5x$ and $10-20=-10$.", math: "5x - 10 = 180" },
            { text: "Add $10$ to both sides.", math: "5x = 190" },
            { text: "Divide by $5$.", math: "x = 38" },
            { text: "Substitute to find each angle, then check that they add to $180$.", math: "2(38)+10 = 86,\\quad 3(38)-20 = 94,\\quad 86 + 94 = 180" },
          ],
          answer: "$m\\angle A = 86^\\circ$ and $m\\angle B = 94^\\circ$.",
        },
        {
          type: "try",
          prompt: "Classify the quadrilateral $A(0,3)$, $B(2,0)$, $C(0,-1)$, $D(-2,0)$. Find all four side lengths first.",
          hint: "Use the distance formula on each side. Look at which sides touch each other.",
          answer: "$AB=\\sqrt{2^2+3^2}=\\sqrt{13}$, $BC=\\sqrt{2^2+1^2}=\\sqrt5$, $CD=\\sqrt{(-2)^2+1^2}=\\sqrt5$, $DA=\\sqrt{2^2+3^2}=\\sqrt{13}$. Two pairs of adjacent sides are congruent and no opposite sides are congruent, so it is a **kite**. (No sides are parallel: the slopes of $AB$, $BC$, $CD$, $DA$ are $-\\tfrac32$, $\\tfrac12$, $-\\tfrac12$, $\\tfrac32$.)",
        },
        {
          type: "try",
          prompt: "Vertices are $(1,1)$, $(5,1)$, $(5,4)$ and $(1,4)$. List all names that fit.",
          hint: "Two sides are horizontal and two are vertical. Find the four lengths.",
          answer: "Lengths are $4$, $3$, $4$, $3$. Both pairs of opposite sides are parallel (horizontal pair and vertical pair) and the horizontal sides are perpendicular to the vertical sides, so there are four right angles. The sides are not all equal, so it is not a square. Names: **rectangle, parallelogram, quadrilateral**.",
        },
        {
          type: "try",
          prompt: "One base of a trapezoid is $12$ and the median is $15$. Find the other base.",
          hint: "Plug into $m=\\tfrac12(b_1+b_2)$ and solve for the unknown.",
          answer: "$15=\\tfrac12(12+b_2)$. Multiply both sides by $2$: $30=12+b_2$. Subtract $12$: $b_2=18$.",
        },
        {
          type: "try",
          prompt: "Is the statement \"Every rectangle is a rhombus\" Always, Sometimes or Never true? Explain with an example.",
          hint: "Try to draw a rectangle that has sides of different lengths.",
          answer: "**Sometimes.** A rectangle that is a square is a rhombus, but a $4$ by $3$ rectangle has sides of different lengths, so it is not.",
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
            ["Naming the shape by how the picture looks", "Drawings can be slightly off.", "Use only tick marks, angle marks, given numbers or coordinates."],
            ["Saying a square is not a rectangle or not a rhombus", "A square meets every condition of both definitions.", "Use the family tree: a square is also a rectangle, a rhombus, a parallelogram."],
            ["Calling any shape with four equal sides a square", "Four equal sides prove only a rhombus.", "Check for a right angle (slopes with product $-1$) before saying square."],
            ["Calling a shape with perpendicular diagonals a rhombus", "A kite also has perpendicular diagonals.", "Ask whether the diagonals bisect each other. If yes, it is a parallelogram."],
            ["Testing only one pair of sides on the grid", "One parallel pair gives a trapezoid, two pairs give a parallelogram.", "Compute all four slopes."],
            ["Giving the value of $x$ when a length is asked", "The letter is not the measure.", "Substitute $x$ back into the expression the question names."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not use the triangle angle sum of $180^\\circ$ for a quadrilateral. The four angles of a quadrilateral add to $360^\\circ$.",
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            "Test review asks you to **name** several figures and to **list all names** for some of them.",
            "**Always / Sometimes / Never** statements such as \"every rhombus is a square\". Use counterexamples.",
            "Coordinate problems with small whole-number vertices, including rectangles that sit along the axes. Compute slopes and distances.",
            "Algebra problems that ask for $x$ and $y$ in a rhombus, parallelogram or square, then a side length or an angle.",
            "The state end-of-course test uses the same ideas: reading marks on a diagram, using the parallel and perpendicular slope tests, and finding missing measures.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mr. Gloade's convention: a trapezoid has exactly one pair of parallel sides and a kite has no congruent opposite sides. State the definition you are using when a question could go either way.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Shape", "Definition", "Diagonals", "Also called"],
    rows: [
      ["Parallelogram", "2 pairs of parallel sides", "Bisect each other", "Quadrilateral"],
      ["Rectangle", "Parallelogram with 4 right angles", "Congruent, bisect each other", "Parallelogram, quadrilateral"],
      ["Rhombus", "Parallelogram with 4 congruent sides", "Perpendicular, bisect each other and bisect the angles", "Parallelogram, quadrilateral"],
      ["Square", "4 congruent sides and 4 right angles", "Congruent, perpendicular, bisect each other", "Rectangle, rhombus, parallelogram, quadrilateral"],
      ["Kite", "2 pairs of adjacent congruent sides, no opposite sides congruent", "Perpendicular", "Quadrilateral"],
      ["Trapezoid", "Exactly 1 pair of parallel sides; median $=\\tfrac12(b_1+b_2)$", "Do not bisect each other", "Quadrilateral"],
      ["Isosceles trapezoid", "Trapezoid with congruent legs", "Congruent", "Trapezoid, quadrilateral"],
      ["Grid tests", "Equal slopes are parallel; slopes with product $-1$ are perpendicular; distance formula for lengths", "Use their slopes and lengths to confirm", "Check all four sides. Angles of any quadrilateral add to $360^\\circ$"],
    ],
    caption: "Read the most specific name from the definition, then list every name above it on the tree.",
  },
  practice: [
    "u5.classify-quadrilaterals.name",
    "u5.classify-quadrilaterals.all-names",
    "u5.classify-quadrilaterals.always-sometimes-never",
    "f.pythagorean.distance",
  ],
};
