import type { TopicNotes } from "@/lib/content/notes-types";
import { centroidPieces, obtuseOrtho, triangleCenter } from "@/content/lessons/u5/diagrams";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u5-d1-points-of-concurrency",
  unitId: "u5",
  title: "Points of Concurrency",
  subtitle: "The four special points that every triangle hides, and the lines that find them.",
  bigIdea: r`A triangle has four famous **centers**. Each one is the place where three lines of the same kind cross at a single point. The four centers are the circumcenter, the incenter, the centroid and the orthocenter, and each has its own job: being equally far from the corners, being equally far from the sides, balancing the triangle, and meeting the three heights. Tests ask you to match each center to its lines, say where it sits, and use its special property to find missing lengths and angles.`,
  before: ["f-geometry-basics", "f-coordinate-plane", "f-solving-equations"],
  videos: [
    {
      youtubeId: "EZ4rHobpDOA",
      title: "Incenter, Circumcenter, Orthocenter & Centroid of a Triangle - Geometry",
      seconds: 1077,
      why: r`All four triangle centers in one video: the incenter, circumcenter, orthocenter and centroid. It covers the whole page, so watch it after **The four centers at a glance**.`,
    },
    {
      youtubeId: "SyzkgBjXtIs",
      title: "Altitudes, Medians, Midpoints, Angle & Perpendicular Bisectors",
      seconds: 618,
      why: r`A shorter video on the four kinds of line a triangle center is built from: altitudes, medians, angle bisectors and perpendicular bisectors. It goes with **The four kinds of line**.`,
    },
    {
      youtubeId: "oJyTKVcE4iM",
      title: "Altitude of a Triangle - Finding The Orthocenter",
      seconds: 675,
      why: r`How to find the altitude of a triangle and the orthocenter where the altitudes meet. It goes with **Orthocenter: where the three heights cross** and the grid example in **Finding centers on a coordinate grid**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a point of concurrency is and why you care",
      blocks: [
        {
          type: "text",
          text: r`A **triangle** is a flat shape with three straight sides and three corners. Many questions in geometry ask for a special point inside, on or near a triangle: the best spot to build a fire station so that it is equally far from three towns, the spot to put a pin so a cardboard triangle balances, or the center of the biggest circle that fits inside. The four triangle centers answer those questions.`,
        },
        {
          type: "term",
          term: "Vertex (plural: vertices)",
          meaning: r`A corner of a shape. A triangle has three vertices. In these notes they are named $A$, $B$ and $C$.`,
        },
        {
          type: "term",
          term: "Side",
          meaning: r`A straight edge of a shape. The side between corners $B$ and $C$ is written $\overline{BC}$ (a bar over the two letters).`,
        },
        {
          type: "term",
          term: "Segment, ray and angle",
          meaning: r`A **segment** is a straight piece with two end points, and it has a length. A **ray** starts at one point and goes on forever in one direction. An **angle** is the opening between two rays that start at the same corner. You measure an angle in **degrees**, written $^\circ$.`,
        },
        {
          type: "term",
          term: "Equally far (equidistant)",
          meaning: r`Having the same distance. If a point is equally far from $A$, $B$ and $C$, then the three lengths from the point to those corners are the same number.`,
        },
        {
          type: "term",
          term: "Concurrent lines",
          meaning: r`Three or more lines that all pass through the same point. Mr. Gloade also says "concurrent point" for that shared point.`,
          example: r`Picture three roads that all meet in the middle of a town square. Those roads are concurrent.`,
        },
        {
          type: "term",
          term: "Point of concurrency",
          meaning: r`The one point where concurrent lines meet.`,
        },
        {
          type: "text",
          text: r`Three random lines usually do **not** meet at one point. They cross each other in three different places and make a small triangle. What is surprising is that for the special lines in this lesson, the three lines **always** meet at exactly one point, for every triangle. That is a fact about triangles you will use, not something you have to prove.`,
        },
      ],
    },
    {
      id: "four-lines",
      title: "The four kinds of line",
      blocks: [
        {
          type: "text",
          text: r`Each center is made from a different kind of line. Learn the four lines first and the centers become easy to keep apart. You will need three small ideas: what a **midpoint** is, what **perpendicular** means, and what it means to **bisect**.`,
        },
        {
          type: "term",
          term: "Midpoint",
          meaning: r`The point exactly halfway along a segment. It splits the segment into two pieces of equal length.`,
          example: r`The midpoint of a segment $10$ units long is $5$ units from each end.`,
        },
        {
          type: "term",
          term: "Perpendicular",
          meaning: r`Meeting at a **right angle**, which is a square corner of $90^\circ$ (ninety degrees). A small square drawn in the corner of a diagram marks a right angle.`,
        },
        {
          type: "term",
          term: "Bisect",
          meaning: r`To cut into two **equal** parts. A **bisector** is the line or ray that does the cutting.`,
        },
        {
          type: "term",
          term: "Distance from a point to a line",
          meaning: r`The length of the **shortest** path from the point to the line. That shortest path always meets the line at a right angle, so the distance to a side is always measured **perpendicular** to it.`,
        },
      ],
      subsections: [
        {
          id: "the-four-definitions",
          title: "The four lines defined",
          blocks: [
            {
              type: "term",
              term: "Perpendicular bisector (of a side)",
              meaning: r`A line that cuts a side in half **and** meets it at a right angle. It goes through the midpoint of the side. It does not have to pass through a vertex.`,
            },
            {
              type: "term",
              term: "Angle bisector",
              meaning: r`A ray that starts at a vertex and splits that angle into two equal angles.`,
              example: r`If an angle measures $60^\circ$, its bisector makes two angles of $30^\circ$.`,
            },
            {
              type: "term",
              term: "Median",
              meaning: r`A segment from a vertex to the **midpoint** of the opposite side. The opposite side is the one that does not touch that vertex.`,
            },
            {
              type: "term",
              term: "Altitude",
              meaning: r`A segment from a vertex that meets the line holding the opposite side at a **right angle**. It is the height of the triangle measured from that vertex. In some triangles it falls outside the triangle, and then you must extend the opposite side with a dashed line to meet it.`,
            },
            {
              type: "table",
              headers: ["Line", "Starts at", "Cuts or meets", "Key feature"],
              rows: [
                ["**Perpendicular bisector**", "The middle of a side", "That side, at $90^\\circ$", "Halves the side and is square to it"],
                ["**Angle bisector**", "A vertex", "Splits the angle", "Two equal angles"],
                ["**Median**", "A vertex", "Ends at the midpoint of the opposite side", "Halves the opposite side (not the angle)"],
                ["**Altitude**", "A vertex", "Meets the opposite side's line at $90^\\circ$", "Square to the opposite side (not necessarily halving it)"],
              ],
              caption: r`Four lines, four different jobs. A median is not an altitude: a median goes to the middle, an altitude goes straight down at a right angle.`,
            },
            {
              type: "try",
              prompt: r`A segment goes from vertex $A$ to the midpoint of side $\overline{BC}$. Is it a median, an altitude, an angle bisector or a perpendicular bisector?`,
              hint: r`What does it end at: the middle of the opposite side, or a right-angle meeting?`,
              answer: r`A **median**, because it joins a vertex to the midpoint of the opposite side.`,
            },
          ],
        },
      ],
    },
    {
      id: "at-a-glance",
      title: "The four centers at a glance",
      blocks: [
        {
          type: "text",
          text: r`Here is the whole lesson in one picture and one table. Drag the corners of the triangle in the picture and watch the four centers move. Pay attention to which ones can leave the triangle.`,
        },
        {
          type: "visual",
          visual: {
            kind: "triangle-concurrency",
            props: { center: "all" },
            caption: r`Drag the vertices and watch each center move. Notice which centers can end up outside the triangle.`,
          },
        },
        {
          type: "table",
          headers: ["Center", "Made from", "Special feature", "Purpose"],
          rows: [
            ["**Circumcenter**", "Perpendicular bisectors", "Equally far from the 3 vertices", "Center of the circle through all 3 corners"],
            ["**Incenter**", "Angle bisectors", "Equally far from the 3 sides", "Center of the biggest circle that fits inside"],
            ["**Centroid**", "Medians", "Cuts each median so the long piece is **twice** the short piece (a $2:1$ ratio, explained in the Centroid section)", "Balance point (center of gravity)"],
            ["**Orthocenter**", "Altitudes", "None", "Where the three heights cross"],
          ],
          caption: r`Mr. Gloade's notes use four rows for each center: Definition (special feature), How it is created, Location, and Purpose. Mr. Gloade writes the second name as "In-Center".`,
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Memory hooks. **Circum** means "around": the circle goes around the triangle. **In** means inside: the incenter's circle sits inside. A **median** is the middle line, so it goes to the midpoint. **Ortho** means right (square), like the right angle of an altitude.`,
        },
      ],
    },
    {
      id: "circumcenter",
      title: "Circumcenter: equally far from the corners",
      blocks: [
        {
          type: "text",
          text: r`Start with the picture. The circumcenter $O$ is where the three perpendicular bisectors cross. Because of that, it is the same distance from $A$, $B$ and $C$. So you can draw a circle with center $O$ that passes through all three corners.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: triangleCenter("circumcenter", r`The circumcenter O is the center of the circle through A, B and C. The dashed segments are parts of the perpendicular bisectors.`),
            caption: r`Circumcenter: the circle goes through all three vertices.`,
          },
        },
        {
          type: "term",
          term: "Circumcenter",
          meaning: r`The point where the three perpendicular bisectors of the sides meet. It is equally far from the three vertices.`,
        },
        {
          type: "term",
          term: "Circumscribed circle (circumcircle)",
          meaning: r`The circle that passes through all three vertices of the triangle. Its center is the circumcenter and its radius is the **circumradius**, written $R$. A **radius** is the distance from a circle's center to any point on the circle.`,
        },
        {
          type: "equation",
          name: "Circumcenter is equidistant from the vertices",
          latex: r`OA = OB = OC = R`,
          inWords: r`The distance from O to A, the distance from O to B and the distance from O to C are all the same number, and that number is R.`,
          symbols: [
            { symbol: "O", meaning: r`the circumcenter, where the perpendicular bisectors meet.` },
            { symbol: "A,\\ B,\\ C", meaning: r`the three vertices (corners) of the triangle.` },
            { symbol: "OA", meaning: r`the length of the segment from $O$ to $A$. Two letters side by side mean a length.` },
            { symbol: "R", meaning: r`the circumradius: the common distance, which is also the radius of the circle through the three vertices.` },
            { symbol: "=", meaning: r`"has the same value as". A chain $OA = OB = OC$ means all three are equal.` },
          ],
          use: r`Use it when a problem says $O$ is the circumcenter, or marks the segments from a point to the three vertices as equal. Set two of the lengths equal to each other and solve. It does **not** apply to the centroid or the orthocenter.`,
          example: r`If $OA = 12$, then $OB = 12$ and $OC = 12$ too, and the circle through the corners has radius $R = 12$.`,
          formulaId: "u5.circumcenter-equidistant",
        },
        {
          type: "callout",
          tone: "why",
          text: r`**Why does a perpendicular bisector give equal distances?** Take a side and its perpendicular bisector. Pick any point $P$ on that bisector. Fold the page along the bisector. The two halves of the side land on each other (they are equal) and the right angle stays square, so the left half of the picture matches the right half exactly. That makes $P$ the same distance from both ends of the side. The circumcenter lies on **two** bisectors, so it is equally far from $A$ and $B$ **and** from $B$ and $C$. Therefore $OA = OB = OC$.`,
        },
      ],
      subsections: [
        {
          id: "circumcenter-location",
          title: "Where the circumcenter lands",
          blocks: [
            {
              type: "list",
              items: [
                r`**Acute triangle** (all three angles smaller than $90^\circ$): the circumcenter is **inside**.`,
                r`**Right triangle** (one angle exactly $90^\circ$): the circumcenter is **on** the triangle, at the **midpoint of the hypotenuse**. The hypotenuse is the longest side, the one across from the right angle.`,
                r`**Obtuse triangle** (one angle bigger than $90^\circ$): the circumcenter is **outside**.`,
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: r`**Why the midpoint of the hypotenuse for a right triangle?** Put two copies of a right triangle together to make a rectangle. The hypotenuse becomes a diagonal. The two diagonals of a rectangle are equal and cut each other in half, so their meeting point is the same distance from all four corners. That meeting point is the midpoint of the hypotenuse, so it is equally far from the triangle's three corners.`,
            },
            {
              type: "equation",
              name: "Circumradius of a right triangle",
              latex: r`R = \frac{c}{2}`,
              inWords: r`The circumradius equals the hypotenuse divided by two.`,
              symbols: [
                { symbol: "R", meaning: r`the circumradius, the radius of the circle through the three vertices.` },
                { symbol: "c", meaning: r`the length of the hypotenuse, the side across from the right angle.` },
                { symbol: "2", meaning: r`the circumcenter is at the midpoint of the hypotenuse, so it is half of $c$ from each end of it.` },
              ],
              use: r`Use only for a **right** triangle. If the legs are $6$ and $8$, first find the hypotenuse with the Pythagorean theorem then halve it. The Pythagorean theorem says: in a right triangle, (leg)$^2$ + (other leg)$^2$ = (hypotenuse)$^2$.`,
              example: r`Legs $6$ and $8$: $c = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$. Then $R = \dfrac{10}{2} = 5$.`,
            },
          ],
        },
      ],
    },
    {
      id: "incenter",
      title: "Incenter: equally far from the sides",
      blocks: [
        {
          type: "text",
          text: r`The incenter $I$ is where the three angle bisectors cross. Every point on an angle bisector is the same distance from the two sides of that angle. The incenter sits on all three bisectors, so it is the same distance from all **three sides**.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: triangleCenter("incenter", r`The incenter I. The three short segments from I to the sides are perpendicular and equal in length. They are the radius of the circle inside.`),
            caption: r`Incenter: the biggest circle that fits inside touches all three sides.`,
          },
        },
        {
          type: "term",
          term: "Incenter",
          meaning: r`The point where the three angle bisectors meet. It is equally far from the three sides. It is always **inside** the triangle, whatever the shape.`,
        },
        {
          type: "term",
          term: "Inscribed circle (incircle)",
          meaning: r`The largest circle that fits inside the triangle and touches all three sides. Its center is the incenter and its radius is the **inradius**. Say a circle is **inscribed in** a triangle.`,
        },
        {
          type: "equation",
          name: "Incenter is equidistant from the sides",
          latex: r`d(I,\overline{AB}) = d(I,\overline{BC}) = d(I,\overline{CA}) = r`,
          inWords: r`The distance from I to side AB, the distance from I to side BC and the distance from I to side CA are all the same number, and that number is r.`,
          symbols: [
            { symbol: "I", meaning: r`the incenter, where the angle bisectors meet.` },
            { symbol: "d(I,\\overline{AB})", meaning: r`function-style notation for a distance: $d$ of ($I$, side $AB$) means "the distance from point $I$ to side $AB$". It is measured at a right angle to the side.` },
            { symbol: "\\overline{AB}", meaning: r`the side with end points $A$ and $B$. The bar over the letters means the segment itself.` },
            { symbol: "r", meaning: r`the inradius: the common distance, which is also the radius of the inscribed circle. Here $r$ is a radius, not an interest rate.` },
          ],
          use: r`Use it when a problem marks three perpendicular segments from a point to the sides as equal, or says $I$ is the incenter. Set two of the distances equal and solve.`,
          example: r`If the distance from $I$ to side $AB$ is $4$, then the distance to $BC$ is $4$ and the distance to $CA$ is $4$. The inscribed circle has radius $r = 4$.`,
          formulaId: "u5.incenter-equidistant",
        },
        {
          type: "equation",
          name: "Angle bisector splits an angle in two equal halves",
          latex: r`m\angle BAD = m\angle DAC = \tfrac{1}{2}\,m\angle BAC`,
          inWords: r`If ray AD bisects angle BAC, each of the two smaller angles measures half of the whole angle, and the whole angle is twice a half.`,
          symbols: [
            { symbol: "m\\angle BAC", meaning: r`the measure (size, in degrees) of the angle with vertex $A$ and sides toward $B$ and $C$. The middle letter is always the vertex.` },
            { symbol: "D", meaning: r`a point on the bisector ray, so ray $AD$ is the angle bisector.` },
            { symbol: "\\tfrac{1}{2}", meaning: r`one half. Each part is half of the whole.` },
          ],
          use: r`Use it whenever a problem gives the whole angle and a half with expressions in $x$. Write whole $= 2\times$ half and solve.`,
          example: r`If $m\angle BAC = 80^\circ$, each half is $\tfrac{1}{2}(80) = 40^\circ$. If a half is $25^\circ$, the whole is $2(25) = 50^\circ$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Distances to a side are measured **at a right angle**. A slanted segment from $I$ to a side is longer than the true distance. Also, the incenter is the meeting point of the **angle** bisectors, not the perpendicular bisectors. That is the circumcenter.`,
        },
      ],
    },
    {
      id: "centroid",
      title: "Centroid: the 2 to 1 balance point",
      blocks: [
        {
          type: "text",
          text: r`The centroid $G$ is where the three medians cross. Imagine cutting the triangle out of cardboard. If you put a pin under the centroid, the triangle balances flat. That is why the centroid is also called the **center of gravity** (the balance point of a shape).`,
        },
        {
          type: "term",
          term: "Centroid",
          meaning: r`The point where the three medians meet. It is the balance point of the triangle and the **average position** of its three vertices. It is always **inside** the triangle.`,
        },
        {
          type: "term",
          term: "Ratio",
          meaning: r`A comparison of two numbers by division. A $2:1$ ratio (read "two to one") means the first quantity is twice the second.`,
          example: r`If one piece is $8$ and the other is $4$, the ratio is $8:4$, which is $2:1$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: centroidPieces(),
            caption: r`AD is a median because D is the midpoint of BC. G cuts AD into 2x (the long piece at the vertex) and x (the short piece at the midpoint).`,
          },
        },
        {
          type: "text",
          text: r`The centroid does not cut a median in half. It cuts it in a $2:1$ ratio, and the **longer piece always touches the vertex**. This works on all three medians of every triangle.`,
        },
        {
          type: "equation",
          name: "Centroid 2:1 ratio",
          latex: r`AG = \tfrac{2}{3}\,AD,\qquad GD = \tfrac{1}{3}\,AD,\qquad AG = 2\,GD`,
          inWords: r`The long piece AG is two thirds of the whole median AD. The short piece GD is one third of the median. The long piece is twice the short piece.`,
          symbols: [
            { symbol: "G", meaning: r`the centroid, where the three medians meet.` },
            { symbol: "AD", meaning: r`a median: the segment from vertex $A$ to $D$, the midpoint of the opposite side. The whole length of that median.` },
            { symbol: "AG", meaning: r`the long piece, from the vertex $A$ to the centroid $G$.` },
            { symbol: "GD", meaning: r`the short piece, from the centroid $G$ to the midpoint $D$.` },
            { symbol: "\\tfrac{2}{3},\\ \\tfrac{1}{3}", meaning: r`fractions of the whole median. Two thirds plus one third make the whole, because $\tfrac{2}{3} + \tfrac{1}{3} = 1$.` },
          ],
          use: r`Use it whenever a problem gives one part of a median and asks for another part. Label the short piece $x$ and the long piece $2x$. The whole median is $x + 2x = 3x$.`,
          example: r`If the whole median is $AD = 27$: $AG = \tfrac{2}{3}(27) = \dfrac{54}{3} = 18$ and $GD = \tfrac{1}{3}(27) = 9$. Check: $18 + 9 = 27$ and $18 = 2 \times 9$.`,
          formulaId: "u5.centroid-ratio",
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Write $2x$ next to the **vertex** and $x$ next to the **midpoint** before you do anything else. If you put $2x$ at the midpoint, your whole answer comes out backwards.`,
        },
      ],
      subsections: [
        {
          id: "centroid-grid",
          title: "The centroid on a coordinate grid",
          blocks: [
            {
              type: "text",
              text: r`On a **coordinate grid** (a flat grid where each point is named by two numbers $(x, y)$: how far across, then how far up), the centroid is the **average** of the three vertices. You average the $x$-numbers and the $y$-numbers separately. To average, you add the numbers and divide by how many there are. This is a supplemental method: Mr. Gloade's notes say only "average position", but it is how you find the centroid from coordinates.`,
            },
            {
              type: "equation",
              name: "Centroid coordinates",
              latex: r`G = \left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3}\right)`,
              inWords: r`The centroid's x-coordinate is the sum of the three x-coordinates divided by 3. Its y-coordinate is the sum of the three y-coordinates divided by 3.`,
              symbols: [
                { symbol: "G", meaning: r`the centroid.` },
                { symbol: "(x, y)", meaning: r`a point written as an ordered pair: $x$ is how far across and $y$ is how far up.` },
                { symbol: "x_1,\\ x_2,\\ x_3", meaning: r`the $x$-coordinates of vertices 1, 2 and 3. The small numbers are labels (called subscripts), not powers.` },
                { symbol: "y_1,\\ y_2,\\ y_3", meaning: r`the $y$-coordinates of the same three vertices.` },
                { symbol: "3", meaning: r`the number of vertices. You divide by 3 because you are averaging three numbers.` },
              ],
              use: r`Use it for any triangle drawn or described with coordinates. Add all three $x$ values and divide by $3$, then do the same with $y$. Do not divide by $2$ (that would be a midpoint, which has only two points).`,
              example: r`Vertices $(1, 2)$, $(7, 4)$ and $(4, 9)$: $x = \dfrac{1 + 7 + 4}{3} = \dfrac{12}{3} = 4$ and $y = \dfrac{2 + 4 + 9}{3} = \dfrac{15}{3} = 5$. So $G = (4, 5)$.`,
              formulaId: "u5.centroid-coordinates",
            },
            {
              type: "text",
              text: r`See the $2:1$ rule on a grid. Take $A(0, 0)$, $B(6, 0)$ and $C(0, 6)$. The centroid is $G = \left(\tfrac{0 + 6 + 0}{3}, \tfrac{0 + 0 + 6}{3}\right) = (2, 2)$. The midpoint of $\overline{BC}$ is $D(3, 3)$. Going from $A(0, 0)$ to $G(2, 2)$ moves $2$ across and $2$ up. Going from $G(2, 2)$ to $D(3, 3)$ moves $1$ across and $1$ up. The first move is exactly twice the second, so $AG : GD = 2 : 1$.`,
            },
          ],
        },
      ],
    },
    {
      id: "orthocenter",
      title: "Orthocenter: where the three heights cross",
      blocks: [
        {
          type: "text",
          text: r`The orthocenter $H$ is where the three **altitudes** cross. An altitude is a height: from a vertex, you go straight to the opposite side at a right angle.`,
        },
        {
          type: "term",
          term: "Orthocenter",
          meaning: r`The point where the three altitudes meet. Unlike the other three centers, it has **no** equal-distance property. That is why Mr. Gloade writes "None" in its Definition row.`,
        },
        {
          type: "text",
          text: r`For an acute triangle, the three altitudes all fall inside and cross inside. For a right triangle, two of the altitudes are the two legs themselves, because each leg is already at a right angle to the other. They meet at the right-angle vertex. For an obtuse triangle, you must extend the sides with dashed lines and draw the altitudes down to those extensions. The altitudes then meet **outside** the triangle.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: obtuseOrtho(),
            caption: r`An obtuse triangle. The altitudes go to the extended sides (dashed) and meet outside at H.`,
          },
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Do not draw all the altitudes inside an obtuse triangle. An altitude must be at a right angle to the **line** that holds the opposite side, and in an obtuse triangle that line has to be extended. Do not confuse an altitude with a median either: an altitude does not have to land on the midpoint.`,
        },
      ],
    },
    {
      id: "location",
      title: "Inside, on or outside? Comparing the four centers",
      blocks: [
        {
          type: "text",
          text: r`Where a center lands depends on the triangle's shape. This table is a favorite test question. Read each row as a rule you can reason out yourself, as you did in the sections above.`,
        },
        {
          type: "table",
          headers: ["Center", "Acute triangle", "Right triangle", "Obtuse triangle"],
          rows: [
            ["**Circumcenter**", "Inside", "On: midpoint of the hypotenuse", "Outside"],
            ["**Incenter**", "Inside", "Inside", "Inside"],
            ["**Centroid**", "Inside", "Inside", "Inside"],
            ["**Orthocenter**", "Inside", "On: the right-angle vertex", "Outside"],
          ],
          caption: r`Only the incenter and the centroid are always inside.`,
        },
        {
          type: "table",
          headers: ["Question", "Circumcenter", "Incenter", "Centroid", "Orthocenter"],
          rows: [
            ["Lines it is made from", "Perpendicular bisectors", "Angle bisectors", "Medians", "Altitudes"],
            ["Equal distances?", "To the 3 vertices", "To the 3 sides", "No (but a 2:1 split)", "None"],
            ["Circle?", "Circle through the corners", "Circle inside, touching the sides", "No circle", "No circle"],
            ["Always inside?", "No", "Yes", "Yes", "No"],
          ],
        },
        {
          type: "text",
          text: r`A bonus fact (not on Mr. Gloade's notes, but true for every triangle): the circumcenter, the centroid and the orthocenter always lie on **one straight line**, called the **Euler line** (say "OY-ler"). The centroid sits between the other two and is twice as far from the orthocenter as from the circumcenter. You can see this in the grid example below.`,
        },
        {
          type: "try",
          prompt: r`A triangle has one angle of $110^\circ$. Which two centers lie outside it? Which two always lie inside?`,
          hint: r`A $110^\circ$ angle is bigger than $90^\circ$, so the triangle is obtuse. Use the location table.`,
          answer: r`The triangle is obtuse. The **circumcenter** and **orthocenter** lie outside. The **incenter** and **centroid** are always inside.`,
        },
      ],
    },
    {
      id: "method",
      title: "Method and worked examples",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            r`Name the center from the clue: perpendicular bisectors, angle bisectors, medians or altitudes. Look for tick marks (equal lengths) and small squares (right angles).`,
            r`Write the property that goes with it: equal distances to vertices, equal distances to sides, the $2:1$ split, or nothing.`,
            r`Turn the property into an equation using the expressions in the problem.`,
            r`Solve the equation for $x$.`,
            r`Substitute $x$ back into the expressions and answer **the exact thing asked** (a piece, a whole median, an angle, a radius).`,
          ],
        },
        {
          type: "example",
          title: "Easy: a median in two pieces",
          problem: r`The medians of $\triangle ABC$ meet at $G$. Median $AD$ has total length $36$. Find $AG$ and $GD$.`,
          steps: [
            { text: r`$G$ is the centroid, so it cuts the median into a short piece $x$ (at the midpoint $D$) and a long piece $2x$ (at the vertex $A$). Together they are the whole median.`, math: r`x + 2x = 36` },
            { text: r`Combine the like terms on the left: $x + 2x = 3x$.`, math: r`3x = 36` },
            { text: r`Divide both sides by $3$ to find $x$, the short piece $GD$.`, math: r`x = \dfrac{36}{3} = 12` },
            { text: r`The long piece is $2x$.`, math: r`AG = 2(12) = 24` },
            { text: r`Check: the pieces add to the whole and the long piece is twice the short.`, math: r`24 + 12 = 36,\quad 24 = 2(12)` },
          ],
          answer: r`$AG = 24$ and $GD = 12$.`,
        },
        {
          type: "example",
          title: "Medium: centroid with algebra",
          problem: r`The centroid $G$ lies on median $BE$ of $\triangle ABC$. $BG = 7x - 3$ and $GE = 3x + 1$. Find $BE$.`,
          steps: [
            { text: r`$BG$ touches the vertex $B$, so it is the **long** piece. It equals twice the short piece $GE$.`, math: r`7x - 3 = 2(3x + 1)` },
            { text: r`Distribute the $2$ to both terms inside the parentheses.`, math: r`7x - 3 = 6x + 2` },
            { text: r`Subtract $6x$ from both sides to collect the $x$ terms on the left.`, math: r`x - 3 = 2` },
            { text: r`Add $3$ to both sides to isolate $x$.`, math: r`x = 5` },
            { text: r`Substitute $x = 5$ into each piece.`, math: r`BG = 7(5) - 3 = 32,\qquad GE = 3(5) + 1 = 16` },
            { text: r`The question asks for the whole median, not $x$. Add the pieces. Check: $32 = 2(16)$.`, math: r`BE = 32 + 16 = 48` },
          ],
          answer: r`$BE = 48$.`,
        },
        {
          type: "try",
          prompt: r`The medians of a triangle meet at $G$. Median $PQ$ has length $45$ and $P$ is a vertex. Find $PG$ and $GQ$.`,
          hint: r`The whole median is $3x$. Find $x$ first, then double it for the vertex piece.`,
          answer: r`$3x = 45$, so $x = 15$. The vertex piece is $PG = 2(15) = 30$ and $GQ = 15$.`,
        },
        {
          type: "example",
          title: "Medium: circumcenter and equal distances",
          problem: r`$O$ is the circumcenter of $\triangle ABC$. $OA = 3x + 5$ and $OB = 5x - 7$. Find the radius of the circle through $A$, $B$ and $C$.`,
          steps: [
            { text: r`The circumcenter is equally far from all three vertices, so $OA$ and $OB$ are equal.`, math: r`3x + 5 = 5x - 7` },
            { text: r`Subtract $3x$ from both sides to collect the $x$ terms on the right.`, math: r`5 = 2x - 7` },
            { text: r`Add $7$ to both sides.`, math: r`12 = 2x` },
            { text: r`Divide by $2$.`, math: r`x = 6` },
            { text: r`Substitute into both expressions. They must agree, which is a check on your work.`, math: r`OA = 3(6) + 5 = 23,\qquad OB = 5(6) - 7 = 23` },
            { text: r`The radius of the circumscribed circle is the common distance $R$.`, math: r`R = 23` },
          ],
          answer: r`The radius is $23$ (so $OC = 23$ as well).`,
        },
        {
          type: "example",
          title: "Medium: incenter and a bisected angle",
          problem: r`$I$ is the incenter of $\triangle ABC$, so ray $AI$ bisects $\angle A$. The whole angle is $m\angle A = (8x - 6)^\circ$ and each half is $(3x + 4)^\circ$. Find $m\angle A$.`,
          steps: [
            { text: r`A bisector splits the angle into two equal halves, so the whole angle is twice one half.`, math: r`8x - 6 = 2(3x + 4)` },
            { text: r`Distribute the $2$.`, math: r`8x - 6 = 6x + 8` },
            { text: r`Subtract $6x$ from both sides.`, math: r`2x - 6 = 8` },
            { text: r`Add $6$ to both sides, then divide by $2$.`, math: r`2x = 14 \;\Rightarrow\; x = 7` },
            { text: r`Find the whole angle and check it against the half.`, math: r`m\angle A = 8(7) - 6 = 50^\circ,\qquad \text{half} = 3(7) + 4 = 25^\circ,\qquad 2(25) = 50` },
          ],
          answer: r`$m\angle A = 50^\circ$.`,
        },
        {
          type: "try",
          prompt: r`$I$ is the incenter. The distance from $I$ to side $AB$ is $2x + 3$ and the distance from $I$ to side $BC$ is $4x - 9$. Find the radius of the inscribed circle.`,
          hint: r`The incenter is equally far from the sides, so set the two expressions equal.`,
          answer: r`$2x + 3 = 4x - 9$ gives $12 = 2x$, so $x = 6$. The distance is $2(6) + 3 = 15$, and $4(6) - 9 = 15$ agrees. The radius is $15$.`,
        },
        {
          type: "try",
          prompt: r`$O$ is the circumcenter, $OA = 5x - 4$ and $OC = 2x + 11$. Find $x$ and $OA$.`,
          hint: r`$OA = OC$.`,
          answer: r`$5x - 4 = 2x + 11$ gives $3x = 15$, so $x = 5$. Then $OA = 5(5) - 4 = 21$, and $OC = 2(5) + 11 = 21$.`,
        },
      ],
      subsections: [
        {
          id: "grid-centers",
          title: "Finding centers on a coordinate grid",
          blocks: [
            {
              type: "text",
              text: r`Two more formulas help when the triangle is drawn on a grid. Both are from earlier algebra and geometry. The **midpoint formula** finds the middle of a segment, and the **distance formula** finds the length of a segment.`,
            },
            {
              type: "equation",
              name: "Midpoint formula",
              latex: r`M = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2}\right)`,
              inWords: r`The midpoint's x-coordinate is the average of the two x-coordinates, and its y-coordinate is the average of the two y-coordinates.`,
              symbols: [
                { symbol: "M", meaning: r`the midpoint of the segment.` },
                { symbol: "(x_1, y_1)", meaning: r`the coordinates of one end of the segment. The small $1$ is a label (subscript), not a power.` },
                { symbol: "(x_2, y_2)", meaning: r`the coordinates of the other end.` },
                { symbol: "2", meaning: r`you divide by $2$ because you average two numbers.` },
              ],
              use: r`Use it to find where a median ends, or the circumcenter of a right triangle (the midpoint of the hypotenuse).`,
              example: r`Ends $(12, 0)$ and $(0, 5)$: $x = \dfrac{12 + 0}{2} = 6$ and $y = \dfrac{0 + 5}{2} = 2.5$. So $M = (6, 2.5)$.`,
            },
            {
              type: "equation",
              name: "Distance formula",
              latex: r`d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`,
              inWords: r`The distance is the square root of the sum of the squared horizontal difference and the squared vertical difference.`,
              symbols: [
                { symbol: "d", meaning: r`the distance (length) between the two points.` },
                { symbol: "x_2 - x_1", meaning: r`how far apart the points are across (horizontally).` },
                { symbol: "y_2 - y_1", meaning: r`how far apart the points are up and down (vertically).` },
                { symbol: "(\\ )^2", meaning: r`squared: multiply the number by itself. Squaring makes a negative difference positive.` },
                { symbol: "\\sqrt{\\ }", meaning: r`the square root: the positive number that multiplies by itself to give what is under the sign.` },
              ],
              use: r`Use it to find a circumradius on a grid: the distance from the circumcenter to any vertex.`,
              example: r`From $(6, 2.5)$ to $(0, 0)$: $d = \sqrt{(0 - 6)^2 + (0 - 2.5)^2} = \sqrt{36 + 6.25} = \sqrt{42.25} = 6.5$.`,
            },
            {
              type: "example",
              title: "Hard: all four centers of a right triangle on a grid",
              problem: r`A triangle has vertices $P(0, 0)$, $Q(12, 0)$ and $R(0, 5)$. Find its circumcenter, circumradius, orthocenter and centroid.`,
              steps: [
                { text: r`The leg $\overline{PQ}$ lies along the $x$-axis and the leg $\overline{PR}$ along the $y$-axis, so the angle at $P$ is a right angle. The hypotenuse is $\overline{QR}$.`, math: r`\text{right angle at } P(0, 0)` },
                { text: r`For a right triangle the circumcenter is the midpoint of the hypotenuse. Use the midpoint formula on $Q(12, 0)$ and $R(0, 5)$.`, math: r`O = \left(\dfrac{12 + 0}{2},\ \dfrac{0 + 5}{2}\right) = (6,\ 2.5)` },
                { text: r`The circumradius is the distance from $O$ to any vertex. Use the distance formula to $P(0, 0)$.`, math: r`R = \sqrt{(6 - 0)^2 + (2.5 - 0)^2} = \sqrt{36 + 6.25} = \sqrt{42.25} = 6.5` },
                { text: r`Check with $R = c/2$. The hypotenuse is $\sqrt{12^2 + 5^2} = \sqrt{169} = 13$, and half of $13$ is $6.5$.`, math: r`\dfrac{13}{2} = 6.5` },
                { text: r`In a right triangle, the altitudes from $Q$ and $R$ are the legs themselves, and they cross at the right-angle vertex.`, math: r`H = (0,\ 0)` },
                { text: r`The centroid is the average of the vertices. Add the $x$ values and divide by $3$, then the $y$ values.`, math: r`G = \left(\dfrac{0 + 12 + 0}{3},\ \dfrac{0 + 0 + 5}{3}\right) = \left(4,\ \dfrac{5}{3}\right)` },
                { text: r`Optional Euler-line check. Going from $H(0, 0)$ to $G\left(4, \tfrac{5}{3}\right)$ moves $4$ across and $\tfrac{5}{3}$ up. Going from $G$ to $O(6, 2.5)$ moves $2$ across and $\tfrac{5}{6}$ up. The first move is exactly twice the second, so $H$, $G$, $O$ are on one line and $HG = 2\cdot GO$.`, math: r`4 = 2(2),\qquad \tfrac{5}{3} = 2\left(\tfrac{5}{6}\right)` },
              ],
              answer: r`Circumcenter $(6, 2.5)$ with circumradius $6.5$; orthocenter $(0, 0)$; centroid $\left(4, \tfrac{5}{3}\right)$.`,
            },
            {
              type: "try",
              prompt: r`Find the centroid of the triangle with vertices $(2, 1)$, $(8, 3)$ and $(5, 11)$.`,
              hint: r`Add the three $x$ values and divide by $3$. Do the same for $y$.`,
              answer: r`$x = \dfrac{2 + 8 + 5}{3} = \dfrac{15}{3} = 5$ and $y = \dfrac{1 + 3 + 11}{3} = \dfrac{15}{3} = 5$. So $G = (5, 5)$.`,
            },
            {
              type: "try",
              prompt: r`A right triangle has legs $9$ and $12$. What is the radius of the circle through its three vertices?`,
              hint: r`Find the hypotenuse first, then use $R = c/2$.`,
              answer: r`$c = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15$. Then $R = \dfrac{15}{2} = 7.5$.`,
            },
          ],
        },
        {
          id: "drawing-centers",
          title: "Drawing each center by hand",
          blocks: [
            {
              type: "text",
              text: r`Some questions ask you to draw (construct) a center. Draw **two** of the three lines. They cross at the center, so the third line is not needed (it would pass through the same point).`,
            },
            {
              type: "list",
              items: [
                r`**Circumcenter:** find the midpoint of two sides. At each midpoint draw a line at a right angle to that side. Where the two lines cross is the circumcenter.`,
                r`**Incenter:** at two vertices, draw a ray that cuts the angle into two equal angles. Where the two rays cross is the incenter.`,
                r`**Centroid:** find the midpoint of two sides. Draw a segment from the opposite vertex to each midpoint. Where they cross is the centroid.`,
                r`**Orthocenter:** from two vertices, draw a line at a right angle to the opposite side (extend the side with a dashed line if needed). Where they cross is the orthocenter.`,
              ],
            },
          ],
        },
        {
          id: "word-problems",
          title: "Choosing the right center in a word problem",
          blocks: [
            {
              type: "example",
              title: "Easy to medium: which center answers the question?",
              problem: r`(a) Three friends live at the three corners of a triangle-shaped park and want to meet at a spot that is the same walking distance from each. (b) A designer wants the largest circular fountain that fits inside a triangular garden. (c) An engineer wants the balance point of a triangular wing. Name the center for each.`,
              steps: [
                { text: r`(a) "Same distance from each of three corners" is the property of equal distance to the **vertices**. That is the circumcenter.`, math: r`\text{(a) circumcenter}` },
                { text: r`(b) "Largest circle that fits inside" touches all three **sides**. Its center is equally far from the sides. That is the incenter.`, math: r`\text{(b) incenter}` },
                { text: r`(c) "Balance point" and "center of gravity" mean the centroid.`, math: r`\text{(c) centroid}` },
              ],
              answer: r`(a) circumcenter, (b) incenter, (c) centroid. The orthocenter has no real-world purpose of this kind; it is just where the altitudes cross.`,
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
            ["Matching the wrong lines to a center", "Each center comes from a different kind of line, and the names do not hint which.", "Memorize: perpendicular bisectors give **circum**center, angle bisectors give **in**center, medians give **centroid**, altitudes give **ortho**center."],
            ["Saying the circumcenter is always inside", "It is on the hypotenuse for a right triangle and outside for an obtuse triangle.", "Sketch the shape first and use the location table."],
            ["Putting the long piece at the midpoint", "The centroid is closer to the midpoint, so the vertex piece is the longer one.", "Write $2x$ at the vertex and $x$ at the midpoint before the equation."],
            ["Answering $x$ instead of the whole median", "$x$ is only the short piece.", "Re-read the question and finish with $x + 2x$ or $3x$."],
            ["Drawing every altitude inside an obtuse triangle", "An altitude is at a right angle to the **line** holding the opposite side, which may be an extension.", "Extend the side with a dashed line, then drop the perpendicular."],
            ["Giving the centroid or orthocenter an equal-distance property", "Only the circumcenter (to vertices) and incenter (to sides) are equally far from anything.", "Ask: equal to vertices or equal to sides?"],
            ["Splitting the median in half", "A $1:1$ split would put the centroid at the midpoint, which it is not.", "The split is always $2:1$."],
            ["Averaging by $2$ for the centroid on a grid", "Three vertices means dividing by $3$.", "Count the points you add, then divide by that count."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`The wording on some worksheets mixes "inscribe" and "about". A circle is **inscribed in** a triangle (incenter) and **circumscribed about** a triangle (circumcenter). Also, one worksheet describes the orthocenter's purpose as "finding the shortest distance from a triangle to the opposite side". Do not copy that. The orthocenter is simply where the three altitudes meet. Each altitude's length is the distance from a vertex to the opposite side, but the orthocenter itself has no equal-distance property.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on Mr. Gloade's tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            r`**Identify the center** from a marked diagram. Look for tick marks (equal lengths), small squares (right angles) and arcs (equal angles). Different colors mark perpendicular bisectors and angle bisectors.`,
            r`**State properties and locations:** which center is equally far from the vertices or the sides, and whether it is inside, on or outside an acute, right or obtuse triangle.`,
            r`**Centroid lengths:** label $x$ and $2x$, then solve $x + 2x = $ the whole median. Values in practice are often between $8$ and $18$.`,
            r`**Circumcenter and incenter equations:** set two equal distances (or an angle and twice its half) equal, solve, then substitute.`,
            r`**Word problems:** equal walking distance to three places is the circumcenter, and the center of gravity of an aircraft is the centroid.`,
            r`**Coordinate-grid centers:** the circumcenter and orthocenter of a right triangle need no algebra, and the centroid is the average of the vertices.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Before solving, draw a small sketch and label it. Most lost points on this topic come from putting a piece in the wrong place, not from the algebra.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Center", "Made from", "Key fact or formula", "Where it lies", "Use it for"],
    rows: [
      ["**Circumcenter**", "Perpendicular bisectors of the sides", "$OA = OB = OC = R$", "Acute: inside. Right: midpoint of hypotenuse. Obtuse: outside.", "The circle through all 3 vertices; equal distance to 3 corners"],
      ["**Incenter**", "Angle bisectors", "Equal distance to the 3 sides; whole angle $= 2\\times$ half", "Always inside", "The largest circle that fits inside"],
      ["**Centroid**", "Medians (vertex to midpoint)", "$AG = 2\\,GD$, $AG = \\tfrac{2}{3}AD$; $G = \\left(\\tfrac{x_1+x_2+x_3}{3}, \\tfrac{y_1+y_2+y_3}{3}\\right)$", "Always inside", "Balance point; missing median lengths"],
      ["**Orthocenter**", "Altitudes (vertex to opposite side at $90^\\circ$)", "No equal-distance property", "Acute: inside. Right: the right-angle vertex. Obtuse: outside.", "Where the three heights cross"],
      ["Right-triangle shortcuts", "Hypotenuse $c$", "$R = \\tfrac{c}{2}$; circumcenter is the hypotenuse midpoint; orthocenter is the right-angle vertex", "On the triangle", "Quick grid answers"],
      ["Grid tools", "Coordinates", "Midpoint: average of two points. Distance: $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$", "Anywhere", "Finding median ends and circumradius"],
    ],
    caption: r`Everything on this page in one table. Only the incenter and centroid are always inside the triangle.`,
  },
  practice: [
    "u5.concurrency-identify.match",
    "u5.concurrency-identify.facts",
    "u5.concurrency-properties.centroid",
    "u5.concurrency-properties.centroid-coords",
    "u5.concurrency-properties.equidistant",
  ],
};
