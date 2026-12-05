import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-geometry-basics",
  unitId: "f",
  title: "Geometry Basics",
  subtitle: "The vocabulary and the measuring rules for shapes: angles, triangles, circles and boxes.",
  bigIdea:
    "**Geometry** is the math of shape and space. It gives names to the parts of a shape (points, lines, angles) and rules for measuring it (how far around, how much surface, how much space inside). Math 3 uses these words and formulas all the time, for circles in Unit 4, for angles in Unit 5 and for the unit circle in Unit 7.",
  before: ["f-exponents-roots"],
  videos: [
    {
      youtubeId: "KtZai86htng",
      title: "Geometry Introduction - Basic Overview - Review For SAT, ACT, EOC, Midterm Final Exam",
      seconds: 1378,
      why: "A broad overview of geometry that matches the whole page. Use it as a second explanation of the **words**, **angles** and **triangles** sections.",
    },
    {
      youtubeId: "gtMKsFXjLHw",
      title: "Area and Perimeter",
      seconds: 1069,
      why: "A video on area and perimeter. It goes with the section **Perimeter and area**.",
    },
    {
      youtubeId: "D4nGkWOPb6M",
      title: "Circles - Area, Circumference, Radius & Diameter Explained!",
      seconds: 1040,
      why: "A video on the radius, diameter, circumference and area of a circle. It goes with the section **Circles**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What geometry is and why you care",
      blocks: [
        {
          type: "text",
          text: "Suppose you want to paint a wall, fence a garden or fill a fish tank. Each job needs a measurement of a shape: how long the edge is, how big the surface is, or how much space is inside. Geometry gives you a clear name for every part of a shape and one rule for each measurement.",
        },
        {
          type: "list",
          items: [
            "**Length** measures how far along a line. **Area** measures how much flat surface a shape covers. **Volume** measures how much space a solid takes up.",
            "Each measurement has its own kind of **unit**: feet, square feet and cubic feet.",
            "Most formulas below come from one picture. Learn the picture and you can rebuild the formula.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will use circles to write equations, use angle rules to find missing angles, and use volume formulas for cylinders, cones and spheres. This page builds the base for all of that. The Pythagorean theorem and trigonometry get their own page next, in *Right Triangles and Trigonometry*.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: "Geometry starts with a few basic objects. Everything else is built from them. Look at the picture first, then read the definitions.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "geometry",
              width: 340,
              height: 230,
              elements: [
                { kind: "point", at: [30, 30], label: "P", labelOffset: [0, -12] },
                { kind: "segment", from: [30, 80], to: [140, 80], tone: "accent" },
                { kind: "point", at: [30, 80], label: "A", labelOffset: [0, -12] },
                { kind: "point", at: [140, 80], label: "B", labelOffset: [0, -12] },
                { kind: "ray", from: [30, 135], through: [150, 135], tone: "success" },
                { kind: "point", at: [30, 135], label: "C", labelOffset: [0, -12] },
                { kind: "point", at: [150, 135], label: "D", labelOffset: [0, -12] },
                { kind: "line", through: [[30, 190], [150, 190]], tone: "warning" },
                { kind: "point", at: [60, 190], label: "E", labelOffset: [0, -12] },
                { kind: "point", at: [120, 190], label: "F", labelOffset: [0, -12] },
                { kind: "label", at: [260, 30], text: "point P", size: "sm" },
                { kind: "label", at: [260, 80], text: "segment AB", size: "sm" },
                { kind: "label", at: [260, 135], text: "ray CD", size: "sm" },
                { kind: "label", at: [260, 190], text: "line EF", size: "sm" },
              ],
            },
            caption: "A segment stops at both ends. A ray starts at one point and goes on forever one way. A line goes on forever both ways.",
          },
        },
        {
          type: "term",
          term: "Point",
          meaning: "An exact position. It has no size, no width and no length. You draw it as a dot and name it with a capital letter.",
          example: "Point $P$ in the picture.",
        },
        {
          type: "term",
          term: "Line",
          meaning: "A perfectly straight path that goes on forever in both directions. It has length but no width. Two points name it.",
          example: "Line $EF$, written $\\overleftrightarrow{EF}$ (the arrows show it never ends).",
        },
        {
          type: "term",
          term: "Segment",
          meaning: "The part of a line between two points, called its **endpoints**. A segment has a length you can measure.",
          example: "Segment $AB$, written $\\overline{AB}$. If $A$ and $B$ are 5 cm apart, the segment is 5 cm long.",
        },
        {
          type: "term",
          term: "Ray",
          meaning: "A part of a line that starts at one point (the endpoint) and goes on forever in one direction.",
          example: "Ray $CD$, written $\\overrightarrow{CD}$. It starts at $C$ and passes through $D$.",
        },
        {
          type: "term",
          term: "Plane",
          meaning: "A perfectly flat surface that goes on forever in every direction, like an endless sheet of paper. A shape drawn on a flat page lives in a plane.",
          example: "A tabletop is a small piece of a plane.",
        },
        {
          type: "term",
          term: "Parallel and perpendicular",
          meaning: "Two lines in a plane are **parallel** if they never meet, however far they go. They are **perpendicular** if they cross to make a square corner (a right angle).",
          example: "The two long edges of a ruler are parallel. The side and bottom edges of a door frame are perpendicular.",
        },
      ],
      subsections: [
        {
          id: "congruent-similar",
          title: "Congruent and similar figures",
          blocks: [
            {
              type: "text",
              text: "Two shapes can be related in two ways. They can be exact copies, or one can be a zoomed version of the other.",
            },
            {
              type: "term",
              term: "Congruent",
              meaning: "Two figures are congruent when they have exactly the same shape and exactly the same size. You could slide, turn or flip one to land exactly on the other.",
              example: "Two sheets cut from the same stack of paper.",
            },
            {
              type: "term",
              term: "Similar",
              meaning: "Two figures are similar when they have the same shape but not necessarily the same size. All matching angles are equal, and all matching lengths are multiplied by the same number, the **scale factor**.",
              example: "A photo and its enlarged print.",
            },
            {
              type: "equation",
              name: "Scale factor",
              latex: "k=\\dfrac{\\text{new length}}{\\text{original length}}",
              inWords: "The scale factor is a length on the new figure divided by the matching length on the original figure.",
              symbols: [
                { symbol: "k", meaning: "The scale factor. If $k>1$ the new figure is bigger. If $0<k<1$ it is smaller. If $k=1$ the figures are congruent." },
                { symbol: "\\text{new length}", meaning: "Any length measured on the new figure." },
                { symbol: "\\text{original length}", meaning: "The matching length on the original figure. It cannot be 0." },
              ],
              use: "Use it with similar figures to find a missing length. Lengths are multiplied by $k$. Areas are multiplied by $k^2$ and volumes by $k^3$.",
              example: "A $2$ by $3$ rectangle is enlarged to $4$ by $6$. Then $k=\\dfrac{4}{2}=2$ and $\\dfrac{6}{3}=2$. The areas are $2\\cdot3=6$ and $4\\cdot6=24$, and $24=6\\cdot2^2$.",
            },
          ],
        },
      ],
    },
    {
      id: "angles",
      title: "Angles",
      blocks: [
        {
          type: "text",
          text: "An angle measures how much a ray has turned away from another ray. The two rays share an endpoint.",
        },
        {
          type: "term",
          term: "Angle",
          meaning: "Two rays with the same endpoint. The common endpoint is the **vertex**. The size of the opening is measured in **degrees**, written with the small circle sign $^\\circ$. A full turn all the way round is $360^\\circ$.",
          example: "A quarter of a full turn is $360\\div4=90^\\circ$.",
        },
        {
          type: "text",
          text: "You name an angle by its letters, such as $\\angle A$, and write its size as $m\\angle A=40^\\circ$. The symbol $\\angle$ means \"angle\" and the letter $m$ in front means \"the measure of\".",
        },
      ],
      subsections: [
        {
          id: "angle-types",
          title: "Types of angles",
          blocks: [
            {
              type: "table",
              headers: ["Name", "Size", "What it looks like"],
              rows: [
                ["**Acute**", "between $0^\\circ$ and $90^\\circ$", "narrower than a square corner"],
                ["**Right**", "exactly $90^\\circ$", "a square corner, marked with a small square"],
                ["**Obtuse**", "between $90^\\circ$ and $180^\\circ$", "wider than a square corner, but not flat"],
                ["**Straight**", "exactly $180^\\circ$", "a flat line, half a full turn"],
              ],
              caption: "Sort an angle by comparing it to a square corner and to a flat line.",
            },
          ],
        },
        {
          id: "angle-pairs",
          title: "Pairs of angles",
          blocks: [
            {
              type: "text",
              text: "Angles often come in pairs that are linked by a rule. Each rule below is an equation, so you can use it to find a missing angle.",
            },
            {
              type: "term",
              term: "Complementary angles",
              meaning: "Two angles whose measures add to $90^\\circ$.",
              example: "$30^\\circ$ and $60^\\circ$, because $30+60=90$.",
            },
            {
              type: "term",
              term: "Supplementary angles",
              meaning: "Two angles whose measures add to $180^\\circ$. If they sit side by side they make a straight line.",
              example: "$110^\\circ$ and $70^\\circ$, because $110+70=180$.",
            },
            {
              type: "term",
              term: "Vertical angles",
              meaning: "When two lines cross, they form four angles. The two angles that are opposite each other (touching only at the crossing point) are vertical angles.",
              example: "If two lines cross and one angle is $50^\\circ$, the angle opposite it is also $50^\\circ$.",
            },
            {
              type: "equation",
              name: "Complementary angles",
              latex: "x+y=90^\\circ",
              inWords: "Two complementary angles add up to ninety degrees.",
              symbols: [
                { symbol: "x", meaning: "The measure of the first angle, in degrees." },
                { symbol: "y", meaning: "The measure of the second angle, in degrees." },
                { symbol: "90^\\circ", meaning: "A right angle, ninety degrees." },
              ],
              use: "Use it when two angles together make a square corner. Solve for the missing one with $y=90-x$.",
              example: "If $x=35$, then $y=90-35=55$.",
            },
            {
              type: "equation",
              name: "Supplementary angles",
              latex: "x+y=180^\\circ",
              inWords: "Two supplementary angles add up to one hundred eighty degrees.",
              symbols: [
                { symbol: "x", meaning: "The measure of the first angle, in degrees." },
                { symbol: "y", meaning: "The measure of the second angle, in degrees." },
                { symbol: "180^\\circ", meaning: "A straight angle, half a full turn." },
              ],
              use: "Use it when two angles sit together on a straight line. Solve for the missing one with $y=180-x$.",
              example: "If $x=125$, then $y=180-125=55$.",
            },
            {
              type: "equation",
              name: "Vertical angles",
              latex: "m\\angle 1=m\\angle 3",
              inWords: "Two vertical angles have the same measure.",
              symbols: [
                { symbol: "m\\angle 1", meaning: "The measure of angle 1, in degrees." },
                { symbol: "m\\angle 3", meaning: "The measure of angle 3, the angle opposite angle 1 where two lines cross." },
              ],
              use: "Use it whenever two lines cross. Vertical angles are always equal.",
              example: "If $m\\angle1=72^\\circ$, then $m\\angle3=72^\\circ$. The other two angles are each $180-72=108^\\circ$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why are vertical angles equal? Call two neighbors on a line $a$ and $b$. They sit on a straight line, so $a+b=180$. The angle opposite $a$ also has a neighbor $b$, so it is $180-b$. And $a=180-b$ as well. Both angles equal $180-b$, so they are equal.",
            },
          ],
        },
        {
          id: "transversal",
          title: "Parallel lines cut by a transversal",
          blocks: [
            {
              type: "term",
              term: "Transversal",
              meaning: "A line that crosses two or more other lines. When the two lines it crosses are **parallel**, it makes eight angles that come in only two sizes.",
              example: "A road that crosses two parallel train tracks.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "geometry",
                  width: 300,
                  height: 220,
                  elements: [
                    { kind: "line", through: [[20, 70], [280, 70]], tone: "accent" },
                    { kind: "line", through: [[20, 150], [280, 150]], tone: "accent" },
                    { kind: "line", through: [[95, 200], [205, 20]], tone: "success" },
                    { kind: "label", at: [155, 58], text: "1", size: "sm" },
                    { kind: "label", at: [198, 58], text: "2", size: "sm" },
                    { kind: "label", at: [148, 90], text: "3", size: "sm" },
                    { kind: "label", at: [195, 90], text: "4", size: "sm" },
                    { kind: "label", at: [108, 138], text: "5", size: "sm" },
                    { kind: "label", at: [148, 138], text: "6", size: "sm" },
                    { kind: "label", at: [105, 170], text: "7", size: "sm" },
                    { kind: "label", at: [138, 170], text: "8", size: "sm" },
                  ],
                },
                caption: "The two blue lines are parallel. The green line is the transversal. Angles 1 to 4 are at the top crossing and angles 5 to 8 at the bottom crossing. Angles 1 and 5 are in the same position at each crossing, so they are corresponding angles.",
              },
            },
            {
              type: "text",
              text: "For two parallel lines, every angle at the top crossing matches an angle at the bottom crossing in one of three ways.",
            },
            {
              type: "table",
              headers: ["Pair name", "Where the angles are", "Relationship"],
              rows: [
                ["**Corresponding**", "same position at each crossing (both upper left, for example)", "equal"],
                ["**Alternate interior**", "between the parallel lines, on opposite sides of the transversal", "equal"],
                ["**Co-interior** (same-side interior)", "between the parallel lines, on the same side of the transversal", "add to $180^\\circ$"],
              ],
              caption: "These rules work only when the two lines are parallel.",
            },
            {
              type: "text",
              text: "In practice you only need two numbers. Every angle in the picture is either the **acute** size or the **obtuse** size, and the two sizes add to $180^\\circ$. (If the transversal is perpendicular, all eight angles are $90^\\circ$.)",
            },
          ],
        },
      ],
    },
    {
      id: "triangles-polygons",
      title: "Triangles and polygons",
      blocks: [
        {
          type: "term",
          term: "Polygon",
          meaning: "A closed flat shape made only of straight segments, called its **sides**. The points where sides meet are **vertices**. The angles inside are **interior angles**.",
          example: "A triangle has 3 sides. A **quadrilateral** (any 4-sided polygon, such as a rectangle) has 4. A **pentagon** has 5, a **hexagon** 6 and an **octagon** 8. The name tells you the number of sides.",
        },
        {
          type: "term",
          term: "Triangle",
          meaning: "A polygon with exactly three sides and three interior angles.",
          example: "A slice of pizza is shaped like a triangle.",
        },
      ],
      subsections: [
        {
          id: "triangle-angle-sum",
          title: "The angles of a triangle add to 180 degrees",
          blocks: [
            {
              type: "text",
              text: "Take any triangle. Tear off its three corners and place them next to each other with the points touching. They always line up into a straight line, which is $180^\\circ$. That is true for every triangle, big or small.",
            },
            {
              type: "equation",
              name: "Triangle angle sum",
              latex: "m\\angle A+m\\angle B+m\\angle C=180^\\circ",
              inWords: "The three interior angles of a triangle add up to one hundred eighty degrees.",
              symbols: [
                { symbol: "A,B,C", meaning: "The three corners (vertices) of the triangle." },
                { symbol: "m\\angle A", meaning: "The measure of the interior angle at corner $A$, in degrees." },
              ],
              use: "Use it to find the third angle when you know two. Add the two known angles, then subtract from 180.",
              example: "A triangle has angles $50^\\circ$ and $60^\\circ$. The third is $180-(50+60)=180-110=70^\\circ$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Draw a line through one corner of the triangle, parallel to the opposite side. The alternate interior angles from the parallel-lines rule match two of the triangle's angles. Together with the third angle they fill the straight line, so the three add to $180^\\circ$.",
            },
          ],
        },
        {
          id: "triangle-types",
          title: "Types of triangles",
          blocks: [
            {
              type: "text",
              text: "You can name a triangle by its sides or by its angles. A tick mark on two sides means they have the same length.",
            },
            {
              type: "table",
              headers: ["Name", "Rule", "Notes"],
              rows: [
                ["**Equilateral**", "all 3 sides equal", "all 3 angles equal, each $180\\div3=60^\\circ$"],
                ["**Isosceles**", "at least 2 sides equal", "the angles opposite the equal sides are equal"],
                ["**Scalene**", "no sides equal", "no angles equal"],
                ["**Acute**", "all angles less than $90^\\circ$", "all three corners are narrow"],
                ["**Right**", "one angle exactly $90^\\circ$", "the side opposite it is the longest"],
                ["**Obtuse**", "one angle greater than $90^\\circ$", "the other two must be acute"],
              ],
              caption: "A triangle gets one name from its sides and one from its angles, such as \"right isosceles\".",
            },
          ],
        },
        {
          id: "polygon-angle-sum",
          title: "Polygons and the interior angle sum",
          blocks: [
            {
              type: "text",
              text: "Pick one corner of a polygon and draw a segment from it to every other corner it does not already touch. That cuts the polygon into triangles. A polygon with $n$ sides always splits into $n-2$ triangles, and each triangle adds $180^\\circ$. A square, for example, splits into $4-2=2$ triangles, so its angles add to $2\\cdot180=360^\\circ$.",
            },
            {
              type: "equation",
              name: "Interior angle sum of a polygon",
              latex: "S=(n-2)\\cdot180^\\circ",
              inWords: "The interior angles of a polygon add up to the number of sides minus two, times one hundred eighty degrees.",
              symbols: [
                { symbol: "S", meaning: "The sum of all interior angles, in degrees." },
                { symbol: "n", meaning: "The number of sides. It is a whole number, 3 or more." },
                { symbol: "n-2", meaning: "The number of triangles the polygon splits into." },
                { symbol: "180^\\circ", meaning: "The angle sum of one triangle." },
              ],
              use: "Use it for any simple polygon (one whose sides do not cross).",
              example: "A pentagon has $n=5$. $S=(5-2)\\cdot180=3\\cdot180=540^\\circ$.",
            },
            {
              type: "text",
              text: "A **regular** polygon has all sides equal and all angles equal. Then each angle is the sum divided by the number of angles.",
            },
            {
              type: "equation",
              name: "One angle of a regular polygon",
              latex: "\\text{each angle}=\\dfrac{(n-2)\\cdot180^\\circ}{n}",
              inWords: "Each angle of a regular polygon is the interior angle sum divided by the number of sides.",
              symbols: [
                { symbol: "n", meaning: "The number of sides, which is also the number of angles." },
                { symbol: "(n-2)\\cdot180^\\circ", meaning: "The interior angle sum from the previous equation." },
              ],
              use: "Use it only when every angle is equal (a regular polygon).",
              example: "A regular hexagon has $n=6$. Each angle is $\\dfrac{(6-2)\\cdot180}{6}=\\dfrac{720}{6}=120^\\circ$.",
            },
            {
              type: "table",
              headers: ["Polygon", "Sides $n$", "Angle sum $(n-2)\\cdot180^\\circ$", "Each angle if regular"],
              rows: [
                ["Triangle", "$3$", "$180^\\circ$", "$60^\\circ$"],
                ["Quadrilateral", "$4$", "$360^\\circ$", "$90^\\circ$"],
                ["Pentagon", "$5$", "$540^\\circ$", "$108^\\circ$"],
                ["Hexagon", "$6$", "$720^\\circ$", "$120^\\circ$"],
                ["Octagon", "$8$", "$1080^\\circ$", "$135^\\circ$"],
              ],
              caption: "Each time you add a side, the angle sum grows by $180^\\circ$.",
            },
          ],
        },
      ],
    },
    {
      id: "perimeter-area",
      title: "Perimeter and area",
      blocks: [
        {
          type: "term",
          term: "Perimeter",
          meaning: "The total distance around the outside of a flat shape. Add up the lengths of all the sides. It is measured in ordinary length units such as cm or ft.",
          example: "A rectangle 5 cm long and 3 cm wide has perimeter $5+3+5+3=16$ cm.",
        },
        {
          type: "term",
          term: "Area",
          meaning: "The amount of flat surface inside a shape. It is the number of **unit squares** (squares 1 unit on each side) that fit inside. It is measured in **square units** such as cm$^2$.",
          example: "A rectangle 5 cm by 3 cm holds $3$ rows of $5$ squares, so its area is $15$ cm$^2$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Perimeter is a length (cm). Area is a count of squares (cm$^2$). They answer different questions. A fence goes around the edge, so it needs perimeter. Grass seed covers the surface, so it needs area. Always write the right unit.",
        },
      ],
      subsections: [
        {
          id: "rectangle",
          title: "Rectangles and squares",
          blocks: [
            {
              type: "text",
              text: "A rectangle has two sides of length $l$ (length) and two of width $w$. Opposite sides are equal.",
            },
            {
              type: "equation",
              name: "Perimeter of a rectangle",
              latex: "P=2l+2w",
              inWords: "The perimeter is two times the length plus two times the width.",
              symbols: [
                { symbol: "P", meaning: "The perimeter, in length units." },
                { symbol: "l", meaning: "The length, the longer side." },
                { symbol: "w", meaning: "The width, the shorter side." },
                { symbol: "2l+2w", meaning: "Two lengths and two widths: all four sides." },
              ],
              use: "Use it for any rectangle. For a square with side $s$, $P=4s$.",
              example: "$l=8$ and $w=3$. $P=2(8)+2(3)=16+6=22$.",
            },
            {
              type: "equation",
              name: "Area of a rectangle",
              latex: "A=lw",
              inWords: "The area is the length times the width.",
              symbols: [
                { symbol: "A", meaning: "The area, in square units." },
                { symbol: "l", meaning: "The length." },
                { symbol: "w", meaning: "The width. Writing $lw$ side by side means $l$ times $w$." },
              ],
              use: "Use it for any rectangle. $w$ rows of $l$ unit squares is $l\\cdot w$ squares. For a square, $A=s^2$.",
              example: "$l=8$ and $w=3$. $A=8\\cdot3=24$ square units.",
            },
          ],
        },
        {
          id: "parallelogram",
          title: "Parallelograms",
          blocks: [
            {
              type: "term",
              term: "Parallelogram",
              meaning: "A four-sided shape whose opposite sides are parallel. A rectangle is a parallelogram, but a parallelogram can lean over.",
              example: "A rectangle pushed sideways, like a leaning stack of books.",
            },
            {
              type: "term",
              term: "Height",
              meaning: "The straight-line distance from one side (the **base**) to the opposite side, measured at a right angle to the base. It is **not** the slanted side.",
              example: "In a parallelogram with a slanted side of 6 and a base of 9, the height may be only 4.",
            },
            {
              type: "text",
              text: "Cut a triangle off the slanted end of a parallelogram and slide it to the other end. It turns into a rectangle with the same base and the same height. So the area is the same as that rectangle's.",
            },
            {
              type: "equation",
              name: "Area of a parallelogram",
              latex: "A=bh",
              inWords: "The area is the base times the height.",
              symbols: [
                { symbol: "A", meaning: "The area, in square units." },
                { symbol: "b", meaning: "The length of the base (any one side you choose)." },
                { symbol: "h", meaning: "The height: the perpendicular distance between that base and the opposite side." },
              ],
              use: "Use it with a base and its matching perpendicular height. Never use the slanted side as $h$.",
              example: "$b=9$ and $h=4$. $A=9\\cdot4=36$ square units.",
            },
          ],
        },
        {
          id: "triangle",
          title: "Triangles",
          blocks: [
            {
              type: "text",
              text: "Two copies of the same triangle fit together to make a parallelogram. So one triangle is half of a parallelogram with the same base and height.",
            },
            {
              type: "equation",
              name: "Area of a triangle",
              latex: "A=\\tfrac12bh",
              inWords: "The area is one half times the base times the height.",
              symbols: [
                { symbol: "A", meaning: "The area, in square units." },
                { symbol: "\\tfrac12", meaning: "One half. A triangle is half of the parallelogram built from two copies." },
                { symbol: "b", meaning: "The length of one side, chosen as the base." },
                { symbol: "h", meaning: "The perpendicular distance from the base to the opposite corner." },
              ],
              use: "Use it for any triangle. The height meets the base at a right angle. Do not use a slanted side unless the triangle is a right triangle and that side is a leg.",
              example: "$b=10$ and $h=7$. $A=\\tfrac12(10)(7)=\\tfrac12(70)=35$ square units.",
              formulaId: "u4.triangle-area",
            },
          ],
        },
        {
          id: "trapezoid",
          title: "Trapezoids",
          blocks: [
            {
              type: "term",
              term: "Trapezoid",
              meaning: "A four-sided shape with exactly one pair of parallel sides. The parallel sides are the **bases**, written $b_1$ and $b_2$ (read \"b sub 1\" and \"b sub 2\"). The small numbers are labels, not exponents.",
              example: "A trapezoid with a top of 8 and a bottom of 14.",
            },
            {
              type: "text",
              text: "Two copies of a trapezoid, one flipped upside down, fit together into a parallelogram. Its base is $b_1+b_2$ and its height is the trapezoid's height. One trapezoid is half of it.",
            },
            {
              type: "equation",
              name: "Area of a trapezoid",
              latex: "A=\\tfrac12(b_1+b_2)h",
              inWords: "The area is one half times the sum of the two bases, times the height.",
              symbols: [
                { symbol: "A", meaning: "The area, in square units." },
                { symbol: "b_1,\\ b_2", meaning: "The lengths of the two parallel sides. The subscripts $1$ and $2$ only tell them apart." },
                { symbol: "h", meaning: "The perpendicular distance between the two bases." },
                { symbol: "\\tfrac12(b_1+b_2)", meaning: "The average of the two bases." },
              ],
              use: "Use it for a trapezoid. Add the bases first, then multiply by the height, then halve.",
              example: "$b_1=8$, $b_2=14$, $h=5$. $A=\\tfrac12(8+14)(5)=\\tfrac12(22)(5)=\\tfrac12(110)=55$ square units.",
            },
            {
              type: "table",
              headers: ["Shape", "Perimeter", "Area", "Picture to remember"],
              rows: [
                ["Rectangle", "$2l+2w$", "$lw$", "rows of unit squares"],
                ["Parallelogram", "add the 4 sides", "$bh$", "slide a triangle to make a rectangle"],
                ["Triangle", "add the 3 sides", "$\\tfrac12bh$", "half of a parallelogram"],
                ["Trapezoid", "add the 4 sides", "$\\tfrac12(b_1+b_2)h$", "half of a parallelogram with base $b_1+b_2$"],
              ],
              caption: "The perimeter of any polygon is always the sum of its sides.",
            },
          ],
        },
      ],
    },
    {
      id: "circles",
      title: "Circles",
      blocks: [
        {
          type: "term",
          term: "Circle",
          meaning: "All the points in a plane that are the same distance from one point, the **center**.",
          example: "The rim of a coin.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "geometry",
              width: 300,
              height: 220,
              elements: [
                { kind: "circle", center: [150, 110], r: 80, tone: "accent" },
                { kind: "segment", from: [70, 110], to: [230, 110], tone: "warning" },
                { kind: "segment", from: [150, 110], to: [150, 30], tone: "success" },
                { kind: "point", at: [150, 110], label: "center", labelOffset: [0, 18] },
                { kind: "label", at: [138, 70], text: "r", size: "md" },
                { kind: "label", at: [190, 98], text: "d", size: "md" },
              ],
            },
            caption: "The green segment from the center to the circle is a radius, $r$. The orange segment across the circle through the center is a diameter, $d$.",
          },
        },
        {
          type: "term",
          term: "Radius",
          meaning: "The distance from the center to any point on the circle. The plural is **radii**.",
          example: "A circle with radius 5 cm.",
        },
        {
          type: "term",
          term: "Diameter",
          meaning: "The distance straight across the circle through the center. It is two radii end to end.",
          example: "A circle with radius 5 cm has diameter $2\\cdot5=10$ cm.",
        },
        {
          type: "term",
          term: "Circumference",
          meaning: "The distance around the circle. It is the perimeter of a circle.",
          example: "The length of string that fits around a can.",
        },
        {
          type: "equation",
          name: "Diameter and radius",
          latex: "d=2r\\qquad r=\\dfrac{d}{2}",
          inWords: "The diameter is twice the radius. The radius is half the diameter.",
          symbols: [
            { symbol: "d", meaning: "The diameter, in length units." },
            { symbol: "r", meaning: "The radius, in length units." },
          ],
          use: "Use it first in every circle problem. Check whether you were given $r$ or $d$.",
          example: "If $d=14$, then $r=\\dfrac{14}{2}=7$.",
        },
      ],
      subsections: [
        {
          id: "pi",
          title: "The number pi",
          blocks: [
            {
              type: "text",
              text: "Measure the distance around any circle (its circumference) and the distance across it (its diameter), then divide. For every circle, small or huge, the answer is the same number, a little more than 3. That number is called **pi**.",
            },
            {
              type: "term",
              term: "Pi ($\\pi$)",
              meaning: "The Greek letter $\\pi$ (read \"pie\") stands for the number you get from circumference divided by diameter. Its value is $3.14159\\ldots$, and the digits never end or repeat. We use $3.14$ as an approximation when we need a decimal.",
              example: "A wheel with diameter 10 has circumference $10\\pi\\approx31.42$.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "An answer such as $10\\pi$ is **exact**. A decimal such as $31.42$ is **rounded**. Leave $\\pi$ in the answer when the problem asks for an exact answer or says \"in terms of $\\pi$\". Use the calculator's $\\pi$ key to get a decimal, and round only at the end.",
            },
          ],
        },
        {
          id: "circumference-area",
          title: "Circumference and area",
          blocks: [
            {
              type: "equation",
              name: "Circumference of a circle",
              latex: "C=2\\pi r=\\pi d",
              inWords: "The circumference is two times pi times the radius, which is the same as pi times the diameter.",
              symbols: [
                { symbol: "C", meaning: "The circumference, in length units." },
                { symbol: "\\pi", meaning: "Pi, about $3.14159$." },
                { symbol: "r", meaning: "The radius." },
                { symbol: "d", meaning: "The diameter, $d=2r$." },
              ],
              use: "Use it for the distance around a circle. To find $r$ from $C$, divide: $r=\\dfrac{C}{2\\pi}$.",
              example: "$r=5$. $C=2\\pi(5)=10\\pi\\approx31.42$. Check with $d=10$: $\\pi\\cdot10=10\\pi$.",
              formulaId: "u4.circle-circumference",
            },
            {
              type: "text",
              text: "For the area, imagine cutting the circle into thin pie slices and laying them side by side, point up and point down. They form nearly a rectangle. Its height is the radius $r$. Its width is half the circumference, $\\pi r$. Area is width times height, so $\\pi r\\cdot r=\\pi r^2$.",
            },
            {
              type: "equation",
              name: "Area of a circle",
              latex: "A=\\pi r^2",
              inWords: "The area is pi times the radius squared.",
              symbols: [
                { symbol: "A", meaning: "The area, in square units." },
                { symbol: "\\pi", meaning: "Pi, about $3.14159$." },
                { symbol: "r^2", meaning: "The radius squared, $r\\cdot r$. Square the radius first, then multiply by $\\pi$." },
              ],
              use: "Use it for the space inside a circle. If you have the diameter, halve it to get $r$ first.",
              example: "$r=5$. $A=\\pi(5)^2=\\pi(25)=25\\pi\\approx78.54$ square units.",
              formulaId: "u4.circle-area",
            },
            {
              type: "callout",
              tone: "warning",
              text: "The two circle formulas look alike and are often swapped by mistake. $C=2\\pi r$ has $r$ to the first power and gives a length. $A=\\pi r^2$ has $r$ squared and gives square units. Also, $\\pi r^2$ means $\\pi\\cdot r\\cdot r$, not $(\\pi r)^2$.",
            },
          ],
        },
      ],
    },
    {
      id: "volume",
      title: "Volume",
      blocks: [
        {
          type: "term",
          term: "Volume",
          meaning: "The amount of space inside a solid. It is the number of **unit cubes** (cubes 1 unit on each edge) that fill it. It is measured in **cubic units** such as cm$^3$.",
          example: "A box that holds 24 unit cubes has volume 24 cubic units.",
        },
        {
          type: "text",
          text: "A **rectangular box** (also called a rectangular prism) has a length $l$, a width $w$ and a height $h$. Picture filling it with unit cubes, layer by layer. One flat layer on the bottom holds $l\\cdot w$ cubes, which equals the area of the base. The box has $h$ layers.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "solid",
              solid: "rect-prism",
              labels: { l: "8 cm", w: "5 cm", h: "3 cm" },
            },
            caption: "One bottom layer holds $8\\cdot5=40$ cubes. There are 3 layers, so $40\\cdot3=120$ cubes fill the box.",
          },
        },
        {
          type: "equation",
          name: "Volume of a rectangular box",
          latex: "V=lwh",
          inWords: "The volume is the length times the width times the height.",
          symbols: [
            { symbol: "V", meaning: "The volume, in cubic units." },
            { symbol: "l", meaning: "The length of the box." },
            { symbol: "w", meaning: "The width of the box." },
            { symbol: "h", meaning: "The height of the box." },
          ],
          use: "Use it for any box. All three lengths must be in the same unit first. To find a missing edge, divide the volume by the other two, for example $h=\\dfrac{V}{lw}$.",
          example: "$l=8$, $w=5$, $h=3$. $V=8\\cdot5\\cdot3=40\\cdot3=120$ cubic cm.",
          formulaId: "u4.rect-prism-volume",
        },
        {
          type: "equation",
          name: "Volume of a cube",
          latex: "V=s^3",
          inWords: "The volume of a cube is the edge length cubed.",
          symbols: [
            { symbol: "V", meaning: "The volume, in cubic units." },
            { symbol: "s", meaning: "The length of one edge. All edges of a cube are equal." },
            { symbol: "s^3", meaning: "$s\\cdot s\\cdot s$, since $l=w=h=s$." },
          ],
          use: "Use it for a cube, which is a box where $l$, $w$ and $h$ are all equal.",
          example: "$s=4$. $V=4^3=4\\cdot4\\cdot4=64$ cubic units.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Length, area and volume use different units. One edge of a cube is $2$ cm. One face has area $2^2=4$ cm$^2$. The cube has volume $2^3=8$ cm$^3$. Doubling every edge of a shape multiplies its volume by $2^3=8$, not by 2.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: find a missing angle",
          problem: "Two lines cross. One of the four angles is $65^\\circ$. Find the other three.",
          steps: [
            { text: "The angle opposite the $65^\\circ$ angle is a vertical angle, so it is equal.", math: "65^\\circ" },
            { text: "The other two angles each sit on a straight line with the $65^\\circ$ angle, so they are supplementary. Subtract from 180.", math: "180-65=115" },
            { text: "The last two angles are also vertical to each other, so both are $115^\\circ$. Check that all four add to a full turn.", math: "65+115+65+115=360" },
          ],
          answer: "The angles are $65^\\circ$, $115^\\circ$, $65^\\circ$ and $115^\\circ$.",
        },
        {
          type: "example",
          title: "Medium: angles with a letter in them",
          problem: "A triangle has angles $(2x+5)^\\circ$, $(3x-10)^\\circ$ and $(x+35)^\\circ$. Find $x$ and the three angles.",
          steps: [
            { text: "The three angles of a triangle add to 180, so write that as an equation.", math: "(2x+5)+(3x-10)+(x+35)=180" },
            { text: "Combine the $x$ terms: $2x+3x+x=6x$. Combine the plain numbers: $5-10+35=30$.", math: "6x+30=180" },
            { text: "Subtract 30 from both sides to get the $x$ term alone.", math: "6x=150" },
            { text: "Divide both sides by 6.", math: "x=25" },
            { text: "Put $x=25$ back into each angle.", math: "2(25)+5=55,\\quad 3(25)-10=65,\\quad 25+35=60" },
            { text: "Check: the angles should add to 180.", math: "55+65+60=180" },
          ],
          answer: "$x=25$ and the angles are $55^\\circ$, $65^\\circ$ and $60^\\circ$.",
        },
        {
          type: "example",
          title: "Medium: a polygon and a trapezoid",
          problem: "(a) What is each angle of a regular octagon? (b) A trapezoid has bases 8 cm and 14 cm and height 5 cm. Find its area.",
          steps: [
            { text: "(a) An octagon has $n=8$ sides. Find the number of triangles it splits into: $8-2=6$.", math: "n-2=6" },
            { text: "Multiply by 180 to get the angle sum.", math: "S=6\\cdot180=1080" },
            { text: "A regular octagon has 8 equal angles, so divide the sum by 8.", math: "\\dfrac{1080}{8}=135" },
            { text: "(b) Add the bases first: $8+14=22$.", math: "b_1+b_2=22" },
            { text: "Multiply by the height, then take half.", math: "A=\\tfrac12(22)(5)=\\tfrac12(110)=55" },
          ],
          answer: "(a) Each angle is $135^\\circ$. (b) The area is $55$ cm$^2$.",
        },
        {
          type: "example",
          title: "Hard: a lawn with a flower bed",
          problem: "A rectangular lawn is 20 m by 12 m. A circular flower bed with diameter 6 m is cut out of it. Find the area of grass left, to two decimal places.",
          steps: [
            { text: "Find the area of the whole rectangle with $A=lw$.", math: "20\\cdot12=240" },
            { text: "The circle is given by its diameter. Halve it to get the radius, because the circle formula needs $r$.", math: "r=\\dfrac{6}{2}=3" },
            { text: "Find the circle's area with $A=\\pi r^2$. Square the radius first: $3^2=9$.", math: "A=\\pi(3)^2=9\\pi\\approx28.27" },
            { text: "The grass is what is left, so subtract the flower bed from the lawn. Use the unrounded value $9\\pi\\approx28.2743$ and round at the end.", math: "240-9\\pi\\approx240-28.2743=211.7257" },
          ],
          answer: "About $211.73$ m$^2$ of grass. The exact answer is $240-9\\pi$ m$^2$.",
        },
        {
          type: "example",
          title: "Hard: work backward from a volume",
          problem: "A box has volume $120$ cm$^3$, length 6 cm and width 4 cm. Find its height. Then find the circumference and area of a circle with diameter 10 cm.",
          steps: [
            { text: "Start from $V=lwh$ and put in the numbers.", math: "120=6\\cdot4\\cdot h" },
            { text: "Multiply $6\\cdot4=24$.", math: "120=24h" },
            { text: "Divide both sides by 24 to undo the multiplication.", math: "h=\\dfrac{120}{24}=5" },
            { text: "For the circle, the diameter is 10, so the radius is $10\\div2=5$.", math: "r=5" },
            { text: "Use $C=\\pi d$ for the circumference.", math: "C=\\pi(10)=10\\pi\\approx31.42" },
            { text: "Use $A=\\pi r^2$ for the area. $5^2=25$.", math: "A=\\pi(25)=25\\pi\\approx78.54" },
          ],
          answer: "The height is $5$ cm. The circle has $C=10\\pi\\approx31.42$ cm and $A=25\\pi\\approx78.54$ cm$^2$.",
        },
        {
          type: "try",
          prompt: "Two angles are supplementary. One is $(2x+10)^\\circ$ and the other is $(3x-20)^\\circ$. Find $x$ and both angles.",
          hint: "Supplementary means the sum is 180. Write the equation, then solve it.",
          answer: "$(2x+10)+(3x-20)=180$, so $5x-10=180$, $5x=190$, $x=38$. The angles are $2(38)+10=86^\\circ$ and $3(38)-20=94^\\circ$. Check: $86+94=180$.",
        },
        {
          type: "try",
          prompt: "Find the sum of the interior angles of a decagon (10 sides), and the size of each angle of a regular decagon.",
          hint: "Use $(n-2)\\cdot180$ with $n=10$, then divide by 10.",
          answer: "$(10-2)\\cdot180=8\\cdot180=1440^\\circ$. Each angle is $1440\\div10=144^\\circ$.",
        },
        {
          type: "try",
          prompt: "A triangle has base 12 cm and height 9 cm. A circle has radius 3 cm. Find the area of the triangle, and the circumference of the circle in terms of $\\pi$.",
          hint: "Triangle: half of base times height. Circle: $C=2\\pi r$.",
          answer: "Triangle: $\\tfrac12(12)(9)=\\tfrac12(108)=54$ cm$^2$. Circle: $C=2\\pi(3)=6\\pi$ cm.",
        },
        {
          type: "try",
          prompt: "A cube has edge 5 cm. Find its volume. Then a second cube has edges twice as long. Find its volume and compare.",
          hint: "Use $V=s^3$. The second edge is $10$ cm.",
          answer: "First cube: $5^3=125$ cm$^3$. Second cube: $10^3=1000$ cm$^3$. $1000\\div125=8$, so the volume is 8 times bigger.",
        },
        {
          type: "try",
          prompt: "Two parallel lines are cut by a transversal. One angle is $48^\\circ$. What are the other seven angles?",
          hint: "Every angle is either $48^\\circ$ or its supplement.",
          answer: "Counting the given one, four angles are $48^\\circ$. The other four are $180-48=132^\\circ$.",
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
            ["Mixing up complementary and supplementary", "Complementary adds to $90^\\circ$ and supplementary to $180^\\circ$. A memory aid: C comes before S, and 90 comes before 180.", "Complement of $30^\\circ$ is $60^\\circ$. Supplement of $30^\\circ$ is $150^\\circ$."],
            ["Using the slanted side as the height", "The height must be at a right angle to the base.", "Use the perpendicular distance in $A=bh$ and $A=\\tfrac12bh$."],
            ["Forgetting the $\\tfrac12$ for a triangle", "$bh$ is the area of the whole parallelogram, twice the triangle.", "$A=\\tfrac12bh$"],
            ["Using the diameter as the radius", "$C=2\\pi r$ and $A=\\pi r^2$ need the radius.", "Halve the diameter first: $r=\\dfrac d2$."],
            ["$A=\\pi r^2$ as $(\\pi r)^2$ or $2\\pi r$", "Only $r$ is squared. $2\\pi r$ is the circumference.", "$r=3$: $A=9\\pi$, not $9\\pi^2$ or $6\\pi$."],
            ["Mixing units: area in cm instead of cm$^2$", "Area and volume count squares and cubes.", "Write cm$^2$ for area and cm$^3$ for volume."],
            ["Applying parallel-line rules to lines that are not parallel", "The equal-angle rules need parallel lines.", "Check that the figure says the lines are parallel."],
            ["Angle sum $(n-2)180$ forgotten as $n\\cdot180$", "Splitting a polygon makes $n-2$ triangles, not $n$.", "Hexagon: $4\\cdot180=720$, not $6\\cdot180=1080$."],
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
            "**Unit 4, circles and solids:** you will write the equation of a circle using its radius, and use circle area as the base area for cylinders and cones. Volume of a box is the idea behind the volume formulas for every prism.",
            "**Unit 2, polynomials:** box edges may be algebra expressions, such as $x+1$, so $V=lwh$ becomes a multiplication of expressions.",
            "**Unit 5, circles and triangles:** you will use the triangle sum, the polygon sum, parallel lines, and circle angle rules, along with the angles of quadrilaterals ($360^\\circ$).",
            "**Unit 7, trigonometry:** angles measured in degrees turn into a different unit called radians, and the circumference $2\\pi r$ is the reason a full turn is $2\\pi$ radians.",
            "**Next note, right triangles:** right angles and triangles lead straight to the Pythagorean theorem and sine, cosine and tangent.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Point, line, segment, ray", "A point is a position. A line never ends. A segment has two endpoints. A ray has one endpoint and never ends the other way.", "segment $AB$ of length 5 cm"],
      ["Congruent and similar", "Congruent means same shape and size. Similar means same shape; lengths scale by $k$, areas by $k^2$, volumes by $k^3$.", "$2\\times3$ and $4\\times6$ rectangles: $k=2$"],
      ["Angle types", "Acute $<90^\\circ$, right $=90^\\circ$, obtuse between $90^\\circ$ and $180^\\circ$, straight $=180^\\circ$.", "$125^\\circ$ is obtuse"],
      ["Angle pairs", "Complementary add to $90^\\circ$. Supplementary add to $180^\\circ$. Vertical angles are equal.", "supplement of $125^\\circ$ is $55^\\circ$"],
      ["Parallel lines and a transversal", "Corresponding and alternate interior angles are equal. Co-interior angles add to $180^\\circ$.", "$48^\\circ$ and $132^\\circ$"],
      ["Triangles", "Angles add to $180^\\circ$. Equilateral, isosceles, scalene by sides. Acute, right, obtuse by angles.", "$50+60+70=180$"],
      ["Polygon angle sum", "$S=(n-2)\\cdot180^\\circ$. Each angle of a regular polygon is $S\\div n$.", "hexagon: $720^\\circ$, each $120^\\circ$"],
      ["Perimeter and area", "Perimeter: add the sides. Rectangle $A=lw$. Parallelogram $A=bh$. Triangle $A=\\tfrac12bh$. Trapezoid $A=\\tfrac12(b_1+b_2)h$.", "$b_1=8,b_2=14,h=5$: $A=55$"],
      ["Circles", "$d=2r$. $C=2\\pi r=\\pi d$. $A=\\pi r^2$. Use the radius, and keep $\\pi$ for exact answers.", "$r=5$: $C=10\\pi$, $A=25\\pi$"],
      ["Volume", "Box $V=lwh$. Cube $V=s^3$. Measured in cubic units.", "$8\\cdot5\\cdot3=120$ cm$^3$"],
    ],
    caption: "Length uses units, area uses square units, and volume uses cubic units.",
  },
};
