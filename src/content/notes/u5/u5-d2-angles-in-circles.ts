import type { TopicNotes } from "@/lib/content/notes-types";
import { centralInscribed, circleParts, semicircle, twoTangents } from "@/content/lessons/u5/diagrams";

/** Raw template tag so LaTeX backslashes need no doubling. */
const r = String.raw;

export const notes: TopicNotes = {
  id: "u5-d2-angles-in-circles",
  unitId: "u5",
  title: "Angles in Circles",
  subtitle: "How an angle inside, on or outside a circle tells you the size of an arc.",
  bigIdea: r`An angle in a circle is a **measuring device for an arc**, which is a piece of the circle's edge. An angle at the center reads the arc exactly. An angle whose corner sits on the circle reads **half** of the arc. An angle made by two tangent lines compares the long way around with the short way around. Once you know which of these three you are looking at, every problem is one short equation.`,
  before: ["f-numbers", "f-fractions", "f-variables-expressions", "f-solving-equations", "f-geometry-basics", "f-right-triangles"],
  videos: [
    {
      youtubeId: "nd46bA9DKE0",
      title: "Circles, Angle Measures, Arcs, Central & Inscribed Angles, Tangents, Secants & Chords - Geometry",
      seconds: 1951,
      why: r`A full tour of circle angles and arcs: central angles, inscribed angles, tangents, secants and chords. Watch the central and inscribed parts with **Central angles and inscribed angles** and the tangent part with **Two tangents: the circumscribed angle**.`,
    },
    {
      youtubeId: "PUNHdOl-E_w",
      title: "Central Angles, Circle Arcs, Angle Measurement, Major Arcs vs Minor Arcs, Chords - Geometry",
      seconds: 825,
      why: r`A shorter video on central angles, arcs, minor arcs versus major arcs, and chords. It goes with **The words you need** and **Arcs and how they add**.`,
    },
    {
      youtubeId: "Fzaof9cX-PM",
      title: "Circles In Geometry, Basic Introduction - Circumference, Area, Arc Length, Inscribed Angles & Chords",
      seconds: 1087,
      why: r`A basic introduction to circles that also covers inscribed angles and chords. The inscribed-angle part goes with **Central angles and inscribed angles**. The arc length and area parts belong to a later lesson.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What angles in circles are and why you care",
      blocks: [
        {
          type: "text",
          text: r`A circle is a round shape. Every point on its edge is the same distance from one point in the middle. Many problems in geometry ask you to find an angle or a piece of the edge of a circle when you are given only a few facts. Wheels, clocks, pizza slices, camera lenses and the curved parts of bridges all use this.`,
        },
        {
          type: "term",
          term: "Angle",
          meaning: r`The amount of turn between two lines or segments that meet at a point. Angles are measured in **degrees**, written with the symbol $^\circ$. A full turn all the way around is $360^\circ$.`,
          example: r`A square corner is $90^\circ$. A straight line is $180^\circ$.`,
        },
        {
          type: "term",
          term: "Segment and line",
          meaning: r`A **segment** is a straight piece with two end points, like a ruler's edge. A **line** is straight and goes on forever in both directions. The **center** of a circle is the point in the middle. Every point on the edge is the same distance from it.`,
        },
        {
          type: "term",
          term: "Vertex",
          meaning: r`The corner of an angle: the point where its two sides meet.`,
        },
        {
          type: "text",
          text: r`The big idea is easy to say. **Where the vertex sits decides the rule.** There are only three places to look in this lesson.

- **Vertex at the center** of the circle: the angle equals the arc.
- **Vertex on the circle:** the angle is half the arc.
- **Vertex outside the circle**, formed by two tangent lines: the angle is half of (long arc minus short arc).

The words **arc**, **tangent**, **major** and **minor** are explained in the next section. Come back to this table after you read it.`,
        },
        {
          type: "table",
          headers: ["Where is the vertex?", "Name of the angle", "Rule"],
          rows: [
            ["At the center", "Central angle", r`angle = arc`],
            ["On the circle", "Inscribed angle", r`angle = $\tfrac12$ arc`],
            ["Outside, two tangent lines", "Circumscribed (tangent-tangent) angle", r`angle = $\tfrac12$ (major arc $-$ minor arc)`],
          ],
          caption: r`Ask "where is the corner?" first. Everything else follows from that.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: r`Look at the picture first. It shows the three kinds of line you meet around a circle.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: circleParts(),
            caption: r`A chord joins two points of the circle. A secant is a line through two points of the circle. A tangent touches the circle at exactly one point.`,
          },
        },
        {
          type: "term",
          term: "Radius",
          meaning: r`A segment from the center of the circle to any point on the circle. All radii of one circle have the same length. The plural is **radii**.`,
        },
        {
          type: "term",
          term: "Chord",
          meaning: r`A segment whose two endpoints are both on the circle.`,
          example: r`A diameter is a chord that passes through the center. It is the longest chord.`,
        },
        {
          type: "term",
          term: "Diameter",
          meaning: r`A chord that goes through the center. It is twice as long as a radius.`,
        },
        {
          type: "term",
          term: "Secant",
          meaning: r`A **line** (it goes on forever in both directions) that cuts through the circle and meets it in two points.`,
        },
        {
          type: "term",
          term: "Tangent",
          meaning: r`A line that touches the circle in exactly **one** point and does not go inside. The touching point is called the **point of tangency**.`,
        },
        {
          type: "term",
          term: "Arc",
          meaning: r`A piece of the circle's edge between two points. An arc is measured in degrees, as a part of the full $360^\circ$ around the circle. The measure of arc $AB$ is written $m\widehat{AB}$, where $m$ stands for "measure of".`,
        },
        {
          type: "term",
          term: "Minor arc, major arc and semicircle",
          meaning: r`Two points on a circle split it into two arcs. The shorter one is the **minor arc**, less than $180^\circ$. The longer one is the **major arc**, more than $180^\circ$. If both are exactly $180^\circ$, each is a **semicircle** (half circle), and the two points are the ends of a diameter.`,
          example: r`A minor arc is named with two letters, such as $\widehat{KL}$. A major arc is named with three letters, such as $\widehat{LMO}$, so you can tell which way around it goes.`,
        },
        {
          type: "term",
          term: "Intercepted arc",
          meaning: r`The arc that lies **between the two sides of an angle** and is cut off by them. To find it, trace with a pencil from one side of the angle to the other without crossing the vertex.`,
        },
        {
          type: "text",
          text: r`**How things are named.** An angle is named with three letters, with the vertex in the middle: $\angle ABC$ has its vertex at $B$. A minor arc is named with two letters, such as $\widehat{KL}$. A major arc needs three letters, such as $\widehat{LMO}$, where the middle letter $M$ is a point the arc passes through.`,
        },
        {
          type: "term",
          term: "Central angle",
          meaning: r`An angle whose vertex is the **center** of the circle. Its two sides are radii.`,
        },
        {
          type: "term",
          term: "Inscribed angle",
          meaning: r`An angle whose vertex is **on the circle** and whose two sides are chords.`,
        },
        {
          type: "term",
          term: "Circumscribed angle (tangent-tangent angle)",
          meaning: r`The angle formed by two tangent lines that meet at a point **outside** the circle. Mr. Gloade calls it the circumscribed angle. Most textbooks call it the tangent-tangent angle. They are the same thing.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Mr. Gloade's Day 2 notes key writes the inequalities backwards on page 1. The correct rule is: **minor arc $<180^\circ$, major arc $>180^\circ$**, semicircle exactly $180^\circ$. Do not copy the reversed version.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Mr. Gloade colors minor arcs green and major arcs blue on diagrams. He also writes "Note: D = center" to tell you that the point $D$ is the center, so an angle at $D$ is a central angle.`,
        },
      ],
    },
    {
      id: "arcs-add",
      title: "Arcs and how they add",
      blocks: [
        {
          type: "text",
          text: r`Before any angle rule, you need to know how to work with arcs, because every angle rule gives you an arc or asks for one.

Think of the circle's edge as a loop of string that is $360^\circ$ long. If you cut it into pieces, the pieces add up to the whole.`,
        },
        {
          type: "list",
          items: [
            r`**All the way around** is $360^\circ$.`,
            r`**Two arcs placed end to end** make a bigger arc. If point $B$ lies on arc $AC$, then $m\widehat{AB} + m\widehat{BC} = m\widehat{AC}$.`,
            r`**A minor arc and its major arc** together make the whole circle, so the major arc is $360^\circ$ minus the minor arc.`,
          ],
        },
        {
          type: "equation",
          name: "Arc addition and major arcs",
          latex: r`m\widehat{AC} = m\widehat{AB} + m\widehat{BC},\qquad m\widehat{\text{major}} = 360^\circ - m\widehat{\text{minor}}`,
          formulaId: "u5.arc-addition",
          inWords: r`The measure of the big arc from $A$ to $C$ equals the measure of arc $AB$ plus the measure of arc $BC$. The measure of the major arc equals $360$ degrees minus the measure of the minor arc.`,
          symbols: [
            { symbol: r`m\widehat{AB}`, meaning: r`The measure of arc $AB$ in degrees. The small curved bar over the letters means "arc", and $m$ means "measure of".` },
            { symbol: "B", meaning: r`A point on the arc between $A$ and $C$.` },
            { symbol: r`m\widehat{\text{major}}`, meaning: r`The measure of the long arc between two points, more than $180^\circ$.` },
            { symbol: r`m\widehat{\text{minor}}`, meaning: r`The measure of the short arc between the same two points, less than $180^\circ$.` },
            { symbol: r`360^\circ`, meaning: r`The number of degrees in one full trip around the circle.` },
          ],
          use: r`Use the first part to combine neighbouring arcs. Use the second part to switch between a minor arc and its major arc. All the arcs around a circle add to $360^\circ$.`,
          example: r`Consecutive arcs are $70^\circ$, $95^\circ$ and $80^\circ$. The fourth arc is $360-(70+95+80)=360-245=115^\circ$.`,
        },
        {
          type: "try",
          prompt: r`Arcs $\widehat{AB}=70^\circ$, $\widehat{BC}=95^\circ$ and $\widehat{CD}=80^\circ$ go around part of a circle in order. Find $m\widehat{DA}$, the rest of the circle.`,
          hint: r`Add the three known arcs first. Then subtract that total from $360$.`,
          answer: r`$70+95+80=245$, so $m\widehat{DA}=360-245=115^\circ$.`,
        },
      ],
    },
    {
      id: "central-and-inscribed",
      title: "Central angles and inscribed angles",
      blocks: [
        {
          type: "text",
          text: r`Look at the picture first. The two angles below cut off the same arc $AB$. The central angle has its vertex at the center $O$. The inscribed angle has its vertex $C$ on the circle.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: centralInscribed(),
            caption: r`Central angle $AOB=120^\circ$ and its arc is $120^\circ$. The inscribed angle $ACB$ on the same arc is half of that, $60^\circ$.`,
          },
        },
        {
          type: "visual",
          visual: {
            kind: "circle-theorems",
            props: { theorem: "central-inscribed" },
            caption: r`Move the points. The inscribed angle stays half of the central angle on the same arc, wherever the vertex sits.`,
          },
        },
      ],
      subsections: [
        {
          id: "central",
          title: "The central angle",
          blocks: [
            {
              type: "text",
              text: r`A central angle opens from the center out to the circle. The part of the circle it cuts off has the same number of degrees as the angle. This is almost the definition of how arcs are measured.`,
            },
            {
              type: "equation",
              name: "Central angle",
              latex: r`m\angle(\text{central}) = m\widehat{\text{arc}}`,
              formulaId: "u5.central-angle",
              inWords: r`The measure of a central angle equals the measure of the arc it cuts off.`,
              symbols: [
                { symbol: r`m\angle(\text{central})`, meaning: r`The size in degrees of an angle whose vertex is the center. The symbol $\angle$ means "angle" and $m$ means "measure of".` },
                { symbol: r`m\widehat{\text{arc}}`, meaning: r`The size in degrees of the arc between the two sides of that angle.` },
              ],
              use: r`Use it when the vertex is the center. Look for a label such as "Note: $D$ = center". The vertex must be the center, so the sides are radii.`,
              example: r`A central angle of $120^\circ$ cuts off an arc of $120^\circ$. The equal sign means you copy the number: nothing is halved or doubled.`,
            },
          ],
        },
        {
          id: "inscribed",
          title: "The inscribed angle",
          blocks: [
            {
              type: "text",
              text: r`An inscribed angle has its vertex on the circle. It looks at the same arc from the edge instead of from the middle, and it sees only **half** as much angle. The size does not depend on where along the rest of the circle the vertex sits.`,
            },
            {
              type: "equation",
              name: "Inscribed angle",
              latex: r`m\angle(\text{inscribed}) = \tfrac{1}{2}\, m\widehat{\text{arc}}`,
              formulaId: "u5.inscribed-angle",
              inWords: r`The measure of an inscribed angle equals one half of the measure of the arc it cuts off.`,
              symbols: [
                { symbol: r`m\angle(\text{inscribed})`, meaning: r`The size in degrees of an angle whose vertex is on the circle and whose sides are chords.` },
                { symbol: r`\tfrac{1}{2}`, meaning: r`One half. It means "divide by 2". It also means "multiply by 0.5".` },
                { symbol: r`m\widehat{\text{arc}}`, meaning: r`The size in degrees of the intercepted arc, the arc between the two sides that does not contain the vertex.` },
              ],
              use: r`Use it whenever the vertex is on the circle. Use the arc **inside** the angle.`,
              example: r`The intercepted arc is $146^\circ$. Then the angle is $\tfrac12\times146=73^\circ$.`,
            },
            {
              type: "equation",
              name: "Arc from an inscribed angle (rearranged)",
              latex: r`m\widehat{\text{arc}} = 2\cdot m\angle(\text{inscribed})`,
              inWords: r`The arc is two times the inscribed angle.`,
              symbols: [
                { symbol: r`m\widehat{\text{arc}}`, meaning: r`The intercepted arc in degrees.` },
                { symbol: r`2\cdot`, meaning: r`Multiply by 2. The dot is a times sign.` },
                { symbol: r`m\angle(\text{inscribed})`, meaning: r`The inscribed angle in degrees.` },
              ],
              use: r`Use it when the picture gives you the angle and asks for the arc. To undo "half of", you double. This is the same equation as the one above, solved for the arc.`,
              example: r`An inscribed angle is $38^\circ$. The arc is $2\times38=76^\circ$.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why half? Take the simplest case where one side of the inscribed angle is a diameter through the center $O$. The triangle formed by the center $O$, the vertex $B$ and the other end $A$ has two sides that are radii, so it is isosceles (two equal sides) and its two base angles are equal. The central angle is an outside angle of that triangle and equals the sum of the two base angles, so the central angle is **twice** one base angle. The central angle equals the arc, so the base angle (the inscribed angle) is half the arc. Other positions are built by adding or taking away two such cases.`,
            },
          ],
        },
        {
          id: "three-facts",
          title: "Three facts that follow",
          blocks: [
            {
              type: "list",
              items: [
                r`**Same arc, same angle.** Two inscribed angles that cut off the same arc are equal, because each is half of the same number.`,
                r`**Center is double.** A central angle is twice any inscribed angle on the same arc.`,
                r`**Angle on a diameter is $90^\circ$.** See the next section.`,
              ],
            },
          ],
        },
        {
          id: "semicircle-angle",
          title: "An angle in a semicircle",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: semicircle(),
                caption: r`$AB$ is a diameter, so arc $AB$ is a semicircle of $180^\circ$ and the inscribed angle at $C$ is $90^\circ$.`,
              },
            },
            {
              type: "text",
              text: r`A diameter cuts off a semicircle, which is $180^\circ$. An inscribed angle on that arc is half of it: $\tfrac12\times180=90^\circ$. So **any angle whose vertex is on the circle and whose sides run to the two ends of a diameter is a right angle**. An angle of $90^\circ$ is called a right angle.`,
            },
            {
              type: "try",
              prompt: r`An inscribed angle intercepts an arc of $94^\circ$. What is the angle?`,
              hint: r`The vertex is on the circle, so halve the arc.`,
              answer: r`$\tfrac12\times94=47^\circ$.`,
            },
            {
              type: "try",
              prompt: r`$AB$ is a diameter of a circle and $C$ is another point on the circle. If $m\angle A=32^\circ$ in triangle $ABC$, find $m\angle B$.`,
              hint: r`The angle at $C$ is on a diameter, so it is $90^\circ$. The three angles of a triangle add to $180^\circ$.`,
              answer: r`$m\angle C=90^\circ$. Then $m\angle B=180-90-32=58^\circ$.`,
            },
          ],
        },
      ],
    },
    {
      id: "tangent-tangent",
      title: "Two tangents: the circumscribed angle",
      blocks: [
        {
          type: "text",
          text: r`Now put the vertex **outside** the circle. Two tangent lines start at the same outside point $P$ and touch the circle at $A$ and $B$. The two points $A$ and $B$ split the circle into a short arc (minor) and a long arc (major). Look at the picture first.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: twoTangents(100),
            caption: r`Minor arc $100^\circ$, major arc $260^\circ$, so the angle at $P$ is $\tfrac12(260-100)=80^\circ$.`,
          },
        },
        {
          type: "text",
          text: r`The angle at $P$ is bigger when the two arcs are more different. If the points were on opposite ends of a diameter, both arcs would be $180^\circ$ and the tangents would be parallel and never meet, so the angle would be $\tfrac12(180-180)=0^\circ$. That fits the rule.`,
        },
        {
          type: "equation",
          name: "Tangent-tangent (circumscribed) angle",
          latex: r`m\angle P = \tfrac{1}{2}\left(m\widehat{\text{major}} - m\widehat{\text{minor}}\right)`,
          formulaId: "u5.tangent-tangent-angle",
          inWords: r`The angle at $P$ equals one half of the difference between the major arc and the minor arc.`,
          symbols: [
            { symbol: r`m\angle P`, meaning: r`The size in degrees of the angle at point $P$, where the two tangents meet.` },
            { symbol: r`\tfrac{1}{2}`, meaning: r`One half: divide the result by 2.` },
            { symbol: r`m\widehat{\text{major}}`, meaning: r`The long arc between the two points of tangency, more than $180^\circ$.` },
            { symbol: r`m\widehat{\text{minor}}`, meaning: r`The short arc between the two points of tangency, less than $180^\circ$.` },
            { symbol: r`-`, meaning: r`Subtract. Take the minor arc **away from** the major arc. Do not add.` },
          ],
          use: r`Use it when two tangent lines meet outside the circle. If you are given only the minor arc, get the major arc first with $360-\text{minor}$. Both lines must really be tangent.`,
          example: r`The minor arc is $124^\circ$. The major arc is $360-124=236^\circ$. The angle is $\tfrac12(236-124)=\tfrac12(112)=56^\circ$.`,
        },
        {
          type: "equation",
          name: "Shortcut for two tangents",
          latex: r`m\angle P = 180^\circ - m\widehat{\text{minor}}`,
          inWords: r`The angle between two tangents equals $180$ degrees minus the minor arc.`,
          symbols: [
            { symbol: r`m\angle P`, meaning: r`The angle at the outside point $P$, in degrees.` },
            { symbol: r`180^\circ`, meaning: r`Half a full turn.` },
            { symbol: r`m\widehat{\text{minor}}`, meaning: r`The short arc between the two points of tangency.` },
          ],
          use: r`Use it as a quick check on the main formula, or when the minor arc is known. It comes from the main formula by replacing the major arc with $360-\text{minor}$: $\tfrac12(360-2\cdot\text{minor})=180-\text{minor}$.`,
          example: r`Minor arc $124^\circ$: $180-124=56^\circ$. It matches the answer above.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Mr. Gloade always writes the word formula first, then substitutes the numbers, and boxes the final answer with a degree symbol. Do the same. It makes it easy to see where an error came in.`,
        },
        {
          type: "try",
          prompt: r`Two tangents meet at $P$. The major arc between the points of tangency is $250^\circ$. Find $m\angle P$.`,
          hint: r`Find the minor arc first: $360-250$. Then use half of (major minus minor).`,
          answer: r`Minor arc $=360-250=110^\circ$. Angle $=\tfrac12(250-110)=\tfrac12(140)=70^\circ$. Check: $180-110=70$.`,
        },
      ],
    },
    {
      id: "tangent-facts",
      title: "Radius and tangent facts",
      blocks: [
        {
          type: "text",
          text: r`Mr. Gloade's notes do not list these as separate rules, but problems use them all the time. They also explain why the tangent-tangent angle works.`,
        },
        {
          type: "term",
          term: "Right triangle and the Pythagorean theorem",
          meaning: r`A right triangle has one $90^\circ$ corner. Its longest side, across from the right angle, is the **hypotenuse**. The Pythagorean theorem says: (short side)$^2$ + (other short side)$^2$ = (hypotenuse)$^2$.`,
          example: r`Sides $3$, $4$ and $5$: $3^2+4^2=9+16=25=5^2$.`,
        },
        {
          type: "term",
          term: "Perpendicular",
          meaning: r`Two lines or segments that meet at a right angle ($90^\circ$) are perpendicular.`,
        },
        {
          type: "equation",
          name: "A tangent is perpendicular to the radius",
          latex: r`\overline{OT}\perp \overleftrightarrow{PT}\ \Rightarrow\ OP^2 = OT^2 + PT^2`,
          formulaId: "u5.tangent-radius",
          inWords: r`The radius $OT$ is perpendicular to the tangent line $PT$, so in triangle $OTP$ the square of $OP$ equals the square of $OT$ plus the square of $PT$.`,
          symbols: [
            { symbol: "O", meaning: r`The center of the circle.` },
            { symbol: "T", meaning: r`The point of tangency, where the tangent touches the circle.` },
            { symbol: "P", meaning: r`A point on the tangent line, outside the circle.` },
            { symbol: r`\overline{OT}`, meaning: r`The segment from $O$ to $T$, a radius. The bar over the letters means "segment".` },
            { symbol: r`\overleftrightarrow{PT}`, meaning: r`The tangent line through $P$ and $T$. The double arrow means "line".` },
            { symbol: r`\perp`, meaning: r`"Is perpendicular to": they meet at a right angle of $90^\circ$.` },
            { symbol: r`\Rightarrow`, meaning: r`"Which means" or "so".` },
            { symbol: r`OP^2`, meaning: r`The length $OP$ multiplied by itself. $OP$ is the longest side (hypotenuse) of the right triangle.` },
          ],
          use: r`Use it when a tangent and a radius meet at the point of tangency. The right angle lets you use the Pythagorean theorem. $OP$ is always the hypotenuse.`,
          example: r`A tangent from $P$ touches a circle of radius $6$ at $T$ and $OP=10$. Then $PT^2=OP^2-OT^2=100-36=64$, so $PT=\sqrt{64}=8$.`,
        },
        {
          type: "equation",
          name: "Two tangent segments from one point",
          latex: r`PA = PB`,
          formulaId: "u5.tangent-segments-equal",
          inWords: r`The two tangent segments from the same outside point have equal lengths.`,
          symbols: [
            { symbol: "P", meaning: r`A point outside the circle.` },
            { symbol: "A,B", meaning: r`The two points where the tangents from $P$ touch the circle.` },
            { symbol: "PA", meaning: r`The length of the segment from $P$ to $A$.` },
          ],
          use: r`Use it when two tangents start at the same outside point. Set the two expressions equal and solve. It does not work for secants.`,
          example: r`$PA=3x+5$ and $PB=5x-9$. Set them equal: $3x+5=5x-9$. Add $9$ to both sides: $3x+14=5x$. Subtract $3x$ from both sides: $14=2x$. So $x=7$ and $PA=3(7)+5=26$.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why is the tangent angle $180^\circ-\text{minor}$? Join the center $O$ to $A$ and $B$. Each tangent is perpendicular to its radius, so the quadrilateral $OAPB$ (a four-sided shape) has two right angles ($90^\circ$ each). A four-sided shape has angles that add to $360^\circ$. The angle at $O$ is the minor arc. So $90+90+\text{minor}+m\angle P=360$, and $m\angle P=180-\text{minor}$.`,
        },
      ],
    },
    {
      id: "more-circle-facts",
      title: "Extra facts used in textbook problems",
      blocks: [
        {
          type: "text",
          text: r`Two more facts show up beside the angle rules. They are not in Mr. Gloade's notes, but they are common in homework.`,
        },
        {
          type: "equation",
          name: "Inscribed quadrilateral",
          latex: r`m\angle A + m\angle C = 180^\circ,\qquad m\angle B + m\angle D = 180^\circ`,
          formulaId: "u5.inscribed-quadrilateral",
          inWords: r`In a four-sided shape whose corners are all on a circle, opposite angles add up to $180$ degrees.`,
          symbols: [
            { symbol: "A,B,C,D", meaning: r`The four corners of the quadrilateral, in order around the circle. $A$ and $C$ are opposite. $B$ and $D$ are opposite.` },
            { symbol: r`m\angle A`, meaning: r`The size of the angle at corner $A$ in degrees.` },
            { symbol: r`180^\circ`, meaning: r`Two angles that add to $180^\circ$ are called **supplementary**.` },
          ],
          use: r`Use it only when **all four corners** are on the circle. The reason: two opposite angles cut off arcs that together make the whole $360^\circ$, and half of $360$ is $180$.`,
          example: r`$m\angle A=(3x+10)^\circ$ and $m\angle C=(5x-30)^\circ$. Then $(3x+10)+(5x-30)=180$, so $8x-20=180$, $8x=200$ and $x=25$. Angle $A=3(25)+10=85^\circ$, angle $C=5(25)-30=95^\circ$. Check: $85+95=180$.`,
        },
        {
          type: "equation",
          name: "Chord, distance from the center and radius",
          latex: r`r^2 = d^2 + \left(\tfrac{c}{2}\right)^2`,
          formulaId: "u5.chord-distance",
          inWords: r`The radius squared equals the distance to the chord squared plus the square of half the chord.`,
          symbols: [
            { symbol: "r", meaning: r`The radius of the circle.` },
            { symbol: "d", meaning: r`The distance from the center to the chord, measured at a right angle to the chord.` },
            { symbol: "c", meaning: r`The length of the chord.` },
            { symbol: r`\tfrac{c}{2}`, meaning: r`Half the chord. A line from the center that is perpendicular to a chord cuts the chord into two equal halves.` },
            { symbol: r`^2`, meaning: r`Squared: a number multiplied by itself.` },
          ],
          use: r`Use it when a chord and its distance from the center are given. It is the Pythagorean theorem on a right triangle with legs $d$ and $c/2$ and hypotenuse $r$. Use half the chord, not the whole chord.`,
          example: r`A chord of length $16$ is $6$ from the center. Half the chord is $8$. Then $r^2=6^2+8^2=36+64=100$, so $r=\sqrt{100}=10$.`,
        },
      ],
    },
    {
      id: "method",
      title: "Method: choose the rule and solve",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            r`**Draw or read the picture.** Mark the center if the problem says one point is the center.`,
            r`**Find the vertex of the angle.** Is it at the center, on the circle, or outside where two tangents meet?`,
            r`**Pick the rule.** Center: angle = arc. On the circle: angle = half the arc. Two tangents outside: half of (major - minor).`,
            r`**Find the right arc.** Trace the arc between the two sides of the angle without crossing the vertex. If the formula needs the major arc, use $360-\text{minor}$.`,
            r`**Write the word formula, substitute, and compute.** Show each arithmetic step.`,
            r`**Check.** An inscribed angle must be less than $180^\circ$. A tangent angle must match $180-\text{minor}$.`,
          ],
        },
        {
          type: "table",
          headers: ["You are given", "You want", "Do this"],
          rows: [
            ["An arc", "An inscribed angle", r`Halve the arc`],
            ["An inscribed angle", "Its arc", r`Double the angle`],
            ["A central angle", "Its arc", r`Copy the number`],
            ["An inscribed angle", "The central angle on the same arc", r`Double the angle`],
            ["The minor arc and two tangents", "The angle at $P$", r`$180-\text{minor}$, or half of (major $-$ minor)`],
            ["Expressions with $x$", "The value of $x$", r`Write the rule as an equation and solve`],
          ],
          caption: r`Most problems in this lesson are one of these rows.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Inscribed angle from an arc",
          problem: r`An inscribed angle $\angle ABC$ intercepts arc $\widehat{AC}$ of $146^\circ$. Find $m\angle ABC$.`,
          steps: [
            { text: r`The vertex $B$ is on the circle, so this is an inscribed angle. An inscribed angle is half its intercepted arc, so write the word formula first.`, math: r`m\angle ABC = \tfrac12\, m\widehat{AC}` },
            { text: r`Substitute the arc, $146^\circ$, for $m\widehat{AC}$.`, math: r`m\angle ABC = \tfrac12(146^\circ)` },
            { text: r`Halving means dividing by 2. $146\div2=73$.`, math: r`m\angle ABC = 73^\circ` },
          ],
          answer: r`$m\angle ABC = 73^\circ$.`,
        },
        {
          type: "example",
          title: "Central and inscribed together",
          problem: r`$O$ is the center and an inscribed angle $\angle ABC$ measures $38^\circ$. Find the central angle $\angle AOC$ on the same arc, and the major arc $\widehat{AC}$.`,
          steps: [
            { text: r`The inscribed angle is half its arc, so the arc is double the angle. Double $38$.`, math: r`m\widehat{AC} = 2(38^\circ) = 76^\circ` },
            { text: r`A central angle equals its arc, so copy the number.`, math: r`m\angle AOC = 76^\circ` },
            { text: r`The arc of $76^\circ$ is the minor arc. The major arc is the rest of the $360^\circ$ circle, so subtract.`, math: r`360^\circ - 76^\circ = 284^\circ` },
          ],
          answer: r`$m\angle AOC = 76^\circ$ and the major arc is $284^\circ$.`,
        },
        {
          type: "example",
          title: "Tangent-tangent angle from the minor arc",
          problem: r`Tangents from $P$ touch a circle at $A$ and $B$, and the minor arc $\widehat{AB}$ is $124^\circ$. Find $m\angle P$.`,
          steps: [
            { text: r`The formula needs the major arc as well. The two arcs fill the circle, so subtract the minor arc from $360$.`, math: r`m\widehat{\text{major}} = 360^\circ - 124^\circ = 236^\circ` },
            { text: r`Write the word formula and substitute both arcs. Major goes first because you subtract the smaller from the larger.`, math: r`m\angle P = \tfrac12\left(236^\circ - 124^\circ\right)` },
            { text: r`Subtract inside the parentheses first: $236-124=112$.`, math: r`m\angle P = \tfrac12(112^\circ)` },
            { text: r`Halve: $112\div2=56$.`, math: r`m\angle P = 56^\circ` },
            { text: r`Check with the shortcut $180-\text{minor}$: $180-124=56$. The two methods agree.`, math: r`180^\circ - 124^\circ = 56^\circ\ \checkmark` },
          ],
          answer: r`$m\angle P = 56^\circ$.`,
        },
        {
          type: "example",
          title: "Arcs and angles as expressions",
          problem: r`An inscribed angle measures $(2x + 6)^\circ$ and intercepts an arc of $(6x - 2)^\circ$. Find $x$, the angle and the arc.`,
          steps: [
            { text: r`The angle is half its arc. Write that as an equation with the two expressions.`, math: r`2x + 6 = \tfrac12(6x - 2)` },
            { text: r`Distribute the one half to both terms inside the parentheses. $\tfrac12\times6x=3x$ and $\tfrac12\times2=1$. Do not forget the second term.`, math: r`2x + 6 = 3x - 1` },
            { text: r`Get the $x$ terms on one side. Subtract $2x$ from both sides.`, math: r`6 = x - 1` },
            { text: r`Add $1$ to both sides to leave $x$ alone.`, math: r`7 = x` },
            { text: r`The question asks for the measures, not just $x$. Substitute $x=7$ into each expression.`, math: r`\text{angle} = 2(7) + 6 = 20^\circ,\quad \text{arc} = 6(7) - 2 = 40^\circ` },
            { text: r`Check: half of $40$ is $20$, so the angle is half the arc.`, math: r`\tfrac12(40) = 20\ \checkmark` },
          ],
          answer: r`$x = 7$, the angle is $20^\circ$ and the arc is $40^\circ$.`,
        },
        {
          type: "example",
          title: "Two inscribed angles on the same arc",
          problem: r`Inscribed angles $\angle ABC$ and $\angle ADC$ both cut off arc $\widehat{AC}$. $m\angle ABC=(4x+3)^\circ$ and $m\angle ADC=(6x-9)^\circ$. Find $x$ and the arc.`,
          steps: [
            { text: r`Both angles are half of the same arc, so they are equal. Set them equal.`, math: r`4x + 3 = 6x - 9` },
            { text: r`Subtract $4x$ from both sides.`, math: r`3 = 2x - 9` },
            { text: r`Add $9$ to both sides, then divide by $2$.`, math: r`12 = 2x \;\Rightarrow\; x = 6` },
            { text: r`Each angle is $4(6)+3=27^\circ$. Check the other: $6(6)-9=27^\circ$. The arc is double an inscribed angle.`, math: r`m\widehat{AC} = 2(27^\circ) = 54^\circ` },
          ],
          answer: r`$x=6$, each angle is $27^\circ$ and the arc is $54^\circ$.`,
        },
        {
          type: "example",
          title: "Tangents with a marked center",
          problem: r`Tangents from $P$ touch the circle with center $O$ at $A$ and $B$, and $m\angle AOB = 140^\circ$. Find $m\angle P$ in two different ways.`,
          steps: [
            { text: r`$\angle AOB$ is a central angle, so it equals the minor arc. The major arc is the rest of the circle.`, math: r`m\widehat{AB} = 140^\circ,\quad m\widehat{\text{major}} = 360^\circ - 140^\circ = 220^\circ` },
            { text: r`Method 1: use the tangent-tangent formula. Subtract, then halve.`, math: r`m\angle P = \tfrac12(220^\circ - 140^\circ) = \tfrac12(80^\circ) = 40^\circ` },
            { text: r`Method 2: each tangent is perpendicular to its radius, so quadrilateral $OAPB$ has angles $90^\circ$, $90^\circ$, $140^\circ$ and $P$. Its four angles add to $360^\circ$.`, math: r`90 + 90 + 140 + m\angle P = 360` },
            { text: r`Add the known angles: $90+90+140=320$. Subtract $320$ from both sides.`, math: r`m\angle P = 360 - 320 = 40^\circ` },
            { text: r`Both methods give $40^\circ$, so the answer is checked.` },
          ],
          answer: r`$m\angle P = 40^\circ$.`,
        },
        {
          type: "example",
          title: "Tangent angle with algebra",
          problem: r`Two tangents meet at $P$. The minor arc between the points of tangency is $(5x+20)^\circ$ and $m\angle P=(x+10)^\circ$. Find $x$, the minor arc and the angle.`,
          steps: [
            { text: r`Use the shortcut $m\angle P=180-\text{minor}$. It is faster than the main formula when the arcs are expressions.`, math: r`x + 10 = 180 - (5x + 20)` },
            { text: r`Distribute the minus sign to both terms inside the parentheses: $-(5x+20)=-5x-20$.`, math: r`x + 10 = 180 - 5x - 20` },
            { text: r`Combine the plain numbers on the right: $180-20=160$.`, math: r`x + 10 = 160 - 5x` },
            { text: r`Add $5x$ to both sides to collect the $x$ terms, then subtract $10$ from both sides.`, math: r`6x + 10 = 160 \;\Rightarrow\; 6x = 150` },
            { text: r`Divide both sides by $6$.`, math: r`x = 25` },
            { text: r`Substitute to get the measures.`, math: r`\text{minor} = 5(25)+20 = 145^\circ,\quad m\angle P = 25+10 = 35^\circ` },
            { text: r`Check with the main formula. Major arc $=360-145=215$, and $\tfrac12(215-145)=\tfrac12(70)=35$.`, math: r`\tfrac12(215 - 145) = 35^\circ\ \checkmark` },
          ],
          answer: r`$x = 25$, the minor arc is $145^\circ$ and $m\angle P = 35^\circ$.`,
        },
        {
          type: "try",
          prompt: r`An inscribed angle is $(3x+2)^\circ$ and its intercepted arc is $(7x-2)^\circ$. Find $x$ and the angle.`,
          hint: r`Set the angle equal to half the arc: $3x+2=\tfrac12(7x-2)$. Clear the fraction by multiplying both sides by 2.`,
          answer: r`$2(3x+2)=7x-2$, so $6x+4=7x-2$ and $x=6$. The angle is $3(6)+2=20^\circ$ and the arc is $7(6)-2=40^\circ$.`,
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
            [r`Setting an inscribed angle equal to its arc, or halving a central angle`, r`Only the central angle equals the arc. The inscribed angle is half.`, r`Ask where the vertex is first.`],
            [r`Adding the arcs in the tangent-tangent formula`, r`The outside angle shows how much bigger the far arc is, so you subtract.`, r`Write $\tfrac12(\text{major}-\text{minor})$ and check with $180-\text{minor}$.`],
            [r`Using the arc on the far side instead of the arc inside the angle`, r`The intercepted arc lies between the two sides.`, r`Trace from one side to the other without crossing the vertex.`],
            [r`Forgetting "$360-$" when the picture gives the minor arc but the formula needs the major arc`, r`The tangent formula needs both arcs.`, r`Write both arcs on the diagram before you start.`],
            [r`Calling the arc over $180^\circ$ the minor arc`, r`The notes key has a typo. Minor arcs are the shorter ones.`, r`Minor: under $180^\circ$, two letters. Major: over $180^\circ$, three letters.`],
            [r`Solving for $x$ and stopping`, r`The question asks for an angle or an arc.`, r`Substitute $x$ back into the expression asked for.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`When you write $\tfrac12(6x-2)$, the half goes on **both** terms: $3x-1$, not $3x-2$. This is the most common algebra slip on arc-and-angle problems.`,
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
            r`Mr. Gloade's homework mixes tangent-secant, chord-chord and algebra problems with arcs written as $360-x$ and $x$. Answers range from about $34^\circ$ to $208^\circ$. The next lesson covers angles with the vertex inside the circle or formed by secants.`,
            r`On the **end-of-course (EOC) test** and unit tests, expect questions where you must pick the right rule from a picture, then solve a one-step or two-step equation.`,
            r`Show the word formula, the substitution and the degree symbol, as Mr. Gloade does.`,
            r`If a problem gives the center, look for a central angle or the right angles between a radius and a tangent.`,
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Center: angle = arc. On the circle: angle = half the arc. Two tangents outside: half of (major - minor). Arcs around a circle: $360^\circ$.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      ["Arcs around a circle", r`Add to $360^\circ$; major $=360-\text{minor}$`, r`Minor $76^\circ$, major $284^\circ$`],
      ["Central angle (vertex at center)", r`angle = arc`, r`$120^\circ$ angle, $120^\circ$ arc`],
      ["Inscribed angle (vertex on circle)", r`angle $=\tfrac12$ arc; arc $=2\times$ angle`, r`Arc $146^\circ$, angle $73^\circ$`],
      ["Angle in a semicircle", r`Inscribed angle on a diameter is $90^\circ$`, r`Triangle with diameter side: $90+32+58=180$`],
      ["Two tangents (outside vertex)", r`angle $=\tfrac12$ (major $-$ minor) $=180-\text{minor}$`, r`Minor $124^\circ$, angle $56^\circ$`],
      ["Tangent and radius", r`Perpendicular; $OP^2=OT^2+PT^2$`, r`$r=6$, $OP=10$, $PT=8$`],
      ["Equal tangent segments", r`$PA=PB$`, r`$3x+5=5x-9$, $x=7$`],
      ["Inscribed quadrilateral", r`Opposite angles add to $180^\circ$`, r`$85^\circ+95^\circ=180^\circ$`],
      ["Chord and radius", r`$r^2=d^2+(c/2)^2$`, r`$c=16$, $d=6$, $r=10$`],
    ],
    caption: r`Find the vertex, pick the rule, find the right arc, then solve.`,
  },
  practice: [
    "u5.central-inscribed-angles.basic",
    "u5.central-inscribed-angles.cyclic",
    "u5.central-inscribed-angles.choice",
    "u5.arcs-chords.arc-addition",
    "u5.arcs-chords.chord-distance",
    "u5.tangent-properties.length",
    "u5.tangent-properties.two-tangents",
  ],
};
