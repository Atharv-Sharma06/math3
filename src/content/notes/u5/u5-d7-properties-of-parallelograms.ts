import type { TopicNotes } from "@/lib/content/notes-types";
import { parallelogram, table } from "@/content/lessons/u5/diagrams";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u5-d7-properties-of-parallelograms",
  unitId: "u5",
  title: "Properties of Parallelograms",
  subtitle: "Four facts that turn a four-sided shape into equations you can solve.",
  bigIdea: r`A **parallelogram** is a four-sided shape with two pairs of parallel sides. That one fact forces four others: opposite sides are equal, opposite angles are equal, neighbouring angles add to $180^\circ$, and the two diagonals cut each other in half. Each fact lets you write an equation, solve it, and find a missing side, angle or diagonal piece.`,
  before: ["f-variables-expressions", "f-solving-equations", "f-geometry-basics", "u5-d6-classifying-quadrilaterals"],
  videos: [
    {
      youtubeId: "t42sLuns4Qs",
      title: "Parallelograms - Geometry",
      seconds: 1387,
      why: r`A full lesson on parallelograms in geometry. Watch it with **The four properties, one at a time** and **Method: from a property to an answer**.`,
    },
    {
      youtubeId: "WxqNG1E_pi8",
      title: "Quadrilaterals - Trapezoids, Parallelograms, Rectangles, Squares, and Rhombuses!",
      seconds: 662,
      why: r`A shorter tour of the quadrilateral family, including the special parallelograms. Goes with **Special parallelograms add extra rules**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a parallelogram is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Geometry problems often hand you a shape with some sides or angles written as expressions like $3x+7$ and ask for a number. You cannot guess that number. You need a rule that says two parts of the shape are equal, so you can write an equation. Parallelograms come with four such rules. Learning them gives you a repeatable way to solve every problem in this topic.`,
        },
        {
          type: "term",
          term: "Quadrilateral",
          meaning: r`A flat shape with exactly four straight sides and four corners.`,
          example: r`A square, a rectangle and a kite are all quadrilaterals.`,
        },
        {
          type: "term",
          term: "Parallel lines",
          meaning: r`Two lines in the same flat surface that never meet, however far you extend them. They stay the same distance apart, like the two rails of a train track. In a picture they are marked with matching arrowheads.`,
        },
        {
          type: "term",
          term: "Parallelogram",
          meaning: r`A quadrilateral with **two pairs of parallel sides**. This is the definition. Everything else on this page is a consequence of it.`,
          example: r`In $ABCD$, side $AB$ is parallel to side $DC$, and side $AD$ is parallel to side $BC$.`,
        },
      ],
      subsections: [
        {
          id: "words",
          title: "The words you need",
          blocks: [
            {
              type: "term",
              term: "Vertex (plural: vertices)",
              meaning: r`A corner of the shape. Vertices are named with capital letters, such as $A$, $B$, $C$, $D$. You name the shape by going around it in order, so $ABCD$ means $A$ then $B$ then $C$ then $D$ then back to $A$.`,
            },
            {
              type: "term",
              term: "Angle and degree",
              meaning: r`An angle measures how much a corner opens. It is measured in **degrees**, written with a small circle: $90^\circ$ is a square corner and $180^\circ$ is a straight line. $\angle A$ means "the angle at corner $A$", and $m\angle A$ means "the measure of angle $A$", which is a number.`,
            },
            {
              type: "term",
              term: "Congruent ($\cong$)",
              meaning: r`Having exactly the same size and shape. For two segments it means the same length. For two angles it means the same measure. In a picture, matching tick marks on two sides, or matching arcs on two angles, show they are congruent.`,
              example: r`$AB\cong CD$ says segments $AB$ and $CD$ have the same length, so you may write $AB=CD$.`,
            },
            {
              type: "term",
              term: "Opposite sides and opposite angles",
              meaning: r`Parts that are across from each other and do **not** touch. In $ABCD$ the opposite sides are $AB$ and $CD$, and also $BC$ and $DA$. The opposite angles are $\angle A$ with $\angle C$, and $\angle B$ with $\angle D$.`,
            },
            {
              type: "term",
              term: "Consecutive angles (neighbouring angles)",
              meaning: r`Two angles that share a side. In $ABCD$, $\angle A$ and $\angle B$ share side $AB$, so they are consecutive. So are $\angle B$ and $\angle C$, $\angle C$ and $\angle D$, and $\angle D$ and $\angle A$. Each angle has two neighbours and one opposite.`,
            },
            {
              type: "term",
              term: "Supplementary",
              meaning: r`Two angles whose measures add to $180^\circ$.`,
              example: r`$145^\circ$ and $35^\circ$ are supplementary because $145+35=180$.`,
            },
            {
              type: "term",
              term: "Diagonal",
              meaning: r`A segment that joins two opposite vertices. A quadrilateral has two diagonals. In $ABCD$ they are $AC$ and $BD$.`,
            },
            {
              type: "term",
              term: "Midpoint and bisect",
              meaning: r`The **midpoint** of a segment is the point exactly halfway along it. To **bisect** something is to cut it into two equal parts. Two segments that "bisect each other" cross at a point that is the midpoint of both.`,
            },
          ],
        },
      ],
    },
    {
      id: "picture",
      title: "The picture first",
      blocks: [
        {
          type: "text",
          text: r`Look at the figure before reading the rules. Vertices go around in order $A$, $B$, $C$, $D$. The dashed segments are the diagonals, and they cross at a point called $E$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: parallelogram({ caption: r`Parallelogram $ABCD$. The diagonals $AC$ and $BD$ cross at $E$.` }),
            caption: r`Parallelogram $ABCD$. The diagonals $AC$ and $BD$ cross at $E$.`,
          },
        },
        {
          type: "text",
          text: r`Now drag the corners of the interactive figure. Watch which measurements always stay equal as the shape changes.`,
        },
        {
          type: "visual",
          visual: {
            kind: "parallelogram-properties",
            caption: r`Drag the vertices. The opposite sides stay equal, the opposite angles stay equal, and the diagonals always meet at each other's midpoint.`,
          },
        },
        {
          type: "table",
          headers: ["Part of $ABCD$", "Opposite (across)", "Next to it (neighbour)"],
          rows: [
            [r`Side $AB$`, r`Side $CD$`, r`Sides $BC$ and $DA$`],
            [r`Side $BC$`, r`Side $DA$`, r`Sides $AB$ and $CD$`],
            [r`Angle $\angle A$`, r`$\angle C$`, r`$\angle B$ and $\angle D$`],
            [r`Angle $\angle B$`, r`$\angle D$`, r`$\angle A$ and $\angle C$`],
          ],
          caption: r`Opposite parts are equal. Neighbouring angles add to $180^\circ$.`,
        },
      ],
    },
    {
      id: "four-properties",
      title: "The four properties, one at a time",
      blocks: [
        {
          type: "text",
          text: r`Each rule below is true for **every** parallelogram, whatever its size or slant. Each one becomes an equation you can solve.`,
        },
      ],
      subsections: [
        {
          id: "opposite",
          title: "Property 1 and 2: opposite sides and opposite angles are congruent",
          blocks: [
            {
              type: "list",
              items: [
                r`**Opposite sides are congruent:** $AB=CD$ and $BC=DA$.`,
                r`**Opposite angles are congruent:** $\angle A\cong\angle C$ and $\angle B\cong\angle D$.`,
              ],
            },
            {
              type: "equation",
              name: "Opposite sides and opposite angles of a parallelogram",
              latex: r`AB = CD,\quad BC = DA;\qquad \angle A \cong \angle C,\quad \angle B \cong \angle D`,
              inWords: r`Side A B equals side C D, side B C equals side D A. Angle A is congruent to angle C, and angle B is congruent to angle D.`,
              symbols: [
                { symbol: r`ABCD`, meaning: r`the parallelogram, with its vertices named in order around the shape.` },
                { symbol: r`AB`, meaning: r`the length of the side from corner $A$ to corner $B$. Two letters side by side name a segment or its length.` },
                { symbol: r`=`, meaning: r`"has the same length as". You use it for lengths.` },
                { symbol: r`\angle A`, meaning: r`the angle at corner $A$. The symbol $\angle$ means "angle".` },
                { symbol: r`\cong`, meaning: r`"is congruent to": same size and shape. For angles it means the same measure in degrees.` },
                { symbol: r`;`, meaning: r`a break between the side rules and the angle rules.` },
              ],
              use: r`When two **opposite** sides (or opposite angles) are written as expressions, set them equal, solve for the variable, then put the value back into the part the question asks for. Needs $ABCD$ to be a parallelogram.`,
              example: r`If $AB=25$ then $CD=25$. If $m\angle A=65^\circ$ then $m\angle C=65^\circ$.`,
              formulaId: "u5.parallelogram-opposite",
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why are opposite sides equal? Draw the diagonal $BD$. It cuts the parallelogram into two triangles. Because the sides are parallel, the angles at the diagonal match, and the diagonal is shared by both triangles. The two triangles turn out to be identical copies (one is the other turned half a turn), so their matching sides and angles are equal. You will write this out as a proof in the next lesson.`,
            },
          ],
        },
        {
          id: "consecutive",
          title: "Property 3: consecutive angles are supplementary",
          blocks: [
            {
              type: "text",
              text: r`Angles that share a side add to $180^\circ$. Note the difference: opposite angles are **equal**, neighbouring angles **add to 180**.`,
            },
            {
              type: "equation",
              name: "Consecutive angles of a parallelogram",
              latex: r`m\angle A + m\angle B = 180^\circ`,
              inWords: r`The measure of angle A plus the measure of angle B equals 180 degrees.`,
              symbols: [
                { symbol: r`m\angle A`, meaning: r`the measure of angle $A$ in degrees. The small $m$ means "measure of", so this is a number.` },
                { symbol: r`m\angle B`, meaning: r`the measure of angle $B$, a neighbour of angle $A$ (they share side $AB$).` },
                { symbol: r`+`, meaning: r`add the two measures.` },
                { symbol: r`180^\circ`, meaning: r`a straight angle. The small circle means degrees.` },
              ],
              use: r`Use for any two consecutive angles of a parallelogram: $A$ and $B$, $B$ and $C$, $C$ and $D$, or $D$ and $A$. Needs a parallelogram.`,
              example: r`If $m\angle A=145^\circ$, then $m\angle B=180-145=35^\circ$ (the pair $145^\circ$ and $35^\circ$ is a common textbook case).`,
              formulaId: "u5.parallelogram-consecutive",
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why do neighbours add to $180^\circ$? Sides $AD$ and $BC$ are parallel, and side $AB$ crosses both of them. A line that crosses two parallel lines is a **transversal**. The two angles on the same side of the transversal and between the parallel lines are called **same-side interior angles**, and for parallel lines they always add to $180^\circ$. $\angle A$ and $\angle B$ are exactly that pair.`,
            },
          ],
        },
        {
          id: "diagonals",
          title: "Property 4: the diagonals bisect each other",
          blocks: [
            {
              type: "text",
              text: r`The diagonals $AC$ and $BD$ cross at $E$. Point $E$ is the midpoint of **both** diagonals. So each diagonal is cut into two equal halves.`,
            },
            {
              type: "equation",
              name: "Diagonals of a parallelogram bisect each other",
              latex: r`AE = EC,\qquad BE = ED`,
              inWords: r`Segment A E equals segment E C, and segment B E equals segment E D.`,
              symbols: [
                { symbol: r`E`, meaning: r`the point where the two diagonals cross.` },
                { symbol: r`AE,\ EC`, meaning: r`the two pieces of diagonal $AC$ on either side of $E$.` },
                { symbol: r`BE,\ ED`, meaning: r`the two pieces of diagonal $BD$ on either side of $E$.` },
                { symbol: r`=`, meaning: r`the two pieces have the same length.` },
              ],
              use: r`Pair the two pieces of the **same** diagonal. Never pair a piece of $AC$ with a piece of $BD$. If a problem gives a piece and asks for the whole diagonal, double it.`,
              example: r`If $AE=14$ then $EC=14$ and the whole diagonal is $AC=14+14=28$.`,
              formulaId: "u5.parallelogram-diagonals",
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Bisecting does **not** mean the two diagonals are equal to each other. In a general parallelogram one diagonal is longer than the other. Only each diagonal's own two halves match.`,
            },
          ],
        },
        {
          id: "angle-sum",
          title: "A tool that checks your angles: the four angles add to 360 degrees",
          blocks: [
            {
              type: "equation",
              name: "Angle sum of a quadrilateral",
              latex: r`m\angle A + m\angle B + m\angle C + m\angle D = 360^\circ`,
              inWords: r`The four angle measures of a quadrilateral add up to 360 degrees.`,
              symbols: [
                { symbol: r`m\angle A,\ m\angle B,\ m\angle C,\ m\angle D`, meaning: r`the measures of the four interior angles, the angles inside the shape at each corner.` },
                { symbol: r`360^\circ`, meaning: r`a full turn. It is the total for every quadrilateral, not just parallelograms.` },
              ],
              use: r`Use to check a parallelogram's four angles, or to find a missing angle of any quadrilateral.`,
              example: r`A parallelogram with $m\angle A=65^\circ$ has $m\angle C=65^\circ$, and $m\angle B=m\angle D=115^\circ$. Check: $65+115+65+115=360$.`,
              formulaId: "u5.quad-angle-sum",
            },
            {
              type: "callout",
              tone: "why",
              text: r`This agrees with Property 3. Opposite angles match, so the sum is $2\cdot m\angle A+2\cdot m\angle B=360$. Divide both sides by 2 and you get $m\angle A+m\angle B=180$. Use $180^\circ$ for a **pair** of neighbours and $360^\circ$ for **all four** angles.`,
            },
          ],
        },
        {
          id: "perimeter",
          title: "Using the sides: perimeter",
          blocks: [
            {
              type: "term",
              term: "Perimeter",
              meaning: r`The total distance around a shape: add the lengths of all its sides.`,
            },
            {
              type: "equation",
              name: "Perimeter of a parallelogram",
              latex: r`P = 2\,(AB + BC)`,
              inWords: r`The perimeter equals two times the sum of two neighbouring side lengths.`,
              symbols: [
                { symbol: r`P`, meaning: r`the perimeter, in the same units as the sides.` },
                { symbol: r`AB,\ BC`, meaning: r`the lengths of two neighbouring sides. Opposite sides are equal, so the other two sides repeat these lengths.` },
                { symbol: r`2\,(\ \ )`, meaning: r`multiply the whole sum in the brackets by 2. A number written next to brackets means multiply.` },
              ],
              use: r`Because opposite sides are equal, the four sides are $AB$, $BC$, $AB$, $BC$. Adding gives $2AB+2BC=2(AB+BC)$.`,
              example: r`If $AB=8$ and $BC=5$, then $P=2(8+5)=2(13)=26$.`,
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: from a property to an answer",
      blocks: [
        {
          type: "text",
          text: r`Every problem in this topic has the same shape. A letter such as $x$ stands for an unknown number, and the sides or angles are written using it. Follow these steps.`,
        },
        {
          type: "term",
          term: "Like terms and distributing",
          meaning: r`**Like terms** are parts with the same letter, such as $3x$ and $4x$, or plain numbers such as $5$ and $9$. You can add them: $3x+4x=7x$. **Distributing** means multiplying a number outside brackets by each part inside: $3(x+2)=3x+6$.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Read what is asked.** Is it a side, an angle, a diagonal piece or a whole diagonal? Underline it. The letter $x$ is only a helper, not the final answer.`,
            r`**Pick the property.** Opposite sides or angles: set them **equal**. Neighbouring angles: set them to **add to 180**. Two pieces of one diagonal: set them **equal**.`,
            r`**Write the equation** using the expressions from the figure.`,
            r`**Solve it.** Get the letter alone by doing the same thing to both sides: add or subtract to gather numbers, then divide to remove the multiplier.`,
            r`**Substitute back** into the expression the question asks for. Replace the letter by its value and work out the arithmetic.`,
            r`**Check** with a second expression, such as the opposite side, or with the $360^\circ$ total.`,
          ],
        },
        {
          type: "table",
          headers: ["You are given", "Property to use", "The equation you write"],
          rows: [
            [r`Two opposite sides`, r`Opposite sides congruent`, r`side $=$ opposite side`],
            [r`Two opposite angles`, r`Opposite angles congruent`, r`angle $=$ opposite angle`],
            [r`Two neighbouring angles`, r`Consecutive angles supplementary`, r`angle $+$ neighbour $=180$`],
            [r`Two pieces of one diagonal`, r`Diagonals bisect each other`, r`piece $=$ other piece of the same diagonal`],
            [r`A piece and the whole diagonal wanted`, r`Diagonals bisect each other`, r`whole diagonal $=2\times$ piece`],
          ],
          caption: r`Choose the row that matches what the figure gives you.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Opposite sides",
          problem: r`In parallelogram $ABCD$, $AB=4x-3$ and $CD=2x+11$. Find $AB$.`,
          steps: [
            { text: r`$AB$ and $CD$ are opposite sides, and opposite sides of a parallelogram are equal. So set the two expressions equal.`, math: r`4x-3=2x+11` },
            { text: r`Get the $x$ terms on one side. Subtract $2x$ from both sides, which keeps the equation balanced.`, math: r`2x-3=11` },
            { text: r`Get the plain numbers on the other side. Add 3 to both sides.`, math: r`2x=14` },
            { text: r`Divide both sides by 2 to leave $x$ alone.`, math: r`x=7` },
            { text: r`The question asks for $AB$, not $x$. Substitute $x=7$ into $AB=4x-3$. Multiply first, then subtract.`, math: r`AB=4(7)-3=28-3=25` },
            { text: r`Check with the opposite side. It should also be 25.`, math: r`CD=2(7)+11=14+11=25\ \checkmark` },
          ],
          answer: r`$AB=25$.`,
        },
        {
          type: "example",
          title: "Opposite angles, then a neighbour",
          problem: r`In parallelogram $ABCD$, $m\angle A=(3x+5)^\circ$ and $m\angle C=(5x-35)^\circ$. Find all four angles.`,
          steps: [
            { text: r`$\angle A$ and $\angle C$ are opposite, so they are congruent. Set them equal.`, math: r`3x+5=5x-35` },
            { text: r`Subtract $3x$ from both sides to gather the $x$ terms.`, math: r`5=2x-35` },
            { text: r`Add 35 to both sides.`, math: r`40=2x` },
            { text: r`Divide by 2.`, math: r`x=20` },
            { text: r`Substitute into $\angle A$.`, math: r`m\angle A=3(20)+5=65^\circ` },
            { text: r`$\angle C$ equals $\angle A$, and you can check it with the other expression.`, math: r`m\angle C=5(20)-35=65^\circ` },
            { text: r`$\angle B$ is a neighbour of $\angle A$, so they add to $180^\circ$. Subtract to find $\angle B$. Angle $D$ is opposite $\angle B$, so it matches.`, math: r`m\angle B=180-65=115^\circ=m\angle D` },
            { text: r`Check with the $360^\circ$ total. It should add up exactly.`, math: r`65+115+65+115=360\ \checkmark` },
          ],
          answer: r`$m\angle A=m\angle C=65^\circ$ and $m\angle B=m\angle D=115^\circ$.`,
        },
        {
          type: "example",
          title: "Opposite angles with a neighbour written in terms of x",
          problem: r`In parallelogram $ABCD$, $m\angle A=105^\circ$, $m\angle B=(x+15)^\circ$ and $m\angle D=(135-x)^\circ$. Find $x$.`,
          steps: [
            { text: r`$\angle B$ and $\angle D$ are opposite, so they are congruent. Set them equal.`, math: r`x+15=135-x` },
            { text: r`Add $x$ to both sides to gather the $x$ terms.`, math: r`2x+15=135` },
            { text: r`Subtract 15 from both sides.`, math: r`2x=120` },
            { text: r`Divide by 2.`, math: r`x=60` },
            { text: r`Check: $\angle B=60+15=75^\circ$ and $\angle D=135-60=75^\circ$. Angle $A$ is a neighbour of $\angle B$, so they should add to $180$.`, math: r`105+75=180\ \checkmark` },
          ],
          answer: r`$x=60$, so $m\angle B=m\angle D=75^\circ$.`,
        },
        {
          type: "example",
          title: "Consecutive angles",
          problem: r`In parallelogram $ABCD$, $m\angle A=(6x+4)^\circ$ and $m\angle B=(4x+16)^\circ$. Find both angles.`,
          steps: [
            { text: r`$\angle A$ and $\angle B$ share a side, so they are consecutive and supplementary. Their sum is $180$, not an equality.`, math: r`(6x+4)+(4x+16)=180` },
            { text: r`Combine like terms: add the $x$ terms together and the plain numbers together.`, math: r`10x+20=180` },
            { text: r`Subtract 20 from both sides.`, math: r`10x=160` },
            { text: r`Divide both sides by 10.`, math: r`x=16` },
            { text: r`Substitute into each angle.`, math: r`m\angle A=6(16)+4=100^\circ,\quad m\angle B=4(16)+16=80^\circ` },
            { text: r`Check: the two angles should add to $180$.`, math: r`100+80=180\ \checkmark` },
          ],
          answer: r`$m\angle A=100^\circ$ and $m\angle B=80^\circ$.`,
        },
        {
          type: "example",
          title: "Two pairs of sides and the perimeter",
          problem: r`In parallelogram $ABCD$, $AB=5x-4$, $CD=3x+10$, $BC=2y+9$ and $DA=4y-3$. Find the perimeter.`,
          steps: [
            { text: r`The unknown $x$ appears only in the pair $AB$ and $CD$ (opposite sides). Set them equal.`, math: r`5x-4=3x+10` },
            { text: r`Subtract $3x$, add 4, then divide by 2.`, math: r`2x=14\;\Rightarrow\;x=7` },
            { text: r`Find the length of $AB$.`, math: r`AB=5(7)-4=31` },
            { text: r`The unknown $y$ appears only in $BC$ and $DA$ (the other opposite pair). Set them equal.`, math: r`2y+9=4y-3` },
            { text: r`Subtract $2y$ from both sides, add 3, then divide by 2.`, math: r`12=2y\;\Rightarrow\;y=6` },
            { text: r`Find the length of $BC$. Check with $DA=4(6)-3=21$.`, math: r`BC=2(6)+9=21` },
            { text: r`Use the perimeter rule: the four sides are $31,21,31,21$.`, math: r`P=2(31+21)=2(52)=104` },
          ],
          answer: r`The perimeter is $104$.`,
        },
        {
          type: "try",
          prompt: r`In parallelogram $PQRS$, $m\angle P=68^\circ$. Find $m\angle Q$, $m\angle R$ and $m\angle S$.`,
          hint: r`$Q$ is a neighbour of $P$. $R$ is opposite $P$.`,
          answer: r`$m\angle Q=180-68=112^\circ$. $m\angle R=m\angle P=68^\circ$. $m\angle S=m\angle Q=112^\circ$. Check: $68+112+68+112=360$.`,
        },
        {
          type: "try",
          prompt: r`In parallelogram $ABCD$, $AB=2x+9$ and $CD=4x-7$. Find $AB$.`,
          hint: r`Opposite sides are equal. Solve $2x+9=4x-7$ first.`,
          answer: r`$2x+9=4x-7$ gives $16=2x$, so $x=8$. Then $AB=2(8)+9=25$. Check: $CD=4(8)-7=25$.`,
        },
        {
          type: "try",
          prompt: r`In parallelogram $ABCD$, $m\angle A=(2x+10)^\circ$ and $m\angle B=(3x+20)^\circ$. Find both angles.`,
          hint: r`They are consecutive, so their sum is 180.`,
          answer: r`$(2x+10)+(3x+20)=180$ gives $5x+30=180$, so $x=30$. Then $m\angle A=2(30)+10=70^\circ$ and $m\angle B=3(30)+20=110^\circ$. Check: $70+110=180$.`,
        },
      ],
    },
    {
      id: "diagonals-systems",
      title: "Diagonals and two unknown letters",
      blocks: [
        {
          type: "text",
          text: r`Diagonal problems often use two letters, $x$ and $y$, because each diagonal gives its own equation. Two equations with two unknowns form a **system of equations**. You solve them by **substitution**.`,
        },
        {
          type: "term",
          term: "System of equations",
          meaning: r`Two or more equations that must be true at the same time, with the same unknown letters. The answer is a value for each letter that works in every equation.`,
        },
        {
          type: "term",
          term: "Substitution",
          meaning: r`Solving a system by taking one letter that is already alone, such as $y=x+1$, and writing that expression in place of the letter in the other equation. This leaves one equation with one letter.`,
        },
        {
          type: "example",
          title: "Two diagonals, two letters",
          problem: r`The diagonals of parallelogram $ABCD$ meet at $E$. $AE=x+1$, $EC=y$, $BE=3y-7$ and $ED=2x$. Find $x$, $y$ and both whole diagonals.`,
          steps: [
            { text: r`$AE$ and $EC$ are the two halves of diagonal $AC$, so they are equal.`, math: r`x+1=y` },
            { text: r`$BE$ and $ED$ are the two halves of diagonal $BD$, so they are equal.`, math: r`3y-7=2x` },
            { text: r`The first equation already has $y$ alone. Substitute $y=x+1$ in place of $y$ in the second equation. Use brackets so the whole expression is multiplied by 3.`, math: r`3(x+1)-7=2x` },
            { text: r`Distribute the 3: multiply it by both terms in the bracket. Then combine the plain numbers.`, math: r`3x+3-7=2x\;\Rightarrow\;3x-4=2x` },
            { text: r`Subtract $2x$ from both sides to gather the $x$ terms, then add 4.`, math: r`x-4=0\;\Rightarrow\;x=4` },
            { text: r`Put $x=4$ into $y=x+1$ to find $y$.`, math: r`y=4+1=5` },
            { text: r`Find the four pieces. Each pair should match.`, math: r`AE=4+1=5,\ EC=5;\quad BE=3(5)-7=8,\ ED=2(4)=8` },
            { text: r`A whole diagonal is two equal halves, so double a half.`, math: r`AC=2(5)=10,\quad BD=2(8)=16` },
          ],
          answer: r`$x=4$, $y=5$, $AC=10$ and $BD=16$. The diagonals are different lengths, which is normal.`,
        },
        {
          type: "example",
          title: "Substitution when the letter is not alone yet",
          problem: r`The diagonals of parallelogram $ABCD$ meet at $E$. $AE=2x+5$, $EC=5y$, $BE=7y-16$ and $ED=x$. Find $x$ and $y$.`,
          steps: [
            { text: r`Halves of $AC$ are equal.`, math: r`2x+5=5y` },
            { text: r`Halves of $BD$ are equal. This one already has $x$ alone.`, math: r`7y-16=x` },
            { text: r`Substitute $x=7y-16$ for $x$ in the first equation, with brackets around it.`, math: r`2(7y-16)+5=5y` },
            { text: r`Distribute the 2, then combine the plain numbers: $-32+5=-27$.`, math: r`14y-32+5=5y\;\Rightarrow\;14y-27=5y` },
            { text: r`Subtract $5y$ from both sides, then add 27.`, math: r`9y=27` },
            { text: r`Divide by 9.`, math: r`y=3` },
            { text: r`Find $x$ from $x=7y-16$.`, math: r`x=7(3)-16=21-16=5` },
            { text: r`Check both equations. The halves must match.`, math: r`2(5)+5=15=5(3)\ \checkmark\quad 7(3)-16=5=x\ \checkmark` },
          ],
          answer: r`$x=5$ and $y=3$. So $AE=EC=15$ and $BE=ED=5$, giving $AC=30$ and $BD=10$.`,
        },
        {
          type: "example",
          title: "What the diagonal pieces reveal",
          problem: r`The diagonals of parallelogram $ABCD$ meet at $E$. $AC=24$, $BD=18$ and $AB=15$. Find the perimeter of triangle $ABE$, and decide what special parallelogram $ABCD$ is.`,
          steps: [
            { text: r`The diagonals bisect each other, so each piece is half of its diagonal.`, math: r`AE=24\div2=12,\quad BE=18\div2=9` },
            { text: r`Perimeter of triangle $ABE$: add its three sides.`, math: r`12+9+15=36` },
            { text: r`Test whether triangle $ABE$ has a right angle. In a right triangle, the two short sides squared add to the longest side squared (the Pythagorean theorem). Is $9^2+12^2=15^2$?`, math: r`81+144=225=15^2\ \checkmark` },
            { text: r`It works, so the angle at $E$ is a right angle. The diagonals are perpendicular. A parallelogram with perpendicular diagonals is a rhombus. The diagonals are not congruent ($24\ne18$), so it is not a square.` },
          ],
          answer: r`The perimeter of triangle $ABE$ is $36$, and $ABCD$ is a rhombus.`,
        },
        {
          type: "try",
          prompt: r`The diagonals of a parallelogram meet at $E$. $AE=3x+2$ and $EC=5x-10$. Find the whole diagonal $AC$.`,
          hint: r`Set the halves equal, find $x$, find one half, then double it.`,
          answer: r`$3x+2=5x-10$ gives $12=2x$, so $x=6$. Then $AE=3(6)+2=20$, and $AC=2(20)=40$. Check: $EC=5(6)-10=20$.`,
        },
        {
          type: "try",
          prompt: r`Diagonals meet at $E$. $AE=x+y$, $EC=10$, $BE=2x$ and $ED=y+2$. Find $x$ and $y$.`,
          hint: r`Equations: $x+y=10$ and $2x=y+2$. From the second, $y=2x-2$.`,
          answer: r`Substitute $y=2x-2$ into $x+y=10$: $x+2x-2=10$, so $3x=12$ and $x=4$. Then $y=2(4)-2=6$. Check: $AE=4+6=10=EC$ and $BE=8=ED=6+2$.`,
        },
      ],
    },
    {
      id: "special",
      title: "Special parallelograms add extra rules",
      blocks: [
        {
          type: "text",
          text: r`Three well-known shapes are parallelograms with extra features. Each one keeps all four properties above and adds more.`,
        },
        {
          type: "term",
          term: "Right angle and perpendicular",
          meaning: r`A **right angle** is a square corner, exactly $90^\circ$. Two lines or segments are **perpendicular** when they cross to make right angles.`,
        },
        {
          type: "term",
          term: "Rectangle",
          meaning: r`A parallelogram with four right angles (each $90^\circ$). Extra property: its diagonals are congruent.`,
        },
        {
          type: "term",
          term: "Rhombus",
          meaning: r`A parallelogram with four congruent sides. Extra properties: its diagonals are perpendicular (they cross at $90^\circ$), and each diagonal bisects the angles at its ends.`,
        },
        {
          type: "term",
          term: "Square",
          meaning: r`A parallelogram with four congruent sides **and** four right angles. It is both a rectangle and a rhombus, so it has every property in the table.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: table(
              ["Property", "Parallelogram", "Rectangle", "Rhombus", "Square"],
              [
                ["Opposite sides congruent", "Yes", "Yes", "Yes", "Yes"],
                ["Consecutive angles supplementary", "Yes", "Yes", "Yes", "Yes"],
                ["Diagonals bisect each other", "Yes", "Yes", "Yes", "Yes"],
                ["Diagonals congruent", "No", "Yes", "No", "Yes"],
                ["Diagonals perpendicular", "No", "No", "Yes", "Yes"],
              ],
              "Yes means always true. No means it need not be true.",
            ),
            caption: r`Yes means always true. No means it need not be true.`,
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Use the extra property only when the problem says the shape is a rectangle, rhombus or square. For a plain parallelogram use only the four rules.`,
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
            [r`Setting neighbouring angles equal`, r`Neighbours are supplementary, not equal. Equal would only be right in a rectangle.`, r`Opposite: equal. Neighbours: add to $180$.`],
            [r`Setting adjacent (neighbouring) sides equal`, r`In a general parallelogram the two side lengths differ.`, r`Pair $AB$ with $CD$ and $BC$ with $DA$.`],
            [r`Equating a piece of one diagonal with a piece of the other`, r`Each diagonal is halved on its own. The two diagonals can differ.`, r`Pair $AE$ with $EC$, and $BE$ with $ED$.`],
            [r`Assuming the diagonals are equal or perpendicular`, r`That is true only for a rectangle (equal) or a rhombus (perpendicular).`, r`Use only "bisect each other" unless the shape is named.`],
            [r`Reporting $x$ when a side or angle is asked`, r`$x$ is a helper letter.`, r`Re-read the question and substitute $x$ into that expression.`],
            [r`Using $360^\circ$ for a pair of neighbours`, r`$360^\circ$ is the total of all four angles.`, r`Two neighbours: $180^\circ$. All four: $360^\circ$.`],
            [r`Reporting a half diagonal as the whole`, r`$AE$ is only half of $AC$.`, r`Double the half to get the whole diagonal.`],
            [r`Dropping brackets when substituting`, r`$2(7y-16)$ is not $2\cdot7y-16$. The 2 multiplies both terms.`, r`Write brackets, then distribute.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Always check by computing a second expression (the opposite side) or the $360^\circ$ total. If the two do not match, you made an arithmetic slip or chose the wrong pair.`,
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
            r`**Side lengths:** two opposite sides are given as expressions. Set equal, solve, substitute into the side asked for. Side lengths are usually between about 20 and 40.`,
            r`**Angles:** opposite angles are equal, neighbours add to $180^\circ$. Angles are usually from about $40^\circ$ to $115^\circ$.`,
            r`**Diagonals:** pieces such as $IE$ and $TR$ are given. Set the two halves of one diagonal equal. Two unknown letters give a system solved by substitution.`,
            r`**Whole diagonal or perimeter:** double a half, or add all four sides. Read what is asked.`,
            r`**True or false and always/sometimes/never:** use the table of special parallelograms. A plain parallelogram never has congruent or perpendicular diagonals as a rule.`,
            r`**Explain why:** say "same-side interior angles between parallel lines are supplementary" for consecutive angles.`,
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Opposite sides and angles: **equal**. Neighbouring angles: **add to 180**. Diagonals: **cut each other in half**, nothing more.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "How to use it"],
    rows: [
      [r`Definition`, r`A parallelogram is a quadrilateral with two pairs of parallel sides.`, r`Every property below comes from this.`],
      [r`Opposite sides`, r`$AB=CD$ and $BC=DA$`, r`Set opposite side expressions equal, solve, substitute into the side asked.`],
      [r`Opposite angles`, r`$\angle A\cong\angle C$ and $\angle B\cong\angle D$`, r`Set opposite angle expressions equal.`],
      [r`Consecutive angles`, r`$m\angle A+m\angle B=180^\circ$`, r`Add the two neighbours and set the sum to 180. They are same-side interior angles.`],
      [r`Angle total`, r`$m\angle A+m\angle B+m\angle C+m\angle D=360^\circ$`, r`Check your four angles. Use 360 for all four, 180 for a pair.`],
      [r`Diagonals`, r`$AE=EC$ and $BE=ED$`, r`Pair the halves of the same diagonal. Whole diagonal $=2\times$ half.`],
      [r`Two letters`, r`One equation per diagonal`, r`Solve the system by substitution, then find the pieces.`],
      [r`Perimeter`, r`$P=2(AB+BC)$`, r`Two neighbouring sides, added, then doubled.`],
      [r`Special parallelograms`, r`Rectangle: diagonals congruent. Rhombus: diagonals perpendicular.`, r`Use these only when the shape is named. Square has both.`],
    ],
    caption: r`Everything on this page in one table.`,
  },
  practice: [
    "u5.parallelogram-properties.sides-angles",
    "u5.parallelogram-properties.diagonals",
    "u5.parallelogram-properties.true-statements",
  ],
};
