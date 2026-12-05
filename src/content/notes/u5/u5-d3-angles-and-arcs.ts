import type { TopicNotes } from "@/lib/content/notes-types";
import { chordsInside, secantsOutside, tangentChord, twoTangents } from "@/content/lessons/u5/diagrams";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u5-d3-angles-and-arcs",
  unitId: "u5",
  title: "Angles and Arcs (Angles of the 'Power Theorem')",
  subtitle: r`How the angle at a corner and the arcs it sees on a circle are tied together.`,
  bigIdea: r`When two lines meet near a circle, they cut off pieces of the circle called **arcs**. The size of the angle is always tied to the size of those arcs. Where the corner of the angle sits (inside the circle, on the circle or outside it) decides whether you add the arcs, take one arc, or subtract them, and then you take **half** (except at the center, where the angle equals the arc). Knowing which case you are in lets you find a missing angle or arc in a few lines.`,
  before: ["f-geometry-basics", "u4-d1-circles", "u5-d1-points-of-concurrency", "u5-d2-angles-in-circles"],
  videos: [
    {
      youtubeId: "nd46bA9DKE0",
      title: "Circles, Angle Measures, Arcs, Central & Inscribed Angles, Tangents, Secants & Chords - Geometry",
      seconds: 1951,
      why: r`A long lesson on arcs, central and inscribed angles, and the angles made by tangents, secants and chords. Watch it with **The picture: where is the corner?** and **The three rules, one at a time**.`,
    },
    {
      youtubeId: "PUNHdOl-E_w",
      title: "Central Angles, Circle Arcs, Angle Measurement, Major Arcs vs Minor Arcs, Chords - Geometry",
      seconds: 825,
      why: r`A shorter video on central angles, arcs, and major versus minor arcs. It goes with **The words you need** and **Arcs: the building block**.`,
    },
    {
      youtubeId: "c3NOVIRyuVw",
      title: "Tangent Tangent Angle Theorems - Circles & Arc Measures - Geometry",
      seconds: 696,
      why: r`A video on the angle made by two tangents and the arcs it cuts off. It goes with **A special case: two tangents**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What this topic is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Look at a pizza. If you cut it with two straight cuts that cross, the cuts make angles at the crossing point. The crust left between the cuts has a size too. This topic tells you how the size of the angle and the size of the crust pieces depend on each other.

In Math 3 you will use this to find missing angles in a circle diagram, to solve for $x$ when the pieces are written as expressions, and to answer End-of-Course (EOC) exam questions that show a circle with lines through it.`,
        },
        {
          type: "text",
          text: r`You do not need to memorize a long list. There is **one big idea**: take **half** of some arcs. What changes is which arcs you use and whether you add or subtract.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Circle",
          meaning: r`All the points that are the same distance from one point called the **center**. The outline is the circle.`,
        },
        {
          type: "term",
          term: "Radius (plural: radii)",
          meaning: r`A straight line segment from the center of the circle to a point on the circle. Two radii meeting at the center make an angle at the center.`,
        },
        {
          type: "term",
          term: "Degree ($^\circ$)",
          meaning: r`A unit for measuring angles and arcs. A full turn around a circle is $360^\circ$. Half a turn is $180^\circ$ and a quarter turn is $90^\circ$.`,
        },
        {
          type: "term",
          term: "Chord",
          meaning: r`A straight line segment whose two end points are both on the circle.`,
          example: r`A line from one side of the circle to another, not necessarily through the center.`,
        },
        {
          type: "term",
          term: "Secant",
          meaning: r`A line that cuts through the circle and hits it at **two** points. It goes on forever in both directions. A chord is the piece of a secant that lies inside the circle.`,
        },
        {
          type: "term",
          term: "Tangent",
          meaning: r`A line that touches the circle at **exactly one** point and does not go inside it.`,
        },
        {
          type: "term",
          term: "Point of tangency",
          meaning: r`The one point where a tangent touches the circle.`,
        },
        {
          type: "term",
          term: "Arc",
          meaning: r`A piece of the circle's outline. Its measure is written in degrees. $m\widehat{AB}$ is read "the measure of arc $AB$" and means how many degrees of the circle that piece takes up.`,
          example: r`If an arc is one quarter of the circle, its measure is $360\div4=90^\circ$.`,
        },
        {
          type: "term",
          term: "Minor arc and major arc",
          meaning: r`Two points on a circle split it into two arcs. The **minor arc** is the smaller one (less than $180^\circ$). The **major arc** is the larger one (more than $180^\circ$). A **semicircle** is exactly $180^\circ$.`,
        },
        {
          type: "term",
          term: "Sum and difference",
          meaning: r`The **sum** of two numbers is what you get by adding them. The **difference** is what you get by subtracting the smaller one from the larger one.`,
          example: r`The sum of $80$ and $110$ is $190$. The difference is $110-80=30$.`,
        },
        {
          type: "term",
          term: "Reflex (long) arc",
          meaning: r`An arc bigger than $180^\circ$, the same as a major arc. You find it as $360^\circ$ minus the short arc.`,
        },
        {
          type: "term",
          term: "Vertex",
          meaning: r`The corner of an angle, the point where the two sides meet.`,
        },
        {
          type: "term",
          term: "Intercepted arc",
          meaning: r`The arc that lies **between the two sides** of an angle, cut off by those sides. It is the part of the circle that the angle "sees".`,
        },
        {
          type: "term",
          term: "Vertical angles",
          meaning: r`The pair of opposite angles made when two lines cross. They are always equal in size. In a circle, the angle made by two crossing chords and its vertical angle each see their own arc.`,
        },
        {
          type: "term",
          term: "Far arc and near arc",
          meaning: r`For an angle whose vertex is **outside** the circle, the two sides cut off two arcs. The **far arc** is the one farther from the vertex, and the **near arc** is the closer one.`,
        },
      ],
    },
    {
      id: "arcs-building-block",
      title: "Arcs: the building block",
      blocks: [
        {
          type: "text",
          text: r`Every rule in these notes uses arc measures, so you need two facts about them first.`,
        },
        {
          type: "equation",
          name: "Arc addition and major arcs",
          latex: r`m\widehat{AC}=m\widehat{AB}+m\widehat{BC},\qquad m\widehat{\text{major}}=360^\circ-m\widehat{\text{minor}}`,
          inWords: r`If a point $B$ sits on the arc from $A$ to $C$, the big arc is the two small arcs added. The major arc is $360$ degrees minus the minor arc.`,
          symbols: [
            { symbol: r`m\widehat{AB}`, meaning: r`the measure of arc $AB$ in degrees. The small hat over the letters means "arc".` },
            { symbol: r`B`, meaning: r`a point on the arc between $A$ and $C$, so it splits the arc into two pieces.` },
            { symbol: r`m\widehat{\text{minor}}`, meaning: r`the short arc between two points, less than $180^\circ$.` },
            { symbol: r`m\widehat{\text{major}}`, meaning: r`the long arc between the same two points, more than $180^\circ$.` },
            { symbol: r`360^\circ`, meaning: r`the whole circle. All the arcs around a circle add to this.` },
          ],
          use: r`Add neighboring arcs to make a bigger one. Subtract from $360^\circ$ to get the other side of the circle. Use it before an angle rule when only one of the two arcs is given.`,
          example: r`Four arcs go around a circle: $70^\circ$, $95^\circ$, $80^\circ$ and one more. Together they are $360^\circ$. First $70+95+80=245$. Then the fourth arc is $360-245=115^\circ$.`,
          formulaId: "u5.arc-addition",
        },
        {
          type: "text",
          text: r`The second fact is about the angle at the **center** and the angle **on** the circle.`,
        },
        {
          type: "term",
          term: "Central angle",
          meaning: r`An angle whose vertex is the center of the circle. Its measure **equals** its intercepted arc.`,
          example: r`A central angle of $80^\circ$ cuts off an arc of $80^\circ$.`,
        },
        {
          type: "equation",
          name: "Central angle",
          latex: r`m\angle=m\widehat{\text{arc}}`,
          inWords: r`An angle with its corner at the center is exactly as big as the arc it cuts off.`,
          symbols: [
            { symbol: r`m\angle`, meaning: r`the measure of the central angle, in degrees.` },
            { symbol: r`m\widehat{\text{arc}}`, meaning: r`the measure of the intercepted arc, in degrees.` },
          ],
          use: r`Only when the vertex is the center of the circle. There is no halving here.`,
          example: r`A central angle of $80^\circ$ cuts off an arc of $80^\circ$.`,
        },
        {
          type: "term",
          term: "Inscribed angle",
          meaning: r`An angle whose vertex is **on** the circle and whose two sides are chords. Its measure is **half** its intercepted arc.`,
        },
        {
          type: "equation",
          name: "Inscribed angle",
          latex: r`m\angle=\tfrac12\,m\widehat{\text{arc}}`,
          inWords: r`An angle with its corner on the circle is half the arc it cuts off.`,
          symbols: [
            { symbol: r`m\angle`, meaning: r`the measure of the angle, in degrees. The small angle sign $\angle$ means "angle" and the $m$ means "measure of".` },
            { symbol: r`\tfrac12`, meaning: r`one half. Multiplying by $\tfrac12$ is the same as dividing by $2$.` },
            { symbol: r`m\widehat{\text{arc}}`, meaning: r`the measure of the intercepted arc, the arc inside the angle that does not contain the vertex.` },
          ],
          use: r`When the vertex is **on** the circle and both sides are chords. To go the other way, double the angle to get the arc.`,
          example: r`An inscribed angle cuts off an arc of $146^\circ$. Half of $146$ is $146\div2=73$, so the angle is $73^\circ$.`,
          formulaId: "u5.inscribed-angle",
        },
        {
          type: "callout",
          tone: "remember",
          text: r`The center sees the whole arc. A corner on the circle sees only half of it. That "half" is the thread through the rest of these notes.`,
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: where is the corner?",
      blocks: [
        {
          type: "text",
          text: r`Before any formula, ask one question: **where is the vertex?** There are three places it can be, and each gives a different rule.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Vertex is", "Made by", "Arcs used", "Rule"],
              rows: [
                ["At the center", "Two radii", "1 arc", "angle = arc"],
                ["On the circle", "Two chords, or a tangent and a chord", "1 arc", "angle = 1/2 arc"],
                ["Inside the circle", "Two chords that cross", "2 arcs", "angle = 1/2 (arc + arc)"],
                ["Outside the circle", "Two secants, a tangent and a secant, or two tangents", "2 arcs", "angle = 1/2 (far - near)"],
              ],
              caption: "Find the vertex first. It tells you the rule.",
            },
            caption: "Find the vertex first. It tells you the rule.",
          },
        },
        {
          type: "list",
          items: [
            r`**Inside:** the corner sees two arcs at once (its own and the one across from it). The angle is the **average** of the two, which is half of their sum.`,
            r`**On the circle:** the corner sees one arc, and the angle is half of it.`,
            r`**Outside:** the corner sees a big arc and a small arc. The angle measures **how much bigger** the far arc is than the near arc, so you subtract and halve.`,
          ],
        },
        {
          type: "visual",
          visual: {
            kind: "circle-theorems",
            props: { theorem: "chords-inside" },
            caption: r`Drag the points and watch the angle follow half the sum of the two arcs.`,
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Good teachers name the case first ("2 chords", "2 secants", "tangent-secant") and only then writes the formula. Do the same: write the case name next to the diagram.`,
        },
      ],
    },
    {
      id: "three-rules",
      title: "The three rules, one at a time",
      blocks: [
        {
          type: "text",
          text: r`Each rule below is built the same way: say where the vertex is, point to the arcs it sees, then apply the formula.`,
        },
      ],
      subsections: [
        {
          id: "inside",
          title: "Vertex inside: two chords that cross",
          blocks: [
            {
              type: "text",
              text: r`Two chords can cross inside a circle. The crossing point is the vertex, and it makes four angles. Two opposite angles (vertical angles) are equal. The angle $\angle AEB$ sees arc $AB$. Its vertical angle $\angle CED$ sees arc $CD$.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: chordsInside(80, 110),
                caption: r`Chords $AC$ and $BD$ cross at $E$. The two angles see arcs of $80^\circ$ and $110^\circ$.`,
              },
            },
            {
              type: "equation",
              name: "Angle formed by two chords (vertex inside)",
              latex: r`m\angle AEB=\tfrac12\left(m\widehat{AB}+m\widehat{CD}\right)`,
              inWords: r`The angle equals one half of the sum of the two arcs: the arc the angle sees and the arc its vertical angle sees.`,
              symbols: [
                { symbol: r`m\angle AEB`, meaning: r`the measure of the angle with its corner at $E$ and sides going to $A$ and $B$.` },
                { symbol: r`E`, meaning: r`the point inside the circle where the chords cross.` },
                { symbol: r`m\widehat{AB}`, meaning: r`the measure of the arc intercepted by $\angle AEB$.` },
                { symbol: r`m\widehat{CD}`, meaning: r`the measure of the arc intercepted by the vertical angle $\angle CED$, directly across from $\widehat{AB}$.` },
                { symbol: r`\tfrac12(\ \ )`, meaning: r`half of everything in the parentheses. The $\tfrac12$ applies to the whole sum.` },
              ],
              use: r`When two chords cross inside the circle. The vertex must be strictly inside. Add the two arcs first, then halve.`,
              example: r`Arcs of $80^\circ$ and $110^\circ$. Add: $80+110=190$. Halve: $190\div2=95$. So the angle is $95^\circ$.`,
              formulaId: "u5.chord-chord-angle",
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why add? Draw a line from $A$ to $D$ to make triangle $AED$. The angle $\angle AEB$ is an **exterior angle** of that triangle (an angle formed by one side and the extension of another). An exterior angle equals the sum of the two inside angles far from it. Those two angles are inscribed angles: $\angle CAD$ sees arc $CD$ and $\angle BDA$ sees arc $AB$. So $m\angle AEB=\tfrac12 m\widehat{CD}+\tfrac12 m\widehat{AB}=\tfrac12\left(m\widehat{AB}+m\widehat{CD}\right)$.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Use the arc of the angle and the arc of its **vertical** angle, not two neighboring arcs. The two arcs you add are directly across from each other.`,
            },
          ],
        },
        {
          id: "on-circle",
          title: "Vertex on the circle: a tangent and a chord",
          blocks: [
            {
              type: "text",
              text: r`A tangent touches the circle at one point. A chord can start at that same point. The angle between them has its vertex on the circle, so it works like an inscribed angle: half the arc it cuts off.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: tangentChord(118),
                caption: r`The tangent at $A$ and the chord $AB$ cut off an arc of $118^\circ$. The angle on the arc side is half of $118^\circ$.`,
              },
            },
            {
              type: "equation",
              name: "Tangent-chord angle (vertex on the circle)",
              latex: r`m\angle=\tfrac12\,m\widehat{\text{intercepted}}`,
              inWords: r`The angle between a tangent and a chord is half the arc between the chord's end points that sits inside the angle.`,
              symbols: [
                { symbol: r`m\angle`, meaning: r`the angle between the tangent line and the chord, with its vertex at the point of tangency.` },
                { symbol: r`\tfrac12`, meaning: r`one half.` },
                { symbol: r`m\widehat{\text{intercepted}}`, meaning: r`the arc cut off inside that angle, from the point of tangency to the chord's other end.` },
              ],
              use: r`When the vertex is the point where a tangent touches the circle and one side is a chord. The line must really be tangent. The angle on the **other** side of the chord uses the other arc, which is $360^\circ$ minus the first arc.`,
              example: r`A tangent and a chord cut off an arc of $118^\circ$. One angle is $\tfrac12(118)=59^\circ$. The other arc is $360-118=242^\circ$, so the other angle is $\tfrac12(242)=121^\circ$. Check: $59+121=180$, as angles along a straight line should.`,
              formulaId: "u5.tangent-chord-angle",
            },
          ],
        },
        {
          id: "outside",
          title: "Vertex outside: far minus near",
          blocks: [
            {
              type: "text",
              text: r`Now put the vertex **outside** the circle. Two lines leave it and go to the circle. Each line may be a secant (it goes through the circle) or a tangent (it only touches). The two lines cut off a **far arc** and a **near arc**.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: secantsOutside(23, 116),
                caption: r`Secants from $P$ cut off a far arc of $128^\circ$ and a near arc of $46^\circ$.`,
              },
            },
            {
              type: "equation",
              name: "Angle outside the circle (secants and tangents)",
              latex: r`m\angle P=\tfrac12\left(m\widehat{\text{far}}-m\widehat{\text{near}}\right)`,
              inWords: r`The angle equals one half of the far arc minus the near arc.`,
              symbols: [
                { symbol: r`P`, meaning: r`the vertex, a point outside the circle.` },
                { symbol: r`m\widehat{\text{far}}`, meaning: r`the measure of the intercepted arc farther from $P$.` },
                { symbol: r`m\widehat{\text{near}}`, meaning: r`the measure of the intercepted arc closer to $P$.` },
                { symbol: r`-`, meaning: r`subtract. Take the near arc away from the far arc, so the answer is positive.` },
              ],
              use: r`Two secants, a tangent and a secant, or two tangents that meet outside the circle. Subtract **inside the parentheses first**, then halve. Some class notes write "major minus minor". That is exactly right for two tangents, but for two secants both arcs are often smaller than $180^\circ$, so use **far minus near**.`,
              example: r`Far arc $128^\circ$, near arc $46^\circ$. Subtract: $128-46=82$. Halve: $82\div2=41$. So $m\angle P=41^\circ$.`,
              formulaId: "u5.outside-angle",
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why subtract? Say the two secants meet the circle at near points $A$, $C$ and far points $B$, $D$. Draw the chord $BC$ to make triangle $PBC$. The angle $\angle BCD$ is an exterior angle of that triangle, so $m\angle BCD=m\angle P+m\angle PBC$. Rearranged, $m\angle P=m\angle BCD-m\angle PBC$. Both are inscribed angles: $\angle BCD$ sees the far arc and $\angle PBC$ sees the near arc. So $m\angle P=\tfrac12(\text{far})-\tfrac12(\text{near})$.`,
            },
            {
              type: "visual",
              visual: {
                kind: "circle-theorems",
                props: { theorem: "secants-outside" },
                caption: r`Move the secants and watch the angle at $P$ follow half of far minus near.`,
              },
            },
          ],
        },
        {
          id: "two-tangents",
          title: "A special case: two tangents",
          blocks: [
            {
              type: "text",
              text: r`When both lines are tangent, they touch the circle at two points $A$ and $B$. Those points split the circle into a minor arc and a major arc, and the far arc is the major one. The two arcs add to $360^\circ$, which gives a shortcut.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: twoTangents(124),
                caption: r`Tangents $PA$ and $PB$ cut off a minor arc of $124^\circ$ and a major arc of $236^\circ$.`,
              },
            },
            {
              type: "equation",
              name: "Tangent-tangent (circumscribed) angle",
              latex: r`m\angle P=\tfrac12\left(m\widehat{\text{major}}-m\widehat{\text{minor}}\right)=180^\circ-m\widehat{\text{minor}}`,
              inWords: r`The angle between two tangents is half of the major arc minus the minor arc. It also equals $180$ degrees minus the minor arc.`,
              symbols: [
                { symbol: r`P`, meaning: r`the point outside the circle where the two tangents meet.` },
                { symbol: r`m\widehat{\text{major}}`, meaning: r`the long arc between the two points of tangency, equal to $360^\circ-m\widehat{\text{minor}}$.` },
                { symbol: r`m\widehat{\text{minor}}`, meaning: r`the short arc between the two points of tangency.` },
                { symbol: r`180^\circ`, meaning: r`half a turn. The shortcut comes from $\tfrac12(360-2m)=180-m$ where $m$ is the minor arc.` },
              ],
              use: r`Both lines must be tangent. If only the minor arc is given, get the major arc with $360^\circ-\text{minor}$ first, or use the shortcut.`,
              example: r`Minor arc $124^\circ$. Major arc: $360-124=236$. Angle: $\tfrac12(236-124)=\tfrac12(112)=56^\circ$. Shortcut check: $180-124=56$.`,
              formulaId: "u5.tangent-tangent-angle",
            },
          ],
        },
        {
          id: "compare",
          title: "All the rules side by side",
          blocks: [
            {
              type: "table",
              headers: ["Case", "Vertex", "Formula", "Example arcs", "Angle"],
              rows: [
                ["Central angle", "Center", r`$m\angle=m\widehat{\text{arc}}$`, r`$80^\circ$`, r`$80^\circ$`],
                ["Inscribed angle", "On the circle", r`$\tfrac12(\text{arc})$`, r`$146^\circ$`, r`$73^\circ$`],
                ["Tangent-chord", "On the circle", r`$\tfrac12(\text{arc})$`, r`$118^\circ$`, r`$59^\circ$`],
                ["Two chords", "Inside", r`$\tfrac12(\text{arc}_1+\text{arc}_2)$`, r`$80^\circ,\ 110^\circ$`, r`$95^\circ$`],
                ["Two secants or tangent-secant", "Outside", r`$\tfrac12(\text{far}-\text{near})$`, r`$128^\circ,\ 46^\circ$`, r`$41^\circ$`],
                ["Two tangents", "Outside", r`$\tfrac12(\text{major}-\text{minor})$`, r`$236^\circ,\ 124^\circ$`, r`$56^\circ$`],
              ],
              caption: r`Add for inside, subtract for outside, and always halve unless the vertex is the center.`,
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: solve any angle-and-arc problem",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            r`**Find the vertex.** Is it inside, on, or outside the circle?`,
            r`**Name the case** (two chords, tangent-chord, two secants, tangent-secant, two tangents) and write its formula.`,
            r`**Mark the arcs it sees.** For an outside angle, label the far arc and the near arc. For two chords, label the arc and the vertical arc.`,
            r`**Fill in missing arcs** with arc addition, the inscribed-angle rule (double the angle to get the arc), or $360^\circ$ minus an arc.`,
            r`**Put arcs in parentheses** and substitute. If a value is unknown, write an equation.`,
            r`**Isolate the unknown arc first** when you can, for example $70=160-n$. Then solve.`,
            r`**Check** that the answer makes sense: an inside angle is the average of two arcs, so it lies between them in size, and an outside angle is always smaller than half the far arc.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Parallel chords cut off equal arcs between them. If a problem draws parallel chords, write down that equality first.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Two chords",
          problem: r`Two chords intersect inside a circle. The angle and its vertical angle intercept arcs of $65^\circ$ and $75^\circ$. Find the angle.`,
          steps: [
            { text: r`The vertex is inside the circle, so the case is two chords: add the arcs, then halve.`, math: r`m\angle=\tfrac12\left(65^\circ+75^\circ\right)` },
            { text: r`Add inside the parentheses first. Adding comes before halving because the half applies to the whole sum.`, math: r`65+75=140` },
            { text: r`Halve the sum.`, math: r`\tfrac12(140^\circ)=70^\circ` },
          ],
          answer: r`$70^\circ$.`,
        },
        {
          type: "example",
          title: "Two secants",
          problem: r`Two secants meet at $P$ outside a circle. They cut off a far arc of $150^\circ$ and a near arc of $70^\circ$. Find $m\angle P$.`,
          steps: [
            { text: r`The vertex is outside, so use far minus near, then halve.`, math: r`m\angle P=\tfrac12\left(150^\circ-70^\circ\right)` },
            { text: r`Subtract inside the parentheses. Subtracting the near arc from the far arc keeps the answer positive.`, math: r`150-70=80` },
            { text: r`Halve.`, math: r`\tfrac12(80^\circ)=40^\circ` },
          ],
          answer: r`$m\angle P=40^\circ$.`,
        },
        {
          type: "example",
          title: "Tangent and chord with an inscribed angle",
          problem: r`A tangent touches a circle at $A$. A chord $AB$ cuts off arc $AB$. A point $C$ on the circle makes an inscribed angle $\angle ACB=50^\circ$ that sees the same arc $AB$. Find the two angles the chord makes with the tangent.`,
          steps: [
            { text: r`An inscribed angle is half its arc, so double it to find the arc.`, math: r`m\widehat{AB}=2(50^\circ)=100^\circ` },
            { text: r`The tangent-chord angle on that side is also half the arc.`, math: r`\tfrac12(100^\circ)=50^\circ` },
            { text: r`The other side of the chord uses the rest of the circle. Subtract the arc from $360^\circ$ to get the reflex (long) arc.`, math: r`360^\circ-100^\circ=260^\circ` },
            { text: r`Halve that arc to get the other angle.`, math: r`\tfrac12(260^\circ)=130^\circ` },
            { text: r`The two angles lie on a straight line, so they should add to $180^\circ$.`, math: r`50^\circ+130^\circ=180^\circ\ \checkmark` },
          ],
          answer: r`$50^\circ$ and $130^\circ$.`,
        },
        {
          type: "example",
          title: "Tangent-secant with an unknown arc",
          problem: r`A tangent and a secant meet at $P$ outside a circle with $m\angle P=35^\circ$. The far arc is $160^\circ$ and the near arc is $n$. Find $n$, then find the inscribed angle that sees the near arc.`,
          steps: [
            { text: r`The vertex is outside, so write far minus near, halved, and set it equal to the angle.`, math: r`35=\tfrac12(160-n)` },
            { text: r`Multiply both sides by $2$ to clear the fraction. Doing the same to both sides keeps the equation true.`, math: r`70=160-n` },
            { text: r`Get $n$ alone by adding $n$ to both sides and subtracting $70$ from both sides.`, math: r`n=160-70=90` },
            { text: r`An inscribed angle on that arc is half of it.`, math: r`\tfrac12(90^\circ)=45^\circ` },
            { text: r`Check by plugging back in: $\tfrac12(160-90)=\tfrac12(70)=35$, which matches.` },
          ],
          answer: r`$n=90^\circ$ and the inscribed angle is $45^\circ$.`,
        },
        {
          type: "example",
          title: "Two tangents with an inscribed angle first",
          problem: r`Two tangents from $P$ touch a circle at $G$ and $B$. A point $C$ on the major arc makes the inscribed angle $\angle GCB=58^\circ$. Find $m\angle P$.`,
          steps: [
            { text: r`$\angle GCB$ is inscribed and sees the minor arc $GB$. Double it to get the arc.`, math: r`m\widehat{GB}=2(58^\circ)=116^\circ` },
            { text: r`The major arc is the rest of the circle.`, math: r`360^\circ-116^\circ=244^\circ` },
            { text: r`The vertex $P$ is outside and both lines are tangent, so use major minus minor, halved.`, math: r`m\angle P=\tfrac12(244^\circ-116^\circ)` },
            { text: r`Subtract inside, then halve.`, math: r`\tfrac12(128^\circ)=64^\circ` },
            { text: r`Check with the shortcut $180-\text{minor}$.`, math: r`180^\circ-116^\circ=64^\circ\ \checkmark` },
          ],
          answer: r`$m\angle P=64^\circ$.`,
        },
        {
          type: "example",
          title: "Two chords with algebra",
          problem: r`Two chords cross inside a circle. The angle intercepts an arc of $(3x+3)^\circ$ and its vertical angle intercepts an arc of $(10x-14)^\circ$. The angle measures $53^\circ$. Find $x$ and both arcs.`,
          steps: [
            { text: r`Vertex inside: add the arcs and halve. Keep each arc in parentheses so the half applies to all of it.`, math: r`53=\tfrac12\left[(3x+3)+(10x-14)\right]` },
            { text: r`Combine like terms inside the brackets: $3x+10x=13x$ and $3-14=-11$.`, math: r`53=\tfrac12(13x-11)` },
            { text: r`Multiply both sides by $2$ to clear the fraction.`, math: r`106=13x-11` },
            { text: r`Add $11$ to both sides to move the plain number away from $x$.`, math: r`117=13x` },
            { text: r`Divide both sides by $13$ to get $x$ alone.`, math: r`x=117\div13=9` },
            { text: r`Find each arc and check that half their sum is $53$.`, math: r`3(9)+3=30^\circ,\quad 10(9)-14=76^\circ,\quad \tfrac12(30+76)=\tfrac12(106)=53^\circ\ \checkmark` },
          ],
          answer: r`$x=9$, with arcs $30^\circ$ and $76^\circ$.`,
        },
        {
          type: "example",
          title: "Parallel chords",
          problem: r`Two chords are parallel (they never meet, like two straight rails). The arc between them on the left is $(4x-5)^\circ$ and the arc between them on the right is $105^\circ$. Find $x$.`,
          steps: [
            { text: r`Parallel chords cut off equal arcs between them, so the two arcs are equal. Set them equal.`, math: r`4x-5=105` },
            { text: r`Add $5$ to both sides.`, math: r`4x=110` },
            { text: r`Divide both sides by $4$.`, math: r`x=110\div4=27.5` },
            { text: r`Check: $4(27.5)-5=110-5=105$.` },
          ],
          answer: r`$x=27.5$.`,
        },
        {
          type: "example",
          title: "Outside angle with algebra",
          problem: r`A tangent and a secant meet at $P$ outside a circle. The far arc is $(5x+10)^\circ$, the near arc is $40^\circ$, and $m\angle P=35^\circ$. Find $x$.`,
          steps: [
            { text: r`Vertex outside: far minus near, halved. Put the far arc in parentheses.`, math: r`35=\tfrac12\left[(5x+10)-40\right]` },
            { text: r`Simplify inside the brackets: $10-40=-30$.`, math: r`35=\tfrac12(5x-30)` },
            { text: r`Multiply both sides by $2$.`, math: r`70=5x-30` },
            { text: r`Add $30$ to both sides.`, math: r`100=5x` },
            { text: r`Divide both sides by $5$.`, math: r`x=20` },
            { text: r`Check: the far arc is $5(20)+10=110^\circ$ and $\tfrac12(110-40)=\tfrac12(70)=35^\circ$.` },
          ],
          answer: r`$x=20$, so the far arc is $110^\circ$.`,
        },
      ],
    },
    {
      id: "practice",
      title: "Try it yourself",
      blocks: [
        {
          type: "try",
          prompt: r`Two chords cross inside a circle. The angle and its vertical angle intercept arcs of $84^\circ$ and $116^\circ$. Find the angle.`,
          hint: r`The vertex is inside. Add the arcs, then halve.`,
          answer: r`$\tfrac12(84+116)=\tfrac12(200)=100^\circ$.`,
        },
        {
          type: "try",
          prompt: r`A tangent and a secant meet at $P$ outside a circle. The far arc is $170^\circ$ and the near arc is $50^\circ$. Find $m\angle P$.`,
          hint: r`The vertex is outside. Subtract near from far, then halve.`,
          answer: r`$\tfrac12(170-50)=\tfrac12(120)=60^\circ$.`,
        },
        {
          type: "try",
          prompt: r`Two tangents meet at $P$ and cut off a minor arc of $100^\circ$. Find $m\angle P$.`,
          hint: r`Get the major arc with $360-100$, or use $180-\text{minor}$.`,
          answer: r`Major arc $=260^\circ$. $\tfrac12(260-100)=\tfrac12(160)=80^\circ$. Check: $180-100=80$.`,
        },
        {
          type: "try",
          prompt: r`The angle between a tangent and a chord is $72^\circ$. Find the arc it intercepts.`,
          hint: r`The angle is half the arc, so double it.`,
          answer: r`$2(72)=144^\circ$.`,
        },
        {
          type: "try",
          prompt: r`Two chords cross inside a circle and form an angle of $47^\circ$. One intercepted arc is $40^\circ$. Find the arc intercepted by the vertical angle.`,
          hint: r`Write $47=\tfrac12(40+x)$ and clear the fraction first.`,
          answer: r`Multiply by $2$: $94=40+x$. Subtract $40$: $x=54^\circ$. Check: $\tfrac12(40+54)=\tfrac12(94)=47$.`,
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
            [r`Subtracting for two chords, or adding for an outside angle`, r`Inside, both arcs count toward the angle. Outside, the angle measures how much the far arc exceeds the near arc.`, r`Find the vertex first: inside means add, outside means subtract.`],
            [r`Forgetting to halve, or halving only one arc`, r`The $\tfrac12$ applies to the whole sum or difference.`, r`Write $\tfrac12(\ \ )$ with the arcs inside before computing.`],
            [r`Using $360^\circ$ as the major arc for two tangents`, r`The arcs must be those between the two points of tangency, and they add to $360^\circ$.`, r`Mark both touching points and label both arcs.`],
            [r`Using "major minus minor" for two secants`, r`With secants both arcs are often smaller than $180^\circ$, so there may be no major arc involved.`, r`Use far minus near.`],
            [r`Using two neighboring arcs in a chord-chord problem`, r`The second arc is the one cut off by the vertical angle, directly across.`, r`Pick the arc of the angle and the arc of its vertical angle.`],
            [r`Dropping parentheses with expressions, for example halving only $3x$ in $\tfrac12(3x+10)$`, r`Half of a sum is half of every term.`, r`Combine the arcs inside parentheses first, then multiply by $2$ to clear the fraction.`],
            [r`Treating a line as tangent because it looks tangent`, r`Tangent rules only apply if the line is stated or marked tangent.`, r`Check the problem statement before using a tangent formula.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`A class slide says "If a circle is drawn around a polygon, it is circumscribed about the circle". The roles are swapped. A **polygon** is a closed shape with straight sides, such as a triangle. When a circle is drawn around a polygon, the circle is circumscribed about the polygon, which is the same as the polygon being **inscribed** in the circle (all its corners on the circle).`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests and the EOC exam",
      blocks: [
        {
          type: "list",
          items: [
            r`**Choose the theorem:** a diagram with no formula. Find the vertex, name the case and apply it.`,
            r`**Find an angle from arcs:** substitute into the rule and compute carefully, adding for inside and subtracting for outside.`,
            r`**Two-step problems:** an inscribed angle gives an arc (double it). Then use that arc in an outside-angle or chord-chord rule.`,
            r`**Algebra:** arcs written as $(3x+3)$ or $(10x-14)$. Set up the equation, clear the fraction, solve, and check.`,
            r`**Reflex arcs:** an arc in the $34$ to $306$ range is often found as $360$ minus the other arcs.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Your homework for this topic may be shared with the topic before it (angles in circles). Practice both sets together.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "How to use it"],
    rows: [
      [r`Arc addition`, r`$m\widehat{AC}=m\widehat{AB}+m\widehat{BC}$; major $=360^\circ-$ minor`, r`Add neighboring arcs. Subtract from $360^\circ$ for the other side.`],
      [r`Inscribed angle (vertex on circle)`, r`$m\angle=\tfrac12\,m\widehat{\text{arc}}$`, r`Half the arc it sees. Double the angle to get the arc.`],
      [r`Two chords (vertex inside)`, r`$m\angle=\tfrac12(\text{arc}+\text{vertical arc})$`, r`Add the arc and its vertical-angle arc, then halve.`],
      [r`Tangent-chord (vertex on circle)`, r`$m\angle=\tfrac12\,m\widehat{\text{intercepted}}$`, r`Half its arc. The other side uses $360^\circ-$ arc.`],
      [r`Two secants or tangent-secant (vertex outside)`, r`$m\angle=\tfrac12(\text{far}-\text{near})$`, r`Subtract near from far inside the parentheses, then halve.`],
      [r`Two tangents (vertex outside)`, r`$m\angle=\tfrac12(\text{major}-\text{minor})=180^\circ-\text{minor}$`, r`Get the major arc from $360^\circ-$ minor, or use the shortcut.`],
      [r`Algebra with arcs`, r`Put each arc in parentheses`, r`Clear the fraction by multiplying by $2$, solve, then check.`],
    ],
    caption: r`Everything on this page in one table.`,
  },
  practice: [
    "u5.angles-in-circles.from-arcs",
    "u5.angles-in-circles.algebra",
    "u5.angles-in-circles.choose-theorem",
    "u5.central-inscribed-angles.basic",
    "u5.central-inscribed-angles.cyclic",
    "u5.arcs-chords.arc-addition",
    "u5.tangent-properties.two-tangents",
  ],
};
